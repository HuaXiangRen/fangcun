import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceCandidates = [
  process.env.FANGCUN_GAME_DIR,
  path.resolve(projectRoot, ".."),
  path.resolve(projectRoot, "..", ".."),
].filter(Boolean);
const sourceDir = sourceCandidates.find(
  (dir) => existsSync(path.join(dir, "index.html")) && existsSync(path.join(dir, "sw.js")),
);
if (!sourceDir) {
  throw new Error(
    `找不到网页游戏目录。请设置 FANGCUN_GAME_DIR，指向包含 index.html 和 sw.js 的目录。已尝试：${sourceCandidates.join(", ")}`,
  );
}
const targetDir = path.join(projectRoot, "game");
const gameFiles = [
  "index.html",
  "sw.js",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png",
  "icon-512-maskable.png",
  "apple-touch-icon.png",
];

await fs.rm(targetDir, { recursive: true, force: true });
await fs.mkdir(targetDir, { recursive: true });

for (const file of gameFiles) {
  const source = path.join(sourceDir, file);
  try {
    await fs.copyFile(source, path.join(targetDir, file));
  } catch (error) {
    console.error(`同步失败：${source}`);
    throw error;
  }
}

const bridgeSource = path.join(projectRoot, "tools", "tauri-bridge.js");
await fs.copyFile(bridgeSource, path.join(targetDir, "tauri-bridge.js"));

const indexPath = path.join(targetDir, "index.html");
let html = await fs.readFile(indexPath, "utf8");
const bridgeTag = '    <script src="./tauri-bridge.js"></script>\n';
const closingBody = html.lastIndexOf("</body>");
if (closingBody !== -1) {
  html = html.slice(0, closingBody) + bridgeTag + html.slice(closingBody);
} else {
  html += bridgeTag;
}
await fs.writeFile(indexPath, html, "utf8");

console.log(`已同步 ${gameFiles.length + 1} 个文件到 ${targetDir}`);
