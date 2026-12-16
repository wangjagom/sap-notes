// ===== 원본 전체 묶음 4: DB 접근(ABAP SQL)·파일 (7) 데이터 일관성: DB LUW, SAP LUW, 업데이트, 잠금, DB 연결 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["Database LUW (DB 커밋·롤백)","abendb_transaction.htm","sql",0,"DB가 '전부 되거나 전부 안 되게' 처리하는 작업 묶음이에요. DB 커밋으로 끝나고, 오류가 나면 DB 롤백으로 시작 전 상태로 돌아가요. AS ABAP에서는 work process가 바뀔 때마다(화면 하나 끝날 때 등) 몰래 DB 커밋이 일어나요.","INSERT zlog FROM @gs_log.\n\" 지금 DB LUW에서만 보이는 변경\n\nCOMMIT CONNECTION default.     \" 표준 연결만 DB 커밋\n\" 또는 ROLLBACK CONNECTION default.",""],
["격리 수준 (Isolation Level)","abendb_isolation.htm","sql",0,"다른 DB LUW가 아직 커밋하지 않은 변경을 읽을 수 있는지 정하는 수준이에요. Uncommitted read(커밋 전 데이터도 읽음)와 Committed read(커밋된 것만 읽음)가 있어요. SAP HANA와 Oracle은 공유 잠금 없이 마지막 커밋 상태를 읽어요.","\" 세션 A\nUPDATE sflight SET seatsocc = 10\n  WHERE carrid = 'LH' AND connid = '0400' AND fldate = @gv_date.\n\" 아직 커밋 안 함\n\n\" 세션 B (SAP HANA)\nSELECT SINGLE seatsocc FROM sflight\n  WHERE carrid = 'LH' AND connid = '0400' AND fldate = @gv_date\n  INTO @DATA(gv_occ).   \" A가 커밋하기 전의 값",""],
["SAP LUW","abensap_luw.htm","sql",0,"여러 화면(여러 work process, 여러 DB LUW)에 걸친 변경을 하나의 DB LUW로 모아서 한 번에 반영하는 ABAP의 방법이에요. 변경을 바로 하지 않고 업데이트 함수 모듈이나 서브루틴으로 등록해 두었다가 COMMIT WORK 때 한꺼번에 실행해요.","\" 화면 1, 2 ...: 변경을 등록만 해요\nCALL FUNCTION 'Z_UPDATE_BOOKING' IN UPDATE TASK\n  EXPORTING is_booking = ls_booking.\nPERFORM write_log ON COMMIT.\n\n\" 마지막에 한 번에 반영\nCOMMIT WORK AND WAIT.\nIF sy-subrc <> 0.\n  \" 업데이트 실패\nENDIF.",""],
["CALL FUNCTION ... IN UPDATE TASK","abapcall_function_update.htm","sql",0,"업데이트 함수 모듈을 바로 실행하지 않고 등록해요. 이름과 파라미터는 VB 테이블(VBHDR, VBMOD, VBDATA)에 저장되고, COMMIT WORK 때 업데이트 work process(로컬 업데이트면 지금 work process)에서 실행돼요.","CALL FUNCTION 'Z_UPDATE_FLIGHT' IN UPDATE TASK\n  EXPORTING\n    is_flight = ls_flight\n  TABLES\n    it_book   = lt_book.\n\nCOMMIT WORK.          \" 여기서 실행돼요",""],
["PERFORM ... ON COMMIT / ON ROLLBACK","abapperform_on_commit.htm","sql",0,"지금 프로그램의 서브루틴을 등록해 두었다가 COMMIT WORK(ON COMMIT) 또는 ROLLBACK WORK(ON ROLLBACK) 때 지금 work process에서 실행해요. 업데이트 함수 모듈보다 먼저 실행돼요.","PERFORM save_log ON COMMIT LEVEL 10.\nPERFORM cleanup  ON ROLLBACK.\n...\nCOMMIT WORK.\n\nFORM save_log.\n  INSERT zlog FROM TABLE @gt_log.\nENDFORM.\nFORM cleanup.\n  CLEAR gt_log.\nENDFORM.","새 코드에서는 클래스 메서드 + 업데이트 함수 모듈이나 RAP 저장 순서를 써요"],
["업데이트 중 금지 문장과 권한 검사","abendb_commit_during_update.htm","sql",0,"COMMIT WORK로 시작된 업데이트 함수 모듈 안에서는 DB 커밋·롤백을 일으키거나 업데이트 제어를 흔드는 문장을 쓸 수 없어요(바로 런타임 오류). 권한 검사도 하지 않아요(AUTHORITY-CHECK는 늘 sy-subrc = 0).","FUNCTION z_update_flight.\n  UPDATE sflight FROM @is_flight.\n  \" COMMIT WORK.      → COMMIT_IN_POSTING 런타임 오류\n  \" CALL SCREEN 100.  → POSTING_ILLEGAL_STATEMENT\n  \" SELECT ... FROM 접근 제어 CDS → WITH PRIVILEGED ACCESS 필요\nENDFUNCTION.",""],
["Controlled SAP LUW (CL_ABAP_TX)","abencontrolling_sap_luw.htm","sql",0,"SAP LUW를 modify 단계와 save 단계로 나눠, 각 단계에서 허용되지 않은 동작(예: modify 단계의 DB 변경)을 런타임이 찾아내는 구조예요. CL_ABAP_TX=>MODIFY( ), SAVE( )로 단계를 직접 켜고, API에 트랜잭션 분류(IF_ABAP_TX_*)를 붙여요.","cl_abap_tx=>modify( ).\n\" 여기서는 읽기·계산만. DB 변경, IN UPDATE TASK 금지\n\ncl_abap_tx=>save( ).\n\" 여기서 DB 변경, CALL FUNCTION ... IN UPDATE TASK",""],
["DB 잠금 (Database Lock)","abendb_lock.htm","sql",0,"DB가 데이터에 접근할 때 스스로 거는 잠금이에요. 읽기는 공유 잠금, SELECT SINGLE FOR UPDATE·INSERT·UPDATE·MODIFY·DELETE는 배타 잠금을 걸어요. 다음 DB 커밋·롤백 때 모두 풀려서 여러 화면에 걸친 잠금에는 SAP 잠금을 써요.","SELECT SINGLE seatsocc\n  FROM sflight\n  WHERE carrid = @gv_carr AND connid = @gv_conn AND fldate = @gv_date\n  INTO @DATA(gv_occ)\n  FOR UPDATE.          \" 이 줄에 배타 잠금\n\nUPDATE sflight SET seatsocc = @gv_occ + 1\n  WHERE carrid = @gv_carr AND connid = @gv_conn AND fldate = @gv_date.\nCOMMIT WORK.           \" 잠금 해제",""],
["SAP 잠금 (ENQUEUE / DEQUEUE)","abensap_lock.htm","sql",0,"SAP LUW 동안 유지되는 논리 잠금이에요. ABAP Dictionary에서 잠금 객체(Lock Object)를 만들면 ENQUEUE_이름, DEQUEUE_이름 함수 모듈이 생겨요. 잠금은 중앙 잠금 테이블(SM12)에 기록돼요.","CALL FUNCTION 'ENQUEUE_EZ_SFLIGHT'\n  EXPORTING\n    mode_sflight = 'E'\n    carrid       = ls_flight-carrid\n    connid       = ls_flight-connid\n    fldate       = ls_flight-fldate\n    _scope       = '2'\n  EXCEPTIONS\n    foreign_lock   = 1\n    system_failure = 2\n    OTHERS         = 3.\nIF sy-subrc <> 0.\n  MESSAGE ID sy-msgid TYPE 'E' NUMBER sy-msgno\n          WITH sy-msgv1 sy-msgv2 sy-msgv3 sy-msgv4.\nENDIF.",""],
["DB 연결 (Database Connections)","abendb_connections.htm","sql",0,"ABAP SQL, Native SQL, AMDP가 DB에 접근할 때 쓰는 연결이에요. 표준 연결(표준 DB), 보조 연결(DBCON에 등록한 다른 DB·스키마), 서비스 연결(표준 DB에 대한 별도 연결 R/3*)이 있고, 연결마다 DB LUW가 따로예요.","\" 로그는 서비스 연결로 따로 커밋해요 (본 작업이 롤백돼도 남아요)\nINSERT zlog FROM @gs_log CONNECTION ('R/3*LOG').\nCOMMIT CONNECTION ('R/3*LOG').\n\n\" 본 작업\nUPDATE sflight FROM @gs_flight.\nROLLBACK WORK.",""]
);

