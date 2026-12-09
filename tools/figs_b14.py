# 원문(ABAP Keyword Documentation 7.58)의 개념 그림을 참고해 다시 그린 그림
# 원문 그림 파일 이름은 각 그림 위 주석에 적어 두었어요.
from sap_figures import Fig, FILL, LABEL, e

LB = LABEL.replace('font-size="11"', 'font-size="11" font-weight="bold"')
GRAY, GRAY2, WHITE = "#E4E4E4", "#C8C8C8", "#FFFFFF"


def frame(f, x, y, w, h, title, fill=GRAY, stack=0, tx=None):
    """회색 틀(영역). stack: 뒤에 겹친 장 수(여러 개 있다는 뜻)."""
    for i in range(stack, 0, -1):
        f.p.append(f'<rect x="{x+4*i+.5}" y="{y+4*i+.5}" width="{w}" height="{h}" fill="{fill}" stroke="#808080"/>')
    f.p.append(f'<rect x="{x+.5}" y="{y+.5}" width="{w}" height="{h}" fill="{fill}" stroke="#808080"/>')
    if title:
        f.p.append(f'<text x="{tx if tx is not None else x+6}" y="{y+14}" {LB}>{e(title)}</text>')
    f._y(y + h + 4 * stack + 1)
    f.rx = max(f.rx, x + w + 4 * stack + 1)
    f.lo = min(f.lo, x)
    return {"x": x, "y": y, "w": w, "h": h, "cx": x + w / 2, "bot": y + h, "r": x + w}


def node(f, x, y, w, h, lines, fill=FILL, shadow=True, bold=False):
    """가운데 정렬 글자 상자."""
    if shadow:
        f.p.append(f'<rect x="{x+4}" y="{y+4}" width="{w}" height="{h}" fill="#808080"/>')
    f.p.append(f'<rect x="{x+.5}" y="{y+.5}" width="{w}" height="{h}" fill="{fill}" stroke="#000" stroke-width="{0 if shadow and fill != WHITE else 1}"/>')
    st = LB if bold else LABEL
    n = len(lines)
    for i, ln in enumerate(lines):
        assert f._tw(ln) * .88 <= w - 4, ("node overflow", ln, f._tw(ln), w)
        ty = y + h / 2 + (i - (n - 1) / 2) * 13 + 4
        f.p.append(f'<text x="{x+w/2:.1f}" y="{ty:.1f}" text-anchor="middle" {st}>{e(ln)}</text>')
    f._y(y + h + 5)
    f.rx = max(f.rx, x + w + 5)
    f.lo = min(f.lo, x)
    return {"x": x, "y": y, "w": w, "h": h, "cx": x + w / 2, "cy": y + h / 2, "bot": y + h, "r": x + w}


def strip(f, x, y, w, s, fill=WHITE):
    """흰 띠 한 줄(영역 안의 메모리·작업 영역 이름)."""
    assert f._tw(s) * .88 <= w - 8, ("strip overflow", s)
    f.p.append(f'<rect x="{x+.5}" y="{y+.5}" width="{w}" height="16" fill="{fill}" stroke="#808080"/>')
    f.p.append(f'<text x="{x+w/2:.1f}" y="{y+12}" text-anchor="middle" {LABEL}>{e(s)}</text>')
    return {"x": x, "y": y, "w": w, "cy": y + 8, "bot": y + 16, "r": x + w}


def cyl(f, cx, y, w, h, s):
    """DB 원통."""
    x = cx - w / 2
    f.p.append(f'<path d="M{x} {y+6} V{y+h-6} A{w/2} 6 0 0 0 {x+w} {y+h-6} V{y+6}" fill="{FILL}" stroke="#000"/>')
    f.p.append(f'<ellipse cx="{cx}" cy="{y+6}" rx="{w/2}" ry="6" fill="#CCE6FF" stroke="#000"/>')
    f.p.append(f'<text x="{cx}" y="{y+h/2+8}" text-anchor="middle" {LABEL}>{e(s)}</text>')
    f._y(y + h + 1)
    f.rx = max(f.rx, x + w + 1)
    f.lo = min(f.lo, x)


class Fig2(Fig):
    def label(self, x, y, s):
        Fig.label(self, x, y, s)
        self._y(y + 10)
        self.lo = min(self.lo, x)


def line(f, pts, dash=False):
    d = "M" + " L".join(f"{x} {y}" for x, y in pts)
    da = ' stroke-dasharray="4 3"' if dash else ""
    f.p.append(f'<path d="{d}" fill="none" stroke="#000" stroke-width="1"{da}/>')


def ctext(f, x, y, s, bold=False):
    f.p.append(f'<text x="{x}" y="{y}" text-anchor="middle" {LB if bold else LABEL}>{e(s)}</text>')


