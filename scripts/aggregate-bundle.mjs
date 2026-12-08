import {
  cp,
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  rename,
  rm,
  stat,
  writeFile,
} from "node:fs/promises"
import { tmpdir } from "node:os"
import { basename, dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { parseJson, parseNpmPackOutput } from "./npm-pack-json.mjs"
import { run } from "./process.mjs"

const proxy =
  process.env.HTTPS_PROXY ||
  process.env.https_proxy ||
  process.env.HTTP_PROXY ||
  process.env.http_proxy
const npmEnv = {
  ...process.env,
  // Outer `npm pack --dry-run` must not suppress staging tarballs.
  NPM_CONFIG_DRY_RUN: "false",
  npm_config_dry_run: "false",
  ...(proxy
    ? {
        npm_config_proxy: proxy,
        npm_config_https_proxy: proxy,
        http_proxy: proxy,
        https_proxy: proxy,
      }
    : {}),
}
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const aggregateDir = join(root, "packages", "pi-extensions")
const nodeModulesDir = join(aggregateDir, "node_modules")
const backupDir = join(aggregateDir, ".aggregate-node-modules-backup")
const statePath = join(aggregateDir, ".aggregate-pack-state.json")
const manifestBackupPath = join(aggregateDir, ".aggregate-package-backup.json")
export const PI_WEB_ACCESS_STRIPPED_MARKETING_ASSETS = [
  "pi-web-fetch-demo.mp4",
  "banner.png",
]

export async function stripBundledPiWebAccessMarketingAssets(
  installedNodeModules,
) {
  const webAccessDir = join(installedNodeModules, "pi-web-access")
  await Promise.all(
    PI_WEB_ACCESS_STRIPPED_MARKETING_ASSETS.map((file) =>
      rm(join(webAccessDir, file), { force: true }),
    ),
  )
}

const PI_HOST_DEPENDENCIES = new Set([
  "@earendil-works/pi-agent-core",
  "@earendil-works/pi-ai",
  "@earendil-works/pi-coding-agent",
  "@earendil-works/pi-tui",
  "@sinclair/typebox",
  "typebox",
])

async function pathExists(path) {
  try {
    await stat(path)
    return true
  } catch (error) {
    if (error?.code === "ENOENT") return false
    throw error
  }
}

async function readJson(path) {
  const contents = await readFile(path, "utf8")
  return parseJson(contents, path)
}

async function restore() {
  const hasState = await pathExists(statePath)
  const hasBackup = await pathExists(backupDir)
  const hasManifestBackup = await pathExists(manifestBackupPath)
  if (!hasState && !hasBackup && !hasManifestBackup) return

  let hadNodeModules = hasBackup
  if (hasState) {
    const state = await readJson(statePath)
    hadNodeModules = state.hadNodeModules === true
  }

  await rm(nodeModulesDir, { recursive: true, force: true })
  if (hadNodeModules && hasBackup) {
    await rename(backupDir, nodeModulesDir)
  }
  if (hasManifestBackup) {
    await cp(manifestBackupPath, join(aggregateDir, "package.json"))
  }
  await rm(backupDir, { recursive: true, force: true })
  await rm(manifestBackupPath, { force: true })
  await rm(statePath, { force: true })
}

async function packWorkspacePackages(tarballsDir) {
  const packagesDir = join(root, "packages")
  const packageEntries = await readdir(packagesDir, { withFileTypes: true })
  const packageDirs = packageEntries
    .filter((entry) => entry.isDirectory() && entry.name !== "pi-extensions")
    .map((entry) => join(packagesDir, entry.name))

  await mkdir(tarballsDir, { recursive: true })
  const tarballByName = new Map()
  for (const packageDir of packageDirs) {
    const output = run(
      "npm",
      ["pack", "--json", "--pack-destination", tarballsDir, packageDir],
      { env: npmEnv },
    ).stdout
    const packed = parseNpmPackOutput(
      output,
      `npm pack output for ${packageDir}`,
    )
    tarballByName.set(packed.name, join(tarballsDir, packed.filename))
  }
  return tarballByName
}

async function buildMaterializedNodeModules(stageDir) {
  const tarballsDir = join(stageDir, "tarballs")
  const stagedAggregateDir = join(stageDir, "aggregate")
  await cp(aggregateDir, stagedAggregateDir, {
    recursive: true,
    filter: (source) =>
      ![nodeModulesDir, backupDir, statePath, manifestBackupPath].includes(
        source,
      ),
  })
  await rm(join(stagedAggregateDir, "node_modules"), {
    recursive: true,
    force: true,
  })

  const tarballByName = await packWorkspacePackages(tarballsDir)
  const manifestPath = join(stagedAggregateDir, "package.json")
  const manifest = await readJson(manifestPath)
  manifest.peerDependencies ??= {}
  for (const dependency of PI_HOST_DEPENDENCIES) {
    delete manifest.dependencies?.[dependency]
    delete manifest.optionalDependencies?.[dependency]
    manifest.peerDependencies[dependency] = "*"
  }
  const publishedDependencies = { ...manifest.dependencies }

  for (const name of Object.keys(manifest.dependencies)) {
    const tarball = tarballByName.get(name)
    if (tarball) {
      manifest.dependencies[name] = `file:${tarball}`
    } else if (name.startsWith("@herbertgao/")) {
      throw new Error(`No workspace tarball found for ${name}`)
    }
  }
  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)

  run(
    "npm",
    [
      "install",
      "--prefer-offline",
      "--ignore-scripts",
      "--legacy-peer-deps",
      "--package-lock=false",
      "--no-audit",
      "--no-fund",
    ],
    { cwd: stagedAggregateDir, env: npmEnv },
  )

  manifest.dependencies = publishedDependencies
  const bundled = new Set(manifest.bundledDependencies)
  const installedNodeModules = join(stagedAggregateDir, "node_modules")

  const childManifests = await Promise.all(
    [...bundled].map((name) =>
      readJson(join(installedNodeModules, ...name.split("/"), "package.json")),
    ),
  )
  const childManifestWrites = []
  for (const childManifest of childManifests) {
    const declaredHostDependencies = new Set(
      [
        ...Object.keys(childManifest.dependencies ?? {}),
        ...Object.keys(childManifest.optionalDependencies ?? {}),
        ...Object.keys(childManifest.peerDependencies ?? {}),
      ].filter((dependency) => PI_HOST_DEPENDENCIES.has(dependency)),
    )
    if (declaredHostDependencies.size > 0) {
      childManifest.peerDependencies ??= {}
      for (const dependency of declaredHostDependencies) {
        delete childManifest.dependencies?.[dependency]
        delete childManifest.optionalDependencies?.[dependency]
        childManifest.peerDependencies[dependency] = "*"
      }
      childManifestWrites.push(
        writeFile(
          join(
            installedNodeModules,
            ...childManifest.name.split("/"),
            "package.json",
          ),
          `${JSON.stringify(childManifest, null, 2)}\n`,
        ),
      )
    }

    for (const [dependency, range] of Object.entries(
      childManifest.dependencies ?? {},
    )) {
      if (!bundled.has(dependency) && !PI_HOST_DEPENDENCIES.has(dependency)) {
        manifest.dependencies[dependency] ??= range
      }
    }
    for (const [dependency, range] of Object.entries(
      childManifest.optionalDependencies ?? {},
    )) {
      if (
        !bundled.has(dependency) &&
        !PI_HOST_DEPENDENCIES.has(dependency) &&
        !manifest.dependencies[dependency]
      ) {
        manifest.optionalDependencies ??= {}
        manifest.optionalDependencies[dependency] ??= range
      }
    }
  }
  await Promise.all(childManifestWrites)

  const installedEntries = await readdir(installedNodeModules, {
    withFileTypes: true,
  })
  await Promise.all(
    installedEntries.map(async (entry) => {
      const entryPath = join(installedNodeModules, entry.name)
      if (entry.name === ".bin" || entry.name === ".package-lock.json") {
        await rm(entryPath, { recursive: true, force: true })
        return undefined
      }
      if (entry.name.startsWith("@")) {
        const children = await readdir(entryPath)
        await Promise.all(
          children
            .filter((child) => !bundled.has(`${entry.name}/${child}`))
            .map((child) =>
              rm(join(entryPath, child), { recursive: true, force: true }),
            ),
        )
      } else if (!bundled.has(entry.name)) {
        await rm(entryPath, { recursive: true, force: true })
      }
      return undefined
    }),
  )
  await Promise.all(
    [...bundled].map((name) =>
      rm(join(installedNodeModules, ...name.split("/"), "node_modules"), {
        recursive: true,
        force: true,
      }),
    ),
  )
  await rm(
    join(
      installedNodeModules,
      "@dietrichgebert",
      "ponytail",
      "pi-extension",
      "test",
    ),
    { recursive: true, force: true },
  )
  await stripBundledPiWebAccessMarketingAssets(installedNodeModules)

  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)
  return { manifest, nodeModules: installedNodeModules }
}

async function prepare() {
  await restore()
  const stageDir = await mkdtemp(join(tmpdir(), "pi-extensions-bundle-"))

  try {
    const materialized = await buildMaterializedNodeModules(stageDir)
    const hadNodeModules = await pathExists(nodeModulesDir)
    if (hadNodeModules) await rename(nodeModulesDir, backupDir)
    await cp(join(aggregateDir, "package.json"), manifestBackupPath)
    await cp(materialized.nodeModules, nodeModulesDir, { recursive: true })
    await writeFile(
      join(aggregateDir, "package.json"),
      `${JSON.stringify(materialized.manifest, null, 2)}\n`,
    )
    await writeFile(
      statePath,
      `${JSON.stringify({ hadNodeModules, stage: basename(stageDir) })}\n`,
    )
  } catch (error) {
    await restore()
    throw error
  } finally {
    await rm(stageDir, { recursive: true, force: true })
  }
}

const isCliEntry =
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isCliEntry) {
  const command = process.argv[2]
  if (command === "prepare") {
    await prepare()
  } else if (command === "restore") {
    await restore()
  } else {
    throw new Error("Usage: aggregate-bundle.mjs <prepare|restore>")
  }
}
