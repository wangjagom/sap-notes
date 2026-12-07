// ===== 원본 전체 묶음 6: 데이터·통신 인터페이스 (2) Service Binding, ICF, ABAP Channels, ADF, PCP, EPP =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["Service Binding (OData, InA, SQL Service)","abencds_service_bindings.htm","ext",0,"CDS Service Definition을 OData 같은 RESTful 프로토콜에 묶어서 AS ABAP 밖에서 쓸 수 있는 Business Service로 공개하는 Repository 객체예요. ADT의 폼 편집기로 만들고, 활성화하면 SICF에 ICF 서비스가 생겨요.","\" 활성화 뒤 클라이언트가 부르는 주소 모양 (SB_NAME = Service Binding 이름, 대문자)\n\" .../sap/opu/odata/sap/SB_NAME/$metadata\n\" .../sap/opu/odata/sap/SB_NAME/ZI_Flight\n\" .../sap/opu/odata/sap/SB_NAME/ZI_Flight(p_date='20261205')\n\" .../sap/opu/odata/sap/SB_NAME/ZI_Carrier?$expand=_Flight",""],
["ICF (Internet Communication Framework, HTTP 서버·클라이언트)","abenicf.htm","ext",0,"ABAP 프로그램이 HTTP, HTTPS, SMTP로 인터넷과 통신하는 클래스·인터페이스 API예요. AS ABAP이 서버(SICF 서비스 + IF_HTTP_EXTENSION 핸들러)도, 클라이언트도 될 수 있어요. 보통은 직접 쓰지 않고 BSP, Web Dynpro, SAP Gateway, RAP 같은 상위 프레임워크가 감싸서 써요.","CLASS zcl_http_carrier DEFINITION PUBLIC CREATE PUBLIC.\n  PUBLIC SECTION.\n    INTERFACES if_http_extension.\nENDCLASS.\nCLASS zcl_http_carrier IMPLEMENTATION.\n  METHOD if_http_extension~handle_request.\n    DATA(lv_carrid) = server->request->get_form_field( 'carrid' ).\n    SELECT SINGLE carrname FROM scarr\n      WHERE carrid = @lv_carrid\n      INTO @DATA(lv_name).\n    server->response->set_cdata( lv_name ).\n  ENDMETHOD.\nENDCLASS.",""],
["AMC (ABAP Messaging Channels)","abenamc.htm","ext",0,"ABAP 프로그램끼리 메시지를 주고받는 발행·구독(publish·subscribe) 방식이에요. 서로 다른 사용자 세션과 AS 인스턴스 사이에서도 돼요. 채널은 Repository 객체(SAMC)로 만들고, CL_AMC_CHANNEL_MANAGER로 보내는 쪽(producer)과 받는 쪽(consumer)을 만들어요.","\" 보내기\nDATA(lo_prod) = CAST if_amc_message_producer_text(\n  cl_amc_channel_manager=>create_message_producer(\n    i_application_id = 'ZAMC_FLIGHT'\n    i_channel_id     = '/seats' ) ).\nlo_prod->send( i_message = `LH 0400 좌석 변경` ).\n\n\" 받기\nDATA(lo_cons) = cl_amc_channel_manager=>create_message_consumer(\n  i_application_id = 'ZAMC_FLIGHT'\n  i_channel_id     = '/seats' ).\nDATA(lo_recv) = NEW lcl_receiver( ).   \" IF_AMC_MESSAGE_RECEIVER_TEXT 구현\nlo_cons->start_message_delivery( i_receiver = lo_recv ).\nWAIT FOR MESSAGING CHANNELS UNTIL lo_recv->mv_got = abap_true UP TO 30 SECONDS.",""],
["WAIT FOR MESSAGING CHANNELS","abapwait_amc.htm","ext",0,"AMC 받는 프로그램에서, 조건이 참이 될 때까지 등록한 receiver 객체의 RECEIVE 메서드가 실행되기를 기다려요. 기다리는 동안 Work Process가 바뀌고 DB 커밋이 일어나요.","WAIT FOR MESSAGING CHANNELS\n     UNTIL lo_recv->mv_count >= 3\n     UP TO 60 SECONDS.\nIF sy-subrc = 8.\n  \" 시간 초과\nENDIF.",""],
["APC (ABAP Push Channels, WebSocket·TCP)","abenapc.htm","ext",0,"WebSocket이나 TCP 소켓으로 인터넷과 양방향(push) 통신을 하게 해 줘요. AS ABAP이 APC 서버, APC 클라이언트, detached 클라이언트가 될 수 있어요. 서버는 Push Channel Repository 객체(SAPC)와 APC 핸들러 클래스(ON_START, ON_MESSAGE)로 만들어요.","\" APC 핸들러 클래스 (WebSocket, 서브프로토콜 없음, stateless)\nMETHOD if_apc_wsp_extension~on_message.\n  TRY.\n      DATA(lv_text) = i_message->get_text( ).\n      DATA(lo_msg) = i_message_manager->create_message( ).\n      lo_msg->set_text( |받음: { lv_text }| ).\n      i_message_manager->send( lo_msg ).\n    CATCH cx_apc_error.\n  ENDTRY.\nENDMETHOD.",""],
["WAIT FOR PUSH CHANNELS","abapwait_apc.htm","ext",0,"APC 클라이언트 프로그램에서, 조건이 참이 될 때까지 서버에서 온 메시지로 핸들러의 ON_MESSAGE가 실행되기를 기다려요.","lo_client->connect( ).\nlo_msg->set_text( `ping` ).\nlo_mgr->send( lo_msg ).\nWAIT FOR PUSH CHANNELS\n     UNTIL lo_handler->mv_reply IS NOT INITIAL\n     UP TO 10 SECONDS.",""],
["Non-Blocking 모드 (APC·ABAP Daemon, ABAP Timer)","abenapc_non_blocking_model.htm","ext",0,"stateful APC 서버·detached 클라이언트와 ABAP Daemon은 들어오는 메시지를 막지 않도록 non-blocking 모드로 돌아요. 이 모드에서는 화면 호출, 프로그램 호출, WAIT 같은 '멈추는' 문장을 쓸 수 없어요. 기다려야 하면 ABAP Timer를 써요.","\" WAIT 대신 ABAP Timer\nDATA(lo_tm) = cl_abap_timer_manager=>get_timer_manager( ).\nlo_tm->start_timer( i_timer_handler = me      \" IF_ABAP_TIMER_HANDLER 구현\n                    i_timeout       = 5000 ). \" 밀리초",""],
["ABAP Daemon (ADF, CL_ABAP_DAEMON_EXT_BASE)","abenabap_daemon.htm","ext",0,"AS 인스턴스가 살아 있는 동안 백그라운드에서 계속 살아 있는 ABAP 객체(데몬)를 만드는 프레임워크예요. 이벤트(ON_START, ON_MESSAGE, ON_ERROR ...)에 반응하고, 오류로 죽으면 자동으로 다시 시작돼요. 데몬 클래스는 CL_ABAP_DAEMON_EXT_BASE를 상속하고, 사용하는 쪽은 CL_ABAP_DAEMON_CLIENT_MANAGER로 시작·연결·정지해요.","\" 시작\ncl_abap_daemon_client_manager=>start(\n  EXPORTING i_class_name  = 'ZCL_FLIGHT_DAEMON'\n            i_name        = CONV #( 'FLIGHT_WATCH' )\n  IMPORTING e_instance_id = DATA(lv_id) ).\n\n\" PCP 메시지 보내기\nDATA(lo_pcp) = cl_ac_message_type_pcp=>create( ).\nlo_pcp->set_text( `refresh` ).\ncl_abap_daemon_client_manager=>attach( lv_id )->send( lo_pcp ).",""],
["PCP (Push Channel Protocol)","abenpcp.htm","ext",0,"SAP이 정한 메시지 형식이에요. HTTP 메시지처럼 '이름:값' 헤더 필드들과 본문으로 되어 있어요. AMC·APC 메시지 형식으로 쓸 수 있고, ABAP Daemon과는 PCP로만 통신해요. ABAP에서는 CL_AC_MESSAGE_TYPE_PCP로 다뤄요.","DATA(lo_pcp) = cl_ac_message_type_pcp=>create( ).\nlo_pcp->set_field( i_name = 'carrid' i_value = 'LH' ).\nlo_pcp->set_text( `seat update` ).\n\nDATA(lv_carr) = lo_pcp->get_field( 'carrid' ).",""],
["EPP (Extended Passport)","abenepp.htm","ext",0,"클라이언트에서 서버로 같이 넘겨서 시스템 경계를 넘는 호출 흐름을 추적하는 데이터 구조예요. RFC와 HTTP(ICF)에서 지원되고, 덤프(ST22)에도 주요 EPP 값이 나와요. ABAP에서는 CL_EPP_GLOBAL_FACTORY=>GET_SECTION으로 읽어요.","DATA(lo_epp) = cl_epp_global_factory=>get_section( ).\n\" IF_EPP_GLOBAL_SECTION의 메서드로 root context ID, connection ID 등을 읽어요",""]
);

