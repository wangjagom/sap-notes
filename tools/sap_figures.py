#!/usr/bin/env python3
"""옛 SAP Library 도움말 모양의 SVG 그림 생성기.
ABAP 노트(그림 2~10)와 키워드 사전(흐름 그림)이 같이 써요.
사용: from sap_figures import build; figs = build()  # {id: (svg, caption)}
"""
import html, json, os, re

OUT = os.path.dirname(os.path.abspath(__file__))
CODE = 'font-family="Courier New, Courier, monospace" font-size="12" font-weight="bold" fill="#000"'
CELL = 'font-family="Courier New, Courier, monospace" font-size="11" font-weight="bold" fill="#000"'
TITLE = 'font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#000"'
LABEL = 'font-family="Arial, Helvetica, sans-serif" font-size="11" fill="#000"'
SH, LH, PAD, CW, GAP = 5, 16, 16, 7.2, 20
FILL = "#99CCFF"
NAVY = "#000080"
CIRC = "①②③④⑤⑥⑦⑧⑨⑩"
LABELB = 'font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#000"'


def _is_note(ln):
    """코드가 아닌 설명 줄인지: 한글이 들어 있거나 '* '로 시작하는 제목 줄이에요(ABAP 주석 '"'은 코드로 봐요)."""
    b = ln.strip()
    if '"' in b:
        b = b.split('"')[0].strip()
        if not b:
            return False
    return b.startswith("* ") or bool(re.search("[가-힣]", b))
MODE = "narrow"   # "wide": 선 왼쪽 설명을 왼쪽에 쓰는 넓은 그림
AH = 7
RH = 18   # grid row height
e = html.escape


