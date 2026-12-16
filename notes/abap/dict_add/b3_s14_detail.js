// ===== 묶음 14: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["내부용 테스트 문장 (TRACE-ENTRY, SYNTAX-TRACE, VERIFICATION-MESSAGE), 세부","abentests_internal.htm","test",0,"내부용 테스트 문장 (TRACE-ENTRY, SYNTAX-TRACE, VERIFICATION-MESSAGE)의 나머지 옵션과 주의를 모아 둬요.","",""],
["GENERATE SUBROUTINE POOL, error_handling, 세부","abapgenerate_subr_error_handling.htm","test",0,"GENERATE SUBROUTINE POOL, error_handling의 나머지 옵션과 주의를 모아 둬요.","",""],
["SCAN (내부용, ABAP 소스 토큰 분해), 세부","abapscan.htm","test",0,"SCAN (내부용, ABAP 소스 토큰 분해)의 나머지 옵션과 주의를 모아 둬요.","",""],
["RTTS (CL_ABAP_TYPEDESCR, 실행 중 타입 정보), 세부","abenrtti.htm","test",0,"RTTS (CL_ABAP_TYPEDESCR, 실행 중 타입 정보)의 나머지 옵션과 주의를 모아 둬요.","",""],
["스풀 파라미터 (GET_PRINT_PARAMETERS), 세부","abenprint_parameters.htm","list",0,"스풀 파라미터 (GET_PRINT_PARAMETERS)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CL_DEMO_OUTPUT, 세부","abencl_demo_output.htm","list",0,"CL_DEMO_OUTPUT의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"내부용 테스트 문장 (TRACE-ENTRY, SYNTAX-TRACE, VERIFICATION-MESSAGE), 세부": {
  lvl: "심화", pre: ["내부용 테스트 문장 (TRACE-ENTRY, SYNTAX-TRACE, VERIFICATION-MESSAGE)"],
  g: [
    ["문장 (이어서)", [
      ["SYNTAX-TRACE OFF", "트레이스를 꺼요.", ""],
      ["VERIFICATION-MESSAGE id mess", "SVER의 검증 프로그램에서 검증 API로 메시지를 보내요. id는 6자리까지예요.", ""]
    ], ["문장", "하는 일", "참고"]]
  ]
},
"GENERATE SUBROUTINE POOL, error_handling, 세부": {
  lvl: "심화", pre: ["GENERATE SUBROUTINE POOL, error_handling"],
  g: [
    ["추가어 (이어서)", [
      ["SHORTDUMP-ID sid", "알려진 문법 오류는 없는데 생성 중 예외가 나면 실행 오류 ID를 받아요. string이에요.", ""],
      ["TRACE-FILE trf (내부용)", "트레이스를 파일 trf에 저장하고 트레이스 모드를 켜요.", ""]
    ], ["추가어", "받는 값", "참고"]]
  ]
},
"SCAN (내부용, ABAP 소스 토큰 분해), 세부": {
  lvl: "심화", pre: ["SCAN (내부용, ABAP 소스 토큰 분해)"],
  g: [
    ["주요 추가어 (이어서)", [
      ["WITH DECLARATIONS / WITH BLOCKS", "선언과 블록 정보를 더해요.", ""],
      ["WITH EXPLICIT|IMPLICIT ENHANCEMENTS, ENHANCEMENT OPTIONS INTO, ENHANCEMENTS INTO", "Enhancement 구현과 옵션 정보를 다뤄요.", ""],
      ["MESSAGE INTO, WORD INTO, LINE INTO, OFFSET INTO, INCLUDE INTO", "오류가 났을 때 위치 정보를 받아요.", ""],
      ["PRESERVING IDENTIFIER ESCAPING, WITHOUT TRMAC, OVERFLOW INTO", "이스케이프 문자 유지, TRMAC 매크로 무시, 옛 STOKEN 넘침 영역이에요.", ""]
    ], ["추가어", "하는 일", "참고"]]
  ]
},
"RTTS (CL_ABAP_TYPEDESCR, 실행 중 타입 정보), 세부": {
  lvl: "심화", pre: ["RTTS (CL_ABAP_TYPEDESCR, 실행 중 타입 정보)"],
  g: [
    ["타입 설명 클래스 (이어서)", [
      ["CL_ABAP_CLASSDESCR / CL_ABAP_INTFDESCR", "클래스 / 인터페이스예요. 속성, 메서드 목록이 있어요.", ""]
    ], ["클래스", "설명하는 것", "예"]],
    ["주의 더 보기", [
      ["주의 1", "두 타입이 호환되는지 실행 중에 보려면 CL_ABAP_DATADESCR의 APPLIES_TO_DATA를 써요.", ""]
    ]]
  ]
},
"스풀 파라미터 (GET_PRINT_PARAMETERS), 세부": {
  lvl: "심화", pre: ["스풀 파라미터 (GET_PRINT_PARAMETERS)"],
  g: [
    ["주요 입력 파라미터 (→ PRI_PARAMS 성분) (이어서)", [
      ["EXPIRATION (PEXPI)", "보관 일수예요. 기본 8일.", ""],
      ["NEW_LIST_ID (PRNEW)", "X면 새 스풀 요청을 만들어요(기본).", ""],
      ["RELEASE (PRREL)", "X면 인쇄 뒤 바로 지워요.", ""],
      ["ARCHIVE_MODE (ARMOD)", "1 인쇄만, 2 보관만, 3 인쇄+보관이에요.", ""],
      ["IN_PARAMETERS", "PRI_PARAMS 전체를 넘겨요. 따로 준 값이 우선해요.", ""]
    ], ["파라미터", "뜻", "참고"]]
  ]
},
"CL_DEMO_OUTPUT, 세부": {
  lvl: "심화", pre: ["CL_DEMO_OUTPUT"],
  g: [
    ["주요 메서드 (이어서)", [
      ["DISPLAY_... (정적만)", "WRITE_...처럼 쓰고 바로 보여 줘요.", ""],
      ["GET", "DISPLAY처럼 닫지만 보여 주지 않고 서식된 결과를 문자열로 돌려줘요.", ""],
      ["NEW( mode ) / SET_MODE", "인스턴스를 만들거나(정적 메서드용) 출력 형식(HTML 기본, TEXT, JSON, XML)을 정해요.", ""]
    ], ["메서드", "하는 일", "예"]],
    ["주의 더 보기", [
      ["주의 1", "내부적으로 CL_DEMO_OUTPUT_STREAM이 데이터를 XML로 모으고, 처리 클래스가 HTML·텍스트·JSON으로 바꿔요.", ""]
    ]]
  ]
}
});
