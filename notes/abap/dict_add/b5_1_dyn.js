// ===== 원본 전체 묶음 5: 화면·리스트 (1) 일반 다이나프로 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["다이나프로 (Dynpro) 기본","abenabap_dynpros.htm","dyn",0,"다이나프로(Dynamic Program)는 ABAP 프로그램에 속한 화면이에요. 화면 레이아웃(화면 요소)과 흐름 로직(PBO, PAI)으로 이루어지고, 이름이 같은 전역 변수와 화면 필드 사이에서 값이 자동으로 오가요.","\" 흐름 로직 (Screen Painter의 Flow Logic 탭)\nPROCESS BEFORE OUTPUT.\n  MODULE status_0100.\nPROCESS AFTER INPUT.\n  MODULE user_command_0100.\n\n\" ABAP 프로그램\nCALL SCREEN 100.",""],
["화면 요소 (Screen Painter 레이아웃)","abenabap_dynpros_screen.htm","dyn",0,"Screen Painter의 Layout Editor로 화면에 놓는 요소들이에요. 텍스트 필드, 입출력 필드, 체크박스, 라디오 버튼, 푸시 버튼, 서브스크린 영역, 테이블 컨트롤, 탭스트립, 커스텀 컨트롤, 상태 아이콘, 그리고 보이지 않는 OK 필드가 있어요.","\" 상태 아이콘 채우기 (PBO)\nDATA status_icon TYPE icon_text.   \" 화면의 상태 필드와 같은 이름\n\nCALL FUNCTION 'ICON_CREATE'\n  EXPORTING name   = icon_green_light\n            text   = 'OK'\n            info   = 'Data saved'\n  IMPORTING result = status_icon.",""],
["다이나프로 필드와 데이터 전달","abenabap_dynpros_fields.htm","dyn",0,"화면 요소에 연결된 화면 쪽 변수(다이나프로 필드)와, 이름이 같은 ABAP 전역 변수 사이의 값 전달 규칙이에요. PBO가 끝나면 프로그램 → 화면, PAI 때는 화면 → 프로그램으로 옮겨요.","TABLES sflight.               \" DDIC 구조를 참조한 화면 필드는 TABLES가 필요해요\nDATA gv_carrid TYPE s_carr_id. \" 프로그램 필드를 가져온 화면 필드\n\nMODULE init_0100 OUTPUT.\n  gv_carrid = 'LH'.            \" PBO 끝에 화면 필드로 옮겨져요\nENDMODULE.",""],
["기능 코드와 OK_CODE (사용자 동작)","abenabap_dynpro_user_actions.htm","dyn",0,"버튼, 메뉴, 기능 키, 기능 코드가 붙은 체크박스·라디오 버튼·드롭다운을 누르면 PAI가 일어나고, 그 기능 코드가 sy-ucomm과 OK 필드에 들어가요. 화면마다 OK 필드에 이름을 붙이고 같은 이름의 변수로 받아요.","DATA ok_code TYPE sy-ucomm.\n\nMODULE user_command_0100 INPUT.\n  DATA(lv_code) = ok_code.\n  CLEAR ok_code.\n  CASE lv_code.\n    WHEN 'SAVE'.\n      \" 저장\n    WHEN 'BACK'.\n      LEAVE TO SCREEN 0.\n  ENDCASE.\nENDMODULE.",""],
["화면 순서 (다음 화면과 화면 흐름)","abenabap_dynpros_processing.htm","dyn",0,"화면은 PBO → 화면 표시 → 사용자 동작 → PAI 순서로 처리되고, PAI가 끝나면 '다음 화면'이 이어서 불려요. 다음 화면 번호가 0이면 화면 순서가 끝나고 부른 곳으로 돌아가요.","MODULE user_command_0100 INPUT.\n  CASE ok_code.\n    WHEN 'NEXT'.\n      SET SCREEN 200.     \" PAI가 끝나면 200번으로\n    WHEN 'BACK'.\n      LEAVE TO SCREEN 0.  \" 바로 끝내고 CALL SCREEN 다음으로\n  ENDCASE.\nENDMODULE.",""],
["dynpro: PROCESS (PBO, PAI, POH, POV)","dynpprocess.htm","dyn",0,"화면 흐름 로직의 이벤트 블록을 시작해요. 화면을 보내기 전(PBO), 사용자 동작 뒤(PAI), F1을 눌렀을 때(POH), F4를 눌렀을 때(POV) 네 가지예요.","PROCESS BEFORE OUTPUT.\n  MODULE status_0100.\n\nPROCESS AFTER INPUT.\n  MODULE exit_0100 AT EXIT-COMMAND.\n  MODULE user_command_0100.",""],
["dynpro: MODULE (흐름 로직에서 부르기)","dynpmodule.htm","dyn",0,"흐름 로직에서 ABAP 프로그램의 대화 모듈을 불러요. PAI에서는 AT EXIT-COMMAND, AT CURSOR-SELECTION, ON CHAIN-INPUT/CHAIN-REQUEST 같은 조건을 붙일 수 있어요.","PROCESS AFTER INPUT.\n  MODULE exit_0100 AT EXIT-COMMAND.   \" 기능 유형 E: 입력 검사 전에\n  MODULE pick_0100 AT CURSOR-SELECTION.\n  MODULE user_command_0100.",""],
["dynpro: FIELD","dynpfield.htm","dyn",0,"PAI에서 화면 필드 값이 ABAP 프로그램으로 넘어가는 시점을 정하고, 필드 조건에 따라 모듈을 부르거나(입력 검사), POH·POV에서 직접 만든 도움말 모듈을 불러요.","PROCESS AFTER INPUT.\n  FIELD gv_carrid MODULE check_carrid ON REQUEST.\n\nMODULE check_carrid INPUT.\n  SELECT SINGLE @abap_true FROM scarr\n    WHERE carrid = @gv_carrid INTO @DATA(lv_ok).\n  IF sy-subrc <> 0.\n    MESSAGE e001(zmsg) WITH gv_carrid.   \" 이 필드만 다시 입력 가능\n  ENDIF.\nENDMODULE.",""],
["dynpro: CHAIN ... ENDCHAIN","dynpchain.htm","dyn",0,"흐름 로직에서 여러 화면 필드를 묶어 한 번에 검사하는 처리 체인을 만들어요. 체인 안 모듈에서 오류 메시지를 내면 체인에 묶인 필드만 다시 입력할 수 있어요.","PROCESS AFTER INPUT.\n  CHAIN.\n    FIELD: gv_carrid, gv_connid.\n    MODULE check_connection ON CHAIN-REQUEST.\n  ENDCHAIN.",""],
["dynpro: LOOP WITH CONTROL","dynploop.htm","dyn",0,"흐름 로직에서 테이블 컨트롤의 보이는 줄마다 한 번씩 도는 반복이에요. PBO와 PAI 양쪽에 모두 써야 해요. AT itab을 붙이면 인터널 테이블 줄과 나란히 돌아요.","PROCESS BEFORE OUTPUT.\n  LOOP AT gt_flight INTO gs_flight WITH CONTROL tc_flight\n       CURSOR tc_flight-top_line.\n  ENDLOOP.\n\nPROCESS AFTER INPUT.\n  LOOP AT gt_flight.\n    MODULE modify_line.\n  ENDLOOP.",""],
["dynpro: CALL SUBSCREEN","dynpcall.htm","dyn",0,"흐름 로직에서 서브스크린 영역에 서브스크린 화면을 넣고(PBO), 그 화면의 PAI를 불러요(PAI). 탭스트립과 스플리터 컨트롤도 이 문장으로 내용을 넣어요.","PROCESS BEFORE OUTPUT.\n  CALL SUBSCREEN sub INCLUDING sy-repid gv_dynnr.\n\nPROCESS AFTER INPUT.\n  CALL SUBSCREEN sub.",""],
["테이블 컨트롤 (Table Control)","abendynp_table_controls.htm","dyn",0,"화면에서 표 모양 데이터를 보여 주고 고치는 화면 요소예요. 한 줄의 필드는 한 번만 정의하고 여러 줄로 반복해 보여 줘요. ABAP에서는 CONTROLS ... TYPE TABLEVIEW로 선언하고, 흐름 로직에서는 LOOP WITH CONTROL로 처리해요.","CONTROLS tc_flight TYPE TABLEVIEW USING SCREEN 100.\nDATA: gt_flight TYPE STANDARD TABLE OF sflight WITH EMPTY KEY,\n      gs_flight TYPE sflight.\n\nMODULE set_lines OUTPUT.\n  tc_flight-lines = lines( gt_flight ).   \" 세로 스크롤 범위\nENDMODULE.\n\nMODULE modify_line INPUT.\n  MODIFY gt_flight FROM gs_flight INDEX tc_flight-current_line.\nENDMODULE.",""],
["탭스트립 컨트롤 (Tabstrip)","abendynp_tabstrip.htm","dyn",0,"여러 탭 페이지를 가진 화면 요소예요. 탭 제목은 푸시 버튼과 같고, 각 탭 아래에는 서브스크린 영역이 있어요. SAP GUI에서 넘기는 방식과 ABAP 프로그램에서 넘기는 방식이 있어요.","CONTROLS ts_main TYPE TABSTRIP.\nDATA gv_dynnr TYPE sy-dynnr VALUE '0110'.\n\nMODULE user_command_0100 INPUT.\n  CASE ok_code.\n    WHEN 'TAB1'. gv_dynnr = '0110'. ts_main-activetab = 'TAB1'.\n    WHEN 'TAB2'. gv_dynnr = '0120'. ts_main-activetab = 'TAB2'.\n  ENDCASE.\nENDMODULE.",""],
["스플리터 컨트롤 (CL_DYNPRO_SPLITTER)","abendynp_splitter_control_spcl.htm","dyn",0,"화면 영역을 가로나 세로로 두 서브스크린 영역으로 나누는 화면 요소예요. 나누는 막대(sash) 위치는 CL_DYNPRO_SPLITTER 객체로 읽고 정해요.","DATA go_split TYPE REF TO cl_dynpro_splitter.\n\nMODULE init_split OUTPUT.\n  IF go_split IS INITIAL.\n    go_split = NEW #( name = 'SPLIT' ).\n  ENDIF.\n  go_split->set_sash( position = 30 ).   \" 30%\nENDMODULE.",""],
["커스텀 컨트롤과 Control Framework (CFW)","abendynpro_custom_controls.htm","dyn",0,"화면의 사각형 영역(커스텀 컨트롤)에 텍스트 편집기, 트리, ALV 그리드 같은 프런트엔드 컨트롤을 넣어요. 컨테이너 객체(CL_GUI_CUSTOM_CONTAINER 등)를 만들고 그 안에 컨트롤 객체를 만들어요.","DATA: go_cont TYPE REF TO cl_gui_custom_container,\n      go_edit TYPE REF TO cl_gui_textedit.\n\nMODULE init_controls OUTPUT.\n  IF go_cont IS INITIAL.\n    go_cont = NEW #( container_name = 'CC_EDIT' ).\n    go_edit = NEW #( parent = go_cont ).\n  ENDIF.\nENDMODULE.",""],
["컨텍스트 메뉴 (CL_CTMENU)","abendynpro_context_menus.htm","dyn",0,"화면에서 마우스 오른쪽 버튼(Shift+F10)으로 여는 메뉴예요. GUI 상태마다 기본 메뉴가 자동으로 생기고, 화면 요소에 컨텍스트 메뉴 ID를 주면 ABAP에서 CL_CTMENU 객체로 메뉴를 채울 수 있어요.","\" Screen Painter에서 필드 속성 Context Menu = CARR 로 주면\n\" ON_CTMENU_CARR 서브루틴이 불려요\nFORM on_ctmenu_carr USING io_menu TYPE REF TO cl_ctmenu.\n  io_menu->add_function( fcode = 'DETAIL' text = 'Show details' ).\n  io_menu->add_separator( ).\nENDFORM.",""],
["화면 입력 검사 (자동 검사, 모듈 검사)","abenabap_dynpros_checks.htm","dyn",0,"PAI에서 입력값을 검사하는 두 단계예요. 먼저 시스템이 필수 입력, 입력 형식, DDIC 검사(Check Table, 고정값)를 자동으로 하고, 그다음 FIELD·CHAIN과 묶인 대화 모듈에서 직접 검사해요.","PROCESS AFTER INPUT.\n  MODULE exit_0100 AT EXIT-COMMAND.   \" 자동 검사보다 먼저\n  FIELD gv_seats MODULE check_seats.  \" 한 필드 검사\n  CHAIN.\n    FIELD: gv_from, gv_to.\n    MODULE check_period.              \" 여러 필드 함께 검사\n  ENDCHAIN.",""],
["F1 필드 도움말·F4 입력 도움말 (화면)","abenabap_dynpros_help.htm","dyn",0,"화면 필드의 도움말이에요. F1은 Data Element 문서가, F4는 DDIC Search Help·Check Table·고정값이 자동으로 나와요. 모자라면 화면에 Search Help를 붙이거나 POH·POV에서 직접 만든 모듈을 불러요.","PROCESS ON VALUE-REQUEST.\n  FIELD gv_carrid MODULE f4_carrid.\n\nMODULE f4_carrid INPUT.\n  SELECT carrid, carrname FROM scarr INTO TABLE @DATA(lt_carr).\n  CALL FUNCTION 'F4IF_INT_TABLE_VALUE_REQUEST'\n    EXPORTING retfield    = 'CARRID'\n              dynpprog    = sy-repid\n              dynpnr      = sy-dynnr\n              dynprofield = 'GV_CARRID'\n              value_org   = 'S'\n    TABLES    value_tab   = lt_carr.\nENDMODULE.",""],
["드롭다운 리스트 박스 (VRM_SET_VALUES)","abenabap_dynpros_listbox.htm","dyn",0,"화면 입출력 필드를 정해진 목록에서만 고르는 드롭다운으로 만들어요. 목록에는 글자(80자까지)가 보이고, 고르면 그 줄의 키(40자까지)가 화면 필드에 들어가요.","DATA lt_values TYPE vrm_values.\n\nMODULE fill_list OUTPUT.\n  lt_values = VALUE #( ( key = 'LH' text = 'Lufthansa' )\n                       ( key = 'AA' text = 'American Airlines' ) ).\n  CALL FUNCTION 'VRM_SET_VALUES'\n    EXPORTING id     = 'GV_CARRID'\n              values = lt_values.\nENDMODULE.",""],
["화면 속성 동적 변경 (SCREEN 구조)","abenabap_dynpro_modify_screens_dyn.htm","dyn",0,"Screen Painter에서 정한 화면 요소 속성(입력 가능, 숨김, 필수 등)을 PBO에서 LOOP AT SCREEN과 MODIFY SCREEN으로 한 번의 화면 표시 동안 바꿔요. 속성은 DDIC 구조 SCREEN에 담겨요.","MODULE modify_0100 OUTPUT.\n  LOOP AT SCREEN INTO DATA(ls_screen).\n    IF ls_screen-group1 = 'EDT' AND gv_mode = 'DISPLAY'.\n      ls_screen-input = '0'.\n      MODIFY SCREEN FROM ls_screen.\n    ENDIF.\n  ENDLOOP.\nENDMODULE.",""]
);

