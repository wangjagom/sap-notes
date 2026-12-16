// ===== 묶음 17: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["CALL FUNCTION DESTINATION, 세부","abapcall_function_destination.htm","ext",0,"CALL FUNCTION DESTINATION의 나머지 옵션과 주의를 모아 둬요.","",""],
["CALL FUNCTION STARTING NEW TASK, 세부","abapcall_function_starting.htm","ext",0,"CALL FUNCTION STARTING NEW TASK의 나머지 옵션과 주의를 모아 둬요.","",""],
["WAIT FOR ASYNCHRONOUS TASKS, 세부","abapwait_arfc.htm","ext",0,"WAIT FOR ASYNCHRONOUS TASKS의 나머지 옵션과 주의를 모아 둬요.","",""],
["Service Binding (OData, InA, SQL Service), 세부","abencds_service_bindings.htm","ext",0,"Service Binding (OData, InA, SQL Service)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ICF (Internet Communication Framework, HTTP 서버·클라이언트), 세부","abenicf.htm","ext",0,"ICF (Internet Communication Framework, HTTP 서버·클라이언트)의 나머지 옵션과 주의를 모아 둬요.","",""],
["WAIT FOR MESSAGING CHANNELS, 세부","abapwait_amc.htm","ext",0,"WAIT FOR MESSAGING CHANNELS의 나머지 옵션과 주의를 모아 둬요.","",""],
["APC (ABAP Push Channels, WebSocket·TCP), 세부","abenapc.htm","ext",0,"APC (ABAP Push Channels, WebSocket·TCP)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ABAP Daemon (ADF, CL_ABAP_DAEMON_EXT_BASE), 세부","abenabap_daemon.htm","ext",0,"ABAP Daemon (ADF, CL_ABAP_DAEMON_EXT_BASE)의 나머지 옵션과 주의를 모아 둬요.","",""],
["iXML Library (DOM 파싱·읽기·쓰기·렌더링), 세부","abenabap_ixml_lib.htm","ext",0,"iXML Library (DOM 파싱·읽기·쓰기·렌더링)의 나머지 옵션과 주의를 모아 둬요.","",""],
["sXML Library (XML Reader·Writer, JSON), 세부","abenabap_sxml_lib.htm","ext",0,"sXML Library (XML Reader·Writer, JSON)의 나머지 옵션과 주의를 모아 둬요.","",""],
["sXML Library (XML Reader·Writer, JSON), 세부 2","abenabap_sxml_lib.htm","ext",0,"sXML Library (XML Reader·Writer, JSON)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ST: Simple Transformation 개요·프로그램 구조, 세부","abenabap_st.htm","ext",0,"ST: Simple Transformation 개요·프로그램 구조의 나머지 옵션과 주의를 모아 둬요.","",""],
["ST: tt:root, tt:parameter, tt:variable (데이터 선언), 세부","abenst_data_declarations.htm","ext",0,"ST: tt:root, tt:parameter, tt:variable (데이터 선언)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ST: tt:value (값 변환, map, length, xsd-type, option), 세부","abenst_tt_value_elementary.htm","ext",0,"ST: tt:value (값 변환, map, length, xsd-type, option)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ST: tt:value (값 변환, map, length, xsd-type, option), 세부 2","abenst_tt_value_elementary.htm","ext",0,"ST: tt:value (값 변환, map, length, xsd-type, option)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ST: 대입·변수 (tt:assign, tt:cast, tt:clear, tt:write, tt:read), 세부","abenst_assignments.htm","ext",0,"ST: 대입·변수 (tt:assign, tt:cast, tt:clear, tt:write, tt:read)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ST: 흐름 제어 (tt:cond, tt:switch, tt:group, tt:skip ...), 세부","abenst_flow_control.htm","ext",0,"ST: 흐름 제어 (tt:cond, tt:switch, tt:group, tt:skip ...)의 나머지 옵션과 주의를 모아 둬요.","",""],
["asXML (정식 XML 표현, ABAP Serialization XML), 세부","abenabap_xslt_asxml.htm","ext",0,"asXML (정식 XML 표현, ABAP Serialization XML)의 나머지 옵션과 주의를 모아 둬요.","",""],
["asXML (정식 XML 표현, ABAP Serialization XML), 세부 2","abenabap_xslt_asxml.htm","ext",0,"asXML (정식 XML 표현, ABAP Serialization XML)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ABAP과 JSON (JSON-XML, asJSON), 세부","abenabap_json.htm","ext",0,"ABAP과 JSON (JSON-XML, asJSON)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ABAP과 JSON (JSON-XML, asJSON), 세부 2","abenabap_json.htm","ext",0,"ABAP과 JSON (JSON-XML, asJSON)의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"CALL FUNCTION DESTINATION, 세부": {
  lvl: "심화", pre: ["CALL FUNCTION DESTINATION"],
  g: [
    ["대표 실행 오류 (잡을 수 없음) (이어서)", [
      ["CALL_FUNCTION_TASK_IN_USE, CALL_FUNCTION_TASK_YET_OPEN", "(aRFC) 작업 이름이 이미 쓰이고 있거나 열려 있어요.", ""],
      ["CALL_FUNCTION_ILLEGAL_LEAVE", "RFC 서버에서 허용되지 않는 LEAVE를 실행했어요.", ""],
      ["CALL_FUNCTION_CONFLICT_TAB_TYP, CALL_FUNCTION_UC_STRUCT", "테이블·구조체 전달 때 타입이 충돌했어요.", ""],
      ["CALL_FUNCTION_DEST_TYPE, CALL_FUNCTION_DESTINATION_NO_T", "Destination 유형이 허용되지 않거나, aRFC에 연결 유형(I 내부, 3 AS ABAP)이 없어요.", ""]
    ], ["실행 오류", "원인", "예"]],
    ["주의 더 보기", [
      ["주의 1", "클래스 기반 예외 처리는 지금 릴리스의 RFC에서 쓸 수 없어요. 예외는 [[RFC 예외 (SYSTEM_FAILURE, COMMUNICATION_FAILURE, RESOURCE_FAILURE)]]를 봐요.", ""]
    ]]
  ]
},
"CALL FUNCTION STARTING NEW TASK, 세부": {
  lvl: "심화", pre: ["CALL FUNCTION STARTING NEW TASK"],
  g: [
    ["pRFC 자원 기준 (만족하지 않으면 RESOURCE_FAILURE)", [
      ["사용 가능한 Dialog Work Process", "기본 1개. 예약분이 있어서 실제로는 그보다 더 많이 비어 있어야 해요.", ""],
      ["한 사용자가 쓰는 Dialog WP 비율", "75%. rdisp/rfc_max_own_used_wp", ""],
      ["Dialog 대기열의 대기 요청 비율", "5%. rdisp/rfc_max_queue", ""],
      ["시스템 로그온 비율", "90%. rdisp/rfc_max_login", ""],
      ["자기 로그온 비율", "25%. rdisp/rfc_max_own_login", ""],
      ["통신 항목 사용 비율", "90%. rdisp/rfc_max_comm_entries", ""]
    ], ["기준", "기본값·프로필 파라미터", "예"]],
    ["주의 더 보기", [
      ["주의 1", "aRFC는 호출 쪽에서 DB 커밋을 일으켜요(업데이트 중 제외). 여러 번 부른 함수의 실행 순서는 보장되지 않아요.", ""],
      ["주의 2", "Destination 없는 aRFC의 로그온 언어는 텍스트 환경 언어예요([[SET LOCALE LANGUAGE]] 영향).", ""]
    ]]
  ]
},
"WAIT FOR ASYNCHRONOUS TASKS, 세부": {
  lvl: "심화", pre: ["WAIT FOR ASYNCHRONOUS TASKS"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "sec가 음수면 WAIT_ILLEGAL_TIME_LIMIT 실행 오류가 나요.", ""],
      ["주의 2", "주제가 같은 WAIT UP TO(그냥 시간 기다리기)는 [[WAIT]]를 봐요.", ""]
    ]]
  ]
},
"Service Binding (OData, InA, SQL Service), 세부": {
  lvl: "심화", pre: ["Service Binding (OData, InA, SQL Service)"],
  g: [
    ["활성화할 때 검사하는 제약 (이어서)", [
      ["Provider Contract", "Service Definition에 Provider Contract가 있으면 그것과 맞아야 해요.", ""]
    ], ["제약", "내용", "예"]]
  ]
},
"ICF (Internet Communication Framework, HTTP 서버·클라이언트), 세부": {
  lvl: "심화", pre: ["ICF (Internet Communication Framework, HTTP 서버·클라이언트)"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "클라이언트: SICF에서 HTTP 클라이언트 프록시 설정이 맞으면, CL_HTTP_CLIENT(IF_HTTP_CLIENT)의 팩토리 메서드로 웹 주소에 묶인 클라이언트 객체를 만들어요. 서버 객체처럼 REQUEST, RESPONSE 속성으로 요청을 보내고 응답을 받아요.", ""],
      ["주의 2", "보안: ICF API로 VSI 바이러스 검사(검사 프로필 선택)를 할 수 있어요. 직접 HTML을 만들면 Cross Site Scripting을 막아야 하고, 클릭재킹 방지를 위해 server->response->set_header_field( name = 'X-Frame-Options' value = 'SAMEORIGIN' )(또는 DENY)처럼 헤더를 넣어요.", ""]
    ]]
  ]
},
"WAIT FOR MESSAGING CHANNELS, 세부": {
  lvl: "심화", pre: ["WAIT FOR MESSAGING CHANNELS"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "UNTIL log_exp는 꼭 있어야 해요. UP TO의 sec는 타입 f의 양수이고 단위는 초, 해상도는 1밀리초예요.", ""],
      ["주의 2", "receiver가 없으면 UP TO는 무시돼요. RECEIVE 메서드가 도는 시간에는 UP TO가 적용되지 않아서, 지정한 시간보다 오래 걸릴 수 있어요.", ""],
      ["주의 3", "기다리는 동안 프로그램은 그 상태로 멈춰요. RECEIVE 메서드가 바꾸지 않은 데이터 객체는 마지막으로 조건을 검사했을 때 값 그대로예요.", ""],
      ["주의 4", "sec에 음수를 주면 잡을 수 없는 예외(런타임 오류 WAIT_ILLEGAL_TIME_LIMIT)가 나요.", ""]
    ]]
  ]
},
"APC (ABAP Push Channels, WebSocket·TCP), 세부": {
  lvl: "심화", pre: ["APC (ABAP Push Channels, WebSocket·TCP)"],
  g: [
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
    ], ["이름", "용도", "예"]],
    ["주의 더 보기", [
      ["주의 1", "TCP 소켓은 AMC와 묶을 수 없어요. 업데이트 중에도 묶을 수 없어요. 한 Push Channel은 한 채널에 한 번만 묶을 수 있고, 다시 묶거나 없는 바인딩을 풀면 예외가 나요.", ""],
      ["주의 2", "attached 클라이언트로 보내는 메시지는 약 1MB로 제한돼요(rdisp/long_messages/max_length).", ""],
      ["주의 3", "같은 AS ABAP이 detached와 attached 역할을 함께 하면 자기 메시지에 답하지 않도록 PCP 헤더 필드로 구별하는 것이 좋아요.", ""]
    ]]
  ]
},
"ABAP Daemon (ADF, CL_ABAP_DAEMON_EXT_BASE), 세부": {
  lvl: "심화", pre: ["ABAP Daemon (ADF, CL_ABAP_DAEMON_EXT_BASE)"],
  g: [
    ["Daemon Manager (CL_ABAP_DAEMON_CLIENT_MANAGER)", [
      ["START", "I_CLASS_NAME 클래스의 데몬을 I_NAME으로 시작해요(ON_ACCEPT가 허락할 때). I_DESTINATION(기본 NONE)으로 사용자·로그온 언어를 정하고, I_PRIORITY, I_PARAMETER(PCP)를 줄 수 있어요. E_SETUP_MODE, E_INSTANCE_ID를 돌려줘요.", ""],
      ["ATTACH", "I_INSTANCE_ID 데몬의 핸들(IF_ABAP_DAEMON_HANDLE)을 돌려줘요. 핸들의 SEND로 PCP 메시지를 보내요.", ""],
      ["STOP", "I_INSTANCE_ID 데몬을 멈춰요. ON_STOP에 I_PARAMETER PCP를 넘겨요.", ""],
      ["GET_DAEMON_INFO", "I_CLASS_NAME 클래스의 모든 데몬 정보를 표로 돌려줘요.", ""]
    ], ["메서드", "하는 일", ""]],
    ["데몬 이벤트 메서드 (IF_ABAP_DAEMON_EXTENSION) (이어서)", [
      ["ON_SYSTEM_SHUTDOWN", "AS ABAP 전체가 내려갈 때예요. 임시 데이터 정리를 해요.", ""],
      ["ON_BEFORE_RESTART_BY_SYSTEM", "데몬이 쓰는 프로그램이 바뀌어 다시 올려야 하는 등 일관성이 깨졌을 때예요. 뒤이어 자동 재시작과 ON_RESTART가 일어나요.", ""],
      ["ON_STOP", "Manager의 STOP이나 문맥 객체의 STOP으로 멈출 때예요. I_MESSAGE로 PCP 메시지를 받을 수 있어요.", ""]
    ], ["메서드", "언제·하는 일", ""]],
    ["주의 더 보기", [
      ["주의 1", "GET_DAEMON_INFO만으로는 시스템 전체 싱글톤을 보장할 수 없어요(동시에 시작될 수도 있어요).", ""],
      ["주의 2", "데몬 클래스와 거기서 부르는 프로시저는 [[Non-Blocking 모드 (APC·ABAP Daemon, ABAP Timer)]]에서 돌 수 있어야 해요.", ""],
      ["주의 3", "문맥 저장은 ON_START, ON_ERROR, ON_RESTART에서 부르는 도우미 메서드 하나로 모으는 것이 좋아요. IF_ABAP_TIMER_HANDLER도 구현하면 타이머 이벤트에 반응할 수 있어요.", ""],
      ["주의 4", "SMDAEMON에서 지금 인스턴스의 데몬을 보고 재시작·정지해요. 사용자별 브레이크포인트로 디버깅해요.", ""]
    ]]
  ]
},
"iXML Library (DOM 파싱·읽기·쓰기·렌더링), 세부": {
  lvl: "심화", pre: ["iXML Library (DOM 파싱·읽기·쓰기·렌더링)"],
  g: [
    ["인터페이스 묶음", [
      ["접근 클래스", "CL_IXML (IF_IXML)", ""],
      ["스트림", "IF_IXML_STREAM_FACTORY, IF_IXML_STREAM, IF_IXML_ISTREAM, IF_IXML_OSTREAM", ""],
      ["파서", "IF_IXML_PARSER, IF_IXML_EVENT, IF_IXML_TOKEN_PARSER, IF_IXML_PARSE_ERROR", ""],
      ["DOM", "IF_IXML_NODE 아래 IF_IXML_DOCUMENT, _ELEMENT, _ATTRIBUTE, _TEXT, _CDATA_SECTION, _COMMENT, _PI, DTD 선언들, 그리고 IF_IXML_NODE_LIST, _NODE_COLLECTION, _NAMED_NODE_MAP, _NODE_ITERATOR, _NODE_FILTER", ""],
      ["렌더러", "IF_IXML_RENDERER, IF_IXML_TOKEN_RENDERER", ""],
      ["인코딩", "IF_IXML_ENCODING", ""]
    ], ["영역", "타입", ""]],
    ["다운캐스트", [
      ["?= / CAST", "일반 iXML 인터페이스 참조를 구체 인터페이스로 바꿔요. 실패하면 CX_SY_MOVE_CAST_ERROR예요.", "lo_elem ?= lo_node."],
      ["QUERY_INTERFACE( type )", "IF_IXML_UNKNOWN의 메서드예요. 타입 그룹 IXML의 ixml_iid... 상수를 주면, 실패해도 예외 없이 초기 참조를 돌려줘요.", "lo_elem ?= lo_node->query_interface( ixml_iid_element )."]
    ], ["방법", "설명", "예"]],
    ["주의 더 보기", [
      ["주의 1", "같은 이름 속성이 여러 개면 DOM에는 마지막 값 하나만 들어가요.", ""],
      ["주의 2", "글자형 XML로 렌더링하면 앞에 BOM이 붙어요. 바이트형 테이블에 출력하면 마지막 줄이 다 차지 않을 수 있어요(GET_NUM_WRITTEN_RAW로 실제 길이 확인).", ""],
      ["주의 3", "순차 파싱의 '이벤트'는 반복자 개념이에요. ABAP Objects의 EVENTS도, SAX 콜백도 아니에요.", ""]
    ]]
  ]
},
"sXML Library (XML Reader·Writer, JSON), 세부": {
  lvl: "심화", pre: ["sXML Library (XML Reader·Writer, JSON)"],
  g: [
    ["Reader·Writer 클래스", [
      ["CL_SXML_STRING_READER / _WRITER", "바이트 문자열(xstring)", ""],
      ["CL_SXML_TABLE_READER / _WRITER", "flat 바이트형 줄 타입 인터널 테이블", ""],
      ["CL_SXML_DATASET_READER / _WRITER", "AS 인스턴스 호스트의 파일", ""],
      ["CL_SXML_HTTP_READER / _WRITER", "ICF HTTP 서비스 데이터 / ICF HTTP 클라이언트", ""],
      ["CL_SXML_XOP_READER / _WRITER", "XOP 형식만", ""],
      ["CL_SXML_READER / CL_SXML_WRITER", "추상 상위 클래스(IF_SXML_READER / IF_SXML_WRITER 포함)", ""]
    ], ["클래스", "대상", ""]],
    ["Reader 메서드", [
      ["NEXT_NODE / READ_NEXT_NODE", "다음 노드로 가요(객체 방식은 노드 객체 반환, 끝이면 초기값).", ""],
      ["CURRENT_NODE / READ_CURRENT_NODE", "지금 노드의 요소 열기 노드로 돌아가요. 속성 목록을 처음부터 다시 읽을 때 써요.", ""],
      ["PUSH_NODE", "바로 위 부모의 요소 열기 노드로 돌아가요.", ""],
      ["PUSH_BACK", "한 칸 뒤로 가지만 상태가 완전히 복원되지는 않아요.", ""],
      ["SKIP_NODE", "요소 열기부터 그 끝까지 건너뛰어요(그래도 모두 파싱). Writer를 주면 그 부분을 복사하고 형식도 바꿀 수 있어서 검증·복사에 써요.", ""],
      ["NEXT_ATTRIBUTE / NEXT_ATTRIBUTE_VALUE / GET_ATTRIBUTE_VALUE", "속성 목록을 차례로 읽거나 특정 속성 값을 VALUE에 넣어요.", ""]
    ], ["메서드", "하는 일", ""]],
    ["예외 클래스", [
      ["CX_SXML_ERROR (CX_DYNAMIC_CHECK)", "상위 예외. 하위에 CX_SXML_ILLEGAL_ARGUMENT_ERROR, CX_SXML_NAME_ERROR, CX_SXML_PARSE_ERROR, CX_SXML_STATE_ERROR가 있어요.", "CATCH cx_sxml_error."],
      ["CX_ABAP_XML_NAME_ERROR", "CX_DYNAMIC_CHECK 아래 이름 오류 예외예요.", ""],
      ["CX_SXML_INTERNAL_ERROR (CX_NO_CHECK)", "라이브러리 내부 오류예요. 보통 앱에서 제대로 처리할 수 없어요.", ""]
    ], ["예외", "뜻", "예"]]
  ],
  n: [
    "이어지는 내용은 [[sXML Library (XML Reader·Writer, JSON), 세부 2]]에 있어요."
  ]
},
"sXML Library (XML Reader·Writer, JSON), 세부 2": {
  lvl: "심화", pre: ["sXML Library (XML Reader·Writer, JSON)"],
  g: [
    ["Reader 메서드 (이어서)", [
      ["IF_SXML_NODE=>CO_NT_FINAL", "NODE_TYPE이 이 값이면 데이터 끝이에요.", ""]
    ], ["메서드", "하는 일", ""]],
    ["주의 더 보기", [
      ["주의 1", "토큰 방식에서 Reader 속성은 비어 있지 않은 값으로만 덮어써요. 이름 없는 노드나 값 없는 노드에서는 앞 노드의 NAME, VALUE가 남아 있을 수 있어요.", ""],
      ["주의 2", "같은 이름 속성이 여러 개면 토큰 방식은 모두 순서대로 읽고, 객체 방식은 마지막 값 하나만 읽어요.", ""],
      ["주의 3", "sXML 파서는 iXML보다 엄격해요. 네임스페이스 접두사는 같은 요소나 상위 요소에서 선언돼야 해요.", ""],
      ["주의 4", "Writer는 지금 XML 주석, CDATA 섹션, 처리 명령(PI)을 지원하지 않아요.", ""],
      ["주의 5", "sXML은 UTF(서로게이트 포함)를 지원하고, Simple Transformation도 내부에서 sXML을 써요.", ""]
    ]]
  ]
},
"ST: Simple Transformation 개요·프로그램 구조, 세부": {
  lvl: "심화", pre: ["ST: Simple Transformation 개요·프로그램 구조"],
  g: [
    ["ST 문장 한눈에 (이어서)", [
      ["모듈화·객체", "tt:apply, tt:with-root, tt:with-parameter, tt:call, tt:call-method, tt:create-object", ""]
    ], ["분류", "문장", ""]]
  ]
},
"ST: tt:root, tt:parameter, tt:variable (데이터 선언), 세부": {
  lvl: "심화", pre: ["ST: tt:root, tt:parameter, tt:variable (데이터 선언)"],
  g: [
    ["ST의 ABAP 값 표기 (이어서)", [
      ["d / t / utclong", "D('value') / T('value') / UTCLONG('value')", "D('20261205')"]
    ], ["타입", "표기", "예"]]
  ]
},
"ST: tt:value (값 변환, map, length, xsd-type, option), 세부": {
  lvl: "심화", pre: ["ST: tt:value (값 변환, map, length, xsd-type, option)"],
  g: [
    ["option: 기본 타입 매핑 규칙", [
      ["format(boolean)", "c 길이 1의 X/공백 ↔ true/false (JSON에서는 진짜 boolean)", "option='format(boolean)'"],
      ["format(hex)", "x, xstring을 Base64 대신 16진수로 써요.", ""],
      ["format(duration)", "t 125814 ↔ PT12H58M14S", ""],
      ["format(dateTime / dateTimeOffset / dateTimeLocal)", "utclong, TIMESTAMP, TIMESTAMPL(그리고 c 18·c 14 모양) ↔ XML Schema 날짜시각 형식이에요. 패킹 숫자 타임스탬프의 오프셋은 0이에요.", ""],
      ["format(ticks / ticksOffset)", "OData용 JSON의 /Date(밀리초)/ 형식이에요. XML에서는 일반 날짜·시각 형식이에요.", ""],
      ["format(guid)", "x 16, c 32, c 22 ↔ 8-4-4-4-12 GUID 표기", ""]
    ], ["옵션", "동작", "예"]],
    ["option: XML 조각 매핑 (DDIC Domain XSDANY 타입만)", [
      ["preserveWS", "역직렬화 때 공백·줄바꿈을 모두 남겨요.", ""],
      ["stripWS", "역직렬화 때 공백·줄바꿈을 모두 지워요.", ""],
      ["preserveCharRef", "글자 참조(&#...;)를 풀지 않아요.", ""],
      ["noRootAttr", "루트 요소 이름을 담은 asx:root 속성을 붙이지 않아요. 역직렬화 때는 XML 요소 이름이 루트 이름이 돼요.", ""]
    ], ["옵션", "동작", ""]],
    ["option: 기본 타입 매핑 규칙 (이어서)", [
      ["format(qName)", "string {uri}name ↔ 접두사:이름 (JSON에서는 지원 안 함)", ""],
      ["format(uri / uriFull / uri1 / uri2)", "URI 특수 문자 이스케이프(escape( )의 E_URI, E_URI_FULL처럼), OData URI 리터럴(binary'..', time'..', datetimeoffset'..', guid'..', datetime'..')이에요.", ""],
      ["format(language / currCode / unitCode)", "언어 키 E ↔ EN, 통화 코드, 단위 코드(KM ↔ KMT) ISO 변환이에요.", ""],
      ["format(currency=CURRCODE)", "직렬화 때 TCURX의 통화 소수 자리(없으면 2)로 숫자를 맞춰요. CURRCODE는 길이 5 이하 글자형 데이터 루트예요. 역직렬화에서는 무시돼요.", ""],
      ["format(unit=UNITCODE)", "직렬화 때 T006의 단위 소수 자리(없으면 0)로 맞추고 뒤 0을 잘라요. 역직렬화에서는 무시돼요.", ""],
      ["format(alpha)", "문자열 템플릿 ALPHA처럼, 직렬화 때 앞 0 제거(out), 역직렬화 때 앞 0 채움(in)이에요.", ""]
    ], ["옵션", "동작", "예"]]
  ],
  n: [
    "이어지는 내용은 [[ST: tt:value (값 변환, map, length, xsd-type, option), 세부 2]]에 있어요."
  ]
},
"ST: tt:value (값 변환, map, length, xsd-type, option), 세부 2": {
  lvl: "심화", pre: ["ST: tt:value (값 변환, map, length, xsd-type, option)"],
  g: [
    ["option: 기본 타입 매핑 규칙 (이어서)", [
      ["decimals(dec)", "직렬화 때 숫자·utclong 소수 자리를 정해요(utclong은 0~7, 넘는 자리는 잘라요). 역직렬화에서는 무시돼요.", "option='decimals(2)'"],
      ["regime(num)", "숫자로 다뤄요. 숫자 타입은 그대로, 나머지는 직렬화 전에 decfloat34로 바꿔요(n, d, t는 올바른 값이어야 해요). 역직렬화는 decfloat34 값을 손실 없이 대상 타입에 넣어요.", ""],
      ["regime(char)", "글자로 다뤄요. 숫자·글자 타입은 그대로, 바이트 타입은 format(hex)처럼 16진수, 날짜·시각은 같은 길이 c처럼(잘못된 값도 허용) 다뤄요.", ""],
      ["regime(bin)", "바이트로 다뤄요. 숫자는 xstring으로, c·string은 손실 없이 xstring으로, n은 검사 후 xstring으로, 날짜·시각은 값 검사 후 xstring으로 바꿔요. regime은 모두 특별 Domain 효과를 끄고 format과 함께 쓸 수 있어요(num은 decimals와도).", ""],
      ["noError", "직렬화 때 일부 잘못된 값에 예외를 내지 않아요. 예: n의 앞뒤 공백 무시, p 마지막 바이트의 잘못된 부호를 +로, XSDBOOLEAN + boolean에서 X·공백 외 값을 true로, XSDDATE_D의 잘못된 날짜를 날짜로. language·currCode·unitCode 형식에도 쓸 수 있어요.", ""]
    ], ["옵션", "동작", "예"]],
    ["주의 더 보기", [
      ["주의 1", "서로 맞지 않는 option을 함께 쓰면 문법 경고가 나요. 데이터 타입·내용이 format과 맞지 않거나 현재 노드가 tt:type으로 타이핑돼 있으면 format이 무시되거나 예외가 나요.", ""],
      ["주의 2", "XSDANY에 역직렬화할 때 첫 요소 앞 공백은 지우고 첫 요소부터의 공백은 남겨요.", ""]
    ]]
  ]
},
"ST: 대입·변수 (tt:assign, tt:cast, tt:clear, tt:write, tt:read), 세부": {
  lvl: "심화", pre: ["ST: 대입·변수 (tt:assign, tt:cast, tt:clear, tt:write, tt:read)"],
  g: [
    ["문장 (이어서)", [
      ["tt:read-write var='v' ...", "tt:read와 tt:write를 바로 이어 쓴 것과 같아요. type, length, decimals는 tt:read에만 적용돼요.", ""]
    ], ["문장", "동작", "예"]]
  ]
},
"ST: 흐름 제어 (tt:cond, tt:switch, tt:group, tt:skip ...), 세부": {
  lvl: "심화", pre: ["ST: 흐름 제어 (tt:cond, tt:switch, tt:group, tt:skip ...)"],
  g: [
    ["경우 나누기", [
      ["tt:switch", "경우(tt:[s-|d-]cond) 중 하나만 처리해요. 직렬화: 조건이 맞는 첫 경우, 없으면 조건 없는 경우(기본 직렬화, 하나만), 그것도 없으면 CX_ST_SWITCH_NO_CASE. 역직렬화: 패턴이 맞고 조건이 맞는 첫 경우, 없으면 패턴 없는 경우(기본 역직렬화, 하나만), 그것도 없으면 CX_ST_SWITCH_NO_CASE.", ""],
      ["tt:group", "역직렬화 때 순서가 자유로운 관련 요소 묶음을 처리해요. 경우마다 frq='1'(꼭 한 번), '?'(많아야 한 번), '*'(여러 번)을 줄 수 있어요. 안 주면 data 조건 없는 tt:cond는 1, 있으면 ?. 직렬화 때는 조건이 맞는 경우를 모두 순서대로 처리해요. 맞는 경우가 없고 기본 역직렬화도 없으면 CX_ST_GROUP_MISSING_CASE.", ""],
      ["tt:empty", "tt:[s-|d-]cond 안의 유일한 요소로만 써요. 역직렬화 때 '빈 패턴'을 나타내요.", ""],
      ["tt:cond-var check='...'", "변수·파라미터·값만 쓰는 조건(데이터 노드 불가)이에요. 들어온 XML과 상관없이 조건만 봐요.", ""],
      ["tt:switch-var", "tt:cond-var 경우 중 조건이 맞는 첫 경우, 없으면 조건 없는 경우(하나만)를 처리해요. 그것도 없으면 아무것도 안 해요.", ""]
    ], ["문장", "동작", ""]],
    ["using, data, check (이어서)", [
      ["not( ), and, or, ( )", "부정·결합·괄호예요. and가 or보다 먼저예요.", ""]
    ], ["모양", "뜻", "예"]],
    ["주의 더 보기", [
      ["주의 1", "경우 나누기는 가능하면 양방향 tt:cond로 쓰고, 방향별 tt:s-cond·tt:d-cond는 어쩔 수 없을 때만 써요.", ""],
      ["주의 2", "tt:switch와 tt:group 안에는 tt:[s-|d-]cond 말고 다른 직접 하위 요소를 쓸 수 없어요. tt:group은 tt:[s-|d-]cond 안에 들어갈 수 있어요.", ""]
    ]]
  ]
},
"asXML (정식 XML 표현, ABAP Serialization XML), 세부": {
  lvl: "심화", pre: ["asXML (정식 XML 표현, ABAP Serialization XML)"],
  g: [
    ["특별 Domain (XSD...)으로 더 매핑하는 타입", [
      ["XSDBOOLEAN", "xsd:boolean: X/공백 ↔ true/false (asJSON에서는 진짜 boolean)", ""],
      ["XSDDATE_D / XSDTIME_T", "xsd:date / xsd:time. 값이 올바른지 검사해요.", ""],
      ["XSDDATETIME_Z, _LONG_Z, _OFFSET, _LOCAL, _LOCAL_DT", "xsd:dateTime", "2006-07-27T17:03:34Z"],
      ["XSDQNAME", "xsd:QName: {URI}name ↔ prefix:name (JSON에서는 지원 안 함)", ""],
      ["XSDUUID_RAW, _CHAR, _BASE64", "UUID 8-4-4-4-12 표기", ""],
      ["XSDLANGUAGE / XSDCURRCODE / XSDUNITCODE", "언어 D ↔ DE, 통화, 단위 KM ↔ KMT ISO 코드", ""]
    ], ["Domain", "매핑", "예"]],
    ["직렬화·역직렬화 때 검사", [
      ["직렬화: n", "숫자만 있어야 해요.", ""],
      ["직렬화: p", "올바른 팩 숫자여야 해요.", ""],
      ["직렬화: d, t", "앞뒤 공백과 구분자(-, :)가 함께 있으면 안 돼요.", ""],
      ["역직렬화: 정밀도", "숫자는 자리를 잃으면 안 되고, c·n·x는 내용 전체가 들어갈 만큼 길어야 해요(c 앞뒤 공백, n 앞 0 제외). 위반하면 CX_SY_CONVERSION_DATA_LOSS 등이에요(옵션 value_handling으로 일부 허용).", ""],
      ["역직렬화: 요소 없음 / 빈 요소", "기본·구조·테이블 모두 요소가 없으면 값 그대로. 빈 요소면 기본·테이블은 초기값, 구조는 그대로. 늘 초기화하려면 OPTIONS clear = 'all'.", ""]
    ], ["경우", "규칙", ""]],
    ["기본 타입 매핑 (이어서)", [
      ["x / xstring", "xsd:base64Binary (x의 뒤 0x00은 무시)", "q83v"],
      ["d", "xsd:date", "2002-02-04"],
      ["t", "xsd:time", "20:15:01"],
      ["utclong", "xsd:dateTime, 의미 있는 소수 자리만. 초기값은 빈 요소예요.", "2019-04-10T12:37:29.50402Z"]
    ], ["ABAP 타입", "XML Schema 타입·규칙", "XML 예"]]
  ],
  n: [
    "이어지는 내용은 [[asXML (정식 XML 표현, ABAP Serialization XML), 세부 2]]에 있어요."
  ]
},
"asXML (정식 XML 표현, ABAP Serialization XML), 세부 2": {
  lvl: "심화", pre: ["asXML (정식 XML 표현, ABAP Serialization XML)"],
  g: [
    ["특별 Domain (XSD...)으로 더 매핑하는 타입 (이어서)", [
      ["XSDANY (xstring)", "XML 조각을 그대로 넣고 빼요. 요소 이름과 조각 루트 이름이 다르면 asx:root 속성이 붙어요. 속성 없는 조각은 역직렬화할 수 없고, 기본 네임스페이스 루트는 다룰 수 없어요. JSON에서는 지원 안 해요.", ""]
    ], ["Domain", "매핑", "예"]],
    ["주의 더 보기", [
      ["주의 1", "매핑에서 난 예외는 바로 잡을 수 없고 CX_TRANSFORMATION_ERROR(또는 하위 클래스)로 잡아요. PREVIOUS에 원래 예외가 있어요.", ""],
      ["주의 2", "참조 변수·객체의 asXML은 XSLT와 ID에서만 의미가 있어요. ST로는 참조를 변환할 수 없어요.", ""],
      ["주의 3", "IF_SERIALIZABLE_OBJECT 기본 동작은 visibility와 상관없이 모든 인스턴스 속성을 내보내서, XML에서 고쳐질 수 있는 보안 위험이 있어요. 도우미 메서드로 내보낼 값을 고르는 것이 안전해요.", ""],
      ["주의 4", "Domain 타입에도 OPTIONS initial_components가 똑같이 적용돼서, 예를 들어 XSDBOOLEAN 성분이 abap_false면 아예 안 나올 수 있어요.", ""]
    ]]
  ]
},
"ABAP과 JSON (JSON-XML, asJSON), 세부": {
  lvl: "심화", pre: ["ABAP과 JSON (JSON-XML, asJSON)"],
  g: [
    ["asJSON (ID가 쓰는 정식 JSON 표현)", [
      ["전체 모양", "{\"BN1\":...,\"BN2\":...,\"%heap\":{...}}. 이름 규칙은 asXML과 같아요.", ""],
      ["기본 타입", "숫자 타입(i, p, decfloat, f)은 JSON 숫자, 나머지(c, string, n, d, t, x, xstring)는 따옴표 글자예요. 값 모양은 asXML과 같아요. boolean·null은 쓰지 않아요(XSDBOOLEAN Domain은 진짜 boolean).", ""],
      ["구조", "JSON 객체. 역직렬화 때 순서 상관없고 남는 성분 무시, 없는 성분은 그대로.", ""],
      ["인터널 테이블", "JSON 배열(item 같은 줄 이름 없음). 빈 배열이면 테이블을 비워요.", ""],
      ["열거형", "대문자 상수 이름 글자", ""],
      ["참조 변수", "\"BN\":{\"%ref\":\"#key\"}, 초기 참조는 빈 객체", ""]
    ], ["ABAP", "asJSON", ""]],
    ["JSON-XML (SAP 고유 XML 표현) (이어서)", [
      ["{\"n\":...} (긴 형태)", "<object><member name=\"n\"><str>...</str></member></object>. Reader에서 SET_OPTION( IF_SXML_READER=>CO_OPT_SEP_MEMBER )로 켜요. 조각 처리나 ST에 유리해요.", ""]
    ], ["JSON", "JSON-XML", ""]],
    ["asJSON (ID가 쓰는 정식 JSON 표현) (이어서)", [
      ["익명 데이터", "\"%heap\":{\"key\":{\"%type\":..,\"%maxLength\":..,\"%totalDigits\":..,\"%fractionDigits\":..,\"%val\":..}}", ""],
      ["객체", "\"key\":{\"%type\":\"class\",\"%val\":{\"part\":{\"%classVersion\":..,\"ATTR\":..}}}. IF_SERIALIZABLE_OBJECT 구현이 필요해요.", ""]
    ], ["ABAP", "asJSON", ""]]
  ],
  n: [
    "이어지는 내용은 [[ABAP과 JSON (JSON-XML, asJSON), 세부 2]]에 있어요."
  ]
},
"ABAP과 JSON (JSON-XML, asJSON), 세부 2": {
  lvl: "심화", pre: ["ABAP과 JSON (JSON-XML, asJSON)"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "CL_DEMO_JSON_SYNTAX_CHECK로 JSON 문법을 검사하고, DEMO_JSON_TO_JSON_XML로 JSON-XML 모양을 볼 수 있어요.", ""]
    ]]
  ]
}
});
