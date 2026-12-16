// ===== 원본 전체 묶음 2: 흐름·선언·호출 (8) 예외 처리, 조건·반복 식 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["클래스 기반 예외 (개념)","abenexceptions.htm","exc",0,"예외 상황을 예외 클래스의 인스턴스(예외 객체)로 나타내는 방식이에요. 런타임이 일으키거나 RAISE EXCEPTION, THROW로 일으키고, TRY ... CATCH로 처리해요. 처리하지 않은 예외는 RAISING에 선언했으면 호출자에게 전파돼요.","CLASS lcx_no_flight DEFINITION INHERITING FROM cx_static_check.\nENDCLASS.\n\nMETHOD read.   \" METHODS read ... RAISING lcx_no_flight.\n  IF lt_flights IS INITIAL.\n    RAISE EXCEPTION TYPE lcx_no_flight.\n  ENDIF.\nENDMETHOD.\n\nTRY.\n    lo_api->read( ).\n  CATCH lcx_no_flight INTO DATA(lx).\n    MESSAGE lx->get_text( ) TYPE 'I'.\nENDTRY.",""],
["예외 범주 (CX_STATIC_CHECK, CX_DYNAMIC_CHECK, CX_NO_CHECK)","abenexception_categories.htm","exc",0,"예외 클래스가 어느 추상 클래스를 상속하느냐가 예외 범주예요. 범주에 따라 프로시저 밖으로 전파할 때 RAISING 선언이 필요한지, 그 검사를 언제 하는지가 달라져요.","\" 호출자가 꼭 처리해야 하는 업무 오류\nCLASS lcx_booking_error DEFINITION INHERITING FROM cx_static_check.\nENDCLASS.\n\" 미리 피할 수 있는 오류 (잘못된 파라미터 등)\nCLASS lcx_bad_input DEFINITION INHERITING FROM cx_dynamic_check.\nENDCLASS.\n\" 어디서나 날 수 있는 심각한 오류\nCLASS lcx_fatal DEFINITION INHERITING FROM cx_no_check.\nENDCLASS.",""],
["예외 클래스 만들기 (CX_ROOT 성분)","abenexception_class_create.htm","exc",0,"예외 클래스는 전역(CX_, ZCX_)이나 지역으로 만들어요. 모든 예외 클래스는 CX_ROOT에서 텍스트 읽기 메서드(GET_TEXT, GET_LONGTEXT), 발생 위치(GET_SOURCE_POSITION)와 속성 TEXTID, PREVIOUS, IS_RESUMABLE을 물려받아요.","CLASS zcx_flight DEFINITION PUBLIC\n  INHERITING FROM cx_static_check FINAL CREATE PUBLIC.\n  PUBLIC SECTION.\n    INTERFACES if_t100_dyn_msg.\n    DATA mv_carrid TYPE s_carr_id READ-ONLY.\n    METHODS constructor\n      IMPORTING textid    LIKE if_t100_message=>t100key OPTIONAL\n                previous  LIKE previous OPTIONAL\n                iv_carrid TYPE s_carr_id OPTIONAL.\nENDCLASS.",""],
["예외 텍스트 (IF_T100_MESSAGE, IF_T100_DYN_MSG)","abenexception_texts.htm","exc",0,"예외마다 상황을 설명하는 텍스트가 있어요. 보통 메시지 테이블 T100의 메시지를 예외 텍스트로 써요. 미리 정한 텍스트는 IF_T100_MESSAGE와 상수(SCX_T100KEY)로, 발생할 때 아무 메시지나 붙이려면 IF_T100_DYN_MSG와 RAISE EXCEPTION ... MESSAGE를 써요.","\" 미리 정한 예외 텍스트 사용\nRAISE EXCEPTION TYPE zcx_flight\n  EXPORTING textid    = zcx_flight=>not_found\n            iv_carrid = gv_carrid.\n\n\" 발생할 때 메시지 붙이기 (IF_T100_DYN_MSG)\nRAISE EXCEPTION TYPE zcx_flight\n  MESSAGE e001(zflight) WITH gv_carrid.",""],
["예외 처리 흐름 (전파, CX_SY_NO_HANDLER)","abenexceptions_system_response.htm","exc",0,"예외가 나면 실행 중인 블록을 멈추고, 안쪽 TRY부터 바깥쪽으로 맞는 CATCH를 찾아요. 찾으면 그 사이 문맥을 정리(CLEANUP 실행)한 뒤 CATCH 블록을 실행해요. 못 찾으면 프로시저 인터페이스를 따라 전파되고, 끝내 처리되지 않으면 런타임 오류가 나요.","METHOD outer.            \" RAISING 없음\n  TRY.\n      inner( ).          \" inner는 lcx_err를 RAISING에 선언\n    CATCH lcx_err.\n      \" 여기서 처리\n  ENDTRY.\nENDMETHOD.\n\n\" outer가 처리하지 않았다면 → CX_SY_NO_HANDLER (원래 예외는 PREVIOUS)",""],
["MESSAGE ... RAISING (옛 예외 + 메시지)","abapmessage_raising.htm","exc",1,"함수 모듈이나 메서드에서 옛 비클래스 예외를 일으키면서, 호출자가 그 예외를 EXCEPTIONS로 받지 않으면 메시지를 보내는 문장이에요. 받으면 RAISE처럼 동작하고 sy-msg* 필드가 채워져요.","FUNCTION z_flight_read.\n  \" EXCEPTIONS not_found\n  SELECT SINGLE * FROM sflight WHERE carrid = @iv_carrid INTO @es_flight.\n  IF sy-subrc <> 0.\n    MESSAGE e001(zflight) WITH iv_carrid RAISING not_found.\n  ENDIF.\nENDFUNCTION.","새 코드는 클래스 기반 예외를 쓰고 RAISE EXCEPTION TYPE zcx_... MESSAGE e001(zflight) WITH ...로 메시지를 붙여요."],
["ABAP 문장 예외 클래스 (CX_SY_...)","abenabap_exception_classes.htm","exc",0,"ABAP 문장을 실행하다 생기는 오류 중 잡을 수 있는 것은 CX_SY_로 시작하는 미리 정의된 예외 클래스로 나요. 상위 클래스를 CATCH하면 하위 예외도 함께 잡혀서, 비슷한 오류 묶음을 한 번에 처리할 수 있어요.","TRY.\n    DATA(gv_r) = gv_a / gv_b.\n    DATA(ls)   = gt_tab[ carrid = 'XX' ].\n    DATA(gv_n) = CONV i( gv_text ).\n  CATCH cx_sy_arithmetic_error INTO DATA(gx_arith).   \" ZERODIVIDE, OVERFLOW ...\n  CATCH cx_sy_itab_line_not_found.\n  CATCH cx_sy_conversion_error.                     \" NO_NUMBER, OVERFLOW ...\nENDTRY.",""],
["런타임 오류 (short dump, ST22)","abennoncat_exceptions.htm","exc",0,"프로그램을 더 진행할 수 없어 강제로 끝내는 상황이에요. 처리하지 않은 예외, 잡을 수 없는 예외, RAISE SHORTDUMP, 실패한 ASSERT, X 타입 메시지에서 생겨요. DB 롤백이 일어나고 short dump가 남아 ST22에서 볼 수 있어요.","\" 의도적으로 끝내야 할 때\nIF gv_config IS INITIAL.\n  RAISE SHORTDUMP TYPE cx_sy_no_handler.   \" 또는 ASSERT\nENDIF.\n\nASSERT lo_logger IS BOUND.",""],
["COND·SWITCH 결과 (THROW)","abenconditional_expression_result.htm","expr",0,"COND, SWITCH의 THEN·ELSE 뒤에 오는 결과 자리 규칙이에요. 값(operand)을 주면 결과 타입으로 바꿔 돌려주고, THROW를 쓰면 그 분기에서 예외나 런타임 오류를 일으켜요.","DATA(gv_text) = SWITCH string( gv_code\n  WHEN 'A' THEN `Active`\n  WHEN 'I' THEN `Inactive`\n  ELSE THROW zcx_flight( MESSAGE e002(zflight) WITH gv_code ) ).\n\nDATA(gv_rate) = COND decfloat34(\n  WHEN gv_seats > 0 THEN gv_occ / gv_seats\n  ELSE THROW SHORTDUMP cx_sy_zerodivide( ) ).",""],
["FOR ... UNTIL|WHILE (조건 반복 식)","abenfor_conditional.htm","expr",0,"생성자 식(REDUCE, VALUE, NEW) 안에서 반복 변수를 시작값부터 바꿔 가며 조건이 맞을 때까지 반복해요. DO, WHILE 문의 식 버전이에요. 숫자·날짜·시각 변수는 THEN을 생략하면 1씩 늘어나요.","\" 1부터 10까지 합\nDATA(gv_sum) = REDUCE i( INIT s = 0\n                         FOR i = 1 UNTIL i > 10\n                         NEXT s = s + i ).\n\n\" 다음 7일 날짜 테이블\nTYPES ty_dates TYPE STANDARD TABLE OF d WITH EMPTY KEY.\nDATA(gt_days) = VALUE ty_dates(\n  FOR gv_d = sy-datum WHILE gv_d < sy-datum + 7 ( gv_d ) ).",""]
);

