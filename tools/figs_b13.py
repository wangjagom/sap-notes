# 키워드 사전 "전체 지도", "데이터 저장 흐름", "다른 프로그램 부르기" 흐름용 그림
from sap_figures import Fig, LABEL, CELL, FILL, SH, e

BOLD = 'font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#000"'
SMALL = 'font-family="Arial, Helvetica, sans-serif" font-size="10" fill="#505050"'
DASH = 'fill="none" stroke="#808080" stroke-width="1" stroke-dasharray="5 3"'


def _bold(f, x, y, s):
    f.rx = max(f.rx, x + f._tw(s))
    f.p.append(f'<text x="{x}" y="{y}" {BOLD}>{e(s)}</text>')


def _small(f, x, y, s):
    w = f._tw(s) * 10 / 11
    assert x + w <= f.width - 4, ("small overflow", s, x + w)
    f.rx = max(f.rx, x + w)
    f.p.append(f'<text x="{x}" y="{y + 4}" {SMALL}>{e(s)}</text>')


def _flow_map():
    f = Fig("Program execution map", 520)
    # ---- 위: 메모리 층 (원문 그림 abdoc_memory1.gif와 같은 틀 모양) ----
    from figs_b14 import frame, strip, node, WHITE, GRAY2
    _bold(f, 20, 70, "메모리 층")
    frame(f, 20, 80, 488, 216, "User Session (로그온 하나)")
    strip(f, 28, 98, 472, "User Memory: SPA/GPA (SET/GET PARAMETER)", fill=WHITE)
    frame(f, 28, 122, 460, 164, "ABAP Session (창 하나)", fill=WHITE, stack=1)
    strip(f, 36, 140, 444, "ABAP Memory: EXPORT/IMPORT … MEMORY", fill=GRAY2)
    frame(f, 36, 164, 428, 110, "Internal Session (프로그램 실행마다, 최대 9개 쌓여요)", stack=2)
    frame(f, 44, 186, 196, 78, "Main Program Group", fill=WHITE)
    node(f, 52, 208, 180, 22, ["Executable Program"], fill=WHITE, shadow=False)
    f.label(52, 246, "REPORT · 모듈 풀")
    frame(f, 248, 186, 208, 78, "Additional Program Group", fill=WHITE)
    node(f, 256, 208, 94, 22, ["Function Group"], fill=WHITE, shadow=False)
    node(f, 356, 208, 92, 22, ["Class Pool"], fill=WHITE, shadow=False)
    f.label(256, 246, "처음 쓸 때 올라와요")
    f.label(256, 259, "(수업: 오디셔널 프로그램)")
    f.label(20, 316, "변수와 객체는 자기 내부 세션 안에만 있어요. 프로그램이 끝나면 함께 사라져요.")
    f._y(320)
    y0 = 352
    _bold(f, 20, y0, "실행 순서")
    steps = [
        ("실행 시작", None, "트랜잭션 · 실행(F8) · SUBMIT", "세션과 메모리 영역"),
        ("새 내부 세션 · 프로그램 로드", ["LOAD-OF-PROGRAM."], None, "함수 그룹 로드 흐름"),
        ("리포트 이벤트 또는 화면", ["INITIALIZATION.", "START-OF-SELECTION."], "화면 프로그램이면 PBO → 화면 → PAI", "이벤트 순서 · 화면 프로그램 흐름"),
        ("데이터 읽기", ["SELECT ... INTO TABLE @gt_x.", "LOOP AT gt_x INTO gs_x."], None, "인터널 테이블 · JOIN · F4"),
        ("모듈 호출 (같은 내부 세션)", ["PERFORM calc.", "CALL FUNCTION 'Z_GET_CUST'.", "go_obj->run( )."], None, "모듈화 · 함수 그룹 로드"),
        ("저장", ["CALL FUNCTION 'ENQUEUE_EZ_FL'.", "UPDATE zflight_copy SET ...", "COMMIT WORK."], None, "데이터 저장 흐름"),
        ("다른 프로그램 호출: 새 내부 세션", ["SUBMIT zr_b AND RETURN.", "CALL TRANSACTION 'ZT02'."], None, "다른 프로그램 부르기"),
        ("종료 · 내부 세션 정리", ["LEAVE PROGRAM."], None, "다른 프로그램 부르기"),
    ]
    LX, BW = 326, 250
    y, prev, cards = y0 + 12, None, []
    for i, (title, code, note, flow) in enumerate(steps):
        c = f.card(y, i + 1, title, code, note, x=56, w=BW)
        if prev:
            f.conn(prev["cx"], prev["sbot"], c["top"])
        _small(f, LX, c["ty"] - 10, "자세히")
        _small(f, LX, c["ty"] + 5, flow)
        cards.append(c)
        prev = c
        y = c["sbot"] + 16
    # STEP 7에서 새 내부 세션 → STEP 2로 돌아가는 선
    s7, s2 = cards[6], cards[1]
    f.arrow([(s7["x"], s7["ty"]), (36, s7["ty"]), (36, s2["ty"]), (s2["x"], s2["ty"])])
    f.p.append('<text x="20" y="%d" %s>STEP 7에서 새 내부 세션이 열리면 STEP 2부터 다시 시작해요</text>' % (cards[-1]["sbot"] + 22, SMALL))
    f._y(cards[-1]["sbot"] + 28)
    f.rx = max(f.rx, 508); f.lo = min(f.lo, 14)
    return f.svg("위: 사용자 세션 안에 ABAP 세션, 그 안에 쌓일 수 있는 내부 세션, 내부 세션 안에 주 프로그램 그룹과 추가 프로그램 그룹이 있어요. "
                 "아래: 실행 시작, 내부 세션 생성과 로드, 리포트 이벤트 또는 화면, 데이터 읽기, 모듈 호출, 저장, 다른 프로그램 호출, 종료 순서예요. "
                 "다른 프로그램을 부르면 새 내부 세션에서 로드 단계부터 다시 시작해요")


