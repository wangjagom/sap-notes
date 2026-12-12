# ABAP 7.58 키워드 사전 → public/abap/keywords/index.html
# 원본(dict-src.html)에서 데이터(CATS, D, DETAIL, VER …)만 가져오고,
# 화면은 ABAP 노트와 같은 틀(v4.css: 왼쪽 메뉴, 가운데 읽기 칼럼, 어두운 코드 패널)로 새로 그려요.
import os, re
B = os.path.dirname(os.path.abspath(__file__)) + '/'
S = B + '../shared/'
OUT = B + '../../public/abap/keywords/index.html'
src = open(B + 'dict-src.html', encoding='utf-8').read()

# 데이터 + 데이터 준비(정렬, id, 검색용 비슷한 말)까지
data = src[src.index('const CATS'): src.index('// ---------- 도우미')]

# 원본 전체를 다루려고 묶음별로 더한 항목 (notes/abap/dict_add/*.js: D.push, Object.assign(DETAIL, ...))
import glob as _glob
_add = ''.join(open(f, encoding='utf-8').read() + '\n' for f in sorted(_glob.glob(B + 'dict_add/*.js')))
_cut = data.index('// ---------- 데이터 준비')
data = data[:_cut] + _add + data[_cut:]

# 흐름으로 보기 + 그림 (tools/sap_figures.py, notes/abap/dict_flows.py)
import sys, json
sys.path.insert(0, B + '../../tools'); sys.path.insert(0, B)
from sap_figures import build_dict
from dict_flows import FLOWS, KWFIG
_figs = build_dict()
_used = {b[1] for f in FLOWS for b in f['blocks'] if b[0] == 'fig'} | {x for v in KWFIG.values() for x in v}
_js = lambda o: json.dumps(o, ensure_ascii=False).replace('</', '<\\/')
import re as _re
data += '\nconst FIGS = ' + _js({k: [_figs[k][0], _re.sub(r'^그림 \d+\. ', '', _figs[k][1])] for k in sorted(_used)}) + ';\n'
data += 'const FLOWS = ' + _js(FLOWS) + ';\n'
data += 'const KWFIG = ' + _js(KWFIG) + ';\n'
# 수업 진도표 (dict_guide.md 2-2): 장 번호와 그 장에서 배운 항목 이름
data += 'const PROG = ' + _js(json.load(open(B + 'dict_progress.json', encoding='utf-8'))) + ';\n'
kwre = re.search(r'^const KW = .*$', src, re.M).group(0)