Object.assign(DETAIL, {
"클래스 기반 예외 (개념)": {
  lvl: "기본", pre: ["RAISE EXCEPTION", "TRY", "CATCH"],
  p: ["예외 클래스는 시스템에 미리 정의돼 있거나(CX_SY_... 등), 사용자가 전역·지역으로 정의해요. 모든 예외 클래스는 CX_ROOT의 하위 클래스예요.", "일으키는 방법: [[RAISE EXCEPTION]] 문, 조건 식(COND, SWITCH)의 THROW, 그리고 런타임이 오류 상황에서 자동으로 일으키는 경우가 있어요.", "처리: [[TRY]] 블록이 보호 영역이고, 뒤따르는 [[CATCH]] 블록이 처리기예요. [[RETRY]]로 TRY 블록 전체를 다시 하거나, 재개 가능한 예외는 [[RESUME]]으로 발생 지점 다음부터 계속할 수 있어요. [[CLEANUP]]은 예외가 블록을 빠져나갈 때 정리 작업을 해요.", "전파: 메서드·서브루틴은 RAISING, 함수 모듈과 전역 클래스 메서드는 Function Builder·Class Builder에서 예외 클래스를 선언해요. 선언은 다형적이라 하위 클래스 예외도 함께 선언한 셈이에요.", "6.10 이전 방식(비클래스 예외: EXCEPTIONS, RAISE, MESSAGE ... RAISING, CATCH SYSTEM-EXCEPTIONS)은 옛 코드 호환용이에요. 같은 처리 블록에서 두 방식을 섞을 수 없어요."],
  g: [
    ["구성 요소", [
      ["예외 클래스", "CX_ROOT 하위 클래스. 이름은 CX_, ZCX_, 지역은 LCX_", ""],
      ["예외 객체", "예외가 날 때 만들어져 상황 정보를 담아요. CATCH ... INTO로 받아요.", "INTO DATA(lx)"],
      ["RAISING", "프로시저가 전파할 예외 선언", "METHODS m RAISING zcx_a."],
      ["TRY / CATCH / CLEANUP / ENDTRY", "보호 영역과 처리기", ""],
      ["RESUMABLE", "재개 가능한 예외. RAISE RESUMABLE EXCEPTION과 RAISING RESUMABLE( )", ""]
    ], ["요소", "설명", "예"]]
  ],
  src: [
    "abenabap_exceptions.htm",
    "abenexceptions_classes.htm",
    "abenexceptions_pre_610.htm"
  ]
},
"예외 범주 (CX_STATIC_CHECK, CX_DYNAMIC_CHECK, CX_NO_CHECK)": {
  lvl: "기본", pre: [],
  g: [
    ["범주", [
      ["CX_STATIC_CHECK", "전파하려면 RAISING에 꼭 선언해요. 처리하지도 선언하지도 않으면 문법 검사가 경고해요.", "업무상 예상되는 오류. 호출자가 처리해야 해요."],
      ["CX_DYNAMIC_CHECK", "전파하려면 선언해야 하지만, 검사는 실행 중 전파되는 순간에 해요.", "미리 조건 검사로 피할 수 있는 오류(0으로 나누기 등). CX_SY_ 대부분이 여기예요."],
      ["CX_NO_CHECK", "선언 없이 언제나 전파돼요. 재개 가능성도 유지돼요. RAISING에 적을 수도 있어요.", "자원 부족 같은 어디서나 날 수 있는 오류"]
    ], ["상위 클래스", "규칙", "쓰는 경우"]]
  ],
  n: [
    "CX_ROOT를 직접 상속할 수는 없어요. 세 범주 중 하나를 상속해요.",
    "선언하지 않은 CX_STATIC_CHECK·CX_DYNAMIC_CHECK 예외가 프로시저를 빠져나가려 하면 인터페이스 위반으로 CX_SY_NO_HANDLER가 나요.",
    "CATCH cx_root는 모든 예외를 잡지만, 너무 넓게 잡으면 프로그래밍 오류까지 감춰요."
  ]
},
"예외 클래스 만들기 (CX_ROOT 성분)": {
  lvl: "기본", pre: [],
  g: [
    ["CX_ROOT에서 물려받는 성분", [
      ["GET_TEXT( )", "예외 텍스트(짧은 텍스트) string. IF_MESSAGE 인터페이스 메서드이고 별칭으로 바로 불러요.", "lx->get_text( )"],
      ["GET_LONGTEXT( )", "긴 텍스트", ""],
      ["GET_SOURCE_POSITION( )", "예외가 난 프로그램, include, 줄 번호", ""],
      ["TEXTID", "예외 텍스트 키(SCX_T100KEY 또는 OTR용 SOTR_CONC). 보통 생성자가 넣어요.", ""],
      ["PREVIOUS", "앞선 예외 객체 참조. 예외를 감싸서 다시 던질 때 써요.", "EXPORTING previous = lx"],
      ["IS_RESUMABLE", "RAISE RESUMABLE EXCEPTION으로 났고 재개 가능한 상태인지", ""]
    ], ["성분", "설명", "예"]]
  ],
  n: [
    "예외 클래스의 인스턴스 생성자는 보통 자동 생성돼요. 사용자 속성은 생성자의 선택 파라미터로 받아 채워요.",
    "예외 클래스에 메서드를 더 둘 수는 있지만, 예외 객체는 상황 정보 전달에 집중하는 게 좋아요.",
    "ADT(Eclipse)에서 세 범주 클래스를 상속하면 IF_T100_MESSAGE가 기본으로 구현돼요."
  ]
},
"예외 텍스트 (IF_T100_MESSAGE, IF_T100_DYN_MSG)": {
  lvl: "심화", pre: [],
  p: ["예외 텍스트는 예외를 처리하지 않으면 short dump에 나오고, 처리하면 GET_TEXT로 읽어요. 전역 예외 클래스에는 클래스와 같은 이름의 기본 예외 텍스트가 있어요.", "기술적으로 예외 텍스트 하나는 같은 이름의 공개 정적 상수예요. 생성자의 TEXTID에 그 상수를 넘겨 텍스트를 골라요. 안 넘기면 기본 텍스트예요.", "T100 메시지를 쓰려면 IF_T100_MESSAGE를 구현해요. 상수는 SCX_T100KEY 타입 구조로 메시지 클래스(MSGID), 번호(MSGNO), 자리표시자 &1~&4에 연결할 속성 이름(ATTR1~ATTR4)을 담아요.", "IF_T100_DYN_MSG는 IF_T100_MESSAGE를 포함하고, RAISE EXCEPTION ... MESSAGE로 발생할 때 아무 T100 메시지나 연결할 수 있게 해요. 메시지 유형과 MSGV1~MSGV4 속성이 생겨서 MESSAGE lx TYPE ... 로 그대로 보낼 수 있어요.", "IF_T100_MESSAGE를 구현하지 않은 시스템 예외 클래스는 OTR 텍스트를 써요. 내부용이라 응용 프로그램에서는 쓰지 않아요. ADT는 OTR 텍스트를 지원하지 않아요."],
  g: [
    ["방식 비교", [
      ["IF_T100_MESSAGE + TEXTID 상수", "클래스에 정적으로 정한 의미 있는 텍스트", "textid = zcx_a=>not_found"],
      ["IF_T100_DYN_MSG + MESSAGE", "발생 지점에서 메시지를 골라 붙여요.", "MESSAGE e001(zmsg) WITH ..."],
      ["IF_T100_MESSAGE + MESSAGE", "제한적으로 돼요. 예전부터 쓰던 범용 클래스용", ""],
      ["OTR (SOTR_CONC)", "시스템 클래스 내부용", "쓰지 말 것"]
    ], ["방식", "쓰임", "예"]]
  ],
  n: [
    "MESSAGE를 쓸 때는 TEXTID를 함께 넘기면 안 돼요.",
    "예외 텍스트 이름(상수 이름)은 클래스 안에서 유일하고 뜻이 드러나게 지어요."
  ],
  src: [
    "abenexception_texts_t100.htm",
    "abenexception_texts_internal.htm",
    "abenmessage_exceptions.htm"
  ]
},
"예외 처리 흐름 (전파, CX_SY_NO_HANDLER)": {
  lvl: "기본", pre: [],
  p: ["TRY 블록 실행은 보호 영역이라는 문맥을 열어요. 보통 프로시저 호출로 문맥이 겹쳐요. 예외가 나면 그 지점에서 바깥쪽으로 TRY 구조를 훑어, 예외 클래스나 그 상위 클래스를 적은 첫 CATCH를 찾아요.", "CATCH에 BEFORE UNWIND가 없으면, 예외가 난 문맥(그 사이 불린 프로시저와 지역 데이터 포함)을 먼저 지우고 CATCH 블록을 실행해요. 지우는 도중 거쳐 가는 TRY의 CLEANUP 블록이 실행돼요. BEFORE UNWIND가 있으면 CATCH 블록을 먼저 실행하고, 끝난 뒤에 문맥을 지워요(RESUME하면 지우지 않아요).", "처리기를 못 찾았거나 프로시저 인터페이스를 넘을 수 없으면 런타임 오류가 나요.", "재개 가능한 예외는 전파되는 모든 인터페이스에서 RAISING RESUMABLE( )로 선언돼야 재개 가능성이 유지돼요. RESUMABLE을 써도 원래 재개 불가인 예외가 재개 가능해지지는 않아요."],
  g: [
    ["상황별 결과", [
      ["맞는 CATCH 있음", "문맥 정리(CLEANUP) → CATCH 블록 → ENDTRY 다음으로 계속", ""],
      ["CATCH BEFORE UNWIND", "CATCH 블록 먼저 → 그다음 문맥 정리. RESUME 가능해요.", ""],
      ["프로시저에서 처리 안 함 + RAISING 선언", "호출자에게 전파", ""],
      ["선언 안 함 (STATIC/DYNAMIC_CHECK)", "인터페이스 위반 → CX_SY_NO_HANDLER (원래 예외는 PREVIOUS 속성)", ""],
      ["이벤트 핸들러에서 처리하지 않아요", "핸들러에는 RAISING이 없어서 인터페이스 위반 → 이벤트 처리를 멈추고 RAISE EVENT 쪽으로 CX_SY_NO_HANDLER. 남은 핸들러는 실행되지 않아요.", ""],
      ["끝내 처리 안 함", "런타임 오류(short dump)", ""]
    ], ["상황", "결과", "비고"]]
  ],
  n: [
    "이벤트를 일으키는 쪽은 보통 예외를 처리할 필요가 없어요. 핸들러의 프로그래밍 오류로 dump가 나는 것을 막고 싶을 때만 CX_SY_NO_HANDLER를 잡아요."
  ],
  src: [
    "abenexceptions_procedures.htm",
    "abenexceptions_events.htm"
  ]
},
"MESSAGE ... RAISING (옛 예외 + 메시지)": {
  lvl: "심화", pre: [],
  g: [
    ["동작", [
      ["호출자가 EXCEPTIONS로 그 예외에 값을 줌", "RAISE와 같아요. 프로시저를 끝내고 sy-subrc를 그 값으로 해요. 메시지는 보내지 않지만 sy-msgid, sy-msgno, sy-msgv1~4는 채워져요.", ""],
      ["호출자가 값을 안 줌", "RAISING을 무시하고 메시지 유형대로 MESSAGE를 보내요.", "E면 오류 메시지"],
      ["DISPLAY LIKE dtype", "보낼 때 보이는 아이콘 모양을 바꿔요.", ""]
    ]]
  ],
  n: [
    "같은 처리 블록에서 RAISE EXCEPTION이나 THROW(클래스 기반 예외)와 함께 쓸 수 없어요.",
    "비클래스 예외는 EXCEPTIONS로 선언한 메서드·함수 모듈 안에서만 의미가 있어요. 호출자는 CALL FUNCTION ... EXCEPTIONS ... 뒤에 sy-subrc를 확인하고 MESSAGE ID sy-msgid TYPE ... NUMBER sy-msgno로 다시 보낼 수 있어요.",
    "RFC로 불린 함수 모듈에서도 메시지 필드가 호출 쪽에 전달돼요."
  ],
  src: [
    "abenexceptions_non_class.htm"
  ]
},
"ABAP 문장 예외 클래스 (CX_SY_...)": {
  lvl: "심화", pre: [],
  p: ["ABAP 문장의 오류는 잡을 수 있는 예외(미리 정의된 예외 클래스)와 잡을 수 없는 예외(바로 런타임 오류)로 나뉘어요. 잡을 수 있는 예외도 처리하지 않으면 연결된 런타임 오류로 끝나요.", "이 클래스들은 CX_DYNAMIC_CHECK나 CX_NO_CHECK의 하위 클래스이고, 옛 '잡을 수 있는 런타임 오류'를 대신해요. 각 문장의 설명에 어떤 예외가 나는지 적혀 있어요.", "옛 CATCH SYSTEM-EXCEPTIONS로도 잡을 수 있지만 쓰지 말아요. 한 처리 블록에서 두 방식은 서로 막아요."],
  g: [
    ["자주 만나는 묶음 (상위 → 하위)", [
      ["CX_SY_ARITHMETIC_ERROR", "CX_SY_ZERODIVIDE, CX_SY_ARITHMETIC_OVERFLOW, CX_SY_ARG_OUT_OF_DOMAIN, CX_SY_PRECISION_LOSS", "계산"],
      ["CX_SY_CONVERSION_ERROR", "CX_SY_CONVERSION_NO_NUMBER, CX_SY_CONVERSION_OVERFLOW, CX_SY_CONVERSION_NO_DATE_TIME, CX_SY_CONVERSION_NO_BOOLEAN ...", "변환"],
      ["CX_SY_ASSIGN_ERROR", "CX_SY_ASSIGN_CAST_ERROR, CX_SY_ASSIGN_OUT_OF_RANGE", "ASSIGN"],
      ["CX_SY_ITAB_ERROR", "CX_SY_ITAB_LINE_NOT_FOUND, CX_SY_ITAB_DUPLICATE_KEY", "인터널 테이블"],
      ["CX_SY_DATA_ACCESS_ERROR", "CX_SY_RANGE_OUT_OF_BOUNDS, CX_SY_OFFSET_NOT_ALLOWED", "부분 접근"],
      ["CX_SY_DYN_CALL_ERROR", "CX_SY_DYN_CALL_ILLEGAL_METHOD, ..._ILLEGAL_TYPE, ..._PARAM_NOT_FOUND", "동적 호출"]
    ], ["상위 클래스", "대표 하위 클래스", "영역"]]
  ],
  n: [
    "상위 클래스를 CATCH하면 하위 예외도 모두 잡혀요. 구체적인 예외를 먼저, 일반적인 예외를 나중에 적어요.",
    "나머지 옵션과 주의는 [[ABAP 문장 예외 클래스 (CX_SY_...), 세부]]에 모아 뒀어요."
  ],
  chk: [
    "각 예외 클래스의 정확한 상위 클래스(특히 CX_SY_MOVE_CAST_ERROR, CX_SY_ITAB_ERROR 계층)는 abenabap_exception_classes.htm 트리로 다시 확인해요."
  ],
  src: [
    "abenabap_language_exceptions.htm"
  ]
},
"런타임 오류 (short dump, ST22)": {
  lvl: "기본", pre: ["ASSERT"],
  g: [
    ["원인", [
      ["처리하지 않은 예외", "잡을 수 있는 예외를 아무도 처리하지 않아요.", ""],
      ["잡을 수 없는 예외", "바로 런타임 오류", "DATREF_NOT_ASSIGNED 등"],
      ["프로그램이 일으킴", "RAISE SHORTDUMP, THROW SHORTDUMP, 실패한 ASSERT, 종료 메시지(MESSAGE TYPE 'X')", ""]
    ], ["원인", "설명", "예"]],
    ["short dump", [
      ["내용", "런타임 오류 이름, 예외 클래스, 데이터 객체 내용, 호출 스택, 제어 구조 등", ""],
      ["보관", "기본 14일. ABAP dump 분석(ST22)에서 봐요.", ""],
      ["DB", "런타임 오류는 DB 롤백을 일으켜요.", ""],
      ["출력 수준", "프로필 파라미터 rdisp/verbose_level", ""]
    ], ["항목", "내용", "비고"]]
  ],
  n: [
    "프로그램을 더는 의미 있게 진행할 수 없을 때는 종료 메시지(TYPE 'X') 대신 [[RAISE SHORTDUMP]]나 [[ASSERT]]를 써요."
  ]
},
"COND·SWITCH 결과 (THROW)": {
  lvl: "심화", pre: ["COND #( )", "SWITCH #( )"],
  g: [
    ["결과 자리", [
      ["operand", "값을 결과 타입으로 바꿔 돌려줘요. 문자열 식이면 결과 타입이 글자형, 비트 식이면 바이트형이어야 해요.", "THEN `Yes`"],
      ["THROW cx( p1 = a1 )", "RAISE EXCEPTION TYPE처럼 예외를 일으켜요.", "ELSE THROW zcx_a( )"],
      ["THROW RESUMABLE cx( )", "재개 가능한 예외", ""],
      ["THROW cx( MESSAGE ... )", "예외에 메시지를 연결해요.", ""],
      ["THROW SHORTDUMP cx( )", "RAISE SHORTDUMP처럼 런타임 오류를 일으켜요.", ""]
    ], ["모양", "동작", "예"]],
    ["# 타입 추론 (제네릭 파라미터에 넘길 때)", [
      ["첫 THEN 뒤 피연산자 타입이 정적이고 맞아요", "그 타입", ""],
      ["csequence, clike", "string", ""],
      ["xsequence", "xstring", ""],
      ["numeric, decfloat", "decfloat34", ""],
      ["p (제네릭)", "p 길이 8, 소수 0", ""],
      ["키가 제네릭인 STANDARD 테이블", "표준 키", ""]
    ], ["경우", "추론 타입", "비고"]]
  ],
  n: [
    "결과로 만든 임시 데이터 객체는 문장이 끝나거나 관계식의 참·거짓이 정해지면 지워져요.",
    "조건 식 자체는 [[COND #( )]], [[SWITCH #( )]] 항목에 있어요.",
    "나머지 옵션과 주의는 [[COND·SWITCH 결과 (THROW), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenconditional_expressions.htm",
    "abencond_constructor_inference.htm"
  ]
},
"FOR ... UNTIL|WHILE (조건 반복 식)": {
  lvl: "심화", pre: ["FOR (테이블 반복 식)"],
  p: ["FOR는 REDUCE(필수)와 테이블을 만드는 VALUE·NEW(선택) 안에 쓰는 반복 식이에요. 조건 반복(UNTIL, WHILE)과 테이블 반복(IN, [[FOR (테이블 반복 식)]])이 있고, 여러 FOR를 중첩할 수 있어요.", "반복 변수 var는 LET 보조 필드와 같은 규칙으로 선언돼요. 그 식 안에서만 보여요.", "UNTIL은 반복 끝에서 검사해서 조건이 참이 되면 멈춰요(최소 한 번 실행). WHILE은 반복 앞에서 검사해서 조건이 거짓이면 멈춰요."],
  g: [
    ["모양", [
      ["FOR var = rhs UNTIL log_exp", "rhs에서 시작, log_exp가 참이 되면 멈춤", "FOR i = 1 UNTIL i > 10"],
      ["FOR var = rhs WHILE log_exp", "log_exp가 참인 동안", ""],
      ["... THEN expr", "다음 반복의 var 값. 숫자·d·t가 아니면 꼭 적어요.", "THEN i * 2"],
      ["... let_exp", "반복마다 LET 보조 필드 계산", "LET sq = i * i IN"],
      ["REDUCE ... NEXT", "반복마다 누적값 갱신", ""],
      ["VALUE itab( FOR ... ( line ) )", "반복마다 줄을 추가", ""]
    ]]
  ],
  n: [
    "종료 조건을 잘못 쓰면 끝나지 않는 반복이 돼요. THEN 식이 var를 바꾸는지 꼭 확인해요.",
    "REDUCE에서 # 타입 추론은 INIT 뒤 첫 선언의 타입을 써요. 제네릭 파라미터에 넘길 때 맞지 않으면 COND와 같은 규칙(string, decfloat34 ...)으로 정해요."
  ],
  src: [
    "abeniteration_expressions.htm",
    "abenfor.htm"
  ]
}
});
