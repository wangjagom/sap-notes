// ===== 묶음 27: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["NEW-PAGE PRINT ON, SUBMIT TO SAP-SPOOL 옛 스풀 옵션, 세부","abapnew-page_print_obsolete.htm","list",1,"NEW-PAGE PRINT ON, SUBMIT TO SAP-SPOOL 옛 스풀 옵션의 나머지 옵션과 주의를 모아 둬요.","",""],
["PRINT-CONTROL, formats (옛), 세부","abapprint-control_obsolete.htm","list",1,"PRINT-CONTROL, formats (옛)의 나머지 옵션과 주의를 모아 둬요.","",""],
["SELECT, CLIENT SPECIFIED (옛), 세부","abapselect_client_obsolete.htm","sql",1,"SELECT, CLIENT SPECIFIED (옛)의 나머지 옵션과 주의를 모아 둬요.","",""],
["논리적 데이터베이스 (LDB) 개요, 세부","abenldb.htm","sql",1,"논리적 데이터베이스 (LDB) 개요의 나머지 옵션과 주의를 모아 둬요.","",""],
["LDB 사용 (실행 프로그램 연결, LDB_PROCESS), 세부","abenldb_usage.htm","sql",1,"LDB 사용 (실행 프로그램 연결, LDB_PROCESS)의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"NEW-PAGE PRINT ON, SUBMIT TO SAP-SPOOL 옛 스풀 옵션, 세부": {
  lvl: "심화", pre: ["NEW-PAGE PRINT ON, SUBMIT TO SAP-SPOOL 옛 스풀 옵션"],
  g: [
    ["옛 옵션 → GET_PRINT_PARAMETERS 입력 매개변수 (이어서)", [
      ["DEPARTMENT dep", "DEPARTMENT", ""],
      ["IMMEDIATELY flag", "IMMEDIATELY", ""],
      ["KEEP IN SPOOL flag", "RELEASE (의미가 반대예요)", ""],
      ["LAYOUT layout", "LAYOUT", ""],
      ["LINE-COUNT line", "LINE_COUNT", ""],
      ["LINE-SIZE col", "LINE_SIZE", ""]
    ], ["옛 옵션", "GET_PRINT_PARAMETERS 입력 매개변수", "비고"]],
    ["옛 옵션 → GET_PRINT_PARAMETERS 입력 매개변수 (이어서)", [
      ["LIST AUTHORITY auth", "AUTHORITY", ""],
      ["LIST DATASET dsn", "DATA_SET", ""],
      ["LIST NAME name", "LIST_NAME", ""],
      ["NEW LIST IDENTIFICATION flag", "NEW_LIST_ID", ""],
      ["RECEIVER user", "RECEIVER", ""],
      ["SAP COVER PAGE mode", "SAP_COVER_PAGE", ""]
    ], ["옛 옵션", "GET_PRINT_PARAMETERS 입력 매개변수", "비고"]]
  ]
},
"PRINT-CONTROL, formats (옛), 세부": {
  lvl: "심화", pre: ["PRINT-CONTROL, formats (옛)"],
  g: [
    ["PRINT-CONTROL formats|FUNCTION code [LINE line] [POSITION col]. (이어서)", [
      ["FUNCTION code", "문자형 평평한 데이터 오브젝트에 든 인쇄 제어 코드를 직접 줘요. 잘못된 내용은 무시돼요. 유효한 코드와 프린터 대응은 스풀 관리(SPAD)에서 봐요.", ""],
      ["LINE line, POSITION col", "서식을 시작할 위치예요. i 타입 데이터 오브젝트이고 현재 페이지 폭과 길이 안이어야 하며 잘못된 값이면 문장이 무시돼요. 안 쓰면 리스트 커서(sy-linno, sy-colno)를 써요.", ""]
    ], ["옵션", "뜻 (인쇄 제어 코드)", "비고"]]
  ]
},
"SELECT, CLIENT SPECIFIED (옛), 세부": {
  lvl: "심화", pre: ["SELECT, CLIENT SPECIFIED (옛)"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "FROM의 데이터 소스를 동적으로 지정하면 항상 쓸 수 있지만, 클라이언트 의존 테이블이 아니면 예외 없이 무시돼요(entity~clnt로 정적 이름을 정한 경우만 예외). CDS 접근 제어는 클라이언트 독립 접근에서 동작하지 않아요.", ""],
      ["주의 2", "정적으로 클라이언트 독립인 소스에 쓰면 엄격 모드에서는 문법 오류, 그 밖에는 경고예요. 암묵적 클라이언트 처리를 끈 CDS 엔티티의 결과 영역은 TYPES ... CLIENT SPECIFIED(옛)로 만들 수 있었어요.", ""]
    ]]
  ]
},
"논리적 데이터베이스 (LDB) 개요, 세부": {
  lvl: "심화", pre: ["논리적 데이터베이스 (LDB) 개요"],
  g: [
    ["LDB 관련 문장 모음 (이어서)", [
      ["CHECK SELECT-OPTIONS", "GET 안에서 선택 테이블 조건을 검사해요.", "[[CHECK SELECT-OPTIONS]]"]
    ], ["문장", "역할", "사전 항목"]]
  ]
},
"LDB 사용 (실행 프로그램 연결, LDB_PROCESS), 세부": {
  lvl: "심화", pre: ["LDB 사용 (실행 프로그램 연결, LDB_PROCESS)"],
  g: [
    ["실행 프로그램에 연결했을 때 호출 순서 (이어서)", [
      ["7. 읽은 뒤", "서브루틴 after_event(END-OF-SELECTION), 이벤트 END-OF-SELECTION", ""],
      ["8. 목록 표시", "클래식 목록에 썼다면 목록 프로세서로 넘어가 표시해요.", ""]
    ], ["단계", "호출되는 것", "비고"]],
    ["LDB_PROCESS 호출 (이어서)", [
      ["예외", "LDB_ALREADY_RUNNING(현재 호출이 끝나기 전에 다시 호출), LDB_NOT_REENTRANT(ldb_process_init 없이 연달아 호출), LDB_SELECTIONS_NOT_ACCEPTED(ldb_process_check_selections에서 메시지로 일으킴, sy-msg... 필드에 정보). 나머지는 함수 모듈 문서에 있어요.", ""]
    ], ["항목", "설명", "비고"]]
  ]
}
});
