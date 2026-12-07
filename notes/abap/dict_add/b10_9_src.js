// ===== 원본 전체 묶음 10-9: 원문 페이지 연결, 기존 항목 덧붙이기, 남은 새 항목 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["메시지 시스템 인터페이스 (IF_T100_MESSAGE, IF_T100_DYN_MSG)", "abenmessage_interfaces.htm", "txt", 0,
 "메시지(T100)를 클래스와 연결하는 시스템 인터페이스예요. 주로 예외 클래스의 예외 텍스트에 쓰여요. IF_T100_MESSAGE는 메시지 키와 자리 표시자 속성 이름을 담고, IF_T100_DYN_MSG는 여기에 메시지 유형과 자리 표시자 값 속성을 더해요.",
 "CLASS lcx_flight DEFINITION INHERITING FROM cx_static_check.\n  PUBLIC SECTION.\n    INTERFACES if_t100_dyn_msg.\n    METHODS constructor IMPORTING iv_text TYPE string OPTIONAL.\nENDCLASS.\n\n\" 메시지 유형과 자리 표시자를 한 번에 정해서 예외를 발생시켜요\nRAISE EXCEPTION TYPE lcx_flight\n  MESSAGE e001(zflight) WITH lv_carrid lv_connid.",
 "MESSAGE 문장 자체는 [[MESSAGE]], 예외 텍스트 선택 규칙은 [[가이드라인: 오류 처리 (예외, 어서션, 메시지)]]를 봐요."]
);
Object.assign(DETAIL, {
"메시지 시스템 인터페이스 (IF_T100_MESSAGE, IF_T100_DYN_MSG)": {
 src: ["abenmessage_interfaces.htm", "abenif_t100_message.htm", "abenif_t100_dyn_msg.htm"],
 g: [["IF_T100_MESSAGE", [
   ["T100KEY (SCX_T100KEY 타입 구조체 속성)", "구현 클래스에서 T100의 메시지 하나를 가리켜요. MSGID는 메시지 클래스, MSGNO는 메시지 번호, ATTR1~ATTR4는 자리 표시자에 쓸 구현 클래스 속성의 이름이에요.", ""],
   ["메시지 텍스트 읽기", "IF_T100_MESSAGE는 인터페이스 IF_MESSAGE를 포함해요(단독 인터페이스로 쓰지 않아요). 구현 클래스는 GET_TEXT, GET_LONGTEXT를 CL_MESSAGE_HELPER의 해당 메서드로 구현해서 짧은 텍스트와 긴 텍스트를 돌려줄 수 있어요. MESSAGE oref 문장이나 CL_MESSAGE_HELPER가 T100KEY를 평가해요.", ""],
   ["평가 규칙", "T100에서 MSGID와 MSGNO에 맞는 메시지를 찾아 그 텍스트를 쓰고, 없으면 메시지 클래스와 번호, 자리 표시자 텍스트를 나열한 짧은 텍스트를 만들어요. &1~&4, &(긴 텍스트는 &V1&~&V4&)는 ATTR1~ATTR4가 가리키는 속성의 내용으로 WITH 추가의 규칙에 따라 바뀌어요. 속성이 없거나 변환할 수 없으면 속성 이름 앞뒤에 &를 붙인 글자가 자리 표시자 텍스트가 되고, ATTRn이 초기값이면 해당 자리 표시자도 초기값이에요.", ""]
 ], ["항목", "내용", "참고"]],
 ["IF_T100_DYN_MSG", [
   ["추가되는 속성", "IF_T100_MESSAGE를 포함하면서 메시지 유형 속성 MSGTY와 자리 표시자 속성 MSGV1~MSGV4를 미리 정의해 가져요.", ""],
   ["쓰임", "RAISE EXCEPTION의 MESSAGE 추가나 조건식의 THROW로 클래스 기반 예외를 발생시킬 때 메시지 속성이 예외 클래스의 해당 속성에 자동으로 들어가요. 짧은 형태 USING MESSAGE는 sy-msg... 시스템 필드의 현재 값으로 메시지를 정해서 클래식 예외를 클래스 기반 예외로 바꿀 때 편해요.", ""],
   ["MESSAGE oref", "oref가 IF_T100_DYN_MSG 객체를 가리키면 TYPE 추가를 생략할 수 있고 MSGTY가 메시지 유형으로 쓰여요.", ""]
 ], ["항목", "내용", "참고"]]],
 n: ["IF_T100_MESSAGE는 예외 클래스의 정해진 예외 텍스트용이고 IF_T100_DYN_MSG는 임의 메시지를 예외 클래스에 연결할 수 있게 해요.",
     "전역 예외 클래스는 CX_ROOT가 GET_TEXT, GET_LONGTEXT 구현과 별칭을 이미 갖고 있고, 도구가 T100KEY 채우기와 속성·자리 표시자 매핑(예외 발생 때 쓰는 구조 상수)을 도와줘요. 일반 클래스나 로컬 예외 클래스는 T100KEY 채우기를 직접 프로그래밍하고 GET_TEXT는 재정의하지 말고 인스턴스 생성자를 써요.",
     "자리 표시자 텍스트가 구현 클래스의 속성에서 나오고 그 속성 이름이 T100KEY 성분에 들어 있으니 이중 간접이에요. CL_MESSAGE_HELPER의 GET_LATEST_T100_EXCEPTION 메서드는 PREVIOUS로 이어진 예외 사슬에서 메시지로 예외 텍스트가 정의된 마지막 객체를 돌려줘요. IF_T100_MESSAGE에는 메시지 유형 속성이 없어요."]
},
});

