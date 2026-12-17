# 새 흐름도 그림 (2026-12). 옛 SAP 문서 모양(하늘색 Courier 상자) 대신 갈피 화면에 맞춘 모양이에요.
#   - 코드 상자: 옅은 파랑 면, 고정폭 14px, 각진 모서리. 실제 코드만 넣어요.
#   - 화면 상자: 단순하게 그린 SAP GUI 창 (제목 줄 + 내용).
#   - 회색 선은 앞으로 가는 길, 주홍 선은 화면으로 돌아가는 길이에요. 색만으로 나누지 않고 선 옆에 글자를 붙여요.
#   - A안(한 줄)과 B안(왼쪽 화면 줄 + 오른쪽 프로그램 줄)을 화면이 중요한지에 따라 골라 써요.
# build() → {그림 id: (svg, 캡션)}. sap_figures.build_dict()가 같은 id의 옛 그림을 이 그림으로 바꿔요.
# 좁은 그림(class="fn", 폭 342)과 넓은 그림(class="fw", 폭 624)을 함께 내보내요. 화면 폭에 맞게 CSS가 골라요.
import html

e = html.escape
INK, TEXT, SUB, MUTED = "#191F28", "#333D4B", "#4E5968", "#6B7684"
ARW, ACC = "#8B95A1", "#C2410C"            # 앞으로 가는 선, 돌아가는 선
CODE_BG, HILITE = "#EAF1FB", "#FFDCC4"     # 코드 상자, 강조한 줄
SCR_HEAD, SCR_BODY, SCR_LINE, FIELD = "#C9D6E5", "#F4F6F9", "#AEBBCB", "#FFF3A8"
LANE = "#F9FAFB"
SANS = "'Pretendard Variable', Pretendard, 'Malgun Gothic', sans-serif"
MONO = "Consolas, 'SF Mono', Menlo, 'Courier New', monospace"
LH = 24   # 코드 한 줄 높이


