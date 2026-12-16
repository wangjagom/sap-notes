// ===== 묶음 8: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["ABAP SQL: 조건 (sql_cond), 세부","abenasql_cond.htm","sql",0,"ABAP SQL: 조건 (sql_cond)의 나머지 옵션과 주의를 모아 둬요.","",""],
["SELECT 절 구성 (mainquery_clauses), 세부","abapselect_mainquery.htm","sql",0,"SELECT 절 구성 (mainquery_clauses)의 나머지 옵션과 주의를 모아 둬요.","",""],
["METHOD ... BY DATABASE PROCEDURE / FUNCTION, 세부","abapmethod_by_db_proc.htm","sql",0,"METHOD ... BY DATABASE PROCEDURE / FUNCTION의 나머지 옵션과 주의를 모아 둬요.","",""],
["SUBMIT, 셀렉션 화면 값 넘기기 (WITH, USING SELECTION-SET), 세부","abapsubmit_interface.htm","call",0,"SUBMIT, 셀렉션 화면 값 넘기기 (WITH, USING SELECTION-SET)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CALL TRANSACTION, USING (배치 입력 테이블), 세부","abapcall_transaction_using.htm","call",0,"CALL TRANSACTION, USING (배치 입력 테이블)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CALL TRANSFORMATION, 세부","abapcall_transformation.htm","ext",0,"CALL TRANSFORMATION의 나머지 옵션과 주의를 모아 둬요.","",""],
["CALL TRANSFORMATION, 세부 2","abapcall_transformation.htm","ext",0,"CALL TRANSFORMATION의 나머지 옵션과 주의를 모아 둬요.","",""],
["다이나프로 (Dynpro) 기본, 세부","abenabap_dynpros.htm","dyn",0,"다이나프로 (Dynpro) 기본의 나머지 옵션과 주의를 모아 둬요.","",""],
["화면 요소 (Screen Painter 레이아웃), 세부","abenabap_dynpros_screen.htm","dyn",0,"화면 요소 (Screen Painter 레이아웃)의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"ABAP SQL: 조건 (sql_cond), 세부": {
  lvl: "심화", pre: ["ABAP SQL: 조건 (sql_cond)"],
  g: [
    ["문장용 관계식 (이어서)", [
      ["a [NOT] IN ( 값, ... ) / ( SELECT ... )", "목록·서브쿼리", "SQL 조건: IN (값 목록, 서브쿼리, 튜플)"],
      ["( a, b ) IN ( ( 1, 2 ), ... )", "튜플", ""],
      ["a [NOT] IN @range_tab", "범위 테이블", "SQL 조건: IN @range_tab (셀렉션 테이블)"],
      ["(cond_syntax)", "동적 조건", "SQL 조건: 동적 조건 (cond_syntax)"]
    ], ["모양", "뜻", "자세히"]]
  ]
},
"SELECT 절 구성 (mainquery_clauses), 세부": {
  lvl: "심화", pre: ["SELECT 절 구성 (mainquery_clauses)"],
  g: [
    ["절 (자세한 항목) (이어서)", [
      ["ORDER BY", "정렬", "SELECT, ORDER BY"],
      ["INTO | APPENDING", "결과 넣을 곳", "SELECT, INTO"],
      ["UP TO, OFFSET, BYPASSING BUFFER, CONNECTION, PRIVILEGED ACCESS", "ABAP 전용 옵션", "SELECT, BYPASSING BUFFER"]
    ], ["절", "하는 일", "자세한 항목"]]
  ]
},
"METHOD ... BY DATABASE PROCEDURE / FUNCTION, 세부": {
  lvl: "심화", pre: ["METHOD ... BY DATABASE PROCEDURE / FUNCTION"],
  g: [
    ["옵션 (이어서)", [
      ["OPTIONS DETERMINISTIC", "스칼라 함수: 같은 입력이면 결과를 쿼리 동안 재사용", ""],
      ["OPTIONS SUPPRESS SYNTAX ERRORS", "SAP 내부용", ""],
      ["USING 객체, ...", "본문에서 쓰는 ABAP 관리 객체(DB 테이블, DDIC View, CDS 엔티티, 다른 AMDP 메서드) 모두", "USING scarr spfli"],
      ["USING SCHEMA s OBJECTS ...", "논리 스키마와 그 안에서 쓰는 객체", ""]
    ]],
    ["ABAP 타입 → HANA 타입 (일부) (이어서)", [
      ["d, t", "NVARCHAR( 8 ), NVARCHAR( 6 )", "계산 전에 to_dats, to_tims로 바꿔요"]
    ], ["ABAP", "HANA", "비고"]],
    ["주의 더 보기", [
      ["주의 1", "AMDP 메서드에는 암묵적 개선(enhancement) 지점이 없어요.", ""]
    ]]
  ]
},
"SUBMIT, 셀렉션 화면 값 넘기기 (WITH, USING SELECTION-SET), 세부": {
  lvl: "심화", pre: ["SUBMIT, 셀렉션 화면 값 넘기기 (WITH, USING SELECTION-SET)"],
  g: [
    ["값 넣기 (selscreen_parameters) (이어서)", [
      ["WITH s IN range_tab", "레인지 테이블 전체", "WITH so_carr IN lr_carr"],
      ["WITH FREE SELECTIONS texpr", "논리 DB의 동적 선택", ""]
    ], ["추가 문법", "하는 일", "예"]],
    ["주의 더 보기", [
      ["주의 1", "rspar와 range_tab은 보조 키 없는 STANDARD 테이블이어야 해요.", ""]
    ]]
  ]
},
"CALL TRANSACTION, USING (배치 입력 테이블), 세부": {
  lvl: "심화", pre: ["CALL TRANSACTION, USING (배치 입력 테이블)"],
  g: [
    ["추가 문법 (이어서)", [
      ["MESSAGES INTO itab", "트랜잭션이 낸 메시지를 BDCMSGCOLL 줄 타입 테이블에 모아요.", ""]
    ], ["옵션", "하는 일", "비고"]]
  ]
},
"CALL TRANSFORMATION, 세부": {
  lvl: "심화", pre: ["CALL TRANSFORMATION"],
  g: [
    ["OPTIONS 변환 옵션 (값은 c·string, 여러 값은 공백으로)", [
      ["clear = 'all' | 'supplied' | 'none'", "역직렬화 전에 RESULT 대상을 초기화할지예요. all(권장): 모두. supplied: ST는 루트 노드가 있는 대상, XSLT는 XML에 루트 노드가 있는 대상. none(기본): 인터널 테이블 말고는 초기화 안 해요.", "OPTIONS clear = 'all'"],
      ["data_refs = 'no' | 'heap' | 'heap-or-error' | 'heap-or-create' | 'embedded'", "데이터 참조를 내보내는 방법이에요. no는 ST 기본. heap은 XSLT 기본(asx:heap / %heap, 스택 참조는 안 나옴). heap-or-error는 스택 참조면 CX_REFERENCE_NOT_SERIALIZABLE. heap-or-create는 스택 참조도 heap처럼. embedded는 참조 자리에 바로 넣지만 역직렬화할 수 없어요. no 외는 XSLT만.", ""],
      ["initial_components = 'include' | 'suppress_boxed' | 'suppress'", "초기값 구조 성분을 내보낼지예요. suppress_boxed(기본)는 boxed 성분만 생략해요.", "OPTIONS initial_components = 'suppress'"],
      ["technical_types = 'error' | 'ignore'", "이름 없는(기술 이름만 있는) 동적 타입의 데이터 참조를 직렬화할 때예요. error(기본)는 CX_REFERENCE_NOT_SERIALIZABLE, ignore는 무시. XSLT만.", ""],
      ["value_handling = 'default' | 'move' | 'accept_data_loss' | 'accept_decimals_loss' | 'reject_illegal_characters'", "기본 값 변환 허용 범위예요. default: n의 잘못된 값이면 CX_SY_CONVERSION_NO_NUMBER. move(직렬화만): n 값을 그대로 씀. accept_data_loss(역직렬화만): c·x는 오른쪽, n은 왼쪽을 잘라요. accept_decimals_loss(역직렬화만): p 소수 자리에 맞춰 반올림. reject_illegal_characters(역직렬화만): 인코딩·코드 페이지에 맞지 않는 글자면 CX_SY_CONVERSION_CODEPAGE.", ""],
      ["exceptions = 'resumable'", "ST 역직렬화에서 CX_ST_DESERIALIZATION_ERROR를 재개 가능 예외로 일으켜요. CATCH BEFORE UNWIND로 잡으면 대상 필드는 초기값이 되고 RESULT_REF_FOR_RESUME가 그 필드를 가리켜요. 값을 바꾼 뒤 RESUME으로 이어 가요.", ""]
    ], ["옵션", "뜻", "예"]],
    ["예외", [
      ["CX_TRANSFORMATION_ERROR", "모든 변환 예외의 상위 클래스예요. 하위는 CX_ST_ERROR(ST)와 CX_XSLT_EXCEPTION(XSLT). PREVIOUS에 원래 예외가 있어요.", "CATCH cx_transformation_error INTO DATA(lx)."],
      ["CX_ST_ERROR 하위", "CX_ST_CALL_ERROR, CX_ST_CALL_METHOD_ERROR, CX_ST_CONDITION, CX_ST_CONSTRAINT_ERROR, CX_ST_DESERIALIZATION_ERROR, CX_ST_FORMAT_ERROR, CX_ST_INVALID_XML, CX_ST_MATCH, CX_ST_REF_ACCESS, CX_ST_RUNTIME_ERROR, CX_ST_SERIALIZATION_ERROR, CX_ST_VALIDATION_ERROR", ""],
      ["CX_XSLT_EXCEPTION 하위", "CX_XSLT_ABAP_CALL_ERROR, CX_XSLT_DESERIALIZATION_ERROR, CX_XSLT_FORMAT_ERROR(asXML 아님), CX_XSLT_RUNTIME_ERROR, CX_XSLT_SERIALIZATION_ERROR", ""],
      ["CX_SY_TRANS_OPTION_ERROR", "잘못된 변환 옵션이나 값이에요(직접 잡을 수 있음).", ""],
      ["CX_SY_STRING_SIZE_TOO_LARGE", "변환 중 문자열이 최대 크기를 넘었어요. CX_TRANSFORMATION_ERROR로 감싸지지 않아서 직접 잡아야 해요.", ""]
    ], ["예외", "뜻", "예"]]
  ],
  n: [
    "이어지는 내용은 [[CALL TRANSFORMATION, 세부 2]]에 있어요."
  ]
},
"CALL TRANSFORMATION, 세부 2": {
  lvl: "심화", pre: ["CALL TRANSFORMATION"],
  g: [
    ["전체 문법 (묶음 6 보충) (이어서)", [
      ["RESULT bn1 = f1 ... | (rtab)", "결과를 받을 ABAP 데이터예요. 동적 표 타입은 abap_trans_resbind_tab. XML·JSON의 이름 대소문자가 정확히 맞아야 해요.", "RESULT carriers = gt_scarr"]
    ], ["부분", "쓸 수 있는 것", "예"]],
    ["OPTIONS 변환 옵션 (값은 c·string, 여러 값은 공백으로) (이어서)", [
      ["xml_header = 'no' | 'without_encoding' | 'full'", "c·string·인터널 테이블로 XML을 쓸 때 XML 헤더를 낼지예요. full(기본)은 encoding까지 써요.", "OPTIONS xml_header = 'no'"]
    ], ["옵션", "뜻", "예"]],
    ["주의 더 보기", [
      ["주의 1", "XSLT는 늘 iXML DOM을 입력으로 쓰고(UCS-2), ST는 sXML로 순서대로 처리해요(UTF). ID는 iXML 객체가 입력·출력일 때만 iXML을 써요.", ""],
      ["주의 2", "역직렬화에서 대응 요소가 없으면 대상 값이 그대로예요. 빈 요소·빈 배열이면 기본·테이블은 초기값, 구조는 그대로예요. 늘 초기화하려면 OPTIONS clear = 'all'을 써요. 키가 중복되는 테이블 줄의 순서는 유지되지 않아요.", ""],
      ["주의 3", "XSLT 파라미터는 <xsl:param name=\"...\" sap:type=\"...\"/>(sap = http://www.sap.com/sapxsl, 타입 string, number, boolean, nodeset, xstring, object(클래스))로 정의해요. 옛 추가 문법 OBJECTS 대신 PARAMETERS를 써요.", ""],
      ["주의 4", "변환 중 부른 ABAP 메서드에서 RAISING에 선언된 예외는 CX_TRANSFORMATION_ERROR로 바뀌고, 선언되지 않은 예외는 CX_SY_NO_HANDLER가 돼서 CX_TRANSFORMATION_ERROR로 잡히지 않아요.", ""],
      ["주의 5", "자세한 내용: [[XSL Transformation (XSLT, 항등 변환 ID)]], [[ST: Simple Transformation 개요·프로그램 구조]], [[asXML (정식 XML 표현, ABAP Serialization XML)]].", ""]
    ]]
  ]
},
"다이나프로 (Dynpro) 기본, 세부": {
  lvl: "심화", pre: ["다이나프로 (Dynpro) 기본"],
  g: [
    ["화면용 ABAP 문장", [
      ["CALL SCREEN / SET SCREEN / LEAVE [TO] SCREEN", "화면 순서를 부르고, 다음 화면을 정하고, 화면을 떠나요.", ""],
      ["SET PF-STATUS / GET PF-STATUS / SET TITLEBAR", "GUI 상태와 제목을 정하거나 읽어요.", ""],
      ["LOOP AT SCREEN / MODIFY SCREEN", "화면 요소 속성을 바꿔요.", ""],
      ["SET CURSOR / GET CURSOR", "커서 위치를 정하거나 읽어요.", ""],
      ["CONTROLS / REFRESH CONTROL / EXIT FROM STEP-LOOP", "테이블 컨트롤·탭스트립을 다뤄요.", ""],
      ["SUPPRESS DIALOG / SET HOLD DATA", "화면 표시를 건너뛰거나 입력값 붙잡기를 켜고 꺼요.", ""]
    ]]
  ]
},
"화면 요소 (Screen Painter 레이아웃), 세부": {
  lvl: "심화", pre: ["화면 요소 (Screen Painter 레이아웃)"],
  g: [
    ["화면 요소 (이어서)", [
      ["그룹 상자 (Frame)", "요소들을 테두리로 묶어 보여 주기만 해요.", ""],
      ["서브스크린 영역", "다른 화면을 넣을 자리예요.", "CALL SUBSCREEN"],
      ["테이블 컨트롤 / 탭스트립 / 커스텀 컨트롤", "표, 탭 페이지, 프런트엔드 컨트롤을 넣는 자리예요.", ""],
      ["상태 아이콘", "프로그램 상태를 아이콘으로 보여 줘요. 그래픽 Screen Painter에서만 만들 수 있어요.", "ICON_CREATE"],
      ["OK 필드", "화면에 보이지 않는 20자 필드로, 기능 코드가 들어가요. 이름을 붙여야 쓸 수 있어요.", "ok_code"]
    ], ["요소", "하는 일", "참고"]]
  ]
}
});