def _save_flow():
    f = Fig("Lock, write, COMMIT WORK", 520)
    BW, LX = 250, 318
    a = f.box(56, ["CALL FUNCTION 'ENQUEUE_EZ_FL'", "  EXCEPTIONS foreign_lock = 1."], x=47, w=BW)
    b = f.box(a["sbot"] + 20, ["UPDATE zflight_copy SET ...", "IF sy-subrc = 0.", "  COMMIT WORK.", "ELSE.",
                               "  ROLLBACK WORK.", "ENDIF."], x=47, w=BW)
    f.conn(a["cx"], a["sbot"], b["top"])
    c = f.box(b["sbot"] + 20, ["CALL FUNCTION 'DEQUEUE_EZ_FL'."], x=47, w=BW)
    f.conn(a["cx"], b["sbot"], c["top"])
    f.label(LX, a["L"][0]["y"], "① 잠금 (SAP 잠금)")
    _small(f, LX + 14, a["L"][1]["y"], "다른 사람이 잠갔으면 1")
    f.label(LX, b["L"][0]["y"], "② 쓰기: 아직 확정 전")
    _small(f, LX + 14, b["L"][1]["y"], "sy-subrc로 결과 확인")
    f.label(LX, b["L"][2]["y"], "③ 확정 (DB 커밋)")
    f.label(LX, b["L"][4]["y"], "③ 취소 (DB 롤백)")
    f.label(LX, c["L"][0]["y"], "④ 잠금 해제")
    # 이름 예시 안내
    _small(f, 47, c["sbot"] + 16, "EZ_FL, zflight_copy는 예시 이름이에요")
    # ---- 아래: 화면이 바뀔 때 ----
    y = c["sbot"] + 46
    _bold(f, 20, y, "화면이 바뀌면 DB LUW가 끝나요")
    d = f.box(y + 12, ["MODULE user_command_0100 INPUT.", "  UPDATE zflight_copy SET ..."], x=47, w=BW)
    ly = d["sbot"] + 18
    f.p.append(f'<line x1="20" y1="{ly + .5}" x2="508" y2="{ly + .5}" {DASH}/>')
    f.label(LX, d["L"][1]["y"], "화면 0100의 PAI에서 쓰기")
    _small(f, LX, ly - 6, "화면 단계 끝: 암묵적 DB 커밋")
    g = f.box(ly + 18, ["MODULE user_command_0200 INPUT.", "  ROLLBACK WORK."], x=47, w=BW)
    f.conn(d["cx"], d["sbot"], g["top"])
    f.label(LX, g["L"][0]["y"], "다음 화면 0200의 PAI")
    f.label(LX, g["L"][1]["y"], "앞 화면의 UPDATE는")
    f.label(LX, g["L"][1]["y"] + 16, "되돌리지 못해요")
    f._y(g["L"][1]["y"] + 24)
    f.rx = max(f.rx, 508); f.lo = min(f.lo, 14)
    return f.svg("ENQUEUE 함수로 잠금을 걸고, UPDATE 뒤 sy-subrc가 0이면 COMMIT WORK로 확정하고 아니면 ROLLBACK WORK로 취소한 뒤, DEQUEUE 함수로 잠금을 풀어요. "
                 "아래: 화면 0100의 PAI에서 UPDATE를 하고 다음 화면으로 넘어가면 화면 단계 끝에서 암묵적 DB 커밋이 일어나서, 화면 0200에서 ROLLBACK WORK를 해도 앞의 UPDATE는 되돌아가지 않아요")


