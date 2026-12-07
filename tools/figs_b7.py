# 키워드 사전 원본 전체 묶음 7(ABAP CDS)용 그림
from sap_figures import Fig, GAP, FILL, RH, LABEL, src, tip


def build():
    F = {}

    # ---- CDS 계층: 테이블 → 인터페이스 뷰 → 프로젝션 뷰 → 서비스 ----
    f = Fig("CDS 데이터 모델 계층", 470)
    t = f.box(56, ["sflight, sbook (DB 테이블)"], w=260)
    i = f.box(t["sbot"] + GAP, ["define root view entity ZI_Flight",
                                "  as select from sflight",
                                "  composition ... ZI_Booking"], w=260)
    f.conn(t["cx"], t["sbot"], i["top"])
    p = f.box(i["sbot"] + GAP, ["define root view entity ZC_Flight",
                                "  provider contract",
                                "    transactional_query",
                                "  as projection on ZI_Flight"], w=260)
    f.conn(i["cx"], i["sbot"], p["top"])
    s = f.box(p["sbot"] + GAP, ["define service ZUI_FLIGHT {",
                                "  expose ZC_Flight;",
                                "  expose ZC_Booking; }"], w=260)
    f.conn(p["cx"], p["sbot"], s["top"])
    b = f.box(s["sbot"] + GAP, ["Service Binding (OData V4)"], w=260)
    f.conn(s["cx"], s["sbot"], b["top"])
    f.label(320, t["L"][0]["y"], "데이터 저장")
    f.label(320, i["L"][0]["y"], "인터페이스 층 (재사용 모델)")
    f.label(320, i["L"][2]["y"], "Association, Composition")
    f.label(320, p["L"][0]["y"], "프로젝션 층 (용도별)")
    f.label(320, p["L"][3]["y"], "요소 고르기, 리다이렉트")
    f.label(320, s["L"][0]["y"], "공개할 엔티티 묶음 (SDL)")
    f.label(320, b["L"][0]["y"], "프로토콜 연결")
    F["b7_layers"] = (f.svg("DB 테이블 위에 인터페이스 View Entity ZI_Flight, 그 위에 Transactional Query Projection View ZC_Flight, 그 위에 Service Definition, 맨 위에 Service Binding이 차례로 쌓여요"),
                      "CDS 계층: 테이블 → 인터페이스 뷰(View Entity) → 프로젝션 뷰 → Service Definition → Service Binding 순서로 쌓아요.")

    # ---- Association과 경로 식 → 조인 ----
    f = Fig("Association과 경로 식", 470)
    v = f.box(56, ["define view entity ZI_Connection",
                   "  as select from spfli",
                   "  association [1..1] to scarr",
                   "    as _Carrier on ...",
                   "{ key carrid, key connid,",
                   "  _Carrier.carrname as Name,",
                   "  _Carrier }"], w=260)
    d = f.box(v["sbot"] + GAP + 14, ["SELECT spfli.carrid, spfli.connid,",
                                     "       scarr.carrname AS Name",
                                     "  FROM spfli",
                                     "  LEFT OUTER JOIN scarr",
                                     "    ON scarr.carrid = spfli.carrid"], w=260)
    x, y = src(v, 5); tx, ty = tip(d, 3)
    f.arrow([(x, y), (24, y), (24, ty), (tx, ty)])
    f.label(320, v["L"][2]["y"], "관계만 정의 (조인 아님)")
    f.label(320, v["L"][5]["y"], "경로 식 → 조인이 생겨요")
    f.label(320, v["L"][6]["y"], "공개만 → 조인 없음")
    f.label(320, d["L"][0]["y"], "DB에 가는 SQL")
    f.label(320, d["L"][3]["y"], "소스가 왼쪽, 대상이 오른쪽")
    F["b7_assoc"] = (f.svg("View Entity ZI_Connection이 scarr로 가는 Association _Carrier를 정의하고, 선택 목록의 경로 식 _Carrier.carrname이 DB SQL에서 spfli LEFT OUTER JOIN scarr로 바뀌어요. _Carrier를 공개만 하면 조인이 생기지 않아요"),
                     "Association은 정의만으로는 조인이 아니에요. 경로 식으로 대상 필드를 쓰면 그때 LEFT OUTER JOIN이 생겨요.")

    # ---- 접근 제어(DCL) 흐름 ----
    f = Fig("CDS 접근 제어 (DCL)", 470)
    a = f.box(56, ["SELECT * FROM zi_flight",
                   "  INTO TABLE @lt_flight."])
    r = f.box(a["sbot"] + GAP + 14, ["define role ZI_Flight {",
                                      "  grant select on ZI_Flight",
                                      "    where ( carrid ) =",
                                      "    aspect pfcg_auth(",
                                      "      S_CARRID, CARRID,",
                                      "      ACTVT = '03' ); }"])
    q = f.box(r["sbot"] + GAP + 14, ["SELECT ... FROM ZI_FLIGHT",
                                      "  WHERE carrid IN ('LH','AA')"])
    x, y = src(a, 0); tx, ty = tip(r, 1)
    f.arrow([(x, y), (16, y), (16, ty), (tx, ty)])
    x, y = src(r, 2); tx, ty = tip(q, 1)
    f.arrow([(x, y), (30, y), (30, ty), (tx, ty)])
    f.label(296, a["L"][0]["y"], "ABAP SQL로 읽으면")
    f.label(296, a["L"][1]["y"], "Role이 자동 적용")
    f.label(296, r["L"][0]["y"], "@MappingRole: true")
    f.label(296, r["L"][3]["y"], "사용자 PFCG 권한 값")
    f.label(296, r["L"][4]["y"], "(예: CARRID LH, AA)")
    f.label(296, q["L"][0]["y"], "DB에 가는 문장")
    f.label(296, q["L"][1]["y"], "조건이 더해져요")
    F["b7_dcl"] = (f.svg("ABAP SQL로 zi_flight를 읽으면 CDS Role ZI_Flight의 접근 규칙이 자동으로 적용되고, 사용자의 S_CARRID 권한 값(LH, AA)으로 WHERE carrid IN 조건이 만들어져 DB 문장에 더해져요"),
                   "CDS 접근 제어: ABAP SQL 읽기마다 Role의 조건이 사용자 권한 값으로 바뀌어 추가 WHERE 조건이 돼요.")
    return F