class Fig:
    def __init__(self, title, width):
        self.p, self.title, self.width, self.maxy = [], title, width, 0
        self.rx, self.lo, self.nal = 0, 47, 0   # 그린 내용의 오른쪽 끝, 왼쪽 끝, 선 설명 개수

    def _y(self, y):
        self.maxy = max(self.maxy, y)

    def text(self, x, y, s, kind=CODE):
        if kind != CODE and kind != CELL and any(c in CIRC for c in s):
            # 단계 번호(①…)는 작은 남색 "STEP n"으로 그려요
            out = ""
            for part in re.split("([" + CIRC + "])", s):
                if part and part in CIRC:
                    out += f'<tspan font-size="9" font-weight="bold" fill="{NAVY}" letter-spacing="0.5">STEP {CIRC.index(part) + 1}</tspan>'
                elif part:
                    if out and part[:1] == " ":   # STEP n 뒤 띄어쓰기가 사라지지 않게 간격을 줘요
                        out += f'<tspan dx="5">{e(part[1:])}</tspan>'
                    else:
                        out += f'<tspan>{e(part)}</tspan>'
            self.p.append(f'<text x="{x:.1f}" y="{y:.1f}" {kind}>{out}</text>')
            return
        self.p.append(f'<text x="{x:.1f}" y="{y:.1f}" {kind}>{e(s)}</text>')

    @staticmethod
    def _tw(s):
        """11px 설명 글자의 폭을 넉넉하게 어림해요."""
        return sum(32 if c in CIRC else 11 if ("가" <= c <= "힣" or c in "→") else 3 if c == " " else 7.5 if c.isupper() else 6 for c in s)

    def label(self, x, y, s):
        assert x + self._tw(s) <= self.width - 4, ("label overflow", s, x + self._tw(s), self.width)
        self.rx = max(self.rx, x + self._tw(s))
        self.text(x, y + 4, s, LABEL)

    def alabel(self, lane, y, s, rx):
        """화살표 선(lane)에 대한 설명. 넓은 그림은 선의 왼쪽에, 좁은 그림은 오른쪽(rx)에 써요."""
        self.nal += 1
        if MODE == "wide":
            self.lo = min(self.lo, lane - 6 - self._tw(s))
            self.text(lane - 6, y + 4, s, 'text-anchor="end" ' + LABEL)
        else:
            self.label(rx, y, s)

    def conn(self, x, y1, y2):
        self.p.append(f'<line x1="{x}" y1="{y1}" x2="{x}" y2="{y2}" stroke="#999999" stroke-width="2"/>')

    def box(self, y, lines, x=47, w=233):
        """하늘색 + Courier 상자에는 실제 ABAP 코드만 넣어요. 한글 설명이나 '* 제목' 줄은 Arial로,
        줄이 모두 설명이면 흰 상자(회색 테두리)로 그려요. 줄 앞의 ①… 은 남색 번호 표시가 돼요."""
        h = len(lines) * LH + PAD
        kinds = [_is_note(ln) for ln in lines]
        concept = all(kinds)
        self.p.append(f'<rect x="{x+SH}" y="{y+SH}" width="{w}" height="{h}" fill="#808080"/>')
        if concept:
            self.p.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#FFFFFF" stroke="#808080" stroke-width="1"/>')
        else:
            self.p.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{FILL}"/>')
        info = {"x": x, "w": w, "top": y, "bot": y + h, "sbot": y + h + SH, "cx": x + w / 2, "L": []}
        for i, ln in enumerate(lines):
            ind = len(ln) - len(ln.lstrip(" "))
            body = ln.strip()
            tx = x + 6 + ind * CW
            base = y + 17 + i * LH
            if body[:1] in CIRC:                      # 단계 표시: 남색 네모 + 흰 숫자
                n = CIRC.index(body[0]) + 1
                self.p.append(f'<rect x="{tx:.1f}" y="{base-10:.1f}" width="12" height="12" fill="{NAVY}"/>')
                self.p.append(f'<text x="{tx+6:.1f}" y="{base-0.5:.1f}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="9" font-weight="bold" fill="#FFFFFF">{n}</text>')
                body = body[1:].strip(); tx += 17
            if kinds[i]:
                head = body.startswith("* ")
                txt = body[2:] if head else body
                assert tx + self._tw(txt) <= x + w - 3, ("overflow", ln)
                self.text(tx, base, txt, LABELB if head else LABEL)
            else:
                assert tx + len(body) * CW <= x + w - 3, ("overflow", ln)
                self.text(tx, base, body)
            info["L"].append({"x": tx, "y": base - 4})
        self._y(y + h + SH)
        self.rx = max(self.rx, x + w + SH)
        return info

    def card(self, y, step, title, code=None, note=None, x=47, w=233):
        """단계 카드: 흰 바탕·회색 테두리·그림자, 위에 남색 STEP n, 굵은 Arial 제목, 그 아래 코드 띠(하늘색 Courier), 설명(Arial)."""
        code = code or []
        ch = len(code) * LH + 8 if code else 0
        h = 34 + (ch + 6 if code else 0) + (16 if note else 0) + 6
        self.p.append(f'<rect x="{x+SH}" y="{y+SH}" width="{w}" height="{h}" fill="#808080"/>')
        self.p.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#FFFFFF" stroke="#808080" stroke-width="1"/>')
        self.p.append(f'<text x="{x+10}" y="{y+13}" font-family="Arial, Helvetica, sans-serif" font-size="9" font-weight="bold" fill="{NAVY}" letter-spacing="1">STEP {step}</text>')
        assert x + 10 + self._tw(title) <= x + w - 3, ("card title overflow", title)
        self.text(x + 10, y + 27, title, LABELB)
        info = {"x": x, "w": w, "top": y, "bot": y + h, "sbot": y + h + SH, "cx": x + w / 2, "L": [], "ty": y + 23}
        yy = y + 34
        if code:
            self.p.append(f'<rect x="{x+10}" y="{yy}" width="{w-20}" height="{ch}" fill="{FILL}"/>')
            for i, ln in enumerate(code):
                ind = len(ln) - len(ln.lstrip(" "))
                tx = x + 16 + ind * CW
                assert tx + len(ln.strip()) * CW <= x + w - 13, ("card code overflow", ln)
                self.text(tx, yy + 16 + i * LH, ln.strip())
                info["L"].append({"x": tx, "y": yy + 12 + i * LH})
            yy += ch + 6
        if note:
            assert x + 12 + self._tw(note) <= x + w - 3, ("card note overflow", note)
            self.text(x + 12, yy + 10, note, LABEL)
        self._y(y + h + SH)
        self.rx = max(self.rx, x + w + SH)
        return info

    def _win(self, x0, top, w, h):
        p = self.p
        p.append(f'<rect x="{x0+.5}" y="{top+.5}" width="{w}" height="{h}" fill="#C0C0C0" stroke="#000"/>')
        p.append(f'<rect x="{x0+1}" y="{top+1}" width="{w-1}" height="5" fill="#000080"/>')
        for bx in (w - 14, w - 8):
            p.append(f'<rect x="{x0+bx}" y="{top+1.5}" width="5" height="4" fill="#C0C0C0"/>')
        p.append(f'<line x1="{x0+1}" y1="{top+10.5}" x2="{x0+w}" y2="{top+10.5}" stroke="#808080"/>')
        p.append(f'<line x1="{x0+1}" y1="{top+11.5}" x2="{x0+w}" y2="{top+11.5}" stroke="#FFFFFF"/>')
        p.append(f'<line x1="{x0+1}" y1="{top+h-9.5}" x2="{x0+w}" y2="{top+h-9.5}" stroke="#808080"/>')
        for t in range(5):
            tx = x0 + w - 60 + t * 12
            p.append(f'<line x1="{tx+.5}" y1="{top+h-8}" x2="{tx+.5}" y2="{top+h}" stroke="#808080"/>')
        self._y(top + h + 1)
        self.rx = max(self.rx, x0 + w + 1)

    def _sunken(self, x, y, ww, hh):
        self.p.append(f'<path d="M{x+.5} {y+hh}V{y+.5}H{x+ww}" fill="none" stroke="#808080"/>')
        self.p.append(f'<path d="M{x+.5} {y+hh+.5}H{x+ww+.5}V{y+.5}" fill="none" stroke="#FFFFFF"/>')

    def selscreen(self, top, x0=52, w=218):
        """Abstract selection screen, as in the reference figure."""
        h = 128
        self._win(x0, top, w, h)
        p = self.p
        self._sunken(x0 + 15, top + 38, 184, 15)
        for fx in (x0 + 68, x0 + 130):
            p.append(f'<rect x="{fx}" y="{top+40}" width="22" height="11" fill="#FFFFFF"/>')
            p.append(f'<rect x="{fx+22.5}" y="{top+40.5}" width="14" height="10" fill="#C0C0C0" stroke="#404040"/>')
            p.append(f'<path d="M{fx+26} {top+45.5}h7m-3 -2.5l3 2.5l-3 2.5" fill="none" stroke="#000"/>')
        self._sunken(x0 + 15, top + 78, 132, 19)
        p.append(f'<rect x="{x0+68}" y="{top+81}" width="62" height="12" fill="#FFFFFF"/>')
        return {"top": top, "bot": top + h + 1, "x": x0, "w": w}

    def fieldscreen(self, top, fields, x0=52, w=218, h=None):
        """Selection screen with labelled input fields. fields: [(label, value)]."""
        h = h or 30 + len(fields) * 24 + 14
        self._win(x0, top, w, h)
        ys = []
        for i, (lab, val) in enumerate(fields):
            cy = top + 30 + i * 24
            self.text(x0 + 14, cy + 4, lab, LABEL)
            self._sunken(x0 + 80, cy - 8, 62, 16)
            self.p.append(f'<rect x="{x0+81}" y="{cy-7}" width="61" height="15" fill="#FFFFFF"/>')
            if val:
                self.text(x0 + 85, cy + 4, val, CELL)
            ys.append(cy)
        return {"top": top, "bot": top + h + 1, "x": x0, "w": w, "fy": ys}

    def listwin(self, top, x0=52, w=218):
        h = 128
        self._win(x0, top, w, h)
        p = self.p
        px, pw, py = x0 + 17, 178, top + 18
        bot = top + 96
        p.append(f'<path d="M{px+.5} {py+.5}H{px+pw+.5}V{bot}q-22 -10 -44 0t-44 0t-44 0t-46 0Z" fill="#FFFFFF" stroke="#000"/>')
        for ly in (py + 7, py + 13):
            p.append(f'<line x1="{px+8}" y1="{ly+.5}" x2="{px+pw-8}" y2="{ly+.5}" stroke="#000"/>')
        p.append(f'<rect x="{px+8}" y="{py+18}" width="{pw-16}" height="10" fill="#A0B0F0"/>')
        p.append(f'<line x1="{px+8}" y1="{py+30.5}" x2="{px+pw-8}" y2="{py+30.5}" stroke="#000"/>')
        p.append(f'<rect x="{px+8}" y="{py+34}" width="38" height="26" fill="#88F8E8"/>')
        p.append(f'<rect x="{px+46}" y="{py+34}" width="{pw-54}" height="26" fill="#D8D8D8"/>')
        return {"top": top, "bot": top + h + 1, "x": x0, "w": w}

    def grid(self, x, top, name, cols, rows, hl=()):
        """Plain list grid: name above, gray header row, white rows. cols: [(head, width)]."""
        p = self.p
        if name:
            self.text(x, top - 6, name)
        W = sum(c[1] for c in cols)
        H = RH * (len(rows) + 1)
        p.append(f'<rect x="{x}" y="{top}" width="{W}" height="{RH}" fill="#C0C0C0"/>')
        p.append(f'<rect x="{x}" y="{top+RH}" width="{W}" height="{H-RH}" fill="#FFFFFF"/>')
        for r in hl:
            p.append(f'<rect x="{x}" y="{top+RH*(r+1)}" width="{W}" height="{RH}" fill="{FILL}"/>')
        for i in range(1, len(rows) + 1):
            p.append(f'<line x1="{x}" y1="{top+RH*i+.5}" x2="{x+W}" y2="{top+RH*i+.5}" stroke="#808080"/>')
        cx = x
        for head, cw in cols[:-1]:
            cx += cw
            p.append(f'<line x1="{cx+.5}" y1="{top}" x2="{cx+.5}" y2="{top+H}" stroke="#808080"/>')
        p.append(f'<rect x="{x+.5}" y="{top+.5}" width="{W}" height="{H}" fill="none" stroke="#000"/>')
        cx = x
        for ci, (head, cw) in enumerate(cols):
            assert len(head) * 6.6 + 8 <= cw, ("head overflow", head)
            self.text(cx + 4, top + 13, head, CELL)
            for ri, row in enumerate(rows):
                v = row[ci]
                assert len(v) * 6.6 + 8 <= cw, ("cell overflow", v)
                if v:
                    self.text(cx + 4, top + RH * (ri + 1) + 13, v, CELL)
            cx += cw
        self._y(top + H + 1)
        self.rx = max(self.rx, x + W + 1)
        return {"x": x, "w": W, "top": top, "bot": top + H + 1, "ry": [top + RH * (i + 1) + RH / 2 for i in range(len(rows))]}

    def arrow(self, pts, head=True):
        """Orthogonal 1px black line; small filled triangle at the end, pointing along the last segment."""
        pts = [(round(x * 2) / 2, round(y) + .5) for x, y in pts]
        self.lo = min(self.lo, min(x for x, _ in pts))
        self.rx = max(self.rx, max(x for x, _ in pts))
        if head:
            (ax, ay), (bx, by) = pts[-2], pts[-1]
            dx = (bx > ax) - (bx < ax)
            dy = (by > ay) - (by < ay)
            nx, ny = bx - dx * AH, by - dy * AH
            if dx:
                tri = f"{bx},{by} {nx},{by-3.5} {nx},{by+3.5}"
            else:
                tri = f"{bx},{by} {bx-3.5},{ny} {bx+3.5},{ny}"
            self.p.append(f'<polygon points="{tri}" fill="#000"/>')
            pts[-1] = (nx, ny)
        d = "M" + " L".join(f"{x} {y}" for x, y in pts)
        self.p.append(f'<path d="{d}" fill="none" stroke="#000" stroke-width="1"/>')

    def svg(self, aria):
        h = int(self.maxy + 18)
        if MODE == "wide":
            sh = 10 - self.lo                      # 왼쪽 설명이 들어갈 만큼 오른쪽으로 밀어요
            w = int(self.rx + 10 + sh)
            cls = 'class="fw" ' if self.nal else ""
            return (f'<svg {cls}viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" '
                    f'aria-label="{e(aria)}" xmlns="http://www.w3.org/2000/svg">'
                    f'<rect width="{w}" height="{h}" fill="#FFFFFF"/><g transform="translate({sh:.1f} 0)">'
                    f'<text x="52" y="40" {TITLE}>{e(self.title)}</text>' + "".join(self.p) + "</g></svg>")
        return (f'<svg viewBox="0 0 {self.width} {h}" width="{self.width}" height="{h}" role="img" '
                f'aria-label="{e(aria)}" xmlns="http://www.w3.org/2000/svg">'
                f'<rect width="{self.width}" height="{h}" fill="#FFFFFF"/>'
                f'<text x="52" y="40" {TITLE}>{e(self.title)}</text>' + "".join(self.p) + "</svg>")