Object.assign(DETAIL, {
"Service Binding (OData, InA, SQL Service)": {
  g: [
    ["Service Binding 유형", [
      ["OData V2 / V4 - UI", "SAPUI5 같은 UI 기술용이에요. 데이터에 UI 제어 요소(프레임워크 Annotation으로 정의)가 들어 있어요.", "Fiori Elements 앱"],
      ["OData V2 / V4 - Web API", "데이터만 공개하고 UI 제어 요소는 없어요.", "외부 시스템 연동 API"],
      ["InA (Information Access)", "분석 쿼리용 프로토콜이에요.", "Analytical Query"],
      ["SQL Service (ABAP SQL Services)", "SQL로 CDS 데이터에 접근하게 해요.", ""]
    ], ["유형", "용도", "예"]],
    ["활성화할 때 검사하는 제약", [
      ["키 필드", "Service Definition의 CDS 엔터티는 키 필드가 하나 이상 있어야 해요.", ""],
      ["카디널리티", "CDS Association의 카디널리티가 올바르게 정의돼 있어야 해요.", ""],
      ["Abstract Entity", "CDS Abstract Entity를 공개하는 Service Definition에는 Service Binding을 만들 수 없어요.", ""],
      ["입력 파라미터 타입", "Simple Type이나 Data Element로 타이핑해야 해요. 내장 Dictionary 타입을 직접 쓰면 안 돼요.", ""],
      ["데이터 타입", "OData 버전에 따라 지원하지 않는 타입이 있어요.", ""],
      ["RAP 액션 이름·파라미터", "이름 충돌이 없고 OData 버전의 길이 제한을 넘지 않아야 해요. 파라미터 구조가 엔터티 키 필드와 겹치면 안 돼요.", ""],
      ["Provider Contract", "Service Definition에 Provider Contract가 있으면 그것과 맞아야 해요.", ""]
    ], ["제약", "내용", "예"]]
  ],
  p: [
    "활성화하면 SAP Gateway와 RAP query engine 등을 거쳐 서비스가 공개되고, OData용 ICF 서비스가 생겨요(SICF에서 보여요). ICF 노드는 /sap/opu/odata/sap/SB_NAME이에요.",
    "루트 엔터티가 RAP Behavior Definition과 Behavior Pool로 정의된 RAP BO면 HTTP POST로 쓰기(트랜잭션) 요청도 할 수 있어요. 내부 프레임워크가 핸들러 메서드를 올바른 순서로 불러요."
  ],
  n: [
    "활성화한 뒤 ADT의 폼 편집기에 URL이 보이고 서비스를 바로 테스트할 수 있어요.",
    "SAP Gateway는 AS ABAP의 OData 데이터에 접근하는 OData 클라이언트 프록시도 제공해요.",
    "생성된 ICF 서비스의 기본 HTTP 요청 핸들러는 SAP Gateway의 /IWFND/CL_SODATA_HTTP_HNDL_OAT예요."
  ]
},
"ICF (Internet Communication Framework, HTTP 서버·클라이언트)": {
  p: [
    "실제 인터넷 통신은 AS ABAP의 ICM(Internet Communication Manager)이 맡아요. ICM이 Work Process와 통신하고, 그 Task Handler가 ICF를 제어해요. AS ABAP이 서버인 경우와 클라이언트인 경우는 ICF 안에서 서로 다른 인터페이스·클래스 갈래로 나뉘어요.",
    "서버: 인터넷에서 부를 서비스는 SICF 서비스 트리에 노드로 만들어요(이동 가능한 Repository 객체). 트리의 첫 노드가 호스트·포트 주소이고, 노드 위치가 URL 경로가 돼요. 서비스에는 IF_HTTP_EXTENSION을 구현한 전역 클래스를 하나 이상 연결해요. 요청이 오면 ICF가 그 클래스의 객체(HTTP 요청 핸들러)를 만들고 HANDLE_REQUEST를 불러요. 파라미터 SERVER(IF_HTTP_SERVER)의 속성 REQUEST(IF_HTTP_REQUEST)와 RESPONSE(IF_HTTP_RESPONSE)로 요청을 읽고 응답을 써요.",
    "요청은 별도 ICF 세션에서 ICF 처리로 실행돼요. 여기서는 MESSAGE, BREAK-POINT 같은 문장이 대화 처리와 다르게 동작해요. 디버깅은 외부 브레이크포인트(External Breakpoint)로 해요."
  ],
  g: [
    ["ICF 구성 요소", [
      ["ICM", "인터넷 연결을 실제로 받고 보내는 프로세스예요.", ""],
      ["SICF 서비스 트리", "HTTP 서비스와 APC(WebSocket·TCP) 노드를 정의해요.", "/sap/bc/zflight"],
      ["IF_HTTP_EXTENSION~HANDLE_REQUEST", "서버 쪽 요청 처리 메서드예요(유일한 메서드).", ""],
      ["IF_HTTP_SERVER", "server 객체. request, response 속성이 있어요.", "server->request->get_form_field( 'carrid' )"],
      ["IF_HTTP_REQUEST / IF_HTTP_RESPONSE", "요청 읽기(폼 필드, 헤더, 본문)와 응답 쓰기(HTML, XML 등)예요.", "server->response->set_cdata( lv_html )"],
      ["sap- 폼 필드", "sap-user, sap-client, sap-language처럼 sap-로 시작하는 URL 폼 필드는 ICF 세션 로그온 때 따로 해석돼요.", "?sap-language=KO"]
    ], ["구성", "하는 일", "예"]]
  ],
  n: [
    "ICF 서버·클라이언트로 응답을 보내기 전마다 DB 커밋이 일어나요(업데이트 중 제외).",
    "HTTP/HTTPS는 양방향이 아니에요. 늘 한쪽이 클라이언트, 다른 쪽이 서버예요. 양방향이 필요하면 [[APC (ABAP Push Channels, WebSocket·TCP)]]를 써요.",
    "특수 핸들러 클래스로 MIME Repository 객체를 ICF 서비스로 바로 내보낼 수 있어요.",
    "클라이언트: SICF에서 HTTP 클라이언트 프록시 설정이 맞으면, CL_HTTP_CLIENT(IF_HTTP_CLIENT)의 팩토리 메서드로 웹 주소에 묶인 클라이언트 객체를 만들어요. 서버 객체처럼 REQUEST, RESPONSE 속성으로 요청을 보내고 응답을 받아요.",
    "보안: ICF API로 VSI 바이러스 검사(검사 프로필 선택)를 할 수 있어요. 직접 HTML을 만들면 Cross Site Scripting을 막아야 하고, 클릭재킹 방지를 위해 server->response->set_header_field( name = 'X-Frame-Options' value = 'SAMEORIGIN' )(또는 DENY)처럼 헤더를 넣어요."
  ],
  chk: ["CL_HTTP_CLIENT의 팩토리 메서드 이름(CREATE_BY_URL, CREATE_BY_DESTINATION 등)은 원문에 이름이 나오지 않아요. SE24에서 확인해요."]
},
"AMC (ABAP Messaging Channels)": {
  src: ["abenabap_channels.htm"],
  p: [
    "채널은 애플리케이션과 이름으로 구별해요. 이름은 /로 시작하고 대소문자를 구별하지 않아요. Repository Browser에서 패키지 오른쪽 메뉴 Connectivity, 또는 SAMC로 만들어요. AS 인스턴스 사이 통신은 Message Server를 거쳐요.",
    "보내기(publish): CL_AMC_CHANNEL_MANAGER=>CREATE_MESSAGE_PRODUCER로 보내는 객체를 만들고, 채널 메시지 유형에 맞는 인터페이스(IF_AMC_MESSAGE_PRODUCER_TEXT / _BINARY / _PCP)로 캐스트해서 SEND를 불러요. 보내는 쪽은 보통 받는 쪽이 있는지 몰라요.",
    "받기(subscribe): CREATE_MESSAGE_CONSUMER로 consumer(IF_AMC_MESSAGE_CONSUMER)를 만들고, START_MESSAGE_DELIVERY로 receiver 객체를 등록해요. receiver는 IF_AMC_MESSAGE_RECEIVER_TEXT / _BINARY / _PCP 중 하나를 구현하고, 그 RECEIVE 메서드가 콜백이에요. 그 뒤 [[WAIT FOR MESSAGING CHANNELS]]로 기다려요. STOP_MESSAGE_DELIVERY로 등록을 풀고, 프로그램이 끝나면 자동으로 풀려요.",
    "점대점(point-to-point): 받는 쪽이 GET_CONSUMER_SESSION_ID로 자기 세션 ID를 알려 주면, 보내는 쪽이 CREATE_MESSAGE_PRODUCER_BY_ID(I_CONSUMER_SESSION_ID)로 그 세션에만 보내요. I_COMMUNICATION_TYPE으로 동기(전달 확인을 기다리고 실패하면 예외)·비동기(기본)를 골라요."
  ],
  g: [
    ["채널 속성", [
      ["메시지 유형 TEXT / BINARY / PCP", "보낼 수 있는 데이터 타입이에요. 글자 문자열, 바이트 문자열, PCP 메시지.", ""],
      ["범위 System", "지금 AS ABAP의 모든 사용자 세션이 받을 수 있어요.", ""],
      ["범위 Client", "보낸 프로그램과 같은 클라이언트로 로그온한 세션만 받아요.", ""],
      ["범위 User", "같은 사용자 이름, 같은 클라이언트 세션만 받아요.", ""],
      ["허가 프로그램 목록", "보내기(Send), 받기(Receive), APC WebSocket을 consumer로 묶기(Bind) 활동별로 허가할 프로그램을 적어요. 호출 순서상 앞 프로그램이 허가돼 있어도 돼요.", ""]
    ], ["속성", "뜻", "예"]],
    ["도구·예외", [
      ["CX_AMC_ERROR", "채널 속성 규칙 위반 등 보내기·받기 오류 예외예요.", ""],
      ["AMC_LOG_ADMIN / AMC_LOG_PROCESSING", "채널별 AMC 로그 켜기·끄기 / 로그 관리예요.", ""],
      ["SMAMC", "지금 consumer가 등록된 채널 목록이에요.", ""],
      ["바이러스 검사 프로필", "APC WebSocket을 묶거나 consumer로 받을 때 VSI 검사 프로필을 정할 수 있어요.", ""]
    ], ["이름", "용도", "예"]]
  ],
  n: [
    "메시지는 지금 약 1MB로 제한돼요. 글자는 UTF-8로 바뀌어요. 프로필 파라미터 rdisp/long_messages/max_length로 늘릴 수 있어요.",
    "아무 데이터든 XML·JSON 문자열이나 PCP로 직렬화하면 보낼 수 있어요.",
    "CREATE_MESSAGE_PRODUCER의 I_SUPPRESS_ECHO로 지금 ABAP 세션에 자기 메시지가 돌아오지 않게 할 수 있어요. APC와 묶을 때 쓸모 있어요.",
    "START_MESSAGE_DELIVERY, STOP_MESSAGE_DELIVERY는 DB 커밋을 일으켜요. 업데이트 중에는 AMC 메시지를 받을 수 없어요."
  ],
  chk: ["예제의 CREATE_MESSAGE_PRODUCER 파라미터 이름(i_application_id, i_channel_id)과 START_MESSAGE_DELIVERY의 i_receiver는 원문 설명에 이름이 나오지 않아요. SE24에서 확인해요."]
},
"WAIT FOR MESSAGING CHANNELS": {
  order: "WAIT FOR MESSAGING CHANNELS [PUSH CHANNELS] [ASYNCHRONOUS TASKS] UNTIL log_exp [UP TO sec SECONDS]",
  g: [
    ["동작", [
      ["log_exp 참", "기다리지 않고 sy-subrc = 0이에요.", ""],
      ["거짓 + receiver 등록됨", "메시지가 와서 RECEIVE 메서드가 실행될 때까지 기다린 뒤 다시 검사해요. 이미 온 메시지의 RECEIVE가 다 실행됐는데도 거짓이면 4예요.", ""],
      ["거짓 + receiver 없음", "기다리지 않고 sy-subrc = 4예요.", ""]
    ], ["상황", "결과", "예"]],
    ["추가 문법·sy-subrc", [
      ["PUSH CHANNELS", "APC 메시지도 함께 기다려요.", ""],
      ["ASYNCHRONOUS TASKS", "aRFC 콜백도 함께 기다려요.", ""],
      ["UP TO sec SECONDS", "최대 대기 시간이에요. 넘으면 sy-subrc = 8이에요.", ""],
      ["sy-subrc 4", "조건 거짓, 그리고 AMC receiver(추가 문법을 썼으면 APC·aRFC 등록도) 없어요.", ""]
    ]]
  ],
  n: [
    "AMC 받는 프로그램에서만 써요.",
    "기다리면 Work Process가 바뀌고 DB 커밋이 일어나요(업데이트 중 제외). DB 커서를 여닫는 SQL 문장 사이에서 쓰면 안 돼요.",
    "조건 안의 메서드 호출은 다시 검사할 때마다 다시 실행돼요. 비슷한 변형: [[WAIT FOR ASYNCHRONOUS TASKS]], [[WAIT FOR PUSH CHANNELS]].",
    "UNTIL log_exp는 꼭 있어야 해요. UP TO의 sec는 타입 f의 양수이고 단위는 초, 해상도는 1밀리초예요.",
    "receiver가 없으면 UP TO는 무시돼요. RECEIVE 메서드가 도는 시간에는 UP TO가 적용되지 않아서, 지정한 시간보다 오래 걸릴 수 있어요.",
    "기다리는 동안 프로그램은 그 상태로 멈춰요. RECEIVE 메서드가 바꾸지 않은 데이터 객체는 마지막으로 조건을 검사했을 때 값 그대로예요.",
    "sec에 음수를 주면 잡을 수 없는 예외(런타임 오류 WAIT_ILLEGAL_TIME_LIMIT)가 나요."
  ]
},
"APC (ABAP Push Channels, WebSocket·TCP)": {
  p: [
    "WebSocket과 TCP 소켓은 둘 다 TCP 위에서 돌아서 push가 가능해요. HTTP처럼 요청이 있어야만 응답하는(pull) 것이 아니라, 연결이 열려 있으면 서버가 정보가 생기는 대로 보낼 수 있어요. WebSocket은 웹 브라우저와, TCP 소켓은 WebSocket을 모르는 임베디드 시스템·PLC(IoT 장치)와 통신할 때 써요.",
    "서버: Push Channel을 Repository 객체로 만들 때(패키지 메뉴 Connectivity 또는 SAPC) 연결 유형(WebSocket/TCP)과 stateless/stateful을 정해요. 그러면 SICF 노드(Push Channel 주소, 직접 테스트는 안 됨)와 APC 핸들러 클래스가 같이 생겨요. TCP는 ICF alias로 포트를 설정해야 해요. WebSocket에는 서브프로토콜로 PCP를 붙일 수 있어요.",
    "핸들러 클래스는 ON_START(채널이 열릴 때, AMC 바인딩 등), ON_MESSAGE(메시지가 올 때, 응답 보내기)를 재정의해요. 선택으로 ON_ACCEPT(연결을 열지 결정), ON_CLOSE, ON_ERROR가 있어요. TCP 핸들러는 IF_APC_TCP_SERVER_CONFIG~ON_CONNECTION_SETUP에서 프레임 구조(종료 문자나 길이, IF_APC_TCP_FRAME_TYPES)를 정해야 해요. 메시지는 별도 APC 세션에서 처리되고, stateful이면 [[Non-Blocking 모드 (APC·ABAP Daemon, ABAP Timer)]]로 돌아요.",
    "클라이언트: IF_APC_WSP_EVENT_HANDLER(또는 _PCP)를 구현한 핸들러(ON_OPEN, ON_MESSAGE, ON_CLOSE, ON_ERROR)를 만들고, CL_APC_WSP_CLIENT_MANAGER=>CREATE_BY_URL / CREATE_BY_DESTINATION(WebSocket) 또는 CL_APC_TCP_CLIENT_MANAGER=>CREATE(TCP)로 IF_APC_WSP_CLIENT 객체를 받아요. CONNECT로 열고 CLOSE로 닫아요. GET_MESSAGE_MANAGER로 메시지를 만들어 보내고, 응답은 [[WAIT FOR PUSH CHANNELS]]나 화면 단계 끝 같은 Work Process 전환 때 ON_MESSAGE로 받아요.",
    "Detached 클라이언트: CL_APC_WSP_CLIENT_CONN_MANAGER / CL_APC_TCP_CLIENT_CONN_MANAGER로 연결을 열고 CONNECT_AND_DETACH로 바로 떼어 내요. ON_OPEN에서 IF_APC_WSP_SERVER_CONTEXT~GET_CONNECTION_ATTACH_HANDLE로 연결 핸들을 얻고, 다른(또는 같은) 세션이 ATTACH로 붙어서 메시지를 보내요. AS ABAP이 스스로 APC 연결을 열어 서버 역할을 하고 싶을 때 써요.",
    "AMC 연결: APC만으로는 WebSocket이 AS 인스턴스 하나와만 통신해요. 핸들러에서 바인딩 매니저의 IF_APC_WSP_BINDING_MANAGER~BIND_AMC_MESSAGE_CONSUMER로 AMC 채널을 묶으면 그 채널 메시지가 자동으로 APC 메시지로 전달돼서 인스턴스에 상관없이 통신할 수 있어요. UNBIND_AMC_MESSAGE_CONSUMER로 풀어요."
  ],
  g: [
    ["APC 핸들러 클래스의 상위 클래스", [
      ["CL_APC_WSP_EXT_STATELESS_BASE", "WebSocket, stateless, 서브프로토콜 없어요.", ""],
      ["CL_APC_WSP_EXT_STATELESS_PCP_B", "WebSocket, stateless, PCP", ""],
      ["CL_APC_WSP_EXT_STATEFUL_BASE", "WebSocket, stateful, 서브프로토콜 없어요.", ""],
      ["CL_APC_WSP_EXT_STATEFUL_PCP_B", "WebSocket, stateful, PCP", ""],
      ["CL_APC_TCP_EXT_STATELESS_BASE", "TCP 소켓, stateless", ""],
      ["CL_APC_TCP_EXT_STATEFUL_BASE", "TCP 소켓, stateful", ""]
    ], ["상위 클래스", "프로토콜·상태", "예"]],
    ["시나리오", [
      ["APC 서버 (stateless / stateful)", "Push Channel + 핸들러 클래스. stateful이면 핸들러 속성이 접근 사이에 유지돼요.", "DEMO_APC, DEMO_APC_PCP_STATEFUL"],
      ["APC 클라이언트", "AS ABAP이 다른 WebSocket·TCP 서버에 접속해요.", ""],
      ["Detached 클라이언트", "연결을 열고 떼어 낸 뒤 attached 클라이언트가 이어 받아요.", ""],
      ["시스템 전체 접근", "연결 핸들을 아는 프로그램이 ATTACH로 접근 객체를 만들어, 다른 인스턴스에 있는 APC 연결에도 메시지를 보내요.", ""]
    ], ["시나리오", "설명", "예"]],
    ["보안·도구", [
      ["바이러스 검사 프로필", "들어오고 나가는 메시지를 VSI로 검사해요.", ""],
      ["SAPC_CROSS_ORIGIN (테이블 APC_CROSS_ORIGIN)", "기본은 같은 주소·도메인에서 만든 WebSocket만 받아요. 다른 출처는 여기에 등록하고, 권한 객체 S_APC_ORIG가 필요해요.", ""],
      ["CX_APC_ERROR", "Push Channel 규칙 위반 등 오류 예외예요.", ""],
      ["SMWS", "AS ABAP의 모든 APC 연결을 보고 남는 연결을 닫아요.", ""]
    ], ["이름", "용도", "예"]]
  ],
  n: [
    "메시지를 보낼 때마다, APC 처리를 끝낼 때마다 DB 커밋이 일어나요(업데이트 중 제외). 클라이언트 핸들러 메서드 안에서는 DB 커밋(명시·암묵)을 하면 APC_ILLEGAL_STATEMENT 실행 오류가 나요.",
    "서브프로토콜이 없으면 클라이언트(브라우저)에 특별한 요구가 없어요. PCP를 쓰면 클라이언트도 PCP API를 써야 해요. 브라우저용 JavaScript는 MIME Repository /sap/public/bc/ur/sap-pcp-websocket.js에 있어요.",
    "TCP 소켓은 AMC와 묶을 수 없어요. 업데이트 중에도 묶을 수 없어요. 한 Push Channel은 한 채널에 한 번만 묶을 수 있고, 다시 묶거나 없는 바인딩을 풀면 예외가 나요.",
    "attached 클라이언트로 보내는 메시지는 약 1MB로 제한돼요(rdisp/long_messages/max_length).",
    "같은 AS ABAP이 detached와 attached 역할을 함께 하면 자기 메시지에 답하지 않도록 PCP 헤더 필드로 구별하는 것이 좋아요."
  ]
},
"WAIT FOR PUSH CHANNELS": {
  order: "WAIT FOR PUSH CHANNELS [MESSAGING CHANNELS] [ASYNCHRONOUS TASKS] UNTIL log_exp [UP TO sec SECONDS]",
  g: [
    ["동작·sy-subrc", [
      ["0", "조건이 참이에요.", ""],
      ["4", "조건이 거짓이고 APC 수신 등록이 없어요(추가 문법을 썼으면 AMC·aRFC 등록도 없음). 또는 온 메시지의 ON_MESSAGE가 다 실행됐는데도 거짓이에요.", ""],
      ["8", "조건이 거짓이고 UP TO 시간이 지났어요.", ""]
    ], ["값", "뜻", ""]],
    ["추가 문법", [
      ["MESSAGING CHANNELS", "AMC 메시지도 함께 기다려요.", ""],
      ["ASYNCHRONOUS TASKS", "aRFC 콜백도 함께 기다려요.", ""],
      ["UP TO sec SECONDS", "APC 메시지를 기다릴 최대 시간이에요. 음수면 WAIT_ILLEGAL_TIME_LIMIT 실행 오류예요.", ""]
    ]]
  ],
  n: [
    "APC 클라이언트 프로그램에서만 써요. attached 클라이언트 객체에는 핸들러가 없어서 이 문장으로 기다릴 수 없어요.",
    "기다리면 Work Process가 바뀌고 DB 커밋이 일어나요(업데이트 중 제외)."
  ]
},
"Non-Blocking 모드 (APC·ABAP Daemon, ABAP Timer)": {
  src: ["abenadf_non_blocking_model.htm"],
  g: [
    ["금지 문장", [
      ["호출", "SUBMIT, CALL TRANSACTION, CALL DIALOG, CALL SCREEN, CALL SELECTION-SCREEN, SET SCREEN, 그리고 (APC만) sRFC용 CALL FUNCTION DESTINATION", ""],
      ["빠져나가기", "LEAVE LIST-PROCESSING, LEAVE PROGRAM, LEAVE SCREEN, LEAVE TO TRANSACTION, LEAVE TO LIST-PROCESSING, 리포트 이벤트를 끝내는 CHECK·EXIT·STOP·REJECT", ""],
      ["기다리기", "WAIT UP TO, WAIT FOR ..., COMMUNICATION", ""]
    ], ["종류", "문장", "예"]],
    ["적용 대상과 오류", [
      ["stateful APC 서버, stateful detached APC 클라이언트", "금지 문장을 쓰면 APC_ILLEGAL_STATEMENT 실행 오류가 나요.", ""],
      ["ABAP Daemon 처리", "금지 문장을 쓰면 DAEMON_ILLEGAL_STATEMENT 실행 오류가 나고 데몬이 다시 시작돼요. sRFC(CALL FUNCTION DESTINATION)는 데몬에서는 허용돼요.", ""]
    ], ["대상", "내용", ""]]
  ],
  n: [
    "WAIT 대신 ABAP Timer를 써요. CL_ABAP_TIMER_MANAGER(IF_ABAP_TIMER_MANAGER)로 타이머를 만들고, IF_ABAP_TIMER_HANDLER를 구현한 객체가 타이머 이벤트를 받아요. ABAP Timer는 non-blocking 모드(APC, ABAP Daemon 세션)에서만 쓸 수 있어요."
  ],
  chk: ["예제의 GET_TIMER_MANAGER, START_TIMER 메서드·파라미터 이름은 원문에 나오지 않아요. SE24에서 확인해요."]
},
"ABAP Daemon (ADF, CL_ABAP_DAEMON_EXT_BASE)": {
  p: [
    "데몬은 특별한 ABAP Daemon 세션 안에 사는 데몬 클래스의 인스턴스예요. 명시적으로 멈추지 않으면 AS 인스턴스가 살아 있는 동안 계속 살아요. 실행 오류나 E·A·X 메시지로 끝나면 자동으로 다시 만들어져요. 인스턴스가 내려갈 때 같은 문맥 정보로 다른 인스턴스에 새 데몬을 만들어 일을 넘길 수 있어요.",
    "데몬 클래스는 CL_ABAP_DAEMON_EXT_BASE를 상속하는 전역 클래스이고 public으로 인스턴스를 만들 수 있어야 해요. 상속받은 IF_ABAP_DAEMON_EXTENSION의 메서드를 구현해 데몬 이벤트에 반응해요. ON_ACCEPT를 뺀 모든 메서드는 I_CONTEXT(IF_ABAP_DAEMON_CONTEXT) 문맥 객체를 받아요.",
    "사용하는 쪽은 CL_ABAP_DAEMON_CLIENT_MANAGER(ABAP Daemon Manager)의 정적 메서드를 써요. 데몬은 만든 프로그램만 Manager로 쓸 수 있고(다른 프로그램은 예외), 같은 AS ABAP과 같은 클라이언트에서만 돌아요. 여러 프로그램이 쓰려면 Manager 호출을 클래스 하나로 감싸는 것이 좋아요. 사용자와 데몬은 PCP 메시지로만 통신해요."
  ],
  g: [
    ["데몬 이벤트 메서드 (IF_ABAP_DAEMON_EXTENSION)", [
      ["ON_ACCEPT", "시작 전에 불려요. 반환 타입 ABAP_DAEMON_SETUP_MODE에 CO_SETUP_MODE 값을 넣어 시작을 받거나 거절해요. I_CONTEXT_BASE의 GET_START_PARAMETER, GET_START_CALLER_INFO로 판단해요.", ""],
      ["ON_START", "START 직후(인스턴스 생성 직후)예요. 문맥 저장, AMC 바인딩, 수명 제한용 ABAP Timer 만들기를 해요.", ""],
      ["ON_MESSAGE", "데몬 핸들(ATTACH)의 SEND로 보낸 PCP 메시지를 I_MESSAGE로 받아요.", ""],
      ["ON_ERROR", "E·A·X 메시지나 실행 오류로 자동 재시작된 뒤예요. 실행 오류는 내부 세션과 ABAP Memory를 지우고 덤프를 남겨요. 문맥을 Daemon Memory 등에서 복구해요. 여기서 또 실행 오류가 나면 다음 메서드 실행이 30초 늦어져요.", ""],
      ["ON_RESTART", "문맥 객체로 재시작하거나 ON_BEFORE_RESTART_BY_SYSTEM 뒤에 불려요.", ""],
      ["ON_SERVER_SHUTDOWN", "AS 인스턴스가 내려갈 때예요. 다른 인스턴스에 새 데몬을 시작해 옮길 수 있어요. 끝나면 데몬이 자동으로 멈춰요.", ""],
      ["ON_SYSTEM_SHUTDOWN", "AS ABAP 전체가 내려갈 때예요. 임시 데이터 정리를 해요.", ""],
      ["ON_BEFORE_RESTART_BY_SYSTEM", "데몬이 쓰는 프로그램이 바뀌어 다시 올려야 하는 등 일관성이 깨졌을 때예요. 뒤이어 자동 재시작과 ON_RESTART가 일어나요.", ""],
      ["ON_STOP", "Manager의 STOP이나 문맥 객체의 STOP으로 멈출 때예요. I_MESSAGE로 PCP 메시지를 받을 수 있어요.", ""]
    ], ["메서드", "언제·하는 일", ""]],
    ["문맥 객체 (IF_ABAP_DAEMON_CONTEXT)", [
      ["GET_START_PARAMETER", "시작할 때 넘긴 PCP 메시지를 돌려줘요.", ""],
      ["GET_START_CALLER_INFO", "사용자 정보(클라이언트, 사용자 이름, 프로그램)를 ABAP_DAEMON_START_CALLER_INFO로 돌려줘요.", ""],
      ["GET_INSTANCE_ID", "데몬의 고유 내부 ID예요.", ""],
      ["SET_APPLICATION_PARAMETER / GET_APPLICATION_PARAMETER", "ABAP Daemon Memory에 PCP 형식 데이터를 쓰고 읽어요. 재시작해도 데몬 수명 동안 남아요. 다시 쓰면 덮어써요.", ""],
      ["RESTART", "같은 ID로 다시 시작해요. 내부 세션과 메모리를 지우고 ON_RESTART를 일으켜요.", ""],
      ["STOP", "데몬을 멈추고 ON_STOP을 일으켜요.", ""]
    ], ["메서드", "하는 일", ""]],
    ["Daemon Manager (CL_ABAP_DAEMON_CLIENT_MANAGER)", [
      ["START", "I_CLASS_NAME 클래스의 데몬을 I_NAME으로 시작해요(ON_ACCEPT가 허락할 때). I_DESTINATION(기본 NONE)으로 사용자·로그온 언어를 정하고, I_PRIORITY, I_PARAMETER(PCP)를 줄 수 있어요. E_SETUP_MODE, E_INSTANCE_ID를 돌려줘요.", ""],
      ["ATTACH", "I_INSTANCE_ID 데몬의 핸들(IF_ABAP_DAEMON_HANDLE)을 돌려줘요. 핸들의 SEND로 PCP 메시지를 보내요.", ""],
      ["STOP", "I_INSTANCE_ID 데몬을 멈춰요. ON_STOP에 I_PARAMETER PCP를 넘겨요.", ""],
      ["GET_DAEMON_INFO", "I_CLASS_NAME 클래스의 모든 데몬 정보를 표로 돌려줘요.", ""]
    ], ["메서드", "하는 일", ""]]
  ],
  n: [
    "START에 명시하는 RFC Destination은 같은 AS ABAP으로 가는 내부 ABAP 연결이어야 하고, 클라이언트도 지금 세션과 같아야 해요. 데몬 전용 Destination과 사용자(대화 사용자가 아닌, 필요한 권한만 가진)를 두는 것이 좋아요.",
    "데몬은 내부적으로 RFC 인터페이스로 처리돼요. 사용하는 쪽에도 RFC 권한이 필요해요.",
    "데몬이 멈추거나 오류로 재시작하면 문맥이 모두 사라져요. Daemon Memory, 시작한 ABAP Timer, 세션의 비영구 데이터, SAP 잠금까지요. Shared Memory나 DB에 남긴 데몬 데이터는 사용하는 쪽이 지워야 해요.",
    "GET_DAEMON_INFO만으로는 시스템 전체 싱글톤을 보장할 수 없어요(동시에 시작될 수도 있어요).",
    "데몬 클래스와 거기서 부르는 프로시저는 [[Non-Blocking 모드 (APC·ABAP Daemon, ABAP Timer)]]에서 돌 수 있어야 해요.",
    "문맥 저장은 ON_START, ON_ERROR, ON_RESTART에서 부르는 도우미 메서드 하나로 모으는 것이 좋아요. IF_ABAP_TIMER_HANDLER도 구현하면 타이머 이벤트에 반응할 수 있어요.",
    "SMDAEMON에서 지금 인스턴스의 데몬을 보고 재시작·정지해요. 사용자별 브레이크포인트로 디버깅해요."
  ],
  chk: ["예제의 CL_AC_MESSAGE_TYPE_PCP=>CREATE, SET_TEXT, ATTACH( )->SEND 모양은 원문 설명만 보고 만들었어요. 실제 시그니처를 SE24에서 확인해요."]
},
"PCP (Push Channel Protocol)": {
  g: [
    ["형식", [
      ["헤더 필드", "'이름:값' 다음에 줄바꿈이에요.", "carrid:LH"],
      ["본문 (글자)", "UTF-8, 줄바꿈(\\n) 포함 가능", ""],
      ["본문 (바이트)", "Base64로 인코딩해요.", ""],
      ["이스케이프", "특수 문자 :, \\n, \\ 앞에 \\를 붙여요.", ""]
    ], ["부분", "규칙", "예"]],
    ["API와 쓰는 곳", [
      ["CL_AC_MESSAGE_TYPE_PCP / IF_AC_MESSAGE_TYPE_PCP", "AS ABAP에서 PCP 메시지를 다뤄요.", ""],
      ["sap.ui.core.ws.SapPcpWebSocket", "SAPUI5 쪽 API예요.", ""],
      ["sap-pcp-websocket.js", "다른 클라이언트용 JavaScript예요(MIME Repository).", ""],
      ["AMC", "선택 메시지 유형이에요.", ""],
      ["APC", "WebSocket의 서브프로토콜이에요.", ""],
      ["ABAP Daemon", "사용자와 데몬 사이의 유일한 통신 형식이고, Daemon Memory 데이터 형식이에요.", ""]
    ], ["이름", "설명", ""]]
  ],
  n: [
    "AMC·APC 메시지에는 PCP가 권장돼요. 형식이 통일되고 헤더로 메타 정보를 함께 보낼 수 있어요.",
    "SAPUI5 API와 sap-pcp-websocket.js는 실제 WebSocket 연결 하나 위에 가상 연결 여러 개를 싣는 멀티플렉싱을 지원해요. 브라우저의 WebSocket 연결 수 제한 때문에 웹 앱에서 권장돼요."
  ],
  chk: ["예제의 SET_FIELD, GET_FIELD, SET_TEXT 메서드 이름은 원문에 나오지 않아요. IF_AC_MESSAGE_TYPE_PCP를 SE24에서 확인해요."]
},
"EPP (Extended Passport)": {
  g: [
    ["주요 EPP 성분", [
      ["Root Context ID", "ABAP 세션이 만들어질 때 받는 UUID예요. 서버로 넘어가도 바뀌지 않아서 처음 세션을 가리켜요.", ""],
      ["Connection ID", "넘길 때 연결마다 정해지는 UUID예요. Root Context ID와 함께 ABAP 세션을 유일하게 가리켜요. 같은 연결을 다시 쓰면 같은 값이고, stateless APC 서버는 접근마다 새로 만들어요.", ""],
      ["Connection Counter", "같은 Connection ID로 접근할 때마다 보통 1씩 늘어요.", ""],
      ["Transaction ID", "보통 SAP LUW를 가리키는 UUID예요. 서버가 아닌 세션에서 IN UPDATE TASK 함수를 부른 LUW를 COMMIT WORK로 닫으면 바뀌어요.", ""],
      ["Component ID", "세션을 만든 AS ABAP의 시스템 ID와 인스턴스 이름이에요. 그대로 넘어가요.", ""],
      ["Precomponent ID", "넘겨 준(바로 앞) 세션의 시스템 ID와 인스턴스 이름이에요.", ""]
    ], ["성분", "뜻", ""]]
  ],
  n: [
    "EPP는 ABAP 커널 안의 상수 데이터 구조예요. 세션이 만들어질 때 초기값으로 생기고, EPP를 지원하는 클라이언트·서버 사이에서 클라이언트가 서버로 넘겨요.",
    "프레임워크와 분석 도구가 시스템 경계를 넘는 호출 스택을 추적하고 모니터링하는 데 써요."
  ]
}
});