def build():
    F = {}

    # ---- abap_platform.gif: AS ABAP 구성 ----
    f = Fig2("ABAP platform", 470)
    ui = node(f, 196, 58, 124, 24, ["ABAP User Interface"])
    a = frame(f, 20, 108, 320, 138, "AS ABAP")
    ms = node(f, 30, 160, 70, 32, ["Message", "Server"])
    inst = frame(f, 112, 128, 212, 92, "AS Instance", fill=GRAY2, stack=2)
    wp = node(f, 122, 158, 76, 36, ["Work", "Process"])
    cc = node(f, 210, 158, 104, 36, ["Communication", "Component"])
    o = frame(f, 360, 140, 86, 60, "Other System", stack=2)
    f.arrow([(ui["cx"], ui["bot"] + 4), (ui["cx"], cc["y"])], head=False)
    line(f, [(cc["r"] + 4, cc["cy"]), (o["x"], cc["cy"])])
    for dx in (-6, 0, 6):
        line(f, [(wp["cx"] + dx, wp["bot"] + 4), (wp["cx"] + dx, 278)])
    line(f, [(ms["r"] + 4, ms["cy"]), (inst["x"], ms["cy"])])
    cyl(f, wp["cx"], 278, 150, 42, "ABAP Database Schema")
    f.label(250, 296, "인스턴스마다 work process")
    f.label(250, 310, "여러 개가 프로그램 실행")
    F["b11_platform"] = (f.svg("AS ABAP 안에 Message Server와 AS 인스턴스가 있고, AS 인스턴스의 work process가 ABAP 데이터베이스 스키마를 쓰며, communication component가 ABAP 사용자 화면과 다른 시스템을 연결해요"),
                         "AS ABAP은 AS 인스턴스 여러 개와 Message Server로 이루어져요. 인스턴스의 work process가 ABAP 프로그램을 실행하고, 모든 인스턴스가 같은 ABAP DB 스키마를 써요. (원문 그림: abap_platform.gif)")

    # ---- abdoc_memory1.gif: 세션과 메모리 영역 (기존 b10_session 대체) ----
    f = Fig2("Sessions and memory areas", 470)
    L, R = 20, 300
    asabap = frame(f, L, 56, R - L + 24, 348, "AS ABAP")
    strip(f, L + 8, 74, R - L + 8, "Database (ABAP DB 스키마)")
    inst = frame(f, L + 8, 98, R - L + 8, 298, "AS Instance", fill=WHITE)
    strip(f, L + 16, 116, R - L - 8, "Shared Memory", fill=GRAY2)
    us = frame(f, L + 16, 140, R - L - 16, 244, "User Session", stack=2)
    strip(f, L + 24, 158, R - L - 32, "User Memory (SPA/GPA)", fill=WHITE)
    ab = frame(f, L + 24, 182, R - L - 40, 190, "ABAP Session", fill=WHITE, stack=2)
    strip(f, L + 32, 200, R - L - 56, "ABAP Memory (데이터 클러스터)", fill=GRAY2)
    it = frame(f, L + 32, 224, R - L - 64, 136, "Internal Session", stack=2)
    strip(f, L + 40, 242, R - L - 80, "Session Memory: 힙 + 스택", fill=WHITE)
    calls = [("Program Call", 270, R - 22), ("RFC (DESTINATION NONE)", 298, R - 6), ("RFC (DESTINATION dest)", 326, R + 30)]
    for s, y, tx in calls:
        node(f, L + 40, y, 176, 18, [s], fill=WHITE, shadow=False)
        f.arrow([(L + 220, y + 9), (tx, y + 9)])
    f.label(R + 40, 279, "새 내부 세션")
    f.label(R + 40, 293, "(최대 9개, 호출 순서)")
    f.label(R + 40, 307, "같은 시스템에")
    f.label(R + 40, 321, "새 사용자 세션")
    f.label(R + 40, 340, "다른 시스템에")
    f.label(R + 40, 354, "새 사용자 세션")
    f.label(R + 40, 168, "로그온마다 하나")
    f.label(R + 40, 210, "사용자 세션당")
    f.label(R + 40, 224, "최대 16개")
    F["b10_session"] = (f.svg("AS ABAP 안에 DB와 AS 인스턴스가 있고, 인스턴스에는 Shared Memory와 사용자 세션들, 사용자 세션에는 User Memory와 ABAP 세션들, ABAP 세션에는 ABAP Memory와 내부 세션들이 들어 있어요. 프로그램 호출은 새 내부 세션을, RFC는 새 사용자 세션을 열어요"),
                        "바깥에서 안쪽으로 AS 인스턴스 → 사용자 세션 → ABAP 세션 → 내부 세션 순으로 포함돼요. 층마다 쓸 수 있는 메모리가 달라요. 프로그램 호출은 같은 ABAP 세션에 내부 세션을 쌓고, RFC는 사용자 세션을 새로 열어요. (원문 그림: abdoc_memory1.gif)")

    # ---- abdoc_memory2.gif: 내부 세션 안의 프로그램 ----
    f = Fig2("Programs in the internal session", 470)
    s = frame(f, 20, 56, 300, 330, "ABAP Session")
    strip(f, 28, 74, 284, "ABAP Memory")
    it = frame(f, 28, 98, 276, 278, "Internal Session (Session Memory)", fill=GRAY2, stack=2)
    strip(f, 36, 116, 260, "Object (클래스 인스턴스)")
    pg = frame(f, 36, 140, 252, 224, "Program Group", stack=2)
    strip(f, 44, 158, 236, "Interface Work Area")
    pr = frame(f, 44, 182, 228, 170, "Program", fill=WHITE, stack=2)
    strip(f, 52, 200, 212, "Data Object", fill=GRAY2)
    rows = [("외부 서브루틴 호출", 232), ("함수 모듈 호출,", 262), ("전역 클래스 로드", 276), ("프로그램 호출", 310)]
    node(f, 52, 226, 176, 20, ["외부 서브루틴 호출"], fill=WHITE, shadow=False)
    node(f, 52, 254, 176, 32, ["함수 모듈 호출,", "전역 클래스 로드"], fill=WHITE, shadow=False)
    node(f, 52, 300, 176, 20, ["프로그램 호출"], fill=WHITE, shadow=False)
    f.arrow([(232, 236), (296, 236)])
    f.arrow([(232, 270), (306, 270)])
    f.arrow([(232, 310), (324, 310)])
    f.label(334, 232, "같은 프로그램 그룹에")
    f.label(334, 246, "프로그램 로드")
    f.label(334, 266, "새 프로그램 그룹")
    f.label(334, 306, "새 내부 세션")
    F["b11_internal_session"] = (f.svg("ABAP 세션 안의 내부 세션에 객체와 프로그램 그룹이 있고, 프로그램 그룹에는 인터페이스 작업 영역과 프로그램이, 프로그램에는 데이터 객체가 있어요. 외부 서브루틴 호출은 같은 그룹에, 함수 모듈과 전역 클래스는 새 프로그램 그룹에, 프로그램 호출은 새 내부 세션에 로드해요"),
                                 "클래스 인스턴스는 내부 세션에, 인터페이스 작업 영역은 프로그램 그룹에, 데이터 객체는 프로그램에 속해요. 무엇을 호출하느냐에 따라 로드되는 곳이 달라요. (원문 그림: abdoc_memory2.gif)")

    # ---- abdoc_prog_group.gif: 프로그램 그룹 ----
    f = Fig2("Program groups", 470)
    it = frame(f, 14, 58, 442, 258, "Internal Session", tx=190)
    cols = [(22, "Main Program Group", ["Executable Prog.", "Module Pool", "Function Group"], "Processing Block"),
            (240, "Additional Program Group", ["Function Group", "Class Pool"], "Function Module, Method")]
    for x, t, kinds, blk in cols:
        g = frame(f, x, 100, 208, 206, t, stack=1, tx=x + 6)
        mp = node(f, x + 8, 120, 92, 82, ["Main Program", ""] + kinds, fill=WHITE, shadow=False)
        fp = node(f, x + 108, 120, 92, 82, ["Frame Program", "", "Executable Prog.", "Module Pool", "Subroutine Pool"], fill=WHITE, shadow=False)
        strip(f, x + 8, 210, 192, "Interface Work Area")
        b1 = node(f, x + 8, 236, 92, 40, blk.split(", ") if ", " in blk else [blk], fill=FILL)
        b2 = node(f, x + 108, 236, 92, 40, ["Subroutine"], fill=FILL)
    f.label(52, 330, "화면(dynpro)·리스트·GUI 상태는 각 그룹의 main program 것만 써요.")
    f.label(52, 346, "외부 서브루틴은 처음 쓴 쪽 그룹에 로드돼요.")
    F["b11_prog_group"] = (f.svg("내부 세션 안에 main program group과 additional program group이 있고, 각 그룹에는 main program과 함께 로드된 프로그램, 인터페이스 작업 영역이 있어요. 각 그룹의 화면은 main program의 것만 써요"),
                           "내부 세션에는 main program group이 하나, additional program group이 여럿 있을 수 있어요. 함수 그룹이나 클래스 풀을 밖에서 처음 쓰면 additional program group이 생겨요. (원문 그림: abdoc_prog_group.gif)")

    # ---- abdoc_call_proc.gif: 프로시저 호출 ----
    f = Fig2("Calling procedures", 470)
    it = frame(f, 20, 56, 430, 200, "Internal Session", fill=GRAY2)
    xs = [(30, "ABAP Program"), (170, "Class Pool"), (310, "Function Group")]
    for x, t in xs:
        frame(f, x, 78, 130, 168, t, fill=GRAY, tx=x + 6)
    pb = node(f, 40, 104, 110, 40, ["Processing", "Block"], fill=WHITE)
    m1 = node(f, 40, 196, 110, 36, ["Method"], fill=WHITE)
    m2 = node(f, 180, 196, 110, 36, ["Method"], fill=WHITE)
    fm = node(f, 320, 196, 110, 36, ["Function Module"], fill=WHITE)
    f.arrow([(95, 148), (95, 196)])
    line(f, [(154, 124), (375, 124)])
    f.arrow([(235, 124), (235, 196)])
    f.arrow([(375, 124), (375, 196)])
    f.label(52, 276, "같은 프로그램의 메서드: 내부 호출")
    f.label(52, 292, "다른 프로그램(클래스 풀·함수 그룹)의 것: 외부 호출")
    f.label(52, 308, "외부 호출해도 같은 내부 세션에서 실행돼요")
    F["b11_call_proc"] = (f.svg("한 내부 세션 안에서 ABAP 프로그램의 처리 블록이 같은 프로그램의 메서드, 클래스 풀의 메서드, 함수 그룹의 함수 모듈을 호출해요"),
                          "프로시저 호출은 같은 내부 세션 안에서 일어나요. 다른 프로그램의 프로시저를 부르면 그 프로그램이 내부 세션에 로드돼요. (원문 그림: abdoc_call_proc.gif)")

    # ---- abdoc_sap_luw.gif: SAP LUW와 DB LUW ----
    f = Fig2("SAP LUW", 470)
    steps = [("Start", 30), ("Roll-out/Roll-in", 160), ("Roll-out/Roll-in", 300)]
    for i, x in enumerate((30, 170, 310)):
        node(f, x, 58, 130, 30, ["Program Section"], fill=WHITE)
        node(f, x, 100, 130, 24, ["Work Process"], fill=GRAY2, shadow=False)
    f.arrow([(160, 73), (170, 73)])
    f.arrow([(300, 73), (310, 73)])
    sl = frame(f, 20, 140, 430, 64, "SAP LUW", fill=GRAY)
    line(f, [(40, 180), (430, 180)])
    for x in (95, 235, 260, 375):
        f.p.append(f'<circle cx="{x}" cy="180" r="7" fill="#FFFFFF" stroke="#000"/>')
    for x in (40, 430):
        f.p.append(f'<circle cx="{x}" cy="180" r="2.5" fill="#000"/>')
    db = frame(f, 20, 220, 430, 64, "Database LUWs", fill=GRAY2)
    for a, b in ((40, 150), (180, 290), (320, 340)):
        line(f, [(a, 260), (b, 260)])
        for x in (a, b):
            f.p.append(f'<circle cx="{x}" cy="260" r="2.5" fill="#000"/>')
    for x in (360, 378, 396, 414):
        f.p.append(f'<circle cx="{x}" cy="260" r="7" fill="#FFFFFF" stroke="#000"/>')
    line(f, [(40, 186), (352, 254)], dash=True)
    line(f, [(430, 186), (424, 254)], dash=True)
    f.label(40, 300, "work process가 바뀔 때마다 DB LUW가 끝나요(암묵적 DB 커밋).")
    f.label(40, 316, "○ 변경은 등록만 했다가 SAP LUW 끝(COMMIT WORK)에")
    f.label(40, 332, "  한 work process, 한 DB LUW에서 모두 실행해요.")
    F["b11_sap_luw"] = (f.svg("프로그램 구간이 서로 다른 work process에서 차례로 실행되고 그때마다 DB LUW가 끝나요. SAP LUW 동안 등록한 변경 4개는 마지막 DB LUW 하나에서 한꺼번에 실행돼요"),
                        "SAP LUW는 여러 work process와 DB LUW에 걸쳐요. 변경을 등록해 두었다가 마지막에 한 DB LUW로 묶어 실행해서 데이터 일관성을 지켜요. (원문 그림: abdoc_sap_luw.gif)")

    # ---- abdoc_deep_memory.gif + abdoc_sharing.gif: deep 데이터 객체 ----
    f = Fig2("Deep data objects: memory and sharing", 470)
    r = node(f, 30, 60, 90, 22, ["Reference"], fill=GRAY2)
    h = node(f, 60, 100, 150, 22, ["Header"], fill=GRAY2)
    d = node(f, 80, 140, 70, 40, ["Data"], fill="#A0A0A0")
    f.arrow([(110, 86), (110, 100)])
    f.arrow([(115, 126), (115, 140)])
    f.label(232, 70, "deep 데이터 객체 = 참조(8바이트)")
    f.label(232, 86, "실행 중에 헤더와 데이터를")
    f.label(232, 102, "동적 메모리에 따로 잡아요")
    f.label(232, 150, "string·인터널 테이블·boxed는")
    f.label(232, 166, "헤더가 데이터를 관리해요")
    y0 = 206
    f.label(40, y0, "대입하면 처음에는 데이터를 함께 써요 (sharing)")
    for i, x in enumerate((40, 140)):
        node(f, x, y0 + 16, 80, 20, ["Reference"], fill=GRAY2)
    hh = node(f, 90, y0 + 52, 80, 20, ["Header"], fill=GRAY2)
    dd = node(f, 95, y0 + 88, 70, 32, ["Data"], fill="#A0A0A0")
    f.arrow([(80, y0 + 40), (80, y0 + 46), (120, y0 + 46), (120, y0 + 52)])
    line(f, [(180, y0 + 40), (180, y0 + 46), (120, y0 + 46)])
    f.arrow([(130, y0 + 76), (130, y0 + 88)])
    f.arrow([(236, y0 + 70), (276, y0 + 70)])
    ctext(f, 256, y0 + 62, "변경")
    for x in (290, 380):
        node(f, x, y0 + 16, 74, 20, ["Reference"], fill=GRAY2)
        node(f, x, y0 + 52, 74, 20, ["Header"], fill=GRAY2)
        node(f, x + 4, y0 + 88, 66, 32, ["Data"], fill="#A0A0A0")
        f.arrow([(x + 37, y0 + 40), (x + 37, y0 + 52)])
        f.arrow([(x + 37, y0 + 76), (x + 37, y0 + 88)])
    f.label(40, y0 + 140, "한쪽을 바꾸는 순간 복사해요 (copy-on-write)")
    F["b11_deep"] = (f.svg("deep 데이터 객체는 참조가 헤더를, 헤더가 데이터를 가리켜요. 대입하면 두 참조가 같은 헤더와 데이터를 함께 쓰다가 한쪽을 바꾸면 헤더와 데이터를 복사해 따로 가져요"),
                     "deep 데이터 객체의 메모리는 참조 → 헤더 → 데이터 순으로 이어져요. 같은 종류끼리 대입하면 데이터를 공유하고, 바꿀 때 비로소 복사해요. (원문 그림: abdoc_deep_memory.gif, abdoc_sharing.gif)")

    # ---- abdoc_deep_structure.gif: deep 구조체 ----
    f = Fig2("Deep structure", 470)
    cells = [("Data", 80), ("", 46), ("", 46), ("Data", 80), ("", 46)]
    x = 40
    xs = []
    for s_, w in cells:
        node(f, x, 150, w, 30, [s_] if s_ else [], fill=GRAY2, shadow=False)
        xs.append(x + w / 2); x += w
    node(f, 60, 64, 70, 44, ["Internal", "table"], fill=WHITE)
    node(f, 160, 76, 70, 22, ["String"], fill=WHITE)
    node(f, 300, 64, 90, 44, ["Object"], fill=WHITE)
    f.arrow([(xs[1], 150), (xs[1], 116)])
    f.arrow([(xs[2], 150), (xs[2], 104)])
    f.arrow([(xs[4], 150), (xs[4], 116)])
    f.label(40, 200, "flat 성분(Data)은 구조체 안에 바로 있어요.")
    f.label(40, 216, "deep 성분은 참조만 들고, 내용은 따로 있어요.")
    F["b11_deep_struct"] = (f.svg("deep 구조체의 flat 성분은 구조체 안에 있고, 인터널 테이블, string, 객체 참조 성분은 구조체 밖의 내용을 가리켜요"),
                            "구조체에 인터널 테이블·string·참조 성분이 하나라도 있으면 deep 구조체예요. 그 성분은 참조만 구조체 안에 있어요. (원문 그림: abdoc_deep_structure.gif)")

    # ---- abdoc_set_operators.jpg: 집합 연산 ----
    f = Fig2("UNION / INTERSECT / EXCEPT", 470)
    def venn(cx, mode, title):
        a, b = cx - 22, cx + 22
        clip = f"c{mode}"
        f.p.append(f'<defs><clipPath id="{clip}"><circle cx="{b}" cy="110" r="38"/></clipPath></defs>')
        if mode in ("u", "e"):
            f.p.append(f'<circle cx="{a}" cy="110" r="38" fill="{FILL}"/>')
        if mode == "u":
            f.p.append(f'<circle cx="{b}" cy="110" r="38" fill="{FILL}"/>')
        if mode == "e":
            f.p.append(f'<circle cx="{a}" cy="110" r="38" fill="#FFFFFF" clip-path="url(#{clip})"/>')
        if mode == "i":
            f.p.append(f'<circle cx="{a}" cy="110" r="38" fill="{FILL}" clip-path="url(#{clip})"/>')
        for x in (a, b):
            f.p.append(f'<circle cx="{x}" cy="110" r="38" fill="none" stroke="#000"/>')
        ctext(f, a - 12, 114, "A"); ctext(f, b + 12, 114, "B")
        ctext(f, cx, 170, title, bold=True)
    venn(95, "e", "A EXCEPT B"); venn(235, "i", "A INTERSECT B"); venn(375, "u", "A UNION B")
    f._y(176); f.rx = max(f.rx, 440); f.lo = min(f.lo, 30)
    f.label(40, 194, "EXCEPT: A에만 있는 줄 · INTERSECT: 둘 다 있는 줄")
    f.label(40, 210, "UNION: 둘 중 하나라도 있는 줄 (ALL 없으면 중복 제거)")
    F["b11_set_ops"] = (f.svg("세 벤 다이어그램: A EXCEPT B는 A에서 B와 겹치는 부분을 뺀 영역, A INTERSECT B는 겹치는 영역, A UNION B는 두 원 전체예요"),
                        "두 SELECT 결과 집합을 합치는 세 가지 방법이에요. 두 결과의 열 수와 타입이 맞아야 해요. (원문 그림: abdoc_set_operators.jpg)")
    # ---- abdoc_types_objects.gif: 타입 계층 ----
    f = Fig2("ABAP type hierarchy", 470)
    T = ["Types",
         "  Data Types",
         "    Elementary",
         "      Fixed Length",
         "        c, n, d, t",
         "        decfloat16/34",
         "        f, i, int8, p",
         "        x",
         "        utclong",
         "      Variable Length",
         "        string",
         "        xstring",
         "      Enumerated Types",
         "    Complex",
         "      Structured Types",
         "      Table Types",
         "        Index Tables",
         "          Standard, Sorted",
         "        Hashed Tables",
         "      Mesh Types",
         "    Reference Types",
         "      Data References",
         "      Object References",
         "  Object Types",
         "    Classes, Interfaces"]
    b = f.box(56, T, w=226)
    G = {1: "data, any", 2: "simple", 4: "clike (c는 csequence도)", 5: "decfloat, numeric",
         6: "numeric", 7: "xsequence", 10: "csequence, clike", 11: "xsequence",
         15: "any table", 16: "index table", 17: "standard / sorted table",
         18: "hashed table", 23: "object"}
    for i, g in G.items():
        f.label(300, b["L"][i]["y"], g)
    f.label(300, b["L"][0]["y"], "오른쪽: 제네릭 타입")
    F["b11_types"] = (f.svg("ABAP 타입 계층: 데이터 타입은 기본, 복합, 참조 타입으로 나뉘고, 기본 타입은 고정 길이, 가변 길이, 열거형이에요. 객체 타입은 클래스와 인터페이스예요. 오른쪽에 각 묶음을 받는 제네릭 타입을 적었어요"),
                      "타입마다 그 타입으로 만든 인스턴스(데이터 객체, 객체)가 있어요. 오른쪽 제네릭 타입은 형식 파라미터나 필드 심볼에서 그 묶음 전체를 받을 때 써요. (원문 그림: abdoc_types_objects.gif)")

    # ---- abdoc_gui.gif: SAP GUI 화면 구성 ----
    f = Fig2("User interface of a dynpro", 470)
    o = frame(f, 20, 56, 300, 306, "User Interface")
    frame(f, 30, 76, 280, 38, "Input Device", fill=WHITE)
    f.p.append(f'<text x="38" y="106" {LABEL}>키보드, 바코드 리더, 마우스 ...</text>')
    sc = frame(f, 30, 122, 280, 230, "Screen", fill=GRAY2)
    w = frame(f, 40, 142, 260, 200, "Window", fill=WHITE)
    rows = ["Menu Bar", "Standard Toolbar", "Application Toolbar", "Title Bar"]
    for i, r_ in enumerate(rows):
        strip(f, 50, 160 + i * 20, 240, r_, fill=GRAY)
    se = frame(f, 50, 244, 240, 70, "Screen Elements", fill=WHITE)
    f.p.append(f'<text x="58" y="276" {LABEL}>입출력 필드, 체크 박스, 라디오 버튼,</text>')
    f.p.append(f'<text x="58" y="292" {LABEL}>푸시 버튼, 테이블 컨트롤, 서브스크린 ...</text>')
    strip(f, 50, 320, 240, "Status Bar (메시지)", fill=GRAY)
    line(f, [(326, 160), (332, 160), (332, 236), (326, 236)])
    line(f, [(326, 244), (332, 244), (332, 314), (326, 314)])
    line(f, [(326, 90), (332, 90), (332, 106), (326, 106)])
    f.label(340, 194, "GUI Status")
    f.label(340, 210, "(Menu Painter)")
    f.label(340, 272, "Screen Layout")
    f.label(340, 288, "(Screen Painter)")
    f.label(340, 98, "일반 키·기능 키")
    F["b11_gui"] = (f.svg("사용자 화면은 입력 장치와 화면으로 되어 있어요. 창에는 메뉴 바, 표준 툴바, 애플리케이션 툴바, 제목 바가 있고 이것은 Menu Painter의 GUI 상태가 정해요. 화면 요소는 Screen Painter의 화면 레이아웃이 정하고 맨 아래에 상태 바가 있어요"),
                    "다이나프로 화면의 위쪽 메뉴·툴바·제목은 GUI 상태(SET PF-STATUS)가, 가운데 화면 요소는 다이나프로 레이아웃이 정해요. (원문 그림: abdoc_gui.gif)")

    # ---- abdoc_icf.gif: ICF 구조 ----
    f = Fig2("Internet Communication Framework (ICF)", 470)
    node(f, 150, 56, 150, 30, ["HTTP Client/Server", "(Internet)"], fill=WHITE)
    a = frame(f, 20, 104, 410, 300, "AS ABAP")
    icm = node(f, 165, 124, 120, 26, ["ICM"], fill=FILL)
    th = strip(f, 30, 166, 390, "Task Handler", fill=WHITE)
    ab = frame(f, 30, 192, 390, 200, "ABAP", fill=GRAY2)
    icf = frame(f, 40, 212, 370, 136, "ICF", fill=WHITE)
    ctl = node(f, 50, 232, 160, 22, ["ICF Controller"], fill=WHITE, shadow=False)
    ms = node(f, 50, 266, 160, 32, ["ICF Manager", "(IF_HTTP_SERVER)"], fill=WHITE, shadow=False)
    hd = node(f, 50, 308, 160, 32, ["HTTP Request Handler", "(IF_HTTP_EXTENSION)"], fill=WHITE, shadow=False)
    mc = node(f, 240, 266, 160, 32, ["ICF Manager", "(IF_HTTP_CLIENT)"], fill=WHITE, shadow=False)
    pg = strip(f, 40, 360, 370, "ABAP Program", fill=WHITE)
    f.arrow([(225, 86), (225, 124)]); f.arrow([(225, 150), (225, 166)])
    f.arrow([(130, 182), (130, 232)])
    f.arrow([(130, 254), (130, 266)]); f.arrow([(130, 298), (130, 308)])
    f.arrow([(130, 340), (130, 360)])
    f.arrow([(320, 360), (320, 298)]); f.arrow([(320, 266), (320, 182)])
    f.label(40, 420, "서버: 요청 → ICM → ICF Controller → 핸들러 클래스")
    f.label(40, 436, "클라이언트: ABAP 프로그램 → IF_HTTP_CLIENT → ICM → 밖")
    F["b11_icf"] = (f.svg("HTTP 요청은 ICM과 Task Handler를 거쳐 ICF Controller로 들어가고, ICF Manager(IF_HTTP_SERVER)가 HTTP Request Handler(IF_HTTP_EXTENSION)를 불러요. ABAP 프로그램이 클라이언트일 때는 ICF Manager(IF_HTTP_CLIENT)를 거쳐 밖으로 나가요"),
                    "AS ABAP의 HTTP 통신은 ICM과 ICF를 거쳐요. 서버 쪽은 IF_HTTP_EXTENSION을 구현한 핸들러 클래스가, 클라이언트 쪽은 IF_HTTP_CLIENT 객체가 일을 해요. (원문 그림: abdoc_icf.gif)")

    # ---- abdoc_shm.gif: Shared Objects ----
    f = Fig2("Shared objects", 470)
    isn = frame(f, 20, 56, 170, 250, "Internal Session", fill="#C8D4E4")
    sm = frame(f, 200, 56, 250, 250, "Shared Memory", fill="#C8D4E4")
    ver = frame(f, 210, 76, 230, 220, "Area Instance Version", fill="#E8EEF6")
    ah = node(f, 36, 84, 120, 44, ["Area Handle", "root"], fill="#FFD966")
    ro = node(f, 236, 104, 130, 44, ["Root Object", "oref"], fill="#FFD966")
    so = node(f, 290, 210, 130, 44, ["Shared Object"], fill="#FFD966")
    hr = node(f, 36, 180, 60, 22, ["href"], fill=FILL)
    orf = node(f, 36, 250, 60, 22, ["oref"], fill=FILL)
    f.arrow([(160, 106), (236, 120)][:1] + [(200, 106), (200, 126), (236, 126)])
    f.arrow([(66, 180), (66, 132)])
    f.arrow([(340, 152), (340, 210)])
    line(f, [(100, 261), (270, 261), (270, 240)], dash=True)
    f.arrow([(270, 240), (290, 240)])
    f.label(30, 326, "href: 영역 핸들 참조, 루트 객체로 공유 객체에 가요")
    f.label(30, 342, "oref: 공유 객체를 직접 가리키는 참조")
    F["b11_shm"] = (f.svg("내부 세션의 영역 핸들이 Shared Memory의 영역 인스턴스 버전에 있는 루트 객체를 가리키고, 루트 객체가 다른 공유 객체를 가리켜요. 내부 세션의 객체 참조가 공유 객체를 직접 가리킬 수도 있어요"),
                    "Shared Objects는 Shared Memory의 영역 인스턴스 버전에 살아요. 프로그램은 영역 핸들로 접근하고, 루트 객체에서 출발해 다른 공유 객체로 가요. (원문 그림: abdoc_shm.gif)")
    # ---- abdoc_soc_bad.jpg / abdoc_soc_good.jpg: 관심사 분리 ----
    f = Fig2("Separation of concerns", 470)
    ctext(f, 120, 70, "나쁜 예: 한 프로그램이 다 해요", bold=True)
    for x, t, ui in ((24, "Report", "Classical List"), (134, "Dialog Program", "Classical Dynpro")):
        node(f, x, 84, 96, 22, [ui], fill=WHITE)
        node(f, x, 130, 96, 40, [t, "(화면+로직+DB)"], fill=FILL)
        f.arrow([(x + 48, 130), (x + 48, 110)])
        f.arrow([(x + 48, 174), (x + 48, 196)])
        cyl(f, x + 48, 196, 70, 34, "DB")
    ctext(f, 360, 70, "좋은 예: 층을 나눠요", bold=True)
    ui = node(f, 300, 84, 120, 22, ["(Web) Dynpro / UI"], fill=WHITE)
    fr = frame(f, 256, 116, 140, 130, "AS ABAP", fill=GRAY)
    l1 = node(f, 270, 136, 112, 24, ["UI Services"], fill="#B8E0A0")
    l2 = node(f, 270, 172, 112, 24, ["Application"], fill="#FFD966")
    l3 = node(f, 270, 208, 112, 24, ["Persistency Services"], fill=GRAY2)
    px = node(f, 404, 172, 56, 24, ["Proxy"], fill="#F4B183")
    for a_, b_ in ((110, 136), (160, 172), (196, 208)):
        line(f, [(326, a_), (326, b_)])
    line(f, [(386, 184), (404, 184)])
    line(f, [(326, 232), (326, 262)])
    cyl(f, 326, 262, 70, 34, "Data")
    f.label(404, 210, "외부")
    f.label(404, 224, "시스템")
    f.label(24, 318, "화면, 업무 로직, DB 접근을 서로 다른 층(클래스)으로 나눠요.")
    f.label(24, 334, "층끼리는 정해진 인터페이스로만 통신해요.")
    F["b11_soc"] = (f.svg("왼쪽 나쁜 예는 리포트와 다이얼로그 프로그램 하나가 화면, 로직, DB 접근을 모두 해요. 오른쪽 좋은 예는 AS ABAP 안을 UI 서비스, 애플리케이션, 영속성 서비스 층과 외부 시스템용 프록시로 나눠요"),
                    "관심사 분리 원칙: 표현, 업무 로직, 데이터 접근을 섞지 말고 층으로 나눠요. 그래야 고치기 쉽고 테스트하기 쉬워요. (원문 그림: abdoc_soc_bad.jpg, abdoc_soc_good.jpg)")

    # ---- abdoc_streaming.gif: 스트림 인터페이스 계층 ----
    f = Fig2("Streaming interfaces", 470)
    c = node(f, 140, 58, 190, 24, ["IF_ABAP_CLOSE_RESOURCE"], fill=WHITE)
    d = node(f, 150, 104, 170, 24, ["IF_ABAP_direction"], fill=WHITE)
    rd = node(f, 24, 152, 190, 24, ["IF_ABAP_resource_direction"], fill=WHITE)
    td = node(f, 256, 152, 190, 24, ["IF_ABAP_type_direction"], fill=WHITE)
    ct = node(f, 150, 200, 170, 24, ["CL_ABAP_type_direction"], fill=WHITE)
    cr = node(f, 24, 248, 200, 24, ["CL_ABAP_resource_type_direction"], fill=WHITE)
    cf = node(f, 246, 248, 200, 24, ["CL_ABAP_FILTER_type_direction"], fill=WHITE)
    f.arrow([(235, 104), (235, 86)])
    f.arrow([(119, 152), (119, 140), (235, 140), (235, 132)])
    line(f, [(351, 152), (351, 140), (235, 140)])
    f.arrow([(235, 200), (235, 180)][:1] + [(235, 190), (351, 190), (351, 180)])
    f.arrow([(124, 248), (124, 180)])
    line(f, [(124, 238), (235, 238), (235, 228)])
    f.arrow([(346, 248), (346, 238), (235, 238), (235, 228)])
    f.label(24, 290, "direction = READER, WRITER")
    f.label(24, 306, "resource = DB, FILE, HTTP, ITAB, MEMORY, STRING ...")
    f.label(24, 322, "type = C(글자), X(바이트)")
    f.label(24, 338, "예: CL_ABAP_STRING_C_READER")
    F["b11_streaming"] = (f.svg("스트림 인터페이스 계층: IF_ABAP_CLOSE_RESOURCE 아래에 IF_ABAP_direction, 그 아래에 자원별과 타입별 인터페이스가 있고, 구체 클래스가 이를 구현해요. direction은 READER나 WRITER, type은 C나 X예요"),
                          "스트림 클래스 이름은 자원·타입·방향을 조합해서 지어요. 모든 리더와 라이터는 IF_ABAP_CLOSE_RESOURCE를 포함해서 CLOSE로 닫아요. (원문 그림: abdoc_streaming.gif)")

    # ---- abdoc_ddic_view_2.png + abdoc_v1_v2.png: DDIC-based CDS view ----
    f = Fig2("DDIC-based CDS views (legacy)", 470)
    v1 = node(f, 24, 70, 170, 40, ["DDIC-based CDS view", "DEFINE VIEW"], fill=GRAY2)
    e1 = node(f, 270, 58, 170, 26, ["CDS entity"], fill=FILL)
    e2 = node(f, 270, 96, 170, 26, ["CDS-managed DDIC view"], fill=FILL)
    f.arrow([(198, 90), (230, 90), (230, 71), (270, 71)])
    f.arrow([(230, 90), (230, 109), (270, 109)])
    f.label(270, 136, "객체가 두 개로 나타나요")
    v2 = node(f, 24, 176, 170, 40, ["CDS view entity", "DEFINE VIEW ENTITY"], fill=FILL)
    f.arrow([(109, 114), (109, 176)])
    f.label(118, 146, "바꿔 써요(replaced by)")
    f.label(270, 190, "CDS 엔티티 하나만 있어요")
    f.label(270, 206, "(DDIC 뷰를 만들지 않아요)")
    F["b11_ddic_cds"] = (f.svg("옛 DDIC 기반 CDS 뷰(DEFINE VIEW)는 CDS 엔티티와 CDS가 관리하는 DDIC 뷰 두 객체로 나타나요. 이것은 CDS view entity(DEFINE VIEW ENTITY)로 바뀌었고, view entity는 CDS 엔티티 하나만 있어요"),
                         "DDIC 기반 CDS 뷰는 7.58에서 쓰지 말아야 할(obsolete) 형태예요. 새로 만들 때는 CDS view entity를 써요. (원문 그림: abdoc_ddic_view_2.png, abdoc_v1_v2.png)")

    # ---- abdoc_asxml.gif: XML, asXML, ABAP ----
    f = Fig2("Serialization and deserialization", 470)
    xs = [(24, "XML"), (180, "asXML"), (336, "ABAP")]
    for x, t in xs:
        node(f, x, 110, 110, 44, [t], fill=FILL, bold=True)
    for x, t in (((134, 180), "XSLT"), ((290, 336), "ID")):
        f.arrow([(x[0] + 6, 122), (x[1], 122)])
        f.arrow([(x[1] - 2, 142), (x[0] + 6, 142)])
        ctext(f, (x[0] + x[1]) / 2 + 3, 104, t)
    f.arrow([(79, 106), (79, 80), (391, 80), (391, 110)])
    ctext(f, 235, 74, "Deserialization (XML → ABAP)")
    f.arrow([(391, 158), (391, 186), (79, 186), (79, 158)])
    ctext(f, 235, 200, "Serialization (ABAP → XML)")
    f.label(24, 222, "asXML: ABAP 데이터를 정해진 모양으로 적은 XML이에요.")
    f.label(24, 238, "ABAP ↔ asXML은 항등 변환 ID가 해요.")
    f.label(24, 254, "다른 XML 모양은 XSLT로 asXML과 오가요.")
    F["b11_asxml"] = (f.svg("XML과 asXML 사이는 XSLT로, asXML과 ABAP 데이터 사이는 항등 변환 ID로 오가요. XML에서 ABAP으로 가면 역직렬화, ABAP에서 XML로 가면 직렬화예요"),
                      "XSLT 프로그램은 ABAP 데이터를 바로 읽지 못하고 asXML을 거쳐요. 그래서 XSLT 변환은 XML ↔ asXML ↔ ABAP 두 단계로 생각하면 돼요. (원문 그림: abdoc_asxml.gif)")

    # ---- abdoc_bdef_structure.png: BDEF 구조 ----
    f = Fig2("Structure of a behavior definition", 470)
    b = f.box(56, ["managed",
                   "  implementation in class zbp_",
                   "  unique;",
                   "with draft;",
                   "define behavior for Root alias R",
                   "persistent table ztab",
                   "lock master",
                   "authorization master (instance)",
                   "{",
                   "  create; update; delete;",
                   "  field (readonly) KeyField;",
                   "}",
                   "define behavior for Child alias C",
                   "{ ... }"], w=262)
    marks = [(0, 3, "BDEF 헤더"), (4, 7, "엔티티 동작 특성"), (8, 11, "엔티티 동작 본문"), (12, 13, "다음 엔티티")]
    for a_, b_, t in marks:
        ya, yb = b["L"][a_]["y"] - 6, b["L"][b_]["y"] + 6
        line(f, [(318, ya), (324, ya), (324, yb), (318, yb)])
        f.label(332, (ya + yb) / 2, t)
    F["b11_bdef"] = (f.svg("BDEF는 구현 방식과 draft 같은 헤더, 엔티티마다 define behavior for로 시작하는 엔티티 동작 정의로 이루어져요. 엔티티 동작 정의는 persistent table, lock, authorization 같은 특성과 중괄호 안의 동작 본문으로 나뉘어요"),
                     "BDEF는 헤더 → 엔티티 동작 정의(특성 + 본문) 순서예요. 루트 엔티티부터 쓰고 하위 엔티티가 이어져요. 마지막에 authorization context를 둘 수 있어요. (원문 그림: abdoc_bdef_structure.png)")

    # ---- abdoc_interface_bdef.png + abdoc_trans_interface.png: RAP BO 인터페이스 층 ----
    f = Fig2("RAP BO interface layers", 470)
    W, X1, X2 = 180, 24, 260
    bs = node(f, X1, 58, W, 26, ["Business Service"], fill="#F4B183")
    q = node(f, X1, 110, W, 26, ["CDS transactional query"], fill="#FFD966")
    pb = node(f, X2, 110, W, 26, ["projection BDEF"], fill="#FFD966")
    ti = node(f, X1, 162, W, 26, ["CDS transactional interface"], fill="#FFD966")
    ib = node(f, X2, 162, W, 26, ["interface BDEF"], fill="#FFD966")
    vm = node(f, X1, 214, W, 26, ["CDS view model"], fill=FILL)
    bd = node(f, X2, 214, W, 26, ["behavior definition"], fill=FILL)
    db = node(f, X1, 266, W, 26, ["DB tables"], fill=FILL)
    for a_, b_ in ((bs, q), (q, ti), (ti, vm), (vm, db)):
        f.arrow([(a_["cx"], b_["y"]), (a_["cx"], a_["bot"] + 4)])
    for a_, b_ in ((pb, ib), (ib, bd)):
        f.arrow([(a_["cx"], b_["y"]), (a_["cx"], a_["bot"] + 4)])
    for a_, b_ in ((q, pb), (ti, ib), (vm, bd)):
        line(f, [(a_["r"] + 4, a_["cy"]), (b_["x"], b_["cy"])])
    f.label(X2, 254, "+ Behavior Pool")
    f.label(X1, 312, "transactional interface는 릴리스된 API로 쓰여서,")
    f.label(X1, 328, "그 위에 서비스·다른 BO가 안정적으로 올라가요.")
    F["b11_rap_iface"] = (f.svg("DB 테이블 위에 CDS 뷰 모델과 behavior definition, 그 위에 CDS transactional interface와 interface BDEF, 그 위에 CDS transactional query와 projection BDEF, 맨 위에 business service가 있어요"),
                          "RAP BO 인터페이스는 CDS transactional interface와 interface BDEF 짝이에요. 프로젝션과 서비스는 원래 BO 대신 이 인터페이스 위에 만들어요. (원문 그림: abdoc_interface_bdef.png, abdoc_trans_interface.png)")
    return F
