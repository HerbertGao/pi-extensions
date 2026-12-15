/**
 * Resume recovery after transient provider/network failures:
 *   - Background `<task-notification>` and foreground `Agent failed:` surface a
 *     resume hint (and Agent ID for foreground) only when preserved progress exists.
 *   - Live `Agent({ resume, model, thinking })` switches model/thinking when
 *     explicitly passed, leaves them untouched when omitted, and preserves the
 *     session if `setModel` rejects (e.g. missing API key).
 */
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

vi.mock("../src/agent-runner.js", async () => {
  const actual = await vi.importActual<typeof import("../src/agent-runner.js")>(
    "../src/agent-runner.js",
  )
  return { ...actual, runAgent: vi.fn(), resumeAgent: vi.fn() }
})

import { resumeAgent, runAgent } from "../src/agent-runner.js"
import subagentsExtension from "../src/index.js"

const modelA = { provider: "pA", id: "model-a", name: "Model A" }
const modelB = { provider: "pB", id: "model-b", name: "Model B" }
const registry = {
  find: (provider: string, id: string) =>
    [modelA, modelB].find((m) => m.provider === provider && m.id === id),
  getAll: () => [modelA, modelB],
  getAvailable: () => [modelA, modelB],
}

function makePi() {
  const tools = new Map<string, any>()
  const lifecycle = new Map<string, any>()
  const pi = {
    registerMessageRenderer: vi.fn(),
    registerTool: vi.fn((tool: any) => tools.set(tool.name, tool)),
    registerCommand: vi.fn(),
    registerEntryRenderer: vi.fn(),
    registerFlag: vi.fn(),
    getFlag: vi.fn(),
    on: vi.fn((event: string, handler: any) => lifecycle.set(event, handler)),
    events: { emit: vi.fn(), on: vi.fn(() => vi.fn()) },
    appendEntry: vi.fn(),
    sendMessage: vi.fn(),
  } as any
  return { pi, tools, lifecycle }
}

function makeCtx(cwd: string) {
  return {
    hasUI: false,
    ui: { setStatus: vi.fn(), setWidget: vi.fn(), notify: vi.fn() },
    cwd,
    model: modelA,
    thinkingLevel: "medium",
    modelRegistry: registry,
    sessionManager: {
      getSessionId: vi.fn(() => "session-recovery"),
      getBranch: vi.fn(() => []),
    },
    getSystemPrompt: vi.fn(() => "parent"),
  } as any
}

function makeSession(initialModel: any, initialThinking = "high") {
  const callOrder: string[] = []
  const session: any = {
    model: initialModel,
    thinkingLevel: initialThinking,
    messages: [],
    subscribe: vi.fn(() => () => {}),
    dispose: vi.fn(),
    setModel: vi.fn(async (m: any) => {
      callOrder.push(`setModel:${m.provider}/${m.id}`)
      session.model = m
      session.thinkingLevel = "medium"
    }),
    setThinkingLevel: vi.fn((level: string) => {
      callOrder.push(`setThinking:${level}`)
      session.thinkingLevel = level
    }),
    callOrder,
  }
  return session
}

const textOf = (res: any): string => res?.content?.[0]?.text ?? ""

