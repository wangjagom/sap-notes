# 키워드 사전 원본 전체 묶음 8(RAP 비즈니스 오브젝트)용 그림
from sap_figures import Fig, GAP, FILL, RH, LABEL, src, tip


def build():
    F = {}

    # ---- RAP 계층: DB 테이블 → CDS → BDEF/ABP → Projection → Service ----
    f = Fig("RAP layers", 470)
    s = f.box(56, ["* Service Binding",
                   "ZUI_TRAVEL_O4 (OData V4)",
                   "* Service Definition",
                   "define service ZUI_TRAVEL"])
    p = f.box(s["sbot"] + GAP, ["* Projection",
                               "ZC_Travel (CDS projection)",
                               "projection; use create; ..."])
    b = f.box(p["sbot"] + GAP, ["* Behavior",
                               "BDEF ZI_Travel (managed)",
                               "Behavior Pool ZBP_I_TRAVEL"])
    c = f.box(b["sbot"] + GAP, ["* Data model",
                               "define root view entity",
                               "  ZI_Travel, ZI_Booking"])
    d = f.box(c["sbot"] + GAP, ["* DB tables",
                               "ztravel, zbooking"])
    for u, l in ((s, p), (p, b), (b, c), (c, d)):
        f.conn(u["cx"], u["sbot"], l["top"])
    f.label(296, s["L"][1]["y"], "외부(Fiori)에 공개")
    f.label(296, s["L"][3]["y"], "노출할 엔티티")
    f.label(296, p["L"][1]["y"], "서비스별 부분 집합")
    f.label(296, b["L"][1]["y"], "트랜잭션 동작 정의")
    f.label(296, b["L"][2]["y"], "핸들러·세이버 구현")
    f.label(296, c["L"][1]["y"], "composition tree")
    f.label(296, d["L"][1]["y"], "persistent table")
    F["b8_layers"] = (f.svg("RAP는 아래부터 DB 테이블, CDS 데이터 모델, BDEF와 Behavior Pool, projection, Service Definition과 Service Binding 순서로 쌓여요. Service Binding이 OData로 외부에 공개해요"),
                      "RAP BO는 CDS 데이터 모델 위에 BDEF(동작 정의)와 Behavior Pool(구현)을 얹고, projection과 Business Service로 외부에 내보내요. 이름은 설명용 예시예요.")

    # ---- RAP 트랜잭션: 상호작용 단계 → 저장 순서 ----
    f = Fig("RAP transaction", 470)
    i = f.box(56, ["* interaction phase",
                   "READ ENTITIES ...",
                   "MODIFY ENTITIES ...",
                   "COMMIT ENTITIES."])
    e = f.box(i["sbot"] + GAP + 14, ["* early save",
                                    "finalize",
                                    "check_before_save"])
    l = f.box(e["sbot"] + GAP + 6, ["* late save",
                                   "adjust_numbers",
                                   "save / save_modified",
                                   "cleanup"])
    x, y = src(i, 3); tx, ty = tip(e, 1)
    f.arrow([(x, y), (30, y), (30, ty), (tx, ty)])
    f.conn(e["cx"], e["sbot"], l["top"])
    # 실패하면 cleanup_finalize 뒤 상호작용 단계로
    x, y = src(e, 2); tx, ty = tip(i, 2)
    f.arrow([(x, y), (14, y), (14, ty), (tx, ty)])
    f.label(296, i["L"][1]["y"], "핸들러 메서드 호출")
    f.label(296, i["L"][2]["y"], "transactional buffer만 변경")
    f.label(296, i["L"][3]["y"], "저장 순서 시작")
    f.label(296, e["L"][1]["y"], "determination on save")
    f.label(296, e["L"][2]["y"], "validation, 실패: 4")
    f.label(296, e["sbot"] + GAP // 2 + 2, "되돌릴 수 없는 지점")
    f.label(296, l["L"][1]["y"], "late numbering 최종 키")
    f.label(296, l["L"][2]["y"], "DB 저장, 실패: 8")
    f.label(296, l["L"][3]["y"], "버퍼 비우기")
    F["b8_save_seq"] = (f.svg("상호작용 단계에서 READ와 MODIFY ENTITIES가 핸들러를 거쳐 transactional buffer를 바꾸고, COMMIT ENTITIES가 저장 순서를 시작해요. early save의 finalize와 check_before_save가 실패하면 cleanup_finalize 뒤 상호작용 단계로 돌아가고, 통과하면 late save에서 adjust_numbers, save, cleanup이 실행돼요"),
                        "RAP 트랜잭션: 상호작용 단계에서 버퍼를 바꾸고, COMMIT ENTITIES로 early save(검사) → late save(저장)가 실행돼요. 왼쪽 위로 가는 선은 early save 실패(cleanup_finalize 뒤 버퍼 유지)예요.")

    # ---- %cid / %cid_ref / MAPPED ----
    f = Fig("%cid / MAPPED", 470)
    m = f.box(56, ["MODIFY ENTITIES OF zi_travel",
                   " ENTITY Travel CREATE ...",
                   "  ( %cid = 'T1' ... )",
                   "  ( %cid = 'T2' ... )",
                   " ENTITY Travel",
                   "  EXECUTE accept FROM",
                   "  ( %cid_ref = 'T1' )",
                   " MAPPED DATA(ls_mapped)."], w=262)
    g = f.grid(47, m["sbot"] + 34, "ls_mapped-travel", [("%CID", 64), ("TRAVELID", 96)],
               [["T1", "00000101"], ["T2", "00000102"]], hl=(0,))
    x, y = src(m, 6); tx, ty = tip(m, 2)
    f.arrow([(x, y), (30, y), (30, ty), (tx, ty)])
    x, y = src(m, 7)
    f.arrow([(x, y), (16, y), (16, g["ry"][0]), (47, g["ry"][0])])
    f.label(330, m["L"][2]["y"], "새 인스턴스, 키 없음")
    f.label(330, m["L"][6]["y"], "같은 요청에서 참조")
    f.label(296, g["ry"][0], "%cid → 새 키")
    f.label(296, g["ry"][1], "다음 요청부터 키 사용")
    F["b8_cid"] = (f.svg("MODIFY ENTITIES에서 키가 아직 없는 새 인스턴스에 %cid T1, T2를 주고, 같은 요청의 액션은 %cid_ref T1로 첫 인스턴스를 가리켜요. MAPPED 응답에는 %cid마다 새로 매겨진 TravelId가 돌아와요"),
                   "%cid는 한 EML 요청 안에서만 쓰는 임시 ID예요. %cid_ref로 참조하고, MAPPED에서 실제 키를 받아요. 키 값은 설명용 예시예요.")
    return F
