// 사전 항목 하나의 최종 내용(보충 파일까지 합친 것)을 보여 줘요.
// 사용: node tools/dict_dump.cjs "항목 이름" ["항목 이름" ...]
const fs = require("fs");
const DIR = "notes/abap";
const src = fs.readFileSync(`${DIR}/dict-src.html`, "utf8");
let code = src.slice(src.indexOf("const CATS"), src.indexOf("// ---------- 데이터 준비"));
for (const f of fs.readdirSync(`${DIR}/dict_add`).filter(f => f.endsWith(".js")).sort())
  code += "\n" + fs.readFileSync(`${DIR}/dict_add/${f}`, "utf8");
const { D, DETAIL, VER } = new Function(code + "\nreturn {D, DETAIL, VER};")();
for (const name of process.argv.slice(2)) {
  const row = D.filter(r => r[0] === name).pop();
  if (!row) { console.log(`## ${name}\n없는 항목이에요.\n`); continue; }
  console.log(`## ${name}`);
  console.log(JSON.stringify({ D: row, DETAIL: DETAIL[name] || null, VER: (VER || {})[name] || null }, null, 1));
  console.log();
}
