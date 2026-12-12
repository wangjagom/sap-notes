// 사전 정리 전후 비교 검사
// 사용: node tools/dict_diff.cjs [기준 브랜치, 기본 origin/main]
// 바뀐 항목마다 옵션·주의 수 변화, 사라진 옵션, 길이, 선행 항목, 예제 규칙을 점검해요.
const fs = require("fs");
const { execSync } = require("child_process");
const BASE = process.argv[2] || "origin/main";
const DIR = "notes/abap";

function load(read, list) {
  const src = read(`${DIR}/dict-src.html`);
  let code = src.slice(src.indexOf("const CATS"), src.indexOf("// ---------- 데이터 준비"));
  for (const f of list().filter(f => f.endsWith(".js")).sort()) code += "\n" + read(`${DIR}/dict_add/${f}`);
  return new Function(code + "\nreturn {D, DETAIL};")();
}
const git = c => execSync(c, { encoding: "utf8", maxBuffer: 1 << 28 });
const before = load(p => git(`git show ${BASE}:${p}`),
  () => git(`git ls-tree --name-only ${BASE} ${DIR}/dict_add/`).split("\n").filter(Boolean).map(p => p.split("/").pop()));
const after = load(p => fs.readFileSync(p, "utf8"), () => fs.readdirSync(`${DIR}/dict_add`));

const LV = { "입문": 1, "기본": 2, "심화": 3 };
const row = (S, n) => S.D.filter(r => r[0] === n).pop();
const opts = d => (d.g || []).flatMap(g => g[1].map(o => String(o[0]).trim()));
const names = new Set(after.D.map(r => r[0]));
const warn = [];
let changed = 0;

for (const r of after.D) {
  const n = r[0], a = after.DETAIL[n] || {}, b = before.DETAIL[n] || {}, rb = row(before, n);
  const ja = JSON.stringify([r, a]), jb = JSON.stringify([rb, b]);
  if (ja === jb) continue;
  changed++;
  const w = [];
  const oa = opts(a), ob = opts(b);
  const lost = ob.filter(o => !oa.includes(o) && !ja.includes(o.split(/\s+/)[0]));
  if (lost.length) w.push(`사라진 옵션: ${lost.join(" | ")}`);
  if (ob.length && oa.length < ob.length * 0.8) w.push(`옵션 수 ${ob.length} → ${oa.length}`);
  const nb = (b.n || []).length, na = (a.n || []).length;
  if (nb && na < nb - 2) w.push(`주의 수 ${nb} → ${na}`);
  const len = JSON.stringify(a).length;
  if (len > 2500) w.push(`상세 ${len}자 (2,500자 넘음)`);
  for (const p of a.pre || []) {
    if (!names.has(p)) w.push(`없는 선행 항목: ${p}`);
    const pl = LV[(after.DETAIL[p] || {}).lvl], al = LV[a.lvl];
    if (pl && al && pl > al) w.push(`선행 항목이 더 어려움: ${p}(${after.DETAIL[p].lvl})`);
  }
  if (a.lvl === "입문" && /DATA\(|FINAL\(/.test(r[5] || "")) w.push("입문 항목 기본 예제에 인라인 선언");
  if (/\bp_[a-z]/.test((r[5] || "") + JSON.stringify(a))) w.push("파라미터 이름 p_ (pa_로)");
  if (w.length) warn.push([n, w]);
}
for (const r of before.D) if (!names.has(r[0])) warn.push([r[0], ["항목이 사라졌어요"]]);

const del = git(`git diff --numstat ${BASE} -- ${DIR}/dict_add/`).trim().split("\n").filter(Boolean)
  .map(l => l.split("\t")).filter(([a, d]) => +d > +a);

console.log(`기준 ${BASE} | 항목 ${before.D.length} → ${after.D.length} | 바뀐 항목 ${changed}개`);
if (del.length) {
  console.log("\n줄이 줄어든 보충 파일 (내용이 옮겨졌는지 확인):");
  for (const [a, d, f] of del) console.log(`  ${f}: +${a} -${d}`);
}
if (!warn.length) console.log("\n경고 없음");
else {
  console.log(`\n확인할 항목 ${warn.length}개:`);
  for (const [n, w] of warn) console.log(`- ${n}\n    ${w.join("\n    ")}`);
}
