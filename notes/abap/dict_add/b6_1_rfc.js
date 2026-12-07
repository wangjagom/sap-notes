// ===== 원본 전체 묶음 6: 데이터·통신 인터페이스 (1) RFC =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["RFC 개요 (sRFC, aRFC, pRFC, bgRFC)","abenrfc_intro.htm","ext",0,"RFC(Remote Function Call)는 다른 시스템(또는 같은 시스템의 별도 세션)에 있는 함수 모듈을 부르는 SAP 방식이에요. 기다리는 동기 호출(sRFC), 기다리지 않는 비동기 호출(aRFC·pRFC), 나중에 한 번만 확실히 실행하는 백그라운드 호출(bgRFC)이 있어요.","\" 동기: 끝날 때까지 기다려요\nCALL FUNCTION 'Z_RFC_GET_CARRIER'\n  DESTINATION 'Z_TARGET_SYS'\n  EXPORTING iv_carrid = 'LH'\n  IMPORTING es_carr   = ls_carr\n  EXCEPTIONS system_failure        = 1\n             communication_failure = 2\n             OTHERS                = 3.","tRFC(IN BACKGROUND TASK)와 qRFC는 옛 방식이에요. bgRFC(IN BACKGROUND UNIT)를 써요."],
["RFC Destination (SM59, NONE, SELF, BACK)","abenrfc_destination.htm","ext",0,"RFC가 어느 시스템으로 갈지 정하는 이름이에요. 보통 SM59에 등록한 이름을 쓰고, 미리 정해진 NONE·SELF·BACK과 실행 중에 만드는 동적 Destination, AS 인스턴스 이름도 쓸 수 있어요.","\" SM59에 등록한 Destination\nCALL FUNCTION 'Z_RFC_PING' DESTINATION 'Z_TARGET_SYS'.\n\n\" 같은 인스턴스, 별도 RFC 세션\nCALL FUNCTION 'Z_RFC_PING' DESTINATION 'NONE'.\n\n\" 원격 호출된 함수 안에서 호출한 쪽으로 되돌아가기\nCALL FUNCTION 'Z_RFC_CALLBACK' DESTINATION 'BACK'.",""],
["RFC 세션·제약·대화 화면","abenrfc_limitations.htm","ext",0,"RFC 한 번은 대상 시스템에 사용자 세션(RFC 세션) 하나를 열어요. 일반 함수 호출과 달리 값 전달만 되고, 참조 변수를 넘길 수 없고, sRFC·aRFC는 호출할 때마다 DB 커밋이 일어나는 등 제약이 있어요.","\" RFC 연결(세션)을 명시적으로 닫기\nCALL FUNCTION 'RFC_CONNECTION_CLOSE'\n  EXPORTING destination = 'Z_TARGET_SYS'\n  EXCEPTIONS OTHERS = 1.",""],
["RFC 예외 (SYSTEM_FAILURE, COMMUNICATION_FAILURE, RESOURCE_FAILURE)","abenrfc_exception.htm","ext",0,"원격 함수 모듈의 인터페이스에는 클래식 예외만 쓸 수 있어요. 여기에 RFC 인터페이스가 미리 정한 예외 SYSTEM_FAILURE, COMMUNICATION_FAILURE, (pRFC만) RESOURCE_FAILURE가 더해져요. 모두 처리하는 것이 강력히 권장돼요.","DATA lv_msg TYPE c LENGTH 255.\n\nCALL FUNCTION 'Z_RFC_GET_CARRIER'\n  DESTINATION 'Z_TARGET_SYS'\n  EXPORTING iv_carrid = 'LH'\n  IMPORTING es_carr   = ls_carr\n  EXCEPTIONS not_found             = 1\n             system_failure        = 2 MESSAGE lv_msg\n             communication_failure = 3 MESSAGE lv_msg\n             OTHERS                = 4.\nIF sy-subrc >= 2.\n  \" lv_msg: 덤프 첫 줄이나 메시지 짧은 텍스트\nENDIF.",""],
["CALL FUNCTION DESTINATION","abapcall_function_destination.htm","ext",0,"원격 가능(Remote-Enabled) 함수 모듈을 동기 RFC(sRFC)로 불러요. 원격 함수가 끝나야 다음 문장으로 넘어가요.","DATA lv_dest TYPE rfcdest VALUE 'Z_TARGET_SYS'.\nDATA lv_msg  TYPE c LENGTH 200.\n\nCALL FUNCTION 'Z_RFC_GET_FLIGHTS'\n  DESTINATION lv_dest\n  EXPORTING  iv_carrid = 'LH'\n  IMPORTING  ev_count  = DATA(lv_count)\n  TABLES     et_flight = lt_flight\n  EXCEPTIONS system_failure        = 1 MESSAGE lv_msg\n             communication_failure = 2 MESSAGE lv_msg\n             OTHERS                = 3.","인라인 선언 IMPORTING ... = DATA( )은 RFC에서도 쓸 수 있지만, 타입은 원격 함수 정의가 아니라 정적 검사로 정해지니 명시 타입이 안전해요."],
["CALL FUNCTION STARTING NEW TASK","abapcall_function_starting.htm","ext",0,"원격 가능 함수 모듈을 비동기 RFC(aRFC)로 불러요. 원격 함수가 시작되기만 하면 바로 다음 문장으로 넘어가고, 결과는 콜백 메서드(또는 서브루틴)에서 RECEIVE로 받아요. IN GROUP을 붙이면 여러 AS 인스턴스로 나눠 돌리는 병렬 RFC(pRFC)가 돼요.","CLASS lcl_par DEFINITION.\n  PUBLIC SECTION.\n    DATA mv_done TYPE i.\n    METHODS on_end IMPORTING p_task TYPE clike.\nENDCLASS.\nCLASS lcl_par IMPLEMENTATION.\n  METHOD on_end.\n    RECEIVE RESULTS FROM FUNCTION 'Z_RFC_GET_FLIGHTS'\n      IMPORTING ev_count = DATA(lv_count)\n      EXCEPTIONS OTHERS = 1.\n    mv_done += 1.\n  ENDMETHOD.\nENDCLASS.\n\nDATA(lo_par) = NEW lcl_par( ).\nCALL FUNCTION 'Z_RFC_GET_FLIGHTS'\n  STARTING NEW TASK 'T1'\n  DESTINATION IN GROUP DEFAULT\n  CALLING lo_par->on_end ON END OF TASK\n  EXPORTING iv_carrid = 'LH'\n  EXCEPTIONS resource_failure = 1\n             OTHERS           = 2.\nWAIT FOR ASYNCHRONOUS TASKS UNTIL lo_par->mv_done >= 1 UP TO 10 SECONDS.",""],
["WAIT FOR ASYNCHRONOUS TASKS","abapwait_arfc.htm","ext",0,"비동기 RFC를 보낸 뒤, 조건(log_exp)이 참이 될 때까지 콜백 루틴이 실행되기를 기다려요. 기다리는 동안 Work Process가 바뀌고 DB 커밋이 일어나요.","WAIT FOR ASYNCHRONOUS TASKS\n     UNTIL lo_par->mv_done = lines( lt_task )\n     UP TO 30 SECONDS.\nCASE sy-subrc.\n  WHEN 0. \" 조건 참\n  WHEN 4. \" 기다릴 콜백이 없는데 조건 거짓\n  WHEN 8. \" 시간 초과\nENDCASE.","FOR ASYNCHRONOUS TASKS 없이 쓰는 옛 짧은 형태(WAIT UNTIL ...)는 쓰지 않아요."],
["CALL FUNCTION IN BACKGROUND UNIT","abapcall_function_background_unit.htm","ext",0,"원격 가능 함수 모듈을 bgRFC(Background RFC)로 등록해요. 실행 정보(Destination, 트랜잭션/큐 방식, 큐 이름)는 IF_BGRFC_UNIT을 구현한 unit 객체에 담겨 있고, COMMIT WORK 뒤에 정확히 한 번 실행돼요.","DATA(lo_dest) = cl_bgrfc_destination_outbound=>create( 'Z_BGRFC_DEST' ).\nDATA(lo_unit) = lo_dest->create_trfc_unit( ).\n\nCALL FUNCTION 'Z_RFC_POST_BOOKING'\n  IN BACKGROUND UNIT lo_unit\n  EXPORTING is_book = ls_book.\n\nCOMMIT WORK.   \" 이때 unit이 실행 대기열로 넘어가요","옛 tRFC(CALL FUNCTION ... IN BACKGROUND TASK)를 대신해요."]
);