D.push(
["소스 코드 모듈 (인클루드 프로그램, 매크로 삽입)", "abenabap_language_includes.htm", "prog", 0,
 "프로그램 소스를 처리 블록 분해와 별개로 나누는 방법이에요. 인클루드 프로그램은 큰 프로그램을 Repository 객체 여러 개로 나누고, 매크로는 프로그램 안 소스 일부를 재사용해요. 매크로는 이름을 문장의 첫 단어로 써서 삽입해요.",
 "DEFINE add_line.\n  APPEND VALUE #( carrid = &1 connid = &2 ) TO &3.\nEND-OF-DEFINITION.\n\nDATA lt_keys TYPE STANDARD TABLE OF spfli WITH EMPTY KEY.\nadd_line 'LH' '0400' lt_keys.        \" 매크로 삽입 (자리 표시자가 글자 그대로 바뀌어요)",
 "정의와 삽입 문법은 [[DEFINE]], 인클루드 문장은 [[INCLUDE]], 사용 규칙은 [[가이드라인: 모듈화 단위 2 (외부 호출, 프로시저 끝내기, 이벤트 블록, 매크로)]]를 봐요."]
);
Object.assign(DETAIL, {
"소스 코드 모듈 (인클루드 프로그램, 매크로 삽입)": {
 src: ["abenabap_language_includes.htm", "abenabap_language_include.htm", "abenabap_macros.htm", "abapend-of-definition.htm", "abenmacro_include.htm"],
 g: [["인클루드 프로그램과 매크로", [
   ["인클루드 프로그램", "ABAP 소스를 개별 Repository 객체로 나눠요. 프로그램 속성의 프로그램 유형을 include program으로 만들어요. 프로그램 시작 문장이 없어도 되고 컴파일러 없이 단독으로 생성할 수 없어요. INCLUDE 문장으로 컴파일 단위에 포함시켜요. 완전한 문장을 담아야 하고 다른 인클루드를 포함할 수 있지만 자기 자신은 포함하지 못해요. 완전한 처리 블록을 담을 필요는 없어요.", "전역 선언부용 톱 인클루드(top include)가 따로 있어요. 클래스 풀, 함수 풀 같은 마스터 프로그램은 ABAP Workbench가 인클루드로 자동 구성해요."],
   ["매크로", "DEFINE과 END-OF-DEFINITION 사이에 정의하거나 DB 테이블 TRMAC에 저장해요. 이름을 쓰는 것으로 삽입해요. END-OF-DEFINITION은 DEFINE으로 시작한 매크로 정의를 닫아요.", "매크로는 예외적일 때만 써요."],
   ["매크로 삽입 (macro p1 p2 ... .)", "매크로 이름이 ABAP 키워드 자리인 문장의 첫 단어로 있으면 그 내용이 그 위치에 삽입돼요. 매크로 안에는 DEFINE, END-OF-DEFINITION, 프로그램 시작 문장을 뺀 완전한 문장만 들어갈 수 있고 처리 블록 경계에 구속되지 않아요. 자리 표시자 &1~&9에는 ABAP 단어나 오퍼랜드 p1, p2, ...를 차례로 넘기고 글자 그대로 바꿔 넣어요(리터럴 내용 말고는 대문자로 바뀌어요).", "컴파일러는 같은 컴파일 단위의 앞쪽 소스, 쓸 수 있는 타입 풀, DB 테이블 TRMAC 순으로 매크로를 찾아요. 프로그램의 로컬 매크로가 타입 풀의 같은 이름 매크로를 가려요. 매크로는 다른 매크로를 삽입할 수 있지만 자기 자신은 안 돼요."]
 ], ["항목", "내용", "참고"]]],
 n: ["전역 클래스에서는 매크로를 전용 인클루드 프로그램에서 정의하고 찾아요.",
     "매크로 이름으로 TRMAC나 타입 풀에 새 매크로를 정의하지 않아요(가이드라인)."]
},
});

