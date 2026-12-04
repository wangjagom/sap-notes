"""키워드 사전 원본 전체 묶음 3(클래스·DDIC)용 그림."""
from sap_figures import Fig, GAP, FILL, RH, LABEL, src, tip


def build():
    F = {}

    # ---- 가시성: PUBLIC / PROTECTED / PRIVATE ----
    f = Fig("Visibility sections", 470)
    b0 = f.box(56, ["CLASS lcl_super", "  PUBLIC SECTION", "  PROTECTED SECTION", "  PRIVATE SECTION"])
    b1 = f.box(b0["sbot"] + GAP + 10, ["CLASS lcl_sub", "  INHERITING FROM lcl_super"])
    b2 = f.box(b1["sbot"] + GAP + 10, ["PROGRAM zreport"])
    x, y = src(b1, 0); ty = b0["L"][2]["y"]
    f.arrow([(x, y), (30, y), (30, ty), (47, ty)])
    x, y = src(b2, 0); ty = b0["L"][1]["y"]
    f.arrow([(x, y), (16, y), (16, ty), (47, ty)])
    f.label(296, b0["L"][1]["y"], "누구나")
    f.label(296, b0["L"][2]["y"], "자기 + 하위 클래스")
    f.label(296, b0["L"][3]["y"], "자기 클래스만")
    f.label(296, b1["L"][0]["y"], "PUBLIC + PROTECTED")
    f.label(296, b2["L"][0]["y"], "PUBLIC만")
    F["b3_visibility"] = (
        f.svg("lcl_super의 PUBLIC SECTION은 다른 프로그램을 포함해 누구나, PROTECTED SECTION은 자기 클래스와 하위 클래스 lcl_sub가, PRIVATE SECTION은 자기 클래스만 볼 수 있어요"),
        "하위 클래스는 PUBLIC과 PROTECTED까지, 다른 프로그램은 PUBLIC만 써요. PRIVATE은 상속돼도 하위 클래스에서 보이지 않아요(Friends 예외).")

    # ---- Domain → Data Element → 테이블 필드 ----
    f = Fig("Domain / Data Element / Field", 470)
    d = f.box(56, ["DOMAIN S_CONN_ID", "  NUMC, length 4"])
    e = f.box(d["sbot"] + GAP, ["DATA ELEMENT S_CONN_ID", "  domain S_CONN_ID", "  label 'Flight No.'"])
    f.conn(d["cx"], d["sbot"], e["top"])
    g = f.grid(47, e["sbot"] + 40, "SPFLI", [("FIELD", 80), ("DATA ELEMENT", 110)],
               [("MANDT", "MANDT"), ("CARRID", "S_CARR_ID"), ("CONNID", "S_CONN_ID"), ("CITYFROM", "S_FROM_CIT")],
               hl=(2,))
    x, y = src(e, 0)
    f.arrow([(x, y), (30, y), (30, g["ry"][2]), (47, g["ry"][2])])
    f.label(296, d["L"][0]["y"], "기술 속성")
    f.label(296, d["L"][1]["y"], "타입·길이·값 범위")
    f.label(296, e["L"][0]["y"], "의미 속성")
    f.label(296, e["L"][2]["y"], "레이블·F1·Search Help")
    f.label(296, g["ry"][2], "테이블 필드의 타입")
    F["b3_domain"] = (
        f.svg("Domain S_CONN_ID가 NUMC 길이 4라는 기술 속성을 정하고, Data Element S_CONN_ID가 그 Domain을 쓰면서 레이블 같은 의미 속성을 더하고, 테이블 SPFLI의 필드 CONNID가 그 Data Element를 타입으로 써요"),
        "2단계 Domain 개념: Domain은 기술 속성, Data Element는 의미, 테이블 필드는 Data Element를 타입으로 써요. 프로그램은 Data Element까지만 참조할 수 있어요.")

    # ---- Check Table / Foreign Key ----
    f = Fig("Check table / Foreign key", 470)
    g1 = f.grid(47, 80, "SCARR", [("MANDT", 56), ("CARRID", 64), ("CARRNAME", 96)],
                [("100", "AA", "American"), ("100", "LH", "Lufthansa"), ("100", "UA", "United")], hl=(1,))
    g2 = f.grid(47, g1["bot"] + 44, "SPFLI", [("MANDT", 56), ("CARRID", 64), ("CONNID", 64)],
                [("100", "LH", "0400"), ("100", "LH", "0402"), ("100", "XX", "9999")], hl=(0, 1))
    f.arrow([(47, g2["ry"][0]), (30, g2["ry"][0]), (30, g1["ry"][1]), (47, g1["ry"][1])])
    f.arrow([(47, g2["ry"][1]), (30, g2["ry"][1]), (30, g2["ry"][0])], head=False)
    f.label(290, g1["top"] + RH / 2, "Check Table")
    f.label(290, g1["ry"][0], "PK = MANDT + CARRID")
    f.label(290, g2["top"] + RH / 2, "Foreign Key Table")
    f.label(290, g2["ry"][0], "FK = MANDT + CARRID")
    f.label(290, g2["ry"][2], "XX: 화면 입력 오류")
    F["b3_fk"] = (
        f.svg("SPFLI의 FK 필드 MANDT와 CARRID가 Check Table SCARR의 PK를 가리켜요. LH 줄 두 개는 SCARR의 LH 줄과 짝이 맞고, SCARR에 없는 XX는 화면 입력 검사에서 오류가 나요"),
        "FK 필드 값은 Check Table PK에 있어야 해요. 이 검사는 화면 입력·F4에서만 하고, ABAP SQL INSERT는 검사하지 않아요.")

    # ---- 테이블 버퍼링 종류 ----
    f = Fig("Buffering types", 470)
    c = f.box(56, ["SELECT SINGLE * FROM spfli", "  WHERE carrid = 'LH'", "    AND connid = '0400'"])
    f.label(296, c["L"][0]["y"], "읽는 줄: LH 0400")
    top = c["sbot"] + 44
    rows = [("AA", "0017"), ("LH", "0400"), ("LH", "0402"), ("UA", "0941")]
    cols = [("CARRID", 56), ("CONNID", 56)]
    kinds = [(47, "Single", (1,), "줄 하나만", "전체 키로 읽기"),
             (192, "Generic", (1, 2), "앞 키가 같은 줄", "(CARRID = LH)"),
             (337, "Full", (0, 1, 2, 3), "테이블 전체", "작은 테이블")]
    for gx, name, hl, l1, l2 in kinds:
        g = f.grid(gx, top, name, cols, rows, hl=hl)
        f.label(gx, g["bot"] + 14, l1)
        f.label(gx, g["bot"] + 30, l2)
    f._y(top + RH * 5 + 40)
    F["b3_buffer"] = (
        f.svg("SELECT SINGLE로 LH 0400을 읽을 때 Single Record 버퍼링은 그 줄 하나만, Generic 버퍼링은 CARRID가 LH인 줄 모두를, Full 버퍼링은 테이블 전체를 버퍼에 올려요"),
        "파란 줄이 버퍼에 올라가는 데이터예요. 자주 읽고 거의 안 바뀌는 테이블에만 버퍼링을 켜요.")
    return F
