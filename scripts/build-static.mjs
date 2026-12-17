import { spawn } from "node:child_process";
import { cp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const targets = [
  "app/sitemap.ts",
  "app/robots.ts",
  "app/opengraph-image.tsx",
  "components/Footer.tsx",
];

const originals = new Map();

function stripCache(source) {
  return source
    .replace(/import \{ cacheLife \} from "next\/cache";\r?\n/, "")
    .replace(/[ \t]*"use cache";\r?\n[ \t]*cacheLife\("max"\);\r?\n/, "");
}

function withForceStatic(source) {
  if (source.includes('export const dynamic = "force-static"')) return source;
  return source.replace(
    /export default /,
    'export const dynamic = "force-static";\n\nexport default ',
  );
}

async function patch() {
  for (const file of targets) {
    const full = path.join(root, file);
    const source = await readFile(full, "utf8");
    originals.set(full, source);
    let next = stripCache(source);
    if (file.startsWith("app/")) next = withForceStatic(next);
    await writeFile(full, next);
  }
}

async function restore() {
  await Promise.all(
    [...originals.entries()].map(([full, source]) => writeFile(full, source)),
  );
}

function runBuild() {
  return new Promise((resolve, reject) => {
    const child = spawn("npx", ["next", "build"], {
      cwd: root,
      stdio: "inherit",
      shell: true,
      env: { ...process.env, STATIC_EXPORT: "1" },
    });
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`next build exited with ${code}`));
    });
  });
}

const keepVideos = new Set([
  "Wood Beams 01.mp4",
  "Slats02.mp4",
  "Custom wall 01.mp4",
  "forro de madeira 03.mp4",
]);

async function publishDist() {
  const exportDir = path.join(root, ".next-static");
  const distDir = path.join(root, "dist");
  await rm(distDir, { recursive: true, force: true });
  await cp(exportDir, distDir, { recursive: true });
  await rm(exportDir, { recursive: true, force: true });
  await rm(path.join(distDir, "imagens"), { recursive: true, force: true });
  await rm(path.join(distDir, "Moura_Reviews.txt"), { force: true });
  await rm(path.join(distDir, "WhatsApp Unknown 2026-12-10 at 18.20.10"), {
    recursive: true,
    force: true,
  });

  const videoDir = path.join(distDir, "video");
  const videos = await readdir(videoDir).catch(() => []);
  await Promise.all(
    videos
      .filter((name) => !keepVideos.has(name))
      .map((name) => rm(path.join(videoDir, name), { force: true })),
  );
}

const publishOnly = process.argv.includes("--publish-only");

try {
  if (!publishOnly) {
    await patch();
    await runBuild();
  }
  await publishDist();
} finally {
  if (!publishOnly) await restore();
}
