# ABAP 7.58 키워드 사전 → public/abap/keywords/index.html
# 원본(dict-src.html)의 데이터와 스크립트는 그대로 쓰고, 디자인만 노트(v4)와 맞춰요.
import os, re
B = os.path.dirname(os.path.abspath(__file__)) + '/'
S = B + '../shared/'
OUT = B + '../../public/abap/keywords/index.html'
src = open(B + 'dict-src.html', encoding='utf-8').read()

css0 = src[src.index('<style>\n') + 8: src.index('</style>\n\n\n<header')]
script = src[src.index('<script>\nconst CATS'): src.rindex('</script>') + 9]
body = src[src.index('<div class="layout">'): src.index('<script>\nconst CATS')]
body = body.replace('<label class="side-opt">', '<a class="side-back" href="../">← SAP ABAP 수업 정리 노트</a>\n    <label class="side-opt">', 1)

# 1) 색·글꼴: 다크 모드를 빼고 노트 색으로 바꿔요
css = css0[css0.index('* { box-sizing'):]
root = '''
:root {
  --bg: #ffffff; --surface: #f9fafb; --fill: #f3f4f6;
  --line: rgb(3 7 18 / 0.07); --line-strong: rgb(3 7 18 / 0.16);
  --faint: #9ca3af; --muted: #6b7280; --sub: #6b7280; --text: #374151; --strong: #1f2937; --heading: #030712;
  --accent: #0ea5e9; --accent-strong: #0369a1; --accent-soft: rgb(14 165 233 / 0.1); --on-accent: #ffffff;
  --warn-bg: #fffbeb; --warn-text: #b45309;
  --obs-bg: #fef2f2;  --obs-text: #b91c1c;
  --info-bg: rgb(14 165 233 / 0.08); --info-text: #0369a1;
  --check-bg: #f5f3ff; --check-text: #6d28d9;
  --code-bg: #1a1b26; --code-text: #c0caf5; --code-kw: #bb9af7; --code-st: #9ece6a; --code-cm: #7a84ad;
  --overlay: rgb(15 23 42 / 0.45);
  --shadow: 0 1px 2px rgba(0,0,0,.08);
  --font: 'Pretendard', -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif;
  --mono: 'JetBrains Mono', 'Pretendard', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --bar: 56px;
  color-scheme: light;
}
'''
# 2) 노트와 맞추는 덧칠
over = '''
/* ---- 노트(v4) 디자인에 맞춘 부분 ---- */
body { color: var(--text); font-size: 16.5px; line-height: 1.85; letter-spacing: -0.012em; }
a { font-weight: 600; }
.header { border-bottom: 1px solid var(--line); background: rgb(255 255 255 / .92); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
.logo { font-size: 16px; gap: 10px; }
.logo-mark { width: 26px; height: 26px; border-radius: 8px; background: var(--heading); font-size: 11px; font-weight: 600; }
.side-back { display: none; }
.back { display: inline-flex; align-items: center; gap: 4px; margin-left: 8px; padding: 4px 10px; border-radius: 999px; font-size: 13px; font-weight: 600; color: var(--accent-strong); background: var(--accent-soft); white-space: nowrap; }
.back:hover { background: rgb(14 165 233 / 0.16); }
.search-btn { border-radius: 10px; background: var(--surface); box-shadow: inset 0 0 0 1px var(--line-strong); font-size: 14px; }
.search-btn:hover { box-shadow: inset 0 0 0 1px var(--accent); }
kbd { background: #fff; box-shadow: inset 0 0 0 1px var(--line-strong); }
.sidebar { border-right: 1px solid var(--line); padding: 24px 16px 48px 22px; }
.content { border-left: 0; padding: 56px 48px 96px; }
.article { max-width: 760px; margin: 0 auto; }
.side-opt { font-size: 13.5px; margin: 0 4px 18px; }
.side-sec h5 { padding: 6px 8px 4px; font-size: 13px; font-weight: 700; color: var(--heading); }
.side-sec li a { padding: 5px 8px; border-radius: 8px; color: var(--muted); font-size: 14px; font-weight: 400; }
.side-sec li a:hover { background: #f3f5f8; color: var(--heading); }
.side-sec li a[aria-current="page"] { background: var(--accent-soft); color: var(--accent-strong); font-weight: 600; }
.side-sec li a .k { font-size: 13.5px; }
.badge-d { font-size: 11px; font-weight: 600; padding: 0 6px; border-radius: 999px; }
.eyebrow { font-size: 14px; font-weight: 600; color: var(--accent); }
h1 { font-size: 40px; line-height: 1.3; letter-spacing: -0.028em; }
h1.kw { font-size: 34px; letter-spacing: -0.02em; overflow-wrap: anywhere; }
.lead { font-size: 17.5px; line-height: 1.8; color: var(--heading); }
h2 { margin: 56px 0 14px; padding-top: 0; border-top: 0; font-size: 22px; letter-spacing: -0.02em; }
.pill { border-radius: 999px; padding: 2px 10px; }
pre.code { border: 0; border-radius: 14px; padding: 16px 20px 18px; font-size: 13.5px; line-height: 1.8;
  box-shadow: 0 0 0 1px rgb(255 255 255 / 0.06), 0 8px 24px -12px rgb(15 17 30 / 0.55); scrollbar-width: thin; scrollbar-color: #3b4261 transparent;
  font-variant-ligatures: none; font-feature-settings: 'calt' 0, 'liga' 0; }
pre.code .kw { font-weight: 400; }
pre.code .cm { font-style: italic; }
.callout { border-radius: 12px; padding: 12px 16px; font-size: 15px; }
.syn-tabs { border-radius: 10px; padding: 3px; gap: 2px; background: #f3f4f6; }
.syn-tab { border-radius: 8px; font-size: 14px; padding: 6px 10px; }
.row { padding: 16px 0; border-top: 1px solid var(--line); }
.row .opt { font-family: var(--mono); font-size: 13.5px; font-weight: 600; color: var(--heading); background: rgb(3 7 18 / 0.04); border-radius: 6px; }
.row .ex code { background: var(--surface); box-shadow: inset 0 0 0 1px var(--line); border-radius: 6px; color: var(--strong); }
.src-card { border-radius: 12px; background: var(--surface); box-shadow: inset 0 0 0 1px var(--line); }
.chips a { border-radius: 999px; padding: 4px 12px; font-size: 13.5px; font-weight: 500; background: #fff; box-shadow: inset 0 0 0 1px var(--line-strong); }
.chips a:hover { box-shadow: inset 0 0 0 1px var(--accent); background: var(--accent-soft); }
.pager a { border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--line-strong); }
.pager a:hover { background: var(--surface); }
.pager .next { background: var(--accent-soft); box-shadow: none; }
.stat { border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--line); }
.lrow .ico { border-radius: 10px; }
.lrow:hover { background: #f3f5f8; }
.toc { padding: 56px 16px 40px 8px; }
.toc h5 { color: var(--heading); font-weight: 700; }
.toc button.on { color: var(--accent-strong); background: var(--accent-soft); }
.dialog { border-radius: 16px; box-shadow: 0 20px 60px rgb(15 23 42 / .25); }
.dialog-top { border-radius: 10px; background: var(--surface); box-shadow: inset 0 0 0 1px var(--line-strong); }
.res { border-radius: 10px; }
.res.sel { background: #f3f5f8; }
.foot { border-top: 1px solid var(--line); padding-top: 24px; }
@media (max-width: 900px) {
  .back { display: none; }
  .side-back { display: block; margin: 0 4px 16px; padding: 10px 12px; border-radius: 10px; background: var(--accent-soft); color: var(--accent-strong); font-size: 14px; }
  .content { padding: 28px max(20px, env(safe-area-inset-right, 0px)) 72px max(20px, env(safe-area-inset-left, 0px)); }
  h1 { font-size: 30px; } h1.kw { font-size: 28px; }
  h2 { margin: 44px 0 12px; padding: 0; margin-left: 0; margin-right: 0; font-size: 20px; }
  body { font-size: 16px; line-height: 1.8; }
  .sidebar { border-right: 0; }
  .side-sec li a { padding: 9px 8px; font-size: 15px; }
  .search-btn { box-shadow: none; }
}
@media (max-width: 640px) { pre.code { font-size: 12.5px; padding: 14px 16px; } }
'''
# 3) 머리 막대: ABAP 노트로 돌아가는 길을 넣어요
header = '''<header class="header">
  <button class="menu-btn" id="menuBtn" type="button" aria-label="목록 열기" aria-expanded="false">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
  </button>
  <a class="logo" href="#"><span class="logo-mark">AB</span>ABAP 7.58 키워드 사전</a>
  <a class="back" href="../">← 수업 정리 노트</a>
  <button class="search-btn tap" id="openSearch" type="button" aria-label="키워드 검색 열기">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
    <span>키워드 검색</span><kbd>Ctrl K</kbd>
  </button>
</header>

'''
head = '''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>ABAP 7.58 키워드 사전</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<style>
''' + open(S + 'fonts.css', encoding='utf-8').read() + root + css + over + '''
</style>
</head>
<body>
'''
assert 'prefers-color-scheme' not in css.split('* { box-sizing')[0]
out = head + header + body + script + '\n</body>\n</html>\n'
os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, 'w', encoding='utf-8').write(out)
print(len(out), 'bytes')
