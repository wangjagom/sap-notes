# 키워드 사전 원본 전체 묶음 9(옛 문법)용 그림
from sap_figures import Fig, GAP, FILL, RH, LABEL, src, tip


def build():
    F = {}

    # ---- 헤더 라인: 본체와 헤더 라인 ----
    f = Fig("헤더 라인이 있는 인터널 테이블", 470)
    b = f.box(56, ["itab-carrid = 'LH'.",
                   "APPEND itab.",
                   "READ TABLE itab INDEX 2.",
                   "CLEAR itab[]."])
    h = f.grid(47, b["sbot"] + 30, "헤더 라인 itab (작업 영역)", [("CARRID", 80), ("CONNID", 80)], [["LH", "0400"]])
    t = f.grid(47, h["bot"] + 50, "테이블 본체 itab[]", [("CARRID", 80), ("CONNID", 80)],
               [["AA", "0017"], ["LH", "0400"], ["UA", "0941"]], hl=(1,))
    x1, x2 = 84, 134
    f.arrow([(x1, h["bot"]), (x1, t["top"] - 18)])
    f.arrow([(x2, t["top"] - 18), (x2, h["bot"])])
    f.label(190, h["bot"] + 14, "APPEND itab: 헤더 라인 → 본체 끝")
    f.label(190, h["bot"] + 30, "READ TABLE itab: 본체 → 헤더 라인")
    f.label(222, h["ry"][0], "이름만 쓰면 보통 이쪽")
    f.label(222, t["ry"][2], "itab[]로 본체를 가리켜요")
    F["b9_headerline"] = (f.svg("헤더 라인이 있는 인터널 테이블은 같은 이름 itab에 테이블 본체와 헤더 라인이 따로 있어요. APPEND itab은 헤더 라인을 본체 끝에 붙이고, READ TABLE itab은 본체의 줄을 헤더 라인으로 읽어요. 본체를 가리키려면 itab[]를 써요"),
                             "헤더 라인은 본체와 이름이 같은 한 줄짜리 작업 영역이에요. 본체만 가리키려면 itab[]로 써요.")

    # ---- LDB 호출 순서 ----
    f = Fig("LDB를 연결한 실행 프로그램의 호출 순서", 470)
    names = [["init  /  INITIALIZATION", "(처음 한 번)"],
             ["pbo  /  AT SELECTION-SCREEN OUTPUT", "(화면을 보낼 때마다)"],
             ["pai  /  AT SELECTION-SCREEN", "(사용자 입력 검사)"],
             ["before_event  /  START-OF-SELECTION", "(읽기 전)"],
             ["put_node + PUT  /  GET node", "(노드마다: 읽고 넘겨요)"],
             ["after_event  /  END-OF-SELECTION", "(읽은 뒤)"]]
    prev = None
    tops = []
    for i, n in enumerate(names):
        y = 56 if prev is None else prev["sbot"] + GAP
        bx = f.box(y, [n[0]], w=262)
        if prev is not None:
            f.conn(bx["cx"], prev["sbot"], bx["top"])
        f.label(330, bx["L"][0]["y"], n[1])
        prev = bx
    F["b9_ldb_flow"] = (f.svg("논리적 데이터베이스를 연결한 실행 프로그램에서 데이터베이스 프로그램의 서브루틴과 보고서 이벤트는 init, pbo, pai, before_event, put_node와 GET, after_event 순서로 불려요"),
                        "상자마다 슬래시 앞은 LDB 데이터베이스 프로그램의 서브루틴, 뒤는 실행 프로그램의 이벤트 블록이에요.")
    return F
