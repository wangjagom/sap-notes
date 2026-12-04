# 키워드 사전 원본 전체 묶음 4(DB 접근·ABAP SQL·파일)용 그림
from sap_figures import Fig, GAP, FILL, RH, LABEL, src, tip


def build():
    F = {}

    # ---- SAP LUW: 등록 → COMMIT WORK → 업데이트 ----
    f = Fig("SAP LUW / COMMIT WORK", 470)
    s1 = f.box(56, ["* 화면 100 (PAI)",
                    "CALL FUNCTION 'Z_UPD_A'",
                    "  IN UPDATE TASK ..."])
    s2 = f.box(s1["sbot"] + GAP, ["* 화면 200 (PAI)",
                                 "CALL FUNCTION 'Z_UPD_B'",
                                 "  IN UPDATE TASK ...",
                                 "COMMIT WORK."])
    f.conn(s1["cx"], s1["sbot"], s2["top"])
    u = f.box(s2["sbot"] + GAP + 14, ["* 업데이트 work process",
                                     "Z_UPD_A( ... )",
                                     "Z_UPD_B( ... )",
                                     "DB 커밋"])
    # 등록 → 실행 (왼쪽 두 길)
    x, y = src(s1, 1); tx, ty = tip(u, 1)
    f.arrow([(x, y), (16, y), (16, ty), (tx, ty)])
    x, y = src(s2, 1); tx, ty = tip(u, 2)
    f.arrow([(x, y), (30, y), (30, ty), (tx, ty)])
    f.label(296, s1["L"][0]["y"], "DB LUW 1 (화면 끝에 커밋)")
    f.label(296, s1["L"][1]["y"], "등록만 해요 (VB 테이블)")
    f.label(296, s2["L"][0]["y"], "DB LUW 2")
    f.label(296, s2["L"][3]["y"], "SAP LUW 끝: 업데이트 시작")
    f.label(296, u["L"][0]["y"], "한 DB LUW에서 실행")
    f.label(296, u["L"][3]["y"], "모두 되거나 모두 취소")
    F["b4_sap_luw"] = (f.svg("화면 100과 200에서 CALL FUNCTION IN UPDATE TASK로 업데이트 함수 모듈을 등록만 하고, COMMIT WORK를 실행하면 업데이트 work process가 등록된 모듈을 한 DB LUW에서 차례로 실행한 뒤 커밋해요"),
                       "SAP LUW: 화면마다 DB LUW는 끝나지만 변경은 등록만 해 두고, COMMIT WORK 때 한 DB LUW에서 한꺼번에 실행해요.")

    # ---- OPEN CURSOR / FETCH / CLOSE ----
    f = Fig("OPEN CURSOR / FETCH", 470)
    b = f.box(56, ["OPEN CURSOR @DATA(lv_c) FOR",
                   "  SELECT ... FROM sflight.",
                   "DO.",
                   "  FETCH NEXT CURSOR @lv_c",
                   "    INTO TABLE @lt",
                   "    PACKAGE SIZE 2.",
                   "  IF sy-subrc <> 0.",
                   "    EXIT.",
                   "  ENDIF.",
                   "ENDDO.",
                   "CLOSE CURSOR @lv_c."], w=262)
    g = f.grid(47, b["sbot"] + 34, "결과 집합", [("CARRID", 64), ("CONNID", 64), ("FLDATE", 96)],
               [["AA", "0017", "2026-12-01"], ["AA", "0064", "2026-12-02"],
                ["LH", "0400", "2026-12-01"], ["LH", "0402", "2026-12-03"],
                ["UA", "0941", "2026-12-05"]], hl=(0, 1))
    x, y = src(b, 3)
    f.arrow([(x, y), (30, y), (30, g["ry"][0]), (47, g["ry"][0])])
    f.label(296, g["ry"][0], "첫 FETCH: 1~2번째 줄")
    f.label(296, g["ry"][2], "다음 FETCH: 3~4번째 줄")
    f.label(296, g["ry"][4], "그다음: 5번째 줄")
    f.label(330, b["L"][0]["y"], "커서는 첫 줄 앞")
    f.label(330, b["L"][6]["y"], "더 없으면 4")
    f.label(330, b["L"][10]["y"], "커서 닫기")
    F["b4_cursor"] = (f.svg("OPEN CURSOR로 결과 집합에 커서를 열면 커서는 첫 줄 앞에 있고, FETCH NEXT CURSOR가 PACKAGE SIZE 2마다 두 줄씩 꺼내며 커서를 옮겨요. 더 꺼낼 줄이 없으면 sy-subrc가 4가 되고 CLOSE CURSOR로 닫아요"),
                      "커서는 결과 집합의 읽을 위치예요. FETCH는 꺼낸 줄 수만큼 커서를 옮기고, 끝나면 sy-subrc = 4예요.")

    # ---- 테이블 버퍼 ----
    f = Fig("Table buffering", 470)
    p = f.box(56, ["SELECT SINGLE carrname",
                   "  FROM scarr",
                   "  WHERE carrid = @lv_c",
                   "  INTO @lv_name."])
    buf = f.box(p["sbot"] + GAP + 6, ["* 테이블 버퍼",
                                     "  (AS 인스턴스 공유 메모리)",
                                     "scarr: AA, LH, UA ..."])
    db = f.box(buf["sbot"] + GAP + 6, ["* 데이터베이스",
                                      "scarr, spfli, sflight ..."])
    f.conn(p["cx"], p["sbot"], buf["top"])
    f.conn(p["cx"], buf["sbot"], db["top"])
    # 버퍼에 없으면 DB에서 읽어 버퍼로
    x, y = src(db, 1); tx, ty = tip(buf, 2)
    f.arrow([(x, y), (24, y), (24, ty), (tx, ty)])
    f.alabel(24, (buf["L"][2]["y"] + db["L"][1]["y"]) // 2, "없으면 읽어 올려요", 296)
    f.label(296, p["L"][0]["y"], "키 전체를 = 로 읽기")
    f.label(296, buf["L"][0]["y"], "있으면 여기서 바로")
    f.label(296, db["L"][0]["y"], "바꾸면 버퍼 무효화")
    f.label(296, db["L"][1]["y"], "(다른 인스턴스는 늦게)")
    F["b4_buffer"] = (f.svg("버퍼링된 scarr를 키로 읽으면 AS 인스턴스의 테이블 버퍼에서 바로 읽고, 버퍼에 없으면 DB에서 읽어 버퍼에 올려요. 데이터를 바꾸면 버퍼가 무효화되고 다른 인스턴스는 동기화 간격 뒤에 무효화돼요"),
                      "테이블 버퍼는 AS 인스턴스마다 있어요. 읽기는 버퍼에서, 쓰기는 DB에 바로 하고 버퍼를 무효화해요.")

    # ---- GROUP BY / HAVING ----
    f = Fig("GROUP BY / HAVING", 470)
    COLS = [("CARRID", 64), ("CONNID", 64), ("SEATSOCC", 80)]
    g1 = f.grid(47, 74, "sflight", COLS,
                [["AA", "0017", "120"], ["AA", "0017", "80"], ["LH", "0400", "300"],
                 ["LH", "0400", "250"], ["UA", "0941", "40"]])
    b = f.box(g1["bot"] + 22, ["SELECT carrid, connid,",
                               "  SUM( seatsocc ) AS occ",
                               "  FROM sflight",
                               "  GROUP BY carrid, connid",
                               "  HAVING SUM( seatsocc ) > 100",
                               "  INTO TABLE @lt."], w=262)
    g2 = f.grid(47, b["sbot"] + 34, "lt", [("CARRID", 64), ("CONNID", 64), ("OCC", 80)],
                [["AA", "0017", "200"], ["LH", "0400", "550"]], hl=(0, 1))
    f.label(296, g1["ry"][0], "AA 0017 묶음 (2줄)")
    f.label(296, g1["ry"][2], "LH 0400 묶음 (2줄)")
    f.label(296, g1["ry"][4], "UA 0941: 합계 40")
    f.label(330, b["L"][3]["y"], "같은 값끼리 묶기")
    f.label(330, b["L"][4]["y"], "묶음 조건")
    f.label(296, g2["ry"][0], "120 + 80 = 200")
    f.label(296, g2["ry"][1], "UA는 HAVING에서 빠져요")
    F["b4_groupby"] = (f.svg("sflight의 줄을 carrid, connid가 같은 것끼리 묶어 seatsocc를 합하고, HAVING으로 합계가 100보다 큰 묶음만 남겨서 AA 0017은 200, LH 0400은 550이 되고 합계 40인 UA 0941은 빠져요"),
                       "GROUP BY는 같은 값의 줄을 한 줄로 묶어 집계하고, HAVING은 묶은 결과에 조건을 걸어요. 데이터는 설명용 예시예요.")
    return F
