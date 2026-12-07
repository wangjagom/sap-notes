# 키워드 사전 원본 전체 묶음 6(데이터·통신 인터페이스)용 그림
from sap_figures import Fig, GAP, FILL, RH, LABEL, src, tip


def build():
    F = {}

    # ---- RFC 호출 종류 ----
    f = Fig("RFC 호출 종류", 470)
    a = f.box(56, ["CALL FUNCTION 'Z_F'",
                   "  DESTINATION lv_dest."])
    b = f.box(a["sbot"] + GAP, ["CALL FUNCTION 'Z_F'",
                               "  DESTINATION lv_dest",
                               "  STARTING NEW TASK 't1'",
                               "  CALLING cb ON END OF TASK."])
    c = f.box(b["sbot"] + GAP, ["CALL FUNCTION 'Z_F'",
                               "  IN BACKGROUND UNIT lo_u.",
                               "COMMIT WORK."])
    r = f.box(c["sbot"] + GAP + 24, ["* 원격 시스템",
                                    "  (RFC Work Process)",
                                    "Z_F( ... )"])
    # 오른쪽 설명
    f.label(296, a["L"][0]["y"], "sRFC: 끝날 때까지 기다려요")
    f.label(296, a["L"][1]["y"], "예외·결과를 바로 받아요")
    f.label(296, b["L"][0]["y"], "aRFC: 시작만 하고 바로")
    f.label(296, b["L"][1]["y"], "다음 문장으로 가요")
    f.label(296, b["L"][3]["y"], "결과는 콜백이 받아요")
    f.label(296, c["L"][0]["y"], "bgRFC: 등록만 해요")
    f.label(296, c["L"][2]["y"], "COMMIT WORK 뒤 한 번 실행")
    f.arrow([(a["cx"], a["sbot"]), (a["cx"], b["top"])])
    f.arrow([(b["cx"], b["sbot"]), (b["cx"], c["top"])])
    f.arrow([(c["cx"], c["sbot"]), (c["cx"], r["top"])])
    f.label(296, r["L"][0]["y"], "세 방식 모두 여기서 실행")
    F["b6_rfc_kinds"] = (f.svg("같은 원격 함수 모듈을 sRFC는 호출한 뒤 끝날 때까지 기다리고, aRFC는 STARTING NEW TASK로 시작만 하고 결과를 콜백 메서드로 받고, bgRFC는 IN BACKGROUND UNIT으로 등록한 뒤 COMMIT WORK 때 한 번 실행해요"),
                    "RFC 호출 방식: sRFC는 기다리고, aRFC는 콜백으로 결과를 받고, bgRFC는 COMMIT WORK 때 등록한 작업 단위를 한 번 실행해요.")

    # ---- CALL TRANSFORMATION 흐름 ----
    f = Fig("CALL TRANSFORMATION", 470)
    d = f.box(56, ["* ABAP 데이터",
                   "ls_flight, lt_scarr ..."])
    t = f.box(d["sbot"] + GAP + 28, ["CALL TRANSFORMATION trafo",
                                    "  SOURCE root = ls_flight",
                                    "  RESULT XML lv_xml."])
    x = f.box(t["sbot"] + GAP + 28, ["* XML / JSON",
                                    "<root>...</root>"])
    f.arrow([(d["cx"] + 30, d["sbot"]), (d["cx"] + 30, t["top"])])
    f.arrow([(t["cx"] + 30, t["sbot"]), (t["cx"] + 30, x["top"])])
    f.arrow([(t["x"] + 30, x["top"]), (t["x"] + 30, t["sbot"])])
    f.arrow([(t["x"] + 30, t["top"]), (t["x"] + 30, d["sbot"])])
    f.label(296, d["sbot"] + 14, "직렬화: ABAP 데이터")
    f.label(296, d["sbot"] + 28, "→ XML (RESULT)")
    f.label(296, t["sbot"] + 14, "역직렬화: XML (SOURCE)")
    f.label(296, t["sbot"] + 28, "→ ABAP 데이터 (RESULT)")
    f.label(296, t["L"][0]["y"], "ST, XSLT, ID")
    F["b6_call_trafo"] = (f.svg("CALL TRANSFORMATION은 SOURCE로 준 ABAP 데이터를 변환 프로그램(ST, XSLT 또는 항등 변환 ID)으로 XML이나 JSON으로 직렬화해 RESULT에 넣고, 반대로 SOURCE의 XML을 RESULT의 ABAP 데이터로 역직렬화해요"),
                         "CALL TRANSFORMATION: SOURCE에서 RESULT로 가는 한 방향 변환이에요. ABAP 데이터 → XML이 직렬화, XML → ABAP 데이터가 역직렬화예요.")

    # ---- AMC 발행·구독 ----
    f = Fig("AMC (ABAP Messaging Channels)", 470)
    p = f.box(56, ["* 보내는 쪽 (producer)",
                   "lo_prod->send( ... )."])
    ch = f.box(p["sbot"] + GAP + 6, ["* 채널 (SAMC)",
                                    "  /zdemo  채널 ID"])
    rc = f.box(ch["sbot"] + GAP + 6, ["* 받는 쪽 (consumer)",
                                     "RECEIVE 메서드 실행"])
    f.arrow([(p["cx"], p["sbot"]), (p["cx"], ch["top"])])
    f.arrow([(ch["cx"], ch["sbot"]), (ch["cx"], rc["top"])])
    f.label(296, p["L"][1]["y"], "메시지 보내기")
    f.label(296, ch["L"][0]["y"] + 8, "구독자에게 전달")
    f.label(47, rc["sbot"] + 14, "받는 쪽은 WAIT FOR MESSAGING CHANNELS로 기다려요")
    F["b6_amc"] = (f.svg("보내는 프로그램이 AMC 채널에 메시지를 보내면 채널이 구독한 받는 프로그램의 RECEIVE 메서드를 실행하고, 받는 쪽은 WAIT FOR MESSAGING CHANNELS로 기다려요"),
                   "AMC는 발행·구독 방식이에요. 채널이 메시지를 받는 쪽의 RECEIVE 메서드로 전달해요.")
    return F
