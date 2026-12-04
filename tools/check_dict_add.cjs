// 사용: node tools/check_dict_add.cjs [bN]   (bN을 주면 그 묶음 원본 페이지가 모두 연결됐는지도 봐요)
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), A = path.join(R, 'notes/abap/dict_add');
const src = fs.readFileSync(path.join(R, 'notes/abap/dict-src.html'), 'utf8');
const data = src.slice(src.indexOf('const CATS'), src.indexOf('// ---------- 데이터 준비'));
const files = fs.readdirSync(A).filter(f => f.endsWith('.js')).sort();
let code = data + '\nconst __origKeys = D.map(r => r[0]);\nconst __from = {};\n';
for (const f of files) {
  const t = fs.readFileSync(path.join(A, f), 'utf8');
  try { new Function(t); } catch (e) { console.log('SYNTAX ERROR', f, e.message); process.exit(1); }
  code += `\n{ const __n = D.length; ${t}\n for (let i = __n; i < D.length; i++) (__from[D[i][0]] = __from[D[i][0]] || []).push(${JSON.stringify(f)}); }\n`;
}
code += 'return {CATS, D, DETAIL, __origKeys, __from};';
let r; try { r = new Function(code)(); } catch (e) { console.log('RUN ERROR', e.message); process.exit(1); }
const errs = [], warn = [];
const keys = new Set();
r.D.forEach((e, i) => {
  if (!Array.isArray(e) || e.length !== 7) errs.push('D 항목 모양이 7칸이 아니에요: ' + JSON.stringify(e).slice(0, 80));
  if (!r.CATS[e[2]]) errs.push('없는 분류: ' + e[0] + ' → ' + e[2]);
  if (keys.has(e[0])) errs.push('키워드 이름 중복: ' + e[0] + ' (' + (r.__from[e[0]] || ['원래 사전']).join(', ') + ')');
  keys.add(e[0]);
  if (e[1] && !/^[a-z0-9_.-]+\.htm$/i.test(e[1])) errs.push('원문 파일 이름 이상: ' + e[0] + ' → ' + e[1]);
});
for (const [k, d] of Object.entries(r.DETAIL)) {
  if (!keys.has(k)) errs.push('DETAIL 키에 맞는 D 항목이 없어요: ' + k);
  if (!d.g || !Array.isArray(d.g)) { errs.push('DETAIL.g 없음: ' + k); continue; }
  d.g.forEach(g => { if (!Array.isArray(g[1])) errs.push('DETAIL.g 모양 이상: ' + k); else g[1].forEach(row => { if (!Array.isArray(row) || row.length !== 3) errs.push('표 줄은 3칸이어야 해요: ' + k + ' ' + JSON.stringify(row).slice(0, 60)); }); });
  [].concat(d.p || [], d.n || []).forEach(t => [...String(t).matchAll(/\[\[([^\]]+)\]\]/g)].forEach(m => { if (!keys.has(m[1])) errs.push('[[링크]] 대상 없음: ' + k + ' → ' + m[1]); }));
}
// 그림 연결
for (const f of fs.readdirSync(A).filter(f => f.endsWith('_kwfig.json'))) {
  const j = JSON.parse(fs.readFileSync(path.join(A, f), 'utf8'));
  Object.keys(j).forEach(k => { if (!keys.has(k)) errs.push('kwfig 키워드 없음: ' + f + ' → ' + k); });
}
// 묶음 원본 연결 확인
const b = process.argv[2];
if (b) {
  const list = JSON.parse(fs.readFileSync(`/home/claude/map/batches/${b}_files.json`, 'utf8'));
  const linked = new Set(r.D.map(e => e[1]));
  Object.values(r.DETAIL).forEach(d => (d.src || []).forEach(x => linked.add(x)));
  const miss = list.filter(f => !linked.has(f));
  if (miss.length) warn.push(`${b}: 아직 어느 항목에도 연결되지 않은 원본 ${miss.length}쪽: ` + miss.join(' '));
  const mine = files.filter(f => f.startsWith(b + '_')).length;
  console.log(`${b}: 파일 ${mine}개`);
}
console.log('항목', r.D.length, '(원래', r.__origKeys.length + ')', 'DETAIL', Object.keys(r.DETAIL).length);
warn.forEach(w => console.log('WARN', w));
if (errs.length) { console.log('ERRORS', errs.length); errs.slice(0, 80).forEach(e => console.log(' -', e)); process.exit(1); }
console.log('OK');
