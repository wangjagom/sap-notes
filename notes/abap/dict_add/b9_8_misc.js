// ===== 원본 전체 묶음 9: 옛 문법 (8) RAP·화면·리스트·텍스트 환경·편집·통신 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
{
const H9 = ['옛 형태', '설명', '지금 쓰는 형태'];
D.push(
["ABP 핸들러 메서드 옛 선언 (FOR BEHAVIOR 등)","abapmethods_for_behavior.htm","rap",1,"ABAP behavior pool의 핸들러 클래스에서 쓰던 옛 메서드 선언이에요. METHODS read|modify|lock FOR BEHAVIOR ... 는 이름이 read, modify, lock으로 고정돼 있었어요. FOR DETERMINATION, FOR VALIDATION과 METHODS ... FOR EVENT ... FOR ...도 옛 선언이에요.","METHODS modify FOR BEHAVIOR IMPORTING roots FOR CREATE zi_flight.\nMETHODS read   FOR BEHAVIOR IMPORTING keys FOR READ zi_flight RESULT result.","METHODS create FOR MODIFY IMPORTING entities FOR CREATE flight.\nMETHODS read FOR READ IMPORTING keys FOR READ flight RESULT result.\nMETHODS lock FOR LOCK ...\nMETHODS ... FOR ENTITY EVENT ... FOR ..."],
["GET FEATURES (옛 EML)","abeneml_get_features.htm","rap",1,"RAP BO의 기능 제어(feature control) 정보를 읽는 옛 EML 문장이에요. 전역 기능 제어, 인스턴스 기능 제어, 정적 기능 제어를 조회해요. 짧은 형태(ENTITY), 긴 형태(OF ... ENTITY ...), 동적 형태(OPERATIONS)가 있고 GLOBAL FEATURES 변형도 있어요. GET PERMISSIONS로 대체해요.","GET FEATURES ENTITY zi_flight\n  FROM gt_keys REQUEST gs_req\n  RESULT DATA(gt_result).","GET PERMISSIONS ENTITY zi_flight ... (BDEF를 권장 표기 strict로 쓰면 GET FEATURES는 못 쓰고 GET PERMISSIONS만 가능해요)"],
["BDEF 파생 타입 FOR LOCK (옛)","abapderived_types_obsolete.htm","rap",1,"TYPE TABLE FOR LOCK bdef, TYPE STRUCTURE FOR LOCK bdef 형태의 옛 BDEF 파생 타입이에요. ABAP EML 문장 SET LOCKS에서 잠글 RAP BO 인스턴스를 정하는 데 썼어요. TYPE TABLE FOR KEY OF와 사실상 같아요.","DATA gt_lock TYPE TABLE FOR LOCK zi_flight.","DATA gt_lock TYPE TABLE FOR KEY OF zi_flight."],
["dynpro SELECT (옛 흐름 로직)","dynpselect.htm","dyn",1,"다이나프로 흐름 로직에서 SELECT를 단독으로 쓰던 옛 문장이에요. WHENEVER [NOT] FOUND SEND { ERRORMESSAGE | WARNING } [num [WITH p1 ...]]로 결과가 있거나 없을 때 메시지를 보내요. 테이블 버퍼링이 켜져 있으면 적용돼요.","PROCESS AFTER INPUT.\n  SELECT * FROM spfli WHERE carrid = carrier AND connid = connect\n    INTO wa WHENEVER NOT FOUND SEND ERRORMESSAGE 4.","ABAP 프로그램의 PAI 모듈에서 SELECT SINGLE ... INTO @DATA(...)로 읽고 MESSAGE로 알려요."],
["dynpro FIELD VALUES, FIELD SELECT (옛)","dynpfield_value_select.htm","dyn",1,"PAI의 FIELD 문장에 붙이는 옛 입력 검사 옵션이에요. VALUES는 다이나프로 필드를 값 목록과 비교하고, SELECT는 DB 테이블에서 해당하는 줄을 찾아요. 자동 입력 검사 뒤, ABAP 프로그램의 사용자 정의 검사 앞에서 실행돼요.","PROCESS AFTER INPUT.\n  FIELD carrier VALUES ('AA', NOT 'BA', BETWEEN 'QF' AND 'UA').\n  FIELD connect SELECT * FROM spfli WHERE carrid = carrier AND connid = connect\n    WHENEVER NOT FOUND SEND ERRORMESSAGE 4.","ABAP 프로그램의 PAI 모듈에서 검사해요: MODULE check_input. 안에서 IF, SELECT, MESSAGE 사용"],
["dynpro CALL CUSTOMER SUBSCREEN","dynpcall_customer_subscreen.htm","enh",1,"CALL SUBSCREEN과 같은데, 트랜잭션 CMOD에서 개선으로 활성화한 경우에만 서브스크린 dynpro가 포함돼요. 프로그램 이름은 SAPLX로 시작하는 리터럴이어야 해요(서브스크린 dynpro가 X로 시작하는 함수 그룹의 구성 요소).","CALL CUSTOMER SUBSCREEN sub_area INCLUDING 'SAPLXFLT' '0100'.","ABAP Enhancement Framework(BAdI 등)를 써요."],
["dynpro LOOP, Step Loop (옛)","dynploop_obsolete.htm","dyn",1,"테이블 컨트롤과 연결되지 않은 다이나프로 흐름 로직의 LOOP예요. 스텝 루프의 그룹마다 반복해서 처리해요. LOOP.(내부 테이블 없음), LOOP AT itab CURSOR top_line [INTO wa] [FROM n1] [TO n2].(내부 테이블 연동) 두 가지예요. 테이블 컨트롤과 쓰는 WITH CONTROL 모양만 쓰라고 해요.","PROCESS BEFORE OUTPUT.\n  LOOP AT gt_itab CURSOR gv_top INTO gs_wa.\n  ENDLOOP.","LOOP AT itab WITH CONTROL tc CURSOR tc-current_line. (테이블 컨트롤)"],
["LOOP AT SCREEN, MODIFY SCREEN 짧은 형태","abenloop_at_screen_obsolete.htm","dyn",1,"내장 구조 screen(또는 현재 문맥에서 선언한 이름 screen의 SCREEN 타입 구조)을 암묵적 작업 영역으로 쓰는 짧은 형태예요.","LOOP AT SCREEN.\n  screen-active = 0.\n  MODIFY SCREEN.\nENDLOOP.","DATA gs_screen TYPE screen.\nLOOP AT SCREEN INTO gs_screen.\n  gs_screen-active = 0.\n  MODIFY SCREEN FROM gs_screen.\nENDLOOP."],
["PARAMETER (옛 철자)","abapparameter.htm","sel",1,"PARAMETERS의 옛 철자예요. 같은 문장이에요.","PARAMETER pa_carrid TYPE s_carr_id.","PARAMETERS pa_carrid TYPE s_carr_id."],
["NEW-PAGE PRINT ON, SUBMIT TO SAP-SPOOL 옛 스풀 옵션","abapnew-page_print_obsolete.htm","list",1,"스풀 파라미터를 하나씩 따로 넘기던 옛 옵션들이에요(COPIES, DESTINATION, LAYOUT, LINE-COUNT, LINE-SIZE, LIST NAME 등). 한 옵션이 파라미터 하나만 넘겨서 일관성을 보장할 수 없어요. 함수 모듈 GET_PRINT_PARAMETERS의 입력 매개변수에 값을 주고 [SPOOL] PARAMETERS, ARCHIVE PARAMETERS로 넘겨요.","NEW-PAGE PRINT ON COPIES 2 DESTINATION 'LP01' LIST NAME 'Z_REP' NO DIALOG.","CALL FUNCTION 'GET_PRINT_PARAMETERS' EXPORTING copies = 2 destination = 'LP01' list_name = 'Z_REP' IMPORTING out_parameters = gs_pri.\nNEW-PAGE PRINT ON PARAMETERS gs_pri NO DIALOG."],
["PRINT-CONTROL, formats (옛)","abapprint-control_obsolete.htm","list",1,"스풀 리스트의 일정 영역에 인쇄 서식을 정하는 옛 PRINT-CONTROL이에요. NEW-PAGE PRINT ON, SUBMIT TO SAP-SPOOL, 선택 화면의 실행 및 인쇄로 만든 스풀 리스트에만 적용돼요. 화면 리스트를 인쇄(PRI)할 때는 안 돼요. LINE line, POSITION col로 시작 위치를 정해요.","PRINT-CONTROL COLOR RED LINE 5 POSITION 1.\nPRINT-CONTROL FUNCTION lv_code.","양식(Form)의 서식 기능을 써요. WRITE, FORMAT으로 되는 서식은 그것을 써요."],
["EDITOR-CALL FOR itab","abapeditor-call_for_itab.htm","test",1,"인터널 테이블의 내용을 텍스트 편집기에 넘겨 시작하는 옛 문장이에요. 줄 타입이 문자형인 표준 테이블이어야 하고 보조 키는 안 돼요. 편집기는 GUI 컨트롤이고 줄 폭이 255 또는 72자예요.","EDITOR-CALL FOR gt_text TITLE 'Edit' BACKUP INTO gt_backup.\nIF sy-subrc = 0. ENDIF.","Control Framework의 클래스 CL_GUI_TEXTEDIT를 써요."],
["SET LOCALE, GET LOCALE 옛 옵션 (COUNTRY, MODIFIER)","abapset_locale_obsolete.htm","txt",1,"SET LOCALE LANGUAGE의 COUNTRY, MODIFIER 옵션과 GET LOCALE의 COUNTRY, MODIFIER 결과예요. 둘 다 구현이 끝나지 않았거나 무시돼서 쓰지 않아요.","SET LOCALE LANGUAGE sy-langu COUNTRY 'KR' MODIFIER 'X'.\nGET LOCALE LANGUAGE gv_lang COUNTRY gv_cntry MODIFIER gv_mod.","SET LOCALE LANGUAGE gv_lang. GET LOCALE LANGUAGE gv_lang. (COUNTRY, MODIFIER 결과는 쓰지 않아요)"],
["INSERT REPORT, UNICODE ENABLING","abapinsert_report_obsolete.htm","test",1,"INSERT REPORT에서 Unicode 검사를 정하던 옛 옵션이에요. 새 옵션 VERSION과 같은 뜻이라 VERSION이 대신해요. VERSION과 같이 쓸 수 없어요.","INSERT REPORT gv_prog FROM gt_source UNICODE ENABLING 'X'.","INSERT REPORT gv_prog FROM gt_source VERSION '...'."],
["CALL FUNCTION ... IN BACKGROUND TASK (tRFC)","abapcall_function_background_task.htm","ext",1,"원격 지원 함수 모듈을 트랜잭션 방식(tRFC)으로 부르는 옛 문장이에요. 현재 SAP LUW에 호출을 등록해 두었다가 COMMIT WORK 때 등록 순서대로 실행해요. ROLLBACK WORK는 등록을 지워요. bgRFC가 대신해요.","CALL FUNCTION 'Z_REMOTE_FM' IN BACKGROUND TASK DESTINATION 'DEST1' EXPORTING iv_id = 1.\nCOMMIT WORK.","CALL FUNCTION ... IN BACKGROUND UNIT (bgRFC)"],
["WAIT UNTIL (짧은 형태)","abapwait_obsolete.htm","ext",1,"WAIT UNTIL log_exp [UP TO sec SECONDS]. 는 WAIT FOR ASYNCHRONOUS TASKS UNTIL ...와 같아요. 완전한 형태만 써야 비동기 RFC를 기다린다는 뜻이 분명하고 WAIT FOR MESSAGING CHANNELS, WAIT FOR PUSH CHANNELS와 구별돼요.","WAIT UNTIL gv_done = abap_true UP TO 10 SECONDS.","WAIT FOR ASYNCHRONOUS TASKS UNTIL gv_done = abap_true UP TO 10 SECONDS."],
["CALL TRANSFORMATION, OBJECTS","abapcall_transformation_objects.htm","ext",1,"XSL 변환에 ABAP 오브젝트 참조를 외부 오브젝트로 넘겨 그 메서드를 부르게 하는 옛 옵션이에요. 동적으로는 abap_trans_objbind_tab 타입 테이블로 넘겨요. 외부 오브젝트도 매개변수처럼 취급해서 PARAMETERS로 넘겨요.","CALL TRANSFORMATION ztrafo SOURCE root = gs_data OBJECTS o1 = lo_obj RESULT XML gv_xml.","CALL TRANSFORMATION ztrafo SOURCE root = gs_data PARAMETERS o1 = lo_obj RESULT XML gv_xml."],
["COMMUNICATION, comstep","abapcommunication_comstep.htm","ext",1,"CPI-C 통신 단계를 정하는 COMMUNICATION의 옵션이에요. INIT DESTINATION, ALLOCATE, ACCEPT, SEND BUFFER, RECEIVE BUFFER, DEALLOCATE가 있어요.","COMMUNICATION INIT ID gv_id DESTINATION gv_dest.\nCOMMUNICATION ALLOCATE ID gv_id.\nCOMMUNICATION SEND ID gv_id BUFFER gv_buf.","RFC SDK와 RFC 라이브러리를 써요."],
["COMMUNICATION, cpic_options","abapcommunication_options.htm","ext",1,"COMMUNICATION에 더하는 옵션 RETURNCODE, LENGTH, RECEIVED, HOLD예요.","COMMUNICATION RECEIVE ID gv_id BUFFER gv_buf LENGTH gv_len RECEIVED gv_rec RETURNCODE gv_rc HOLD.","RFC SDK와 RFC 라이브러리를 써요."],
["ABAP와 JavaScript (CL_JAVA_SCRIPT)","abenabap_java_script.htm","ext",1,"AS ABAP 커널에 들어 있는 JavaScript 엔진(1.5 버전)을 ABAP에서 쓰는 방식이에요. 서버에서 JavaScript 프로그램을 보통 모드나 디버그 모드로 실행하고 프록시로 스크립트 변수를 ABAP 데이터 오브젝트에 묶어요. 클래스 CL_JAVA_SCRIPT가 그 API예요. 연결 지원이 중단될 예정이라 이 클래스를 더 쓸 수 없어요.","DATA(lo_js) = cl_java_script=>create( ).","쓰지 않아요."],
["MARK (지원 안 함)","abapmark.htm","prog",1,"더 이상 지원하지 않는 언어 요소예요. 동작이 정의돼 있지 않고 문서도 없으며 클래스 안에서는 쓸 수 없어요.","MARK.","쓰지 않아요."]
);

Object.assign(DETAIL, {
"ABP 핸들러 메서드 옛 선언 (FOR BEHAVIOR 등)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["핸들러 클래스의 옛 선언", [
      ["METHODS read FOR BEHAVIOR ...", "이름이 read로 고정된 옛 읽기 핸들러예요.", "METHODS meth FOR READ ..."],
      ["METHODS modify FOR BEHAVIOR ...", "이름이 modify로 고정된 옛 변경 핸들러예요.", "METHODS meth FOR MODIFY ..."],
      ["METHODS lock FOR BEHAVIOR ...", "이름이 lock으로 고정된 옛 잠금 핸들러예요.", "METHODS meth FOR LOCK ..."],
      ["METHODS ... FOR DETERMINATION ... / FOR VALIDATION ...", "옛 선언이에요. 원문에는 대체 선언이 따로 적혀 있지 않았어요.", "FOR DETERMINE, FOR VALIDATE (확인 필요)"],
      ["METHODS ... FOR EVENT ... FOR ...", "옛 이벤트 핸들러 선언이에요.", "METHODS ... FOR ENTITY EVENT ... FOR ..."]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "새 이름 규칙에서는 메서드 이름을 마음대로 정하고, 뜻은 FOR MODIFY, FOR READ, FOR LOCK 옵션이 정해요."
  ],
  chk: [
    "FOR DETERMINATION, FOR VALIDATION의 대체 선언 이름은 원문에 안 나와서 확인하지 못했어요. 지금 RAP 문서의 FOR DETERMINE, FOR VALIDATE로 알고 있지만 서버에서 확인해 주세요."
  ],
  src: [
    "abenrap_obsolete.htm",
    "abenabp_obsolete.htm",
    "abapmethods_for_det_val_obs.htm",
    "abapmethods_for_event_rap_obs.htm"
  ]
},
"GET FEATURES (옛 EML)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["문장 형태", [
      ["GET FEATURES ENTITY bdef FROM keys REQUEST request RESULT result_tab [response_param].", "짧은 형태예요. 엔티티 하나에 대한 정보를 읽어요.", "GET PERMISSIONS ENTITY ..."],
      ["GET GLOBAL FEATURES ENTITY bdef REQUEST request RESULT result_tab.", "짧은 형태의 전역 기능 제어예요.", "GET PERMISSIONS ..."],
      ["GET FEATURES OF bdef ENTITY bdef1 FROM keys REQUEST req RESULT result_tab [ENTITY bdef2 ...] [response_param].", "긴 형태예요. 여러 엔티티를 한 문장에서 물어요.", "GET PERMISSIONS OF ..."],
      ["GET GLOBAL FEATURES OF bdef ENTITY ...", "긴 형태의 전역 기능 제어예요.", ""],
      ["GET FEATURES OPERATIONS features_tab [response_param].  /  GET GLOBAL FEATURES OPERATIONS global_features_tab.", "동적 형태예요. 여러 엔티티의 여러 인스턴스를 한 문장에서 모아 물어요.", "GET PERMISSIONS OPERATIONS ..."]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]],
    ["구문 요소", [
      ["bdef", "RAP BO 루트 엔티티 이름이에요.", ""],
      ["keys", "TYPE TABLE FOR [INSTANCE] FEATURES KEY 타입 인터널 테이블이에요.", ""],
      ["ENTITY bdef1, ENTITY bdef2 ...", "bdef의 composition 트리에 속한 엔티티 이름이에요. 쿼리가 하나 이상 있어야 하고 루트도 넣을 수 있어요. BDEF에 별칭(alias)이 있으면 별칭을 쓰고 전체 이름을 쓰면 경고예요.", ""],
      ["req", "TYPE STRUCTURE FOR [INSTANCE] FEATURES REQUEST 또는 TYPE STRUCTURE FOR GLOBAL FEATURES REQUEST 구조예요.", ""],
      ["result_tab, response_param", "결과 인터널 테이블과 응답 매개변수예요.", ""],
      ["features_tab, global_features_tab", "동적 형태의 인터널 테이블이고 각각 ABP_BEHV_FEATURES_TAB, ABP_BEHV_GLOBAL_PERMISSION_TAB 타입이에요.", ""]
    ], ["구문 요소", "뜻", "비고"]],
    ["기능 제어 종류", [
      ["전역 기능 제어", "특정 사용자 설정이나 비즈니스 범위 같은 외부 요소에 따라 달라지는 제어예요.", ""],
      ["인스턴스 기능 제어", "엔티티 인스턴스의 상태에 따른 검사예요.", ""],
      ["정적 기능 제어", "BDEF에서 readonly로 표시한 필드처럼 접근이 제한된 필드를 정해요.", ""]
    ], ["종류", "뜻", "비고"]]
  ],
  n: [
    "정적 기능 제어는 BDEF에 직접 정의하지만 나머지 정보 조회는 RAP BO 제공자(provider) 구현에서 직접 해야 해요."
  ],
  src: [
    "abeneml_obsolete.htm"
  ]
},
"BDEF 파생 타입 FOR LOCK (옛)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["TYPE ... FOR LOCK", [
      ["[TYPE] { TABLE | STRUCTURE } FOR LOCK bdef", "RAP BO 제공자와 소비자가 소통하는 특수 ABAP 타입이에요. 용도는 EML 문장 SET LOCKS에서 잠글 인스턴스를 정하는 것이고, 컴포넌트는 키(%key는 아님)이며 %is_draft와 %pid는 안 돼요. ADT에서는 요소 정보(F2)에 TYPE TABLE FOR KEY OF로 나타나요.", "TYPE TABLE FOR KEY OF bdef"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  src: [
    "abenrap_le_obsolete.htm"
  ]
},
"dynpro SELECT (옛 흐름 로직)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["문장 모양", [
      ["SELECT * FROM dbtab WHERE col1 = f1 AND col2 = f2 ... INTO wa WHENEVER [NOT] FOUND SEND { ERRORMESSAGE | WARNING } [num [WITH { p1 ... }]].", "다이나프로 흐름 로직에서 단독으로 쓰는 SELECT예요. 효과는 FIELD 문장의 옛 옵션으로 쓸 때와 같아요.", "PAI 모듈의 SELECT ... INTO ..."]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "흐름 로직의 SELECT에는 테이블 버퍼링이 켜져 있으면 적용돼요."
  ],
  src: [
    "abendynpro_obsolet.htm"
  ]
},
"dynpro FIELD VALUES, FIELD SELECT (옛)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["FIELD 문장의 옛 옵션", [
      ["FIELD f VALUES ( [NOT] val1, [NOT] val2, [NOT] BETWEEN vali AND valj ... )", "dynpro 필드 f의 값을 단일 값과 구간과 비교하고 각 비교를 NOT으로 부정할 수 있어요. 비교 값은 작은따옴표로 감싼 대문자여야 하고 값은 DDIC 타입 CHAR나 NUMC의 값 범위 안에 있어야 해요. 비교가 거짓이면 상태 표시줄에 오류가 뜨고 입력 필드가 다시 입력 가능해져요.", "PAI 모듈 안의 IF"],
      ["FIELD f SELECT * FROM dbtab WHERE col1 = f1 AND col2 = f2 ... [INTO wa] WHENEVER [NOT] FOUND SEND { ERRORMESSAGE | WARNING } [num [WITH p1 ... p4]]", "기본 키 필드가 dynpro 필드 f1, f2 ...와 같은 줄을 DB 테이블에서 찾아요. WHERE에서 DB 테이블의 모든 기본 키 필드를 AND와 = 로 써야 해요. NOT 여부에 따라 줄이 없거나 하나만 있을 때 오류나 경고 메시지를 보내고 f 입력 필드를 다시 입력 가능하게 해요. 메시지 클래스는 두 글자이고 프로그램 문장의 MESSAGE-ID 앞 두 글자를 써요. 없으면 표준 메시지예요. 메시지 번호는 숫자 리터럴 num이고 자리 표시자는 p1~p4로 텍스트 리터럴이나 dynpro 필드를 써요. 줄을 찾으면 구조가 같은 테이블 작업 영역 wa에 담을 수 있어요.", "PAI 모듈의 SELECT SINGLE과 MESSAGE"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "이 검사는 자동 입력 검사 뒤, ABAP 프로그램의 사용자 정의 검사 앞에서 일어나요. 지정한 값 목록이나 DB 결과는 ABAP Dictionary의 자동 입력 도움말보다 우선하고, POH와 POV 이벤트가 이것보다 우선해요. VALUES와 SELECT 옵션은 FIELD 문장의 데이터 전달 효과를 바꾸지 않아요.",
    "INTO 없이 쓰는 SELECT는 ABAP SQL의 서브쿼리와 비슷해요. INTO가 있으면 FIELD 없이 흐름 로직의 단독 문장으로 쓸 수 있지만 그것도 옛 방식이고 ABAP 프로그램의 ABAP SQL로 바꿔야 해요.",
    "테이블 버퍼링이 켜져 있으면 적용돼요. 체크 테이블을 쓰는 자동 입력 검사에도 내부적으로 SELECT 옵션이 붙은 FIELD 문장이 만들어져서 체크 테이블 접근에도 버퍼링이 적용돼요."
  ],
  src: [

  ]
},
"dynpro CALL CUSTOMER SUBSCREEN": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["CALL CUSTOMER SUBSCREEN sub_area INCLUDING prog dynnr.", [
      ["동작", "CALL SUBSCREEN과 같지만 CMOD에서 개선으로 활성화한 경우에만 서브스크린 dynpro를 넣어요.", ""],
      ["prog", "리터럴이어야 하고 SAPLX로 시작해야 해요(함수 그룹 이름이 X로 시작).", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "CMOD 방식의 개선은 옛 방식이에요. ABAP Enhancement Framework를 써요."
  ],
  src: [

  ]
},
"dynpro LOOP, Step Loop (옛)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["스텝 루프의 LOOP", [
      ["LOOP.", "AT itab 없이 쓰는 형태예요. 스텝 루프 한 그룹의 dynpro 필드 내용을 반복할 때마다 PBO에서는 ABAP 프로그램의 같은 이름 데이터 오브젝트에서 화면으로, PAI에서는 반대로 옮겨요. DDIC를 참조한 스텝 루프 필드는 ABAP 프로그램에서 TABLES로 선언돼야 하고 아니면 전달되지 않아요.", "테이블 컨트롤 LOOP ... WITH CONTROL"],
      ["LOOP AT itab CURSOR top_line [INTO wa] [FROM n1] [TO n2].", "스텝 루프를 인덱스 테이블 itab과 나란히 처리해요. 그룹마다 한 줄을 처리하고 스크롤 막대가 생기며 스크롤하면 PAI 이벤트가 일어나요. PBO와 PAI 모두에 AT itab이 있어야 스크롤이 맞게 돼요. CURSOR, INTO, FROM, TO는 PBO에만 쓸 수 있어요.", ""],
      ["CURSOR top_line", "PBO에서 어느 줄부터 보여 줄지 정해요. top_line은 ABAP 프로그램의 전역 i 타입 데이터 오브젝트예요. 1이나 n1보다 작으면 1이나 n1로 간주하고 줄 수나 n2보다 크면 스텝 루프를 표시하지 않아요. PAI마다 top_line에 처음 보이는 줄의 인덱스가 들어가요.", ""],
      ["INTO wa", "PBO에서 현재 줄을 담을 작업 영역이에요. 안 쓰면 헤더 라인이 있는 테이블을 써야 해요. wa는 전역 데이터 오브젝트예요.", ""],
      ["sy-stepl, sy-loopc", "반복 안에서 sy-stepl은 맨 위부터 센 그룹 줄 번호, sy-loopc는 화면에 표시된 그룹 줄 수예요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "스텝 루프는 테이블 컨트롤의 전신이고 독립 스텝 루프는 옛 방식이에요. 스텝 루프에는 여러 줄을 차지하는 그룹이 있고, 첫 그룹의 속성이 스텝 루프 전체를 정해요. 화면당 고정 스텝 루프는 여러 개, 가변 크기는 하나만 둘 수 있어요(GUI 창을 세로로 바꾸면 PAI 이벤트). 루프는 중첩할 수 없고 PBO와 PAI 양쪽에 스텝 루프마다 하나씩 있어야 해요. LOOP 안에는 FIELD, MODULE, CHAIN(그리고 옛 SELECT, VALUES)을 쓸 수 있어요.",
    "흐름 로직의 LOOP는 WITH CONTROL 옵션으로 테이블 컨트롤을 연결해서만 쓰는 것이 좋아요."
  ],
  src: [
    "abensteploop.htm"
  ]
},
"LOOP AT SCREEN, MODIFY SCREEN 짧은 형태": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["짧은 형태", [
      ["LOOP AT SCREEN. ... ENDLOOP.", "LOOP AT SCREEN INTO screen과 같아요. 작업 영역 이름은 screen인데 옛 내장 구조거나 현재 문맥에서 선언한 SCREEN 타입 구조 screen이에요.", "LOOP AT SCREEN INTO wa."],
      ["MODIFY SCREEN.", "MODIFY SCREEN FROM screen과 같아요.", "MODIFY SCREEN FROM wa."]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "짧은 형태의 LOOP AT SCREEN은 헤더 라인이 있는 인터널 테이블 LOOP처럼 동작해요. 내장 구조가 헤더 라인 역할을 해요."
  ],
  src: [
    "abenabap_dynpro_obsolet.htm",
    "abenmodify_screen_obsolete.htm"
  ]
},
"PARAMETER (옛 철자)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["철자", [
      ["PARAMETER para ...", "PARAMETERS의 옛 철자예요.", "PARAMETERS para ..."]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  src: [
    "abenselscreen_obsolete.htm"
  ]
},
"NEW-PAGE PRINT ON, SUBMIT TO SAP-SPOOL 옛 스풀 옵션": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["옛 옵션 → GET_PRINT_PARAMETERS 입력 매개변수", [
      ["ARCHIVE MODE arcmode", "ARCHIVE_MODE", ""],
      ["COPIES cop", "COPIES", ""],
      ["COVER PAGE flag (SUBMIT에서만)", "COVER_PAGE", ""],
      ["COVER TEXT text", "LIST_TEXT", ""],
      ["DESTINATION dest", "DESTINATION", ""],
      ["DATASET EXPIRATION days", "EXPIRATION", ""]
    ], ["옛 옵션", "GET_PRINT_PARAMETERS 입력 매개변수", "비고"]]
  ],
  n: [
    "NEW-PAGE PRINT ON이나 SUBMIT ... TO SAP-SPOOL로 스풀 리스트를 만들 때는 스풀 파라미터 창을 보여 주거나 일관된 파라미터 세트를 넘겨야 해요. 그래서 [SPOOL] PARAMETERS, ARCHIVE PARAMETERS 옵션으로 함수 모듈 GET_PRINT_PARAMETERS가 채운 구조를 넘겨요. 이런 파라미터 없이 NEW-PAGE PRINT ON NO DIALOG와 SUBMIT ... TO SAP-SPOOL WITHOUT SPOOL DYNPRO를 쓰면 클래스에서는 문법 오류, 클래스 밖에서는 경고예요.",
    "flag는 한 글자 텍스트 필드이고 공백이면 파라미터를 켜고 다른 글자면 꺼요. KEEP IN SPOOL은 RELEASE와 반대여서 공백이면 함수 모듈에 X를 넘겨요.",
    "나머지 옵션과 주의는 [[NEW-PAGE PRINT ON, SUBMIT TO SAP-SPOOL 옛 스풀 옵션, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenprinting_obsolete.htm"
  ]
},
"PRINT-CONTROL, formats (옛)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["PRINT-CONTROL formats|FUNCTION code [LINE line] [POSITION col].", [
      ["CPI cpi", "인치당 글자 수. 인쇄 제어 코드 CIcpi", ""],
      ["LPI lpi", "인치당 줄 수. 코드 LIlpi", ""],
      ["COLOR BLACK / RED / BLUE / GREEN / YELLOW / PINK", "색. 코드 CO001, CO002, CO003, CO004, CO005, CO006", ""],
      ["FONT font", "글꼴. 코드 FOfont", ""],
      ["LEFT MARGIN left", "왼쪽 여백. 코드 LMleft", ""],
      ["SIZE siz", "글자 크기. 코드 SIsiz", ""]
    ], ["옵션", "뜻 (인쇄 제어 코드)", "비고"]]
  ],
  n: [
    "런타임이 서식을 프린터 독립적인 인쇄 제어 코드로 바꾸고 실제로 인쇄할 때 DB 테이블 TSP03과 T022D로 프린터별 제어 문자로 바꿔요. T022D에 해당 옵션이 없으면 무시돼요.",
    "페이지마다 문장을 실행해야 하고, LINE과 POSITION을 쓰면 출력 문장과의 소스 위치 관계는 상관없어요. 인쇄 제어 코드는 리스트 줄에 쓰이는데 줄은 내부적으로 4092자로 제한돼서 코드가 넘치면 경고 없이 넘친 텍스트와 코드가 잘려요.",
    "일부 경우 무시되는 옛 방식이에요. WRITE, FORMAT, 스풀 대화로 정할 수 없는 서식에만 쓰라고 해요.",
    "나머지 옵션과 주의는 [[PRINT-CONTROL, formats (옛), 세부]]에 모아 뒀어요."
  ],
  src: [

  ]
},
"EDITOR-CALL FOR itab": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["옵션과 sy-subrc", [
      ["EDITOR-CALL FOR itab", "itab(문자형 줄의 표준 테이블, 보조 키 없음)을 편집기에 넘겨요. 줄은 길이 255 또는 72인 c로 바뀌어 전달되고, 저장하고 끝나면 이전 내용을 지우고 편집기의 줄을 위에서부터 itab에 추가해요.", "CL_GUI_TEXTEDIT"],
      ["TITLE title", "문자형 데이터 오브젝트의 앞 50글자를 편집기 제목으로 표시해요.", ""],
      ["DISPLAY-MODE", "표시 모드로 시작해요. 키 조합으로 변경 모드로 바꿀 수 있어요.", ""],
      ["BACKUP INTO jtab", "편집기를 부르기 전에 itab의 내용을 jtab에 담아 둬요. jtab은 아무 테이블 종류나 되고 줄 타입이 호환되거나 변환 가능해야 해요.", ""],
      ["sy-subrc 0", "내용을 바꾸고 저장 기능으로 끝냈어요.", ""],
      ["sy-subrc 2", "저장 기능으로 끝냈는데 바뀐 내용이 없어요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "sy-subrc = 0이 반드시 내용이 바뀌었다는 뜻은 아니라고 원문 예제가 짚어요. BACKUP INTO와 비교해서 바뀐 걸 확인해요.",
    "편집기는 현재 GUI 창의 GUI 컨트롤이고 자체 GUI 상태가 있으며 ABAP 편집기의 일부와 같아요. 줄 폭 설정(255 또는 72자)은 ABAP 편집기에도 적용돼요.",
    "나머지 옵션과 주의는 [[EDITOR-CALL FOR itab, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abentexteditor.htm"
  ]
},
"SET LOCALE, GET LOCALE 옛 옵션 (COUNTRY, MODIFIER)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["COUNTRY, MODIFIER", [
      ["SET LOCALE LANGUAGE lang COUNTRY cntry", "나라별 텍스트 환경을 정하려던 옵션이에요. cntry는 최대 3글자 국가 키예요. 기능이 완전히 구현되지 않아 동작이 정해져 있지 않고, lang이 공백뿐이면 무시돼요. 서식 설정용 SET COUNTRY와 혼동하지 않아요.", "COUNTRY 없이 사용"],
      ["SET LOCALE LANGUAGE lang MODIFIER mod", "한 나라 안에서 한 언어의 다른 로캘(예: 다른 정렬 기준)을 정하려던 옵션이에요. mod는 최대 8글자예요. 구현되지 않아서 무시돼요.", ""],
      ["GET LOCALE LANGUAGE lang COUNTRY cntry MODIFIER mod", "COUNTRY는 현재 텍스트 환경의 국가 키를 읽으려던 것인데 구현이 끝나지 않아 결과가 정해져 있지 않고, SET COUNTRY의 서식 설정을 읽지도 않아요. MODIFIER는 구현되지 않아서 변수 mod를 초기화하기만 해요.", "결과를 쓰지 않아요"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "GET LOCALE는 문법상 이 옵션들을 써야 하지만 결과는 쓰지 말아야 해요."
  ],
  src: [
    "abapget_locale_obsolete.htm",
    "abentext_environment_obsolete.htm"
  ]
},
"INSERT REPORT, UNICODE ENABLING": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["UNICODE ENABLING", [
      ["INSERT REPORT ... UNICODE ENABLING ...", "VERSION과 같은 뜻이에요. VERSION을 쓰면 UNICODE ENABLING은 못 써요.", "INSERT REPORT ... VERSION ..."]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "ABAP 언어 버전이 생기기 전에는 Unicode 검사를 정하는 데만 UNICODE ENABLING을 썼어요. 일반 옵션 VERSION은 다른 버전도 정할 수 있어요."
  ],
  src: [
    "abenprogram_editing_obsolete.htm"
  ]
},
"CALL FUNCTION ... IN BACKGROUND TASK (tRFC)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["tRFC 호출", [
      ["CALL FUNCTION func IN BACKGROUND TASK [AS SEPARATE UNIT] [DESTINATION dest] parameter_list.", "원격 지원 함수 모듈을 RFC 인터페이스로 트랜잭션 방식으로 불러요. dest를 안 쓰면 NONE 목적지예요. 현재 SAP LUW의 함수 이름, 목적지, 실제 매개변수를 DDIC 테이블 ARFCSSTATE, ARFCSDATA에 고유 트랜잭션 ID(TID, 타입 ARFCTID)로 등록하고(SM58에서 보여요) 호출 프로그램은 이어서 실행돼요.", "CALL FUNCTION ... IN BACKGROUND UNIT (bgRFC)"],
      ["COMMIT WORK", "현재 SAP LUW에 등록된 함수 모듈을 등록한 순서대로 시작해요. 목적지에 연결이 안 되면 백그라운드 처리로 프로그램 RSARFCSE가 시작돼서 기본적으로 15분마다 최대 30번 다시 시도해요(SM59에서 바꿀 수 있어요). 그래도 안 되면 ARFCSDATA에 CPICERR 항목으로 남고 ARFCSSTATE의 항목은 기본으로 8일 뒤 지워져요.", ""],
      ["ROLLBACK WORK", "현재 SAP LUW의 이전 등록을 모두 지워요.", ""],
      ["AS SEPARATE UNIT", "함수 모듈을 별도의 RFC 세션에서 실행해서 이전 호출이 함수 그룹의 전역 데이터에 영향을 주지 않아요. 이 옵션으로 등록한 함수 모듈은 각각 TID를 따로 받아요. 옵션이 없으면 같은 목적지로 같은 함수 그룹의 함수 모듈을 여러 번 부를 때 전역 데이터를 함께 써요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "tRFC와 qRFC(큐 있는 RFC)는 bgRFC로 대체돼서 bgRFC를 강력히 권해요. 새 변형 CALL FUNCTION IN BACKGROUND UNIT이 기존 tRFC와 qRFC를 포함하고 확장해요.",
    "함수 모듈 ID_OF_BACKGROUNDTASK로 tRFC 뒤에 현재 SAP LUW의 TID를 알 수 있어요.",
    "다이얼로그 모듈에 tRFC나 qRFC를 등록하고 COMMIT WORK로 시작하지 않으면 호출자의 COMMIT WORK로도 실행되지 않아요.",
    "LUW 안에서 COMMIT WORK와 ROLLBACK WORK를 실행하면 안 되고 암묵적 데이터베이스 커밋도 일어나면 안 돼요. ARFCSSTATE, ARFCSDATA 등록 항목에는 데이터베이스 LUW의 일반 규칙이 적용돼서, 데이터베이스 롤백으로 데이터베이스 LUW가 끝나면 현재 DB LUW의 등록 항목이 모두 지워져요."
  ],
  src: [
    "abenrfc_obsolete.htm",
    "abenextern_obsolete.htm"
  ]
},
"WAIT UNTIL (짧은 형태)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["짧은 형태", [
      ["WAIT UNTIL log_exp [UP TO sec SECONDS].", "WAIT FOR ASYNCHRONOUS TASKS UNTIL logexp [UP TO sec SECONDS]와 같아요.", "WAIT FOR ASYNCHRONOUS TASKS UNTIL log_exp [UP TO sec SECONDS]."]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  src: [
    "abenwait_obsolete.htm"
  ]
},
"CALL TRANSFORMATION, OBJECTS": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["OBJECTS 옵션", [
      ["... OBJECTS { o1 = e1 o2 = e2 ... } | (otab)", "오브젝트 참조 e1, e2를 XSL 변환에 외부 오브젝트 o1, o2로 넘겨 변환 안에서 그 메서드를 불러요. 정적 목록 대신 타입 그룹 ABAP의 abap_trans_objbind_tab 타입 인터널 테이블 otab의 열에 이름과 값 쌍으로 동적으로 넘길 수도 있어요.", "PARAMETERS o1 = e1 ..."]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  src: [
    "abenabap_xml_obsolete.htm"
  ]
},
"COMMUNICATION, comstep": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["연결 단계 (comstep)", [
      ["INIT DESTINATION dest", "프로그램 사이 연결을 초기화해요. dest는 길이 8의 평평한 문자형 데이터 오브젝트이고 DDIC 테이블 TXCOM의 SDEST 열 값이어야 해요. 초기화할 때 권한 오브젝트 S_CPIC를 자동으로 검사해요. 연결 전에 함수 모듈 AUTHORITY_CHECK_CPIC로 검사할 수도 있어요.", ""],
      ["ALLOCATE", "앞의 DESTINATION으로 정한 파트너와 연결하고, 파트너가 프로그램이면 시작 요청도 보내요.", ""],
      ["ACCEPT", "호출된 파트너 프로그램에서 연결을 받아들여요. 인증 뒤 호출된 프로그램은 수신 상태예요.", ""],
      ["SEND BUFFER buf", "파트너에 데이터를 보내요. buf는 평평한 기본 타입이고 32000바이트를 넘으면 안 돼요. SEND로 연 단계 다음에는 RECEIVE 단계가 와야 해요. 정보 손실을 피하려면 문자형 타입만 쓰고 송수신 버퍼의 구조와 길이를 같게 해요.", ""],
      ["RECEIVE BUFFER buf DATAINFO dat STATUSINFO stat", "파트너의 데이터를 받아요. buf 조건은 SEND와 같아요. dat는 데이터를 다 받았는지, stat는 현재 프로그램이 송신/수신 모드 중 어느 쪽인지 알려 줘요. 둘 다 바이트형이고 길이는 4바이트 이상이에요. 값의 인코딩은 include RSCPICDF에 있어요. RECEIVE로 연 단계 다음에는 SEND가 와야 해요.", ""],
      ["DEALLOCATE", "연결을 닫고 메모리 영역을 해제해요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "CPI-C용 SDK는 더 이상 지원하지 않아서 CPI-C 라이브러리와 프로그래밍 문서도 더 제공하지 않아요. 새 프로그램에서는 RFC용 SDK와 라이브러리를 써요. CPI-C API는 당분간 기존 프로그램과 내부 기술 용도로 남아 있어요."
  ],
  src: [
    "abenabap_cpic.htm"
  ]
},
"COMMUNICATION, cpic_options": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["COMMUNICATION 옵션", [
      ["RETURNCODE rc", "모든 통신 단계에 쓸 수 있고 반환 코드를 i 타입 rc에 받아요. 같은 값이 sy-subrc에도 써져요. 값의 뜻은 include RSCPICDF의 데이터 오브젝트와 비교해요.", ""],
      ["LENGTH leng", "SEND와 RECEIVE에서만 쓰고 데이터 버퍼를 길이 leng(i 타입)만큼만 보내거나 받아요.", ""],
      ["RECEIVED rec", "RECEIVE에서만 쓰고 파트너에서 받은 바이트 수를 담아요. 길이 4의 바이트형이어야 해요.", ""],
      ["HOLD", "RECEIVE에서만 쓰고, 데이터를 받는 동안 내부 세션이 바뀌어서 데이터베이스 커서를 잃는 일을 막아요. 현재 작업 프로세스가 모든 데이터를 받을 때까지 기다려요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]],
    ["RETURNCODE 값 (RSCPICDF의 이름)", [
      ["0", "cm_ok", ""],
      ["1", "cm_allocate_failure_no_retry", ""],
      ["2", "cm_allocate_failure_retry", ""],
      ["3", "cm_conversation_type_mismatch", ""],
      ["6", "cm_security_not_valid", ""],
      ["8", "cm_sync_lvl_not_supported_pgm", ""]
    ], ["rc", "RSCPICDF의 이름", "비고"]]
  ],
  n: [
    "나머지 옵션과 주의는 [[COMMUNICATION, cpic_options, 세부]]에 모아 뒀어요."
  ],
  chk: [
    "원문 표에서 반환 코드 16과 18이 같은 이름(cm_program_error_no_trunc)으로 적혀 있어요. 18은 cm_program_error_purging일 수 있지만 확인하지 못했어요."
  ],
  src: [

  ]
},
"ABAP와 JavaScript (CL_JAVA_SCRIPT)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["JavaScript 엔진 연동", [
      ["JS 엔진", "AS ABAP 커널에 통합된 JavaScript 1.5 엔진이에요. 서버 쪽 스크립팅으로 보통 모드나 디버그 모드로 실행해요.", "쓰지 않아요"],
      ["프록시", "스크립트 변수를 ABAP 프로그램의 데이터 오브젝트에 묶어요.", ""],
      ["클래스 CL_JAVA_SCRIPT", "JavaScript C 엔진 API를 감싸서 JS 프로그램을 실행하는 메서드와 속성을 제공해요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "JavaScript와 ABAP의 연결 지원이 중단될 예정이라서 클래스 CL_JAVA_SCRIPT를 더 쓸 수 없어요. 예제 프로그램 DEMO_JAVA_SCRIPT_MINI_EDITOR가 최소 JS 편집기예요."
  ],
  src: [

  ]
},
"MARK (지원 안 함)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["MARK.", [
      ["MARK.", "지원하지 않는 문장이에요. 동작이 정의되지 않았고 문서도 없고 클래스 안에서는 쓸 수 없어요.", "쓰지 않아요"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "R/2 시절 문장이고 시스템 필드 sy-marky가 이 문장과 관련 있어요."
  ],
  src: [
    "abenunsupported_obsolete.htm"
  ]
}
});