describe("subagent resume recovery (P1 + P2)", () => {
  let cwd: string
  let agentDir: string
  let prevCwd: string
  let prevAgentDir: string | undefined
  let prevHome: string | undefined
  let shutdown: (() => Promise<void>) | undefined

  beforeEach(() => {
    vi.clearAllMocks()
    cwd = mkdtempSync(join(tmpdir(), "pi-recovery-cwd-"))
    agentDir = mkdtempSync(join(tmpdir(), "pi-recovery-agent-"))
    prevCwd = process.cwd()
    prevAgentDir = process.env.PI_CODING_AGENT_DIR
    prevHome = process.env.HOME
    process.env.PI_CODING_AGENT_DIR = agentDir
    process.env.HOME = agentDir
    mkdirSync(join(cwd, ".pi"), { recursive: true })
    writeFileSync(
      join(cwd, ".pi", "subagents.json"),
      JSON.stringify({ schedulingEnabled: false }),
    )
    process.chdir(cwd)
  })

  afterEach(async () => {
    await shutdown?.()
    shutdown = undefined
    vi.useRealTimers()
    vi.restoreAllMocks()
    process.chdir(prevCwd)
    if (prevAgentDir == null) delete process.env.PI_CODING_AGENT_DIR
    else process.env.PI_CODING_AGENT_DIR = prevAgentDir
    if (prevHome == null) delete process.env.HOME
    else process.env.HOME = prevHome
    rmSync(cwd, { recursive: true, force: true })
    rmSync(agentDir, { recursive: true, force: true })
  })

  function boot() {
    const { pi, tools, lifecycle } = makePi()
    subagentsExtension(pi)
    const context = makeCtx(cwd)
    shutdown = async () => {
      await lifecycle.get("session_shutdown")?.({}, context)
    }
    const agent = (params: Record<string, unknown>) =>
      tools.get("Agent").execute(
        "tc-1",
        {
          description: "CR review",
          subagent_type: "general-purpose",
          ...params,
        },
        undefined,
        undefined,
        context,
      )
    return { pi, agent }
  }

  it("includes <resume-hint> on background error only when work was preserved", async () => {
    vi.useFakeTimers()
    const s1 = makeSession(modelA)
    const s2 = makeSession(modelA)
    vi.mocked(runAgent)
      .mockImplementationOnce(async (_c, _t, _p, opts: any) => {
        opts.onSessionCreated?.(s1)
        opts.onToolActivity?.({ type: "end", toolName: "read" })
        return {
          responseText: "",
          session: s1,
          aborted: false,
          steered: false,
          failure: "Connection error.: read ECONNRESET",
        }
      })
      .mockImplementationOnce(async (_c, _t, _p, opts: any) => {
        opts.onSessionCreated?.(s2)
        return {
          responseText: "",
          session: s2,
          aborted: false,
          steered: false,
          failure: "Connection error.: TLS disconnect",
        }
      })

    const { pi, agent } = boot()
    const first = await agent({ prompt: "review", run_in_background: true })
    const firstId = /Agent ID: (\S+)/.exec(textOf(first))![1]
    await vi.advanceTimersByTimeAsync(200)

    const firstNote = vi.mocked(pi.sendMessage).mock.calls[0][0]
      .content as string
    expect(firstNote).toContain("<resume-hint>")
    expect(firstNote).toContain(`Agent({ resume: "${firstId}"`)
    expect(firstNote).toContain("1 tool use)")

    await agent({ prompt: "review", run_in_background: true })
    await vi.advanceTimersByTimeAsync(200)

    const secondNote = vi.mocked(pi.sendMessage).mock.calls[1][0]
      .content as string
    expect(secondNote).not.toContain("<resume-hint>")
  })

  it("includes Agent ID and resume hint on foreground error with preserved work, and omits it on empty failure", async () => {
    const sWithWork = makeSession(modelA)
    const sEmpty = makeSession(modelA)
    vi.mocked(runAgent)
      .mockImplementationOnce(async (_c, _t, _p, opts: any) => {
        opts.onSessionCreated?.(sWithWork)
        opts.onToolActivity?.({ type: "end", toolName: "read" })
        opts.onToolActivity?.({ type: "end", toolName: "grep" })
        return {
          responseText: "",
          session: sWithWork,
          aborted: false,
          steered: false,
          failure: "Connection error.: read ECONNRESET",
        }
      })
      .mockImplementationOnce(async (_c, _t, _p, opts: any) => {
        opts.onSessionCreated?.(sEmpty)
        return {
          responseText: "",
          session: sEmpty,
          aborted: false,
          steered: false,
          failure: "Connection error.: TLS disconnect",
        }
      })

    const { agent } = boot()
    const withWork = await agent({
      prompt: "review",
      run_in_background: false,
    })
    const id = (withWork as any).details.agentId
    expect(textOf(withWork)).toContain(`Agent ID: ${id}`)
    expect(textOf(withWork)).toContain(`Agent({ resume: "${id}"`)
    expect(textOf(withWork)).toContain("2 tool uses")

    const empty = await agent({ prompt: "review", run_in_background: false })
    expect(textOf(empty)).not.toContain("Agent ID:")
    expect(textOf(empty)).not.toContain("Session preserved")
  })

  it("switches model and thinking on live resume when explicitly passed, and keeps them when omitted", async () => {
    const s = makeSession(modelA, "high")
    vi.mocked(runAgent).mockImplementationOnce(
      async (_c, _t, _p, opts: any) => {
        opts.onSessionCreated?.(s)
        opts.onToolActivity?.({ type: "end", toolName: "read" })
        return {
          responseText: "",
          session: s,
          aborted: false,
          steered: false,
          failure: "Connection error.: read ECONNRESET",
        }
      },
    )
    vi.mocked(resumeAgent).mockResolvedValue({
      text: "APPROVE",
      aborted: false,
      steered: false,
    })

    const { agent } = boot()
    const failed = await agent({ prompt: "review", run_in_background: false })
    const id = (failed as any).details.agentId

    // Omitting model/thinking keeps the session's own settings.
    const sameModel = await agent({
      prompt: "continue",
      resume: id,
      run_in_background: false,
    })
    expect(s.setModel).not.toHaveBeenCalled()
    expect(s.setThinkingLevel).not.toHaveBeenCalled()
    expect((sameModel as any).details.modelName).toBe("model a")

    // Explicit model + thinking switch applies model first, then thinking.
    const switched = await agent({
      prompt: "continue on stable provider",
      resume: id,
      model: "pB/model-b",
      thinking: "low",
      run_in_background: false,
    })
    expect(s.callOrder).toEqual(["setModel:pB/model-b", "setThinking:low"])
    expect((switched as any).details.modelName).toBe("model b")
    expect((switched as any).details.tags).toContain("thinking: low")

    // Background resume also honors explicit model/thinking overrides.
    s.callOrder.length = 0
    const bgSwitched = await agent({
      prompt: "continue in background",
      resume: id,
      model: "pA/model-a",
      thinking: "high",
      run_in_background: true,
    })
    expect(s.callOrder).toEqual(["setModel:pA/model-a", "setThinking:high"])
    expect((bgSwitched as any).details.modelName).toBe("model a")
    expect((bgSwitched as any).details.tags).toContain("thinking: high")
  })

  it("preserves the session and allows another retry if setModel fails on resume", async () => {
    const s = makeSession(modelA, "high")
    s.setModel
      .mockRejectedValueOnce(new Error("No API key for pB/model-b"))
      .mockImplementationOnce(async (m: any) => {
        s.model = m
      })
    vi.mocked(runAgent).mockImplementationOnce(
      async (_c, _t, _p, opts: any) => {
        opts.onSessionCreated?.(s)
        opts.onToolActivity?.({ type: "end", toolName: "read" })
        return {
          responseText: "",
          session: s,
          aborted: false,
          steered: false,
          failure: "Connection error.: read ECONNRESET",
        }
      },
    )
    vi.mocked(resumeAgent).mockResolvedValue({
      text: "RECOVERED",
      aborted: false,
      steered: false,
    })

    const { agent } = boot()
    const failed = await agent({ prompt: "review", run_in_background: false })
    const id = (failed as any).details.agentId

    const authErr = await agent({
      prompt: "continue",
      resume: id,
      model: "pB/model-b",
      run_in_background: false,
    })
    expect(textOf(authErr)).toContain("No API key for pB/model-b")
    expect(resumeAgent).not.toHaveBeenCalled()

    // Session is still intact and resumable on the next attempt.
    const ok = await agent({
      prompt: "continue",
      resume: id,
      model: "pB/model-b",
      run_in_background: false,
    })
    expect(textOf(ok)).toBe("RECOVERED")
    expect(resumeAgent).toHaveBeenCalledTimes(1)
  })

  it('treats blank filler resume: "" as a fresh spawn and honors explicit model/thinking', async () => {
    const s = makeSession(modelB, "low")
    vi.mocked(runAgent).mockImplementationOnce(
      async (_c, _t, _p, opts: any) => {
        opts.onSessionCreated?.(s)
        return {
          responseText: "FRESH",
          session: s,
          aborted: false,
          steered: false,
        }
      },
    )

    const { agent } = boot()
    const res = await agent({
      prompt: "review",
      resume: "",
      model: "pB/model-b",
      thinking: "low",
      run_in_background: false,
    })

    expect(textOf(res)).toContain("FRESH")
    const runOpts = vi.mocked(runAgent).mock.lastCall![3] as any
    expect(runOpts.model).toBe(modelB)
    expect(runOpts.thinkingLevel).toBe("low")
  })

  it("rejects concurrent resume while async setModel is pending and leaves background metadata untouched on rejection", async () => {
    let resolveSetModel!: () => void
    let rejectNextSetModel = false
    const s = makeSession(modelA, "high")
    s.setModel.mockImplementation(async (m: any) => {
      if (rejectNextSetModel) {
        throw new Error("No API key for pB/model-b")
      }
      await new Promise<void>((resolve) => {
        resolveSetModel = resolve
      })
      s.model = m
      s.thinkingLevel = undefined
    })

    vi.mocked(runAgent).mockImplementationOnce(
      async (_c, _t, _p, opts: any) => {
        opts.onSessionCreated?.(s)
        opts.onToolActivity?.({ type: "end", toolName: "read" })
        return {
          responseText: "",
          session: s,
          aborted: false,
          steered: false,
          failure: "Connection error.: read ECONNRESET",
        }
      },
    )
    vi.mocked(resumeAgent).mockResolvedValue({
      text: "DONE",
      aborted: false,
      steered: false,
    })

    const { pi, tools, lifecycle } = makePi()
    subagentsExtension(pi)
    const context = makeCtx(cwd)
    shutdown = async () => {
      await lifecycle.get("session_shutdown")?.({}, context)
    }
    const call = (toolCallId: string, params: Record<string, unknown>) =>
      tools.get("Agent").execute(
        toolCallId,
        {
          description: "CR review",
          subagent_type: "general-purpose",
          ...params,
        },
        undefined,
        undefined,
        context,
      )

    const failed = await call("tc-init", {
      prompt: "review",
      run_in_background: false,
    })
    const id = (failed as any).details.agentId

    // Background resume whose setModel rejects must return the error without
    // corrupting the record or firing subagents:created.
    rejectNextSetModel = true
    const bgErr = await call("tc-bg-err", {
      prompt: "continue",
      resume: id,
      model: "pB/model-b",
      run_in_background: true,
    })
    expect(textOf(bgErr)).toContain("No API key for pB/model-b")
    expect(pi.events.emit).not.toHaveBeenCalledWith(
      "subagents:created",
      expect.anything(),
    )

    // While an async setModel is in flight, a concurrent resume is refused and
    // session_before_switch (clearCompleted) must not evict the record.
    rejectNextSetModel = false
    const inFlight = call("tc-first-resume", {
      prompt: "continue",
      resume: id,
      model: "pB/model-b",
      run_in_background: true,
    })
    await Promise.resolve()

    const concurrent = await call("tc-concurrent", {
      prompt: "duplicate",
      resume: id,
      run_in_background: true,
    })
    expect(textOf(concurrent)).toContain(`Agent "${id}" is still resuming`)

    // A concurrent foreground resume while resuming must also be rejected
    // without touching or clearing the widget/activity state.
    const concurrentFg = await call("tc-concurrent-fg", {
      prompt: "duplicate foreground",
      resume: id,
      run_in_background: false,
    })
    expect(textOf(concurrentFg)).toContain(`Agent "${id}" is still resuming`)

    await lifecycle.get("session_before_switch")?.({}, context)
    resolveSetModel()
    const accepted = await inFlight
    expect(textOf(accepted)).toContain("Agent resumed in background.")
    expect(resumeAgent).toHaveBeenCalledTimes(1)

    // And a foreground resume while the background run is active must be
    // rejected before overwriting or tearing down active UI state.
    let resolveActiveRun!: () => void
    vi.mocked(resumeAgent).mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveActiveRun = () =>
            resolve({ text: "DONE-2", aborted: false, steered: false })
        }),
    )
    const activeBg = await call("tc-active-bg", {
      prompt: "long background resume",
      resume: id,
      run_in_background: true,
    })
    expect(textOf(activeBg)).toContain("Agent resumed in background.")
    const activeFgReject = await call("tc-active-fg-reject", {
      prompt: "collide with running",
      resume: id,
      run_in_background: false,
    })
    expect(textOf(activeFgReject)).toContain(`Agent "${id}" is still running`)
    // Active run is still running until explicitly resolved.
    const statusWhileRunning = await tools
      .get("get_subagent_result")
      .execute("tc-check", { agent_id: id }, undefined, undefined, context)
    expect(textOf(statusWhileRunning)).toContain("running")
    resolveActiveRun()
  })
})
