// ===== 원본 전체 묶음 10: 프로그램 구조·문법 요소·실행 환경 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["ABAP Platform (ABAP Cloud / Classic ABAP)", "abenabap_platform.htm", "prog", 0, "ABAP 프로그램을 만들고 실행하는 기술 기반이에요. 쓰는 방식에 따라 제약이 있는 ABAP Cloud(BTP ABAP Environment, S/4HANA Cloud)와 제약이 없는 Classic ABAP(S/4HANA 온프레미스 등)으로 나뉘어요.", "\" ABAP Cloud: 언어 버전 'ABAP for Cloud Development', Released API만, ADT만\n\" Classic ABAP: Standard ABAP, 모든 저장소 객체, SE80과 ADT 모두\n\" 사용자 이름은 두 쪽 모두 Released API로 읽을 수 있어요\nFINAL(lv_user) = cl_abap_context_info=>get_user_technical_name( ).", ""],
["ABAP 개요 (AS ABAP, 프로그래밍 모델, 특징)", "abenabap_overview.htm", "prog", 0, "ABAP은 SAP가 업무용 프로그램을 만들려고 만든 4세대 언어예요. AS ABAP 위에서 실행되고, DB 접근·인터널 테이블·LUW·RFC·XML 처리를 언어 안에 품고 있어요.", "\" 객체 지향 모델(권장)과 절차 모델(함수 모듈)을 함께 쓸 수 있어요\nCLASS lcl_flight DEFINITION.\n  PUBLIC SECTION.\n    METHODS get_count RETURNING VALUE(rv_count) TYPE i.\nENDCLASS.\nCLASS lcl_flight IMPLEMENTATION.\n  METHOD get_count.\n    SELECT COUNT(*) FROM sflight INTO @rv_count.\n  ENDMETHOD.\nENDCLASS.", ""],
["세션과 메모리 영역 (사용자 세션, ABAP 세션, 내부 세션)", "abenmemory_organization.htm", "prog", 0, "ABAP 프로그램은 AS 인스턴스 → 사용자 세션 → ABAP 세션 → 내부 세션 안에서 실행돼요. 층마다 쓸 수 있는 메모리가 달라요: Shared Memory, User Memory(SPA/GPA), ABAP Memory, 세션 메모리.", "SET PARAMETER ID 'CAR' FIELD 'LH'.        \" User Memory (사용자 세션)\nEXPORT carrid = 'LH' TO MEMORY ID 'ZFL'.  \" ABAP Memory (호출 순서)\nDATA(lo_info) = NEW cl_session_info( ).   \" 지금 세션 정보\nFINAL(lv_inst) = cl_abap_syst=>get_instance_name( ).", ""],
["내부 세션 안의 프로그램 (프로그램 그룹)", "abeninternal_session.htm", "prog", 0, "내부 세션 하나에 여러 프로그램이 프로그램 그룹으로 묶여 올라가요. SUBMIT·트랜잭션으로 부른 프로그램이 주 프로그램 그룹을 만들고, 밖에서 처음 쓰인 클래스 풀·함수 그룹은 추가 프로그램 그룹을 만들어요.", "\" 함수 그룹 SFLIGHTS가 처음 쓰이면 추가 프로그램 그룹이 생겨요\nCALL FUNCTION 'Z_FLIGHT_READ'\n  EXPORTING iv_carrid = 'LH'.\n\" 다시 부르면 같은 함수 그룹의 전역 데이터가 그대로 남아 있어요", ""],
["ABAP 문자 집합 (Unicode, UCS-2)", "abencharacter_sets.htm", "prog", 0, "지금 AS ABAP은 Unicode 시스템만 지원해요. 시스템 코드 페이지는 UTF-16이지만 ABAP 언어는 그 부분 집합인 UCS-2로 다뤄서, 글자 하나를 항상 2바이트로 봐요.", "\" 한 글자가 몇 바이트인지\nFINAL(lv_size) = cl_abap_char_utilities=>charsize.   \" 2\n\" 서로게이트 쌍(이모지 등)은 ABAP에서 두 글자로 세요\nDATA(lv_len) = strlen( lv_text ).", ""],
["ABAP 언어 버전 (Standard ABAP, ABAP for Cloud Development, Key Users)", "abenabap_versions.htm", "prog", 0, "모든 ABAP 프로그램은 '언어 버전' 속성을 가져요. 버전에 따라 쓸 수 있는 문장, 접근할 수 있는 저장소 객체, 문법 규칙이 달라져요.", "\" 프로그램 속성에서 정해요 (ADT: Properties > General > ABAP Language Version)\n\" ABAP for Cloud Development에서는 아래가 문법 오류예요\nWRITE / 'Hello'.            \" 클래식 리스트 금지\nCALL TRANSACTION 'SE38'.    \" 금지", ""],
["ABAP 문장 구조 (토큰, 키워드, 마침표)", "abenabap_statements.htm", "prog", 0, "ABAP 문장은 ABAP 단어, 피연산자, 연산자 같은 토큰으로 이뤄지고 마침표(.)로 끝나요. 토큰 사이는 공백이나 줄바꿈으로 나누고, 대소문자를 가리지 않아요.", "DELETE lt_flight WHERE carrid = 'LH'\n                   AND ( seatsocc < 10 OR seatsocc > 300 ).\n\" 키워드 DELETE, 추가어 WHERE, 연산자 = < > AND OR,\n\" 피연산자 lt_flight carrid seatsocc, 괄호", ""],
["체인 문장 (: ,)", "abenchained_statements.htm", "prog", 0, "앞부분이 같은 문장 여러 개를 하나로 묶는 표기예요. 같은 앞부분을 한 번 쓰고 콜론(:), 나머지 부분은 쉼표(,)로 나누고 마침표로 끝내요. 실행은 따로 쓴 문장과 똑같아요.", "DATA: lv_carrid TYPE s_carr_id,\n      lv_connid TYPE s_conn_id.\n\nTYPES: BEGIN OF ty_key,\n         carrid TYPE s_carr_id,\n         connid TYPE s_conn_id,\n       END OF ty_key.", ""],
["피연산자 위치 (읽기·쓰기, 피연산자 타입)", "abenoperand_positions.htm", "prog", 0, "문장에서 피연산자가 오는 자리예요. 값을 읽기만 하는 읽기 위치와 값을 바꾸는 쓰기 위치가 있고, 자리마다 기대하는 타입(피연산자 타입)이 있어요. 타입이 다르면 변환 규칙으로 바꾸고, 못 바꾸면 오류예요.", "DATA lv_text TYPE string.\nlv_text = 42.              \" 쓰기 위치 lv_text, 읽기 위치 42 → 변환\nDO lines( lt_flight ) TIMES. \" 숫자 식 위치\nENDDO.", ""],
["선언 위치 (인라인 선언을 쓸 수 있는 곳)", "abendeclaration_positions.htm", "prog", 0, "DATA(var), FINAL(var), FIELD-SYMBOL(<fs>)로 인라인 선언을 할 수 있는 쓰기 위치예요. 피연산자 타입을 완전히 알 수 있고 값을 읽지 않고 통째로 덮어쓰는 자리만 해당해요.", "DATA(lv_count) = lines( lt_flight ).\nSELECT * FROM scarr INTO TABLE @DATA(lt_carr).\nREAD TABLE lt_carr INTO DATA(ls_carr) INDEX 1.\nLOOP AT lt_carr ASSIGNING FIELD-SYMBOL(<ls_c>).\nENDLOOP.\nFIND `LH` IN lv_text MATCH OFFSET DATA(lv_off).", ""],
["식 위치 (일반·숫자·글자·타임스탬프·함수형)", "abengeneral_expression_positions.htm", "prog", 0, "읽기 위치 가운데 함수나 식을 직접 쓸 수 있는 자리예요. 자리 종류에 따라 쓸 수 있는 식이 달라요. 일반 식 위치가 가장 넓고, 함수형 위치는 함수형 메서드·생성자 식·테이블 식 정도만 돼요.", "lv_total = lv_a + lv_b * 2.                      \" 일반 식 위치\nDO lines( lt_flight ) TIMES. ENDDO.              \" 숫자 식 위치\nFIND PCRE `(` && lv_sub && `)+` IN lv_text.      \" 글자 식 위치\nLOOP AT lo_api->get_flights( ) INTO DATA(ls_f).  \" 함수형 위치\nENDLOOP.", ""],
["주석 (*, \")", "abencomment.htm", "prog", 0, "소스를 읽는 사람을 위한 설명이에요. 컴파일러는 무시해요. 줄 맨 앞의 *는 그 줄 전체를, 어디서든 \"는 그 뒤 끝까지를 주석으로 만들어요.", "*----------------------------------------------------------*\n* 항공편 좌석 점유율 계산\n*----------------------------------------------------------*\nDATA lv_rate TYPE p DECIMALS 2.   \" 백분율\n\n\" 좌석이 0이면 나누지 않아요 (0으로 나누기 방지)\nIF ls_flight-seatsmax > 0.\n  lv_rate = ls_flight-seatsocc * 100 / ls_flight-seatsmax.\nENDIF.  \" seatsmax > 0", ""],
["ABAP Doc (\"!)", "abendoccomment.htm", "prog", 0, "선언 바로 앞에 \"!로 시작하는 주석을 달면 ADT가 HTML 문서로 바꿔 보여 줘요. @parameter, @raising, @exception으로 파라미터와 예외를 설명하고, 일부 HTML 태그로 서식을 넣어요.", "\"! 항공편 좌석을 예약해요\n\"! @parameter iv_carrid | 항공사 코드\n\"! @parameter iv_connid | 노선 번호\n\"! @parameter rv_ok     | 예약되면 abap_true\n\"! @raising zcx_no_seat | 빈 좌석이 없을 때\nMETHODS book\n  IMPORTING iv_carrid    TYPE s_carr_id\n            iv_connid    TYPE s_conn_id\n  RETURNING VALUE(rv_ok) TYPE abap_bool\n  RAISING   zcx_no_seat.", ""],
["프라그마 (##)", "abenpragma.htm", "prog", 0, "문법 검사와 확장 프로그램 검사(SLIN)의 경고를 숨기는 프로그램 지시어예요. ##코드[파라미터] 모양이고 대소문자를 가리지 않아요. 지금 문장(다음 . 이나 , 까지)에 적용돼요.", "DATA lv_unused TYPE string ##NEEDED.\nlv_text = 'Hello' ##NO_TEXT.\n\nMETHODS substring ##SHADOW[SUBSTRING]   \" 내장 함수 가리기 경고 숨김\n  RETURNING VALUE(rv) TYPE string.", ""],
["의사 주석 (\"#EC)", "abenpseudo_comment.htm", "prog", 0, "검사와 테스트를 조절하던 주석 모양 지시어예요. 대부분 프라그마나 진짜 추가어로 바뀌어 옛 문법이고, 지금은 Code Inspector용 \"#EC CI_...만 써요.", "SELECT carrid, connid\n  FROM spfli\n  INTO TABLE @DATA(lt_conn)\n  BYPASSING BUFFER.        \"#EC CI_BUFFSUBQ\n\" 위 의사 주석은 Code Inspector 경고를 숨겨요 (자체 버퍼를 쓰는 경우)", ""],
["이름 규칙과 네임스페이스", "abennaming_conventions.htm", "prog", 0, "프로그램 안에서 만드는 이름(타입, 변수, 클래스, 매크로, 프로시저)의 규칙이에요. 최대 30자, 영문자·숫자·밑줄만, 영문자나 밑줄로 시작해요. 대소문자는 가리지 않아요.", "DATA lv_carrid TYPE s_carr_id.        \" 좋음\nDATA /abc/lv_flag TYPE abap_bool.      \" 네임스페이스 접두사 포함 30자 이내\nFIELD-SYMBOLS <ls_flight> TYPE sflight.  \" 필드 심볼은 < >가 이름의 일부\n\" DATA space TYPE c.                   \" 금지: 예약된 이름", ""],
["ABAP 프로그램 유형", "abenprogram_type_oview.htm", "prog", 0, "프로그램 유형은 프로그램에 넣을 수 있는 선언과 처리 블록, 실행 방법을 정해요. 클래스 풀, 인터페이스 풀, 함수 그룹, 실행 프로그램, 모듈 풀, 서브루틴 풀, 타입 그룹이 있고 각자 시작 문장이 정해져 있어요.", "REPORT zflight_list.          \" 실행 프로그램: SUBMIT, 트랜잭션\n\" FUNCTION-POOL zflight.     \" 함수 그룹\n\" CLASS-POOL.                \" 클래스 풀 (도구가 만들어요)\n\" PROGRAM zsubpool.          \" 모듈 풀 / 서브루틴 풀", ""],
["처리 블록과 모듈화 (프로시저, 다이얼로그 모듈, 이벤트 블록)", "abenabap_language_modularization.htm", "prog", 0, "ABAP 프로그램은 처리 블록으로 나뉘어요. 처리 블록은 프로시저(메서드, 함수 모듈, 옛 서브루틴), 다이얼로그 모듈, 이벤트 블록 세 가지예요. 전역 선언부에 속하지 않는 실행 문장은 모두 어느 처리 블록 안에 있어야 해요.", "REPORT zdemo.\nDATA gv_count TYPE i.        \" 전역 선언\n\nLOAD-OF-PROGRAM.             \" 프로그램 생성자 (이벤트 블록)\n  gv_count = 0.\n\nSTART-OF-SELECTION.          \" 리포팅 이벤트\n  lcl_main=>run( ).          \" 일은 메서드에 맡겨요", ""],
["프로시저 파라미터 인터페이스 (값 전달·참조 전달)", "abenformal_parameters_oview.htm", "prog", 0, "프로시저의 형식 파라미터(입력, 출력, 입출력, 반환값)와 예외를 정한 부분이에요. 파라미터마다 참조 전달과 값 전달 중 하나를 골라요. 참조 전달은 빠르고, 값 전달은 안전해요.", "METHODS change\n  IMPORTING iv_carrid        TYPE s_carr_id      \" 참조 전달: 바꿀 수 없음\n  EXPORTING VALUE(ev_count)  TYPE i              \" 값 전달: 시작할 때 초기화\n  CHANGING  ct_flight        TYPE ty_t_flight    \" 참조 전달: 큰 데이터\n  RETURNING VALUE(rv_ok)     TYPE abap_bool      \" 반환값은 항상 값 전달\n  RAISING   zcx_flight.", ""],
["함수 모듈 인터페이스 (Function Builder)", "abenfunction.htm", "prog", 0, "함수 모듈의 파라미터와 예외예요. Function Builder(SE37)나 ADT에서 정의하고, 소스의 FUNCTION 문장 아래에 주석 줄(*\")로 표시돼요. 문법과 뜻은 대부분 메서드 인터페이스와 같아요.", "FUNCTION z_flight_count.\n*\"----------------------------------------------------------------------\n*\"*\"Local Interface:\n*\"  IMPORTING\n*\"     VALUE(IV_CARRID) TYPE  S_CARR_ID\n*\"  EXPORTING\n*\"     VALUE(EV_COUNT) TYPE  I\n*\"  RAISING\n*\"     ZCX_FLIGHT\n*\"----------------------------------------------------------------------\n  SELECT COUNT(*) FROM spfli WHERE carrid = @iv_carrid INTO @ev_count.\nENDFUNCTION.", ""]
);