css = '''
/* ---- 키워드 사전 (노트 틀 위에 필요한 것만) ---- */
.nav-back { display: block; margin: -8px 0 14px; font-size: 13.5px; font-weight: 600; color: var(--accent-ink); text-decoration: none; }
.nav-back:hover { text-decoration: underline; }
.nav-opt { display: flex; align-items: center; gap: 8px; margin: 0 0 14px; font-size: 13.5px; color: var(--muted); cursor: pointer; }
.nav-opt input { width: 16px; height: 16px; accent-color: var(--accent); }
.tree .k-link { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 5px 8px; border-radius: 8px; color: var(--muted); text-decoration: none; font-family: var(--font-mono); font-size: 13px; font-weight: 400; line-height: 1.5; }
.tree .k-link:hover { color: var(--ink); background: #f3f5f8; }
.tree .k-link.on { background: var(--accent-soft); color: var(--accent-ink); font-weight: 600; }
.tree .k-link.obs { color: #b6bcc6; }
.tree .k-link .t { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tree .tc-sub { margin: 10px 8px 2px; font-size: 12px; font-weight: 600; color: var(--muted); letter-spacing: .02em; }
.tree .tc-sub:first-child { margin-top: 4px; }
.tag-core { flex: none; font-family: var(--font-body); font-size: 11px; font-weight: 600; color: var(--accent-ink); }
.grp-head .n { margin-left: 6px; font-weight: 500; color: var(--muted); }
details.cat > summary.grp-head { cursor: pointer; list-style: none; display: flex; align-items: center; }
details.cat > summary.grp-head::-webkit-details-marker { display: none; }
details.cat > summary.grp-head::before { content: '▸'; width: 14px; color: var(--muted); font-size: 11px; }
details.cat[open] > summary.grp-head::before { content: '▾'; }
h1.kwh { font-family: var(--font-mono); font-size: 34px; letter-spacing: -0.02em; overflow-wrap: anywhere; }
.badges { display: flex; flex-wrap: wrap; gap: 6px; margin: 16px 0 0; padding: 0; list-style: none; }
.badges li { margin: 0; padding: 2px 10px; border-radius: 999px; font-size: 13px; font-weight: 600; background: #f3f4f6; color: var(--ink-2); }
.badges li.obs { background: #fef2f2; color: #b91c1c; }
.badges li.core { background: var(--accent-soft); color: var(--accent-ink); }
.note-box { margin: 12px 0 0; padding: 10px 14px; border-radius: 10px; font-size: 15px; line-height: 1.7; }
.note-box b { margin-right: 6px; }
.note-box.obs { background: #fef2f2; color: #7f1d1d; }
.note-box.info { background: var(--accent-soft); color: var(--accent-ink); }
.note-box.order { background: var(--warn-soft); color: #92400e; }
.note-box.env { background: #f1f5f9; color: #334155; }
.note-box.chk { background: #f5f3ff; color: #5b21b6; }
.syn-toggle { margin: 4px 0 0; }
.syn-toggle small { margin-left: 4px; font-size: 12px; color: var(--muted); font-weight: 400; }
.opt-table td:first-child { width: 34%; }
.opt-table td:first-child code { white-space: normal; }
.opt-table td:last-child code { white-space: normal; }
.links { display: flex; flex-wrap: wrap; gap: 4px 14px; margin: 0; padding: 0; list-style: none; }
.links li { margin: 0; padding: 0; }
.links a { font-family: var(--font-mono); font-size: 14px; font-weight: 500; }
.pager { display: flex; justify-content: space-between; gap: 16px; margin-top: 56px; padding-top: 20px; border-top: 1px solid var(--line); font-size: 14px; }
.pager a { display: grid; gap: 2px; text-decoration: none; min-width: 0; }
.pager a span { font-size: 12.5px; font-weight: 500; color: var(--muted); }
.pager a b { font-family: var(--font-mono); font-weight: 600; color: var(--ink); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pager a.next { text-align: right; margin-left: auto; }
.pager a:hover b { color: var(--accent-ink); }
.cat-list td:first-child a { text-decoration: none; }
/* ---- 흐름으로 보기 ---- */
.tree .k-link.flow { font-family: inherit; font-size: 13.5px; }
.note-box.ver { background: #eef6ff; color: #1e3a5f; }
.flow-list { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; }
.flow-list a { display: block; padding: 10px 14px; border-radius: 10px; box-shadow: inset 0 0 0 1px var(--line); text-decoration: none; color: var(--ink); }
.flow-list a:hover { box-shadow: inset 0 0 0 1px var(--accent); background: var(--accent-soft); }
.flow-list b { display: block; font-weight: 600; }
.flow-list span { display: block; font-size: 14px; color: var(--muted); }
.shot.svgfig { margin: 14px 0 8px; }
.links.flows a { font-family: inherit; }
/* ---- 단계·먼저 볼 항목·수업 진도 (dict_guide.md 2-1, 2-2) ---- */
.badges li.lvl { background: #eef2f7; color: #334155; }
.badges li.learned { background: #ecfdf5; color: #047857; }
.pre-line { margin: 0 0 10px; font-size: 14.5px; line-height: 1.7; color: var(--muted); }
.prog-list { margin: 0; padding: 0; list-style: none; display: grid; gap: 14px; }
.prog-list > li { margin: 0; padding: 0; }
.prog-list .ch { display: block; margin: 0 0 4px; font-size: 14.5px; font-weight: 600; color: var(--ink); }
.prog-list .ch span { margin-right: 6px; color: var(--accent-ink); }
'''

markup = '''<header class="topbar">
  <button type="button" id="menu-btn" aria-controls="nav" aria-expanded="false"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>목록</span></button>
  <span class="tb-title" id="tb-cur" aria-live="polite"></span>
  <button type="button" id="search-btn" aria-controls="nav" aria-label="검색"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button>
</header>
<div class="backdrop" id="backdrop"></div>
<div class="shell">
<nav class="nav" id="nav" aria-label="키워드 목록">
  <a class="nav-brand" href="#">ABAP 7.58 키워드 사전</a>
  <a class="nav-back" href="../">← SAP ABAP 수업 정리 노트</a>
  <label class="nav-opt"><input id="hide-obs" type="checkbox"> 쓰지 말 것(옛 문법) 숨기기</label>
  <div class="nav-head">
    <input id="nav-q" class="nav-search" type="search" placeholder="키워드나 뜻 검색 (Ctrl K)" autocomplete="off" aria-label="키워드 검색">
    <button type="button" class="nav-close" id="nav-close" aria-label="목록 닫기"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  </div>
  <ul class="results" id="results" hidden></ul>
  <div id="tree"></div>
</nav>
<main id="page"></main>
</div>
'''