D.push(
["옛 UI 개요 (클래식 dynpro·리스트·편집기 호출)","abengui_obsolete.htm","dyn",1,"ABAP에서 쓸 수 있는 UI 기술은 클래식 SAP GUI(dynpro, 선택 화면, 클래식 리스트)와 웹 기반(Business Server Pages, Web Dynpro ABAP, SAPUI5)이에요. 가능하면 SAPUI5나 Web Dynpro를 쓰고, 클래식을 써야 하면 옛 흐름 로직 문장, 옛 dynpro ABAP 문장, 옛 리스트 문장, 옛 편집기 호출을 피해요.","* 클래식 리스트 대신 ALV(SAP List Viewer)를 써요.\nWRITE: / '옛 방식 리스트'.","화면은 SAPUI5나 Web Dynpro, 목록은 ALV를 써요."]
);
Object.assign(DETAIL, {
"옛 UI 개요 (클래식 dynpro·리스트·편집기 호출)": {
  lvl: "심화", pre: ["DETAIL", "SUMMARY", "INPUT"],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["피할 구성", [
      ["다이나프로 흐름 로직의 옛 문장", "SELECT, FIELD VALUES|SELECT, CALL CUSTOMER SUBSCREEN, 스텝 루프의 LOOP", "ABAP 프로그램의 PAI 모듈, 테이블 컨트롤"],
      ["다이나프로 ABAP 옛 문장", "LOOP AT SCREEN, MODIFY SCREEN 짧은 형태", "작업 영역을 명시한 긴 형태"],
      ["옛 리스트 문장", "서식(DETAIL, SUMMARY, INPUT), 계산(MINIMUM, MAXIMUM, SUMMING), 이벤트 AT PFnn, 스풀(옛 파라미터, NEW-SECTION, PRINT-CONTROL 서식)", "FORMAT, nmin/nmax, AT USER-COMMAND, 양식(Form), ALV"],
      ["옛 편집기 호출", "EDITOR-CALL FOR itab, EDITOR-CALL FOR REPORT", "CL_GUI_TEXTEDIT"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "클래식 리스트는 운영 애플리케이션 프로그램에서 더 쓰지 않아야 해요. 대신 ALV를 써요. 수업에서는 WRITE 리스트가 연습용으로 아직 자주 나와요.",
    "해당 문장은 [[DETAIL]], [[SUMMARY]], [[INPUT]], [[MINIMUM]], [[MAXIMUM]], [[SUMMING]], [[AT PF]], [[NEW-SECTION]], [[EDITOR-CALL]]에 있어요."
  ],
  src: [
    "abenlists_obsolete.htm"
  ]
}
});
}