def _stack(f, x, bot, cells, w=96, h=20):
    """내부 세션 스택: cells는 아래에서 위 순서 [(이름, 새로 생김?)]."""
    for i, (name, new) in enumerate(cells):
        y = bot - (i + 1) * h
        f.p.append(f'<rect x="{x + .5}" y="{y + .5}" width="{w}" height="{h}" fill="{FILL if new else "#FFFFFF"}" stroke="#000"/>')
        assert len(name) * 6.6 + 8 <= w, ("cell overflow", name)
        f.text(x + 6, y + 14, name, CELL)
    f._y(bot + 1)
    f.rx = max(f.rx, x + w + 1)


def _callprog_stack():
    f = Fig("Internal sessions in a call sequence", 520)
    rows = [
        ("CALL FUNCTION 'Z_GET_CUST'.", [("zr_a", False)], [("zr_a+SAPLZ", False)],
         ["같은 내부 세션 안에서 실행", "외부 PERFORM도 같아요"]),
        ("SUBMIT zr_b AND RETURN.", [("zr_a", False)], [("zr_a", False), ("zr_b", True)],
         ["위에 새 내부 세션을 쌓아요", "끝나면 zr_a로 돌아와요"]),
        ("CALL TRANSACTION 'ZT02'", [("zr_a", False)], [("zr_a", False), ("SAPMZT02", True)],
         ["위에 새 내부 세션을 쌓아요", "끝나면 zr_a로 돌아와요"]),
        ("SUBMIT zr_b.", [("zr_x", False), ("zr_a", False)], [("zr_x", False), ("zr_b", True)],
         ["AND RETURN 없음: 세션 교체", "zr_a로 돌아오지 않아요"]),
        ("LEAVE TO TRANSACTION 'ZT02'", [("zr_x", False), ("zr_a", False)], [("SAPMZT02", True)],
         ["쌓인 내부 세션을 모두 지워요", "ABAP Memory도 지워져요"]),
    ]
    y = 56
    BX, AX, LX = 60, 196, 318
    for code, before, after, labs in rows:
        bx = f.box(y, [code], x=47, w=250)
        bot = bx["sbot"] + 12 + max(len(before), len(after)) * 20
        _stack(f, BX, bot, before)
        _stack(f, AX, bot, after)
        my = bot - 10
        f.arrow([(BX + 100, my), (AX - 4, my)])
        f.label(LX, bot - 30, labs[0])
        _small(f, LX, bot - 12, labs[1])
        y = bot + 22
    # 범례
    f.p.append(f'<rect x="{BX + .5}" y="{y + .5}" width="14" height="12" fill="{FILL}" stroke="#000"/>')
    f.label(BX + 22, y + 6, "새로 생긴 내부 세션")
    f.p.append(f'<rect x="{BX + 170.5}" y="{y + .5}" width="14" height="12" fill="#FFFFFF" stroke="#000"/>')
    f.label(BX + 192, y + 6, "원래 있던 내부 세션")
    f._y(y + 14)
    _small(f, BX, y + 30, "스택은 아래에서 위로 쌓여요. 프로그램 이름은 예시예요")
    f._y(y + 36)
    f.rx = max(f.rx, 508); f.lo = min(f.lo, 30)
    return f.svg("CALL FUNCTION과 외부 PERFORM은 같은 내부 세션에서 실행돼요. SUBMIT AND RETURN과 CALL TRANSACTION은 지금 내부 세션 위에 새 내부 세션을 쌓고 끝나면 돌아와요. "
                 "AND RETURN 없는 SUBMIT은 지금 내부 세션을 새 내부 세션으로 바꿔요. LEAVE TO TRANSACTION은 쌓인 내부 세션을 모두 지우고 새로 시작해요")


def build():
    return {
        "flow_map": (_flow_map(), "위는 메모리 층이에요. 로그온하면 사용자 세션, 창마다 ABAP 세션, 프로그램을 부를 때마다 내부 세션이 생겨요. 아래는 프로그램 하나가 실행되는 순서예요. 각 단계 옆에 자세히 볼 흐름 이름을 적었어요."),
        "save_flow": (_save_flow(), "잠금 → 쓰기 → COMMIT WORK 또는 ROLLBACK WORK → 잠금 해제 순서예요. 화면 단계가 끝날 때마다 암묵적 DB 커밋이 일어나서, 여러 화면에 걸친 변경은 직접 UPDATE로는 한 번에 취소할 수 없어요."),
        "callprog_stack": (_callprog_stack(), "다른 프로그램을 부르는 문장마다 내부 세션 스택이 달라져요. 한 호출 순서(ABAP 세션 하나) 안의 내부 세션은 최대 9개예요."),
    }