(function(){
const S = {
"REPORT": ["abapreport_list_options.htm"],
"METHOD": ["abapmethod_kernel_module_internal.htm", "abapendmethod.htm"],
"MODULE": ["abapendmodule.htm"],
"DEFINE": ["abapend-of-definition.htm", "abenmacro_include.htm", "abenabap_macros.htm"],
"INCLUDE": ["abenabap_language_includes.htm", "abenabap_language_include.htm"],
"MESSAGE": ["abapmessage_msg.htm", "abapmessage_text.htm", "abapmessage_into.htm", "abenmessage_interfaces.htm"],
"BREAK-POINT": ["abapbreak-point_internal.htm"],
"READ REPORT": ["abapread_report_internal.htm"],
"INSERT REPORT": ["abapinsert_report_internal.htm"],
"READ TEXTPOOL": ["abapread_textpool_internal.htm"],
"INSERT TEXTPOOL": ["abapinsert_textpool_internal.htm"],
"SYNTAX-CHECK": ["abapsyntax-check_error_handling.htm", "abapsyntax-check_internal.htm"]
};
Object.keys(S).forEach(k => { if (DETAIL[k]) DETAIL[k].src = Array.from(new Set((DETAIL[k].src || []).concat(S[k]))); else console.warn('no DETAIL', k); });

function pushG(k, title, rows, head) {
  if (!DETAIL[k]) return;
  const g = [title, rows]; if (head) g.push(head);
  DETAIL[k].g.push(g);
}
function pushN(k, ...ns) { if (DETAIL[k]) DETAIL[k].n = (DETAIL[k].n || []).concat(ns); }

pushG("REPORT", "list_options 세부 (기본 리스트 추가)", [
  ["NO STANDARD PAGE HEADING", "기본 리스트의 표준 페이지 머리말(표준 제목과 열 제목)을 숨기고 sy-wtitl을 N으로 설정해요.", "NEW-PAGE의 NO-TITLE|WITH-TITLE, NO-HEADING|WITH-HEADING으로 리스트를 만들 때 덮어쓸 수 있어요."],
  ["LINE-SIZE width", "기본 리스트와 상세 리스트의 줄 너비를 width 글자로 정하고 sy-linsz에 넣어요. 줄 버퍼의 글자 수와 리스트의 열 수가 이 값이에요. width는 양수로 직접 써야 하고 최대 1023이에요.", "생략하면 현재 다이나프로 창 너비 기준의 표준 너비(sy-linsz는 0)가 쓰이고 최소한 표준 크기 GUI 창만큼은 돼요. SUBMIT의 LINE-SIZE를 덮어쓰고 NEW-PAGE의 LINE-SIZE로 덮어쓸 수 있어요. 타입 풀 SLIST의 상수 SLIST_MAX_LINESIZE가 현재 최대 너비이고, REPORT에서는 쓸 수 없지만 NEW-PAGE에서는 쓸 수 있어요."],
  ["LINE-COUNT page_lines[(footer_lines)]", "기본 리스트의 페이지 길이를 page_lines 줄로 정하고 sy-linct에 넣어요. footer_lines는 END-OF-PAGE 이벤트 블록에서 쓸 페이지 바닥글 줄 수를 예약해요. 둘 다 양수를 직접 써야 해요.", "생략하거나 page_lines가 0 미만 또는 60000 초과이면 페이지 길이는 내부적으로 60000이에요. SUBMIT의 값을 덮어쓰고 NEW-PAGE의 LINE-COUNT로 덮어쓸 수 있어요. 화면 리스트와 스풀 리스트는 기본값을 권해요. 고정 줄 수는 레이아웃이 고정된 양식 같은 리스트에만 의미가 있어요."]
]);
pushN("REPORT", "예: REPORT myreport LINE-COUNT 65(8) LINE-SIZE 132. 는 페이지 길이 65줄(그중 8줄은 바닥글), 줄 너비 132글자예요.");

pushG("MESSAGE", "메시지 지정 방식 (msg와 text, INTO 세부)", [
  ["tn (정적 짧은 형태)", "메시지 유형 t(한 글자)와 번호 n(3자리)을 바로 이어서 써요. 메시지 클래스는 프로그램 시작 문장의 MESSAGE-ID로 정해요.", "MESSAGE i014. (REPORT rep MESSAGE-ID sabapdemos.)"],
  ["tn(id) (정적 긴 형태)", "메시지 클래스를 괄호에 직접 써요. MESSAGE-ID를 덮어쓰고, 괄호 안 이름은 변수 내용이 아니라 그 이름의 메시지 클래스예요.", "MESSAGE i014(sabapdemos)."],
  ["ID mid TYPE mtype NUMBER num (동적 형태)", "메시지 클래스, 유형, 번호를 데이터 객체 내용으로 줘요. mid, mtype은 대문자 문자형이고 num은 길이 3인 n 타입이에요. 잘못된 유형은 잡을 수 없는 예외를 일으켜요.", "MESSAGE ID mid TYPE mtype NUMBER num."],
  ["oref [TYPE mtype]", "IF_T100_MESSAGE를 구현한 클래스의 객체 참조로 메시지를 정해요(함수형 오퍼랜드 위치). WITH와 INTO는 쓸 수 없어요. T100KEY의 MSGID, MSGNO, ATTR1~ATTR4를 평가해요. 유형은 TYPE으로 주거나, 정적으로 IF_T100_DYN_MSG를 알면 MSGTY가 쓰여요.", "[[메시지 시스템 인터페이스 (IF_T100_MESSAGE, IF_T100_DYN_MSG)]]. IF_MESSAGE만 구현한 클래스는 호환성으로 GET_TEXT, GET_LONGTEXT 반환값을 짧은·긴 텍스트로 쓰고 sy-msgid, sy-msgno는 따로 채워지지 않아요."],
  ["text TYPE mtype", "문자열을 메시지의 짧은 텍스트로 보내요(문자형 식 위치, 앞 300글자만). 긴 텍스트는 정의할 수 없고 WITH와 INTO를 쓸 수 없어요.", "sy-msgid, sy-msgno가 특정 값으로 채워지지 않아서 드물게만 써요. any, data 형식 파라미터가 오퍼랜드이면 MESSAGE text 변형으로 처리돼요."],
  ["INTO text", "메시지의 짧은 텍스트를 text에 넣어요. 메시지 유형은 상관없고 프로그램 흐름이 끊기지 않고 메시지 처리도 일어나지 않아요. text는 문자형 변수나 인라인 선언(DATA( ), FINAL( ), string)이에요.", "text 변형이나 oref 변형에는 쓸 수 없어요."]
], ["형태", "내용", "예·참고"]);
pushN("MESSAGE", "메시지를 찾는 순서: 로그온 언어 → AS ABAP의 보조 언어 → 영어예요. 모두 없으면 메시지 유형, 클래스, 번호를 대문자로 콜론(:)으로 이은 글자가 짧은 텍스트가 돼요. MESSAGE의 시스템 필드는 항상 지정한 값으로 채워져요.",
  "메시지 최대 길이는 269이고, T100의 짧은 텍스트(최대 73글자)에 한 글자 자리 표시자 &를 4개까지 둘 수 있고 WITH로 최대 50글자 문자열로 바꿔요. 확장 프로그램 검사가 정적으로 지정한 메시지의 존재를 확인해요.");

pushN("METHOD", "내부용 추가 BY KERNEL MODULE p1 ...은 메서드를 ABAP이 아니라 커널의 모듈로 구현된 커널 메서드로 정의해요(METHOD와 ENDMETHOD 사이에 문장 불가). 애플리케이션 프로그램에서 쓰지 않아요. 전역 클래스에서는 Class Builder 소스 편집기에 직접 써야 하고 메서드 속성에는 나타나지 않아요. ENDMETHOD는 METHOD로 시작한 메서드 구현을 닫아요.");
pushN("MODULE", "ENDMODULE은 MODULE로 시작한 모듈 정의를 닫는 문장이에요.");
pushN("BREAK-POINT", "내부용 추가 AT NEXT APPLICATION STATEMENT는 log_text 뒤에 쓸 수 있고 ID와는 같이 못 써요. 이름이 %_로 시작하는 시스템 프로그램·모듈·서브루틴·함수 모듈에서만 쓸모가 있어요. 시스템 디버깅이 꺼져 있으면 그 컨텍스트 밖의 다음 문장에서 멈추고, 켜져 있으면 BREAK-POINT에서 멈춰요. 이 추가 없이 시스템 디버깅이 꺼져 있으면 그 컨텍스트의 BREAK-POINT는 무시돼요. 애플리케이션 프로그램에서 쓰지 않아요.");
const stateNote = "내부용 추가 STATE state는 활성 버전(A)과 비활성 버전(I) 중 어느 쪽을 쓸지 정해요(리터럴이면 정적으로 검사). 생략하면 활성 버전이거나 현재 사용자 작업 목록의 비활성 버전이에요(작업 목록은 RS_WORKING_AREA_PREPARE 같은 함수 모듈로 먼저 준비해야 하고 안 하면 활성 버전). A, I가 아닌 값은 잡을 수 없는 예외(런타임 오류 INSERT_REPORT_ILLEGAL_STATE)이고, 비활성 버전이 없으면 sy-subrc 4예요. 애플리케이션 프로그램에서 쓰지 않아요.";
pushN("READ REPORT", stateNote);
pushN("READ TEXTPOOL", stateNote);
pushN("INSERT TEXTPOOL", stateNote);
pushN("INSERT REPORT", stateNote, "INSERT REPORT의 내부용 추가 EXTENSION TYPE exttype은 프로그램 이름 prog의 31~35번째 글자(접미사 1)를 타입 풀 SREXT의 상수와 비교하고 36~40번째(접미사 2)는 공백이어야 해요. APPENDAGE TYPE apptype은 36~40번째 글자(접미사 2)를 SREXT 상수와 비교하고 31~35번째도 SREXT 상수여야 해요. 두 추가는 같이 쓸 수 없어요. OBJECT KEY key는 패키지 검사에서 프로그램이 속한 TADIR 항목을 정해요(PAK_OBJECT_KEY_CHARONLY 타입, Web Dynpro ABAP 같은 프레임워크가 만든 프로그램은 자기 TADIR 항목이 없어서 필요해요).");
pushG("SYNTAX-CHECK", "오류 분석 추가 (error_handling)와 내부용 추가", [
  ["INCLUDE incl", "itab 소스에 포함된 인클루드 중 첫 구문 오류가 있는 인클루드 이름을 incl(문자형)에 넣어요.", ""],
  ["OFFSET off", "첫 오류 토큰의 줄 안 오프셋을 off(타입 i)에 넣어요.", ""],
  ["MESSAGE-ID mid", "첫 오류 메시지가 DB 테이블 TRMSG에 있는 키를 mid에 넣어요. TRMSG 키는 SPRAS(길이 1), KEYWORD(길이 20), MSGNUMBER(4자리, 앞 3자리가 ID이고 4번째가 공백이나 여러 줄 메시지의 부분 글자)예요. mid는 DDIC 타입 TRMSG_KEY여야 해요(MSGNUMBER 길이 3).", ""],
  ["내부용: SHORTDUMP-ID sid, TRACE-TABLE trt, REPLACING incl, FRAME ENTRY dir, ID id TABLE idt, FILTER flt", "애플리케이션 프로그램에서 쓰지 않아요. 런타임 오류가 나면 sid에 최대 30자 단축 덤프 키가 들어가요. TRACE-TABLE은 SYNTAX-TRACE ON/OFF가 제어하는 추적 출력을 표준 테이블에 저장해요. FRAME ENTRY는 프로그램 속성을 TRDIR 구조체에서 가져와요. ID id TABLE idt는 id에 따라 정보를 idt에 써요(MSG 경고, CORR 수정 제안, ERR 오류 메시지 등. ERR에서 전체 소스를 처리하지 못하면 sy-subrc가 4 대신 6). FILTER flt는 SYNT_FILTER 값(예: SYNT_FILTER_INTERFACE, SYNT_FILTER_MCALL)에 해당하는 문장만 검사해요.", ""]
]);
})();
