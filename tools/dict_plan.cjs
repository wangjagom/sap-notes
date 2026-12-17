// 남은 사전 항목의 단계 초안과 묶음 계획을 만들어요.
// 사용: node tools/dict_plan.cjs  → notes/abap/dict_batches.json
// 이미 lvl이 있는 항목과 묶음 2(진도표 11~16장)는 빼요.
// 단계는 초안이에요. 정리하는 쪽에서 항목을 보고 바꿔도 돼요.
const fs = require("fs");
const DIR = "notes/abap";
const src = fs.readFileSync(`${DIR}/dict-src.html`, "utf8");
let code = src.slice(src.indexOf("const CATS"), src.indexOf("// ---------- 데이터 준비"));
const core = new Set(Object.keys(new Function(code + "\nreturn DETAIL;")()));
for (const f of fs.readdirSync(`${DIR}/dict_add`).filter(f => f.endsWith(".js")).sort())
  code += "\n" + fs.readFileSync(`${DIR}/dict_add/${f}`, "utf8");
const { D, DETAIL } = new Function(code + "\nreturn {D, DETAIL};")();

const progress = JSON.parse(fs.readFileSync(`${DIR}/dict_progress.json`, "utf8"));
const inProgress = new Set(progress.flatMap(c => c.entries));

// 심화로 보는 카테고리: 수업 범위에서 먼 것
const ADV = new Set(["rap", "cds", "gdl", "ext", "enh", "auth", "test", "file", "tcode", "list"]);
// 핵심이 아니어도 기본으로 보는 카테고리
const BASIC = new Set(["d", "asg", "flow", "sel", "it", "str", "dt", "txt", "call", "dyn", "expr", "exc", "oo", "ddic", "prog"]);

const left = [];
for (const r of D) {
  const [name, , cat, obs] = r;
  if ((DETAIL[name] || {}).lvl) continue;          // 이미 정리됨
  if (inProgress.has(name)) continue;              // 묶음 2에서 해요
  let lvl;
  if (obs) lvl = "심화";
  else if (ADV.has(cat)) lvl = "심화";
  else if (core.has(name)) lvl = "기본";
  else if (BASIC.has(cat)) lvl = "기본";
  else lvl = "심화";
  left.push({ name, cat, obs: !!obs, lvl, mode: lvl === "기본" ? "full" : "light" });
}

// 같은 카테고리끼리 묶어서 나눠요. full 40개, light 80개씩.
const batches = [];
let id = 3;
for (const [mode, size] of [["full", 40], ["light", 80]]) {
  const items = left.filter(x => x.mode === mode).sort((a, b) => a.cat.localeCompare(b.cat) || a.name.localeCompare(b.name));
  for (let i = 0; i < items.length; i += size) {
    const part = items.slice(i, i + size);
    batches.push({ id: id++, mode, cats: [...new Set(part.map(x => x.cat))], entries: part.map(x => ({ name: x.name, lvl: x.lvl })), status: "" });
  }
}
fs.writeFileSync(`${DIR}/dict_batches.json`, JSON.stringify({
  note: "묶음 3부터의 계획. lvl은 초안. mode full = 기준 전체 적용, light = 가볍게(한 줄 정의, lvl, 변수 이름, 예제 규칙만). status: 빈칸 / 진행 / 끝",
  batches
}, null, 1));
const full = left.filter(x => x.mode === "full").length;
console.log(`남은 항목 ${left.length}개 (full ${full}, light ${left.length - full}) → 묶음 ${batches.length}개 (${batches[0].id}~${batches.at(-1).id})`);
