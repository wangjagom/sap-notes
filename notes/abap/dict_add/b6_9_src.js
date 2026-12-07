// 묶음 6 원문 페이지 연결: 기존 항목에 하위 원문 페이지를 달고, 빠진 옵션·주의만 덧붙여요(바꾸기·지우기 없음).
(function(){
const S = {
"RECEIVE": [
"abapreceive_para.htm"
],
"CALL TRANSFORMATION": [
"abapcall_transformation_options.htm"
],
"CREATE OBJECT, OLE": [
"abenole2.htm"
]
};
Object.keys(S).forEach(k => { if (DETAIL[k]) DETAIL[k].src = Array.from(new Set((DETAIL[k].src || []).concat(S[k]))); else console.warn('no DETAIL', k); });

const addG = (k, g) => { if (DETAIL[k]) { DETAIL[k].g = DETAIL[k].g || []; DETAIL[k].g.push(g); } };
const addN = (k, list) => { if (DETAIL[k]) { DETAIL[k].n = DETAIL[k].n || []; list.forEach(t => DETAIL[k].n.push(t)); } };

// ----- RECEIVE -----
addG("RECEIVE", ["추가 문법·파라미터 (묶음 6 보충)", [
  ["KEEPING TASK", "aRFC 연결과 RFC 세션을 남겨요. 같은 작업 ID로 다시 부르면 같은 함수 그룹 전역 데이터를 써요. DESTINATION은 다시 써도 되고 안 써도 되지만, DESTINATION IN GROUP은 다시 쓸 수 없어요.", "RECEIVE RESULTS FROM FUNCTION 'Z_F' KEEPING TASK ..."],
  ["IMPORTING / TABLES / CHANGING", "원격 함수의 결과를 콜백의 실제 파라미터로 받아요. CHANGING·TABLES도 여기서는 받기만 해요.", ""],
  ["EXCEPTIONS ... system_failure [MESSAGE m], communication_failure [MESSAGE m], OTHERS", "원격 함수의 클래식 예외와 RFC 예외를 받아요. 예외가 없으면 sy-subrc = 0이에요.", ""]
], ["옵션", "하는 일", "예"]]);
addN("RECEIVE", [
  "RECEIVE는 [[CALL FUNCTION STARTING NEW TASK]]의 콜백(CALLING meth / PERFORMING subr ON END OF TASK) 안에서 써요. 콜백에 RECEIVE가 없으면 KEEPING TASK를 쓴 것처럼 연결이 남아요. 프로그래밍 오류로 봐요.",
  "RECEIVE를 실행하기 전에 데이터를 받으려고 Work Process가 바뀌어요. 그래서 업데이트 중이 아니면 DB 커밋이 일어나요.",
  "KEEPING TASK는 그 RFC 세션이 다음 호출에 꼭 필요할 때만 써요.",
  "CALL FUNCTION과 RECEIVE의 EXCEPTIONS는 지금 따로 동작하지만, 앞으로 클래스 기반 예외가 들어오면 바뀌어요. 두 곳에서 똑같이 쓰는 것이 좋아요."
]);

// ----- CALL TRANSFORMATION -----
addG("CALL TRANSFORMATION", ["전체 문법 (묶음 6 보충)", [
  ["ID | trans | (name)", "항등 변환, 정적 이름, 괄호 안 대문자 이름(동적). 동적 이름이 없으면 CX_INVALID_TRANSFORMATION이에요.", "CALL TRANSFORMATION (lv_trafo) ..."],
  ["PARAMETERS p1 = e1 ... | (ptab)", "XSLT·ST 파라미터에 값을 줘요. 기본 데이터와 객체 참조를 넘길 수 있어요. 동적 표 타입: abap_trans_parmbind_tab(문자열), abap_trans_objbind_tab(객체 참조, XSLT), abap_trans_parm_obj_bind_tab(데이터 참조, XSLT).", "PARAMETERS mode = 'L'"],
  ["OPTIONS ...", "변환 옵션이에요(아래 표).", "OPTIONS clear = 'all'"],
  ["SOURCE XML src_xml", "string·글자형 표(XML 1.0, JSON), xstring·바이트형 표(XML 1.0, Binary XML, JSON), IF_IXML_ISTREAM·IF_IXML_NODE(XSLT만), IF_SXML_READER·CL_SXML_READER(XOP·JSON Reader 포함)", "SOURCE XML lv_xml"],
  ["SOURCE bn1 = e1 ... | (stab)", "변환할 ABAP 데이터예요. 동적 표 타입은 abap_trans_srcbind_tab. 정적 이름은 XML·JSON에서 대문자가 돼요.", "SOURCE carriers = lt_scarr"],
  ["RESULT XML rslt_xml", "string·글자형 표(XML 1.0, 앞에 BOM), xstring·바이트형 표(UTF-8, BOM 없음), DATA( )·FINAL( ) 인라인(xstring), IF_IXML_OSTREAM·IF_IXML_DOCUMENT(XSLT만), IF_SXML_WRITER·CL_SXML_WRITER(Binary, XOP, JSON Writer 포함)", "RESULT XML DATA(lv_xml)"],
  ["RESULT bn1 = f1 ... | (rtab)", "결과를 받을 ABAP 데이터예요. 동적 표 타입은 abap_trans_resbind_tab. XML·JSON의 이름 대소문자가 정확히 맞아야 해요.", "RESULT carriers = lt_scarr"]
], ["부분", "쓸 수 있는 것", "예"]]);
addG("CALL TRANSFORMATION", ["OPTIONS 변환 옵션 (값은 c·string, 여러 값은 공백으로)", [
  ["clear = 'all' | 'supplied' | 'none'", "역직렬화 전에 RESULT 대상을 초기화할지예요. all(권장): 모두. supplied: ST는 루트 노드가 있는 대상, XSLT는 XML에 루트 노드가 있는 대상. none(기본): 인터널 테이블 말고는 초기화 안 해요.", "OPTIONS clear = 'all'"],
  ["data_refs = 'no' | 'heap' | 'heap-or-error' | 'heap-or-create' | 'embedded'", "데이터 참조를 내보내는 방법이에요. no는 ST 기본. heap은 XSLT 기본(asx:heap / %heap, 스택 참조는 안 나옴). heap-or-error는 스택 참조면 CX_REFERENCE_NOT_SERIALIZABLE. heap-or-create는 스택 참조도 heap처럼. embedded는 참조 자리에 바로 넣지만 역직렬화할 수 없어요. no 외는 XSLT만.", ""],
  ["initial_components = 'include' | 'suppress_boxed' | 'suppress'", "초기값 구조 성분을 내보낼지예요. suppress_boxed(기본)는 boxed 성분만 생략해요.", "OPTIONS initial_components = 'suppress'"],
  ["technical_types = 'error' | 'ignore'", "이름 없는(기술 이름만 있는) 동적 타입의 데이터 참조를 직렬화할 때예요. error(기본)는 CX_REFERENCE_NOT_SERIALIZABLE, ignore는 무시. XSLT만.", ""],
  ["value_handling = 'default' | 'move' | 'accept_data_loss' | 'accept_decimals_loss' | 'reject_illegal_characters'", "기본 값 변환 허용 범위예요. default: n의 잘못된 값이면 CX_SY_CONVERSION_NO_NUMBER. move(직렬화만): n 값을 그대로 씀. accept_data_loss(역직렬화만): c·x는 오른쪽, n은 왼쪽을 잘라요. accept_decimals_loss(역직렬화만): p 소수 자리에 맞춰 반올림. reject_illegal_characters(역직렬화만): 인코딩·코드 페이지에 맞지 않는 글자면 CX_SY_CONVERSION_CODEPAGE.", ""],
  ["exceptions = 'resumable'", "ST 역직렬화에서 CX_ST_DESERIALIZATION_ERROR를 재개 가능 예외로 일으켜요. CATCH BEFORE UNWIND로 잡으면 대상 필드는 초기값이 되고 RESULT_REF_FOR_RESUME가 그 필드를 가리켜요. 값을 바꾼 뒤 RESUME으로 이어 가요.", ""],
  ["xml_header = 'no' | 'without_encoding' | 'full'", "c·string·인터널 테이블로 XML을 쓸 때 XML 헤더를 낼지예요. full(기본)은 encoding까지 써요.", "OPTIONS xml_header = 'no'"]
], ["옵션", "뜻", "예"]]);
addG("CALL TRANSFORMATION", ["예외", [
  ["CX_TRANSFORMATION_ERROR", "모든 변환 예외의 상위 클래스예요. 하위는 CX_ST_ERROR(ST)와 CX_XSLT_EXCEPTION(XSLT). PREVIOUS에 원래 예외가 있어요.", "CATCH cx_transformation_error INTO DATA(lx)."],
  ["CX_ST_ERROR 하위", "CX_ST_CALL_ERROR, CX_ST_CALL_METHOD_ERROR, CX_ST_CONDITION, CX_ST_CONSTRAINT_ERROR, CX_ST_DESERIALIZATION_ERROR, CX_ST_FORMAT_ERROR, CX_ST_INVALID_XML, CX_ST_MATCH, CX_ST_REF_ACCESS, CX_ST_RUNTIME_ERROR, CX_ST_SERIALIZATION_ERROR, CX_ST_VALIDATION_ERROR", ""],
  ["CX_XSLT_EXCEPTION 하위", "CX_XSLT_ABAP_CALL_ERROR, CX_XSLT_DESERIALIZATION_ERROR, CX_XSLT_FORMAT_ERROR(asXML 아님), CX_XSLT_RUNTIME_ERROR, CX_XSLT_SERIALIZATION_ERROR", ""],
  ["CX_SY_TRANS_OPTION_ERROR", "잘못된 변환 옵션이나 값이에요(직접 잡을 수 있음).", ""],
  ["CX_SY_STRING_SIZE_TOO_LARGE", "변환 중 문자열이 최대 크기를 넘었어요. CX_TRANSFORMATION_ERROR로 감싸지지 않아서 직접 잡아야 해요.", ""]
], ["예외", "뜻", "예"]]);
addN("CALL TRANSFORMATION", [
  "변환 종류: XML → XML(XSLT만), XML → ABAP, ABAP → XML(XSLT·ST), ABAP → ABAP(XSLT만). JSON은 JSON-XML을 거쳐 XML과 같은 모든 변환이 돼요([[ABAP과 JSON (JSON-XML, asJSON)]]).",
  "XML을 쓸 때 < > & \" '는 자동으로 XML 표기가 되고, 읽을 때 원래 글자로 돌아와요. 그래서 결과에 escape( )를 따로 쓰면 오히려 틀려요. 예외: XSLT로 JavaScript가 든 HTML을 만들 때는 XSS를 막는 처리를 변환 안에서 해야 해요. JSON을 쓸 때 특수 문자 앞에 \\가 자동으로 붙어요.",
  "XSLT는 늘 iXML DOM을 입력으로 쓰고(UCS-2), ST는 sXML로 순서대로 처리해요(UTF). ID는 iXML 객체가 입력·출력일 때만 iXML을 써요.",
  "역직렬화에서 대응 요소가 없으면 대상 값이 그대로예요. 빈 요소·빈 배열이면 기본·테이블은 초기값, 구조는 그대로예요. 늘 초기화하려면 OPTIONS clear = 'all'을 써요. 키가 중복되는 테이블 줄의 순서는 유지되지 않아요.",
  "XSLT 파라미터는 <xsl:param name=\"...\" sap:type=\"...\"/>(sap = http://www.sap.com/sapxsl, 타입 string, number, boolean, nodeset, xstring, object(클래스))로 정의해요. 옛 추가 문법 OBJECTS 대신 PARAMETERS를 써요.",
  "변환 중 부른 ABAP 메서드에서 RAISING에 선언된 예외는 CX_TRANSFORMATION_ERROR로 바뀌고, 선언되지 않은 예외는 CX_SY_NO_HANDLER가 돼서 CX_TRANSFORMATION_ERROR로 잡히지 않아요.",
  "자세한 내용: [[XSL Transformation (XSLT, 항등 변환 ID)]], [[ST: Simple Transformation 개요·프로그램 구조]], [[asXML (정식 XML 표현, ABAP Serialization XML)]]."
]);

// ----- OLE -----
const OLE_RC = ["sy-subrc (OLE 공통)", [
  ["0", "성공했어요.", ""],
  ["1", "SAP GUI와 통신 오류예요.", ""],
  ["2", "SAP GUI에서 함수 호출 오류예요(CALL METHOD는 메서드 호출 오류).", ""],
  ["3", "CREATE OBJECT: 프레젠테이션 쪽 메모리 문제 / 그 밖: 속성 설정 오류예요.", ""],
  ["4", "속성 읽기 오류예요(CALL METHOD, GET·SET PROPERTY).", ""]
], ["값", "뜻", ""]];
addG("CREATE OBJECT, OLE", ["추가 문법 (묶음 6 보충)", [
  ["NO FLUSH", "요청을 자동화 버퍼에 모아 두었다가 함수 모듈 FLUSH, FREE OBJECT, 또는 화면 바뀜 때 한꺼번에 프레젠테이션 쪽으로 보내요(비동기 실행). 없으면 자동화 명령이 아닌 다음 ABAP 문장에서 바로 보내요.", "CREATE OBJECT lo_app 'Excel.Application' NO FLUSH."],
  ["QUEUE-ONLY", "flush 때 CALL METHOD의 반환값을 rc에 쓰지 않아요. 이때 버퍼에는 QUEUE-ONLY를 붙인 CREATE OBJECT, CALL METHOD, GET PROPERTY만 있을 수 있어요.", ""],
  ["ole 타입", "정확히 타입 그룹 OLE2의 ole2_object여야 해요. 그걸 참조해 만든 다른 타입은 안 돼요.", "DATA lo_app TYPE ole2_object."]
], ["옵션", "하는 일", "예"]]);
addG("CREATE OBJECT, OLE", OLE_RC);
addN("CREATE OBJECT, OLE", [
  "ABAP OLE 자동화 명령 묶음은 CREATE OBJECT, CALL METHOD, GET PROPERTY, SET PROPERTY, FREE OBJECT예요(ABAP Objects의 같은 이름 문장과 다른 것). Windows 자동화 객체만 지원하고, 쓸 수 있는 클래스는 SOLE로 관리하는 테이블 TOLE에 있어요.",
  "명령은 바로 가지 않고 자동화 큐에 모였다가 flush 때 SAP GUI로 넘어가요. 디버거에서는 넘어간 뒤에야 각 명령의 결과를 볼 수 있어요.",
  "TOLE의 AUTH_CHK가 X인 클래스는 자동으로 권한 검사를 해요(함수 모듈 AUTHORITY_CHECK_OLE로 확인).",
  "만든 객체는 꼭 [[FREE OBJECT, OLE]]로 풀어야 메모리 부족이나 대상 앱 비정상 종료를 막을 수 있어요.",
  "SAP Desktop Office Integration(DOI)이나 Control Framework(CFW)가 감싸는 앱이면 그쪽을 쓰고, 이 명령은 그런 감싸기가 없는 앱에만 써요."
]);
addG("CALL METHOD, OLE", ["추가 문법 (묶음 6 보충)", [
  ["= rc", "반환값을 받아요. 메서드에 따라 길이 8 글자형이나 ole2_object(객체를 받을 때)예요.", "CALL METHOD OF lo_app 'Workbooks' = lo_wbs."],
  ["EXPORTING p1 = f1 ...", "자동화 메서드의 입력 파라미터에 값을 줘요. 값의 타입은 메서드가 요구하는 대로예요.", "EXPORTING #1 = lv_file"],
  ["NO FLUSH / QUEUE-ONLY", "CREATE OBJECT, OLE와 같아요.", ""]
], ["옵션", "하는 일", "예"]]);
addG("CALL METHOD, OLE", OLE_RC);
addG("GET PROPERTY", ["추가 문법 (묶음 6 보충)", [
  ["GET PROPERTY OF ole prop = dobj", "자동화 객체 속성 prop 값을 dobj에 넣어요. dobj 타입은 속성에 맞춰요(예: Excel Visible은 i).", "GET PROPERTY OF lo_app 'Visible' = lv_vis."],
  ["EXPORTING p1 = f1 ...", "속성에 필요한 파라미터를 줘요.", ""],
  ["NO FLUSH / QUEUE-ONLY", "CREATE OBJECT, OLE와 같아요.", ""]
], ["옵션", "하는 일", "예"]]);
addG("GET PROPERTY", OLE_RC);
addG("SET PROPERTY, OLE", ["추가 문법 (묶음 6 보충)", [
  ["SET PROPERTY OF ole prop = dobj", "자동화 객체 속성 prop을 dobj 값으로 바꿔요.", "SET PROPERTY OF lo_app 'Visible' = 1."],
  ["EXPORTING p1 = f1 ...", "속성에 필요한 파라미터를 줘요.", ""],
  ["NO FLUSH", "CREATE OBJECT, OLE와 같아요. QUEUE-ONLY는 없어요.", ""]
], ["옵션", "하는 일", "예"]]);
addG("SET PROPERTY, OLE", OLE_RC);
addG("FREE OBJECT, OLE", ["추가 문법 (묶음 6 보충)", [
  ["FREE OBJECT ole [NO FLUSH]", "AS 인스턴스 쪽 객체 메모리를 풀어요. 객체는 자동화 서버에 남지만 ABAP에서는 더 못 써요. FREE OBJECT가 넘어갈 때 NO FLUSH로 모은 큐 전체가 함께 넘어가요.", "FREE OBJECT lo_app."],
  ["sy-subrc", "0 성공, 1 SAP GUI 통신 오류, 2 SAP GUI 함수 호출 오류", ""]
], ["옵션", "하는 일", "예"]]);
})();
