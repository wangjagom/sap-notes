// ===== 원본 전체 묶음 2: 흐름·선언·호출 (6) 프로그램·프로시저 호출과 빠져나가기 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["실행 프로그램 흐름 (SUBMIT 뒤)","abenreporting_process.htm","call",0,"SUBMIT으로 실행 프로그램을 부르면 새 내부 세션에 프로그램을 올리고, 정해진 순서대로 이벤트를 일으켜요. LOAD-OF-PROGRAM → 기본값 → INITIALIZATION → 셀렉션 화면 → START-OF-SELECTION → (GET) → END-OF-SELECTION → 기본 리스트 순서예요.","REPORT zflight_list.\nPARAMETERS pa_carr TYPE s_carr_id DEFAULT 'LH'.\n\nINITIALIZATION.\n  \" 셀렉션 화면 전에 한 번\nSTART-OF-SELECTION.\n  SELECT * FROM sflight WHERE carrid = @pa_carr INTO TABLE @DATA(lt).\nEND-OF-SELECTION.\n  cl_demo_output=>display( lt ).",""],
["SUBMIT, 셀렉션 화면 값 넘기기 (WITH, USING SELECTION-SET)","abapsubmit_interface.htm","call",0,"SUBMIT으로 부르는 프로그램의 셀렉션 화면에 값을 넣는 추가 문법이에요. 변형(variant), 셀렉션 테이블(rspar), 개별 WITH, 동적 선택(FREE SELECTIONS)으로 넣고, 어느 화면을 쓸지·보여 줄지도 정해요.","DATA lr_carr TYPE RANGE OF s_carr_id.\nlr_carr = VALUE #( ( sign = 'I' option = 'EQ' low = 'LH' )\n                   ( sign = 'I' option = 'EQ' low = 'AA' ) ).\n\nSUBMIT zflight_list\n  WITH pa_date = sy-datum\n  WITH so_carr IN lr_carr\n  VIA SELECTION-SCREEN\n  AND RETURN.",""],
["SUBMIT, 리스트·스풀 옵션 (EXPORTING LIST TO MEMORY, TO SAP-SPOOL)","abapsubmit_list_options.htm","call",0,"불린 프로그램의 기본 리스트를 화면 대신 ABAP 메모리에 저장하거나(EXPORTING LIST TO MEMORY) 스풀로 보내요(TO SAP-SPOOL). 리스트 폭·페이지 길이도 정할 수 있어요.","SUBMIT zflight_list\n  WITH pa_carr = 'LH'\n  EXPORTING LIST TO MEMORY\n  AND RETURN.\n\nDATA lt_list TYPE STANDARD TABLE OF abaplist WITH EMPTY KEY.\nCALL FUNCTION 'LIST_FROM_MEMORY'\n  TABLES    listobject = lt_list\n  EXCEPTIONS not_found = 1 OTHERS = 2.",""],
["SUBMIT, VIA JOB (백그라운드 잡)","abapsubmit_via_job.htm","call",0,"불린 프로그램을 바로 실행하지 않고 백그라운드 잡의 한 단계로 예약해요. 잡 번호는 JOB_OPEN으로 받고, 다 넣은 뒤 JOB_CLOSE로 잡을 닫아 시작해요. AND RETURN과 같이 써야 해요.","DATA lv_jobcount TYPE tbtcjob-jobcount.\nCALL FUNCTION 'JOB_OPEN'\n  EXPORTING jobname  = 'ZFLIGHT_JOB'\n  IMPORTING jobcount = lv_jobcount.\n\nSUBMIT zflight_list WITH pa_carr = 'LH'\n  VIA JOB 'ZFLIGHT_JOB' NUMBER lv_jobcount\n  AND RETURN.\n\nCALL FUNCTION 'JOB_CLOSE'\n  EXPORTING jobname   = 'ZFLIGHT_JOB'\n            jobcount  = lv_jobcount\n            strtimmed = abap_true.",""],
["CALL TRANSACTION, USING (배치 입력 테이블)","abapcall_transaction_using.htm","call",0,"트랜잭션을 BDCDATA 테이블(배치 입력 테이블)로 실행해요. 화면 번호, 필드 이름, 값, OK 코드를 미리 채워 두면 사용자 입력 없이 트랜잭션 화면을 자동으로 진행해요. 결과는 sy-subrc와 MESSAGES INTO로 받아요.","DATA gt_bdc TYPE STANDARD TABLE OF bdcdata WITH EMPTY KEY.\nDATA gt_msg TYPE STANDARD TABLE OF bdcmsgcoll WITH EMPTY KEY.\n\ngt_bdc = VALUE #(\n  ( program = 'SAPMTEST' dynpro = '0100' dynbegin = 'X' )\n  ( fnam = 'GV_CARRID' fval = 'LH' )\n  ( fnam = 'BDC_OKCODE' fval = '=SAVE' ) ).\n\nCALL TRANSACTION 'ZFLIGHT' WITH AUTHORITY-CHECK\n  USING gt_bdc MODE 'N' UPDATE 'S'\n  MESSAGES INTO gt_msg.",""],
["CALL TRANSACTION, 권한 검사 (WITH|WITHOUT AUTHORITY-CHECK)","abapcall_transaction_authority.htm","auth",0,"CALL TRANSACTION을 실행하기 전에 사용자가 그 트랜잭션을 실행할 권한이 있는지 검사할지 정해요. WITH AUTHORITY-CHECK가 권장 방식이고, 둘 다 안 쓰는 옛 모양은 쓰지 말아야 해요.","TRY.\n    CALL TRANSACTION 'SE38' WITH AUTHORITY-CHECK.\n  CATCH cx_sy_authorization_error.\n    MESSAGE 'No authorization' TYPE 'E'.\nENDTRY.",""],
["프로시저 호출 (내부·외부, 프로그램 그룹)","abencall_procedures.htm","call",0,"프로시저(메서드, 함수 모듈, 서브루틴)를 같은 프로그램에서 부르면 내부 호출, 다른 프로그램의 것을 부르면 외부 호출이에요. 외부 호출 때 대상 프로그램이 내부 세션에 올라오고 프로그램 그룹에 속하게 돼요. 외부 호출은 전역 클래스 메서드와 함수 모듈만 쓰는 게 안전해요.","\" 내부 호출\nlo_local->run( ).\n\n\" 외부 호출 (권장)\nzcl_flight_api=>get_flights( iv_carrid = 'LH' ).\nCALL FUNCTION 'Z_FLIGHT_READ' EXPORTING iv_carrid = 'LH'.\n\n\" 외부 호출 (비권장)\nPERFORM calc IN PROGRAM zother IF FOUND.",""],
["메서드 호출 (단독·함수형·체인)","abenmethod_calls_static.htm","oo",0,"메서드를 정적으로 부르는 세 모양이에요. 문장 하나로 부르는 단독 호출, 식 안에서 반환값을 쓰는 함수형 호출, 반환된 참조에 이어서 다음 메서드를 부르는 메서드 체인이에요.","lo_flight->book( iv_seats = 2 ).                  \" 단독 호출\nlcl_log=>write( `start` ).                        \" 정적 메서드\nIF lo_flight->is_full( ).                         \" 함수형 호출\nENDIF.\nDATA(gv_name) = lo_plan->get_flight( 1 )->get_name( ).  \" 체인\nlcl_factory=>create( )->run( ).                   \" 체인 단독 호출",""],
["super->meth( ) (상위 클래스 메서드 호출)","abapcall_method_meth_super.htm","oo",0,"하위 클래스에서 다시 정의한(REDEFINITION) 메서드 안에서 바로 위 상위 클래스의 같은 메서드 구현을 불러요. 하위 클래스 생성자에서는 super->constructor로 상위 생성자를 꼭 불러요.","CLASS lcl_car IMPLEMENTATION.\n  METHOD constructor.\n    super->constructor( iv_wheels = 4 ).\n  ENDMETHOD.\n  METHOD describe.\n    rv_text = super->describe( ) && ` (car)`.\n  ENDMETHOD.\nENDCLASS.",""],
["메서드 파라미터 전달 (EXPORTING·IMPORTING·RECEIVING ...)","abapcall_method_parameters.htm","oo",0,"메서드를 부를 때 실제 파라미터를 형식 파라미터에 연결하는 문법이에요. 입력은 EXPORTING, 출력은 IMPORTING, 입출력은 CHANGING, 반환값은 RECEIVING, 옛 예외는 EXCEPTIONS로 적어요. 입력만 있으면 EXPORTING을 생략할 수 있어요.","lo_f->set( 'LH' ).                              \" 입력 하나(또는 PREFERRED)\nlo_f->set( iv_carrid = 'LH' iv_connid = '0400' ).\nlo_f->get( EXPORTING iv_id   = 1\n           IMPORTING ev_name = DATA(gv_name)\n           CHANGING  ct_log  = gt_log ).\nlo_f->calc( EXPORTING iv_x = 2 RECEIVING rv_y = DATA(gv_y) ).",""],
["동적 파라미터 표 (PARAMETER-TABLE, EXCEPTION-TABLE)","abapcall_method_parameter_tables.htm","test",0,"동적 호출(CALL METHOD (name), CALL FUNCTION, CREATE OBJECT ... TYPE (name))에서 실제 파라미터와 예외를 내부 테이블로 넘겨요. 이름·종류·값 참조를 줄마다 적어요.","DATA(lt_par) = VALUE abap_parmbind_tab(\n  ( name  = 'IV_CARRID'\n    kind  = cl_abap_objectdescr=>exporting\n    value = REF #( lv_carrid ) )\n  ( name  = 'RV_COUNT'\n    kind  = cl_abap_objectdescr=>receiving\n    value = REF #( lv_count ) ) ).\n\nCALL METHOD lo_obj->('COUNT_FLIGHTS') PARAMETER-TABLE lt_par.",""],
["처리 블록 빠져나가기 (RETURN, EXIT, CHECK, STOP)","abenleave_processing_blocks.htm","call",0,"처리 블록(프로시저, 이벤트 블록, 다이얼로그 모듈)을 끝까지 실행하지 않고 빠져나가는 방법을 정리했어요. 프로시저는 RETURN으로 빠져나가는 것이 가이드라인이에요. 루프 밖의 EXIT, CHECK도 블록을 끝내지만 이벤트 블록마다 동작이 조금 달라요.","METHOD check_flight.\n  IF iv_carrid IS INITIAL.\n    RETURN.                 \" 권장\n  ENDIF.\n  CHECK iv_connid IS NOT INITIAL.   \" 루프 밖: 거짓이면 메서드 종료\n  ...\nENDMETHOD.",""]
);

