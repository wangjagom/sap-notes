# 키워드 사전 원본 전체 묶음 10(프로그램 구조·가이드라인 등)용 그림
from sap_figures import Fig, GAP, FILL, RH, LABEL, src, tip


def build():
    F = {}
    return F  # b10_session은 원문 그림을 참고해 figs_b11.py에서 다시 그렸어요
    f = Fig("Sessions and memory areas", 470)
    u = f.box(56, ["사용자 세션 (로그온)"], w=233)
    a = f.box(u["sbot"] + GAP, ["ABAP 세션 (화면 창 1개)", "  ABAP 메모리 (호출 순서)"], w=233)
    i = f.box(a["sbot"] + GAP, ["내부 세션 (프로그램 호출 1번)", "  세션 메모리: 힙 + 스택", "  PXA 참조 (변경 불가 데이터)"], w=233)
    f.conn(u["cx"], u["sbot"], a["top"])
    f.conn(a["cx"], a["sbot"], i["top"])
    f.label(296, u["L"][0]["y"], "사용자마다 하나")
    f.label(296, a["L"][0]["y"], "사용자 세션 안에 여러 개")
    f.label(296, a["L"][1]["y"], "내부 세션끼리 데이터 전달")
    f.label(296, i["L"][0]["y"], "ABAP 세션당 최대 9개")
    f.label(296, i["L"][1]["y"], "객체 인스턴스가 살아요")
    F["b10_session"] = (f.svg("사용자 세션 안에 ABAP 세션이 있고, ABAP 세션 안에 호출 순서의 내부 세션이 최대 9개 있으며, 내부 세션은 힙과 스택으로 된 세션 메모리를 가져요"),
                        "사용자 세션 → ABAP 세션 → 내부 세션 순으로 포함돼요. ABAP 메모리는 ABAP 세션의 호출 순서 안에서 공유해요.")
    return F