def _fig11():
    """그림 11: 화면 프로그램(Module Pool)의 PBO → 화면 → PAI → 다음 화면 흐름."""
    f = Fig("Screen 0100 (module pool)", 520)
    BW, LX = 245, 47 + 245 + SH + 14
    a = f.box(56, ["PROCESS BEFORE OUTPUT.", "  MODULE status_0100."], w=BW)
    b = f.box(a["sbot"] + GAP, ["MODULE status_0100 OUTPUT.", "  SET PF-STATUS 'S100'.", "  SET TITLEBAR 'T100'.", "ENDMODULE."], w=BW)
    f.conn(a["cx"], a["sbot"], b["top"])
    s = f.fieldscreen(b["sbot"] + GAP, [("CARRID", "AA")])
    f.conn(a["cx"], b["sbot"], s["top"])
    c = f.box(s["bot"] + GAP, ["PROCESS AFTER INPUT.", "  MODULE user_command_0100."], w=BW)
    f.conn(a["cx"], s["bot"], c["top"])
    d = f.box(c["sbot"] + GAP, ["MODULE user_command_0100 INPUT.", "  CASE sy-ucomm.", "    WHEN 'BACK'.", "      LEAVE TO SCREEN 0.",
                               "    WHEN 'EXIT'.", "      LEAVE PROGRAM.", "  ENDCASE.", "ENDMODULE."], w=BW)
    f.conn(a["cx"], c["sbot"], d["top"])
    x, y = src(d, 7); ty = a["L"][0]["y"]
    f.arrow([(x, y), (30, y), (30, ty), (47, ty)])
    f.label(LX, a["L"][0]["y"], "① PBO: 화면을 보여 주기 전")
    f.label(LX, b["L"][1]["y"], "GUI Status와 제목을 정해요")
    f.label(LX, s["top"] + 30, "② 화면 100이 떠요")
    f.label(LX, s["top"] + 46, "버튼 → 기능 코드 → sy-ucomm")
    f.label(LX, c["L"][0]["y"], "③ PAI: 버튼을 누른 뒤")
    f.label(LX, d["L"][3]["y"], "다음 화면 0: 화면 순서 끝")
    f.label(LX, d["L"][5]["y"], "프로그램을 바로 끝내요")
    f.alabel(30, d["L"][7]["y"], "그 밖: 다음 화면 100 → ① PBO", LX)
    return f.svg("화면 100은 PBO에서 GUI Status와 제목을 정한 뒤 화면을 보여 주고, 버튼을 누르면 PAI에서 sy-ucomm으로 처리해요. BACK은 LEAVE TO SCREEN 0으로 화면 순서를 끝내고, EXIT는 LEAVE PROGRAM으로 프로그램을 끝내요. 둘 다 아니면 다음 화면이 기본값 100이라 PBO부터 다시 시작해요")


def src(b, i):  # start point just left of a line's text
    return b["L"][i]["x"] - 4, b["L"][i]["y"]


def tip(b, i):  # arrow tip just left of a line's text
    return b["L"][i]["x"] - 3, b["L"][i]["y"]




