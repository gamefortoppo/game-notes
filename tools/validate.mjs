// Chạy: node tools/validate.mjs        (dùng trong GitHub Actions)
//       node tools/validate.mjs --urls (kiểm tra thêm link ảnh còn sống không)
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import vm from "node:vm";

const require = createRequire(import.meta.url);
const { validateData } = require("./validate.js");

// Mỗi game một bộ file dữ liệu, ghép theo thứ tự rồi kiểm tra chung một bộ luật.
const GAMES = {
  "Genshin": ["../site/data.js"],
  "Wuthering Waves": ["../site/wuwa/assets.js", "../site/wuwa/data.js", "../site/wuwa/guides.js"],
};
const EXPORTS = ["ACTIONS", "ELEMENTS", "WEAPONS", "CHARACTERS", "GLOSSARY", "TEAMS", "UI"]
  .map(n => `${n}: typeof ${n} === 'undefined' ? undefined : ${n}`).join(", ");
let failed = false;

for (const [game, files] of Object.entries(GAMES)) {
  console.log(`\n== ${game} ==`);
  const code = files.map(f => readFileSync(new URL(f, import.meta.url), "utf8")).join("\n");
  let data;
  try {
    data = vm.runInNewContext(`${code}\n;({ ${EXPORTS} })`, {}, { filename: files.at(-1) });
  } catch (e) {
    console.error(`❌ ${files.at(-1)} bị lỗi cú pháp:\n  ${e.message}`);
    failed = true;
    continue;
  }

  const { errors, warnings } = validateData(data);

  if (process.argv.includes("--urls")) {
    const urls = new Set([
      ...data.CHARACTERS.map(c => c.icon),
      ...Object.values(data.ELEMENTS).map(e => e.icon),
      ...Object.values(data.WEAPONS).map(w => w.icon),
    ].filter(Boolean));
    await Promise.all([...urls].map(async u => {
      try {
        const r = await fetch(u, { method: "HEAD", redirect: "follow" });
        if (!r.ok) warnings.push(`Ảnh ${u}: HTTP ${r.status}`);
      } catch (e) { warnings.push(`Ảnh ${u}: không tải được (${e.message})`); }
    }));
  }

  warnings.forEach(w => console.log("⚠️  " + w));
  errors.forEach(e => console.log("❌ " + e));
  console.log(`${data.CHARACTERS.length} nhân vật · ${errors.length} lỗi · ${warnings.length} cảnh báo`);
  if (errors.length) failed = true;
}
process.exit(failed ? 1 : 0);
