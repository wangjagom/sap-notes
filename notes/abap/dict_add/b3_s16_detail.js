// ===== 묶음 16: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["ABAP SQL: LOB 핸들 (스트리밍·로케이터), 세부","abenstreams_locators.htm","sql",0,"ABAP SQL: LOB 핸들 (스트리밍·로케이터)의 나머지 옵션과 주의를 모아 둬요.","",""],
["AMDP 프로시저 구현 (procedure), 세부","abenamdp_procedure_methods.htm","sql",0,"AMDP 프로시저 구현 (procedure)의 나머지 옵션과 주의를 모아 둬요.","",""],
["Native SQL 개요, 세부","abennative_sql.htm","sql",0,"Native SQL 개요의 나머지 옵션과 주의를 모아 둬요.","",""],
["OS: Transaction Service, 세부","abenabap_object_services_transact.htm","sql",0,"OS: Transaction Service의 나머지 옵션과 주의를 모아 둬요.","",""],
["Controlled SAP LUW (CL_ABAP_TX), 세부","abencontrolling_sap_luw.htm","sql",0,"Controlled SAP LUW (CL_ABAP_TX)의 나머지 옵션과 주의를 모아 둬요.","",""],
["실행 프로그램 흐름 (SUBMIT 뒤), 세부","abenreporting_process.htm","call",0,"실행 프로그램 흐름 (SUBMIT 뒤)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CREATE OBJECT, OLE, 세부","abapcreate_object_ole2.htm","ext",0,"CREATE OBJECT, OLE의 나머지 옵션과 주의를 모아 둬요.","",""],
["RFC 세션·제약·대화 화면, 세부","abenrfc_limitations.htm","ext",0,"RFC 세션·제약·대화 화면의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"ABAP SQL: LOB 핸들 (스트리밍·로케이터), 세부": {
  lvl: "심화", pre: ["ABAP SQL: LOB 핸들 (스트리밍·로케이터)"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "로케이터는 만든 뒤 LOB 컬럼이 바뀌어도 처음 데이터를 계속 봐요(DB가 내부 복사본을 만들어요).", ""],
      ["주의 2", "TYPES ... READER|LOCATOR|LOB HANDLE FOR ...로 LOB 핸들 구조를 만들 수 있어요.", ""]
    ]]
  ]
},
"AMDP 프로시저 구현 (procedure), 세부": {
  lvl: "심화", pre: ["AMDP 프로시저 구현 (procedure)"],
  g: [
    ["파라미터 규칙 (이어서)", [
      ["call_hints", "TT_HINT 타입(CL_AMDP_CALL_HINT) 참조 입력 파라미터로 DB 힌트(route_to, workload_class) 전달", ""]
    ]]
  ]
},
"Native SQL 개요, 세부": {
  lvl: "심화", pre: ["Native SQL 개요"],
  g: [
    ["ABAP 타입 → HANA 타입 (Native SQL) (이어서)", [
      ["d / t / utclong", "DATE 또는 NVARCHAR( 8 ) / TIME 또는 NVARCHAR( 6 ) / TIMESTAMP", ""]
    ], ["ABAP", "HANA", "비고"]]
  ]
},
"OS: Transaction Service, 세부": {
  lvl: "심화", pre: ["OS: Transaction Service"],
  g: [
    ["주요 메서드 (이어서)", [
      ["GET_STATUS", "OSCON_TSTATUS_NEW, RUNNING, END_REQ, FIN_SUCCESS, FIN_UNDO, FIN_ABORT", ""]
    ]]
  ]
},
"Controlled SAP LUW (CL_ABAP_TX), 세부": {
  lvl: "심화", pre: ["Controlled SAP LUW (CL_ABAP_TX)"],
  g: [
    ["단계별 허용 (X = 허용) (이어서)", [
      ["tRFC, qRFC (IN BACKGROUND TASK)", "둘 다 금지 (Obsolete)", ""]
    ], ["동작", "허용", "비고"]]
  ]
},
"실행 프로그램 흐름 (SUBMIT 뒤), 세부": {
  lvl: "심화", pre: ["실행 프로그램 흐름 (SUBMIT 뒤)"],
  g: [
    ["이벤트 순서 (이어서)", [
      ["기본 리스트 표시", "WRITE로 만든 리스트를 보여 줘요.", ""]
    ], ["단계", "설명", "비고"]]
  ]
},
"CREATE OBJECT, OLE, 세부": {
  lvl: "심화", pre: ["CREATE OBJECT, OLE"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "TOLE의 AUTH_CHK가 X인 클래스는 자동으로 권한 검사를 해요(함수 모듈 AUTHORITY_CHECK_OLE로 확인).", ""],
      ["주의 2", "만든 객체는 꼭 [[FREE OBJECT, OLE]]로 풀어야 메모리 부족이나 대상 앱 비정상 종료를 막을 수 있어요.", ""],
      ["주의 3", "SAP Desktop Office Integration(DOI)이나 Control Framework(CFW)가 감싸는 앱이면 그쪽을 쓰고, 이 명령은 그런 감싸기가 없는 앱에만 써요.", ""]
    ]]
  ]
},
"RFC 세션·제약·대화 화면, 세부": {
  lvl: "심화", pre: ["RFC 세션·제약·대화 화면"],
  g: [
    ["RFC 제약 (일반 함수 호출과 다른 점) (이어서)", [
      ["코드 페이지", "글자 데이터는 코드 페이지 변환이 일어나요. MDMP와 Unicode 시스템 사이에서는 변환이 하나로 정해지지 않을 수 있어요.", ""],
      ["I·W 메시지", "정보·경고 메시지는 상태 메시지처럼 처리돼요.", ""],
      ["bgRFC·tRFC·qRFC 안", "Unit/LUW 안에서 COMMIT WORK, ROLLBACK WORK를 쓰거나 암묵적 DB 커밋을 일으키면 안 돼요.", ""]
    ], ["제약", "내용", "예"]]
  ]
}
});