Object.assign(DETAIL, {
"Database LUW (DB 커밋·롤백)": {
  lvl: "기본", pre: [],
  p: ["LUW(Logical Unit of Work)는 데이터를 한 일관된 상태에서 다음 일관된 상태로 옮기는 단위예요. AS ABAP에는 DB가 처리하는 DB LUW와 ABAP 기법으로 만드는 [[SAP LUW]] 두 가지가 있고, 잠금도 [[DB 잠금 (Database Lock)]]과 [[SAP 잠금 (ENQUEUE / DEQUEUE)]] 두 가지예요.", "work process 하나는 DB LUW 하나만 실행해요. 프로그램이 다른 work process로 옮겨 갈 수 있는 순간마다 지금 DB LUW를 끝내야 해서 암묵적 DB 커밋이 일어나요. 암묵적 커밋은 지금 열린 모든 DB 연결에 일어나요.", "DB 커밋과 롤백은 열린 DB 커서를 모두 닫아요. SELECT 반복이나 OPEN CURSOR 뒤에 실수로 커밋을 일으키면 다음 FETCH에서 오류가 나요. 열린 라이터 스트림은 롤백 때만 닫히고 커밋 때는 런타임 오류예요.", "내부 세션을 나갈 때 표준 연결에는 암묵적 커밋도 롤백도 없어요. 필요하면 직접 써야 해요."],
  g: [
    ["암묵적 DB 커밋이 일어나는 때", [
      ["화면(dialog step) 끝", "사용자 입력을 기다리는 동안 work process를 놓아요", ""],
      ["sRFC·aRFC 호출, sRFC 끝, aRFC 콜백의 RECEIVE", "업데이트 중에는 일어나지 않아요", ""],
      ["ICF의 HTTP/HTTPS/SMTP 응답 전", "업데이트 중 제외", ""],
      ["ABAP Messaging Channel, ABAP Push Channel 메시지", "", ""],
      ["WAIT UP TO, WAIT FOR ASYNCHRONOUS TASKS, WAIT FOR MESSAGING CHANNELS", "업데이트 중 제외", ""],
      ["오류(E)·정보(I)·경고(W) 메시지 보내기", "화면 단계가 끊겨요", ""]
    ], ["상황", "설명", "비고"]],
    ["명시적 커밋·롤백", [
      ["COMMIT|ROLLBACK CONNECTION con", "지정한 연결만", "COMMIT CONNECTION default"],
      ["COMMIT WORK / ROLLBACK WORK", "SAP LUW를 끝내고 모든 연결에 커밋·롤백", ""],
      ["함수 모듈 DB_COMMIT / DB_ROLLBACK", "이벤트 DB_TRANSACTION_FINISHED를 일으켜요(애플리케이션 로그용). IV_DEFAULT = abap_true면 표준 연결", ""],
      ["ADBC CL_SQL_CONNECTION->COMMIT( ) / ROLLBACK( )", "ADBC는 이 메서드만 써요", ""],
      ["EXEC SQL의 COMMIT, ROLLBACK", "DB 인터페이스가 알아채요", ""]
    ]],
    ["암묵적 DB 롤백", [
      ["런타임 오류", "모든 열린 연결 롤백", ""],
      ["종료 메시지(A, X 등)", "모든 열린 연결 롤백", ""]
    ]]
  ],
  n: [
    "ABAP SQL로 채운 Global Temporary Table을 암묵적 커밋 전에 비우지 않으면(명시적 커밋·롤백이나 WHERE 없는 DELETE) COMMIT_GTT_ERROR가 나요.",
    "업데이트 안에서 DB 커밋·롤백이 일어나면 런타임 오류예요([[업데이트 중 금지 문장과 권한 검사]])."
  ],
  src: [
    "abendata_consistency.htm",
    "abendb_commit.htm",
    "abendb_rollback.htm"
  ]
},
"격리 수준 (Isolation Level)": {
  lvl: "심화", pre: [],
  g: [
    ["수준", [
      ["Uncommitted read", "공유 잠금 없이 읽어요. 다른 LUW의 커밋 전 데이터(dirty read)도 보여요", "HANA·Oracle 외 DB의 기본"],
      ["Committed read", "공유 잠금을 걸고 읽어서 커밋된 데이터만 봐요. 배타 잠금이 있으면 기다려요", "SET_ISOLATION_LEVEL, DB_SET_ISOLATION_LEVEL"],
      ["SAP HANA, Oracle", "공유 잠금은 안 걸고(uncommitted처럼), 데이터는 마지막 커밋 상태를 읽어요(committed처럼). 바꿀 수 없어요", ""]
    ], ["수준", "동작", "비고"]]
  ],
  n: [
    "committed read로 바꾸면 다음 DB 커밋·롤백까지 유지되고 그 뒤 기본값으로 돌아가요.",
    "SELECT가 커밋된 데이터만 보는지는 지금 격리 수준이 정해요."
  ]
},
"SAP LUW": {
  lvl: "기본", pre: ["COMMIT WORK", "ROLLBACK WORK"],
  p: ["한 프로그램이 여러 화면을 거치면 화면마다 다른 work process에서 돌 수 있고, 그때마다 암묵적 DB 커밋이 일어나요. 그래서 화면마다 DB를 바로 바꾸면 중간에 취소할 수 없어요. SAP LUW는 변경을 등록만 해 두었다가 마지막에 한 work process, 한 DB LUW에서 모두 실행해서 이 문제를 풀어요.", "묶는 방법은 세 가지예요. ① 업데이트: [[CALL FUNCTION ... IN UPDATE TASK]]로 업데이트 함수 모듈 등록. ② 백그라운드 RFC: CALL FUNCTION ... IN BACKGROUND UNIT로 RFC 함수 모듈 등록. ③ 서브루틴: [[PERFORM ... ON COMMIT / ON ROLLBACK]].", "[[COMMIT WORK]]가 SAP LUW를 끝내고 등록한 것을 실행하고, [[ROLLBACK WORK]]는 등록을 모두 지워요. [[SET UPDATE TASK LOCAL]]은 로컬 업데이트로 바꿔요.", "내부 세션이 새로 열리면(CALL DIALOG 제외) 새 SAP LUW가 시작돼요. SUBMIT(AND RETURN 없이)이나 LEAVE TO TRANSACTION으로 끝내면 등록한 것은 실행되지 않아요. SUBMIT AND RETURN, CALL TRANSACTION은 새 SAP LUW를 열지만 DB LUW는 같아서, 호출된 쪽의 롤백이 호출한 쪽의 등록까지 지울 수 있어요. 호출 전에 DB 커밋을 해 두면 막을 수 있어요."],
  g: [
    ["업데이트 종류", [
      ["비동기 업데이트", "COMMIT WORK. 업데이트 work process에서 실행되고 프로그램은 기다리지 않아요", "COMMIT WORK."],
      ["동기 업데이트", "COMMIT WORK AND WAIT. 업데이트가 끝날 때까지 기다려요", "COMMIT WORK AND WAIT."],
      ["로컬 업데이트", "SET UPDATE TASK LOCAL 뒤 COMMIT WORK. 지금 work process의 새 내부 세션에서 바로 실행", ""],
      ["VB1 (높은 우선순위)", "먼저, 한 DB LUW에서 등록 순서대로", ""],
      ["VB2 (낮은 우선순위)", "VB1이 모두 성공한 뒤 별도 DB LUW에서", ""]
    ], ["종류", "동작", "예"]]
  ],
  n: [
    "업데이트 안에서는 금지 문장을 쓸 수 없고 권한 검사도 하지 않아요.",
    "지금 SAP LUW 상태는 CL_SYSTEM_TRANSACTION_STATE의 메서드로 알 수 있어요.",
    "함수 모듈은 업데이트 모듈과 RFC 가능 모듈 둘 다일 수 없어요. tRFC(IN BACKGROUND TASK)는 Obsolete이고 bgRFC를 써요."
  ],
  src: [
    "abenos_transaction_luw.htm"
  ]
},
"CALL FUNCTION ... IN UPDATE TASK": {
  lvl: "심화", pre: [],
  g: [
    ["옵션", [
      ["EXPORTING p1 = a1 ...", "업데이트 함수 모듈의 입력 파라미터에 값 넘기기 (등록할 때 값이 저장돼요)", ""],
      ["TABLES t1 = itab1 ...", "TABLES 파라미터", ""],
      ["update_function", "대문자 이름이 든 글자형 필드나 리터럴", "'Z_UPDATE_FLIGHT'"]
    ]],
    ["실행 규칙", [
      ["COMMIT WORK", "등록한 모듈을 실행. 여러 번 등록하면 여러 번 실행", ""],
      ["ROLLBACK WORK", "이 SAP LUW의 등록을 모두 지워요", ""],
      ["COMMIT WORK 없이 프로그램 끝", "실행 안 되고 등록 기록은 지워져요", ""],
      ["업데이트 중에 다시 호출", "IN UPDATE TASK가 무시되고 바로 실행", ""],
      ["SET UPDATE TASK LOCAL 뒤", "VB 테이블이 아닌 ABAP 메모리에 등록", ""],
      ["sy-subrc", "정해지지 않아요", ""]
    ]]
  ],
  n: [
    "업데이트 함수 모듈은 Function Builder에서 '업데이트 모듈' 속성을 켠 함수 모듈이에요. 파라미터는 값 전달이고 EXPORTING·EXCEPTIONS 결과는 받을 수 없어요.",
    "업데이트 중 런타임 오류가 나면 업데이트 work process가 롤백하고 기록을 남긴 뒤 사용자에게 SAPMail로 알려요. 원인을 고친 뒤 다시 실행할 수 있어요(SM13).",
    "등록 데이터는 안에서 EXPORT로 데이터 클러스터에 저장되고 실행 때 IMPORT로 읽혀요. 그래서 그 예외가 날 수 있어요.",
    "등록 기록도 DB LUW 규칙을 따라요. DB 롤백이 일어나면 그 LUW의 등록도 지워져요."
  ]
},
"PERFORM ... ON COMMIT / ON ROLLBACK": {
  lvl: "심화", pre: [],
  g: [
    ["옵션과 규칙", [
      ["ON COMMIT [LEVEL idx]", "COMMIT WORK 때 실행. idx(i) 오름차순, 같으면 등록 순서. 기본 0", "PERFORM f ON COMMIT LEVEL 10."],
      ["ON ROLLBACK", "ROLLBACK WORK 때 실행", ""],
      ["여러 번 등록", "한 번만 실행돼요", ""],
      ["업데이트 함수 모듈 안에서 등록", "그 업데이트가 끝날 때 실행 (서브루틴은 그 함수 그룹에 있어야 해요)", ""]
    ]]
  ],
  n: [
    "실행 중인 서브루틴 안에서는 PERFORM ... ON COMMIT/ROLLBACK, COMMIT WORK, ROLLBACK WORK를 쓸 수 없어요(error_message로 잡는 A 메시지도 금지). 명시적 DB 커밋·롤백은 돼요.",
    "실행 중에 IN UPDATE TASK로 등록하면 지금 SAP LUW에 들어가요.",
    "비동기 업데이트와 섞으면 서브루틴(지금 work process)과 업데이트 모듈(업데이트 work process)은 DB LUW가 달라요. 업데이트가 롤백돼도 서브루틴의 변경은 남을 수 있어요.",
    "프로그래밍 가이드라인: 서브루틴에 로직을 구현하지 말아요."
  ]
},
"업데이트 중 금지 문장과 권한 검사": {
  lvl: "심화", pre: [],
  g: [
    ["금지 문장과 오류", [
      ["COMMIT WORK, ROLLBACK WORK, COMMIT|ROLLBACK CONNECTION (표준 DB)", "COMMIT_IN_POSTING / ROLLBACK_IN_POSTING", ""],
      ["CALL DIALOG, CALL SCREEN, CALL SELECTION-SCREEN, CALL TRANSACTION, SUBMIT", "POSTING_ILLEGAL_STATEMENT", ""],
      ["LEAVE LIST-PROCESSING, LEAVE PROGRAM, LEAVE SCREEN, LEAVE TO LIST-PROCESSING, LEAVE TO TRANSACTION, SET SCREEN", "POSTING_ILLEGAL_STATEMENT", ""],
      ["Native SQL COMMIT WORK, ROLLBACK WORK", "POSTING_ILLEGAL_STATEMENT", ""],
      ["error_message로 잡은 A 메시지", "MESSAGE_ROLLBACK_IN_POSTING", ""],
      ["접근 제어가 켜진 CDS 엔티티 SELECT", "SYSTEM_UPDATE_TASK_ILL_STMT (WITH PRIVILEGED ACCESS로 피해요)", ""]
    ], ["문장", "런타임 오류", "비고"]]
  ],
  n: [
    "I, W, E, A 메시지는 암묵적 롤백을 일으키지만 호환성 때문에 바로 오류가 나지는 않아요(업데이트의 메시지 규칙을 따라요).",
    "업데이트 중 sRFC·aRFC는 DB 커밋을 일으키지 않아서 쓸 수 있어요.",
    "AUTHORITY-CHECK는 업데이트 중 늘 sy-subrc = 0이에요. 권한 검사는 등록하기 전에 해요."
  ],
  src: [
    "abenauthority_during_update.htm"
  ]
},
"Controlled SAP LUW (CL_ABAP_TX)": {
  lvl: "심화", pre: [],
  g: [
    ["CL_ABAP_TX 메서드", [
      ["MODIFY( )", "modify 단계 켜기. 이후 SAVE로 바꿀 수 있어요", ""],
      ["SAVE( )", "save 단계 켜기. 다시 modify로 못 돌아가요. 트랜잭션 소유자가 부르면 RAP 저장 순서가 돌지만 마지막 커밋은 없어요", ""]
    ]],
    ["단계별 허용 (X = 허용)", [
      ["DB 변경 (표준 연결)", "modify: 금지 / save: 허용", ""],
      ["CALL FUNCTION ... IN UPDATE TASK, IN BACKGROUND UNIT", "modify: 금지 / save: 허용", ""],
      ["표준 연결 DB 커밋", "modify: 허용 / save: 금지예요.", ""],
      ["보조 연결 DB 커밋 (로그 등)", "둘 다 허용", ""],
      ["sRFC, aRFC", "modify: 허용 / save: 금지예요.", ""],
      ["PERFORM ON COMMIT/ROLLBACK", "가능하지만 save 단계에서만 쓰는 게 좋아요", ""]
    ], ["동작", "허용", "비고"]],
    ["API 분류 (TYPES tx_contract의 성분 타입)", [
      ["IF_ABAP_TX_FUNCTIONAL", "순수 함수. SELECT만, 변경·잠금·권한 검사·커밋 금지예요.", ""],
      ["IF_ABAP_TX_READ", "읽기 단계용", ""],
      ["IF_ABAP_TX_MODIFY", "modify 단계용", ""],
      ["IF_ABAP_TX_SAVE", "save 단계용", ""],
      ["IF_ABAP_TX_SURFACE, IF_ABAP_TX_COMPLETE", "바깥쪽(UI 등) 호출용, 전체 트랜잭션용", ""]
    ]]
  ],
  n: [
    "RAP의 saver·handler 메서드에는 트랜잭션 계약이 이미 붙어 있어서 보통 직접 단계를 켤 필요가 없어요. RAP 이벤트 핸들러에서 DB를 바꾸려면 SAVE( )를 직접 켜요.",
    "위반은 기록되거나 런타임 오류가 돼요.",
    "나머지 옵션과 주의는 [[Controlled SAP LUW (CL_ABAP_TX), 세부]]에 모아 뒀어요."
  ],
  chk: [
    "IF_ABAP_TX_SURFACE, IF_ABAP_TX_COMPLETE의 정확한 허용 범위는 원문 표에서 확인해요."
  ],
  src: [
    "abaprap_cl_abap_tx.htm",
    "abapapi_classification.htm",
    "abapinvalid_stmts_in_tx.htm"
  ]
},
"DB 잠금 (Database Lock)": {
  lvl: "기본", pre: [],
  g: [
    ["잠금 모드", [
      ["공유 잠금 (shared)", "다른 공유 잠금은 허용, 배타 잠금은 막아요. 읽을 때 (committed read)", ""],
      ["배타 잠금 (exclusive)", "다른 잠금을 모두 막아요. SELECT SINGLE FOR UPDATE, INSERT, UPDATE, MODIFY, DELETE, EXPORT TO DATABASE", ""],
      ["잠그는 단위", "보통 해당 줄. DB에 따라 테이블, 데이터 페이지, 인덱스 페이지도", ""],
      ["풀리는 때", "늦어도 다음 DB 커밋·롤백. 공유 잠금은 더 빨리", ""]
    ]]
  ],
  n: [
    "DB 잠금은 명령으로 직접 걸지 않고 DB 접근 때 저절로 걸려요(ABAP SQL, Native SQL, AMDP, IMPORT/EXPORT ... DATABASE).",
    "두 트랜잭션이 서로의 잠금을 기다리면 교착(deadlock)이 생겨요.",
    "화면이 바뀔 때마다 DB 커밋이 일어나서, 여러 화면에 걸친 보호에는 [[SAP 잠금 (ENQUEUE / DEQUEUE)]]이 필요해요."
  ]
},
"SAP 잠금 (ENQUEUE / DEQUEUE)": {
  lvl: "기본", pre: [],
  g: [
    ["ENQUEUE 주요 파라미터", [
      ["MODE_테이블", "S 공유, E 배타, X 확장 배타(한 번만), O 낙관적(처음엔 공유, 나중에 배타로)", "mode_sflight = 'E'"],
      ["키 필드", "잠글 줄의 키 값. 비우면 해당하는 모든 줄", "carrid = 'LH'"],
      ["_SCOPE", "1: 프로그램이 직접 풀어요 / 2: 업데이트에 넘겨 SAP LUW 끝에 풀려요 / 3: 프로그램과 업데이트 둘 다 풀어야 해요", "_scope = '2'"],
      ["예외 FOREIGN_LOCK", "다른 사용자가 이미 잠갔어요", ""]
    ], ["파라미터", "뜻", "예"]],
    ["풀기", [
      ["DEQUEUE_이름", "같은 파라미터로 풀어요. _SCOPE는 ENQUEUE 때 이상이어야 해요. _SYNCHRON으로 동기 해제", ""],
      ["_SCOPE 2 + COMMIT WORK", "업데이트 모듈 실행 뒤 업데이트가 풀어요", ""],
      ["ROLLBACK WORK", "_SCOPE 2 잠금을 풀어요", ""],
      ["프로그램 끝", "_SCOPE 1 잠금은 프로그램 끝에 풀려요", ""]
    ]]
  ],
  n: [
    "SAP 잠금은 '서로 약속한' 논리 잠금이에요. ENQUEUE를 부르지 않는 프로그램은 막지 못해요.",
    "잠금 객체는 테이블 하나의 줄이나 FK로 이어진 여러 테이블의 줄을 잠글 수 있어요. 잠금 목록은 SM12로 봐요."
  ]
},
"DB 연결 (Database Connections)": {
  lvl: "심화", pre: [],
  g: [
    ["연결 종류", [
      ["표준 연결 (DEFAULT)", "work process마다 하나. 닫을 수 없고 모든 내부 세션이 같이 써요. ABAP DB 스키마", "CONNECTION default"],
      ["보조 연결", "DBCON의 이름. 다른 DB나 다른 스키마. SAP 지원 DB여야 하고 DBSL·클라이언트 소프트웨어가 필요해요", "CONNECTION ('ZSEC')"],
      ["서비스 연결 R/3*이름", "표준 DB에 대한 별도 연결 (별도 DB LUW)", "CONNECTION ('R/3*LOG')"]
    ]],
    ["관리", [
      ["개수", "표준 연결 + 15개 = work process당 최대 16개. 넘으면 DBSQL_NO_MORE_CONNECTION", ""],
      ["여는 방법", "ABAP SQL CONNECTION, ADBC GET_(ABAP_)CONNECTION, EXEC SQL CONNECT TO, AMDP connection 파라미터(서비스 연결만)", ""],
      ["활성/비활성", "커밋·롤백하면 비활성이 되지만 같은 내부 세션에서 다시 쓰면 활성이 되고 새 DB LUW가 열려요", ""],
      ["공유 ABAP 연결", "ABAP SQL, Native SQL, AMDP가 같이 써요. ADBC는 전용 연결도 만들 수 있어요", ""]
    ]],
    ["연결과 트랜잭션", [
      ["COMMIT|ROLLBACK CONNECTION", "그 연결만", ""],
      ["CL_SQL_CONNECTION COMMIT/ROLLBACK/CLOSE_NO_DISCONNECT", "그 연결 객체만", ""],
      ["내부 세션 끝 (암묵적 비활성)", "그 연결에 DB 커밋", ""],
      ["Native SQL로 명시적으로 닫기", "DB 롤백", ""],
      ["COMMIT WORK, ROLLBACK WORK, 암묵적 커밋·롤백", "모든 활성 연결", ""]
    ]]
  ],
  n: [
    "ABAP SQL이 쓰는 연결 이름에는 소문자가 없어야 해요.",
    "보조 연결로도 ABAP SQL은 지금 시스템 Dictionary에 정의된 테이블만 읽어요.",
    "로그·번호 범위처럼 본 작업과 따로 커밋해야 하는 데이터는 서비스 연결이나 보조 연결로 써요."
  ],
  src: [
    "abendb_connections_types.htm",
    "abendb_connections_mngmnt.htm",
    "abendb_connections_using.htm",
    "abendb_connections_trans.htm"
  ]
}
});