class Flow:
    def __init__(self, width):
        self.w, self.h = width, 0
        self.back, self.lines, self.cards, self.texts = [], [], [], []

    def _grow(self, y):
        self.h = max(self.h, y)

    # ── 선 ──
    def seg(self, x1, y1, x2, y2, color=ARW, head=False):
        """가로나 세로 선 하나. head=True면 (x2, y2) 쪽에 화살촉을 그려요."""
        ex, ey = x2, y2
        if head:
            dx, dy = (x2 > x1) - (x2 < x1), (y2 > y1) - (y2 < y1)
            ex, ey = x2 - dx * 7, y2 - dy * 7
            if dx:
                tri = f"{x2},{y2} {ex},{y2 - 4} {ex},{y2 + 4}"
            else:
                tri = f"{x2},{y2} {x2 - 4},{ey} {x2 + 4},{ey}"
            self.lines.append(f'<polygon points="{tri}" fill="{color}"/>')
        self.lines.append(f'<line x1="{x1}" y1="{y1}" x2="{ex}" y2="{ey}" stroke="{color}" stroke-width="2"/>')
        self._grow(max(y1, y2))

    def path(self, pts, color=ARW, head=True):
        """꺾이는 선. 마지막 구간에만 화살촉을 그려요."""
        for i in range(len(pts) - 1):
            self.seg(*pts[i], *pts[i + 1], color=color, head=head and i == len(pts) - 2)

    def dot(self, x, y):
        self.lines.append(f'<circle cx="{x}" cy="{y}" r="4" fill="{ARW}"/>')

    # ── 상자 ──
    def band(self, x, y, w, h):
        self.back.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{LANE}"/>')
        self._grow(y + h)

    def code(self, x, y, w, lines, hi=None, fs=14, num=None):
        """코드 상자. 첫 줄(문장 이름)은 굵게, hi 줄은 주홍 면으로 강조해요. 높이를 돌려줘요."""
        h = len(lines) * LH + 24
        pad = 16 if fs == 14 else 12
        out = [f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{CODE_BG}"/>']
        if hi is not None:
            out.append(f'<rect x="{x}" y="{y + 12 + hi * LH}" width="{w}" height="{LH}" fill="{HILITE}"/>')
        for i, ln in enumerate(lines):
            weight = ' font-weight="700"' if i == 0 else ""
            out.append(f'<text x="{x + pad}" y="{y + 12 + i * LH + 17}" font-family="{MONO}" font-size="{fs}"{weight} fill="{INK}">{e(ln).replace(" ", "\u00a0")}</text>')
        if num is not None:
            out.append(f'<text x="{x + w - 12}" y="{y + h - 10}" text-anchor="end" font-family="{SANS}" font-size="12" font-weight="700" fill="{MUTED}">{num}</text>')
        self.cards.append("".join(out))
        self._grow(y + h)
        return h

    def screen(self, x, y, w, title, kind="sel", body=44, num=None):
        """단순하게 그린 SAP GUI 창. kind: sel(선택 화면, 입력 칸 하나), list(리스트 화면, 출력 두 줄). 높이를 돌려줘요."""
        pad = 12 if w > 120 else 8
        out = [f'<rect x="{x + .5}" y="{y + .5}" width="{w - 1}" height="{28 + body - 1}" fill="{SCR_BODY}" stroke="{SCR_LINE}"/>',
               f'<rect x="{x + .5}" y="{y + .5}" width="{w - 1}" height="27" fill="{SCR_HEAD}" stroke="{SCR_LINE}"/>',
               f'<text x="{x + pad}" y="{y + 19}" font-family="{SANS}" font-size="{14 if w > 120 else 13}" font-weight="700" fill="#1F3350">{e(title)}</text>']
        if num is not None:
            out.append(f'<text x="{x + w - pad}" y="{y + 18}" text-anchor="end" font-family="{SANS}" font-size="12" font-weight="700" fill="#1F3350">{num}</text>')
        cy = y + 28 + body / 2
        if kind == "sel":
            fx = x + pad
            if w > 120:
                out.append(f'<text x="{fx}" y="{cy + 5}" font-family="{SANS}" font-size="13" fill="{SUB}">Airline</text>')
                fx += 60
            out.append(f'<rect x="{fx + .5}" y="{cy - 11.5}" width="40" height="23" fill="{FIELD}" stroke="{SCR_LINE}"/>')
            out.append(f'<text x="{fx + 20}" y="{cy + 5}" text-anchor="middle" font-family="{SANS}" font-size="13" fill="{INK}">AA</text>')
        else:
            rows = ["AA 0017 NEW YORK", "AA 0064 SAN FRANCISCO"] if w > 200 else ["AA 0017", "AA 0064"]
            for i, r in enumerate(rows):
                out.append(f'<text x="{x + pad}" y="{cy - 4 + i * 16}" font-family="{MONO}" font-size="12" fill="{SUB}">{r}</text>')
        self.cards.append("".join(out))
        self._grow(y + 28 + body)
        return 28 + body

    # ── 글자 ──
    def label(self, x, y, s, color=MUTED, weight=400, anchor="start", size=13):
        """선 옆 설명. y는 글자 상자의 위쪽이에요(줄 높이 16). 여러 줄은 리스트로 줘요."""
        rows = s if isinstance(s, (list, tuple)) else [s]
        for i, r in enumerate(rows):
            w = f' font-weight="{weight}"' if weight != 400 else ""
            a = f' text-anchor="{anchor}"' if anchor != "start" else ""
            self.texts.append(f'<text x="{x}" y="{y + 12 + i * 16}"{a} font-family="{SANS}" font-size="{size}"{w} fill="{color}">{e(r)}</text>')
        self._grow(y + 16 * len(rows))

    def legend(self, x, y, back="화면으로 돌아가요"):
        self.lines.append(f'<line x1="{x}" y1="{y + 8}" x2="{x + 20}" y2="{y + 8}" stroke="{ARW}" stroke-width="2"/>')
        self.label(x + 28, y, "앞으로 가요")
        self.lines.append(f'<line x1="{x + 110}" y1="{y + 8}" x2="{x + 130}" y2="{y + 8}" stroke="{ACC}" stroke-width="2"/>')
        self.label(x + 138, y, back, ACC, 600)

    def svg(self, aria, cls):
        h = int(self.h + 8)
        return (f'<svg class="{cls}" viewBox="0 0 {self.w} {h}" width="{self.w}" height="{h}" role="img" '
                f'aria-label="{e(aria)}" xmlns="http://www.w3.org/2000/svg">'
                f'<rect width="{self.w}" height="{h}" fill="#FFFFFF"/>'
                + "".join(self.back) + "".join(self.lines) + "".join(self.cards) + "".join(self.texts) + "</svg>")


def both(draw, aria):
    """좁은 그림(fn)과 넓은 그림(fw)을 이어 붙여요."""
    return draw(True).svg(aria, "fn") + draw(False).svg(aria, "fw")


# ── 실행 프로그램의 이벤트 순서 (B안: 화면 줄 + 프로그램 줄) ──
def _ev(m):
    f = Flow(342 if m else 624)
    lane = 104 if m else 168                 # 화면 줄 폭
    sl = 4 if m else 16                      # 화면 상자 왼쪽
    sw = lane - 2 * sl - (4 if m else 0)     # 화면 상자 폭
    sx, sr = sl + sw // 2, sl + sw           # 화면 상자 가운데, 오른쪽 끝
    cl = 120 if m else 216                   # 코드 상자 왼쪽
    cw = f.w - cl - (0 if m else 16)
    ax = cl + (32 if m else 48)              # 아래로 내려가는 선
    lx = ax + 12
    fs = 12 if m else 14                    # 좁은 그림은 Consolas가 없는 기기에서도 가장 긴 줄이 상자 안에 들어오게 12px
    T = 36                                   # 범례 아래로 내린 만큼

    f.legend(0, 0, "선택 화면으로 돌아가요")
    f.band(0, T + 32, lane, 1076)
    f.label(sl + (4 if m else 0), T + 8, "화면", SUB, 600, size=14)
    f.label(cl, T + 8, "프로그램", SUB, 600, size=14)

    def down(y1, y2, s):
        f.seg(ax, T + y1, ax, T + y2 - 1, head=True)
        f.label(lx, T + (y1 + y2) // 2 - 8, s)

    f.dot(ax, T + 56)
    f.label(lx, T + 48, "프로그램 실행", INK, 700, size=14)
    down(60, 104, "불러올 때 한 번")
    f.code(cl, T + 104, cw, ["LOAD-OF-PROGRAM.", "  ..."], fs=fs, num=1)
    down(176, 232, "선택 화면 전에 한 번")
    f.code(cl, T + 232, cw, ["INITIALIZATION.", "  pa_carr = 'AA'."], fs=fs, num=2)
    down(304, 360, "선택 화면을 띄울 때마다")
    f.code(cl, T + 360, cw, ["AT SELECTION-SCREEN OUTPUT.", "  LOOP AT SCREEN ..."], fs=fs, num=3)

    # OUTPUT → 선택 화면
    f.path([(ax, T + 432), (ax, T + 484), (sr + 1, T + 484)])
    f.label(lx, T + 450, "화면을 띄워요")
    f.screen(sl, T + 448, sw, "선택 화면", num=4)
    # 실행(F8) → AT SELECTION-SCREEN
    f.path([(sx, T + 520), (sx, T + 580), (cl - 1, T + 580)])
    f.label(sx + 12, T + 536, "실행(F8)")
    f.code(cl, T + 556, cw, ["AT SELECTION-SCREEN.", "  IF ... .", "    MESSAGE e000(zmc05c).", "  ENDIF."], hi=2, fs=fs, num=5)
    # E 메시지 → 선택 화면이 다시 떠요
    f.seg(cl, T + 628, sr + 1, T + 628, ACC, head=True)
    f.screen(sl, T + 592, sw, "선택 화면")
    if m:
        f.label(sx, T + 672, ["E 메시지면", "OUTPUT을 거쳐", "다시 떠요"], ACC, 600, "middle")
    else:
        f.label((sr + cl) // 2, T + 600, "E 메시지", ACC, 600, "middle")
        f.label(sx, T + 672, ["OUTPUT을 거쳐", "다시 떠요"], ACC, 600, "middle")
    down(676, 732, "검사를 통과하면")
    f.code(cl, T + 732, cw, ["START-OF-SELECTION.", "  SELECT ...", "  WRITE ..."], fs=fs, num=6)
    # START-OF-SELECTION → 리스트 화면
    f.path([(ax, T + 828), (ax, T + 880), (sr + 1, T + 880)])
    f.label(lx, T + 846, "결과를 보여 줘요")
    f.screen(sl, T + 844, sw, "리스트 화면", "list", num=7)
    # 뒤로(F3) → 선택 화면
    f.seg(sx, T + 916, sx, T + 971, ACC, head=True)
    f.label(sx + 12, T + 936, "뒤로(F3)", ACC, 600)
    f.screen(sl, T + 972, sw, "선택 화면")
    f.label(sx, T + 1052, ["OUTPUT을 거쳐", "다시 떠요"], ACC, 600, "middle")
    return f


def build():
    F = {}
    F["ev"] = (both(_ev, "실행 프로그램은 LOAD-OF-PROGRAM, INITIALIZATION, AT SELECTION-SCREEN OUTPUT, 선택 화면, AT SELECTION-SCREEN, START-OF-SELECTION, 리스트 화면 순서로 돌아가요. E 메시지를 내거나 리스트에서 뒤로(F3)를 누르면 AT SELECTION-SCREEN OUTPUT을 거쳐 선택 화면이 다시 떠요"),
               "실행 프로그램(REPORT)의 이벤트 순서예요. 코드에 적은 순서와 상관없이 이 순서로 실행돼요. 번호는 아래 \"순서\"와 같아요.")
    return F
