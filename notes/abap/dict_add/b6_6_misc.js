// ===== 원본 전체 묶음 6: 데이터·통신 인터페이스 (6) 운영체제 명령, 프레젠테이션 서버, UUID, 시스템 함수 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["운영체제 명령 실행 (SXPG, SM69)","abenabap_system_commands_appl_sxpg.htm","ext",0,"ABAP에서 AS 인스턴스 호스트(또는 다른 서버)의 운영체제 명령을 실행하는 유일한 권장 방법이에요. 관리자가 SM69에 '논리 명령 이름'으로 허용 명령을 등록해 두고, 함수 그룹 SXPG의 함수 모듈로 그 이름을 불러요.","DATA lt_out TYPE STANDARD TABLE OF btcxpm WITH EMPTY KEY.\n\nCALL FUNCTION 'SXPG_CALL_SYSTEM'\n  EXPORTING  commandname           = 'Z_LIST_EXPORT'\n             additional_parameters = '/usr/sap/trans'\n  TABLES     exec_protocol         = lt_out\n  EXCEPTIONS no_permission         = 1\n             command_not_found     = 2\n             OTHERS                = 3.","OPEN DATASET ... FILTER나 CALL 'SYSTEM'으로 운영체제 명령을 실행하지 않아요."],
["CL_GUI_FRONTEND_SERVICES (프레젠테이션 서버 접근)","abenfrontend_services.htm","ext",0,"SAP GUI에서 대화로 실행되는 프로그램이 사용자 PC(프레젠테이션 서버)의 파일을 읽고 쓰고, 파일·폴더를 살피고, 운영체제 명령을 실행하게 해 주는 클래스예요.","DATA lv_gui TYPE c LENGTH 1.\nCALL FUNCTION 'GUI_IS_AVAILABLE'\n  IMPORTING return = lv_gui.\nIF lv_gui = abap_true.\n  cl_gui_frontend_services=>gui_download(\n    EXPORTING filename = `C:\\temp\\carriers.txt`\n    CHANGING  data_tab = lt_lines\n    EXCEPTIONS OTHERS  = 1 ).\n  cl_gui_frontend_services=>execute(\n    EXPORTING application = `notepad.exe`\n              parameter   = `C:\\temp\\carriers.txt`\n    EXCEPTIONS OTHERS     = 1 ).\nENDIF.","옛 함수 모듈 WS_UPLOAD, WS_DOWNLOAD, WS_EXECUTE 대신 이 클래스의 메서드를 써요."],
["CL_SYSTEM_UUID (UUID 만들기·변환)","abencl_system_uuid.htm","ext",0,"16바이트 UUID를 만들고 여러 표기로 바꾸는 시스템 클래스예요. CREATE_... 메서드로 만들고 CONVERT_... 메서드로 표기를 서로 바꿔요. 메서드는 IF_SYSTEM_UUID 같은 인터페이스에 정의돼 있어요.","DATA(lo_uuid) = cl_uuid_factory=>create_system_uuid( ).\nTRY.\n    DATA(gv_x16) = lo_uuid->create_uuid_x16( ).\n    lo_uuid->convert_uuid_x16( EXPORTING uuid     = gv_x16\n                               IMPORTING uuid_c32 = DATA(gv_c32) ).\n  CATCH cx_uuid_error.\nENDTRY.",""],
["CALL (시스템 함수 호출, 내부용)","abapcall-.htm","ext",1,"커널의 C 시스템 함수(sapactab.h에 등록된 것)를 부르는 SAP 내부용 문장이에요. 애플리케이션 프로그램에서는 쓰면 안 돼요.","\" 쓰지 않아요 (내부용)\n\" CALL 'C_SAPGPARAM' ID 'NAME' FIELD 'rdisp/myname' ID 'VALUE' FIELD gv_val.","커널 메서드, 외부 프로그램은 RFC(CALL FUNCTION ... DESTINATION), 운영체제 명령은 SXPG 함수 모듈을 써요."]
);

