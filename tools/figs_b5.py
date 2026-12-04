"""키워드 사전 원본 전체 묶음 5(화면·셀렉션 스크린·클래식 리스트)용 그림."""
from sap_figures import Fig, GAP, FILL, RH, LABEL, src, tip


def build():
    F = {}

    # ---- PBO / PAI 화면 흐름 ----
    f = Fig("Dynpro flow (PBO / PAI)", 470)
    a = f.box(56, ["CALL SCREEN 100."])
    pbo = f.box(a["sbot"] + GAP, ["PROCESS BEFORE OUTPUT.", "  MODULE status_0100."])
    f.conn(a["cx"], a["sbot"], pbo["top"])
    scr = f.fieldscreen(pbo["sbot"] + GAP, [("CARRID", "LH"), ("CONNID", "0400")])
    f.conn(a["cx"], pbo["sbot"], scr["top"])
    pai = f.box(scr["bot"] + GAP, ["PROCESS AFTER INPUT.", "  MODULE user_command_0100."])
    f.conn(a["cx"], scr["bot"], pai["top"])
    nxt = f.box(pai["sbot"] + GAP + 10, ["* after CALL SCREEN", "lv_next = 1."])
    x, y = src(pai, 0); ty = pbo["L"][0]["y"]
    f.arrow([(x, y), (16, y), (16, ty), (47, ty)])
    x2, y2 = src(pai, 1); tx, ty2 = tip(nxt, 0)
    f.arrow([(x2, y2), (30, y2), (30, ty2), (tx, ty2)])
    f.label(296, a["L"][0]["y"], "화면 순서 시작")
    f.label(296, pbo["L"][1]["y"], "PBO 끝: 프로그램 → 화면")
    f.label(296, scr["fy"][0], "사용자 입력, 기능 코드")
    f.label(296, pai["L"][1]["y"], "자동 검사 → 화면 → 프로그램")
    f.alabel(16, pai["L"][0]["y"], "다음 화면 100: 다시 PBO", 296)
    f.alabel(30, nxt["L"][0]["y"], "다음 화면 0: 돌아가요", 296)
    F["b5_pbo_pai"] = (f.svg("CALL SCREEN 100으로 시작하면 PBO 모듈이 돌고 값이 프로그램에서 화면으로 옮겨진 뒤 화면이 떠요. 사용자가 기능을 고르면 자동 검사와 값 전달 뒤 PAI 모듈이 돌아요. 다음 화면이 100이면 다시 PBO로, 0이면 CALL SCREEN 다음 문장으로 돌아가요"),
                         "화면(다이나프로) 한 번의 흐름이에요. PAI와 다음 화면의 PBO가 한 대화 단계예요. 다음 화면 번호가 0이 되면 CALL SCREEN 다음 문장으로 돌아가요.")

    # ---- 셀렉션 스크린 이벤트 ----
    f = Fig("Selection screen events", 470)
    out = f.box(56, ["AT SELECTION-SCREEN OUTPUT.", "  LOOP AT SCREEN ..."])
    sel = f.selscreen(out["sbot"] + GAP)
    f.conn(out["cx"], out["sbot"], sel["top"])
    on = f.box(sel["bot"] + GAP, ["AT SELECTION-SCREEN ON p_carr.", "  MESSAGE e001(zmsg)."])
    f.conn(out["cx"], sel["bot"], on["top"])
    ats = f.box(on["sbot"] + GAP, ["AT SELECTION-SCREEN.", "  MESSAGE e002(zmsg)."])
    f.conn(out["cx"], on["sbot"], ats["top"])
    sos = f.box(ats["sbot"] + GAP, ["START-OF-SELECTION.", "  ..."])
    f.conn(out["cx"], ats["sbot"], sos["top"])
    ty = out["L"][0]["y"]
    x, y = src(on, 1); f.arrow([(x, y), (30, y), (30, ty), (47, ty)])
    x, y = src(ats, 1); f.arrow([(x, y), (30, y), (30, on["L"][1]["y"])], head=False)
    f.label(296, ty, "PBO: 화면 직전마다")
    f.label(296, sel["top"] + 64, "셀렉션 스크린, 실행(F8)")
    f.label(296, on["L"][0]["y"], "PAI: 필드 하나 검사")
    f.alabel(30, on["L"][1]["y"], "E: p_carr만 다시 입력", 296)
    f.label(296, ats["L"][0]["y"], "PAI 마지막: 전체 검사")
    f.alabel(30, ats["L"][1]["y"], "E: 모든 필드 다시 입력", 296)
    f.label(296, sos["L"][0]["y"], "실행(ONLI)일 때만")
    F["b5_selscreen_ev"] = (f.svg("AT SELECTION-SCREEN OUTPUT 뒤에 셀렉션 스크린이 뜨고, 실행하면 AT SELECTION-SCREEN ON 필드, 마지막으로 AT SELECTION-SCREEN이 돌아요. 어느 단계든 E 메시지를 내면 OUTPUT부터 다시 셀렉션 스크린이 뜨고, 통과하면 START-OF-SELECTION이 실행돼요"),
                            "셀렉션 스크린 PAI 이벤트는 필드 → 블록 → 라디오 그룹 → 전체 순서로 돌아요. E 메시지를 내면 해당 필드만 입력 가능한 채로 화면이 다시 떠요.")

    # ---- 리스트 단계 sy-lsind ----
    f = Fig("List levels (sy-lsind)", 470)
    b0 = f.box(56, ["START-OF-SELECTION.", "  WRITE / ... HOTSPOT.", "  HIDE ..."])
    l0 = f.listwin(b0["sbot"] + GAP)
    f.conn(b0["cx"], b0["sbot"], l0["top"])
    b1 = f.box(l0["bot"] + GAP, ["AT LINE-SELECTION.", "  WRITE / ..."])
    f.conn(b0["cx"], l0["bot"], b1["top"])
    l1 = f.listwin(b1["sbot"] + GAP)
    f.conn(b0["cx"], b1["sbot"], l1["top"])
    ly1, ly0 = l1["top"] + 40, l0["top"] + 40
    f.arrow([(52, ly1), (30, ly1), (30, ly0), (52, ly0)])
    f.label(296, b0["L"][0]["y"], "기본 리스트에 써요")
    f.label(296, l0["top"] + 12, "sy-lsind = 0")
    f.label(296, b1["L"][0]["y"], "줄 더블클릭(F2)")
    f.label(296, b1["L"][1]["y"], "새 세부 리스트에 써요")
    f.label(296, l1["top"] + 12, "sy-lsind = 1 (최대 20)")
    f.alabel(30, ly1, "뒤로(F3): 한 단계 아래", 296)
    F["b5_lsind"] = (f.svg("START-OF-SELECTION에서 쓴 기본 리스트는 sy-lsind 0이에요. 줄을 더블클릭하면 AT LINE-SELECTION이 돌아 sy-lsind 1인 세부 리스트가 만들어지고, 뒤로를 누르면 한 단계 아래 리스트가 다시 보여요"),
                     "리스트 이벤트마다 sy-lsind가 1씩 늘어 세부 리스트가 20단계까지 쌓여요. 뒤로(F3)를 누르면 한 단계씩 내려가요.")
    return F