app = r'''
const $ = id => document.getElementById(id);
const GUI_RE = /\b(SE11|SE16|SE24|SE37|SE38|SE80|SE91|SE93|SM12|SM13|SM30|SM37|SM59|SU01|SU21|PFCG|STZBD|SAAB|SLG0|SLG1|ST22|SCDO|SPRO|ADT|Eclipse|SAP GUI)\b/;
const esc = t => String(t).replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
const reEsc = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function hl(t, q){ const e = esc(t); return q ? e.replace(new RegExp('(' + reEsc(esc(q)) + ')', 'ig'), '<mark>$1</mark>') : e; }
function store(k, v){ try { localStorage.setItem(k, v); } catch(e){} }
function load(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
// 트랜잭션 코드 분류: 다른 항목 본문에 나오는 코드 이름(SE11 등)에 링크를 걸어요. 원본 데이터는 그대로 두고 화면에서만 바꿔요.
const TC_GRP = ['개발', '테스트·디버깅', '사용자·권한', '시스템·운영', '이송'];
// SP01·SP02는 Support Package 표기(7.40 SP02 등)와 겹쳐서 자동 링크에서 빼요.
const TC_KEYS = entries.filter(e => e.c === 'tcode' && !['SP01', 'SP02'].includes(e.k)).map(e => e.k).sort((a, b) => b.length - a.length);
const TC_RE = TC_KEYS.length ? new RegExp('(\\[\\[[^\\]]*\\]\\])|(^|[^A-Za-z0-9_/])(' + TC_KEYS.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![A-Za-z0-9_])', 'g') : null;
const tcLink = (t, self) => (TC_RE && typeof t === 'string') ? t.replace(TC_RE, (m, lk, pre, k) => lk ? lk : k === self ? m : pre + '[[' + k + ']]') : t;
entries.forEach(e => {
  const self = e.c === 'tcode' ? e.k : null;
  if (!self) e.a = tcLink(e.a);
  const d = e.det; if (!d) return;
  ['p', 'n'].forEach(f => { if (d[f]) d[f] = d[f].map(t => tcLink(t, self)); });
  (d.g || []).forEach(g => g[1].forEach(r => { r[1] = tcLink(r[1], self); }));
});
''' + kwre + r'''
// 코드 색: 노트와 같은 토큰 이름(tk-k, tk-s, tk-c)
function paint(src){
  return src.split('\n').map(line => {
    if (/^\*/.test(line)) return '<span class="tk-c">' + esc(line) + '</span>';
    let out = '', rest = line;
    const re = /('[^']*'|`[^`]*`|\|[^|]*\||"[^\n]*$)/;
    while (rest.length){
      const m = rest.match(re);
      if (!m){ out += esc(rest).replace(KW, '<span class="tk-k">$1</span>'); break; }
      out += esc(rest.slice(0, m.index)).replace(KW, '<span class="tk-k">$1</span>');
      out += m[0].startsWith('"') ? '<span class="tk-c">' + esc(m[0]) + '</span>' : '<span class="tk-s">' + esc(m[0]) + '</span>';
      rest = rest.slice(m.index + m[0].length);
    }
    return out;
  }).join('\n');
}
const code = (src, cap) => '<figure class="code" data-lang="abap"><figcaption><span>' + (cap || 'ABAP') + '</span><button type="button" class="copy" aria-label="코드 복사">복사</button></figcaption><pre><code class="abap">' + paint(src) + '</code></pre></figure>';
const tableWrap = (heads, rows, cls) => '<div class="table-wrap"><table data-cols="' + heads.length + '"' + (cls ? ' class="' + cls + '"' : '') + '><thead><tr>' + heads.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' +
  rows.map(r => '<tr>' + r.map((c, i) => '<td data-label="' + esc(heads[i]) + '">' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';

// ---------- 검색 ----------
function score(e, ql, terms){
  const k = e.k.toLowerCase();
  let s = 0;
  const al = e.det && e.det.al ? e.det.al.join(' | ').toLowerCase() : '';
  if (k === ql) s = 100; else if (k.startsWith(ql)) s = 80; else if (k.includes(ql)) s = 60;
  else if (al && al.includes(ql)) s = 58;
  else {
    const hay = (e.d + ' ' + e.s + ' ' + e.a + ' ' + CATS[e.c]).toLowerCase(), desc = e.d.toLowerCase();
    if (terms.some(t => k.includes(t))) s = 55;
    else if (desc.includes(ql)) s = 45;
    else if (terms.some(t => desc.includes(t))) s = 40;
    else if (hay.includes(ql)) s = 30;
    else if (e.x.includes(ql)) s = 20;
    else if (terms.some(t => hay.includes(t) || e.x.includes(t))) s = 10;
  }
  return s && e.o ? s - 5 : s;
}
function search(q){
  const ql = q.trim().toLowerCase(); if (!ql) return null;
  const terms = [];
  Object.keys(SYN).forEach(w => { if (ql.includes(w)) SYN[w].forEach(t => terms.push(t.toLowerCase())); });
  return entries.map(e => [e, score(e, ql, terms)]).filter(x => x[1] > 0)
    .sort((a, b) => b[1] - a[1] || a[0].i - b[0].i).map(x => x[0]).slice(0, 40);
}

// ---------- 왼쪽 목록 ----------
let current = null;
const openCats = new Set();
document.addEventListener('toggle', ev => { const d = ev.target; if (d.classList && d.classList.contains('cat')) { d.open ? openCats.add(d.dataset.c) : openCats.delete(d.dataset.c); } }, true);
function renderTree(){
  const hide = $('hide-obs').checked;
  $('tree').innerHTML = '<p class="grp-head">흐름으로 보기<span class="n">' + FLOWS.length + '</span></p><ul class="tree">' + FLOWS.map(f =>
    '<li><a class="k-link flow' + (current === f.id ? ' on' : '') + '" href="#' + f.id + '"><span class="t">' + esc(f.title) + '</span></a></li>').join('') + '</ul>' + catOrder.map(c => {
    const list = entries.filter(e => e.c === c && (!hide || !e.o));
    if (!list.length) return '';
    const open = openCats.has(c) || list.some(e => e.id === current);
    const li = e => '<li><a class="k-link' + (e.o ? ' obs' : '') + (current === e.id ? ' on' : '') + '" href="#' + e.id + '"><span class="t">' + esc(e.k) + '</span>' +
      (e.core ? '<span class="tag-core">핵심</span>' : '') + '</a></li>';
    const body = c === 'tcode' ? TC_GRP.map(g => { const sub = list.filter(e => e.det && e.det.grp === g); return sub.length ? '<li class="tc-sub">' + esc(g) + '</li>' + sub.map(li).join('') : ''; }).join('') : list.map(li).join('');
    return '<details class="cat" data-c="' + c + '"' + (open ? ' open' : '') + '><summary class="grp-head">' + CATS[c] + '<span class="n">' + list.length + '</span></summary><ul class="tree">' + body + '</ul></details>';
  }).join('');
}
function renderResults(){
  const raw = $('nav-q').value.trim(), r0 = search(raw);
  if (!r0){ $('results').hidden = true; $('tree').hidden = false; return; }
  const ql = raw.toLowerCase();
  const fr = FLOWS.filter(f => (f.title + ' ' + f.lead).toLowerCase().includes(ql)).map(f => ({id: f.id, k: f.title, c: null, flow: true, d: f.lead.replace(/\[\[|\]\]/g, '')}));
  const r = fr.concat(r0);
  $('tree').hidden = true; $('results').hidden = false; nav.scrollTop = 0;
  if (!r.length){ $('results').innerHTML = '<li class="empty">맞는 키워드가 없어요. 영어 키워드(예: READ)나 한국어 뜻(예: 읽기)으로 찾아봐요.</li>'; return; }
  $('results').innerHTML = r.map(e => {
    const d = e.d.length > 70 ? e.d.slice(0, 70) + '…' : e.d;
    return '<li><a href="#' + e.id + '"><span class="r-name">' + hl(e.k, raw) + '</span><span class="r-ch">' + (e.flow ? '흐름으로 보기' : CATS[e.c]) + (e.o ? ' · 옛 문법' : '') + '</span><span class="r-desc">' + esc(d) + '</span></a></li>';
  }).join('');
}

// ---------- 본문 ----------
let synPick = load('dict.syn');
const synMode = () => synPick === 'new' ? 'new' : 'old';
function renderHome(){
  document.title = 'ABAP 7.58 키워드 사전';
  $('tb-cur').textContent = '';
  const counts = {}; entries.forEach(e => { counts[e.c] = (counts[e.c] || 0) + 1; });
  const core = navOrder.filter(e => e.core), verList = navOrder.filter(e => VER[e.k]);
  const link = e => '<li><a href="#' + e.id + '">' + esc(e.k) + '</a></li>';
  let h = '<header class="masthead"><p class="kicker">SAP CODE 부트캠프 수업 노트</p><h1>ABAP 7.58 키워드 사전</h1>' +
    '<p class="sub">키워드 ' + entries.length + '개를 한국어로 정리했어요. 왼쪽 목록이나 검색에서 고르면 그 키워드만 열려요.</p>' +
    '<p class="meta"><span>SAP S/4HANA 2023</span><span>ABAP 7.58</span><span>핵심 ' + core.length + '개</span><span>구·신 문법 비교 ' + verList.length + '개</span><span>쓰지 말 것 ' + entries.filter(e => e.o).length + '개</span></p></header>';
  const progCh = PROG.map(c => [c, c.entries.filter(k => byKey[k])]).filter(x => x[1].length);
  if (progCh.length) h += '<h3>지금까지 배운 키워드</h3><p>수업 노트의 장 순서대로 모았어요. 수업에서 배운 키워드 페이지에는 "수업에서 배움" 표시가 붙어 있어요.</p><ol class="prog-list">' +
    progCh.map(([c, ks]) => '<li><span class="ch"><span>' + c.ch + '장</span>' + esc(c.title) + '</span><ul class="links">' + ks.map(k => link(byKey[k])).join('') + '</ul></li>').join('') + '</ol>';
  h += '<h3>흐름으로 보기</h3><p>키워드가 실제로 어떤 순서로 실행되고 값이 어디로 가는지 그림으로 정리했어요. 모두 ABAP 7.58 기준이에요.</p><ul class="flow-list">' +
    FLOWS.map(f => '<li><a href="#' + f.id + '"><b>' + esc(f.title) + '</b><span>' + esc(f.lead.replace(/\[\[|\]\]/g, '')) + '</span></a></li>').join('') + '</ul>';
  h += '<h3>자주 쓰는 핵심 키워드</h3><p>수업에서 자주 쓰는 키워드예요. 옵션 표와 주의할 점이 가장 자세해요.</p><ul class="links">' + core.map(link).join('') + '</ul>';
  h += '<h3>구문법과 신문법 비교</h3><p>수업에서는 구문법(7.40 이전 형태)을 기본으로 써요. 키워드 페이지의 "코드 예"는 구문법으로 먼저 열리고, 위 전환 버튼으로 신문법(7.40 이후 형태)을 볼 수 있어요. 한 번 고른 쪽은 다른 페이지에도 그대로 적용돼요.</p><ul class="links">' + verList.map(link).join('') + '</ul>';
  h += '<h3>분류별로 보기</h3>' + tableWrap(['분류', '키워드 예', '개수'], catOrder.filter(c => counts[c]).map(c => {
    const first = navOrder.find(e => e.c === c && !e.o) || navOrder.find(e => e.c === c);
    const sample = entries.filter(e => e.c === c && !e.o).slice(0, 3).map(e => '<code>' + esc(e.k) + '</code>').join(' ');
    return ['<a href="#' + first.id + '">' + CATS[c] + '</a>', sample, counts[c] + '개'];
  }), 'cat-list');
  h += '<h3>페이지 읽는 법</h3><ol><li>설명과 기본 형태로 무엇을 하는 키워드인지 봐요.</li><li>순서가 정해진 키워드는 노란 상자에 순서를 적었어요.</li><li>옵션은 "어떤 줄? / 어디서 어디로? / 어느 필드?"처럼 묶어서 표로 정리했어요.</li><li>주의할 점과 확인 필요를 읽고, 더 자세한 내용은 원문 링크에서 봐요.</li></ol>';
  h += '<h3>원문 전체를 한국어로 보려면</h3><p>키워드 페이지의 원문 링크를 열고, Edge나 Chrome에서 오른쪽 클릭 → "한국어로 번역"을 누르면 돼요. 이 사전의 설명은 원문을 옮긴 것이 아니라 직접 쓴 요약이에요.</p>';
  h += '<p class="foot">개인 학습용 자료예요. SAP의 공식 문서가 아니에요. 정확한 문법과 전체 설명은 원문 페이지를 기준으로 해요.</p>';
  $('page').innerHTML = h;
}
function renderEntry(e){
  document.title = e.k + ' · ABAP 7.58 키워드 사전';
  $('tb-cur').textContent = e.k;
  const det = e.det, vr = VER[e.k];
  const pos = navOrder.indexOf(e), prev = navOrder[pos - 1], next = navOrder[pos + 1];
  const lvl = det && ['입문', '기본', '심화'].includes(det.lvl) ? det.lvl : '';
  const pre = det && Array.isArray(det.pre) ? det.pre.filter(k => k !== e.k).slice(0, 3) : [];
  const lc = learnedCh[e.k];
  let h = '<header class="masthead">' + (pre.length ? '<p class="pre-line">먼저 보면 좋아요: ' + pre.map(k => byKey[k] ? '<a href="#' + byKey[k].id + '"><code>' + esc(k) + '</code></a>' : '<code>' + esc(k) + '</code>').join(' · ') + '</p>' : '') +
    '<p class="kicker">' + CATS[e.c] + '</p><h1 class="kwh">' + esc(e.k) + '</h1><p class="sub">' + esc(e.d) + '</p>';
  const b = [];
  if (lvl) b.push('<li class="lvl">' + lvl + '</li>');
  if (lc) b.push('<li class="learned">수업에서 배움 · ' + lc.ch + '장</li>');
  if (e.o) b.push('<li class="obs">쓰지 말 것 · 옛 문법</li>');
  if (e.core) b.push('<li class="core">핵심 키워드</li>');
  if (vr) b.push('<li>구·신 비교</li>');
  if (b.length) h += '<ul class="badges">' + b.join('') + '</ul>';
  h += '</header>';
  const isTc = e.c === 'tcode';
  if (isTc) h += '<p class="note-box env"><b>화면 안내</b>키워드 문서 밖 내용이에요. S/4HANA 2023 SAP GUI·ADT 기준이라 시스템마다 다를 수 있어요.</p>' +
    (det && det.grp ? '<p class="cap-note">묶음: ' + esc(det.grp) + (det.al && det.al.length ? ' · 이렇게도 찾아요: ' + det.al.map(esc).join(', ') : '') + '</p>' : '');
  if (e.o) h += '<p class="note-box obs"><b>옛 문법</b>원문에서 Obsolete로 분류된 키워드예요. 남의 코드에서 읽을 줄만 알면 되고, 새 코드에서는 아래 "대신 쓸 것"을 써요.</p>';
  if (vr){
    const m = synMode();
    const pane = (k, c, notes) => '<div class="syn-pane" data-m="' + k + '"' + (m === k ? '' : ' hidden') + '>' + code(c, k === 'old' ? 'ABAP · 구문법' : 'ABAP · 신문법') +
      (notes && notes.length ? '<ul>' + notes.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul>' : '') + '</div>';
    h += '<h3>코드 예</h3><div class="view-toggle syn-toggle" role="group" aria-label="문법 버전 고르기">' +
      '<button type="button" data-syn="old" aria-pressed="' + (m === 'old') + '">구문법<small>수업 형태</small></button>' +
      '<button type="button" data-syn="new" aria-pressed="' + (m === 'new') + '">신문법<small>' + esc(vr.v || '7.40 이후') + '</small></button></div>' +
      pane('old', vr.o, vr.od) + pane('new', vr.n, vr.nd);
  }
  if (e.s) h += '<h3>' + (vr ? '기본 형태 (원문 기준)' : '기본 형태') + '</h3>' + code(e.s);
  if (KWFIG[e.k]) h += '<h3>그림</h3>' + KWFIG[e.k].map(figHtml).join('');
  const fl = flowsFor(e.k);
  if (fl.length) h += '<h3>흐름으로 보기</h3><ul class="links flows">' + fl.map(f => '<li><a href="#' + f.id + '">' + esc(f.title) + '</a></li>').join('') + '</ul>';
  if (e.a) h += '<h3>' + (e.o ? '대신 쓸 것' : '함께 알아 두기') + '</h3><p class="note-box info">' + kwl(esc(e.a)) + '</p>';
  if (det){
    if (det.p && det.p.length) h += '<h3>자세히</h3>' + det.p.map(t => '<p>' + kwl(esc(t)) + '</p>').join('');
    if (det.order) h += '<h3>순서</h3><p class="note-box order"><b>순서 중요</b>' + esc(det.order) + '</p>';
    const hd = det.h || ['옵션', '하는 일', '예'];
    det.g.forEach(g => {
      const gh = g[2] || hd;
      h += '<h3>' + esc(g[0]) + '</h3>' + tableWrap(gh, g[1].map(r => ['<code>' + kwl(esc(r[0])) + '</code>', kwl(esc(r[1])), r[2] ? '<code>' + kwl(esc(r[2])) + '</code>' : ''].slice(0, gh.length)), 'opt-table');
    });
    if (det.n && det.n.length) h += '<h3>주의할 점</h3><ol>' + det.n.map(t => '<li>' + kwl(esc(t)) + '</li>').join('') + '</ol>';
    const guiTxt = [e.a, det.order].concat(det.p || [], det.n || [], det.chk || [], det.g.map(g => g[1].map(r => r.join(' ')).join(' '))).join(' ');
    if (!isTc && GUI_RE.test(guiTxt)) h += '<p class="note-box env"><b>화면 안내</b>트랜잭션·도구 이름과 화면 설명은 키워드 문서 밖 내용이에요. S/4HANA 2023의 SAP GUI·ADT 기준이라 시스템마다 다를 수 있어요.</p>';
    if (det.chk && det.chk.length) h += '<h3>확인 필요</h3>' + det.chk.map(t => '<p class="note-box chk"><b>확인 필요</b>' + esc(t) + '</p>').join('');
  }
  h += '<h3>원문</h3>' + (e.f ? '<p><a href="https://help.sap.com/doc/abapdocu_758_index_htm/7.58/en-US/' + e.f + '" target="_blank" rel="noopener">' + e.f + ' ↗</a>' + (det && det.src ? det.src.map(x => ' · <a href="https://help.sap.com/doc/abapdocu_758_index_htm/7.58/en-US/' + x + '" target="_blank" rel="noopener">' + x + ' ↗</a>').join('') : '') + '<br><span class="cap-note">SAP 온라인 도움말(7.58)이 새 탭에서 열려요. 브라우저 번역으로 한국어로 볼 수 있어요.</span></p>'
    : isTc ? '<p class="cap-note">키워드 문서에 없는 내용이에요. 트랜잭션 코드는 ABAP 키워드 문서가 다루지 않는 SAP GUI 화면 안내예요.</p>'
    : '<p class="cap-note">이 키워드는 원문 파일을 따로 찾지 못했어요.</p>');
  const same = navOrder.filter(x => x.c === e.c && x !== e && !x.o);
  if (same.length) h += '<h3>같은 분류의 키워드</h3><ul class="links">' + same.map(x => '<li><a href="#' + x.id + '">' + esc(x.k) + '</a></li>').join('') + '</ul>';
  h += '<nav class="pager" aria-label="이전·다음 키워드">' + (prev ? '<a class="prev" href="#' + prev.id + '"><span>← 이전</span><b>' + esc(prev.k) + '</b></a>' : '') +
    (next ? '<a class="next" href="#' + next.id + '"><span>다음 →</span><b>' + esc(next.k) + '</b></a>' : '') + '</nav>';
  $('page').innerHTML = h;
}

// ---------- 흐름으로 보기 ----------
const byKey = Object.fromEntries(entries.map(e => [e.k, e]));
const flowById = Object.fromEntries(FLOWS.map(f => [f.id, f]));
// 수업 진도: 항목 이름 → 배운 장
const learnedCh = {}; PROG.forEach(c => c.entries.forEach(k => { if (!(k in learnedCh)) learnedCh[k] = c; }));
const kwl = t => t.replace(/\[\[([^\]]+)\]\]/g, (m, k) => byKey[k] ? '<a href="#' + byKey[k].id + '"><code>' + esc(k) + '</code></a>' : '<code>' + esc(k) + '</code>');
const figHtml = id => FIGS[id] ? '<figure class="shot svgfig">' + FIGS[id][0] + '<figcaption>' + esc(FIGS[id][1]) + '</figcaption></figure>' : '';
const flowsFor = k => FLOWS.filter(f => JSON.stringify(f.blocks).includes('[[' + k + ']]') || f.lead.includes('[[' + k + ']]'));
function renderFlow(f){
  document.title = f.title + ' · ABAP 7.58 키워드 사전';
  $('tb-cur').textContent = f.title;
  let h = '<header class="masthead"><p class="kicker">흐름으로 보기 · ABAP 7.58 기준</p><h1>' + esc(f.title) + '</h1><p class="sub">' + kwl(f.lead) + '</p></header>';
  f.blocks.forEach(b => {
    const [t, a, c] = b;
    if (t === 'p') h += '<p>' + kwl(a) + '</p>';
    else if (t === 'h') h += '<h3>' + esc(a) + '</h3>';
    else if (t === 'fig') h += figHtml(a);
    else if (t === 'code') h += code(a, c);
    else if (t === 'ol' || t === 'ul') h += '<' + t + '>' + a.map(x => '<li>' + kwl(x) + '</li>').join('') + '</' + t + '>';
    else if (t === 'table') h += tableWrap(a, c.map(r => r.map(kwl)));
    else if (t === 'ver') h += '<p class="note-box ver"><b>7.58 기준</b>' + kwl(a) + '</p>';
    else if (t === 'warn') h += '<p class="note-box order"><b>주의</b>' + kwl(a) + '</p>';
  });
  h += '<p class="foot">개인 학습용 자료예요. SAP의 공식 문서가 아니에요. 정확한 동작은 원문(ABAP Keyword Documentation 7.58)과 ABAP 편집기의 F1로 확인해요.</p>';
  const pos = FLOWS.indexOf(f), prev = FLOWS[pos - 1], next = FLOWS[pos + 1];
  h += '<nav class="pager" aria-label="이전·다음 흐름">' + (prev ? '<a class="prev" href="#' + prev.id + '"><span>← 이전 흐름</span><b>' + esc(prev.title) + '</b></a>' : '') +
    (next ? '<a class="next" href="#' + next.id + '"><span>다음 흐름 →</span><b>' + esc(next.title) + '</b></a>' : '') + '</nav>';
  $('page').innerHTML = h;
}
// ---------- 이동 ----------
const hashId = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (_) { return ''; } };
function route(id){
  const key = id === undefined ? hashId() : id;
  const e = byId[key], fl = flowById[key];
  current = e ? e.id : fl ? fl.id : null;
  if (e) renderEntry(e); else if (fl) renderFlow(fl); else renderHome();
  renderTree();
  window.scrollTo(0, 0);
  const cur = $('tree').querySelector('.k-link.on');
  if (cur && !$('tree').hidden) cur.scrollIntoView({block: 'center'});
}
function navigate(id){
  const target = byId[id] || flowById[id] ? id : '';
  try { if (hashId() !== target) history.pushState({id: target}, '', target ? '#' + target : location.pathname + location.search); } catch (_) {}
  route(target);
}
const nav = $('nav'), backdrop = $('backdrop'), narrow = window.matchMedia('(max-width: 1023px)');
function openNav(focus){ nav.classList.add('open'); backdrop.classList.add('show'); $('menu-btn').setAttribute('aria-expanded', 'true'); if (focus) setTimeout(() => $('nav-q').focus(), 60); }
function closeNav(){ nav.classList.remove('open'); backdrop.classList.remove('show'); $('menu-btn').setAttribute('aria-expanded', 'false'); }
document.addEventListener('click', ev => {
  const s = ev.target.closest('[data-syn]');
  if (s){ synPick = s.dataset.syn; store('dict.syn', synPick);
    document.querySelectorAll('[data-syn]').forEach(x => x.setAttribute('aria-pressed', x.dataset.syn === synPick ? 'true' : 'false'));
    document.querySelectorAll('.syn-pane').forEach(p => { p.hidden = p.dataset.m !== synPick; }); return; }
  const cp = ev.target.closest('.copy');
  if (cp){ const txt = cp.closest('figure').querySelector('pre').innerText;
    const done = () => { cp.textContent = '복사됨'; cp.dataset.state = 'done'; setTimeout(() => { cp.textContent = '복사'; delete cp.dataset.state; }, 1400); };
    try { navigator.clipboard.writeText(txt).then(done, () => {}); } catch (_) {} return; }
  if (ev.defaultPrevented || ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
  const a = ev.target.closest('a[href^="#"]'); if (!a) return;
  ev.preventDefault();
  if (narrow.matches) closeNav();
  navigate(decodeURIComponent(a.getAttribute('href').slice(1)));
});
window.addEventListener('popstate', ev => route(ev.state && 'id' in ev.state ? ev.state.id : hashId()));
window.addEventListener('hashchange', () => { if (hashId() !== (current || '')) route(hashId()); });
$('menu-btn').addEventListener('click', () => nav.classList.contains('open') ? closeNav() : openNav(false));
$('search-btn').addEventListener('click', () => openNav(true));
$('nav-close').addEventListener('click', closeNav);
backdrop.addEventListener('click', closeNav);
let t; $('nav-q').addEventListener('input', () => { clearTimeout(t); t = setTimeout(renderResults, 60); });
$('nav-q').addEventListener('keydown', ev => { if (ev.key === 'Enter'){ const a = $('results').querySelector('a'); if (a){ ev.preventDefault(); a.click(); } } });
document.addEventListener('keydown', ev => {
  if ((ev.key === 'k' || ev.key === 'K') && (ev.ctrlKey || ev.metaKey)){ ev.preventDefault(); if (narrow.matches) openNav(true); else $('nav-q').focus(); }
  else if (ev.key === 'Escape'){ if ($('nav-q').value){ $('nav-q').value = ''; renderResults(); } else closeNav(); }
});
$('hide-obs').checked = load('dict.hideObs') === '1';
$('hide-obs').addEventListener('change', () => { store('dict.hideObs', $('hide-obs').checked ? '1' : '0'); renderTree(); });
route();
'''

head = '''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ABAP 7.58 키워드 사전</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<style>
''' + open(S + 'fonts.css', encoding='utf-8').read() + open(S + 'v4.css', encoding='utf-8').read() + css + '''
</style>
</head>
<body>
'''
out = head + markup + '<script>\n' + data + app + '</script>\n</body>\n</html>\n'
os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, 'w', encoding='utf-8').write(out)
print(len(out), 'bytes')