Object.assign(DETAIL, {
"다이나프로 (Dynpro) 기본": {
  src: ["abenabap_screens.htm", "abenabap_dynpro_elements.htm", "abenabap_dynpro_attributes.htm", "abenabap_dynpros_gui.htm", "abenabap_dynpros_abap_statements.htm", "abenabap_dynpros_dynpro_statements.htm", "abenabap_dynpro_processing_screens.htm"],
  p: [
    "SAP GUI의 사용자 대화는 모두 클래식 다이나프로를 바탕으로 해요. 일반 다이나프로는 Screen Painter로 만들고, 셀렉션 스크린과 리스트는 ABAP 문장에서 자동으로 만들어지는 특별한 다이나프로예요. 다이나프로는 함수 그룹, 모듈 풀, 실행 프로그램에 들어갈 수 있어요.",
    "흐름 로직에는 데이터 선언이 없어요. PBO 블록에서 화면 준비용 대화 모듈을, PAI 블록에서 입력 처리용 대화 모듈을 [[dynpro: MODULE (흐름 로직에서 부르기)]]로 불러요. 대화 모듈 자체는 ABAP 프로그램 쪽 [[MODULE]] ... ENDMODULE로 정의해요.",
    "화면마다 GUI 상태(메뉴 바, 표준 툴바, 애플리케이션 툴바, 기능 키)와 GUI 제목이 붙어요. 둘 다 Menu Painter(SE41)로 만들고 [[SET PF-STATUS]], [[SET TITLEBAR]]로 정해요. 지금 GUI 상태 이름은 sy-pfkey에 있어요. 모달 대화 상자 창에는 애플리케이션 툴바만 있어요.",
    "화면은 트랜잭션 코드로 부르거나 [[CALL SCREEN]]으로 불러요. 이후 처리 순서는 [[화면 순서 (다음 화면과 화면 흐름)]]를 봐요."
  ],
  g: [
    ["중요한 화면 속성", [
      ["Program / Dynpro number", "화면이 속한 프로그램과 프로그램 안에서 유일한 4자리 번호예요.", "셀렉션 스크린과 같은 번호 공간을 써요(기본 셀렉션 스크린이 있으면 1000 금지). 리스트는 따로예요."],
      ["Dynpro type", "일반(창 전체), 모달 대화 상자(창 일부), 셀렉션 스크린(자동 생성), 서브스크린 중 하나예요.", ""],
      ["Next dynpro", "고정으로 정한 다음 화면 번호예요. 0이나 빈칸이면 이 화면이 마지막이에요.", "SET SCREEN으로 실행 중에 바꿔요."],
      ["Cursor position", "화면이 뜰 때 커서가 놓일 요소예요. 기본은 첫 입력 필드예요.", "SET CURSOR로 바꿔요."],
      ["Screen group", "4글자 그룹 ID로, 처리 중 sy-dyngr에 들어가요. 여러 화면을 한꺼번에 바꿀 때 써요.", ""],
      ["Hold data", "사용자가 System → User Profile → Hold Data로 입력값을 기본값으로 붙잡아 둘 수 있게 해요.", "SET HOLD DATA"]
    ], ["속성", "뜻", "참고"]],
    ["흐름 로직 문장", [
      ["PROCESS", "이벤트 블록(PBO, PAI, POH, POV)을 시작해요.", "PROCESS BEFORE OUTPUT."],
      ["MODULE", "대화 모듈을 불러요.", "MODULE status_0100."],
      ["FIELD", "데이터 전달 시점, 조건부 모듈 호출, 도움말 모듈을 정해요.", "FIELD gv_a MODULE chk_a."],
      ["CHAIN / ENDCHAIN", "필드 여러 개를 묶어 처리해요.", ""],
      ["LOOP WITH CONTROL / ENDLOOP", "테이블 컨트롤 줄마다 반복해요.", ""],
      ["CALL SUBSCREEN", "서브스크린을 넣어요.", ""]
    ]],
    ["화면용 ABAP 문장", [
      ["CALL SCREEN / SET SCREEN / LEAVE [TO] SCREEN", "화면 순서를 부르고, 다음 화면을 정하고, 화면을 떠나요.", ""],
      ["SET PF-STATUS / GET PF-STATUS / SET TITLEBAR", "GUI 상태와 제목을 정하거나 읽어요.", ""],
      ["LOOP AT SCREEN / MODIFY SCREEN", "화면 요소 속성을 바꿔요.", ""],
      ["SET CURSOR / GET CURSOR", "커서 위치를 정하거나 읽어요.", ""],
      ["CONTROLS / REFRESH CONTROL / EXIT FROM STEP-LOOP", "테이블 컨트롤·탭스트립을 다뤄요.", ""],
      ["SUPPRESS DIALOG / SET HOLD DATA", "화면 표시를 건너뛰거나 입력값 붙잡기를 켜고 꺼요.", ""]
    ]]
  ],
  n: [
    "SAP는 애플리케이션용 클래식 다이나프로를 옛 기술로 봐요. 새로 만드는 화면은 SAPUI5(Fiori)나 Web Dynpro를 써요. 그래도 기존 시스템과 교육에서는 여전히 많이 봐요.",
    "화면 표시 언어는 로그온 언어예요. SET LOCALE LANGUAGE로 바꾼 텍스트 환경 언어는 화면에 영향을 주지 않아요.",
    "화면 로직과 업무 로직은 나눠서 짜요. 대화 모듈은 짧게 두고 실제 처리는 클래스 메서드로 빼는 것이 좋아요."
  ]
},
"화면 요소 (Screen Painter 레이아웃)": {
  src: ["abendynpro_status_icons.htm"],
  g: [
    ["화면 요소", [
      ["텍스트 필드", "글자만 보여 줘요. 사용자도 프로그램도 바꿀 수 없어요.", ""],
      ["입출력 필드", "값을 보여 주거나 입력받아요. 화면 필드와 연결돼요.", ""],
      ["드롭다운 리스트 박스", "정해진 목록에서 하나를 골라요.", "드롭다운 리스트 박스 항목 참고"],
      ["체크박스", "선택하면 'X', 아니면 공백이에요. 기능 코드를 붙일 수 있어요.", "타입 c 길이 1"],
      ["라디오 버튼", "그룹 안에서 하나만 선택돼요. 기능 코드는 그룹 전체에 하나예요.", ""],
      ["푸시 버튼", "누르면 PAI가 일어나고 기능 코드(20자까지)가 넘어가요.", ""],
      ["그룹 상자 (Frame)", "요소들을 테두리로 묶어 보여 주기만 해요.", ""],
      ["서브스크린 영역", "다른 화면을 넣을 자리예요.", "CALL SUBSCREEN"],
      ["테이블 컨트롤 / 탭스트립 / 커스텀 컨트롤", "표, 탭 페이지, 프런트엔드 컨트롤을 넣는 자리예요.", ""],
      ["상태 아이콘", "프로그램 상태를 아이콘으로 보여 줘요. 그래픽 Screen Painter에서만 만들 수 있어요.", "ICON_CREATE"],
      ["OK 필드", "화면에 보이지 않는 20자 필드로, 기능 코드가 들어가요. 이름을 붙여야 쓸 수 있어요.", "ok_code"]
    ], ["요소", "하는 일", "참고"]],
    ["상태 아이콘 만들기", [
      ["화면 필드 (상태 필드)", "Screen Painter에서 이름을 주고 만들어요. 보이는 길이가 아이콘 자리 크기, 실제 길이(defLg)는 아이콘 코드+글자+툴팁이 들어갈 만큼이어야 해요.", ""],
      ["ABAP 필드", "같은 이름으로 DDIC 타입 ICON_TEXT(또는 ICONS-TEXT)로 선언해요.", "DATA status_icon TYPE icon_text."],
      ["ICON_CREATE", "NAME(아이콘 이름), TEXT(뒤에 붙일 글자), INFO(툴팁), ADD_STDINF(툴팁 켜기)를 받아 RESULT로 돌려줘요. PBO에서 불러요.", ""]
    ]]
  ],
  n: [
    "요소 속성은 Screen Painter에서 정하고, 일부는 실행 중에 [[화면 속성 동적 변경 (SCREEN 구조)]]으로 바꿀 수 있어요.",
    "푸시 버튼 글자를 실행 중에 바꾸려면 버튼에 출력 필드 속성을 켜고, 버튼과 같은 이름의 ABAP 변수에 글자를 넣어요. 아이콘 코드(@0W@ 같은 값, include ICON)를 글자에 넣으면 아이콘도 보여요."
  ]
},
"다이나프로 필드와 데이터 전달": {
  p: [
    "다이나프로 필드는 Layout Editor에서 화면 요소를 정의할 때 생겨요. 타입과 길이는 요소 속성(defLg, Format)으로 정해지고, DDIC 내장 타입(CLNT, FLTP 제외)이나 ABAP 프로그램의 전역 필드를 참조해요. 프로그램이나 DDIC에서 필드를 가져오면 이름·타입·길이가 자동으로 맞춰져요. 열거형 타입은 쓸 수 없어요.",
    "PBO: 모든 PBO 모듈이 끝난 뒤, 화면을 보내기 직전에 전역 변수 값이 같은 이름의 화면 필드로 옮겨져요. 테이블 컨트롤(스텝 루프) 필드는 흐름 로직 LOOP의 한 바퀴가 끝날 때마다 옮겨져요.",
    "PAI: 자동 입력 검사 뒤, 첫 PAI 모듈 전에 FIELD 문장에 나오지 않은 화면 필드가 모두 옮겨져요. 테이블 컨트롤 필드는 LOOP 각 바퀴의 처음에, FIELD에 나온 필드는 그 FIELD 문장이 실행될 때 옮겨져요. 자세한 규칙은 [[dynpro: FIELD]]를 봐요.",
    "화면도 프로그램의 시스템 필드를 알지만, 흐름 로직에서는 syst-이름 모양으로만 써요."
  ],
  g: [
    ["화면 필드를 만들 때", [
      ["프로그램 필드에서 가져오기", "한 프로그램에서만 쓰는 필드예요. ABAP에서 먼저 선언하고 활성화한 뒤 Screen Painter로 가져와요.", "DATA gv_carrid TYPE s_carr_id."],
      ["DDIC에서 가져오기", "필드 이름표, F1, F4를 DDIC에서 받아요. ABAP 쪽에는 TABLES로 같은 이름의 인터페이스 작업 영역을 선언해야 값이 오가요.", "TABLES zsflight_scr."],
      ["체크박스·라디오 버튼", "ABAP 필드는 타입 c 길이 1이어야 해요.", ""]
    ], ["방법", "설명", "예"]],
    ["입력 칸의 특수 글자 (템플릿)", [
      ["맨 앞의 !", "전달 전에 칸의 글자를 모두 지워요.", ""],
      ["맨 앞의 =", "Search Help 검색을 시작해요.", ""],
      ["공백과 _만 있는 칸", "_를 공백으로 옮겨요.", ""],
      ["Without Template 속성", "특수 글자 처리를 꺼요. 셀렉션 스크린에서는 끌 수 없어요.", ""]
    ], ["입력", "결과", "참고"]],
    ["string 필드와 길이", [
      ["string → 화면", "화면 필드 길이(defLg, 최대 132)를 넘는 글자는 잘려요.", ""],
      ["화면 → string", "글자형 화면 필드의 뒤 공백은 무시돼요.", ""],
      ["초기값 표시", "STRING, SSTRING 외의 빈 필드는 공백으로 보이고, 내부에는 타입별 초기값이 있어요.", "숫자 0은 빈 칸이 아니에요."]
    ], ["경우", "규칙", "참고"]]
  ],
  n: [
    "DDIC 구조를 참조한 화면 필드인데 ABAP에 TABLES 선언이 없으면 값이 전혀 오가지 않아요. TYPES나 DATA ... TYPE으로 같은 모양을 선언해도 안 돼요.",
    "글자형 DDIC 타입 화면 필드는 기본으로 소문자가 대문자로 바뀌어요. Screen Painter나 Domain의 소문자 속성으로 바꿀 수 있어요.",
    "DDIC 숫자 타입 필드에서 음수를 보이려면 Domain에 부호(sign) 속성이 있어야 해요. 없는데 ABAP 값이 음수면 잡을 수 없는 예외가 나요.",
    "화면 필드는 SPA/GPA(사용자 메모리) 파라미터와 연결할 수 있어요. 직접 화면 필드에 값을 써 넣을 때는 DYNP_UPDATE_FIELDS 같은 함수 모듈을 써요."
  ]
},
"기능 코드와 OK_CODE (사용자 동작)": {
  p: [
    "입력 칸을 채우는 것만으로는 PAI가 일어나지 않아요. PAI는 기능 코드와 연결된 동작에서 일어나요: 화면의 푸시 버튼, 기능 코드가 붙은 체크박스·라디오 버튼, 메뉴·툴바·기능 키, 드롭다운에서 값 고르기. Resizing 속성이 켜진 테이블 컨트롤·서브스크린·커스텀 컨트롤이 있는 화면은 창 크기를 바꿔도 PAI가 일어나요.",
    "기능 코드(20자까지)가 비어 있지 않으면 PAI마다 sy-ucomm과 OK 필드에 들어가요. 빈 기능 코드는 어디에도 들어가지 않아요. OK 필드는 PBO 때 같은 이름 ABAP 변수의 값으로 채워지므로, PAI에서 값을 읽은 뒤 CLEAR해 두는 것이 관례예요.",
    "GUI 상태 종류는 대화 상태(Dialog status), 대화 상자(Dialog box), 컨텍스트 메뉴 세 가지예요. 메뉴·툴바·기능 키의 기능 코드는 Menu Painter에서, 화면 버튼의 기능 코드는 Screen Painter의 요소 속성에서 정해요."
  ],
  g: [
    ["PAI를 일으키는 요소", [
      ["푸시 버튼", "항상 PAI를 일으켜요. 기능 코드가 비어 있어도요.", ""],
      ["체크박스 + 기능 코드", "값을 바꾸고 PAI를 일으켜요. 체크박스마다 다른 코드를 줄 수 있어요.", ""],
      ["라디오 버튼 + 기능 코드", "그룹 전체가 같은 기능 코드를 가져요.", ""],
      ["드롭다운 + 기능 코드", "값을 고르면 바로 PAI가 일어나요.", ""],
      ["GUI 상태의 메뉴·툴바·기능 키", "Menu Painter에서 정한 기능 코드가 넘어가요.", "SET PF-STATUS"],
      ["명령 필드", "표준 툴바 명령 칸에 입력한 값도 OK 필드에 들어가요.", ""]
    ], ["요소", "동작", "참고"]],
    ["기능 유형 (Function type)", [
      ["(빈칸) 일반", "자동 입력 검사 뒤 PAI 모듈이 차례로 실행돼요.", ""],
      ["E (Exit command)", "자동 입력 검사를 건너뛰고 MODULE ... AT EXIT-COMMAND를 먼저 불러요. 보통 뒤로·종료·취소에 줘요.", ""],
      ["P", "탭스트립 탭 제목에서 SAP GUI 안에서만 넘기고 PAI를 일으키지 않아요.", ""],
      ["S + 코드 CS", "MODULE ... AT CURSOR-SELECTION 조건에 쓰여요(보통 F2·더블클릭).", ""]
    ], ["유형", "효과", "참고"]]
  ],
  n: [
    "OK 필드는 Screen Painter의 요소 목록에서 이름을 붙여야 쓸 수 있어요. 이름이 없으면 PAI는 일어나지만 기능 코드를 받을 화면 필드가 없어요.",
    "라디오 버튼 그룹에서 'X'인 필드가 둘 이상이면 프로그램이 끝나요(런타임 오류).",
    "화면 버튼의 기능 코드는 Menu Painter에서 일관성 검사가 안 돼요. GUI 상태의 다른 기능과 우연히 겹치지 않게 이름을 지어요.",
    "sy-ucomm보다 OK 필드를 기준으로 판단하는 편이 안전해요. 대화 상자, 메시지 처리 등에서 sy-ucomm이 바뀔 수 있어요."
  ]
},
"화면 순서 (다음 화면과 화면 흐름)": {
  order: "CALL SCREEN(또는 트랜잭션) → PBO → 화면 표시 → 사용자 동작 → PAI → 다음 화면의 PBO … → 다음 화면 0 → 부른 곳으로",
  p: [
    "PAI 처리와 다음 화면의 PBO 처리가 합쳐져 하나의 대화 단계(dialog step)가 돼요. 그동안 지금 화면은 보이지만 입력할 수 없어요.",
    "화면마다 항상 '다음 화면'이 있어요. 처음에는 Screen Painter의 Next dynpro 속성 값이고, [[SET SCREEN]]이나 [[LEAVE SCREEN]](LEAVE TO SCREEN)으로 그 실행 동안만 바꿀 수 있어요. 고정 속성 값은 바뀌지 않아요. 기본값은 화면 자기 번호라서, 바꾸지 않으면 같은 화면이 계속 다시 떠요.",
    "다음 화면 번호가 0이면 화면 순서가 끝나요. 그래서 0번 화면은 만들 수 없어요. 트랜잭션으로 시작한 순서면 프로그램이 끝나고, [[CALL SCREEN]]으로 시작했으면 CALL SCREEN 다음 문장부터 계속해요.",
    "CALL SCREEN은 지금 화면 순서 위에 새 순서를 쌓아요(스택). 트랜잭션으로 시작한 순서 위에 50개까지 쌓을 수 있지만, 도움말·오류 대화 상자도 내부적으로 화면 순서를 쓰니 40개를 넘기지 않아요. 지금 화면 번호는 sy-dynnr에 있어요."
  ],
  g: [
    ["화면 순서 다루기", [
      ["SET SCREEN n.", "다음 화면만 바꿔요. 지금 처리는 계속해요.", "SET SCREEN 200."],
      ["LEAVE SCREEN.", "지금 화면을 바로 끝내고 다음 화면으로 가요.", ""],
      ["LEAVE TO SCREEN n.", "SET SCREEN n + LEAVE SCREEN이에요.", "LEAVE TO SCREEN 0."],
      ["CALL SCREEN n [STARTING AT ... ENDING AT ...].", "새 화면 순서를 끼워 넣어요. STARTING AT이면 모달 대화 상자예요.", ""],
      ["SUPPRESS DIALOG.", "PBO에서 쓰면 화면을 보이지 않고 PBO·PAI만 처리해요.", "화면 순서 안에서 리스트를 띄울 때"]
    ]],
    ["실행 프로그램과 대화 프로그램", [
      ["실행 프로그램 (REPORT)", "화면 순서가 이벤트(셀렉션 스크린 → 리스트)로 정해져 있어요.", "그 안에서 CALL SCREEN으로 자유 순서를 끼울 수 있어요."],
      ["대화 프로그램 (모듈 풀)", "트랜잭션 코드로 시작하고, 화면 순서를 마음대로 짜요.", ""]
    ], ["종류", "화면 순서", "참고"]]
  ],
  n: [
    "모달 대화 상자로 부를 화면은 화면 속성에서 유형을 Modal dialog box로 정해야 버튼 배치가 맞아요.",
    "PBO에서 [[SET PF-STATUS]]를 하지 않으면 빈 상태가 떠서 뒤로가기도 안 돼요. 화면마다 PBO에서 상태와 제목을 정해요."
  ]
},
"dynpro: PROCESS (PBO, PAI, POH, POV)": {
  lvl: "기본", pre: [],
  g: [
    ["이벤트 블록", [
      ["PROCESS BEFORE OUTPUT.", "PBO: 화면을 SAP GUI로 보내기 전이에요. 블록이 끝나면 전역 변수 → 화면 필드 전달 뒤 화면이 떠요.", "꼭 하나 있어야 해요."],
      ["PROCESS AFTER INPUT.", "PAI: 기능 코드가 있는 사용자 동작 뒤예요. 자동 입력 검사가 먼저 돌고, 블록 중에 화면 필드 → 전역 변수로 값이 옮겨져요.", ""]
    ], ["모양", "언제", "참고"]],
    ["순서 규칙", [
      ["PBO 위치", "PBO는 PAI보다 뒤에 올 수 없어요.", ""],
      ["POH·POV 위치", "PAI가 먼저 나와 있어야 써요.", ""],
      ["다른 블록", "PROCESS로 시작하는 네 블록 말고는 흐름 로직에 쓸 수 없어요.", ""]
    ], ["규칙", "내용", "참고"]],
    ["심화", [
      ["PROCESS ON HELP-REQUEST.", "POH: F1을 눌렀을 때예요. 커서가 놓인 필드의 FIELD ... MODULE(또는 WITH)이 실행돼요.", ""],
      ["PROCESS ON VALUE-REQUEST.", "POV: F4를 눌렀을 때예요. FIELD ... MODULE로 직접 만든 입력 도움말을 불러요.", "FIELD gv_carrid MODULE f4_carrid."]
    ], ["모양", "언제", "참고"]]
  ],
  n: [
    "POH·POV에서는 화면 필드 값이 모듈로 자동 전달되지 않아요. 필요하면 DYNP_VALUES_READ로 읽어요. 처리가 끝나면 PBO 없이 지금 화면으로 돌아가요.",
    "POH·POV 블록을 쓰면 시스템·DDIC의 F1·F4가 가려져요. 기본 도움말이 모자랄 때만 써요."
  ],
  chk: [
    "POH·POV 처리가 끝난 뒤 PBO 없이 지금 화면으로 돌아간다는 설명은 시스템에서 확인해요."
  ]
},
"dynpro: MODULE (흐름 로직에서 부르기)": {
  src: ["abenabap_dynpro_call_dialog_mod.htm"],
  p: [
    "PBO에서는 OUTPUT으로 정의한 모듈을, PAI·POH·POV에서는 INPUT(또는 아무것도 안 붙인) 모듈을 불러요. 같은 이름으로 OUTPUT과 INPUT 모듈을 둘 다 만들 수는 있지만 권하지 않아요. 부를 모듈이 없으면 잡을 수 없는 예외가 나요.",
    "MODULE은 PBO·PAI에서만 단독 문장으로 쓰고, POH·POV에서는 [[dynpro: FIELD]]의 추가 옵션으로만 써요.",
    "한 모듈을 여러 화면에서 불러 공통 처리를 한 번만 짤 수 있어요. 화면마다 다르게 하려면 모듈 안에서 sy-dynnr을 봐요."
  ],
  g: [
    ["추가 옵션 (PAI)", [
      ["AT EXIT-COMMAND", "기능 유형 E인 기능이나 명령 필드에 E로 시작하는 입력을 했을 때만, 자동 입력 검사 전에 위치와 상관없이 불러요. OK 필드만 전달돼요. 여러 개면 첫 번째만 실행돼요.", "MODULE exit_0100 AT EXIT-COMMAND."],
      ["AT CURSOR-SELECTION", "기능 코드 CS(유형 S)이고 커서가 입출력 필드 위에 있을 때만 불러요. 이때 sy-ucomm과 OK 필드는 이전 값 그대로예요.", "F2(더블클릭)에 CS를 줘요."],
      ["ON CHAIN-INPUT", "CHAIN 안에서 지금까지 FIELD로 나온 필드 중 하나라도 비어 있지 않으면 불러요.", ""],
      ["ON CHAIN-REQUEST", "CHAIN 안에서 지금까지 FIELD로 나온 필드 중 하나라도 PBO 뒤 바뀌었으면 불러요.", ""],
      ["SWITCH switch", "Switch Framework의 스위치가 ON일 때만 불러요. 스위치가 없으면 부르지 않아요.", "FIELD와 함께는 못 써요."]
    ]]
  ],
  n: [
    "AT EXIT-COMMAND 모듈에서 화면 처리를 끝내지 않으면(LEAVE TO SCREEN 0 등) 그 뒤에 보통 PAI 처리(자동 검사 포함)가 그대로 이어져요.",
    "AT EXIT-COMMAND는 서브스크린 흐름 로직에서는 쓸 수 없어요. 유형 E 기능은 메인 화면에서만 처리해요.",
    "흐름 로직의 MODULE(호출)과 ABAP 프로그램의 [[MODULE]] ... ENDMODULE(정의)은 이름만 같은 다른 문장이에요."
  ]
},
"dynpro: FIELD": {
  src: ["abendynp_field_data_transport.htm", "dynpfield_module.htm", "abendynp_field_messages.htm", "abendynp_field_help.htm"],
  p: [
    "기본으로 PAI가 시작될 때 모든 화면 필드가 ABAP 프로그램으로 옮겨져요. FIELD를 쓰면 그 필드는 해당 FIELD 문장이 실행될 때 옮겨져요. 한 필드가 FIELD 여러 개에 나오면 첫 FIELD에서 옮겨져요. PBO 블록의 FIELD는 무시돼요.",
    "FIELD 다음에 MODULE을 붙이면 그 필드를 검사하는 모듈이 돼요. 모듈에서 경고(W)나 오류(E) 메시지를 내면 PBO 없이 화면이 다시 뜨고 그 필드만 입력할 수 있어요. 사용자가 고치면 그 필드가 처음 나온 FIELD(또는 CHAIN)부터 다시 처리하고, 그 앞 문장은 다시 실행하지 않아요.",
    "POH·POV에서는 FIELD ... MODULE로 직접 만든 F1·F4 모듈을, POH에서는 FIELD ... WITH hlp로 Data Element 보충 문서를 보여 줘요. 이때는 값이 자동 전달되지 않아요."
  ],
  g: [
    ["조건 (FIELD f MODULE mod ...)", [
      ["(조건 없음)", "FIELD의 데이터 전달 바로 뒤에 불러요.", "FIELD gv_a MODULE chk_a."],
      ["ON INPUT", "입력 가능한 필드가 비어 있지 않을 때만 불러요. 숫자 0, 시각 000000은 빈 값이 아니에요.", ""],
      ["ON REQUEST", "PBO 뒤에 값이 입력(바뀜)되었을 때만 불러요. 같은 값을 다시 입력해도, Hold Data·사용자 메모리·CALL TRANSACTION USING으로 들어온 값도 해당돼요.", "FIELD gv_a MODULE chk_a ON REQUEST."],
      ["ON *-INPUT", "*-Input 속성이 있는 칸에 맨 앞 *를 입력했을 때 불러요. 값은 *를 뺀 채 넘어가요.", ""],
      ["ON CHAIN-INPUT / ON CHAIN-REQUEST", "CHAIN 안에서 단독 MODULE과 같은 뜻이에요.", ""],
      ["AT CURSOR-SELECTION", "단독 MODULE과 같은 뜻이에요.", ""]
    ], ["조건", "언제 불리나요?", "예"]],
    ["전달 예외", [
      ["OK 필드", "FIELD에 써도 무시하고 항상 PAI 시작 때 옮겨져요.", ""],
      ["PBO에 비어 있고 사용자가 안 바꾼 필드", "FIELD가 옮기지 않아요. FIELD 전에 모듈에서 채운 값은 초기값으로 덮이지 않아요.", "테이블 컨트롤은 줄 단위로 같아요."],
      ["DDIC 구조 참조 필드", "TABLES 선언이 없으면 FIELD가 있어도 없어도 옮겨지지 않아요.", ""]
    ], ["대상", "규칙", "참고"]],
    ["도움말 (POH, POV)", [
      ["FIELD f MODULE mod.", "F1·F4를 누르면 mod를 불러요. 뒤에 AT·ON 조건은 못 붙여요.", "값 전달은 DYNP_VALUES_READ / DYNP_VALUES_UPDATE로 직접 해요."],
      ["FIELD f [MODULE mod] WITH hlp.", "POH에서 hlp(숫자 전역 변수) 번호의 보충 문서를 보여 줘요. mod로 hlp를 채울 수 있어요.", "hlp 이름이 DDIC Data Element 이름과 같으면 실행 중 종료돼요."]
    ], ["모양", "하는 일", "참고"]]
  ],
  n: [
    "PAI 모듈에서 FIELD로 아직 옮겨지지 않은 필드를 쓰면, 이전 대화 단계 끝의 값이 들어 있어요. 필드를 쓰기 전에 FIELD가 먼저 실행되게 순서를 잡아요.",
    "FIELD ... MODULE은 SCREEN-ACTIVE가 0인(숨긴) 필드라도 항상 실행돼요. 숨긴 필드에서 모듈을 막으려면 FIELD와 MODULE을 따로 써요.",
    "어떤 FIELD·CHAIN과도 묶이지 않은 모듈에서 오류 메시지를 내면 입력 가능한 필드가 하나도 없는 화면이 돼요. 이때 빠져나가려면 AT EXIT-COMMAND 모듈 같은 길이 꼭 있어야 해요.",
    "FIELD에는 옛 값 검사용 추가 옵션 VALUES와 SELECT도 있어요. 쓰지 말고 DDIC 검사나 모듈 검사를 써요."
  ]
},
"dynpro: CHAIN ... ENDCHAIN": {
  src: ["dynpendchain.htm"],
  g: [
    ["처리 체인", [
      ["CHAIN. ... ENDCHAIN.", "사이에 FIELD와 MODULE을 써서 필드 묶음을 만들어요. 체인은 겹칠 수 없어요. PBO에서는 무시돼요.", ""],
      ["MODULE ... ON CHAIN-INPUT", "묶인 필드 중 하나라도 비어 있지 않으면 불러요.", ""],
      ["MODULE ... ON CHAIN-REQUEST", "묶인 필드 중 하나라도 바뀌었으면 불러요.", ""],
      ["체인 안 오류 메시지", "체인에 FIELD로 묶인 입력 필드가 모두 입력 가능해져요. 사용자가 고치면 바뀐 필드가 처음 나온 FIELD 또는 CHAIN부터, 안 고치면 CHAIN부터 다시 처리해요.", ""]
    ]]
  ],
  n: [
    "체인 안에서는 MODULE 뒤에 오는 FIELD의 필드까지 모두 입력 가능해져요. 날짜 시작·끝처럼 함께 고쳐야 하는 필드를 묶을 때 써요.",
    "체인 안에서 고친 필드 값은 PBO 없이 화면으로 다시 옮겨져서 메시지와 함께 보여요."
  ]
},
"dynpro: LOOP WITH CONTROL": {
  src: ["dynpendloop.htm"],
  p: [
    "화면에 테이블 컨트롤이 있으면 컨트롤마다 PBO와 PAI 양쪽에 LOOP ... WITH CONTROL을 하나씩 써야 해요. LOOP 안에는 FIELD, MODULE, CHAIN, ENDCHAIN만 쓸 수 있고 LOOP는 겹칠 수 없어요. 컨트롤이 없으면 LOOP는 무시돼요.",
    "AT itab 없이 쓰면 바퀴마다 지금 줄의 화면 필드와 같은 이름의 ABAP 변수 사이에서 값이 옮겨져요(PBO는 바퀴 끝, PAI는 바퀴 처음). 모듈에서 인터널 테이블을 직접 읽고 써요."
  ],
  g: [
    ["모양", [
      ["LOOP WITH CONTROL tc.", "테이블 컨트롤 tc의 보이는 줄마다 한 번 돌아요.", ""],
      ["LOOP AT itab [INTO wa] [CURSOR top] [FROM n1] [TO n2] WITH CONTROL tc.", "PBO에서 인덱스 테이블 itab의 줄을 차례로 wa에 넣고 화면 줄로 보내요. INTO, CURSOR, FROM, TO는 PBO에서만 써요.", ""],
      ["LOOP AT itab. (PAI)", "PAI에서는 컨트롤과 연결만 해요. wa(또는 헤더 줄)만 채워지고 itab은 자동으로 바뀌지 않아요.", "모듈에서 MODIFY itab FROM wa INDEX tc-current_line."]
    ], ["모양", "하는 일", "참고"]],
    ["시스템 필드", [
      ["sy-stepl", "지금 처리 중인 컨트롤 줄 번호예요(보이는 첫 줄이 1).", ""],
      ["sy-loopc", "화면에 보이는 컨트롤 줄 수예요.", ""],
      ["tc-current_line", "지금 줄에 해당하는 itab 줄 번호예요. FROM이 없으면 sy-stepl + top_line - 1이에요.", ""]
    ], ["필드", "뜻", "참고"]]
  ],
  n: [
    "INTO 없이 LOOP AT itab을 쓰면 헤더 줄 있는 테이블이 필요해요. 헤더 줄은 옛 문법이니 INTO wa를 써요. wa는 전역 변수여야 해요.",
    "WITH CONTROL 없는 LOOP는 독립 스텝 루프용 옛 문법이에요. LOOP 처리를 중간에 끝내려면 ABAP 쪽에서 [[EXIT FROM STEP-LOOP]]를 써요."
  ]
},
"dynpro: CALL SUBSCREEN": {
  src: ["abendynp_subscreen.htm"],
  p: [
    "서브스크린은 화면 안에 다른 화면을 실행 중에 끼워 넣는 기법이에요. ABAP의 include와 비슷해요. 화면 exit(Enhancement), 탭스트립, 스플리터도 이 기법을 써요.",
    "준비: ① 메인 화면에 이름 있는 서브스크린 영역을 만들고(겹치기 금지) ② 화면 유형이 Subscreen인 화면을 만들고(다음 화면은 자기 번호) ③ 흐름 로직에서 CALL SUBSCREEN으로 넣어요. 셀렉션 스크린도 서브스크린으로 정의할 수 있어요."
  ],
  g: [
    ["모양", [
      ["CALL SUBSCREEN area INCLUDING prog dynnr. (PBO)", "프로그램 prog의 서브스크린 dynnr을 영역 area에 넣고 그 PBO를 실행해요. area는 직접, prog·dynnr은 변수나 글자 리터럴로 줘요(dynnr은 n 길이 4).", "CALL SUBSCREEN sub INCLUDING sy-repid gv_dynnr."],
      ["CALL SUBSCREEN area. (PAI)", "PBO에서 넣은 서브스크린의 PAI를 실행해요.", ""]
    ], ["모양", "하는 일", "예"]],
    ["서브스크린 화면의 제한", [
      ["OK 필드", "자기 OK 필드가 없어요. 기능 코드는 메인 화면의 OK 필드로 가요.", "기능 코드 이름을 유일하게 지어요."],
      ["금지 문장", "SET TITLEBAR, SET PF-STATUS, SET SCREEN, LEAVE [TO] SCREEN을 쓰면 런타임 오류예요.", ""],
      ["AT EXIT-COMMAND", "서브스크린 흐름 로직에서는 못 써요.", ""],
      ["필드 이름", "같은 프로그램 안 서브스크린끼리, 메인 화면과도 이름이 겹치지 않게 해요.", ""],
      ["크기", "영역보다 크면 왼쪽 위만 보여요.", ""]
    ], ["대상", "규칙", "참고"]]
  ],
  n: [
    "LOOP ... ENDLOOP, CHAIN ... ENDCHAIN 안에서는 CALL SUBSCREEN을 쓸 수 없어요. PBO에서 서브스크린을 넣지 않으면 영역이 비어 있어요. 서브스크린을 찾을 수 없으면 잡을 수 없는 예외가 나요.",
    "다른 프로그램의 서브스크린이면 그 프로그램이 내부 세션에 올라오고 LOAD-OF-PROGRAM이 실행돼요. 서브스크린은 자기 프로그램의 대화 모듈과 전역 변수를 써요. 처리 중 sy-dynnr은 서브스크린 번호예요.",
    "재사용할 서브스크린은 함수 그룹에 넣고, 값을 주고받는 함수 모듈을 같이 만드는 것이 좋아요.",
    "옛 형태 CALL CUSTOMER SUBSCREEN도 있어요."
  ]
},
"테이블 컨트롤 (Table Control)": {
  src: ["abapcontrols_tableview.htm"],
  p: [
    "한 줄에 화면 요소를 255개까지 넣을 수 있어요. 열 머리글, 줄·열 선택, 가로·세로 스크롤, 고정 열(lead columns), 사용자 설정 저장 기능이 있어요. 세로 스크롤, 설정 저장, 크기 바꾸기는 PAI를 일으켜요.",
    "[[CONTROLS]] tc TYPE TABLEVIEW USING SCREEN n은 컨트롤 이름과 같은 이름의 깊은 구조체(타입 CXTAB_CONTROL)를 만들어요. 처음 화면을 부를 때 일부 성분의 시작값을 화면 n의 컨트롤 정의에서 가져와요. current_line 말고는 모두 프로그램에서 바꿀 수 있어요. 처음 상태로 되돌리려면 [[REFRESH CONTROL]]을 써요."
  ],
  g: [
    ["CXTAB_CONTROL 성분", [
      ["fixed_cols", "고정(lead) 열 수예요.", ""],
      ["lines", "세로 스크롤 범위(전체 줄 수)예요. AT itab 없이 돌면 0에서 시작하니 직접 넣어야 스크롤돼요.", "tc-lines = lines( gt_flight )."],
      ["top_line", "다음 PBO에서 맨 위에 보일 줄이에요. PAI 때 스크롤 위치로 정해져요.", ""],
      ["current_line", "흐름 로직 LOOP 안에서 지금 줄이에요. 읽기만 해요.", ""],
      ["left_col", "고정 열 뒤에 처음 보일 가로 스크롤 열 번호예요.", ""],
      ["line_sel_mode / col_sel_mode", "줄·열 선택 모드예요. 0 없음, 1 하나, 2 여러 개.", ""],
      ["line_selector", "선택 열이 있는지('X'/공백)예요.", ""],
      ["h_grid / v_grid", "가로·세로 구분선이 있는지예요.", ""],
      ["invisible", "컨트롤 전체를 숨길지예요.", ""],
      ["cols", "열마다 속성을 담은 인터널 테이블(CXTAB_COLUMN)이에요.", ""]
    ], ["성분", "뜻", "예"]],
    ["CXTAB_COLUMN 성분 (cols의 줄)", [
      ["screen", "그 열 화면 요소의 속성(SCREEN 구조)이에요. 직접 넣거나 MODIFY SCREEN으로 바꾸고, MODIFY SCREEN이 우선해요.", ""],
      ["index", "컨트롤 안에서 열의 지금 위치예요.", ""],
      ["selected", "열이 선택됐는지예요.", ""],
      ["vislength", "열의 보이는 폭이에요.", ""],
      ["invisible", "열을 숨길지예요.", ""]
    ], ["성분", "뜻", "참고"]],
    ["Screen Painter 속성", [
      ["Title / Column Headers", "첫 줄을 제목 줄로, 둘째 줄을 열 머리글로 쓸 수 있어요. 머리글은 열 선택 버튼도 돼요.", ""],
      ["Configure", "사용자가 지금 설정을 저장하면 다음부터 그 설정으로 보여요.", ""],
      ["Separators", "줄·열 구분선을 보여 줘요.", ""],
      ["Row / Column Selection", "줄·열을 몇 개 고를 수 있게 할지 정해요.", ""],
      ["Marking column (w/SelColumn)", "버튼 모양의 선택 열이에요. 체크하면 연결된 필드가 'X'가 돼요.", ""],
      ["Resizing", "창 크기에 맞춰 늘어나게 해요(최소 크기 지정 가능).", ""]
    ], ["속성", "뜻", "참고"]]
  ],
  n: [
    "테이블 컨트롤은 스텝 루프를 감싼 것이에요. 독립 스텝 루프는 옛 기술이에요.",
    "LOOP AT itab을 쓰더라도 lines 값은 PBO 전에 직접 itab 줄 수로 넣어 두는 것이 안전해요. 첫 처리 때 자동으로 맞춰진다는 보장이 없어요.",
    "새 개발에서 표를 보여 줄 때는 ALV Grid(CL_GUI_ALV_GRID, CL_SALV_TABLE)를 더 많이 써요."
  ],
  chk: ["CXTAB_COLUMN의 selected, vislength, invisible 성분 이름은 원문 표의 뒷부분을 줄여 읽었어요. 서버에서 타입 CXTAB_COLUMN을 확인해요."]
},
"탭스트립 컨트롤 (Tabstrip)": {
  src: ["abapcontrols_tabstrip.htm"],
  p: [
    "탭 제목은 기술적으로 푸시 버튼과 같아서 이름, 글자, 기능 코드가 있고 아이콘이나 동적 글자도 쓸 수 있어요. 탭 영역을 처음 만들면 탭 제목이 두 개 있고, 같은 줄에 버튼을 더 만들면 탭이 늘어요.",
    "[[CONTROLS]] ts TYPE TABSTRIP은 타입 CXTAB_TABSTRIP 구조체를 만드는데, 프로그램에서는 activetab 성분만 써요. PBO에서 activetab에 탭 제목의 기능 코드를 넣으면 그 탭이 열리고(기본은 첫 탭), PAI에서는 지금 열린 탭의 기능 코드가 들어 있어요."
  ],
  g: [
    ["넘기는 두 방법", [
      ["SAP GUI에서 넘기기", "탭마다 서브스크린 영역을 따로 두고 탭 기능 코드 유형을 P로 해요. 탭을 눌러도 PAI가 없고, PBO에서 모든 영역에 서브스크린을 넣어 둬요.", "CALL SUBSCREEN: sub1 INCLUDING sy-repid '0110', sub2 INCLUDING sy-repid '0120'."],
      ["ABAP 프로그램에서 넘기기", "모든 탭이 서브스크린 영역 하나를 같이 쓰고 기능 코드에 유형이 없어요. 탭을 누르면 PAI가 일어나고, activetab과 넣을 서브스크린 번호를 프로그램에서 바꿔요.", "CALL SUBSCREEN sub INCLUDING sy-repid gv_dynnr."]
    ], ["방법", "설명", "흐름 로직 예"]]
  ],
  n: [
    "SAP GUI에서 넘기면 탭을 바꿀 때 입력 검사와 데이터 전달이 없어요. 다른 PAI 동작이 있을 때 모든 서브스크린을 한꺼번에 검사하고 옮겨요. ABAP에서 넘기면 탭을 누를 때마다 지금 탭의 입력을 검사하고 옮겨요.",
    "셀렉션 스크린에서는 [[SELECTION-SCREEN, TABBED BLOCK]]으로 탭을 만들어요."
  ]
},
"스플리터 컨트롤 (CL_DYNPRO_SPLITTER)": {
  g: [
    ["CL_DYNPRO_SPLITTER 주요 메서드", [
      ["constructor (name)", "화면을 보내기 전에 스플리터 컨트롤 이름으로 객체를 만들면 그 컨트롤과 묶여요.", "NEW cl_dynpro_splitter( name = 'SPLIT' )"],
      ["GET_GUISASH", "PAI에서 사용자가 옮긴 막대 위치를 객체 속성으로 가져와요.", ""],
      ["SET_SASH", "PBO에서 막대 위치를 객체 값(또는 POSITION 값)으로 정해요. PAI에서는 객체 속성만 바꿔요.", "set_sash( position = 30 )"],
      ["GET_SASH", "PBO·PAI에서 막대 위치를 돌려줘요.", ""]
    ], ["메서드", "하는 일", "예"]],
    ["특징", [
      ["위치 단위", "컨트롤 폭(또는 높이)에 대한 퍼센트예요.", ""],
      ["서브스크린", "두 영역에 일반 CALL SUBSCREEN처럼 서브스크린을 넣어요. 안에 또 스플리터를 넣을 수 있어요.", ""],
      ["기능 코드", "컨트롤에 기능 코드를 주면 사용자가 막대를 옮길 때 반응할 수 있어요.", ""],
      ["CONTROLS", "선언할 필요가 없어요.", ""]
    ], ["항목", "내용", "참고"]]
  ],
  n: [
    "스플리터 컨트롤은 문자 모드(alphanumeric) Screen Painter의 Edit → Create Element → Splitter Control로만 만들 수 있어요.",
    "CFW의 스플리터 컨테이너보다 빠르고 일반 화면 요소를 그대로 넣을 수 있어요. ABAP 디버거 화면이 이 기술을 많이 써요."
  ]
},
"커스텀 컨트롤과 Control Framework (CFW)": {
  p: [
    "컨트롤은 프레젠테이션 서버(SAP GUI 쪽)에서 도는 소프트웨어 부품이에요(ActiveX나 JavaBeans). 애플리케이션 서버의 ABAP 프로그램은 SAP Control Framework(CFW)의 전역 클래스로 컨트롤을 움직여요. 통신은 내부적으로 RFC로 해요.",
    "메서드 호출은 자동화 큐(automation queue)에 모였다가 동기화 시점에 한꺼번에 보내져요. PBO 끝이 자동 동기화 시점이고, CL_GUI_CFW=>FLUSH로 직접 보낼 수도 있어요.",
    "컨트롤 위의 사용자 동작은 자동으로 서버에 오지 않아요. 컨트롤 클래스의 SET_REGISTERED_EVENTS로 이벤트를 등록하고 SET HANDLER로 처리 메서드를 연결해요."
  ],
  g: [
    ["컨테이너 클래스", [
      ["CL_GUI_CUSTOM_CONTAINER", "화면의 커스텀 컨트롤 영역에 묶어요. 생성자에 영역 이름을 줘요.", "NEW cl_gui_custom_container( container_name = 'CC_EDIT' )"],
      ["CL_GUI_DOCKING_CONTAINER", "화면 안이 아니라 창의 네 변 중 하나에 붙여요.", ""],
      ["CL_GUI_SPLITTER_CONTAINER / CL_GUI_EASY_SPLITTER_CONTAINER", "다른 컨테이너를 여러 칸으로 나눠요. 컨테이너는 겹쳐 넣을 수 있어요.", ""]
    ], ["클래스", "하는 일", "예"]],
    ["애플리케이션 컨트롤 예", [
      ["CL_GUI_TEXTEDIT", "텍스트 편집기예요.", "NEW cl_gui_textedit( parent = go_cont )"],
      ["CL_GUI_SIMPLE_TREE", "트리예요.", ""],
      ["CL_GUI_ALV_GRID", "ALV 그리드예요.", ""]
    ], ["클래스", "하는 일", "예"]],
    ["이벤트 처리 두 방식", [
      ["시스템 이벤트 (기본)", "서버로 오지만 PAI는 일어나지 않고 등록한 처리 메서드가 바로 실행돼요. 다른 화면 필드는 옮겨지지 않아요. 메서드 안에서 CL_GUI_CFW=>SET_NEW_OK_CODE로 PAI를 일으킬 수 있어요.", "입력 검사와 부딪히지 않아요."],
      ["애플리케이션 이벤트", "PAI를 일으켜요. PAI 모듈에서 CL_GUI_CFW=>DISPATCH를 부르면 그때 처리 메서드가 실행되고, 이어서 PAI가 계속돼요.", "처리 시점을 정할 수 있고 화면 필드가 먼저 옮겨져요."]
    ], ["방식", "동작", "참고"]]
  ],
  n: [
    "컨테이너와 컨트롤 객체는 PBO에서 한 번만 만들어요(IS INITIAL 검사). 화면이 다시 뜰 때마다 새로 만들면 안 돼요.",
    "컨트롤 메서드 설명은 Class Builder(SE24)의 클래스 정의와 문서에서 봐요."
  ]
},
"컨텍스트 메뉴 (CL_CTMENU)": {
  p: [
    "대화 상태 GUI 상태마다 표준 컨텍스트 메뉴가 자동으로 생기고, 기능이 연결된 기능 키가 모두 들어가요.",
    "입출력 필드, 텍스트 필드, 테이블 컨트롤, 그룹 상자, 서브스크린에는 자기 컨텍스트 메뉴를 줄 수 있어요. Screen Painter에서 요소 속성 Context Menu에 ID를 넣으면, 오른쪽 클릭 때 런타임이 CL_CTMENU 객체를 만들어 ON_CTMENU_ID 콜백 서브루틴에 넘겨요. 자기 메뉴가 없는 요소는 위 요소(예: 그룹 상자)의 메뉴를 물려받아요.",
    "푸시 버튼, 체크박스, 라디오 버튼은 자기 컨텍스트 메뉴를 가질 수 없어요."
  ],
  g: [
    ["CL_CTMENU 주요 메서드", [
      ["LOAD_GUI_STATUS", "Menu Painter에서 미리 만든 컨텍스트 메뉴를 붙여요.", ""],
      ["ADD_FUNCTION", "기능 하나를 붙여요.", "add_function( fcode = 'DETAIL' text = '...' )"],
      ["ADD_MENU / ADD_SUBMENU", "다른 메뉴를 그대로 / 하위 메뉴로 붙여요.", ""],
      ["ADD_SEPARATOR", "구분선을 넣어요.", ""],
      ["HIDE_FUNCTIONS / SHOW_FUNCTIONS", "기능을 숨기거나 보여요.", ""],
      ["DISABLE_FUNCTIONS / ENABLE_FUNCTIONS", "기능을 끄거나 켜요.", ""],
      ["SET_DEFAULT_FUNCTION", "강조해 보일 기본 기능을 정해요.", ""]
    ], ["메서드", "하는 일", "예"]]
  ],
  n: [
    "컨트롤(ALV 그리드 등)의 컨텍스트 메뉴는 그 컨트롤 클래스가 이벤트로 감싸서 주는 경우가 많아요. 직접 CL_CTMENU를 만들기 전에 컨트롤 문서를 봐요.",
    "리스트에서도 컨텍스트 메뉴를 쓸 수 있어요(콜백 ON_CTMENU_REQUEST)."
  ],
  chk: ["리스트용 콜백 서브루틴 이름 ON_CTMENU_REQUEST는 원문 표 뒷부분을 줄여 읽어 확인이 필요해요."]
},
"화면 입력 검사 (자동 검사, 모듈 검사)": {
  src: ["abenabap_dynpros_checks_auto.htm", "abenabap_dynpros_checks_mod.htm"],
  order: "AT EXIT-COMMAND 모듈 → 필수 입력 → 입력 형식 → DDIC 검사(Check Table, 고정값) → 화면 필드 전달 → PAI 모듈(FIELD·CHAIN 검사)",
  p: [
    "자동 검사는 데이터 전달과 흐름 로직 처리보다 먼저 돌아요. 오류가 있으면 상태 표시줄에 메시지가 나오고 해당 필드가 입력 가능한 채로 남아요. 오류가 없어질 때까지 실제 PAI는 시작되지 않아요.",
    "모듈 검사는 [[dynpro: FIELD]]와 [[dynpro: CHAIN ... ENDCHAIN]]에 묶인 모듈에서 MESSAGE로 경고·오류를 내서 해요. 오류(E)면 사용자가 고칠 때까지 계속 막고, 경고(W)면 그대로 Enter로 넘어갈 수 있어요."
  ],
  g: [
    ["자동 검사 순서", [
      ["① 필수 입력", "Screen Painter에서 필수로 정한 필드가 비어 있으면 막아요.", ""],
      ["② 입력 형식", "화면 필드 타입에 맞는 형식인지 봐요. 예: DATS는 YYYYMMDD이고 달·날짜가 맞아야 해요.", ""],
      ["③ DDIC 검사", "DDIC에서 가져온 필드는 Check Table(FK, 화면 필드에 외래 키 속성이 켜져 있을 때)과 Domain 고정값을 검사해요.", "Domain의 Value Table은 검사하지 않아요."]
    ], ["단계", "검사 내용", "참고"]],
    ["모듈 검사", [
      ["FIELD f MODULE mod.", "mod에서 W·E 메시지를 내면 f만 입력 가능해져요. 다시 검사할 때는 그 FIELD 바로 뒤부터 이어가요.", ""],
      ["CHAIN. FIELD: f1, f2. MODULE mod. ENDCHAIN.", "체인의 모든 필드가 입력 가능해져요. CHAIN부터 다시 처리해요.", ""],
      ["같은 필드를 여러 FIELD·CHAIN에 쓸 때", "오류 필드가 앞 FIELD·CHAIN에도 있으면, 지난번에 바뀐 필드가 처음 나온 FIELD·CHAIN부터 다시 처리해요.", ""],
      ["FIELD·CHAIN 없는 모듈의 메시지", "입력 가능한 필드가 없어요. 종료할 수 있는 길(AT EXIT-COMMAND)이 필요해요.", ""]
    ], ["모양", "결과", "참고"]]
  ],
  n: [
    "자동 검사 전에 화면을 빠져나가려면 기능 유형 E 기능과 MODULE ... AT EXIT-COMMAND를 써요.",
    "입력 도움말(F4) 목록과 Check Table 검사는 같은 것이 아니에요. F4 목록이 Check Table 값의 일부가 되게 맞춰 둬요.",
    "정보 메시지(I)는 필드를 입력 가능하게 만들지 않지만, 체인 필드 값은 화면에 다시 보여요."
  ]
},
"F1 필드 도움말·F4 입력 도움말 (화면)": {
  src: ["abenabap_dynpros_field_help.htm", "abenabap_dynpros_value_help.htm", "abenabap_dynpros_value_help_auto.htm", "abenabap_dynpros_value_help_dynp.htm", "abenabap_dynpros_value_help_mod.htm"],
  p: [
    "F4 입력 도움말은 세 단계가 있고 뒤로 갈수록 우선해요: ① DDIC 도움말(Search Help, Check Table, 고정값, 달력·시계) ② 화면 필드에 직접 붙인 Search Help ③ POV 대화 모듈. 될 수 있으면 DDIC Search Help(필요하면 Search Help Exit)를 쓰고, 모듈은 마지막 수단으로 써요.",
    "F1은 DDIC에서 가져온 필드라면 Data Element 문서가 자동으로 나와요. 화면·프로그램별 보충 문서(supplementary documentation)는 POH의 FIELD ... WITH로 보여 줘요. DDIC에서 만든 보충 문서를 화면 필드에 이으려면 테이블 THLPF에 줄을 넣어요."
  ],
  g: [
    ["DDIC 입력 도움말 우선순위 (낮음 → 높음)", [
      ["달력·시계 도움말", "다른 도움말이 없는 DATS·TIMS 필드에 나와요.", ""],
      ["Domain 고정값", "Check Table도 Search Help도 없을 때 나와요.", ""],
      ["Data Element의 Search Help", "Check Table과 필드 Search Help가 없을 때 나와요.", ""],
      ["Check Table", "Check Table의 키 필드 값이 나와요. Text Table이 있으면 로그온 언어 텍스트도 보여요.", ""],
      ["Check Table에 붙은 Search Help", "Check Table 값으로 Search Help를 써서 여러 파라미터를 주고받아요.", ""],
      ["필드에 직접 붙인 Search Help", "구조·테이블 필드에 직접 연결한 Search Help예요. 가장 우선해요.", ""]
    ], ["단계", "설명", "참고"]],
    ["직접 만드는 도움말", [
      ["PROCESS ON HELP-REQUEST. FIELD f MODULE mod.", "F1을 누르면 mod를 불러요. HELP_OBJECT_SHOW_FOR_FIELD 같은 함수 모듈로 도움말을 보여 줘요.", ""],
      ["PROCESS ON HELP-REQUEST. FIELD f WITH hlp.", "번호 hlp의 보충 문서를 보여 줘요.", ""],
      ["PROCESS ON VALUE-REQUEST. FIELD f MODULE mod.", "F4를 누르면 mod를 불러요.", ""],
      ["F4IF_FIELD_VALUE_REQUEST", "TABNAME·FIELDNAME의 DDIC 입력 도움말을 실행 중에 불러요.", "DYNPPROG, DYNPNR, DYNPROFIELD를 주면 고른 값이 화면 필드로, 아니면 RETURN_TAB으로 와요."],
      ["F4IF_INT_TABLE_VALUE_REQUEST", "프로그램에서 만든 목록(VALUE_TAB)을 보여 줘요.", ""],
      ["DYNP_VALUES_READ / DYNP_VALUES_UPDATE", "POV 때 화면 필드 값을 읽고 써요.", "UPDATE는 POV의 지금 화면에서만 돼요."]
    ], ["모양", "하는 일", "참고"]]
  ],
  n: [
    "화면 필드에 직접 붙인 Search Help는 첫 파라미터가 그 필드에 연결되고, 목록에서 고른 값만 옮겨져요.",
    "FIELD 문장의 옛 추가 옵션 VALUES·SELECT로 만드는 화면 입력 도움말은 쓰지 말아요.",
    "POH·POV 모듈에서는 화면 필드 값이 자동으로 오지 않아요. 같은 필드에 FIELD가 여럿이면 첫 번째만 실행돼요.",
    "셀렉션 스크린에서는 [[AT SELECTION-SCREEN]] ON HELP-REQUEST / ON VALUE-REQUEST로 같은 일을 해요."
  ]
},
"드롭다운 리스트 박스 (VRM_SET_VALUES)": {
  g: [
    ["값 목록 채우기 (Value List 속성)", [
      ["빈칸 (권장)", "필드에 연결된 입력 도움말에서 목록을 가져와요. 도움말은 두 열짜리가 좋아요.", ""],
      ["A (PBO에서 채우기)", "화면을 보내기 전에 VRM_SET_VALUES에 ID(화면 필드 이름)와 VALUES(타입 VRM_VALUES)를 넘겨요.", "줄 = KEY(40자) + TEXT(80자)"]
    ], ["값", "방법", "참고"]],
    ["동작", [
      ["입력", "직접 칠 수 없고 목록에서만 골라요. F4는 쓸 수 없어요.", ""],
      ["값 전달", "칸에는 TEXT가 보이고, 화면 필드에는 KEY가 들어가요. 그래서 화면 칸과 화면 필드의 내용·길이가 달라요.", ""],
      ["기능 코드", "필드에 기능 코드를 주면 고르는 즉시 PAI가 일어나요. 없으면 다른 동작으로 PAI를 일으켜야 해요.", ""]
    ], ["항목", "내용", "참고"]]
  ],
  n: [
    "셀렉션 스크린에서는 [[PARAMETERS]]의 AS LISTBOX VISIBLE LENGTH로 드롭다운을 만들어요.",
    "PBO에서 VRM_SET_VALUES로 채우는 방식은 원문이 권하지 않아요. 가능하면 Search Help나 Domain 고정값에서 목록이 오게 해요."
  ]
},
"화면 속성 동적 변경 (SCREEN 구조)": {
  src: ["abenscreen.htm"],
  p: [
    "PBO 처음에 모든 화면 요소 속성은 Screen Painter의 고정 값으로 돌아가요. 그래서 바꾼 속성은 그 한 번의 화면 표시에만 적용돼요. PAI에서 [[MODIFY SCREEN]]을 실행해도 다음 화면 표시에는 영향이 없어요.",
    "active 성분은 Screen Painter 속성이 없는 특별한 성분이에요. 0으로 바꾸면 input 0, output 0, invisible 1이 한꺼번에 되고, 그 뒤 세 성분을 바꾸는 것은 무시돼요. 반대로 input 0, output 0, invisible 1로 만들면 active가 0이 돼요."
  ],
  g: [
    ["SCREEN 구조 성분", [
      ["name (c 132)", "화면 요소 이름이에요.", ""],
      ["group1 ~ group4 (c 3)", "수정 그룹 ID예요. 여러 요소를 한꺼번에 바꿀 때 조건으로 써요.", "MODIF ID"],
      ["required", "0 일반, 1 필수, 2 권장(필수처럼 보이지만 검사 안 함)이에요.", ""],
      ["input / output", "입력 가능 / 값 표시예요.", ""],
      ["intensified", "강조해서 보여요.", ""],
      ["invisible", "값을 감춰요(입력은 *로 보여요). active와 함께 쓰면 요소를 숨겨요.", ""],
      ["length (x 1)", "보이는 길이(VisLg)예요.", ""],
      ["active", "1 활성, 0 비활성(숨김)이에요.", ""],
      ["display_3d", "테두리(3D 틀)를 보여요.", ""],
      ["value_help", "0 없음, 1 커서가 있을 때만, 2 항상 F4 버튼을 보여요.", ""],
      ["request", "PAI에 입력이 있으면 1이에요. PBO에서 1로 넣으면 입력이 있는 것처럼 ON REQUEST 모듈이 불려요.", ""],
      ["values_in_combo", "드롭다운 목록 값이 있는지예요.", ""]
    ], ["성분", "뜻", "참고"]],
    ["active·input·output·invisible 조합", [
      ["1 1 1 0", "보이고 값도 보이고 입력할 수 있어요(고정으로 출력 전용이면 입력 불가).", ""],
      ["1 0 1 0", "보이고 값도 보이지만 입력할 수 없어요.", "읽기 전용 화면"],
      ["1 1 0 0", "입력은 되지만 값은 보이지 않아요.", ""],
      ["1 1 1 1 / 1 1 0 1", "입력은 되지만 입력값이 *로 가려져요.", "비밀번호"],
      ["1 0 1 1 / 0 0 0 1", "요소가 비활성이라 보이지 않아요.", "숨기기"]
    ], ["active input output invisible", "효과", "쓰임"]]
  ],
  n: [
    "SCREEN 구조는 LOOP AT SCREEN INTO wa와 MODIFY SCREEN FROM wa에서만 써요. 옛 짧은 형태(헤더 줄처럼 쓰는 내장 screen)는 쓰지 말아요.",
    "Screen Painter의 '필드 선택(field selection)' 기능으로도 속성을 바꿀 수 있어요.",
    "셀렉션 스크린에서는 [[AT SELECTION-SCREEN]] OUTPUT에서 같은 방법으로 바꿔요."
  ],
  chk: ["조합 표는 원문 표를 줄여 정리했어요. 고정 속성(출력 전용 등)에 따른 세부 차이는 원문 표를 확인해요."]
}
});
