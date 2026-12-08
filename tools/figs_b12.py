# 키워드 사전 "함수 그룹이 메모리에 올라가는 흐름"용 그림
from sap_figures import Fig, LABEL

BOLD = 'font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#000"'


def _fugr_load():
    f = Fig("내부 세션 (internal session)", 520)
    ax, aw, bx, bw = 32, 238, 300, 196
    a = f.box(84, ["REPORT zr_fugr_demo.", "① LOAD-OF-PROGRAM.", "② INITIALIZATION.", "③ START-OF-SELECTION.",
                   "④ CALL FUNCTION 'Z_GET_CUST'.", "⑦ CALL FUNCTION 'Z_GET_CUST'."], x=ax, w=aw)
    top_b = a["L"][4]["y"] + 4 - 17 - 2 * 16          # ⑤ 줄을 ④ 줄 높이에 맞춰요
    b = f.box(top_b, ["FUNCTION-POOL z_cust.", "DATA gt_cust_buffer ...", "⑤ LOAD-OF-PROGRAM.", "⑥ FUNCTION z_get_cust."], x=bx, w=bw)
    f.p.append(f'<text x="{ax}" y="74" {BOLD}>메인 프로그램 그룹</text>')
    f.p.append(f'<text x="{bx}" y="{top_b - 10}" {BOLD}>추가 프로그램 그룹 (SAPLZ_CUST)</text>')
    for i, j in ((4, 2), (5, 3)):
        y = a["L"][i]["y"]
        assert abs(y - b["L"][j]["y"]) < 1
        f.arrow([(ax + aw + 2, y), (bx - 2, y)])
    bot = max(a["sbot"], b["sbot"]) + 12
    f.p.insert(0, f'<rect x="20" y="52" width="488" height="{bot - 52}" fill="none" stroke="#808080" stroke-width="1" stroke-dasharray="5 3"/>')
    f._y(bot)
    y = bot + 22
    for s in ["① 리포트를 로드하면 리포트의 LOAD-OF-PROGRAM이 먼저 실행돼요",
              "② INITIALIZATION → ③ START-OF-SELECTION",
              "④ 첫 CALL FUNCTION: 함수 그룹을 추가 프로그램 그룹으로 로드",
              "⑤ 함수 그룹의 LOAD-OF-PROGRAM → ⑥ 함수 모듈 실행",
              "⑦ 두 번째 호출: 로드와 LOAD-OF-PROGRAM 없이 ⑥만 실행",
              "내부 세션이 끝나면 두 그룹과 전역 데이터가 함께 사라져요"]:
        f.label(ax, y, s); y += 18
    f._y(y - 10)
    f.rx = max(f.rx, 508); f.lo = min(f.lo, 14)
    return f.svg("내부 세션 안에서 리포트(메인 프로그램 그룹)가 첫 CALL FUNCTION을 실행할 때 함수 그룹이 추가 프로그램 그룹으로 로드되고 LOAD-OF-PROGRAM이 한 번 실행되는 그림")


def build():
    return {"fugr_load": (_fugr_load(), "함수 그룹은 그 그룹의 함수를 처음 부를 때 같은 내부 세션에 추가 프로그램 그룹으로 올라가요. 함수 그룹의 LOAD-OF-PROGRAM은 그때 한 번, 호출된 함수보다 먼저 실행돼요. 같은 내부 세션에서 다시 부르면 함수만 실행돼요.")}