Object.assign(DETAIL, {
"RFC 개요 (sRFC, aRFC, pRFC, bgRFC)": {
  src: ["abenabap_data_communication.htm", "abenrfc.htm", "abenrfc_intro_oview.htm", "abenrfc_interface.htm", "abenrfc_statements.htm", "abenrfc_protocol.htm", "abenrfc_authority.htm", "abensmt1_2.htm"],
  p: [
    "RFC는 원격 가능(Remote-Enabled)으로 표시한 함수 모듈(RFM)을 RFC 인터페이스를 거쳐 부르는 방법이에요. 상대는 다른 AS ABAP, 외부 프로그램(C, C++, Java, .NET), SAP Java 등일 수 있어요. 외부 언어용으로 JCo(Java), .NET Connector, RFC SDK(C/C++) 라이브러리가 있어요.",
    "RFC 인터페이스가 하는 일: 통신 루틴 호출, 대상 시스템 로그온·로그오프와 함수 그룹 권한 검사, 파라미터를 상대 형식으로 바꾸기(코드 페이지, 바이트 순서), 통신 오류를 호출자에게 알리기.",
    "어느 RFC를 쓸지는 CALL FUNCTION의 추가 문법으로 정해요. DESTINATION만 쓰면 동기 [[CALL FUNCTION DESTINATION]], STARTING NEW TASK를 쓰면 비동기 [[CALL FUNCTION STARTING NEW TASK]], IN BACKGROUND UNIT을 쓰면 [[CALL FUNCTION IN BACKGROUND UNIT]]이에요.",
    "RFC 프로토콜: basXML은 모든 파라미터에 쓰는 통일 형식이라 권장돼요. SM59의 Destination 설정과 RFM 정의 양쪽에서 basXML을 켜야 쓰여요. 그렇지 않으면 flat 파라미터와 TABLES는 내부 이진 형식, deep 파라미터는 xRFC라는 XML 형식이 자동으로 쓰여요. 속도는 이진 > basXML > xRFC 순이에요. fast serialization(SELF가 씀)은 이름으로 값을 넘기고, 맞지 않는 타입은 손실 없는 대입 규칙으로 처리해요.",
    "프로필 파라미터 auth/rfc_authority_check가 1이면 원격 호출 때 자동으로 권한 검사(S_RFC)를 해요. SMT1에서 신뢰 관계(Trusted/Trusting System)를 맺으면 비밀번호 없이 로그온해서 시스템 사이 SSO를 쓸 수 있어요."
  ],
  g: [
    ["RFC 종류", [
      ["sRFC (동기)", "CALL FUNCTION ... DESTINATION. 원격 함수가 끝날 때까지 기다리고 결과를 바로 받아요.", "조회, 즉시 결과가 필요한 처리"],
      ["aRFC (비동기)", "CALL FUNCTION ... STARTING NEW TASK. 시작만 시키고 계속 진행해요. 결과는 콜백에서 RECEIVE로 받아요.", "다른 일과 동시에 원격 처리"],
      ["pRFC (병렬)", "STARTING NEW TASK ... DESTINATION IN GROUP. 서버 그룹의 여러 인스턴스로 나눠 돌려요.", "대량 데이터 병렬 처리"],
      ["bgRFC (백그라운드)", "CALL FUNCTION ... IN BACKGROUND UNIT. COMMIT WORK 뒤 정확히 한 번(필요하면 순서대로) 실행돼요.", "다른 시스템에 꼭 한 번 반영해야 하는 업데이트"],
      ["tRFC·qRFC (Obsolete)", "IN BACKGROUND TASK. bgRFC가 대신해요.", "새로 쓰지 않아요"]
    ], ["종류", "동작", "쓰는 곳"]],
    ["통신 상대", [
      ["AS ABAP ↔ AS ABAP", "ABAP 프로그램끼리 RFC 인터페이스로 통신해요.", ""],
      ["AS ABAP ↔ 외부 시스템", "RFC SDK(C/C++), .NET Connector로 만든 프로그램과 통신해요.", ""],
      ["AS ABAP ↔ Java", "SAP Java 또는 JCo를 쓴 외부 Java와 통신해요.", ""]
    ], ["상대", "설명", "예"]],
    ["RFC 시스템 필드", [
      ["sy-subrc", "일반 함수 호출처럼 0으로 초기화하거나 EXCEPTIONS에 정한 값을 넣어요.", ""],
      ["sy-msgid, sy-msgno, sy-msgty, sy-msgv1~4", "원격 호출 때마다 초기화돼요. 원격 함수가 A·E·X 메시지를 보내 SYSTEM_FAILURE가 나면 그 메시지 정보가 채워져요.", ""]
    ], ["필드", "내용", "예"]]
  ],
  n: [
    "RFC는 원격 가능 표시(SE37 속성 Remote-Enabled Module)가 있는 함수 모듈만 부를 수 있어요. 없으면 CALL_FUNCTION_NOT_REMOTE 실행 오류가 나요.",
    "RFC 한 번은 대상 쪽에 별도 사용자 세션을 열어요. 로그온 정보는 보통 Destination에 저장돼 있어요. 자세한 것은 [[RFC Destination (SM59, NONE, SELF, BACK)]]과 [[RFC 세션·제약·대화 화면]]을 봐요."
  ]
},
"RFC Destination (SM59, NONE, SELF, BACK)": {
  p: [
    "정적 Destination은 SM59에서 관리해요. 이름마다 연결 유형, 상대 프로그램, 대상 시스템, 로그온 정보와 연결 옵션을 정해 두고, DESTINATION 뒤에 그 이름을 써요. 문서화된 함수 모듈 RFC_MODIFY_R3_DESTINATION으로 SM59 항목을 다룰 수 있어요.",
    "동적 Destination은 CL_DYNAMIC_DESTINATION=>CREATE_RFC_DESTINATION으로 만들어요. 돌려받은 글자(앞에 %%가 붙음)를 지금 내부 세션 안에서 DESTINATION 뒤에 쓰면 돼요. SM59 항목을 틀로 삼아 고칠 수도 있어요. 유효한지는 실제로 RFC를 할 때 검사해요.",
    "AS 인스턴스 이름(hostname_sysid_instnr, CL_ABAP_SYST=>GET_INSTANCE_NAME이 돌려주는 모양)도 Destination으로 쓸 수 있어요. 지금 시스템이나 신뢰 관계로 연결된 시스템만 갈 수 있어요. 지금 시스템이면 현재 사용자 로그온 정보를 써요."
  ],
  g: [
    ["Destination 종류", [
      ["SM59 이름 (정적)", "SM59에 저장된 속성대로 연결해요.", "DESTINATION 'Z_TARGET_SYS'"],
      ["NONE", "호출한 프로그램과 같은 AS 인스턴스에서, RFC 인터페이스를 거쳐 현재 사용자의 별도 RFC 세션으로 실행해요. 모든 실행 방식에 쓸 수 있고 로그온 정보가 필요 없어요.", "DESTINATION 'NONE'"],
      ["SELF", "NONE과 같지만 RFC 프로토콜 fast serialization을 써요.", "DESTINATION 'SELF'"],
      ["BACK", "원격 호출된 함수 안에서 호출한 시스템으로 되돌아가요(콜백). 동기로 호출된 함수 안에서만 쓸 수 있어요. 기존 RFC 연결을 그대로 써요.", "DESTINATION 'BACK'"],
      ["%%... (동적)", "CL_DYNAMIC_DESTINATION으로 만든 이름이에요.", "DATA(lv_d) = cl_dynamic_destination=>create_rfc_destination( ... )."],
      ["hostname_sysid_instnr", "AS 인스턴스를 직접 가리켜요.", "DESTINATION cl_abap_syst=>get_instance_name( )"]
    ], ["Destination", "동작", "예"]],
    ["CL_DYNAMIC_DESTINATION의 다른 기능", [
      ["무효화", "지금 세션에서 만든 동적 Destination을 못 쓰게 해요.", ""],
      ["검사", "밖에서 들어온 Destination 이름이 동적 Destination인지 확인해요.", ""],
      ["밖에서 들어온 동적 Destination 무효화", "외부 입력으로 온 %% 이름을 막아요.", ""]
    ], ["기능", "하는 일", "예"]]
  ],
  n: [
    "NONE(그리고 SELF, Destination 없는 aRFC)의 로그온 언어는 호출 세션의 로그온 언어가 아니라 텍스트 환경 언어예요. [[SET LOCALE LANGUAGE]]로 바뀌었다면 그 언어가 쓰여요.",
    "동적 Destination(%%로 시작)은 반드시 CL_DYNAMIC_DESTINATION으로 만들고, 프로그램 밖에서 받은 값을 그대로 쓰면 안 돼요. 반면 AS 인스턴스 이름은 동적으로 조립해도 보안 위험이 없다고 원문에 적혀 있어요.",
    "sRFC에서 dest가 빈 문자열이나 공백뿐이면 DESTINATION이 무시되고 일반 함수 호출이 돼요."
  ]
},
"RFC 세션·제약·대화 화면": {
  src: ["abenrfc_context.htm", "abenrfc_dialog.htm"],
  p: [
    "RFC 세션: 원격 호출 하나는 대상 시스템에 전용 사용자 세션을 만들어요. SM59 Destination에 사용자·클라이언트·로그온 언어가 비어 있으면 처음 연결할 때 호출 쪽 sy-uname, sy-mandt, 텍스트 환경 언어(sy-langu)로 채워요.",
    "함수 그룹은 RFC 세션의 내부 세션에 올라가서 그대로 남아요. 그래서 같은 Destination으로 같은 함수 그룹의 함수를 여러 번 부르면 함수 그룹의 전역 데이터를 함께 써요. 연결은 명시적으로 닫거나(RFC_CONNECTION_CLOSE, 외부는 RfcAbort·RfcClose) 호출 프로그램이 끝날 때까지 유지돼요.",
    "대화 화면: sRFC와 aRFC로 부른 RFM은 SAP GUI 화면이나 다이나프로를 띄울 수 있어요(bgRFC, tRFC, qRFC는 안 되고 pRFC는 되지만 권장하지 않아요). 이때 RFC 클라이언트는 Dialog Work Process에서 포그라운드로 돌아야 하고, Destination 사용자에게 Dialog 권한이 있어야 해요."
  ],
  g: [
    ["RFC 제약 (일반 함수 호출과 다른 점)", [
      ["값 전달만", "IMPORTING·EXPORTING·CHANGING은 값 전달이어야 해요. TABLES도 RFC에서는 암묵적으로 값 전달이에요.", ""],
      ["타입", "형식 파라미터는 ABAP Dictionary 타입이나 내장 ABAP 타입으로만 타이핑해요. 타입 그룹의 타입은 못 써요.", ""],
      ["참조 변수 불가", "참조 변수는 넘길 수 없어서 참조 타입으로 타이핑할 수 없어요.", ""],
      ["DB 커밋", "sRFC·aRFC는 호출 때마다 DB 커밋을 일으켜요. 그래서 DB 커서를 여닫는 ABAP SQL 문장 사이(예: SELECT 루프 안)에서 쓰면 안 돼요. 업데이트 중에는 커밋·Work Process 전환이 없고, 백그라운드 처리에서는 커밋은 되지만 커서는 열린 채 남아요.", ""],
      ["세션을 닫는 문장 금지", "원격 함수 안에서 LEAVE PROGRAM, RETURN 없는 SUBMIT처럼 RFC 세션을 끝내는 문장은 쓸 수 없어요.", ""],
      ["예외 때 중간 결과 없음", "값 전달이라 예외가 나면 중간 결과를 받을 수 없어요. 단, SYSTEM_FAILURE 때 TABLES 파라미터는 참조 전달처럼 그때까지의 내용이 넘어와요.", ""],
      ["코드 페이지", "글자 데이터는 코드 페이지 변환이 일어나요. MDMP와 Unicode 시스템 사이에서는 변환이 하나로 정해지지 않을 수 있어요.", ""],
      ["I·W 메시지", "정보·경고 메시지는 상태 메시지처럼 처리돼요.", ""],
      ["bgRFC·tRFC·qRFC 안", "Unit/LUW 안에서 COMMIT WORK, ROLLBACK WORK를 쓰거나 암묵적 DB 커밋을 일으키면 안 돼요.", ""]
    ], ["제약", "내용", "예"]],
    ["대화 화면이 보이는 곳", [
      ["sRFC", "호출한 쪽의 지금 GUI 창을 잠깐 원격 함수 화면으로 바꿔요. 명령 필드에 /n... 을 넣으면 원격 연결이 끝나고 호출 프로그램이 RFC 다음부터 계속돼요(서버 쪽 동작은 정의되지 않아요).", ""],
      ["aRFC", "RFC 클라이언트에 새 ABAP 세션(새 GUI 창)을 열어 보여 줘요. /n... 은 그 세션에서 트랜잭션을 실행해요.", ""],
      ["WRITE 리스트", "RFC 서버의 리스트 버퍼에 써요. 호출 쪽 GUI 창에서 다이나프로가 도는 동안 LEAVE TO LIST-PROCESSING으로 볼 수 있어요.", ""],
      ["/o...", "RFC 서버에 ABAP 세션 하나, 클라이언트에 표시용 세션 하나를 더 열어 트랜잭션을 실행해요.", ""]
    ], ["경우", "동작", "예"]]
  ],
  n: [
    "외부에서 대화 화면이 있는 RFM을 부를 때는 명령 필드가 없는 대화 상자만 띄우는 것이 좋아요.",
    "다른 시스템의 로그온 창이 뜨는 것도 이미 대화 화면에 해당해요.",
    "aRFC에서 화면을 띄우면 ABAP 세션이 늘어나요. 최대 수는 프로필 파라미터 rdisp/max_alt_modes(16 이하)예요."
  ]
},
"RFC 예외 (SYSTEM_FAILURE, COMMUNICATION_FAILURE, RESOURCE_FAILURE)": {
  src: ["abenrfc_system_fields.htm"],
  g: [
    ["미리 정의된 RFC 예외", [
      ["SYSTEM_FAILURE", "원격 함수 실행 중 오류예요. 실행 오류, A·E·X 메시지, 원격 쪽에서 난 클래스 기반 예외(전달되지 않고 이걸로 바뀜)가 원인이에요.", "system_failure = 1 MESSAGE lv_msg"],
      ["COMMUNICATION_FAILURE", "연결을 맺거나 통신 계층에서 난 오류예요.", "communication_failure = 2 MESSAGE lv_msg"],
      ["RESOURCE_FAILURE", "pRFC(IN GROUP)에서 쓸 자원이 없을 때예요. MESSAGE를 붙일 수 없어요.", "resource_failure = 3"],
      ["MESSAGE smess", "SYSTEM_FAILURE·COMMUNICATION_FAILURE일 때 short dump 첫 줄(메시지 때문이면 메시지 짧은 텍스트)을 받아요. flat 글자 필드여야 해요.", ""]
    ], ["예외", "언제", "예"]]
  ],
  n: [
    "RFM 인터페이스에는 클래식 예외만 정의할 수 있어요. 클래스 기반 예외는 SAP 내부 릴리스에서만 지원돼요.",
    "원격 함수가 클래스 기반 예외(실제로는 CX_NO_CHECK 계열, 특히 CX_SY_NO_HANDLER)를 일으키면 전달되지 않고 SYSTEM_FAILURE가 돼요.",
    "EXCEPTIONS 뒤 error_message는 RFC에서 무시돼요.",
    "미리 정의된 예외를 모두 처리해 두면 앞으로 클래스 기반 예외로 바뀔 때 호환 문제를 줄일 수 있다고 원문이 권장해요."
  ]
},
"CALL FUNCTION DESTINATION": {
  src: ["abapcall_function_destination-.htm", "abapcall_function_destination_para.htm", "abapcall_function_destination_int.htm"],
  p: [
    "func와 dest는 글자형 데이터 객체예요. 파라미터 목록은 일반 [[CALL FUNCTION]]과 같은 모양(EXPORTING, IMPORTING, TABLES, CHANGING, EXCEPTIONS 또는 PARAMETER-TABLE, EXCEPTION-TABLE)이지만 RFC라서 다른 점이 있어요.",
    "RFC에서는 형식 파라미터 이름이 틀려도 무시되고, 타이핑을 검사하지 않아요. 실제 파라미터 값은 원격 함수에서 가능하면 형식 파라미터 타입으로 바뀌어요. 모든 형식 파라미터는 선택 파라미터처럼 다뤄져서, 값을 안 넘긴 입력 파라미터는 초기값이나 정의된 기본값을 가져요.",
    "원격 가능 함수를 RFC 없이 부르면 일반 함수 호출처럼 동작하고, 틀린 파라미터는 예외를 일으켜요. 확장 프로그램 검사(SLIN)가 가능한 한 파라미터 오류를 알려 줘요."
  ],
  g: [
    ["파라미터 목록 (sRFC)", [
      ["EXPORTING / IMPORTING / CHANGING", "글자형은 실제·형식 파라미터 길이가 달라도 돼요(짧으면 공백 채움, 길면 잘림). 참조 변수는 넘길 수 없지만 deep 줄 타입 테이블, 구조체, string은 돼요. 키가 중복되는 줄의 순서는 유지되지 않아요.", "EXPORTING iv_carrid = 'LH'"],
      ["TABLES", "flat 줄 타입이고 보조 키가 없는 테이블만 넘길 수 있어요. 헤더 줄은 넘어가지 않아요. basXML이 아니면 빠른 이진 프로토콜로 넘어가요.", "TABLES et_flight = lt_flight"],
      ["EXCEPTIONS ... system_failure = n [MESSAGE m]", "RFC 인터페이스 자체 예외를 받아요.", "system_failure = 1 MESSAGE lv_msg"],
      ["EXCEPTIONS ... communication_failure = n [MESSAGE m]", "통신 오류를 받아요.", ""],
      ["PARAMETER-TABLE / EXCEPTION-TABLE", "파라미터를 동적으로 넘겨요(일반 함수 호출과 같은 표 타입).", ""],
      ["KEEPING LOGICAL UNIT OF WORK (내부용)", "호출자의 Work Process를 유지하고 DB 커밋을 하지 않아요. 애플리케이션에서 쓰면 안 돼요(잘못 쓰면 최악의 경우 시스템이 멈춰요).", ""]
    ]],
    ["대표 실행 오류 (잡을 수 없음)", [
      ["CALL_FUNCTION_NOT_REMOTE", "함수가 원격 가능으로 표시되지 않았어요.", ""],
      ["CALL_FUNCTION_NO_DEST", "Destination이 없어요(부하 분산 모드면 CALL_FUNCTION_NO_LB_DEST).", ""],
      ["CALL_FUNCTION_SIGNON_REJECTED", "로그온 실패: 1 비밀번호·사용자 틀림, 2 잠김, 3 시도 초과, 4 권한 버퍼 오류, 5 외부 사용자 검사 없음, 6 잘못된 사용자 유형, 7 유효 기간 지남.", ""],
      ["CALL_FUNCTION_SINGLE_LOGIN_REJ", "신뢰 시스템 로그온 거부: 0 보안 ID 로그온 정보 틀림, 1 신뢰 시스템 아님, 2 S_RFCACL 권한 없음 또는 DDIC·SAP* 사용, 3 로그온 타임스탬프 무효.", ""],
      ["CALL_FUNCTION_NO_AUTH, RFC_NO_AUTHORITY", "RFC 권한이 없어요.", ""],
      ["CALL_FUNCTION_BACK_REJECTED", "지금 시스템에서 BACK이 허용되지 않아요.", ""],
      ["CALL_FUNCTION_TASK_IN_USE, CALL_FUNCTION_TASK_YET_OPEN", "(aRFC) 작업 이름이 이미 쓰이고 있거나 열려 있어요.", ""],
      ["CALL_FUNCTION_ILLEGAL_LEAVE", "RFC 서버에서 허용되지 않는 LEAVE를 실행했어요.", ""],
      ["CALL_FUNCTION_CONFLICT_TAB_TYP, CALL_FUNCTION_UC_STRUCT", "테이블·구조체 전달 때 타입이 충돌했어요.", ""],
      ["CALL_FUNCTION_DEST_TYPE, CALL_FUNCTION_DESTINATION_NO_T", "Destination 유형이 허용되지 않거나, aRFC에 연결 유형(I 내부, 3 AS ABAP)이 없어요.", ""]
    ], ["실행 오류", "원인", "예"]]
  ],
  n: [
    "sRFC는 호출 쪽에서 DB 커밋을 일으켜요. 업데이트(UPDATE TASK) 처리 중에는 커밋하지 않고, 업데이트 중 sRFC도 금지되지 않아요.",
    "함수 이름을 밖에서 받아 동적으로 쓰면 보안 위험이에요. CL_ABAP_DYN_PRG 등으로 꼭 검사해요.",
    "TABLES는 지금 basXML이 아닐 때 성능이 좋아서 남아 있어요. 성능이 아주 중요한 RFM이 아니면 basXML과 일반 파라미터를 권장해요.",
    "클래스 기반 예외 처리는 지금 릴리스의 RFC에서 쓸 수 없어요. 예외는 [[RFC 예외 (SYSTEM_FAILURE, COMMUNICATION_FAILURE, RESOURCE_FAILURE)]]를 봐요."
  ]
},
"CALL FUNCTION STARTING NEW TASK": {
  src: ["abapcall_function_starting_para.htm", "abenapp_server_resources.htm"],
  p: [
    "task에는 최대 32자리의 작업 ID를 글자로 줘요. 작업 ID는 콜백 루틴에 넘어가서 어느 호출의 결과인지 알려 줘요. 작업 ID 하나가 RFC 연결 하나, RFC 세션 하나예요. 매번 달라야 하는 것은 아니지만 다르게 주면 구별하기 쉬워요.",
    "Destination을 안 쓰고 콜백의 RECEIVE ... KEEPING TASK로 정해지지도 않았으면 NONE이 쓰여요. aRFC는 외부 시스템이나 다른 언어 프로그램과는 통신할 수 없어요. sRFC와 달리 dest에 빈 값을 줄 수 없어요.",
    "같은 작업 ID와 Destination으로 다시 부를 때 같은 RFC 세션(같은 함수 그룹 전역 데이터)을 쓰는 것은 콜백을 지정했고 그 안에서 [[RECEIVE]] ... KEEPING TASK를 썼을 때뿐이에요. 그 밖에는 호출 뒤 연결을 바로 닫고, 다음 호출은 새 세션을 열어요. 콜백을 지정했다면 그 콜백이 끝나기 전에 같은 작업 ID·Destination으로 다시 부르면 예외가 나요.",
    "콜백 루틴은 원격 함수가 끝난 뒤, 호출 프로그램이 아직 그 내부 세션에 있을 때 다음 Work Process 전환(roll-in) 때 실행돼요. 프로그램이 끝났거나 호출 스택 아래에 있으면 실행되지 않아요. 여러 콜백의 실행 순서는 정해져 있지 않아요. 결과가 필요하면 [[WAIT FOR ASYNCHRONOUS TASKS]]로 명시적으로 기다리는 것이 권장돼요."
  ],
  g: [
    ["추가 문법", [
      ["DESTINATION dest", "Destination 하나로 보내요.", "DESTINATION 'Z_TARGET_SYS'"],
      ["DESTINATION IN GROUP group", "RZ12에서 만든 RFC 서버 그룹(타입 RZLLI_APCL)의 인스턴스 중 가장 알맞은 곳에서 실행해요(pRFC). 프로그램 하나에서 그룹은 하나만 써요. 첫 호출이 그룹을 초기화해요.", "DESTINATION IN GROUP 'Z_PARA'"],
      ["DESTINATION IN GROUP DEFAULT", "group이 비었거나 DEFAULT면 지금 시스템의 모든 사용 가능한 인스턴스를 써요.", "DESTINATION IN GROUP DEFAULT"],
      ["CALLING meth ON END OF TASK", "콜백 메서드예요. public이고, 필수 입력 파라미터는 clike 타입 p_task 하나뿐이어야 해요. 동적 지정도 돼요.", "CALLING lo_par->on_end ON END OF TASK"],
      ["PERFORMING subr ON END OF TASK", "콜백 서브루틴이에요(같은 프로그램, 정적 지정, clike USING 파라미터 하나).", "PERFORMING on_end ON END OF TASK"]
    ]],
    ["파라미터 목록 (aRFC)", [
      ["EXPORTING", "원격 함수에 값을 넘겨요.", ""],
      ["TABLES / CHANGING", "값을 넘기기만 하고 결과는 여기서 받지 않아요.", ""],
      ["IMPORTING", "쓸 수 없어요. 결과는 콜백에서 RECEIVE의 IMPORTING·TABLES·CHANGING으로 받아요.", ""],
      ["EXCEPTIONS ... resource_failure = n", "pRFC에서 자원이 없을 때예요. MESSAGE를 붙일 수 없어요. system_failure, communication_failure도 쓸 수 있어요.", ""]
    ]],
    ["pRFC 자원 기준 (만족하지 않으면 RESOURCE_FAILURE)", [
      ["사용 가능한 Dialog Work Process", "기본 1개. 예약분이 있어서 실제로는 그보다 더 많이 비어 있어야 해요.", ""],
      ["한 사용자가 쓰는 Dialog WP 비율", "75%. rdisp/rfc_max_own_used_wp", ""],
      ["Dialog 대기열의 대기 요청 비율", "5%. rdisp/rfc_max_queue", ""],
      ["시스템 로그온 비율", "90%. rdisp/rfc_max_login", ""],
      ["자기 로그온 비율", "25%. rdisp/rfc_max_own_login", ""],
      ["통신 항목 사용 비율", "90%. rdisp/rfc_max_comm_entries", ""]
    ], ["기준", "기본값·프로필 파라미터", "예"]]
  ],
  n: [
    "콜백 안에서는 루틴을 끊거나 암묵적 DB 커밋을 일으키는 문장을 쓸 수 없고, 리스트 출력 문장은 실행되지 않아요. 클래스 기반 예외는 콜백 안에서만 처리할 수 있어요(RAISING으로 내보내면 문법 경고).",
    "콜백에 RECEIVE가 없으면 KEEPING TASK를 쓴 것처럼 연결이 남아요. 프로그래밍 오류로 봐야 해요.",
    "pRFC 서버 그룹의 인스턴스는 Dialog WP가 최소 3개, 그중 1개는 비어 있어야 해요. DEFAULT보다 명시적인 서버 그룹이 안전해요. 함수 그룹 SPBT에 병렬 처리 도우미 함수가 있어요.",
    "aRFC는 호출 쪽에서 DB 커밋을 일으켜요(업데이트 중 제외). 여러 번 부른 함수의 실행 순서는 보장되지 않아요.",
    "Destination 없는 aRFC의 로그온 언어는 텍스트 환경 언어예요([[SET LOCALE LANGUAGE]] 영향)."
  ]
},
"WAIT FOR ASYNCHRONOUS TASKS": {
  order: "WAIT FOR ASYNCHRONOUS TASKS [MESSAGING CHANNELS] [PUSH CHANNELS] UNTIL log_exp [UP TO sec SECONDS]",
  g: [
    ["동작", [
      ["log_exp 참", "기다리지 않고 sy-subrc = 0으로 계속해요.", ""],
      ["거짓 + 콜백 있는 aRFC가 남음", "콜백 하나가 실행될 때까지 기다린 뒤 조건을 다시 봐요. 참이면 0, 거짓이고 남은 콜백이 있으면 또 기다려요.", ""],
      ["거짓 + 모든 콜백이 이미 실행됨", "sy-subrc = 4로 계속해요.", ""],
      ["거짓 + 콜백 있는 aRFC가 없음", "기다리지 않고 sy-subrc = 4예요.", ""]
    ], ["상황", "결과", "예"]],
    ["추가 문법", [
      ["MESSAGING CHANNELS", "AMC 메시지도 함께 기다려요(WAIT FOR MESSAGING CHANNELS와 합친 모양).", ""],
      ["PUSH CHANNELS", "APC 메시지도 함께 기다려요.", ""],
      ["UP TO sec SECONDS", "최대 대기 시간(f 타입 양수, 초, 해상도 1밀리초). 넘으면 sy-subrc = 8이에요. 기다릴 콜백이 없으면 무시돼요.", "UP TO '0.5' SECONDS"]
    ]],
    ["sy-subrc", [
      ["0", "조건이 참이에요.", ""],
      ["4", "조건이 거짓이고, 콜백 있는 aRFC나 등록된 AMC·APC 수신자가 없어요.", ""],
      ["8", "조건이 거짓이고 UP TO 시간이 지났어요.", ""]
    ], ["값", "뜻", ""]]
  ],
  n: [
    "WAIT가 프로그램을 멈추면 Work Process가 바뀌고 DB 커밋이 일어나요(업데이트 중 제외). 그래서 DB 커서를 여닫는 SQL 문장 사이에서 쓰면 안 돼요.",
    "기다리는 동안 그때까지 등록된 콜백이 모두 실행돼요. 조건 안의 함수형 메서드 호출은 다시 검사할 때마다 다시 실행돼요.",
    "UP TO로 기다림을 끝내도 남은 콜백이 취소되는 것은 아니에요. 나중에 Work Process가 바뀌면 실행될 수 있어요. 프로그램이 끝날 때까지 끝나지 않은 함수의 콜백만 실행되지 않아요.",
    "sec가 음수면 WAIT_ILLEGAL_TIME_LIMIT 실행 오류가 나요.",
    "주제가 같은 WAIT UP TO(그냥 시간 기다리기)는 [[WAIT]]를 봐요."
  ]
},
"CALL FUNCTION IN BACKGROUND UNIT": {
  src: ["abapcall_function_background_para.htm"],
  p: [
    "oref는 IF_BGRFC_UNIT을 구현한 클래스의 객체를 가리켜야 해요. 이 객체에 Destination, 트랜잭션(정확히 한 번) 방식인지 큐(정확히 한 번 + 순서) 방식인지, 큐 이름이 들어 있어요.",
    "같은 unit 객체로 여러 번 부르면 모든 함수가 한 unit으로 함께 실행돼요. 서로 다른 unit 객체를 한 내부 세션에서 여러 개 쓰면 병렬 처리가 돼요. 큐나 Destination 이름이 다르면 병렬, 같으면 같은 큐에서 차례로 실행돼요.",
    "bgPF(Background Processing Framework)는 bgRFC를 감싸서 오래 걸리는 메서드를 비동기로 돌리게 해 줘요."
  ],
  g: [
    ["파라미터 목록", [
      ["EXPORTING", "값을 넘겨요.", "EXPORTING is_book = ls_book"],
      ["TABLES", "테이블을 넘겨요.", ""],
      ["IMPORTING / CHANGING", "쓸 수 없어요. 결과를 받지 않아요.", ""],
      ["EXCEPTIONS", "쓸 수 없어요.", ""]
    ]],
    ["예외", [
      ["CX_BGRFC_INVALID_UNIT", "oref가 유효하지 않은 객체를 가리켜요(잡을 수 있음).", ""]
    ], ["예외", "원인", ""]]
  ],
  n: [
    "unit 안에서는 COMMIT WORK, ROLLBACK WORK를 쓰거나 암묵적 DB 커밋을 일으키면 안 돼요.",
    "같은 SAP LUW에 업데이트와 bgRFC unit이 함께 있으면 bgRFC는 업데이트가 끝난 뒤 시작돼요. 잘못된 업데이트 레코드를 지우면 연결된 unit도 지워져요. IF_BGRFC_UNIT~SEPARATE_FROM_UPDATE_TASK로 분리할 수 있어요.",
    "다이얼로그 모듈 안에서 등록하고 거기서 COMMIT WORK로 시작하지 않은 bgRFC는 호출한 쪽의 COMMIT WORK로도 시작되지 않아요.",
    "bgRFC 이전에는 IN BACKGROUND TASK ... AS SEPARATE UNIT으로만 병렬 처리가 됐어요. 지금은 여러 unit 객체를 쓰면 돼요."
  ],
  chk: ["예제의 CL_BGRFC_DESTINATION_OUTBOUND=>CREATE, CREATE_TRFC_UNIT 이름은 원문 이 페이지에 없어요. 서버(SE24)에서 확인해요."]
}
});
