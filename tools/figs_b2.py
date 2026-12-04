# 키워드 사전 원본 전체 묶음 2(흐름·선언·호출)용 그림
from sap_figures import Fig, GAP, FILL, RH, LABEL, src, tip


def build():
    F = {}

    # ---- TRY / CATCH / CLEANUP 흐름 ----
    f = Fig("TRY - CATCH - CLEANUP", 470)
    a = f.box(56, ["TRY.",
                   "  lo_api->read( ).",
                   "CATCH lcx_err INTO lx.",
                   "  MESSAGE lx TYPE 'I'.",
                   "ENDTRY.",
                   "WRITE 'next'."])
    b = f.box(a["sbot"] + GAP + 6, ["METHOD read.",
                                    "  TRY.",
                                    "    RAISE EXCEPTION",
                                    "      TYPE lcx_err.",
                                    "  CLEANUP.",
                                    "    CLOSE CURSOR lv_c.",
                                    "  ENDTRY.",
                                    "ENDMETHOD."])
    # (1) 호출: a1 -> b0
    x, y = src(a, 1); tx, ty = tip(b, 0)
    f.arrow([(x, y), (24, y), (24, ty), (tx, ty)])
    # (2) 예외 -> CLEANUP
    x, y = src(b, 2); tx, ty = tip(b, 4)
    f.arrow([(x, y), (38, y), (38, ty), (tx, ty)])
    # (3) CLEANUP 끝 -> 바깥 CATCH (오른쪽 길)
    rx = a["x"] + a["w"] + 12
    y1 = b["L"][5]["y"]; y2 = a["L"][2]["y"]
    f.arrow([(a["x"] + a["w"] + 6, y1), (rx, y1), (rx, y2), (a["x"] + a["w"] + 6, y2)])
    # (4) CATCH 블록 끝 -> ENDTRY 다음
    x, y = src(a, 3); tx, ty = tip(a, 5)
    f.arrow([(x, y), (38, y), (38, ty), (tx, ty)])
    L = rx + 10
    f.label(L, a["L"][1]["y"], "① 메서드 호출")
    f.label(L, a["L"][2]["y"], "④ 맞는 CATCH 실행")
    f.label(L, a["L"][5]["y"], "⑤ ENDTRY 다음으로")
    f.label(L, b["L"][2]["y"], "② 예외 발생")
    f.label(L, b["L"][4]["y"], "③ 안쪽에 CATCH 없음")
    f.label(L, b["L"][5]["y"], "    → CLEANUP 실행")
    F["b2_try"] = (f.svg("메서드 read 안에서 예외가 나면 안쪽 TRY에 맞는 CATCH가 없어서 CLEANUP 블록을 먼저 실행하고, 바깥 TRY의 CATCH lcx_err 블록을 실행한 뒤 ENDTRY 다음 문장으로 계속해요"),
                   "예외는 안쪽에서 바깥쪽으로 맞는 CATCH를 찾아요. 그 사이 TRY의 CLEANUP이 먼저 실행되고, 그다음 CATCH 블록, 마지막으로 ENDTRY 다음 문장이에요(BEFORE UNWIND가 없을 때).")

    # ---- SUBMIT / CALL TRANSACTION 세션 ----
    f = Fig("SUBMIT / CALL TRANSACTION", 470)
    s1 = f.box(56, ["REPORT zcaller.",
                    "SUBMIT zlist AND RETURN.",
                    "WRITE 'back'."])
    s2 = f.box(s1["sbot"] + GAP, ["REPORT zlist.",
                                  "LEAVE PROGRAM."], x=71, w=209)
    x, y = src(s1, 1); tx, ty = tip(s2, 0)
    f.arrow([(x, y), (30, y), (30, ty), (tx, ty)])
    rx = s1["x"] + s1["w"] + 12
    y1 = s2["L"][1]["y"]; y2 = s1["L"][2]["y"]
    f.arrow([(s2["x"] + s2["w"] + 6, y1), (rx, y1), (rx, y2), (s1["x"] + s1["w"] + 6, y2)])
    L = rx + 10
    f.label(L, s1["L"][0]["y"], "내부 세션 1")
    f.label(L, s1["L"][2]["y"], "끝나면 돌아와요")
    f.label(L, s2["L"][0]["y"], "내부 세션 2를 쌓아요")
    t1 = f.box(s2["sbot"] + GAP + 16, ["REPORT zcaller.",
                                       "SUBMIT zlist.",
                                       "WRITE 'never'."])
    t2 = f.box(t1["sbot"] + GAP, ["REPORT zlist."])
    x, y = src(t1, 1); tx, ty = tip(t2, 0)
    f.arrow([(x, y), (30, y), (30, ty), (tx, ty)])
    f.label(L, t1["L"][0]["y"], "내부 세션 1")
    f.label(L, t1["L"][2]["y"], "실행되지 않아요")
    f.label(L, t2["L"][0]["y"], "세션 1을 바꿔요")
    F["b2_submit"] = (f.svg("SUBMIT ... AND RETURN과 CALL TRANSACTION은 새 내부 세션을 쌓고 끝나면 돌아오지만, AND RETURN 없는 SUBMIT과 LEAVE TO TRANSACTION은 지금 내부 세션을 새 프로그램으로 바꿔서 돌아오지 않아요"),
                      "위: SUBMIT ... AND RETURN, CALL TRANSACTION은 새 내부 세션을 쌓고 끝나면 돌아와요. 아래: AND RETURN 없는 SUBMIT, LEAVE TO TRANSACTION은 세션을 바꾸고 돌아오지 않아요.")

    # ---- 테이블 종류와 키 접근 ----
    f = Fig("STANDARD / SORTED / HASHED", 470)
    g1 = f.grid(47, 78, "STANDARD TABLE", [("#", 26), ("CARRID", 64), ("CONNID", 64)],
                [("1", "UA", "0941"), ("2", "AA", "0017"), ("3", "LH", "0400")], hl=(2,))
    g2 = f.grid(47, g1["bot"] + 36, "SORTED TABLE", [("#", 26), ("CARRID", 64), ("CONNID", 64)],
                [("1", "AA", "0017"), ("2", "LH", "0400"), ("3", "UA", "0941")], hl=(1,))
    g3 = f.grid(47, g2["bot"] + 36, "HASHED TABLE", [("CARRID", 90), ("CARRNAME", 120)],
                [("UA", "United"), ("AA", "American"), ("LH", "Lufthansa")], hl=(2,))
    f.label(256, g1["ry"][0], "인덱스 있음")
    f.label(256, g1["ry"][1], "키 검색: 처음부터 훑기")
    f.label(256, g1["ry"][2], "(줄 수에 비례)")
    f.label(256, g2["ry"][0], "인덱스 있음, 키 순서")
    f.label(256, g2["ry"][1], "키 검색: 이진 검색")
    f.label(256, g2["ry"][2], "(줄 수의 로그)")
    f.label(256, g3["ry"][0], "인덱스 없음, UNIQUE 키")
    f.label(256, g3["ry"][1], "키 검색: 해시로 바로")
    f.label(256, g3["ry"][2], "(줄 수와 거의 무관)")
    F["b2_itab"] = (f.svg("STANDARD 테이블은 인덱스가 있고 키 검색은 처음부터 훑어요. SORTED 테이블은 키 순서로 정렬돼 이진 검색을 해요. HASHED 테이블은 인덱스가 없고 고유 키를 해시로 바로 찾아요"),
                    "같은 키 carrid = 'LH'를 찾을 때 테이블 종류마다 방법과 비용이 달라요.")

    # ---- 예외 클래스 계층 ----
    f = Fig("Exception classes", 470)
    tree = [(0, "CX_ROOT", "모든 예외의 뿌리"),
            (1, "CX_STATIC_CHECK", "선언 필요, 정적 검사"),
            (2, "ZCX_FLIGHT_ERROR", "업무 오류"),
            (1, "CX_DYNAMIC_CHECK", "선언 필요, 실행 중 검사"),
            (2, "CX_SY_ARITHMETIC_ERROR", ""),
            (3, "CX_SY_ZERODIVIDE", "0으로 나누기"),
            (2, "CX_SY_ITAB_ERROR", ""),
            (3, "CX_SY_ITAB_LINE_NOT_FOUND", "줄 없음"),
            (1, "CX_NO_CHECK", "선언 없이 전파"),
            (2, "CX_SY_NO_HANDLER", "인터페이스 위반")]
    y, last = 56, {}
    for lvl, name, lab in tree:
        bx = 47 + lvl * 20
        b = f.box(y, [name], x=bx, w=192)
        if lvl:
            px, py = last[lvl - 1]
            mid = b["L"][0]["y"]
            f.p.append(f'<path d="M{px} {py}V{mid}H{bx}" fill="none" stroke="#999999" stroke-width="2"/>')
        last[lvl] = (bx + 12, b["sbot"])
        if lab:
            f.label(322, b["L"][0]["y"], lab)
        y = b["sbot"] + 10
    F["b2_cx"] = (f.svg("예외 클래스 계층: CX_ROOT 아래에 CX_STATIC_CHECK, CX_DYNAMIC_CHECK, CX_NO_CHECK 세 범주가 있고, 사용자 예외 ZCX_FLIGHT_ERROR, CX_SY_ZERODIVIDE, CX_SY_ITAB_LINE_NOT_FOUND, CX_SY_NO_HANDLER가 각각 그 아래에 있어요"),
                  "어느 범주 클래스를 상속하느냐에 따라 RAISING 선언과 검사 방식이 정해져요. 상위 클래스를 CATCH하면 하위 예외도 함께 잡혀요.")
    return F