def _build():
    FIGS = {}

    # ---- 그림 2: RETURN in START-OF-SELECTION ----
    f = Fig("RETURN statement", 470)
    sel = f.selscreen(56)
    b = f.box(sel["bot"] + GAP, ["START-OF-SELECTION.", "  SELECT SINGLE carrname ...", "  IF sy-subrc IS NOT INITIAL.",
                                "    MESSAGE ...", "    RETURN.", "  ENDIF.", "  WRITE gv_name."])
    f.conn(b["cx"], sel["bot"], b["top"])
    lw = f.listwin(b["sbot"] + GAP)
    f.conn(b["cx"], b["sbot"], lw["top"])
    x, y = src(b, 4); ly = lw["top"] + 12
    f.arrow([(x, y), (30, y), (30, ly), (52, ly)])
    f.alabel(30, b["L"][4]["y"], "아래 문장을 건너뛰어요", 296)
    f.label(296, b["L"][6]["y"], "데이터가 있을 때만 실행돼요")
    f.label(296, ly, "출력 화면")
    FIGS["fig2"] = (f.svg("START-OF-SELECTION에서 읽은 데이터가 없으면 MESSAGE 다음 RETURN을 실행해서, 아래 WRITE를 건너뛰고 출력 화면으로 가요"),
                    "그림 2. START-OF-SELECTION에서 RETURN을 실행하면 아래 문장을 건너뛰고 출력 화면이 떠요.")

    # ---- 그림 3: EXIT inside LOOP ----
    f = Fig("EXIT statement", 470)
    b = f.box(56, ["START-OF-SELECTION.", "  LOOP AT gt_info INTO gs_info.", "    ...", "    EXIT.", "    ...",
                   "  ENDLOOP.", "  WRITE ...", "  ..."])
    x, y = src(b, 3); tx, ty = tip(b, 6)
    f.arrow([(x, y), (30, y), (30, ty), (tx, ty)])
    f.alabel(30, b["L"][3]["y"], "EXIT: LOOP만 끝내요", 296)
    f.alabel(30, b["L"][6]["y"], "ENDLOOP 다음 문장으로 가요", 296)
    FIGS["fig3"] = (f.svg("LOOP 안의 EXIT는 반복만 끝내고, ENDLOOP 다음 문장부터 계속 실행해요"),
                    "그림 3. LOOP 안의 EXIT는 반복만 끝내요. ENDLOOP 다음 문장부터는 계속 실행돼요.")

    # ---- 그림 4: PERFORM / FORM ----
    f = Fig("PERFORM statement", 470)
    W4 = 262
    a = f.box(56, ["START-OF-SELECTION.", "  PERFORM cal USING gv_a", "                    gv_b",
                   "           CHANGING gv_result."], w=W4)
    fb = f.box(a["sbot"] + GAP, ["FORM cal USING VALUE(pv_a)", "               VALUE(pv_b)",
                                "     CHANGING VALUE(cv_result).", "  cv_result = pv_a + pv_b.", "ENDFORM."], w=W4)
    f.conn(a["cx"], a["sbot"], fb["top"])
    c = f.box(fb["sbot"] + GAP, ["  WRITE gv_result.", "  ..."], w=W4)
    f.conn(a["cx"], fb["sbot"], c["top"])
    x, y = src(a, 1); ty = fb["L"][0]["y"]
    f.arrow([(x, y), (30, y), (30, ty), (47, ty)])
    x, y = src(fb, 4); tx, ty = tip(c, 0)
    f.arrow([(x, y), (30, y), (30, ty), (tx, ty)])
    LX = 47 + W4 + SH + 14
    f.alabel(30, a["L"][1]["y"], "FORM으로 들어가요", LX)
    f.alabel(30, fb["L"][0]["y"], "gv_a, gv_b 값을 받아요", LX)
    f.alabel(30, fb["L"][4]["y"], "cv_result → gv_result", LX)
    f.alabel(30, c["L"][0]["y"], "다음 줄로 돌아가요", LX)
    FIGS["fig4"] = (f.svg("PERFORM으로 FORM cal에 들어가 gv_a, gv_b 값을 받고, ENDFORM에서 cv_result 값이 gv_result에 반영된 뒤 PERFORM 다음 줄로 돌아와요"),
                    "그림 4. PERFORM은 FORM을 실행하고 다음 줄로 돌아와요. CHANGING 값은 ENDFORM에서 밖의 변수에 반영돼요.")

    # ---- 그림 5: E message vs LEAVE LIST-PROCESSING ----
    f = Fig("MESSAGE statement", 470)
    sel = f.selscreen(56)
    ats = f.box(sel["bot"] + GAP, ["AT SELECTION-SCREEN.", "  IF ... .", "    MESSAGE e000(zmc05c).", "  ENDIF."])
    f.conn(ats["cx"], sel["bot"], ats["top"])
    sos = f.box(ats["sbot"] + GAP, ["START-OF-SELECTION.", "  IF ... .", "    MESSAGE s000(zmc05c)", "      DISPLAY LIKE 'E'.",
                                   "    LEAVE LIST-PROCESSING.", "  ENDIF.", "  WRITE ..."])
    f.conn(ats["cx"], ats["sbot"], sos["top"])
    lw = f.listwin(sos["sbot"] + GAP)
    f.conn(ats["cx"], sos["sbot"], lw["top"])
    x, y = src(ats, 2); f.arrow([(x, y), (30, y), (30, sel["top"] + 40), (52, sel["top"] + 40)])
    x, y = src(sos, 4); f.arrow([(x, y), (16, y), (16, sel["top"] + 12), (52, sel["top"] + 12)])
    f.label(296, ats["L"][2]["y"], "E: 입력 화면에 머물러요")
    f.label(296, sos["L"][4]["y"], "입력 화면으로 돌아가요")
    f.label(296, sel["top"] + 12, "입력 화면")
    f.label(296, lw["top"] + 12, "출력 화면")
    FIGS["fig5"] = (f.svg("AT SELECTION-SCREEN의 E 메시지는 입력 화면에 머물고, START-OF-SELECTION에서 S 메시지를 DISPLAY LIKE 'E'로 띄운 뒤 LEAVE LIST-PROCESSING을 실행하면 출력 화면 없이 입력 화면으로 돌아가요"),
                    "그림 5. 입력 검사에서 E 메시지를 내면 입력 화면에 머물러요. 본 처리에서는 S 메시지(DISPLAY LIKE 'E')를 띄운 뒤 LEAVE LIST-PROCESSING을 실행해서 입력 화면으로 돌아가요.")

    # ---- 그림 6: APPEND ----
    f = Fig("APPEND statement", 420)
    b = f.box(56, ["gs_info-carrid = 'AA'.", "gs_info-connid = '0017'.", "APPEND gs_info TO gt_info."])
    COLS2 = [("CARRID", 64), ("CONNID", 64)]
    gs = f.grid(47, b["sbot"] + 34, "gs_info", COLS2, [["AA", "0017"]])
    gt = f.grid(47, gs["bot"] + 38, "gt_info", COLS2, [["LH", "0400"], ["AA", "0064"], ["AA", "0017"]], hl=(2,))
    f.arrow([(47, gs["ry"][0]), (30, gs["ry"][0]), (30, gt["ry"][2]), (47, gt["ry"][2])])
    f.label(200, gs["ry"][0], "구조체 변수 (한 줄)")
    f.label(200, gt["ry"][0], "인터널 테이블")
    f.alabel(30, gt["ry"][2], "APPEND: 맨 끝 줄에 복사해요", 200)
    FIGS["fig6"] = (f.svg("구조체 변수 gs_info에 값을 채우고 APPEND를 실행하면 그 내용이 인터널 테이블 gt_info의 맨 끝 줄에 복사돼요"),
                    "그림 6. APPEND는 구조체 변수의 내용을 인터널 테이블 맨 끝 줄에 복사해요.")

    # ---- 그림 7: LOOP AT INTO / MODIFY ----
    f = Fig("LOOP AT / MODIFY", 500)
    COLS3 = [("CARRID", 64), ("CONNID", 64), ("CFLAG", 56)]
    gt = f.grid(47, 74, "gt_info", COLS3, [["AA", "0017", ""], ["AA", "0064", ""], ["LH", "0400", ""]], hl=(0,))
    b = f.box(gt["bot"] + 22, ["LOOP AT gt_info INTO gs_info.", "  gs_info-cflag = 'X'.", "  MODIFY gt_info FROM gs_info.", "ENDLOOP."])
    gs = f.grid(47, b["sbot"] + 34, "gs_info", COLS3, [["AA", "0017", "X"]])
    r0, g0 = gt["ry"][0], gs["ry"][0]
    f.arrow([(47, r0), (30, r0), (30, g0), (47, g0)])
    RX = 47 + gt["w"]
    f.arrow([(RX, g0), (300, g0), (300, r0), (RX, r0)])
    f.label(312, r0, "지금 LOOP가 처리하는 줄")
    f.label(312, b["L"][0]["y"], "① 그 줄을 gs_info에 복사해요")
    f.label(312, b["L"][1]["y"], "② gs_info만 바뀌어요")
    f.label(312, b["L"][2]["y"], "③ 바꾼 값을 그 줄에 반영해요")
    FIGS["fig7"] = (f.svg("LOOP AT … INTO로 gt_info의 지금 줄을 gs_info에 복사하고, gs_info의 값을 바꾼 뒤 MODIFY로 그 줄에 다시 반영해요"),
                    "그림 7. LOOP에서 꺼낸 gs_info는 복사본이에요. MODIFY를 실행해야 테이블의 그 줄이 바뀌어요.")

    # ---- 그림 8: READ TABLE ... WITH KEY ----
    f = Fig("READ TABLE ... WITH KEY", 470)
    b = f.box(56, ["READ TABLE gt_info INTO gs_info", "  WITH KEY carrid = 'AA'", "           connid = '0017'."])
    gt = f.grid(47, b["sbot"] + 34, "gt_info", COLS2, [["LH", "0400"], ["AA", "0017"], ["AA", "0064"]], hl=(1,))
    gs = f.grid(47, gt["bot"] + 38, "gs_info", COLS2, [["AA", "0017"]])
    f.arrow([(47, gt["ry"][1]), (30, gt["ry"][1]), (30, gs["ry"][0]), (47, gs["ry"][0])])
    f.alabel(30, gt["ry"][1], "조건에 맞는 첫 줄 (2번째 줄)", 200)
    f.alabel(30, gs["ry"][0], "sy-subrc = 0, sy-tabix = 2", 200)
    FIGS["fig8"] = (f.svg("READ TABLE … WITH KEY는 gt_info에서 carrid가 AA, connid가 0017인 첫 줄을 찾아 gs_info에 담아요. 이때 sy-subrc는 0, sy-tabix는 2예요"),
                    "그림 8. READ TABLE … WITH KEY는 조건에 맞는 첫 줄 하나를 구조체 변수에 담아요.")

    # ---- 그림 9: INNER JOIN vs LEFT OUTER JOIN ----
    f = Fig("INNER JOIN / LEFT OUTER JOIN", 470)
    sc = f.grid(47, 74, "scarr", [("CARRID", 60), ("CARRNAME", 132)],
                [["AA", "American Airlines"], ["LH", "Lufthansa"], ["SQ", "Singapore Airlines"]], hl=(2,))
    sp = f.grid(270, 74, "spfli", [("CARRID", 60), ("CONNID", 60)], [["AA", "0017"], ["AA", "0064"], ["LH", "0400"]])
    RC = [("CARRID", 60), ("CARRNAME", 132), ("CONNID", 60)]
    b1 = f.box(sc["bot"] + 24, ["SELECT ... FROM scarr AS a", "  INNER JOIN spfli AS b", "    ON a~carrid = b~carrid."])
    r1 = f.grid(47, b1["sbot"] + 24, "", RC, [["AA", "American Airlines", "0017"], ["AA", "American Airlines", "0064"],
                                            ["LH", "Lufthansa", "0400"]])
    f.conn(b1["cx"], b1["sbot"], r1["top"])
    b2 = f.box(r1["bot"] + 24, ["SELECT ... FROM scarr AS a", "  LEFT OUTER JOIN spfli AS b", "    ON a~carrid = b~carrid."])
    r2 = f.grid(47, b2["sbot"] + 24, "", RC, [["AA", "American Airlines", "0017"], ["AA", "American Airlines", "0064"],
                                            ["LH", "Lufthansa", "0400"], ["SQ", "Singapore Airlines", ""]], hl=(3,))
    f.conn(b2["cx"], b2["sbot"], r2["top"])
    f.label(300, b1["L"][1]["y"], "양쪽에 짝이 있는 줄만 나와요")
    f.label(316, r1["ry"][2], "노선 없는 SQ는 빠져요")
    f.label(300, b2["L"][1]["y"], "왼쪽(scarr) 줄은 모두 나와요")
    f.label(316, r2["ry"][3], "짝이 없으면 빈 값이에요")
    FIGS["fig9"] = (f.svg("scarr와 spfli를 INNER JOIN으로 이으면 노선이 없는 SQ는 빠지고, LEFT OUTER JOIN으로 이으면 SQ도 나오며 CONNID는 빈 값이에요"),
                    "그림 9. 같은 데이터로 본 INNER JOIN과 LEFT OUTER JOIN 결과예요. 데이터는 설명용 예시예요.")

    # ---- 그림 10: Search Help IMP / EXP ----
    f = Fig("Search Help (IMP / EXP)", 470)
    scr = f.fieldscreen(56, [("CARRID", "AA"), ("CONNID", "")])
    top = scr["bot"] + 34
    x0, w, h = 52, 218, 150
    f._win(x0, top, w, h)
    f.text(x0 + 14, top + 34, "CARRID", LABEL)
    f._sunken(x0 + 80, top + 22, 62, 16)
    f.p.append(f'<rect x="{x0+81}" y="{top+23}" width="61" height="15" fill="#FFFFFF"/>')
    f.text(x0 + 85, top + 34, "AA", CELL)
    cond_y = top + 30
    lg = f.grid(x0 + 14, top + 52, "", [("CARRID", 64), ("CONNID", 64)], [["AA", "0017"], ["AA", "0064"]], hl=(1,))
    # IMP: screen CARRID -> search condition (left side)
    f.arrow([(58, scr["fy"][0]), (30, scr["fy"][0]), (30, cond_y), (52, cond_y)])
    # EXP: chosen row -> screen CONNID (right side)
    RX = lg["x"] + lg["w"]
    f.arrow([(RX, lg["ry"][1]), (292, lg["ry"][1]), (292, scr["fy"][1]), (x0 + w + 1, scr["fy"][1])])
    f.label(304, scr["fy"][1], "고른 값이 들어가요")
    f.alabel(30, (scr["bot"] + top) // 2 + 4, "IMP: 화면 값이 조건이 돼요", 38)  # IMP 선(왼쪽) 바로 옆
    f.label(304, lg["ry"][1], "EXP: 고른 줄의 값을 돌려줘요")
    f.label(304, scr["fy"][0], "입력 화면")
    f.label(304, top + 140, "값 목록(F4)")
    FIGS["fig10"] = (f.svg("화면에 입력된 CARRID 값이 IMP로 값 목록의 검색 조건이 되고, 목록에서 고른 줄의 CONNID가 EXP로 화면 입력 칸에 들어가요"),
                     "그림 10. IMP는 화면에 입력된 값이 값 목록으로, EXP는 목록에서 고른 값이 화면으로 가요.")

    # ---- 그림 11: 화면 프로그램 흐름 ----
    FIGS["fig11"] = (_fig11(), "그림 11. 화면 프로그램은 PBO → 화면 → PAI 순서로 돌아요. 다음 화면 기본값이 자기 번호(100)라서, PAI에서 끝내지 않으면 PBO부터 다시 시작해요.")

    return FIGS


def _build_dict():
    """키워드 사전 흐름 페이지용 그림 (노트 그림 2~10도 같이 돌려줘요)."""
    F = _build()

    # ---- 실행 프로그램 이벤트 순서 ----
    f = Fig("Executable program events", 470)
    ld = f.box(56, ["LOAD-OF-PROGRAM.", "  ..."])
    ini = f.box(ld["sbot"] + GAP, ["INITIALIZATION.", "  pa_carr = 'AA'."])
    f.conn(ld["cx"], ld["sbot"], ini["top"])
    out = f.box(ini["sbot"] + GAP, ["AT SELECTION-SCREEN OUTPUT.", "  LOOP AT SCREEN ...", "  ..."])
    f.conn(ld["cx"], ini["sbot"], out["top"])
    sel = f.selscreen(out["sbot"] + GAP)
    f.conn(ld["cx"], out["sbot"], sel["top"])
    ats = f.box(sel["bot"] + GAP, ["AT SELECTION-SCREEN.", "  IF ... .", "    MESSAGE e000(zmc05c).", "  ENDIF."])
    f.conn(ld["cx"], sel["bot"], ats["top"])
    sos = f.box(ats["sbot"] + GAP, ["START-OF-SELECTION.", "  SELECT ...", "  WRITE ..."])
    f.conn(ld["cx"], ats["sbot"], sos["top"])
    lw = f.listwin(sos["sbot"] + GAP)
    f.conn(ld["cx"], sos["sbot"], lw["top"])
    ty = out["L"][0]["y"]
    x, y = src(ats, 2); f.arrow([(x, y), (30, y), (30, ty), (47, ty)])
    ly = lw["top"] + 60
    f.arrow([(271, ly), (300, ly), (300, ty), (286, ty)])
    f.label(312, ld["L"][0]["y"], "불러올 때 한 번 실행돼요")
    f.label(312, ini["L"][0]["y"], "선택 화면 전에 한 번 실행돼요")
    f.label(312, ty, "선택 화면 직전마다 실행돼요")
    f.label(312, sel["top"] + 64, "선택 화면, 실행(F8)")
    f.alabel(30, ats["L"][2]["y"], "E: 선택 화면이 다시 떠요", 312)
    f.label(312, sos["L"][0]["y"], "검사를 통과하면 실행돼요")
    f.label(312, ly, "뒤로(F3): 선택 화면으로")
    F["ev"] = (f.svg("실행 프로그램은 LOAD-OF-PROGRAM, INITIALIZATION, AT SELECTION-SCREEN OUTPUT, 선택 화면, AT SELECTION-SCREEN, START-OF-SELECTION, 리스트 화면 순서로 돌아가요. E 메시지를 내거나 리스트에서 뒤로(F3)를 누르면 선택 화면이 다시 떠요"),
               "실행 프로그램(REPORT)의 이벤트 순서예요. 코드에 적은 순서와 상관없이 이 순서로 실행돼요.")

    # ---- EXIT: 이벤트 블록 ----
    f = Fig("EXIT statement", 300)
    init = f.box(56, ["INITIALIZATION.", "  ...", "  EXIT.", "  ..."])
    sel = f.selscreen(init["sbot"] + GAP); f.conn(init["cx"], init["sbot"], sel["top"])
    ats = f.box(sel["bot"] + GAP, ["AT SELECTION-SCREEN.", "  ...", "  EXIT.", "  ..."]); f.conn(init["cx"], sel["bot"], ats["top"])
    sos = f.box(ats["sbot"] + GAP, ["START-OF-SELECTION.", "  ...", "  EXIT.", "  ..."]); f.conn(init["cx"], ats["sbot"], sos["top"])
    eos = f.box(sos["sbot"] + GAP, ["END-OF-SELECTION.", "  ...", "  EXIT.", "  ..."]); f.conn(init["cx"], sos["sbot"], eos["top"])
    lw = f.listwin(eos["sbot"] + GAP); f.conn(init["cx"], eos["sbot"], lw["top"])
    x, y = src(init, 2); f.arrow([(x, y), (30, y), (30, sel["top"] + 12), (52, sel["top"] + 12)])
    x, y = src(ats, 2); ty = sos["L"][0]["y"]; f.arrow([(x, y), (30, y), (30, ty), (47, ty)])
    x, y = src(sos, 2); ly = lw["top"] + 12; f.arrow([(x, y), (16, y), (16, ly), (52, ly)])
    x, y = src(eos, 2); f.arrow([(x, y), (16, y)], head=False)
    F["exit_ev"] = (f.svg("INITIALIZATION의 EXIT는 선택 화면으로, AT SELECTION-SCREEN의 EXIT는 START-OF-SELECTION으로, START-OF-SELECTION과 END-OF-SELECTION의 EXIT는 리스트 화면으로 이어져요"),
                    "반복문 밖의 EXIT 뒤에 이어지는 곳이에요. START-OF-SELECTION의 EXIT 뒤에는 END-OF-SELECTION이 실행되지 않아요.")

    # ---- STOP ----
    f = Fig("STOP statement", 300)
    i0 = f.box(56, ["INITIALIZATION.", "  ...", "  ..."])
    sel = f.selscreen(i0["sbot"] + GAP); f.conn(i0["cx"], i0["sbot"], sel["top"])
    ats = f.box(sel["bot"] + GAP, ["AT SELECTION-SCREEN.", "  ...", "  STOP.", "  ..."]); f.conn(i0["cx"], sel["bot"], ats["top"])
    sos = f.box(ats["sbot"] + GAP, ["START-OF-SELECTION.", "  ...", "  STOP.", "  ..."]); f.conn(i0["cx"], ats["sbot"], sos["top"])
    eos = f.box(sos["sbot"] + GAP, ["END-OF-SELECTION.", "  ...", "  ..."]); f.conn(i0["cx"], sos["sbot"], eos["top"])
    lw = f.listwin(eos["sbot"] + GAP); f.conn(i0["cx"], eos["sbot"], lw["top"])
    x, y = src(ats, 2); ty = eos["L"][0]["y"]; f.arrow([(x, y), (16, y), (16, ty), (47, ty)])
    x, y = src(sos, 2); f.arrow([(x, y), (16, y)], head=False)
    F["stop_ev"] = (f.svg("AT SELECTION-SCREEN과 START-OF-SELECTION의 STOP은 모두 END-OF-SELECTION으로 이어진 뒤 리스트가 표시돼요"),
                    "STOP 뒤에는 항상 END-OF-SELECTION이 실행되고 리스트가 떠요.")

    # ---- RETURN vs EXIT inside a METHOD ----
    f = Fig("RETURN statement", 470)
    a = f.box(56, ["START-OF-SELECTION.", "  ...", "  lo_check->run( )."])
    b = f.box(a["sbot"] + GAP, ["METHOD run.", "  DO.", "    ...", "    RETURN.", "    ...", "    EXIT.", "    ...",
                               "  ENDDO.", "  WRITE ...", "  ...", "ENDMETHOD."])
    f.conn(a["cx"], a["sbot"], b["top"])
    c = f.box(b["sbot"] + GAP, ["  WRITE ...", "  ..."])
    f.conn(a["cx"], b["sbot"], c["top"])
    x, y = src(b, 3); tx, ty = tip(c, 0); f.arrow([(x, y), (16, y), (16, ty), (tx, ty)])
    x, y = src(b, 5); tx, ty = tip(b, 8); f.arrow([(x, y), (30, y), (30, ty), (tx, ty)])
    f.label(296, b["L"][3]["y"], "RETURN: 메서드 전체를 끝내요")
    f.label(296, b["L"][5]["y"], "EXIT: DO 반복문만 끝내요")
    f.label(296, b["L"][8]["y"], "ENDDO 다음 문장")
    f.label(296, c["L"][0]["y"], "호출한 문장 바로 다음")
    F["ret_meth"] = (f.svg("메서드 안 DO 반복문에서 EXIT는 ENDDO 다음 문장으로 가고, RETURN은 메서드를 끝내고 호출한 문장 바로 다음으로 가요"),
                     "반복문 안이어도 RETURN은 처리 블록(메서드) 전체를 끝내요. EXIT는 반복문만 끝내요.")

    # ---- METHOD call (7.58 style) ----
    f = Fig("Method call", 470)
    a = f.box(56, ["START-OF-SELECTION.", "  gv_sum = lcl_calc=>add(", "             iv_a = gv_a", "             iv_b = gv_b )."])
    b = f.box(a["sbot"] + GAP, ["METHOD add.", "  rv_sum = iv_a + iv_b.", "ENDMETHOD."])
    f.conn(a["cx"], a["sbot"], b["top"])
    c = f.box(b["sbot"] + GAP, ["  WRITE gv_sum.", "  ..."])
    f.conn(a["cx"], b["sbot"], c["top"])
    x, y = src(a, 1); ty = b["L"][0]["y"]; f.arrow([(x, y), (30, y), (30, ty), (47, ty)])
    x, y = src(b, 2); tx, ty = tip(c, 0); f.arrow([(x, y), (30, y), (30, ty), (tx, ty)])
    f.alabel(30, a["L"][1]["y"], "메서드로 들어가요", 296)
    f.alabel(30, b["L"][0]["y"], "iv_a, iv_b 값을 받아요", 296)
    f.alabel(30, b["L"][2]["y"], "rv_sum → gv_sum", 296)
    f.alabel(30, c["L"][0]["y"], "호출한 문장 바로 다음", 296)
    F["meth"] = (f.svg("lcl_calc=>add를 호출하면 METHOD add로 들어가 iv_a, iv_b 값을 받아요. ENDMETHOD에서 rv_sum 값이 gv_sum에 들어간 뒤 호출한 문장 바로 다음으로 가요"),
                 "메서드 호출 흐름이에요. RETURNING 값은 메서드가 끝날 때 호출한 쪽 변수에 들어가요.")
    return F


def _build_b1():
    """키워드 사전 원본 전체 묶음 1(내부 데이터 처리)용 그림."""
    F = {}

    # ---- 업캐스트·다운캐스트 ----
    f = Fig("Upcast / Downcast", 470)
    b1 = f.box(56, ["CLASS lcl_vehicle"])
    b2 = f.box(b1["sbot"] + GAP, ["CLASS lcl_car", "  INHERITING FROM lcl_vehicle"])
    f.conn(b1["cx"], b1["sbot"], b2["top"])
    c = f.box(b2["sbot"] + GAP + 10, ["lo_car ?= lo_vehicle.", "lo_vehicle = lo_car."])
    x, y = src(c, 0); ty = b2["L"][0]["y"]; f.arrow([(x, y), (30, y), (30, ty), (47, ty)])
    x, y = src(c, 1); ty = b1["L"][0]["y"]; f.arrow([(x, y), (16, y), (16, ty), (47, ty)])
    f.label(296, b1["L"][0]["y"], "상위 클래스")
    f.label(296, b2["L"][0]["y"], "하위 클래스")
    f.label(296, c["L"][0]["y"], "다운캐스트: 실행 중 검사")
    f.label(296, c["L"][1]["y"], "업캐스트: 항상 돼요")
    F["cast"] = (f.svg("하위 클래스 lcl_car 참조를 상위 클래스 lcl_vehicle 참조에 넣는 업캐스트는 =로 항상 되고, 반대 방향 다운캐스트는 ?=로 하며 실행 중에 검사해요"),
                 "업캐스트는 하위 → 상위라서 항상 안전해요. 다운캐스트는 상위 → 하위라서 실제 객체가 맞는지 실행 중에 검사해요.")

    # ---- 문자열 위치 off / len ----
    f = Fig("substring( off len )", 470)
    c = f.box(56, ["substring( val = `ABCDEFGH`", "           off = 2 len = 3 )"])
    top = c["sbot"] + 44
    cw, x0, chars = 28, 52, "ABCDEFGH"
    for i, ch in enumerate(chars):
        cx = x0 + i * cw
        fill = FILL if 2 <= i < 5 else "#FFFFFF"
        f.p.append(f'<rect x="{cx+.5}" y="{top+.5}" width="{cw}" height="{RH+4}" fill="{fill}" stroke="#000"/>')
        f.text(cx + 10, top + 16, ch)
        f.text(cx + 11, top + RH + 18, str(i), LABEL)
    f._y(top + RH + 20); f.rx = max(f.rx, x0 + 8 * cw + 1)
    by = top + RH + 32
    f.p.append(f'<path d="M{x0+2*cw+.5} {by-6}V{by+.5}H{x0+5*cw+.5}V{by-6}" fill="none" stroke="#000"/>')
    f._y(by + 4)
    f.label(x0 + 2 * cw + 20, by + 14, "len = 3")
    f._y(by + 22)
    ox = x0 + 2 * cw
    f.arrow([(ox, top - 22), (ox, top)])
    f.label(ox + 6, top - 20, "off = 2")
    f.label(296, top + 11, "결과: `CDE`")
    f.label(296, top + RH + 14, "위치는 0부터 세요")
    F["offlen"] = (f.svg("substring에 off = 2, len = 3을 주면 0부터 센 위치 2에서 시작해 3글자인 CDE를 돌려줘요"),
                   "off는 0부터 센 시작 위치, len은 글자 수예요. 범위를 벗어나면 CX_SY_RANGE_OUT_OF_BOUNDS 예외가 나요.")

    # ---- 메시 경로 ----
    f = Fig("Mesh path", 470)
    c = f.box(56, ["mesh-carriers\\_flights[ ls_lh ]"])
    g1 = f.grid(47, c["sbot"] + 40, "carriers", [("CARRID", 70), ("CARRNAME", 120)],
                [("AA", "American"), ("LH", "Lufthansa"), ("UA", "United")], hl=(1,))
    g2 = f.grid(47, g1["bot"] + 40, "flights", [("CARRID", 70), ("CONNID", 70)],
                [("AA", "0017"), ("LH", "0400"), ("LH", "0402"), ("UA", "0941")], hl=(1, 2))
    f.arrow([(47, g1["ry"][1]), (30, g1["ry"][1]), (30, g2["ry"][1]), (47, g2["ry"][1])])
    f.arrow([(30, g2["ry"][1]), (30, g2["ry"][2]), (47, g2["ry"][2])])
    f.label(296, c["L"][0]["y"], "메시 경로")
    f.label(296, g1["ry"][1], "시작 줄 (ls_lh)")
    f.label(296, g2["ry"][1], "ON carrid = carrid")
    f.label(296, g2["ry"][2], "결과: LH 줄 2개")
    F["mesh"] = (f.svg("메시 경로는 carriers 노드의 LH 줄에서 시작해 관계 _flights의 ON 조건 carrid = carrid로 flights 노드의 LH 줄 2개를 찾아요"),
                 "메시 경로는 시작 줄에서 관계(ASSOCIATION)의 ON 조건을 따라가 대상 노드의 줄을 찾아요.")

    # ---- RTTS 클래스 계층 ----
    f = Fig("RTTS type description classes", 470)
    tree = [(0, "CL_ABAP_TYPEDESCR", "모든 타입"), (1, "CL_ABAP_DATADESCR", "데이터 타입"),
            (2, "CL_ABAP_ELEMDESCR", "기본 타입"), (3, "CL_ABAP_ENUMDESCR", "열거형"),
            (2, "CL_ABAP_REFDESCR", "참조"), (2, "CL_ABAP_COMPLEXDESCR", ""),
            (3, "CL_ABAP_STRUCTDESCR", "구조체"), (3, "CL_ABAP_TABLEDESCR", "테이블"),
            (1, "CL_ABAP_OBJECTDESCR", "객체 타입"), (2, "CL_ABAP_CLASSDESCR", "클래스"),
            (2, "CL_ABAP_INTFDESCR", "인터페이스")]
    y, last = 56, {}
    for lvl, name, lab in tree:
        bx = 47 + lvl * 26
        b = f.box(y, [name], x=bx, w=160)
        if lvl:
            px, py = last[lvl - 1]
            mid = b["L"][0]["y"]
            f.p.append(f'<path d="M{px} {py}V{mid}H{bx}" fill="none" stroke="#999999" stroke-width="2"/>')
        last[lvl] = (bx + 12, b["sbot"])
        if lab:
            f.label(300, b["L"][0]["y"], lab)
        y = b["sbot"] + 10
    F["rtts"] = (f.svg("RTTS 타입 설명 클래스 계층: CL_ABAP_TYPEDESCR 아래에 데이터 타입용 CL_ABAP_DATADESCR와 객체 타입용 CL_ABAP_OBJECTDESCR가 있고, 그 아래에 기본 타입, 열거형, 참조, 구조체, 테이블, 클래스, 인터페이스 설명 클래스가 있어요"),
                 "타입 종류마다 설명 클래스가 하나씩 있어요. DESCRIBE_BY_...로 받은 객체를 알맞은 하위 클래스로 다운캐스트해서 자세한 정보를 봐요.")
    return F


def _both(fn):
    """좁은 그림과 넓은 그림을 모두 만들어요. 서로 다르면 두 SVG를 이어 붙이고(CSS가 화면 폭에 맞게 골라요), 같으면 하나만 써요."""
    global MODE
    MODE = "narrow"; n = fn()
    MODE = "wide"; w = fn()
    MODE = "narrow"
    out = {}
    for k, (svg, cap) in n.items():
        ws = w[k][0]
        if 'class="fw"' not in ws:      # 선 설명이 없는 그림: 폭만 줄인 그림 하나로 충분해요
            out[k] = (ws, cap)
        else:                            # 좁은 그림은 class="fn", 넓은 그림은 class="fw"
            out[k] = (svg.replace("<svg ", '<svg class="fn" ', 1) + ws, cap)
    return out


def build():
    return _both(_build)


def build_dict():
    out = _both(_build_dict)
    out.update(_both(_build_b1))
    # 묶음별 그림 모듈 (tools/figs_b*.py: build() → {id: (svg, caption)})
    import glob, importlib.util
    for path in sorted(glob.glob(os.path.join(OUT, "figs_b*.py"))):
        spec = importlib.util.spec_from_file_location(os.path.basename(path)[:-3], path)
        mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
        figs = _both(mod.build)
        clash = set(figs) & set(out)
        assert not clash, ("figure id clash", path, clash)
        out.update(figs)
    # 새 흐름도 모양으로 다시 그린 그림 (tools/flow_figures.py). 같은 id의 옛 그림을 바꿔요.
    spec = importlib.util.spec_from_file_location("flow_figures", os.path.join(OUT, "flow_figures.py"))
    mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
    out.update(mod.build())
    return out