Object.assign(DETAIL, {
"ABAP Platform (ABAP Cloud / Classic ABAP)": {
 "src": [
  "abenabap_context.htm"
 ],
 "p": [
  "ABAP Platform은 SAP BTP나 SAP S/4HANA 같은 제품 밑에 깔린 기반이에요. 화면 계층(웹 또는 SAP GUI), 애플리케이션 서버(AS ABAP), AS ABAP의 기본 데이터베이스 스키마로 된 ABAP 시스템 위에서 돌아가요.",
  "개발 환경(ABAP DE)은 세 가지로 이뤄져요. ① 주 언어 ABAP(그리고 CDS DDL, Simple Transformation 같은 다른 언어) ② 개발 도구(Eclipse 기반 ADT, SAP GUI 기반 ABAP Workbench) ③ 다른 저장소 객체(ABAP Dictionary, CDS, 전역 클래스)를 API로 쓰는 방법이에요.",
  "예전에는 같은 것을 'SAP Basis', 그다음에는 'SAP NetWeaver의 AS ABAP'라고 불렀어요. 지금 이름이 ABAP Platform이에요."
 ],
 "g": [
  [
   "ABAP Platform 쓰임새",
   [
    [
     "ABAP Cloud - SAP BTP ABAP Environment",
     "따로 제공되는 클라우드용 ABAP Platform이에요(별명 Steampunk).",
     "ABAP for Cloud Development만, ADT만"
    ],
    [
     "ABAP Cloud - ABAP Platform Cloud",
     "SAP S/4HANA Cloud 안에 있는 플랫폼이에요. 고객·파트너 개발 환경은 SAP S/4HANA Cloud ABAP Environment(별명 embedded Steampunk)예요.",
     "Steampunk와 같은 제약"
    ],
    [
     "Classic ABAP",
     "SAP S/4HANA(온프레미스) 같은 제약 없는 플랫폼이에요. 언어 버전을 고를 수 있고 기본은 Standard ABAP이에요.",
     "ADT, ABAP Workbench 모두"
    ]
   ],
   [
    "종류",
    "설명",
    "제약"
   ]
  ],
  [
   "ABAP Cloud의 제약",
   [
    [
     "언어 버전",
     "제한된 버전 ABAP for Cloud Development만 써요.",
     "WRITE, CALL SCREEN 같은 문장은 못 써요"
    ],
    [
     "API 접근",
     "Released API 목록에 있는 저장소 객체만 써요. 문법 검사와 실행 중 모두 검사해요.",
     "ABAP_DOCU_STEAMPUNK_APIS 프로그램으로 목록 확인"
    ],
    [
     "개발 도구",
     "ADT(Eclipse)만 써요. SAP GUI는 못 써요.",
     ""
    ]
   ]
  ]
 ],
 "n": [
  "오래된 Non-Unicode ABAP은 지금 유효한 언어 버전으로 보지 않아요.",
  "언어 버전과 릴리스 계약은 [[ABAP 언어 버전 (Standard ABAP, ABAP for Cloud Development, Key Users)]]와 [[ABAP Cloud: 릴리스 계약 (C0~C4)]]에서 자세히 봐요."
 ]
},
"ABAP 개요 (AS ABAP, 프로그래밍 모델, 특징)": {
 "src": [
  "abenabap_reference.htm",
  "abenabap_oview.htm",
  "abenorganization_of_modules.htm"
 ],
 "p": [
  "ABAP을 쓰려면 ABAP 시스템의 애플리케이션 계층인 AS ABAP이 있어야 해요. AS ABAP은 시스템 ID(SID)로 구별하고, 하나 이상의 AS 인스턴스로 이뤄져요. 인스턴스끼리는 메시지 서버로 통신해요.",
  "각 AS 인스턴스에는 work process가 있어요. 종류는 dialog, enqueue, background, spool, update예요. work process는 인스턴스가 살아 있는 동안 표준 DB 연결로 DB에 로그온해 있어요.",
  "바깥과 연결하는 통신 부품은 SAP GUI용 dispatcher, 다른 시스템용 RFC 인터페이스, 웹·인터넷용 ICM(HTTP, HTTPS, SMTP)이에요. ABAP Channels(AMC, APC)로 이벤트 기반 통신도 해요.",
  "언어가 여러 기능을 직접 품고 있어서 정적 검사와 성능에 유리하지만, 그만큼 일반 언어보다 문장이 훨씬 많아요."
 ],
 "g": [
  [
   "ABAP의 특징",
   [
    [
     "프로그래밍 모델",
     "ABAP Objects(클래스·인터페이스)와 절차 모델(함수 모듈, 서브루틴)이 서로 섞여 쓰여요. 새 개발은 ABAP Objects를 권장해요.",
     ""
    ],
    [
     "데이터 모델링",
     "ABAP Dictionary와 ABAP CDS로 DB 위의 데이터 모델을 정의해요.",
     "DDIC 테이블, CDS 뷰 엔티티"
    ],
    [
     "DB 접근",
     "ABAP SQL(클라이언트 자동 처리, 테이블 버퍼), AMDP(HANA 프로시저), Native SQL·ADBC를 써요.",
     "SELECT ... FROM scarr"
    ],
    [
     "인터널 테이블",
     "메모리 안에서 표 모양 대량 데이터를 동적으로 다뤄요.",
     ""
    ],
    [
     "LUW 개념",
     "여러 사용자가 같은 DB를 동시에 쓰도록 실행 환경에 LUW 개념이 들어 있어요.",
     "COMMIT WORK"
    ],
    [
     "다국어",
     "언어에 따라 바뀌는 부분을 소스 밖(텍스트 풀, 메시지)에 두고 실행할 때 불러와요.",
     ""
    ]
   ],
   [
    "항목",
    "설명",
    "예"
   ]
  ]
 ],
 "n": [
  "AS ABAP 구조와 세션은 [[세션과 메모리 영역 (사용자 세션, ABAP 세션, 내부 세션)]]에서 이어서 봐요."
 ]
},
"세션과 메모리 영역 (사용자 세션, ABAP 세션, 내부 세션)": {
 "src": [
  "abenuser_sessions.htm"
 ],
 "p": [
  "AS 인스턴스마다 Shared Memory가 하나씩 있어요. 실행 환경은 여기에 프로그램, 프로그램 데이터, 테이블 버퍼를 두고, ABAP 프로그램은 Shared Objects와 데이터 클러스터를 넣을 수 있어요. 많이 쓰는 자원이라 부족해지기 쉬워요.",
  "로그온하면(SAP GUI, RFC, ICF·APC) 사용자 세션이 열려요. 사용자 세션에는 User Memory가 있어서 [[SET PARAMETER]]·[[GET PARAMETER]]의 SPA/GPA 파라미터를 담아요. ABAP Daemon Memory도 그 안의 한 부분이에요.",
  "사용자 세션마다 ABAP 세션이 열리고(창 하나라고 생각하면 돼요), ABAP 세션마다 ABAP Memory가 있어요. 같은 호출 순서(call sequence)의 프로그램들이 EXPORT ... TO MEMORY로 데이터를 주고받아요. 최상위 트랜잭션이 살아 있는 동안 남아요.",
  "프로그램을 부를 때마다 내부 세션이 새로 생기고 그 안에 프로그램이 올라가요. 내부 세션의 세션 메모리(heap, stack)에 바뀌는 데이터가 살고, 바뀌지 않는 부분은 PXA에 두고 참조만 해요."
 ],
 "g": [
  [
   "층과 메모리",
   [
    [
     "AS 인스턴스",
     "Shared Memory: 프로그램, 버퍼, Shared Objects, 데이터 클러스터",
     "SM51로 인스턴스 목록, cl_abap_syst=>get_instance_name( )"
    ],
    [
     "사용자 세션",
     "User Memory: SPA/GPA 파라미터, ABAP Daemon Memory",
     "최대 개수: rdisp/tm_max_no, RFC 비율: rdisp/rfc_max_login"
    ],
    [
     "ABAP 세션",
     "ABAP Memory: 데이터 클러스터, 호출 순서 안에서 공유",
     "사용자 세션당 최대 16개(rdisp/max_alt_modes)"
    ],
    [
     "내부 세션",
     "세션 메모리(heap, stack): 프로그램의 데이터와 객체",
     "ABAP 세션당 최대 9개, 64비트에서 이론상 4 TB"
    ]
   ],
   [
    "층",
    "메모리",
    "한도·확인"
   ]
  ],
  [
   "사용자 세션의 고정 속성",
   [
    [
     "사용자 이름",
     "권한과 사용자 마스터 레코드를 정해요.",
     "sy-uname, cl_abap_syst=>get_user_name( )"
    ],
    [
     "클라이언트",
     "ABAP SQL의 자동 클라이언트 처리에 쓰여요.",
     "sy-mandt, cl_abap_syst=>get_client( )"
    ],
    [
     "로그온 언어",
     "텍스트 풀·메시지 언어, 텍스트 환경 언어의 기본값이에요.",
     "cl_abap_syst=>get_logon_language( )"
    ]
   ],
   [
    "속성",
    "하는 일",
    "읽는 법"
   ]
  ],
  [
   "사용자 세션 종류",
   [
    [
     "Dialog",
     "SAP GUI로 화면(dynpro, 셀렉션 화면, 리스트)을 처리해요.",
     ""
    ],
    [
     "Background",
     "사용자 없이 백그라운드로 실행해요.",
     "SUBMIT VIA JOB"
    ],
    [
     "Update",
     "등록한 업데이트 함수 모듈을 전용 work process에서 실행해요.",
     "CALL FUNCTION ... IN UPDATE TASK"
    ],
    [
     "RFC",
     "원격 호출된 함수 모듈(RFM)을 실행해요.",
     ""
    ],
    [
     "ICF / APC",
     "HTTP·SMTP 요청, WebSocket·TCP 요청을 핸들러 클래스에서 처리해요.",
     ""
    ],
    [
     "ABAP Daemon",
     "프로그램이 끝나도 자동으로 다시 시작되는 데몬을 실행해요.",
     ""
    ]
   ],
   [
    "종류",
    "용도",
    "예"
   ]
  ],
  [
   "ABAP 세션 더 열기",
   [
    [
     "명령 필드에 /o + 트랜잭션 코드",
     "새 창(ABAP 세션)을 열어요.",
     "/oSE38"
    ],
    [
     "함수 모듈 TH_CREATE_MODE",
     "프로그램에서 새 ABAP 세션을 열어요.",
     ""
    ],
    [
     "비동기 RFC 중 화면 호출",
     "RFC 클라이언트에서 SAP GUI 통신용 세션이 하나 더 필요해요.",
     ""
    ]
   ]
  ]
 ],
 "n": [
  "객체(클래스 인스턴스)는 Shared Objects를 빼면 내부 세션 안에만 살아요. 그래서 객체 참조를 ABAP Memory에 넣어 둘 수 없어요.",
  "RFC 목적지 NONE·SELF, COMMIT WORK의 업데이트, 백그라운드 실행은 사용자 세션을 따로 열어요.",
  "각 ABAP 세션에는 로그·분석용 확장 패스포트(EPP)가 있어서 통신 상대에게 전달돼요.",
  "내부 세션 안에서 프로그램이 어떻게 묶이는지는 [[내부 세션 안의 프로그램 (프로그램 그룹)]]에서 봐요."
 ]
},
"내부 세션 안의 프로그램 (프로그램 그룹)": {
 "g": [
  [
   "프로그램 그룹",
   [
    [
     "주 프로그램 그룹",
     "SUBMIT이나 트랜잭션 코드로 내부 세션을 만들 때 생겨요. 처음 부른 실행 프로그램·모듈 풀·함수 그룹이 주 프로그램이에요. 주 프로그램이 끝나면 내부 세션도 끝나요.",
     ""
    ],
    [
     "추가 프로그램 그룹",
     "클래스 풀이나 함수 그룹이 밖에서 처음 쓰일 때 생겨요. 내부 세션이 끝날 때까지 남아요.",
     "전역 클래스 메서드 호출, 함수 모듈 호출"
    ],
    [
     "그룹에 그냥 실리는 프로그램",
     "실행 프로그램·모듈 풀·서브루틴 풀은 밖에서 쓰여도 새 그룹을 만들지 않고 쓰는 쪽 그룹에 실려요.",
     "외부 PERFORM, CALL SUBSCREEN ... INCLUDING, 절대 타입 이름"
    ]
   ],
   [
    "구분",
    "언제·어떻게",
    "예"
   ]
  ],
  [
   "무엇을 함께 쓰나",
   [
    [
     "데이터 객체",
     "자기 프로그램 것만 보여요. 프로그램은 내부 세션 동안 살아 있어서 다시 불러도 값이 남아요.",
     ""
    ],
    [
     "객체(인스턴스)",
     "내부 세션의 모든 프로그램이 함께 써요. 참조가 남아 있는 동안 살아요.",
     "외부 프로시저에 객체 참조를 넘길 수 있어요"
    ],
    [
     "인터페이스 작업 영역",
     "TABLES, DATA ... COMMON PART로 만든 영역은 프로그램 그룹마다 한 번만 생기고 그룹이 함께 써요.",
     ""
    ],
    [
     "화면·리스트·GUI status",
     "CALL SCREEN은 프로그램 그룹 주 프로그램의 화면만 불러요. SET PF-STATUS도 기본은 주 프로그램 것이에요.",
     "외부에서 부른 서브루틴의 CALL SCREEN도 주 프로그램 화면"
    ]
   ],
   [
    "대상",
    "규칙",
    "참고"
   ]
  ]
 ],
 "n": [
  "어느 그룹에 속하는지는 프로그램 유형이 아니라 프로그램 시작 문장으로 정해져요. 서브루틴 풀에 PROGRAM 대신 FUNCTION-POOL을 쓰면 추가 그룹을 만들어요.",
  "인터페이스 작업 영역을 누구와 함께 쓰는지가 실행 순서에 따라 달라질 수 있어요. 그래서 [[TABLES]]나 COMMON PART에 기대는 코드는 피해요."
 ]
},
"ABAP 문자 집합 (Unicode, UCS-2)": {
 "p": [
  "UTF-16 문자열은 모두 올바른 UCS-2 문자열이지만, 그 반대는 아니에요. 서로게이트 쌍 가운데를 잘라 내거나 글자 하나씩 비교하면 문제가 생기고, XML처럼 올바른 Unicode를 기대하는 형식으로 바꿀 때 예외가 날 수 있어요.",
  "Unicode 시스템에서 쓰려면 프로그램 언어 버전이 Standard ABAP(또는 그보다 엄격한 버전)이어야 해요. 옛 Non-Unicode ABAP 프로그램은 더 쓸 수 없어요."
 ],
 "g": [
  [
   "용어",
   [
    [
     "Unicode 시스템",
     "Unicode 코드 페이지를 쓰는 AS ABAP이에요. 운영체제와 DB도 맞춰져 있어요.",
     "현재 유일하게 지원"
    ],
    [
     "Non-Unicode 시스템",
     "1바이트·2바이트 코드 페이지를 쓰던 옛 시스템이에요.",
     "지원 끝"
    ],
    [
     "UTF-16",
     "Unicode 시스템의 시스템 코드 페이지예요. 모든 Unicode 글자를 담아요.",
     ""
    ],
    [
     "UCS-2",
     "ABAP이 지원하는 표현이에요. BMP(기본 다국어 평면)만 다루고 서로게이트 영역은 다루지 않아요.",
     "서로게이트 한 쌍 = ABAP 글자 2개"
    ]
   ],
   [
    "용어",
    "뜻",
    "참고"
   ]
  ]
 ],
 "n": [
  "옛 프로그램을 Unicode로 옮길 때는 '글자 1개 = 1바이트'라고 가정한 곳(문자열·바이트 처리, 구조체를 글자처럼 다루는 곳)을 고쳐야 해요. 검사는 UCCHECK(또는 RSUNISCAN_FINAL)로 해요.",
  "PCRE 정규식은 올바른 UTF-16을 기대할지 정할 수 있어요.",
  "가이드라인은 [[가이드라인: 국제화 (텍스트, 메시지, 문자 집합, 코드 페이지)]]를 봐요."
 ]
},
"ABAP 언어 버전 (Standard ABAP, ABAP for Cloud Development, Key Users)": {
 "src": [
  "abenabap_versions_and_apis.htm"
 ],
 "p": [
  "버전 ID는 프로그램 속성 표 TRDIR의 UCCHECK 열에 저장돼요. 보통 도구가 정해 주고, [[INSERT REPORT]]와 [[SYNTAX-CHECK]]에서는 VERSION, DIRECTORY ENTRY로 정해요.",
  "프로그램 말고 다른 저장소 객체(테이블, CDS 등)도 언어 버전을 가져요. 이때는 주로 쓸 수 있는 API를 정해요. 명시적으로 정하거나 패키지·소프트웨어 컴포넌트에서 물려받아요.",
  "ABAP for Cloud Development 객체는 같은 소프트웨어 컴포넌트의 객체와 ABAP for Cloud Development용으로 릴리스된 API만 쓸 수 있어요."
 ],
 "g": [
  [
   "언어 버전",
   [
    [
     "Standard ABAP (ID X)",
     "제한 없는 Classic ABAP 버전이에요. 패키지 개념 말고는 모든 저장소 객체에 접근해요. 문법 검사는 Unicode 검사로 해요.",
     "온프레미스 기본값"
    ],
    [
     "ABAP for Cloud Development (ID 5)",
     "ABAP Cloud용 제한 버전이에요. 쓸 수 있는 문장이 적고 Released API만 써요. 대부분 메서드 안에서만 구현해서 클래스의 엄격한 문법이 적용돼요. ABAP SQL은 가장 엄격한 문법 검사 모드예요.",
     "BTP, S/4HANA Cloud"
    ],
    [
     "ABAP for Key Users (ID 2)",
     "키 유저 앱에서 SAP가 준 확장 지점만 안전하게 구현하는 버전이에요. 메서드 안에서만 구현해요.",
     "키워드 문서는 문법 그림만 보여 줘요"
    ]
   ],
   [
    "버전",
    "설명",
    "쓰는 곳"
   ]
  ]
 ],
 "n": [
  "표에 없는 버전 ID를 가진 프로그램은 '아무 문장도 쓸 수 없는 버전'처럼 다뤄요.",
  "버전별로 어떤 문장을 쓸 수 있는지는 [[ABAP Cloud: 버전별 언어 요소]]를, 쓸 수 있는 API는 [[ABAP Cloud: Released API]]를 봐요.",
  "DEMO_ABAP_VERSIONS 프로그램으로 소스를 버전별 규칙으로 검사해 볼 수 있어요."
 ]
},
"ABAP 문장 구조 (토큰, 키워드, 마침표)": {
 "src": [
  "abenabap_syntax.htm",
  "abenabap_statements_overview.htm",
  "abenabap_words.htm",
  "abensyntax_conventions.htm"
 ],
 "p": [
  "문장의 첫 ABAP 단어가 키워드이고, 나머지 단어는 추가어(addition)예요. 대입(=)이나 메서드 호출처럼 키워드가 없는 문장도 있어요.",
  "ABAP 단어는 다른 언어의 예약어와 달리 이름으로 쓰는 것이 금지되지는 않아요. 하지만 헷갈리니 피하고, 새 문장이 생겨도 겹치지 않게 이름 규칙(lv_, lt_ 같은 접두사)을 지켜요.",
  "키워드 문서의 문법 표기: 대문자는 ABAP 단어, 소문자는 피연산자, 기울어진 [ ]는 생략 가능, | 는 하나만 고르기, { }는 묶음, ...는 다른 부분이 더 올 수 있다는 뜻이에요."
 ],
 "g": [
  [
   "특수 문자",
   [
    [
     "( )",
     "식의 계산 순서, 함수·메서드 호출, 피연산자 목록을 나타내요. 계산 순서 괄호는 앞뒤를 공백으로 띄워야 해요.",
     "( a + b ) * c"
    ],
    [
     ": ,",
     "체인 문장을 만들어요.",
     "DATA: a TYPE i, b TYPE i."
    ],
    [
     "- -> =>",
     "피연산자 이름의 일부(성분 선택자)예요.",
     "ls_f-carrid, lo->m( ), lcl=>c"
    ],
    [
     "[ ] { } |",
     "식의 일부예요(테이블 식, 문자열 템플릿).",
     "lt_f[ 1 ], |{ lv }|"
    ],
    [
     ".",
     "문장 끝이에요. 앞에 공백이 없어도 돼요.",
     ""
    ]
   ],
   [
    "문자",
    "하는 일",
    "예"
   ]
  ],
  [
   "길이 한도",
   [
    [
     "문장 하나",
     "이론상 128 × 1024 = 131072자예요. 토큰 수와 리터럴에 따라 실제로는 거의 130000자예요.",
     ""
    ],
    [
     "체인 문장",
     "문장 하나당 최대 28400자예요.",
     ""
    ]
   ],
   [
    "대상",
    "한도",
    "참고"
   ]
  ]
 ],
 "n": [
  "클래스 밖의 옛 문법 일부는 토큰 사이 구분자를 빼도 되지만 쓰지 않아요.",
  "주제별 문장 목록은 원문의 'ABAP Statements, Overview', 모든 ABAP 단어는 'ABAP Words, Overview'에 있어요."
 ]
},
"체인 문장 (: ,)": {
 "g": [
  [
   "모양",
   [
    [
     "initial_part: rest1, rest2, ... .",
     "rest마다 initial_part를 앞에 붙인 문장으로 풀어요.",
     "WRITE: / 'A', / 'B'."
    ],
    [
     "앞부분이 키워드보다 길 때",
     "같은 앞부분은 키워드에 한정되지 않아요.",
     "ADD 1 TO: lv_a, lv_b."
    ],
    [
     "콜론이 또 나오면",
     "첫 콜론 뒤의 콜론은 공백처럼 취급해요.",
     ""
    ]
   ],
   [
    "모양",
    "뜻",
    "예"
   ]
  ]
 ],
 "n": [
  "복잡한 문장이나 식·함수 호출과 섞으면 문법은 맞지만 뜻이 엉뚱한 문장이 되기 쉬워요. 선언에만 써요([[가이드라인: 다른 표기법 (체인 문장, 메서드 호출, 대입, 계산)]]).",
  "프라그마를 체인 문장의 콜론 앞에 쓰면 체인 전체에 적용돼요([[프라그마 (##)]])."
 ]
},
"피연산자 위치 (읽기·쓰기, 피연산자 타입)": {
 "src": [
  "abenoperand_type.htm",
  "abenexpression_positions.htm",
  "abenexpression_positions_write.htm",
  "abenexpression_positions_read.htm"
 ],
 "g": [
  [
   "피연산자 타입별 규칙",
   [
    [
     "기본 타입 자리",
     "글자형·숫자형·바이트형 데이터가 와야 해요. 더 일반적으로 타입이 정해진 제네릭 파라미터·필드 심볼도 쓸 수 있어요. c, n, d, t로만 된 평평한 구조체는 c 하나처럼 쓸 수 있어요(암시적 캐스팅).",
     "WRITE ls_charstruc."
    ],
    [
     "구조체 자리",
     "구조체가 와야 해요. 제네릭 data, any 타입도 정적으로 쓸 수 있어요.",
     ""
    ],
    [
     "테이블 자리",
     "인터널 테이블이 와야 해요. 정적으로 알아야 하는 자리에는 any table 이상으로 타입을 정해야 하고, 인덱스 접근 자리는 index table이어야 해요.",
     "READ TABLE ... INDEX"
    ],
    [
     "참조 자리",
     "데이터 참조나 객체 참조 변수가 와야 해요.",
     ""
    ]
   ],
   [
    "자리",
    "규칙",
    "예"
   ]
  ],
  [
   "함수·식을 쓸 수 있는 자리",
   [
    [
     "쓰기 위치",
     "선언 위치(인라인 선언)와 결과 위치(쓰기 가능한 식)로 나뉘어요.",
     "DATA(lv) = ..., lt[ 1 ] = ..."
    ],
    [
     "읽기 위치",
     "일반·숫자·글자·타임스탬프 식 위치와 함수형 피연산자 위치로 나뉘어요.",
     "lines( lt ) , to_upper( lv )"
    ]
   ],
   [
    "구분",
    "설명",
    "예"
   ]
  ]
 ],
 "n": [
  "변환은 실행 비용이 들어요. 자주 도는 곳에서는 타입을 맞춰 두는 편이 좋아요.",
  "어떤 문장은 피연산자 타입과 정확히 같아야 하거나 무조건 캐스팅해요. 그런 예외는 각 문장 설명에 있어요.",
  "자세한 목록은 [[선언 위치 (인라인 선언을 쓸 수 있는 곳)]]과 [[식 위치 (일반·숫자·글자·타임스탬프·함수형)]]을 봐요."
 ]
},
"선언 위치 (인라인 선언을 쓸 수 있는 곳)": {
 "src": [
  "abenresult_positions.htm"
 ],
 "g": [
  [
   "DATA·FINAL 선언 위치",
   [
    [
     "대입 왼쪽",
     "lhs = ... 의 lhs",
     "FINAL(lv) = 1."
    ],
    [
     "단독 메서드 호출의 출력",
     "IMPORTING, RECEIVING 실제 파라미터예요. 대입 오른쪽이나 식 안의 메서드 호출에서는 안 돼요.",
     "lo->get( IMPORTING ev = DATA(lv) )."
    ],
    [
     "예외 받기",
     "CATCH ... INTO, CLEANUP INTO",
     "CATCH cx_root INTO DATA(lx)."
    ],
    [
     "문자열 처리 결과",
     "FIND·REPLACE의 MATCH/REPLACEMENT COUNT·OFFSET·LENGTH, RESULTS, SUBMATCHES, CONCATENATE INTO, SPLIT INTO, CONVERT TEXT INTO SORTABLE CODE, GET BIT INTO",
     ""
    ],
    [
     "타임스탬프 결과",
     "CONVERT UTCLONG ... INTO, CONVERT ... INTO UTCLONG, GET TIME STAMP, CONVERT TIME STAMP",
     ""
    ],
    [
     "인터널 테이블",
     "READ TABLE, LOOP AT, INSERT, COLLECT, APPEND, MODIFY의 [REFERENCE] INTO, FIND/REPLACE IN TABLE 결과",
     ""
    ],
    [
     "ABAP SQL",
     "SELECT ... INTO (elem1, ...), INTO wa, INTO TABLE itab, OPEN CURSOR dbcur(DATA만, FINAL 안 됨)",
     ""
    ],
    [
     "그 밖",
     "DESCRIBE, GET PARAMETER, GET PF-STATUS, GET REFERENCE, GET RUN TIME, GET TIME FIELD, LOOP AT SCREEN INTO, MESSAGE INTO, READ DATASET LENGTH, GET DATASET, CALL TRANSFORMATION RESULT XML, GENERATE SUBROUTINE POOL, RAP 응답 파라미터",
     ""
    ]
   ],
   [
    "자리",
    "문장",
    "예"
   ]
  ],
  [
   "FIELD-SYMBOL 선언 위치",
   [
    [
     "ASSIGN ... TO <fs>",
     "메모리 영역을 필드 심볼에 연결하는 모든 자리예요.",
     "ASSIGN lv TO FIELD-SYMBOL(<fs>)."
    ],
    [
     "인터널 테이블 ASSIGNING",
     "READ TABLE, LOOP AT, INSERT, COLLECT, APPEND, MODIFY",
     ""
    ]
   ],
   [
    "자리",
    "설명",
    "예"
   ]
  ],
  [
   "결과 위치 (쓰기 가능한 식)",
   [
    [
     "메서드 호출의 출력·입출력·반환값 실제 파라미터",
     "",
     ""
    ],
    [
     "대입 왼쪽",
     "테이블 식에 바로 쓸 수 있어요.",
     "lt_num[ 2 ] = 10."
    ],
    [
     "ASSIGN mem_area TO, ASSIGN COMPONENT ... OF STRUCTURE struc",
     "",
     ""
    ],
    [
     "LET 식의 지역 필드 심볼 오른쪽, CLEAR dobj, SET BIT의 byte_string",
     "",
     ""
    ]
   ],
   [
    "자리",
    "설명",
    "예"
   ]
  ]
 ],
 "n": [
  "식 안에는 선언 위치가 없어요. 함수형 메서드 호출의 출력 파라미터에도 인라인 선언을 못 해요.",
  "선언 방법은 [[DATA( ) 인라인 선언]], [[FINAL( ) 인라인 불변 변수]], [[FIELD-SYMBOL( ) 인라인]]을 봐요."
 ]
},
"식 위치 (일반·숫자·글자·타임스탬프·함수형)": {
 "src": [
  "abennumeric_expression_positions.htm",
  "abenstring_expression_positions.htm",
  "abentimestamp_expr_positions.htm",
  "abenfunctional_positions.htm"
 ],
 "g": [
  [
   "자리 종류",
   [
    [
     "일반 식 위치",
     "데이터 객체, 생성자 식, 테이블 식, 계산식, 내장 함수, 함수형 메서드·메서드 체인 모두 돼요. 대입 오른쪽, 산술·비트 식 피연산자, 문자열 템플릿 안, 비교식, CASE, 메서드·함수 모듈 입력 파라미터, RAISE EXCEPTION oref, READ TABLE WITH KEY 값, APPEND/INSERT/MODIFY의 wa, SORT BY 식, WRITE 원본",
     "x = VALUE #( ... )."
    ],
    [
     "숫자 식 위치",
     "결과가 숫자인 식만 돼요. 함수 인자, DO n TIMES, WAIT UP TO sec, SHIFT BY num PLACES, SET/GET BIT 위치, FIND/REPLACE의 off·len·lin, 인덱스(READ TABLE INDEX, LOOP FROM/TO, INSERT/DELETE/MODIFY INDEX 등)",
     "READ TABLE lt INDEX lv_i + 1 ..."
    ],
    [
     "글자 식 위치",
     "결과가 글자형인 식만 돼요. 문자열 식, 처리·설명 함수 글자 인자, FIND/REPLACE의 정규식·찾는 말·대상, SPLIT dobj AT sep, TRANSLATE USING, ASSERT/LOG-POINT SUBKEY, MESSAGE text와 WITH",
     "SPLIT to_upper( lv ) AT `,` INTO ..."
    ],
    [
     "타임스탬프 식 위치",
     "결과가 utclong인 식만 돼요. 타임스탬프 함수 인자, CONVERT UTCLONG 원본",
     "utclong_diff( high = utclong_current( ) low = lv_ts )"
    ],
    [
     "함수형 피연산자 위치",
     "데이터 객체, 함수형 메서드 호출·체인, 생성자 식, 테이블 식만 돼요. SET HANDLER FOR oref, ref IS BOUND, MOVE-CORRESPONDING 원본, CLEAR WITH val, LOOP AT itab, READ TABLE itab, INSERT/APPEND LINES OF jtab, MESSAGE oref, ASSERT/LOG-POINT FIELDS, CONVERT ... TIME ZONE tz",
     "LOOP AT lo->get( ) INTO ..."
    ]
   ],
   [
    "자리",
    "쓸 수 있는 식과 대표 문장",
    "예"
   ]
  ]
 ],
 "n": [
  "세 종류의 계산식(산술, 문자열, 비트)은 비교식의 피연산자로는 쓸 수 있지만 한 계산식 안에 섞을 수는 없어요.",
  "논리식의 술어 자리에는 함수형 메서드 하나(술어 메서드 호출)나 술어 함수만 단독으로 쓸 수 있어요.",
  "옛 '확장 함수형 위치'는 쓰지 않아요."
 ]
},
"주석 (*, \")": {
 "g": [
  [
   "주석 종류",
   [
    [
     "주석 줄 (*)",
     "1열의 *는 줄 전체가 주석이에요. 프로그램 구획을 나눌 때 많이 써요.",
     "* 선언부"
    ],
    [
     "주석 줄 (\")",
     "빈 줄의 아무 위치에 \"를 쓰면 줄 전체가 주석이에요. 들여쓰기를 맞출 수 있어요.",
     "  \" 합계 계산"
    ],
    [
     "줄 끝 주석 (\")",
     "문장 뒤에 \"를 써요. 문자 리터럴 안의 \"와 의사 주석은 예외예요.",
     "DATA lv TYPE i. \" 개수"
    ],
    [
     "ABAP Doc (\"!)",
     "특별한 줄 끝 주석이에요. ADT가 문서로 보여 줘요.",
     "\"! 항공사 코드"
    ]
   ],
   [
    "종류",
    "규칙",
    "예"
   ]
  ]
 ],
 "n": [
  "주석은 영어로, '어떻게'보다 '왜'를 적고, 설명하는 문장 앞에 같은 들여쓰기로 둬요([[가이드라인: 주석 (언어, 내용, 위치)]]).",
  "ABAP Doc은 [[ABAP Doc (\"!)]]을 봐요."
 ]
},
"ABAP Doc (\"!)": {
 "src": [
  "abenprogram_directives.htm"
 ],
 "g": [
  [
   "규칙",
   [
    [
     "주석 모양",
     "한 줄 또는 연속된 여러 줄이에요. 여러 줄은 하나로 합쳐요. 한 줄짜리는 비면 안 돼요.",
     ""
    ],
    [
     "위치",
     "선언 문장 바로 앞, 빈 줄 없이 붙여요. 체인 문장이면 콜론을 키워드 뒤에 두고 각 이름 앞에 달 수 있어요. 다른 곳은 안 돼요.",
     "DATA:\n  \"! 항공사\n  lv_carrid TYPE s_carr_id,\n  \"! 노선\n  lv_connid TYPE s_conn_id."
    ],
    [
     "특수 문자",
     "\" ' < > @ { | }는 &quot; &apos; &lt; &gt; &#64; &#123; &#124; &#125;로 바꿔 써요. 어기면 문법 경고예요.",
     ""
    ]
   ],
   [
    "항목",
    "규칙",
    "예"
   ]
  ],
  [
   "파라미터 인터페이스",
   [
    [
     "@parameter name|설명",
     "인터페이스 파라미터를 설명해요.",
     "\"! @parameter iv_carrid | 항공사"
    ],
    [
     "@raising name|설명",
     "클래스 기반 예외를 설명해요.",
     "\"! @raising zcx_err | 오류"
    ],
    [
     "@exception name|설명",
     "클래식 예외를 설명해요.",
     "\"! @exception not_found | 없어요."
    ]
   ],
   [
    "문법",
    "대상",
    "예"
   ]
  ],
  [
   "서식 태그",
   [
    [
     "<h1> <h2> <h3>",
     "제목 1~3단계",
     ""
    ],
    [
     "<p>",
     "문단. class, lang 속성 가능해요.",
     ""
    ],
    [
     "<em> <strong>",
     "기울임, 굵게",
     ""
    ],
    [
     "<ul><li> <ol><li>",
     "목록. <ol>은 reversed, start, type 속성 가능해요.",
     ""
    ],
    [
     "<br>",
     "줄바꿈",
     ""
    ],
    [
     "{@link ...}",
     "다른 저장소 객체나 성분의 문서로 링크해요.",
     "{@link cl_demo_abap_doc.meth:main}"
    ]
   ],
   [
    "태그",
    "뜻",
    "예"
   ]
  ],
  [
   "짧은 글(short text)",
   [
    [
     "<p class=\"shorttext\">",
     "ADT에서 짧은 글 대신 제목처럼 보여 줘요.",
     ""
    ],
    [
     "<p class=\"shorttext synchronized\">",
     "클래스·함수 모듈과 성분의 시스템 짧은 글과 서로 맞춰요. 길이는 시스템 짧은 글 길이로 제한돼요.",
     ""
    ],
    [
     "lang=\"..\"",
     "짧은 글이 원래 언어로 쓰였음을 표시해요(선택).",
     ""
    ]
   ],
   [
    "모양",
    "하는 일",
    "예"
   ]
  ]
 ],
 "n": [
  "@parameter, @raising, @exception은 \"! 바로 뒤에 써서 새 줄을 시작해요. 같은 파라미터·예외는 한 번만 써요. 순서는 선언 순서와 같게 맞추면 읽기 좋아요.",
  "\"! @testing ...은 테스트 관계를 정해요([[테스트 관계 (\"! @testing)]]).",
  "SAP GUI의 ABAP Workbench 도구는 ABAP Doc을 해석하지 않아요.",
  "동기화된 짧은 글은 번역 대상 짧은 글을 바꾸므로 원래 언어로 써요. 'ABAP Doc은 영어로'라는 규칙의 예외예요."
 ]
},
"프라그마 (##)": {
 "g": [
  [
   "규칙",
   [
    [
     "파라미터",
     "모든 파라미터가 실제 경고의 파라미터와 맞아야 숨겨요. 필수 파라미터는 메시지 긴 글에 밑줄로 표시돼요. 선택 파라미터는 []로 비우거나 끝부분을 통째로 생략해요.",
     "##SHADOW[SUBSTRING]"
    ],
    [
     "적용 범위",
     "지금 문장이에요. 체인 문장의 : 앞에 쓰면 체인 전체, 매크로를 부를 때 쓰면 매크로의 모든 문장이에요.",
     ""
    ],
    [
     "쓸 수 있는 위치",
     "줄 시작(공백 뒤)이나 줄 끝(뒤에 . , : 만 올 때)이에요. . , : 뒤에는 못 써요.",
     "lv = 1 ##NEEDED."
    ],
    [
     "여러 개",
     "허용된 위치에 공백으로 나눠 여러 개 써요.",
     "##NEEDED ##NO_TEXT"
    ],
    [
     "잘못된 프라그마",
     "모르는 것, 모양이 틀린 것, 파라미터가 틀린 것은 문법 경고예요. 위치가 틀리면 효과가 없어요.",
     ""
    ]
   ],
   [
    "항목",
    "설명",
    "예"
   ]
  ]
 ],
 "n": [
  "어떤 프라그마를 쓸지는 경고 메시지의 긴 글에 나와요. 확장 검사 메시지 설명에도 나와요.",
  "TYPES에 단 프라그마는 그 타입을 쓰는 DATA에도 적용돼요. 단, 기본 키가 없는 제네릭 테이블 타입을 참조하면 다시 달아야 해요.",
  "프라그마는 옛 확장 검사용 의사 주석(\"#EC ...)을 대신해요. 대응표는 ABAP_SLIN_PRAGMAS 프로그램에 있어요.",
  "프라그마를 쓰는 프로그램에서는 [[SET EXTENDED CHECK]]와 \"#EC *를 쓸 수 없어요."
 ]
},
"의사 주석 (\"#EC)": {
 "src": [
  "abenpseudo_comment_ci.htm"
 ],
 "g": [
  [
   "의사 주석 종류",
   [
    [
     "\"#EC CI_...",
     "Code Inspector 경고를 숨겨요. 약어는 Code Inspector 문서나 메시지에 나와요.",
     "\"#EC CI_NOWHERE"
    ],
    [
     "\"#EC ... (확장 검사용)",
     "옛 문법이에요. 프라그마로 바꿔요.",
     "\"#EC NEEDED → ##NEEDED"
    ],
    [
     "테스트 클래스용 의사 주석",
     "옛 문법이에요. CLASS ... FOR TESTING의 RISK LEVEL, DURATION으로 바꿔요.",
     "\"#AU Risk_Level Harmless"
    ]
   ],
   [
    "모양",
    "설명",
    "예"
   ]
  ]
 ],
 "n": [
  "한 줄에 의사 주석은 하나만 써요. 한 문장에 여럿 필요하면 문장을 여러 줄로 나눠요.",
  "왜 숨겼는지 일반 주석을 함께 남기면 읽는 사람에게 좋아요.",
  "확장 검사 경고는 [[프라그마 (##)]]로 숨겨요."
 ]
},
"이름 규칙과 네임스페이스": {
 "g": [
  [
   "이름 규칙",
   [
    [
     "길이",
     "최대 30자예요. 네임스페이스 접두사를 포함한 길이예요.",
     ""
    ],
    [
     "쓸 수 있는 글자",
     "A~Z, 0~9, _ 이에요. ABAP Objects 밖에서만 다른 글자로 시작할 수 있어요.",
     ""
    ],
    [
     "네임스페이스 접두사",
     "/.../ 모양으로 슬래시 사이에 3자 이상이에요.",
     "/abc/"
    ],
    [
     "필드 심볼",
     "이름을 < >로 감싸요. < >도 이름의 일부예요.",
     "<ls_line>"
    ],
    [
     "내장 타입·내장 데이터 객체 이름",
     "타입이나 데이터 객체 이름으로 못 써요.",
     "DATA i TYPE i. 는 피해요"
    ]
   ],
   [
    "항목",
    "규칙",
    "예"
   ]
  ],
  [
   "예약된 이름",
   [
    [
     "내장 ABAP 타입 이름",
     "사용자 정의 타입 이름으로 못 써요(ABAP과 DDIC 모두).",
     "c, i, string ..."
    ],
    [
     "table_line",
     "구조체 성분 이름으로 못 써요.",
     ""
    ],
    [
     "primary_key, loop_key",
     "보조 테이블 키 이름으로 못 써요.",
     ""
    ],
    [
     "space",
     "어떤 선언에도 못 써요.",
     ""
    ],
    [
     "me",
     "클래스 안의 속성, 형식 파라미터, 지역 데이터 이름으로 못 써요.",
     ""
    ]
   ],
   [
    "이름",
    "금지 대상",
    "참고"
   ]
  ],
  [
   "네임스페이스",
   [
    [
     "클래스 선언 밖",
     "타입, 데이터 객체, 프로시저는 서로 다른 네임스페이스라 이름이 같아도 돼요. 클래스·인터페이스는 데이터 타입과 같은 네임스페이스예요.",
     ""
    ],
    [
     "클래스 선언 안",
     "타입, 속성, 메서드, 이벤트, 별칭 이름이 모두 서로 달라야 해요.",
     ""
    ],
    [
     "전역",
     "모든 타입이 한 네임스페이스예요. DDIC 데이터 타입과 같은 이름의 전역 클래스는 못 만들어요. 함수 모듈 이름은 시스템 전체에서 하나예요.",
     ""
    ]
   ],
   [
    "범위",
    "규칙",
    "참고"
   ]
  ]
 ],
 "n": [
  "sy, syst와 시스템 필드, 옛 screen은 예약은 아니지만 같은 이름을 만들면 그것을 가려요. 만들지 않아요.",
  "문법 검사가 규칙을 모두 검사하지는 않지만 지켜야 해요. DEMO_CHARACTERS_IN_ABAP_NAMES로 확인할 수 있어요.",
  "이름 짓는 요령은 [[가이드라인: 이름 짓기]]를 봐요."
 ]
},
"ABAP 프로그램 유형": {
 "src": [
  "abenabap_program_layout.htm",
  "abenabap_program_statement.htm"
 ],
 "g": [
  [
   "프로그램 유형",
   [
    [
     "클래스 풀 (CLASS-POOL)",
     "실행: 공개 메서드 호출, 객체 트랜잭션. 전역 클래스 하나와 지역 클래스·인터페이스, TYPES·CONSTANTS. 처리 블록은 메서드만. 화면 없음, 텍스트 풀 있어요.",
     ""
    ],
    [
     "인터페이스 풀 (INTERFACE-POOL)",
     "실행 없음. 전역 인터페이스 하나. 처리 블록·화면·텍스트 풀 없어요.",
     ""
    ],
    [
     "함수 그룹 (FUNCTION-POOL)",
     "실행: CALL FUNCTION, 트랜잭션으로 화면. 모든 선언. 리포팅 이벤트 말고 모든 처리 블록. 화면·텍스트 풀 있어요.",
     ""
    ],
    [
     "실행 프로그램 (REPORT)",
     "실행: SUBMIT, 트랜잭션으로 화면·셀렉션 화면. 모든 선언. 함수 모듈 말고 모든 처리 블록. 화면·텍스트 풀 있어요.",
     ""
    ],
    [
     "모듈 풀 (PROGRAM)",
     "실행: 트랜잭션으로 화면. 모든 선언. 함수 모듈과 리포팅 이벤트 말고 모든 처리 블록. 화면·텍스트 풀 있어요.",
     "새로 만들지 않아요"
    ],
    [
     "서브루틴 풀 (PROGRAM)",
     "실행: 지역 프로시저(서브루틴, 메서드) 외부 호출. LOAD-OF-PROGRAM, 서브루틴, 메서드. 화면 없음, 텍스트 풀 있어요.",
     ""
    ],
    [
     "타입 그룹 (TYPE-POOL)",
     "실행 없음. TYPES, CONSTANTS만. 처리 블록·화면·텍스트 풀 없어요.",
     "새로 만들지 않아요"
    ]
   ],
   [
    "유형 (시작 문장)",
    "실행·내용",
    "참고"
   ]
  ],
  [
   "프로그램 구조",
   [
    [
     "프로그램 시작 문장",
     "프로그램의 첫 문장이에요. 하나만 있어요. 첫 문장으로 INCLUDE도 되지만 풀어 놓은 뒤에는 시작 문장이 첫자리에 와야 해요.",
     "REPORT zdemo."
    ],
    [
     "전역 선언부",
     "시작 문장 뒤, 프로그램 전체에서 보이는 타입·데이터·클래스 선언부·인터페이스예요. 앞에서 선언한 것만 참조할 수 있어요.",
     ""
    ],
    [
     "처리 블록",
     "모듈화 문장으로 정의한 블록이에요. 프로시저만 지역 데이터를 가져요. 블록의 순서는 실행과 상관없어요.",
     "METHOD ... ENDMETHOD"
    ]
   ],
   [
    "부분",
    "설명",
    "예"
   ]
  ]
 ],
 "n": [
  "시작 문장과 프로그램 속성의 유형 연결이 강제되지는 않지만 표의 짝을 지켜요. FUNCTION-POOL, CLASS-POOL, INTERFACE-POOL, TYPE-POOL은 도구가 만들게 두고 손으로 쓰지 않아요.",
  "메서드 안에서는 옛 문법 대부분이 문법 오류예요.",
  "어떤 유형을 고를지는 [[가이드라인: ABAP Objects와 프로그램 유형·속성]]을 봐요."
 ]
},
"처리 블록과 모듈화 (프로시저, 다이얼로그 모듈, 이벤트 블록)": {
 "src": [
  "abenabap_language_procedures.htm",
  "abenevent_blocks.htm",
  "abenprogram_constructor.htm",
  "abenabap_processing_blocks.htm",
  "abenabap_screen_events.htm",
  "abendialog_module.htm",
  "abenabap_methods.htm"
 ],
 "p": [
  "처리 블록 사이나 뒤에 있는 실행 문장은 어느 블록에도 속하지 않아 실행될 수 없어요. 문법 검사가 오류로 알려 줘요. 반면 그 자리의 선언 문장은 전역 선언이 되어 뒤의 블록에서 보여요.",
  "AT SELECTION-SCREEN ...과 GET ...은 내부적으로 프로시저로 구현돼서 지역 데이터를 가질 수 있어요. 다른 이벤트 블록의 선언은 전역이에요.",
  "이벤트 블록은 여러 번 써도 돼요(AT SELECTION-SCREEN, GET 제외). 그러면 나온 순서대로 모두 실행해요. 확장 검사가 경고해요. 이벤트 블록이 끝날 때마다 NEW-LINE이 암시적으로 실행돼요."
 ],
 "g": [
  [
   "처리 블록 종류",
   [
    [
     "프로시저",
     "파라미터 인터페이스와 지역 데이터가 있는 블록이에요. 메서드, 함수 모듈, 서브루틴(옛)이에요.",
     "METHOD ... ENDMETHOD"
    ],
    [
     "다이얼로그 모듈",
     "화면(dynpro) 흐름 로직에서 불러요. 지역 데이터가 없어서 안의 선언은 전역이 돼요.",
     "MODULE ... ENDMODULE"
    ],
    [
     "이벤트 블록",
     "실행 환경의 이벤트가 나면 실행돼요. 이벤트 키워드로 시작하고 다음 처리 블록에서 끝나요(닫는 문장 없음). 지역 데이터가 없어요.",
     "START-OF-SELECTION."
    ]
   ],
   [
    "종류",
    "특징",
    "예"
   ]
  ],
  [
   "이벤트 종류",
   [
    [
     "프로그램 생성자",
     "LOAD-OF-PROGRAM: 프로그램이 내부 세션에 올라갈 때예요. 클래스 풀·인터페이스 풀 말고 모든 유형에 있어요.",
     ""
    ],
    [
     "리포팅 이벤트",
     "INITIALIZATION, START-OF-SELECTION, GET(옛), END-OF-SELECTION(옛)이에요. SUBMIT으로 시작한 실행 프로그램에서만 정해진 순서로 나요.",
     ""
    ],
    [
     "셀렉션 화면·리스트 이벤트",
     "AT SELECTION-SCREEN ..., AT LINE-SELECTION, TOP-OF-PAGE 등이에요. 화면 처리 중 일어나는 일을 ABAP 이벤트로 바꿔 프로그램에서 바로 처리해요.",
     ""
    ]
   ],
   [
    "이벤트",
    "언제",
    "참고"
   ]
  ]
 ],
 "n": [
  "이벤트 블록과 다이얼로그 모듈에는 일을 직접 쓰지 말고 메서드를 불러요([[가이드라인: 모듈화 단위 2 (외부 호출, 프로시저 끝내기, 이벤트 블록, 매크로)]]).",
  "프로그램 생성자에서는 전역 데이터 초기화만 해요. 사용자와 주고받는 일은 [[INITIALIZATION]]에서 해요. 클래스 풀에는 프로그램 생성자 대신 정적 생성자를 써요.",
  "소스 코드를 나누는 방법(인클루드, 매크로)은 처리 블록과 상관없어요. [[INCLUDE]], [[DEFINE]]을 봐요."
 ]
},
"프로시저 파라미터 인터페이스 (값 전달·참조 전달)": {
 "p": [
  "값 전달 문자열과 인터널 테이블은 대입처럼 공유(sharing)가 일어나서, 경우에 따라 값 전달의 성능 손해가 줄어들어요.",
  "함수, 계산식, 생성자 식, 테이블 식을 실제 파라미터로 넘기면 형식 파라미터가 참조 전달이어도 항상 값으로 넘어가요. 리터럴은 타입 검사가 덜 엄격해요.",
  "타입 검사는 전달 방식과 상관없이 참조 전달 기준으로 해요. 그래서 특수한 참조 변수를 일반 타입 CHANGING 값 파라미터에 넘길 수 없어요.",
  "예외는 RAISING(클래스 기반, 모든 프로시저)과 EXCEPTIONS(클래식, 메서드·함수 모듈)로 선언해요."
 ],
 "g": [
  [
   "전달 방식 비교",
   [
    [
     "참조 전달",
     "실제 파라미터 자체를 넘겨요. 지역 복사본이 없어서 빨라요. IMPORTING 참조 파라미터는 바꿀 수 없어요(서브루틴 USING만 예외).",
     "IMPORTING iv TYPE ..."
    ],
    [
     "값 전달 VALUE( )",
     "지역 복사본을 만들어요. 출력·반환값은 시작할 때 초기화되고, 프로시저가 오류 없이 끝나야 실제 파라미터에 넘어가요.",
     "EXPORTING VALUE(ev) TYPE ..."
    ],
    [
     "참조 전달 출력 파라미터",
     "입출력처럼 동작해요. 값을 쓰기 전에 읽으면 호출 쪽의 현재 값이 보여요.",
     "먼저 CLEAR ev."
    ],
    [
     "오류로 끝날 때",
     "참조 전달 실제 파라미터는 그때까지 바뀐 값이 남아요. 값 전달은 아무것도 넘기지 않아요.",
     ""
    ]
   ],
   [
    "구분",
    "동작",
    "예"
   ]
  ],
  [
   "값 전달이 꼭 필요한 곳",
   [
    [
     "함수형 메서드 반환값",
     "RETURNING은 항상 VALUE( )예요.",
     ""
    ],
    [
     "이벤트 출력 파라미터",
     "EVENTS ... EXPORTING VALUE( )",
     ""
    ],
    [
     "RFC 함수 모듈, 업데이트 함수 모듈",
     "모든 파라미터가 값 전달이에요(TABLES는 암시적으로).",
     ""
    ]
   ],
   [
    "대상",
    "규칙",
    "참고"
   ]
  ]
 ],
 "n": [
  "읽기만 하면 IMPORTING, 쓰기만 하면 EXPORTING·RETURNING, 둘 다면 CHANGING을 써요. 작은 데이터(100바이트 이하 정도)는 값 전달로 안전하게, 큰 데이터는 참조 전달로 빠르게 해요([[가이드라인: 모듈화 단위 1 (함수 모듈·서브루틴, 파라미터)]]).",
  "선언 문법은 [[METHODS]]를 봐요."
 ]
},
"함수 모듈 인터페이스 (Function Builder)": {
 "src": [
  "abenabap_functions.htm",
  "abenfunction_parameters.htm",
  "abapendfunction.htm"
 ],
 "g": [
  [
   "파라미터 종류",
   [
    [
     "IMPORTING",
     "입력이에요. 필수 파라미터는 호출할 때 꼭 넘겨요. 참조 전달이면 함수 안에서 못 바꿔요.",
     ""
    ],
    [
     "EXPORTING",
     "출력이에요. 항상 선택이에요. 값 전달이면 오류 없이 끝나야 넘어가요. 참조 전달이면 시작할 때 초기화되지 않아요.",
     ""
    ],
    [
     "CHANGING",
     "입출력이에요. 시작할 때 값을 받고 끝날 때 돌려줘요.",
     ""
    ],
    [
     "TABLES",
     "옛 테이블 파라미터예요. 참조 전달만 돼요.",
     "쓰지 않아요"
    ]
   ],
   [
    "종류",
    "동작",
    "참고"
   ]
  ],
  [
   "파라미터 속성",
   [
    [
     "VALUE(p) / REFERENCE(p)",
     "값 전달 / 참조 전달이에요. 이름만 쓰면 참조 전달이에요.",
     "VALUE(iv_carrid)"
    ],
    [
     "TYPE [REF TO] type",
     "DDIC 타입, 내장 타입, 전역 클래스 공개 타입만 써요(인터페이스가 시스템 전체에 공개되므로). 유일하게 권장하는 방식이에요.",
     "TYPE s_carr_id"
    ],
    [
     "LIKE / STRUCTURE",
     "옛 타입 지정이에요.",
     "쓰지 않아요"
    ],
    [
     "타입 없음",
     "완전 제네릭 any로 정해져요.",
     ""
    ],
    [
     "OPTIONAL",
     "IMPORTING, CHANGING, TABLES를 선택으로 만들어요. 안 넘기면 타입에 맞는 초기값이에요.",
     ""
    ],
    [
     "DEFAULT def",
     "IMPORTING, CHANGING에 대체 값을 줘요.",
     "DEFAULT 'LH'"
    ]
   ],
   [
    "속성",
    "뜻",
    "예"
   ]
  ],
  [
   "예외",
   [
    [
     "RAISING exc",
     "클래스 기반 예외를 선언해요. CX_STATIC_CHECK·CX_DYNAMIC_CHECK는 꼭 선언해야 하고, 어기면 CX_SY_NO_HANDLER예요. CX_NO_CHECK는 암시적으로 선언돼요.",
     ""
    ],
    [
     "RESUMABLE(exc)",
     "재개 가능한 예외로 전파해요. 상위 클래스를 재개 가능으로 하면 함께 쓴 하위 클래스도 그래야 해요.",
     ""
    ],
    [
     "EXCEPTIONS exc",
     "클래식 예외예요. RAISE나 MESSAGE ... RAISING으로 내요. 호출 쪽에서 EXCEPTIONS로 받지 않으면 실행 오류예요.",
     ""
    ]
   ],
   [
    "문법",
    "설명",
    "참고"
   ]
  ]
 ],
 "n": [
  "RAISING을 쓴 함수 모듈에서는 CATCH SYSTEM-EXCEPTIONS를 못 쓰고, EXCEPTIONS를 정의한 함수 모듈에서는 RAISE EXCEPTION·THROW를 못 써요. 한 가지만 골라요.",
  "함수 안에서 선택 파라미터를 받았는지는 [[IS SUPPLIED]]로 확인해요.",
  "REFERENCE( ) 표시는 7.31 이후 고친 함수 모듈에만 보여요.",
  "ADT의 인터페이스 정의는 ABAP 의사 문법이라 일반 문법 검사 대상이 아니에요.",
  "새 개발에서는 함수 모듈에 기능을 직접 넣지 말고 메서드를 불러요. 호출은 [[CALL FUNCTION]]을 봐요."
 ]
}
});