Object.assign(DETAIL, {
"운영체제 명령 실행 (SXPG, SM69)": {
  lvl: "심화", pre: [],
  p: ["운영체제 명령은 예외적으로만 써요. ABAP 문장으로 할 수 없는 시스템·관리 기능이 필요할 때예요. 밖에서 받은 값을 명령에 넣으면 시스템 명령 주입(System Command Injection) 위험이 있어요.", "SM69에서 플랫폼마다 다른 실제 명령을 논리 명령 이름에 연결해요. 모든 플랫폼 공통이면 운영체제를 ANYOS로 표시해요. 고정 파라미터를 미리 줄 수 있고, 호출할 때 파라미터를 더 줄 수 있어요. 호출하면 암묵적 권한 검사가 일어나고 사용자 정의 검사를 더할 수 있어요. SAP이 준 이름은 유형 SAP, 고객이 만든 이름은 유형 KUNDE예요. SM49에서 목록을 보고 실행해 볼 수 있어요.", "프레젠테이션 서버(사용자 PC)의 명령은 [[CL_GUI_FRONTEND_SERVICES (프레젠테이션 서버 접근)]]의 EXECUTE로 실행해요. 대화 처리이고 SAP GUI에서 돌 때만 돼요. 옛 함수 모듈 WS_EXECUTE를 대신해요."],
  g: [
    ["SXPG 함수 모듈 (원격 호출도 가능)", [
      ["SXPG_CALL_SYSTEM", "지금 AS 인스턴스 호스트에서 실행해요.", ""],
      ["SXPG_COMMAND_EXECUTE", "다른 서버에서도 실행해요. 결과를 기다릴 수 있지만 꼭 기다리지 않아도 돼요.", ""],
      ["SXPG_COMMAND_EXECUTE_LONG", "SXPG_COMMAND_EXECUTE와 같지만 파라미터 목록이 더 길어요.", ""]
    ], ["함수 모듈", "하는 일", ""]],
    ["쓰지 말아야 할 방법", [
      ["OPEN DATASET ... FILTER", "파이프로 명령을 실행해요. 쓰더라도 파일 처리에 필요한 명령에만 써요.", ""],
      ["CALL 'SYSTEM' (내부 문장)", "애플리케이션에서 절대 쓰지 않아요. 프로필 파라미터 rdisp/call_system으로 끌 수 있고, 끄면 잡을 수 없는 예외가 나요.", ""],
      ["두 방법의 문제", "중앙 권한 검사가 없고, 플랫폼 차이를 직접 처리해야 하고, 오류를 따로 처리할 수 없고, 외부 입력을 철저히 걸러야 해요.", ""]
    ], ["방법", "설명", ""]]
  ],
  n: [
    "CALL 'SYSTEM'을 끄기 전에 그것을 쓰는 프로그램을 모두 SXPG로 바꿔야 해요. SXPG로 거의 모든 요구를 처리할 수 있어요.",
    "예제의 파라미터 이름(commandname, additional_parameters, exec_protocol)과 예외 이름은 원문 예제를 그대로 옮기지 않고 함수 모듈 인터페이스를 보고 정한 것이에요. 실제 시그니처는 SE37에서 확인해요."
  ],
  chk: [
    "SXPG_CALL_SYSTEM의 파라미터·예외 이름을 SE37에서 확인해요."
  ],
  src: [
    "abenabap_system_commands.htm",
    "abenabap_system_commands_appl.htm",
    "abenabap_system_commands_appl_depr.htm",
    "abenabap_system_commands_pres.htm"
  ]
},
"CL_GUI_FRONTEND_SERVICES (프레젠테이션 서버 접근)": {
  lvl: "심화", pre: ["OPEN DATASET"],
  g: [
    ["주요 메서드", [
      ["GUI_UPLOAD / GUI_DOWNLOAD", "PC 파일을 읽고 써요.", ""],
      ["FILE_...", "파일을 살피고 다뤄요(존재 확인, 복사, 지우기 등).", ""],
      ["DIRECTORY_...", "폴더를 살피고 다뤄요(만들기, 목록 등).", ""],
      ["EXECUTE", "PC의 운영체제 명령·프로그램을 실행해요.", "application = `cmd.exe`"]
    ], ["메서드", "하는 일", "예"]]
  ],
  n: [
    "대화 처리이고 SAP GUI에서 실행될 때만 써요. 백그라운드 잡에서는 PC가 없어요. 함수 모듈 GUI_IS_AVAILABLE로 먼저 확인하면 실행 오류를 막을 수 있어요.",
    "옛 함수 모듈 GUI_UPLOAD, GUI_DOWNLOAD, WS_UPLOAD, WS_DOWNLOAD 대신 이 클래스의 메서드를 써요.",
    "AS 인스턴스 호스트(서버)의 파일은 [[OPEN DATASET]] 같은 파일 문장으로 다뤄요."
  ]
},
"CL_SYSTEM_UUID (UUID 만들기·변환)": {
  lvl: "심화", pre: ["UUID( ) (SQL)"],
  g: [
    ["UUID 표기 (모두 16바이트 UUID)", [
      ["x16", "16바이트 바이트형", "CREATE_UUID_X16"],
      ["c22", "22자 글자형, Base64", "CREATE_UUID_C22"],
      ["c26", "26자 글자형, Base32", "CREATE_UUID_C26"],
      ["c32", "32자 글자형, 16진수", "CREATE_UUID_C32"],
      ["CONVERT_...", "위 표기끼리 서로 바꿔요.", "CONVERT_UUID_X16"]
    ], ["표기", "모양", "메서드 예"]]
  ],
  n: [
    "실패하면 CX_UUID_ERROR가 나요.",
    "ABAP SQL에서는 [[UUID( ) (SQL)]]로 UUID를 만들 수 있어요.",
    "CL_DEMO_UUIDS 예제 클래스로 만들고 바꾸는 결과를 볼 수 있어요."
  ],
  chk: [
    "CREATE_UUID_C22, CREATE_UUID_C26, CREATE_UUID_C32 메서드 이름은 원문 설명(CREATE_...)으로 미루어 적었어요. IF_SYSTEM_UUID에서 확인해요."
  ]
},
"CALL (시스템 함수 호출, 내부용)": {
  lvl: "심화", pre: ["운영체제 명령 실행 (SXPG, SM69)"],
  g: [
    ["문법", [
      ["CALL cfunc", "cfunc는 함수 이름을 담은 flat 글자형 데이터예요. 함수는 sapactab.h에 있어야 하고, 고치거나 새로 만들려면 커널을 다시 컴파일·링크해야 해요.", ""],
      ["ID id1 FIELD f1 ...", "id에 형식 파라미터 이름, FIELD에 넘길 필드를 써요(참조 전달). 인터널 테이블은 FIELD tab[]로 넘겨요.", ""],
      ["시스템 필드", "CALL 자체는 시스템 필드를 바꾸지 않아요. sy-subrc 설정은 함수마다 달라요.", ""]
    ], ["모양", "뜻", ""]],
    ["실행 오류 (잡을 수 없음)", [
      ["CALL_C_FUNCTION_NO_AUTHORITY", "이 C 함수를 부를 권한이 없어요(위험한 함수는 자동 권한 검사, 함수 모듈 AUTHORITY_CHECK_C_FUNCTION으로 확인).", ""],
      ["CALL_C_FUNCTION_NOT_FOUND", "모르는 시스템 함수예요.", ""],
      ["CALL_SYSTEM_DISABLED", "시스템 함수 SYSTEM이 rdisp/call_system으로 꺼져 있어요.", ""]
    ], ["실행 오류", "원인", ""]]
  ],
  n: [
    "함수 이름이나 파라미터를 밖에서 받아 쓰면 심각한 보안 위험이에요.",
    "운영체제 명령은 [[운영체제 명령 실행 (SXPG, SM69)]]을 봐요."
  ],
  src: [
    "abendata_communication_internal.htm"
  ]
}
});
