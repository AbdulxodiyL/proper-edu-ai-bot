import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const bundlePath = path.join(__dirname, "project-files.json");

if (fs.existsSync(bundlePath)) {
  const files = JSON.parse(fs.readFileSync(bundlePath, "utf8"));
  let unpacked = 0;
  for (const [relPath, content] of Object.entries(files)) {
    const fullPath = path.join(__dirname, relPath);
    // Render yoki yangi serverda src/ fayllari bo'lmasa (yoki RENDER=true bo'lsa) yaratib chiqadi
    if (!fs.existsSync(fullPath) || process.env.RENDER) {
      fs.mkdirSync(path.dirname(fullPath), { recursive: true });
      fs.writeFileSync(fullPath, content, "utf8");
      unpacked++;
    }
  }
  if (unpacked > 0) {
    console.log(`[Unpack] ${unpacked} ta loyiha fayli tayyorlandi.`);
  }
}