Object.assign(DETAIL, {
"실행 프로그램 흐름 (SUBMIT 뒤)": {
  lvl: "심화", pre: ["SUBMIT", "CALL TRANSACTION", "LEAVE TO TRANSACTION"],
  order: "LOAD-OF-PROGRAM → PARAMETERS·SELECT-OPTIONS 기본값 → INITIALIZATION → 셀렉션 화면(AT SELECTION-SCREEN ...) → START-OF-SELECTION → GET(논리 DB) → END-OF-SELECTION → 기본 리스트",
  p: ["프로그램을 부르는 방법은 두 가지예요. 실행 프로그램은 [[SUBMIT]]으로, 트랜잭션 코드는 [[CALL TRANSACTION]]이나 [[LEAVE TO TRANSACTION]]으로 불러요. 둘 다 새 내부 세션에서 실행돼요.", "셀렉션 화면에 입력 필드나 버튼이 하나라도 있으면 화면 처리를 끝까지 해요. SUBMIT의 selscreen_options 값은 INITIALIZATION과 AT SELECTION-SCREEN OUTPUT 사이에 들어가요.", "기본 리스트가 비어 있으면 그대로 끝나고, 스풀 리스트면 스풀로 보내고 끝나요. EXPORTING LIST TO MEMORY면 ABAP 메모리에 저장하고 끝나요. 그 밖에는 화면 리스트로 보여 주고, 사용자가 리스트를 닫으면 끝나요.", "셀렉션 화면을 보여 줬다면 기본 리스트를 닫은 뒤 프로그램을 다시 불러요. 그래서 사용자는 다시 셀렉션 화면을 보게 돼요.", "이벤트 블록을 프로그램에서 직접 일으키는 방법은 SET USER-COMMAND(클래식 리스트)와 PUT(논리 DB)뿐이고, 둘 다 사실상 옛 문법이에요."],
  g: [
    ["이벤트 순서", [
      ["LOAD-OF-PROGRAM", "프로그램 생성자", "LOAD-OF-PROGRAM"],
      ["INITIALIZATION", "셀렉션 화면 전에 한 번. 기본값을 바꿀 때 써요.", ""],
      ["AT SELECTION-SCREEN ...", "셀렉션 화면 처리 이벤트", ""],
      ["START-OF-SELECTION", "주 처리. 실행 프로그램의 기본 이벤트예요.", ""],
      ["GET node", "논리 DB와 연결된 경우", ""],
      ["END-OF-SELECTION", "마지막 처리", ""]
    ], ["단계", "설명", "비고"]]
  ],
  n: [
    "나머지 옵션과 주의는 [[실행 프로그램 흐름 (SUBMIT 뒤), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenabap_execution.htm",
    "abenabap_program_call.htm",
    "abenabap_submit_report.htm",
    "abencall_event_blocks.htm"
  ]
},
"SUBMIT, 셀렉션 화면 값 넘기기 (WITH, USING SELECTION-SET)": {
  lvl: "기본", pre: [],
  order: "값이 들어가는 순서: USING SELECTION-SET(변형) → WITH SELECTION-TABLE → 개별 WITH (뒤에 들어간 값이 앞 값을 덮어써요)",
  g: [
    ["화면 고르기·보여 주기", [
      ["USING SELECTION-SCREEN dynnr", "표준 셀렉션 화면(1000) 대신 쓸 셀렉션 화면 번호", ""],
      ["VIA SELECTION-SCREEN", "셀렉션 화면을 사용자에게 보여 줘요. 없으면 화면 없이 넘긴 값으로 바로 실행해요.", ""]
    ], ["추가 문법", "하는 일", "비고"]],
    ["값 넣기 (selscreen_parameters)", [
      ["USING SELECTION-SET variant", "셀렉션 화면 변형의 값을 모두 넣어요. 없는 변형이면 오류 메시지가 나요.", "USING SELECTION-SET 'DAILY'"],
      ["USING SELECTION-SETS OF PROGRAM prog", "다른 프로그램의 변형을 써요.", ""],
      ["WITH SELECTION-TABLE rspar", "RSPARAMS 줄 타입 테이블로 여러 값을 한꺼번에 넣어요(SELNAME, KIND P/S, SIGN, OPTION, LOW, HIGH).", ""],
      ["WITH p = val / WITH p EQ val", "PARAMETERS 하나에 값", "WITH pa_carr = 'LH'"],
      ["WITH s op val [SIGN i]", "SELECT-OPTIONS에 한 줄(EQ, NE, CP, GT ...)", "WITH s_conn GE '0400'"],
      ["WITH s BETWEEN v1 AND v2 [SIGN i]", "범위 한 줄", ""]
    ], ["추가 문법", "하는 일", "예"]]
  ],
  n: [
    "같은 SELECT-OPTIONS에 WITH를 여러 번 쓰면 줄이 쌓여 여러 줄 레인지가 돼요. 같은 PARAMETERS에 여러 번 쓰면 마지막 값만 남아요.",
    "셀렉션 화면은 실행 프로그램의 파라미터 인터페이스로 볼 수 있어요. NO-DISPLAY 파라미터에도 값을 넘길 수 있어요.",
    "화면 요소가 없는 필드(NO-DISPLAY)에는 변환 루틴·화면 형식 조정이 적용되지 않으니 내부 형식으로 넘겨요.",
    "나머지 옵션과 주의는 [[SUBMIT, 셀렉션 화면 값 넘기기 (WITH, USING SELECTION-SET), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abapsubmit_selscreen_parameters.htm"
  ]
},
"SUBMIT, 리스트·스풀 옵션 (EXPORTING LIST TO MEMORY, TO SAP-SPOOL)": {
  lvl: "심화", pre: [],
  g: [
    ["list_options", [
      ["LINE-SIZE width", "기본 리스트 폭. 불린 프로그램의 REPORT 문에 같은 옵션이 있으면 그쪽이 이겨요.", ""],
      ["LINE-COUNT page_lines", "페이지 길이", ""],
      ["EXPORTING LIST TO MEMORY", "리스트를 ABAP 메모리에 저장해요. AND RETURN과 같이 써요. LIST_FROM_MEMORY, WRITE_LIST, LIST_TO_ASCI 함수 모듈로 다뤄요.", ""],
      ["TO SAP-SPOOL spool_options", "스풀 리스트로 만들어 스풀로 보내요.", ""]
    ], ["추가 문법", "하는 일", "비고"]],
    ["spool_options", [
      ["SPOOL PARAMETERS pri_params", "PRI_PARAMS 타입 스풀 파라미터", ""],
      ["ARCHIVE PARAMETERS arc_params", "ArchiveLink 보관 파라미터(ARC_PARAMS)", ""],
      ["WITHOUT SPOOL DYNPRO", "기본 스풀 대화 상자를 띄우지 않아요.", "항상 붙여요"]
    ], ["추가 문법", "하는 일", "비고"]]
  ],
  n: [
    "list_options는 처음 실행에만 효과가 있어요. 셀렉션 화면을 보여 주면 프로그램을 다시 부를 때 무시돼서 스풀 대신 화면 리스트가 나와요. 그래서 VIA SELECTION-SCREEN과 같이 쓰지 않아요.",
    "PRI_PARAMS·ARC_PARAMS는 함수 모듈 GET_PRINT_PARAMETERS로 채워요. 출력 파라미터 VALID로 일관성을 확인해요.",
    "스풀 파라미터 없이 WITHOUT SPOOL DYNPRO만 쓰는 것은 ABAP Objects 밖에서만 돼요."
  ],
  src: [
    "abapsubmit_print_parameters.htm"
  ]
},
"SUBMIT, VIA JOB (백그라운드 잡)": {
  lvl: "심화", pre: [],
  p: ["실행은 세 단계예요. ① SUBMIT 때 프로그램을 내부 세션에 올리고 START-OF-SELECTION 전까지(LOAD-OF-PROGRAM, INITIALIZATION, 셀렉션 화면) 실행해요. VIA SELECTION-SCREEN이면 사용자가 화면을 편집하고 '잡에 넣기'를 눌러요. ② 입력값을 내부 변형에 저장해 잡 단계로 예약해요. ③ 잡이 시작되면 백그라운드 세션에서 프로그램 전체를 실행해요.", "백그라운드 세션의 사용자·클라이언트는 현재 세션과 같아요. USER로 사용자를, LANGUAGE로 언어를 바꿀 수 있어요."],
  g: [
    ["모양", [
      ["VIA JOB job NUMBER n", "잡 이름과 JOB_OPEN이 준 잡 번호", ""],
      ["USER user", "잡 단계를 실행할 사용자. 권한 검사 대상이에요.", ""],
      ["LANGUAGE lang", "백그라운드 세션 언어", ""],
      ["AND RETURN", "VIA JOB에는 꼭 같이 써요.", ""],
      ["sy-subrc", "0 예약 성공, 4 사용자가 셀렉션 화면에서 취소, 8 예약 중 오류(내부 JOB_SUBMIT 호출), 12 내부 번호 할당 오류", ""]
    ]]
  ],
  n: [
    "스풀 파라미터를 함께 주려면 TO SAP-SPOOL SPOOL PARAMETERS ... WITHOUT SPOOL DYNPRO를 같이 써요.",
    "잡을 닫고 시작하는 것은 JOB_CLOSE 함수 모듈의 몫이에요(STRTIMMED, SDLSTRTDT 등)."
  ]
},
"CALL TRANSACTION, USING (배치 입력 테이블)": {
  lvl: "기본", pre: [],
  g: [
    ["BDCDATA 컴포넌트", [
      ["PROGRAM", "불린 트랜잭션의 프로그램 이름 (새 화면 줄에만)", "SAPMTEST"],
      ["DYNPRO", "처리할 화면 번호", "0100"],
      ["DYNBEGIN", "새 화면 시작 표시 X", "X"],
      ["FNAM", "채울 화면 필드 이름이나 제어 문(BDC_OKCODE, BDC_CURSOR, BDC_SUBSCR)", "BDC_OKCODE"],
      ["FVAL", "필드 값이나 제어 값", "=SAVE"]
    ], ["필드", "내용", "예"]],
    ["추가 문법", [
      ["MODE 'A'", "모든 화면을 보여 줘요(기본값).", ""],
      ["MODE 'E'", "오류가 난 화면만 보여 줘요.", ""],
      ["MODE 'N'", "화면을 보여 주지 않아요.", ""],
      ["MODE 'P'", "화면 없이 실행하되 디버깅할 수 있어요.", ""],
      ["UPDATE 'A' / 'S' / 'L'", "비동기 / 동기 / 로컬 업데이트", ""],
      ["OPTIONS FROM opt", "CTU_PARAMS 구조로 MODE, UPDATE, 기본 화면 크기(DEFSIZE), COMMIT 뒤 계속(RACOMMIT), NOBINPT 등을 정해요. MODE·UPDATE와 같이 못 써요.", ""]
    ], ["옵션", "하는 일", "비고"]],
    ["sy-subrc", [
      ["0", "트랜잭션을 성공적으로 처리했어요.", ""],
      ["1000 미만", "트랜잭션 안의 오류. 메시지는 MESSAGES INTO로 받아요.", ""],
      ["1001", "처리 오류", ""]
    ], ["값", "의미", "비고"]]
  ],
  n: [
    "불린 프로그램에서는 sy-binpt가 X예요. 이 트랜잭션이 도는 동안 다른 CALL TRANSACTION USING은 할 수 없어요.",
    "배치 입력 테이블 실행은 진짜 배치 입력 세션 실행과 같지 않아요. 가능하면 BAPI 같은 API를 쓰는 게 안정적이에요.",
    "BDC_OKCODE 값 앞의 =나 /는 기능 코드 종류를 나타내요(=SAVE, /00 엔터 등).",
    "나머지 옵션과 주의는 [[CALL TRANSACTION, USING (배치 입력 테이블), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenbatch_input_table.htm"
  ]
},
"CALL TRANSACTION, 권한 검사 (WITH|WITHOUT AUTHORITY-CHECK)": {
  lvl: "심화", pre: [],
  g: [
    ["추가 문법", [
      ["WITH AUTHORITY-CHECK", "실행 전에 권한 객체 S_TCODE와 SE93에서 트랜잭션에 지정한 권한 객체를 검사해요. 권한이 없으면 CX_SY_AUTHORIZATION_ERROR 예외가 나요.", "권장"],
      ["WITHOUT AUTHORITY-CHECK", "검사하지 않는다는 것을 명시해요. 검사가 필요 없다는 판단을 보여 주는 표시예요.", ""],
      ["둘 다 없음", "옛 모양이에요. 옛 동작대로 일부 검사만 해요.", "쓰지 말 것"],
      ["AND SKIP FIRST SCREEN", "첫 화면의 필수 필드가 SPA/GPA 파라미터로 채워지면 첫 화면을 건너뛰어요.", ""]
    ]]
  ],
  n: [
    "WITH AUTHORITY-CHECK는 AUTHORITY-CHECK 문, AUTHORITY_CHECK_TCODE 함수 모듈, TCDCOUPLES 테이블에 기댄 예전 검사를 대신해요.",
    "CALL TRANSACTION은 새 내부 세션에서 트랜잭션을 실행하고, 끝나면 부른 곳으로 돌아와요. 불린 쪽에서 LEAVE PROGRAM 등으로 끝내면 돌아와요."
  ],
  src: [
    "abenabap_call_transaction.htm",
    "abapcall_transaction_standard.htm"
  ]
},
"프로시저 호출 (내부·외부, 프로그램 그룹)": {
  lvl: "기본", pre: [],
  p: ["외부 호출용으로 만든 프로시저: 호출 위치에서 보이는 전역 클래스 메서드, 함수 풀의 함수 모듈, 참조로 넘겨받은 다른 프로그램 지역 클래스의 메서드예요.", "외부 호출용이 아니지만 부를 수는 있는 것(피해요): 실행 프로그램·모듈 풀·함수 풀·서브루틴 풀의 서브루틴, 절대 타입 이름으로 동적으로 지정한 지역 클래스 정적 메서드예요.", "처음 외부 호출을 하면 그 컴파일 단위를 호출한 프로그램의 내부 세션에 올려요. 클래스 풀이 아니면 LOAD-OF-PROGRAM도 일어나요.", "프로그램 그룹: 내부 세션 안 프로그램들은 주 프로그램 그룹 하나와 추가 프로그램 그룹 여러 개로 묶여요. 그룹은 TABLES 작업 영역, 화면, 리스트 같은 자원을 함께 써요. 전역 클래스와 함수 풀은 항상 자기 그룹의 주 프로그램이라 안전하지만, 서브루틴·지역 클래스 외부 호출은 어느 그룹에 속할지가 실행 순서에 따라 달라져 위험해요.", "고정 소수점 연산: 외부 호출된 프로시저는 자기 프로그램의 '고정 소수점 연산' 속성대로 실행되고, 넘겨받은 실제 파라미터도 그 속성대로 다뤄요. 그래서 어느 프로그램에서도 이 속성을 끄지 않는 게 좋아요."],
  g: [
    ["호출 종류", [
      ["내부 호출", "같은 컴파일 단위의 프로시저. 같은 전역 데이터를 써요.", "lo->m( ), PERFORM sub."],
      ["외부 호출 (안전)", "전역 클래스 메서드, 함수 모듈", "zcl_a=>m( ), CALL FUNCTION"],
      ["외부 호출 (위험)", "다른 프로그램의 서브루틴, 지역 클래스", "PERFORM sub IN PROGRAM prog"],
      ["원격·비동기", "RFC, 업데이트 태스크 등은 다른 세션에서 실행돼요.", "CALL FUNCTION ... DESTINATION"]
    ], ["종류", "설명", "예"]]
  ],
  src: [
    "abencall_processing_blocks.htm",
    "abencall_procedures_intern.htm",
    "abencall_procedures_extern.htm",
    "abenprogram_groups.htm",
    "abenfixed_point_arith_external.htm"
  ]
},
"메서드 호출 (단독·함수형·체인)": {
  lvl: "기본", pre: [],
  p: ["메서드 이름 지정: 같은 클래스 안에서는 meth, 인스턴스 메서드는 oref->meth, 정적 메서드는 class=>meth, 인터페이스 메서드는 oref->intf~meth나 iref->meth, 상위 구현은 super->meth예요.", "함수형 호출은 RETURNING 반환값이 있는 메서드를 식 위치(대입 오른쪽, 논리식, 다른 호출의 실제 파라미터 등)에 써요. 반환값이 구조체면 바로 -comp, 참조면 ->로 이어 쓸 수 있어요.", "메서드 체인은 앞 메서드가 돌려준 참조로 다음 인스턴스 메서드를 불러요. 마지막에 메서드 대신 속성(->attr)에 접근할 수도 있어요.", "메서드를 부르는 순간 sy-subrc는 0이 돼요."],
  g: [
    ["모양", [
      ["meth( ).", "파라미터 없는 단독 호출", "lo->run( )."],
      ["meth( a ).", "입력 파라미터 하나(또는 PREFERRED PARAMETER)", "lo->set( 'LH' )."],
      ["meth( p1 = a1 p2 = a2 ).", "입력 파라미터 여러 개", ""],
      ["meth( EXPORTING ... IMPORTING ... CHANGING ... RECEIVING ... ).", "모든 종류 파라미터", ""],
      ["... = meth( ... )", "함수형 호출", "DATA(lv) = lo->get( )."],
      ["meth( )->meth2( )", "체인 호출", ""]
    ], ["모양", "설명", "예"]]
  ],
  n: [
    "함수형 호출로 식 위치에 쓰면 EXCEPTIONS(옛 예외)를 처리할 수 없어요. 옛 예외가 있는 메서드는 단독 호출로 불러요.",
    "같은 이름의 내장 함수가 있으면 클래스 안에서는 메서드가 우선해요.",
    "나머지 옵션과 주의는 [[메서드 호출 (단독·함수형·체인), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenmethod_calls.htm",
    "abapcall_method_static_short.htm",
    "abapcall_method_meth_ident_stat.htm",
    "abapcall_method_functional.htm",
    "abapcall_method_static_chain.htm"
  ]
},
"super->meth( ) (상위 클래스 메서드 호출)": {
  lvl: "기본", pre: [],
  g: [
    ["모양", [
      ["super->meth( ... )", "REDEFINITION한 메서드 안에서 바로 위 상위 클래스의 구현을 불러요. oref->meth와 같은 위치, 같은 파라미터 규칙이에요.", ""],
      ["super->constructor( ... )", "하위 클래스 인스턴스 생성자 안에서 상위 생성자를 불러요. 꼭 불러야 해요.", ""]
    ]]
  ],
  n: [
    "super->constructor를 부르기 전에는 me->와 인스턴스 성분에 접근할 수 없고, RETURN·CHECK로 생성자를 빠져나갈 수 없어요.",
    "상위 생성자는 한 번만, 그리고 생성자 안에서만 부를 수 있어요.",
    "super->meth는 같은 이름의 메서드에만 쓸 수 있어요. 상위 클래스의 다른 메서드는 그냥 meth( )로 불러요(다시 정의됐으면 하위 구현이 실행돼요)."
  ]
},
"메서드 파라미터 전달 (EXPORTING·IMPORTING·RECEIVING ...)": {
  lvl: "기본", pre: [],
  order: "EXPORTING → IMPORTING → CHANGING → RECEIVING → EXCEPTIONS",
  g: [
    ["파라미터 목록", [
      ["EXPORTING p = a", "입력 파라미터에 값을 넘겨요. 함수·식도 돼요.", ""],
      ["IMPORTING p = a", "출력 파라미터 값을 받아요. DATA( ) 인라인 선언도 돼요.", "IMPORTING ev = DATA(lv)"],
      ["CHANGING p = a", "입출력 파라미터", ""],
      ["RECEIVING r = a", "반환값을 받아요(단독 호출일 때).", ""],
      ["EXCEPTIONS e1 = n1 ... [OTHERS = n] [error_message = n]", "옛 비클래스 예외를 sy-subrc 값으로 받아요.", ""]
    ], ["추가 문법", "하는 일", "예"]]
  ],
  n: [
    "입력 파라미터만 넘길 때는 EXPORTING을 생략해요. meth( p1 = a1 ).",
    "선택 파라미터는 생략할 수 있어요. 받았는지는 메서드 안에서 [[IS SUPPLIED]]로 확인해요.",
    "실제 파라미터는 왼쪽부터 계산돼요. 앞쪽 식 결과가 뒤쪽에 영향을 줄 수 있어요.",
    "EXCEPTIONS에 없는 옛 예외가 나면 실행 오류예요. OTHERS로 모두 받을 수 있어요."
  ]
},
"동적 파라미터 표 (PARAMETER-TABLE, EXCEPTION-TABLE)": {
  lvl: "심화", pre: [],
  g: [
    ["메서드·객체 생성용 (타입 풀 ABAP)", [
      ["PARAMETER-TABLE ptab", "ABAP_PARMBIND_TAB(HASHED, 줄 ABAP_PARMBIND). 필수 파라미터마다 한 줄, 선택 파라미터는 원하면 한 줄.", ""],
      ["- NAME", "형식 파라미터 이름(대문자, c 30)", "'IV_CARRID'"],
      ["- KIND", "CL_ABAP_OBJECTDESCR=>EXPORTING / IMPORTING / CHANGING / RECEIVING (호출자 관점). 비우면 검사하지 않아요.", ""],
      ["- VALUE", "실제 파라미터를 가리키는 데이터 참조(REF TO data)", "REF #( lv )"],
      ["EXCEPTION-TABLE etab", "ABAP_EXCPBIND_TAB. NAME(옛 예외 이름, OTHERS 가능)과 VALUE(sy-subrc 값)", ""]
    ], ["항목", "내용", "예"]],
    ["함수 모듈용 (CALL FUNCTION)", [
      ["PARAMETER-TABLE ptab", "ABAP_FUNC_PARMBIND_TAB. KIND는 ABAP_FUNC_EXPORTING / IMPORTING / TABLES / CHANGING (호출자 관점)", ""],
      ["EXCEPTION-TABLE etab", "ABAP_FUNC_EXCPBIND_TAB", ""]
    ], ["항목", "내용", "예"]]
  ],
  n: [
    "없는 파라미터 이름이나 맞지 않는 KIND를 넣으면 CX_SY_DYN_CALL_PARAM_NOT_FOUND 같은 잡을 수 있는 예외가 나요.",
    "VALUE 참조가 가리키는 데이터 객체 타입이 형식 파라미터 타이핑에 맞아야 해요. 불일치는 CX_SY_DYN_CALL_ILLEGAL_TYPE이에요.",
    "PARAMETER-TABLE을 쓰면 다른 파라미터 목록(EXPORTING 등)은 같이 쓸 수 없어요."
  ],
  chk: [
    "동적 호출 예외 클래스(CX_SY_DYN_CALL_*)의 종류별 발생 조건은 abapcall_method_dynamic.htm 원문에서 다시 확인해요."
  ],
  src: [
    "abapcall_method_parameter_tables.htm",
    "abapcall_function_dynamic.htm",
    "abapcreate_object_para_tables.htm"
  ]
},
"처리 블록 빠져나가기 (RETURN, EXIT, CHECK, STOP)": {
  lvl: "기본", pre: ["LEAVE PROGRAM"],
  p: ["정상 종료: 블록 끝(END... 문, 또는 이벤트 블록의 마지막 문장)에 닿으면 끝나요. 프로시저는 호출한 곳 다음으로 돌아가고 값 전달 출력 파라미터를 넘겨요. 다이얼로그 모듈은 화면 흐름 로직으로, 이벤트 블록은 런타임으로 돌아가요.", "루프 안의 EXIT, CHECK, CONTINUE는 루프에만 작용해요. 루프 밖에서는 처리 블록을 끝내요.", "프로그램 전체를 끝내려면 [[LEAVE PROGRAM]]을 써요."],
  g: [
    ["문장", [
      ["RETURN", "현재 처리 블록을 끝내요. 프로시저를 빠져나갈 때 권장해요.", "RETURN"],
      ["EXIT (루프 밖)", "현재 처리 블록을 끝내요. LOAD-OF-PROGRAM은 못 빠져나가요. START-OF-SELECTION·GET에서 쓰면 남은 리포팅 이벤트 없이 바로 기본 리스트를 보여 줘요.", ""],
      ["CHECK log_exp (루프 밖)", "조건이 거짓이면 처리 블록을 끝내요. 프로시저에서는 IF NOT ... RETURN과 같아요. GET에서 쓰면 그 노드의 하위 노드를 읽지 않아요.", ""],
      ["STOP", "START-OF-SELECTION 등 리포팅 이벤트를 끝내고 END-OF-SELECTION으로 가요(옛 문법 성격).", "STOP"],
      ["LEAVE PROGRAM", "프로그램 전체를 끝내요.", ""]
    ], ["문장", "동작", "더 보기"]]
  ],
  n: [
    "가이드라인: 프로시저를 빠져나갈 때는 RETURN만 써요. EXIT·CHECK는 루프 안에서 쓰는 것으로 생각해야 읽기 쉬워요."
  ],
  src: [
    "abenleave_program_units.htm",
    "abenabap_leave_program.htm",
    "abenend_processing_blocks.htm",
    "abapexit_processing_blocks.htm",
    "abapcheck_processing_blocks.htm",
    "abenleave_loops.htm"
  ]
}
});
