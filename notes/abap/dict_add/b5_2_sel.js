// ===== 원본 전체 묶음 5: 화면·리스트 (2) 셀렉션 스크린 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["셀렉션 스크린 (개요)","abenselection_screen_overview.htm","sel",0,"PARAMETERS, SELECT-OPTIONS, SELECTION-SCREEN 문장만으로 만드는 입력 화면이에요. Screen Painter 없이 프로그램을 활성화할 때 자동으로 만들어져요.","REPORT zflight_list.   \" zflight_list는 예시 이름이에요\n\nPARAMETERS pa_carr TYPE s_carr_id OBLIGATORY.   \" 1000번 화면\nSELECT-OPTIONS so_date FOR sy-datum.\n\nSELECTION-SCREEN BEGIN OF SCREEN 500 TITLE TEXT-t01 AS WINDOW.\n  PARAMETERS pa_max TYPE i DEFAULT 100.         \" 500번 화면\nSELECTION-SCREEN END OF SCREEN 500.",""],
["셀렉션 스크린 처리 (이벤트 순서)","abenselection_screen_events.htm","sel",0,"셀렉션 스크린에는 대화 모듈이 없고, 대신 PBO에서 AT SELECTION-SCREEN OUTPUT, PAI에서 여러 AT SELECTION-SCREEN 이벤트가 정해진 순서로 일어나요. 실행(F8)이나 뒤로·종료·취소를 눌러야 셀렉션 스크린 처리가 끝나요.","TABLES sscrfields.\nPARAMETERS p_carr TYPE s_carr_id.\nSELECT-OPTIONS s_conn FOR sflight-connid.\n\nAT SELECTION-SCREEN OUTPUT.            \" PBO\nAT SELECTION-SCREEN ON p_carr.         \" 필드 하나\nAT SELECTION-SCREEN ON END OF s_conn.  \" 여러 값 입력 창 전체\nAT SELECTION-SCREEN.                   \" 마지막: 전체 검사\n  IF sscrfields-ucomm = 'ONLI'.        \" 실행(F8)\n  ENDIF.",""],
["SELECTION-SCREEN, AS SUBSCREEN","abapselection-screen_subscreen.htm","sel",0,"셀렉션 스크린을 서브스크린 화면으로 정의해요. 셀렉션 스크린의 탭 블록, 일반 화면의 서브스크린 영역·탭 페이지에 넣어 써요. CALL SELECTION-SCREEN으로 직접 부를 수는 없어요.","SELECTION-SCREEN BEGIN OF SCREEN 100 AS SUBSCREEN NO INTERVALS.\n  PARAMETERS p_carr TYPE s_carr_id.\n  SELECT-OPTIONS s_conn FOR sflight-connid.\nSELECTION-SCREEN END OF SCREEN 100.",""],
["SELECTION-SCREEN, COMMENT","abapselection-screen_comment.htm","sel",0,"셀렉션 스크린에 글자만 보이는 출력 필드를 만들어요. 위치와 길이를 꼭 주고, 텍스트 심볼이나 8자 이하 이름(같은 이름의 c 83 전역 변수가 생겨요)으로 글자를 정해요. FOR FIELD로 입력 필드에 이어 붙일 수 있어요.","SELECTION-SCREEN BEGIN OF LINE.\n  SELECTION-SCREEN COMMENT 1(20) TEXT-c01 FOR FIELD p_carr.\n  PARAMETERS p_carr TYPE s_carr_id.\n  SELECTION-SCREEN COMMENT 40(30) gv_name.   \" 실행 중 글자를 넣어요\nSELECTION-SCREEN END OF LINE.",""],
["SELECTION-SCREEN, PUSHBUTTON","abapselection-screen_pushbutton.htm","sel",0,"셀렉션 스크린 안에 푸시 버튼을 만들어요. 누르면 AT SELECTION-SCREEN이 일어나고, 기능 코드는 TABLES sscrfields로 선언한 sscrfields-ucomm에 들어가요.","TABLES sscrfields.\nSELECTION-SCREEN PUSHBUTTON /1(20) gv_btn USER-COMMAND tgl.\n\nINITIALIZATION.\n  gv_btn = 'More options'.\n\nAT SELECTION-SCREEN.\n  IF sscrfields-ucomm = 'TGL'.\n    gv_show = xsdbool( gv_show = abap_false ).\n  ENDIF.",""],
["SELECTION-SCREEN, FUNCTION KEY","abapselection-screen_functionkey.htm","sel",0,"셀렉션 스크린 애플리케이션 툴바에 숨어 있는 버튼 다섯 개(기능 코드 FC01~FC05) 중 하나를 켜요. 버튼 글자는 sscrfields-functxt_0n에 넣어요.","TABLES sscrfields.\nSELECTION-SCREEN FUNCTION KEY 1.\n\nINITIALIZATION.\n  sscrfields-functxt_01 = 'Default values'.\n\nAT SELECTION-SCREEN.\n  IF sscrfields-ucomm = 'FC01'.\n    p_carr = 'LH'.\n  ENDIF.",""],
["SELECTION-SCREEN, SKIP · ULINE","abapselection-screen_skip.htm","sel",0,"셀렉션 스크린에 빈 줄(SKIP)이나 가로선(ULINE)을 넣어요. ULINE은 위치와 길이를 줄 수 있어요.","PARAMETERS p_carr TYPE s_carr_id.\nSELECTION-SCREEN SKIP 1.\nSELECTION-SCREEN ULINE /1(50).\nPARAMETERS p_test AS CHECKBOX.",""],
["MODIF ID (셀렉션 스크린 수정 그룹)","abapselection-screen_modif_id.htm","sel",0,"셀렉션 스크린 요소를 3글자 수정 그룹으로 묶는 추가 옵션이에요. 그룹 이름은 SCREEN-GROUP1에 들어가서, AT SELECTION-SCREEN OUTPUT에서 그룹 단위로 숨기거나 잠글 수 있어요.","PARAMETERS p_adv AS CHECKBOX USER-COMMAND adv.\nPARAMETERS p_max TYPE i MODIF ID adv.\n\nAT SELECTION-SCREEN OUTPUT.\n  LOOP AT SCREEN INTO DATA(ls_scr).\n    IF ls_scr-group1 = 'ADV'.\n      ls_scr-active = COND #( WHEN p_adv = abap_true THEN '1' ELSE '0' ).\n      MODIFY SCREEN FROM ls_scr.\n    ENDIF.\n  ENDLOOP.",""],
["동적 선택 (FREE_SELECTIONS)","abenfree_selections.htm","sel",0,"실행 중에 만들어지는 셀렉션 스크린에서 사용자가 필드를 골라 범위 조건(동적 선택, free selection)을 넣게 해요. 함수 그룹 SSEL의 FREE_SELECTIONS_INIT, FREE_SELECTIONS_DIALOG를 써요.","DATA lv_selid TYPE rsdynsel-selid.\n\nCALL FUNCTION 'FREE_SELECTIONS_INIT'\n  EXPORTING kind         = 'T'\n  IMPORTING selection_id = lv_selid\n  TABLES    tables_tab   = lt_tables.\n\nCALL FUNCTION 'FREE_SELECTIONS_DIALOG'\n  EXPORTING selection_id  = lv_selid\n  IMPORTING where_clauses = lt_where\n  TABLES    fields_tab    = lt_fields.",""]
);

Object.assign(DETAIL, {
"셀렉션 스크린 (개요)": {
  lvl: "기본", pre: ["PARAMETERS", "SELECT-OPTIONS", "SELECTION-SCREEN"],
  p: ["셀렉션 스크린은 실행 프로그램, 함수 그룹, 모듈 풀의 전역 선언부에서 정의해요. 일반 화면과 같은 번호 공간을 써서, 실행 프로그램에서는 1000번이 기본 셀렉션 스크린 몫이에요. 따로 정의하는 셀렉션 스크린은 [[SELECTION-SCREEN, BEGIN OF (화면)]]으로 만들어요.", "하는 일은 두 가지예요. ① 사용자에게 값 하나(선택 파라미터, [[PARAMETERS]])와 범위 조건(선택 기준, [[SELECT-OPTIONS]])을 받아요. ② 실행 프로그램의 인터페이스 역할을 해서, [[SUBMIT]]으로 부르는 쪽이 입력 필드를 채울 수 있어요.", "자동으로 만들어진 화면은 직접 고칠 수 없어요. 그래서 입력 칸의 특수 글자(!, =, _) 처리 같은 기본 설정을 끌 수 없어요."],
  g: [
    ["기본 셀렉션 스크린 (1000)", [
      ["실행 프로그램", "BEGIN OF SCREEN ... END OF SCREEN 밖에 쓴 PARAMETERS, SELECT-OPTIONS, SELECTION-SCREEN이 모두 1000번 화면에 들어가요.", ""],
      ["함수 그룹·모듈 풀", "기본 셀렉션 스크린이 없어요. 세 문장은 반드시 따로 정의한 셀렉션 스크린 안에 써요.", ""],
      ["논리 DB와 연결", "논리 DB 요소 아래에 프로그램 요소가 붙어요(옛 기술).", ""]
    ], ["경우", "규칙", "참고"]],
    ["셀렉션 스크린을 부르는 방법", [
      ["SUBMIT", "입력 필드나 버튼이 하나라도 있으면 INITIALIZATION과 START-OF-SELECTION 사이에 기본(또는 지정한) 셀렉션 스크린이 떠요.", "SUBMIT zreport VIA SELECTION-SCREEN."],
      ["리포트 트랜잭션", "내부적으로 SUBMIT으로 프로그램을 시작해서 위와 같아요.", ""],
      ["대화 트랜잭션의 첫 화면", "셀렉션 스크린을 첫 화면으로 쓸 수 있지만 예상대로 동작하지 않을 때가 많아 권하지 않아요.", ""],
      ["CALL SELECTION-SCREEN", "프로그램 안에서 직접 불러요.", "CALL SELECTION-SCREEN 500."]
    ], ["방법", "동작", "예"]],
    ["심화: GUI 상태와 제목", [
      ["GUI 상태", "런타임이 기본 상태를 정해요. PBO에서 SET PF-STATUS가 먹힌다는 보장이 없어요.", "꼭 필요하면 RS_SET_SELSCREEN_STATUS 등 함수 모듈"],
      ["제목", "기본은 프로그램 속성의 제목이에요.", ""],
      ["따로 정의한 화면의 제목", "BEGIN OF SCREEN ... TITLE로 정해요.", ""],
      ["기본 셀렉션 스크린의 제목", "PBO(AT SELECTION-SCREEN OUTPUT)에서 SET TITLEBAR로 바꿔요.", ""]
    ], ["항목", "규칙", "참고"]]
  ],
  n: [
    "셀렉션 스크린의 표시 언어는 텍스트 환경 언어(SET LOCALE LANGUAGE로 바꿀 수 있음)예요. 일반 화면은 로그온 언어라서 달라요.",
    "셀렉션 스크린 최대 폭은 83칸이에요. 넘으면 잘리거나 화면이 만들어지지 않아요. 요소가 겹쳐도 화면을 만들 때 오류가 나요.",
    "SELECTION-SCREEN으로 만든 요소 이름은 셀렉션 스크린이 달라도 한 이름 공간을 써요. 여러 화면에서 같은 요소를 쓰려면 [[SELECTION-SCREEN INCLUDE]]를 써요."
  ],
  src: [
    "abenselection_screen.htm",
    "abenselection_screen_create.htm",
    "abapselection-screen_standard.htm",
    "abenselection_screen_call.htm"
  ]
},
"셀렉션 스크린 처리 (이벤트 순서)": {
  src: ["abapat_selection-screen_events.htm"],
  order: "AT SELECTION-SCREEN OUTPUT(PBO) → 화면 → [PAI] ON 필드 / ON END OF / ON BLOCK / ON RADIOBUTTON GROUP → AT SELECTION-SCREEN(마지막) → (실행이면) START-OF-SELECTION",
  p: [
    "셀렉션 스크린 처리는 흐름 로직과 화면 보내기를 감싸서, 프로그램의 대화 모듈 대신 이벤트 블록을 실행해요. 어떤 셀렉션 스크린에서 일어난 이벤트인지는 sy-dynnr로 알아요.",
    "PAI 이벤트에서 경고(W)나 오류(E) 메시지를 내면 화면이 다시 뜨고, 그 이벤트에 해당하는 필드(필드 하나, 블록, 라디오 그룹, 전체)만 다시 입력할 수 있어요.",
    "기능 코드는 sscrfields-ucomm(TABLES sscrfields 선언)으로 봐요. sy-ucomm은 항상 같은 값이라는 보장이 없어요. AT SELECTION-SCREEN 끝에 sscrfields-ucomm이 'ONLI'(실행)이면 START-OF-SELECTION으로 가요. sy-ucomm을 바꾸는 것은 무시돼요."
  ],
  g: [
    ["이벤트", [
      ["OUTPUT", "PBO예요. 필드 값 넣기와 LOOP AT SCREEN / MODIFY SCREEN으로 화면 바꾸기를 해요. 여기서 넣은 값은 매번 사용자 입력을 덮어써요.", "AT SELECTION-SCREEN OUTPUT."],
      ["ON para | selcrit", "그 필드 값(선택 기준은 한 줄)이 넘어온 뒤예요. 라디오 버튼 파라미터는 못 써요. 여러 값 입력 창에서는 줄마다 일어나요.", "AT SELECTION-SCREEN ON p_carr."],
      ["ON END OF selcrit", "여러 값 입력 창의 선택 테이블 전체가 넘어온 뒤예요.", ""],
      ["ON BLOCK block", "블록의 모든 입력 필드가 넘어온 뒤예요.", ""],
      ["ON RADIOBUTTON GROUP group", "라디오 그룹 전체가 넘어온 뒤예요. 라디오 버튼은 하나씩 ON para를 일으키지 않아요.", ""],
      ["(추가 없음)", "모든 값이 넘어온 뒤 마지막으로 일어나요. 전체 검사를 해요.", "AT SELECTION-SCREEN."],
      ["ON HELP-REQUEST | VALUE-REQUEST FOR para | selcrit-low | selcrit-high", "F1·F4를 눌렀을 때예요(POH·POV). 다른 이벤트는 일어나지 않아요. ON VALUE-REQUEST에서 바꾼 값은 화면으로 옮겨져요.", ""],
      ["ON EXIT-COMMAND", "뒤로·종료·취소를 눌렀을 때 이것만 일어나요. 정리 작업을 해요.", ""]
    ], ["추가", "언제", "예"]],
    ["처리가 끝나는 경우", [
      ["실행(F8) / 실행+인쇄", "PAI 이벤트 뒤에, SUBMIT으로 부른 기본 셀렉션 스크린이면 START-OF-SELECTION, CALL SELECTION-SCREEN이면 그 다음 문장(sy-subrc 0)으로 가요. 대화 트랜잭션이면 프로그램이 끝나요.", ""],
      ["뒤로 / 종료 / 취소", "ON EXIT-COMMAND만 일어나요. SUBMIT·대화 트랜잭션이면 프로그램이 끝나고, CALL SELECTION-SCREEN이면 sy-subrc 4로 돌아가요.", ""],
      ["그 밖의 동작 (Enter, 버튼 등)", "처리가 끝나면 셀렉션 스크린이 자동으로 다시 떠요.", ""]
    ], ["동작", "결과", "참고"]]
  ],
  n: [
    "F1·F4 이벤트에서는 화면 값이 프로그램으로 오지 않아요. 다른 필드 값이 필요하면 RS_SELECTIONSCREEN_READ / RS_SELECTIONSCREEN_UPDATE 같은 함수 모듈을 써요. 이 블록은 같은 프로그램에 정의한 필드에만 만들 수 있어요(논리 DB 필드 불가).",
    "LOAD-OF-PROGRAM, [[INITIALIZATION]]에서 넣은 값은 처음 한 번만 효과가 있고, OUTPUT에서 넣은 값은 화면이 뜰 때마다 적용돼요.",
    "대화 트랜잭션에서 부른 셀렉션 스크린 뒤에 프로그램이 끝나지 않게 하려면 처리 중에 LEAVE TO SCREEN이나 CALL SCREEN을 써야 해요. SET SCREEN만으로는 안 돼요."
  ]
},
"SELECTION-SCREEN, AS SUBSCREEN": {
  g: [
    ["추가 옵션", [
      ["AS SUBSCREEN", "셀렉션 스크린을 서브스크린 화면으로 만들어요.", "BEGIN OF SCREEN 100 AS SUBSCREEN."],
      ["NO INTERVALS", "이 화면의 모든 SELECT-OPTIONS에 NO INTERVALS를 적용하고 화면 폭을 줄여요.", ""],
      ["NESTING LEVEL n", "탭 블록이 테두리(frame) 안에 들어갈 때 폭을 맞춰요. n은 0~4로, 탭을 둘러싼 테두리 수와 같게 써요.", "NESTING LEVEL 1"]
    ]],
    ["넣는 곳", [
      ["셀렉션 스크린의 탭 블록", "SELECTION-SCREEN BEGIN OF TABBED BLOCK ... TAB ... DEFAULT SCREEN 100.", ""],
      ["일반 화면의 서브스크린 영역", "흐름 로직 PBO·PAI에서 CALL SUBSCREEN을 꼭 실행해야 값이 오가요.", ""],
      ["제한", "서브스크린 셀렉션 스크린 안에는 TABBED BLOCK을 만들 수 없어요.", ""]
    ], ["넣는 곳", "방법", "참고"]]
  ],
  n: [
    "일반 화면에 넣어도 그 위의 사용자 동작은 보통의 셀렉션 스크린 처리(AT SELECTION-SCREEN 이벤트)를 일으켜요.",
    "탭 만들기는 [[SELECTION-SCREEN, TABBED BLOCK]]을, 서브스크린 일반은 [[dynpro: CALL SUBSCREEN]]을 봐요."
  ]
},
"SELECTION-SCREEN, COMMENT": {
  g: [
    ["추가 옵션", [
      ["[/][pos | POS_LOW | POS_HIGH](len)", "위치와 길이예요. 꼭 줘야 해요. /는 새 줄, pos는 1~83 칸, POS_LOW·POS_HIGH는 입력 필드(첫째·둘째 칸) 위치예요. 테두리 블록 안에서는 테두리 기준이에요.", "COMMENT /1(30) TEXT-c01"],
      ["text", "TEXT-idf(텍스트 심볼)나 8자 이하 이름이에요. 이름이면 c 83 전역 변수가 생겨서 INITIALIZATION 등에서 글자를 넣어요. 텍스트 심볼이 없으면 아무것도 보이지 않아요.", ""],
      ["FOR FIELD sel", "PARAMETERS·SELECT-OPTIONS 필드에 이어 붙여요. F1·F4가 그 필드 것으로 나오고, 같은 수정 그룹이 되고, 필드가 숨으면 같이 숨어요. text를 안 쓰면 선택 텍스트(없으면 이름)가 보여요.", "COMMENT 1(20) FOR FIELD p_carr"],
      ["VISIBLE LENGTH vlen", "보이는 길이를 줄여요.", ""],
      ["MODIF ID modid", "수정 그룹을 줘요.", ""]
    ]]
  ],
  n: [
    "[[SELECTION-SCREEN, LINE]] 안에서는 파라미터의 이름표가 자동으로 나오지 않아서, COMMENT ... FOR FIELD로 직접 넣어요.",
    "83칸이나 테두리 블록 밖으로 넘으면 보이는 길이가 줄어요."
  ]
},
"SELECTION-SCREEN, PUSHBUTTON": {
  g: [
    ["추가 옵션", [
      ["[/][pos | POS_LOW | POS_HIGH](len)", "위치와 길이예요. 꼭 줘요. 83칸이나 테두리를 넘으면 오른쪽이 잘려요.", "PUSHBUTTON /1(20) gv_btn ..."],
      ["button_text", "COMMENT의 text와 같은 규칙이에요(텍스트 심볼 또는 이름 → 전역 변수).", ""],
      ["USER-COMMAND fcode", "기능 코드(20자까지, 직접 지정)를 꼭 줘요. 누르면 AT SELECTION-SCREEN이 일어나고 sscrfields-ucomm에 fcode가 들어가요.", "USER-COMMAND tgl"],
      ["VISIBLE LENGTH vlen", "보이는 길이를 정해요. 아이콘을 쓸 때 len은 넉넉히, 보이는 길이는 이것으로 맞춰요.", ""],
      ["MODIF ID modid", "수정 그룹을 줘요.", ""]
    ]]
  ],
  n: [
    "버튼을 쓰려면 TABLES sscrfields로 인터페이스 작업 영역을 선언해야 해요.",
    "AT SELECTION-SCREEN 처리가 끝나면 보통 셀렉션 스크린으로 돌아와요. 버튼은 프로그램 흐름 제어보다 화면을 동적으로 바꾸는 데 써요.",
    "ICON_CREATE로 아이콘, 툴팁, 글자를 버튼에 넣을 수 있어요.",
    "기능 코드가 GUI 상태의 기능 코드(예: ONLI)와 같으면 셀렉션 스크린 처리도 그 기능처럼 동작해요."
  ]
},
"SELECTION-SCREEN, FUNCTION KEY": {
  g: [
    ["사용법", [
      ["SELECTION-SCREEN FUNCTION KEY n.", "n은 1~5예요. 툴바 버튼 FC0n을 켜요.", "FUNCTION KEY 1."],
      ["sscrfields-functxt_0n", "화면을 부르기 전에 넣은 글자가 버튼에 보여요. 없으면 빈 버튼이에요.", "sscrfields-functxt_01 = 'Defaults'."],
      ["SMP_DYNTXT", "아이콘 ID, 툴팁, 글자를 담은 이 DDIC 구조를 functxt_0n에 통째로 넣으면 아이콘 버튼이 돼요.", ""],
      ["sscrfields-ucomm", "버튼을 누르면 AT SELECTION-SCREEN이 일어나고 'FC0n'이 들어가요.", ""]
    ]]
  ],
  n: [
    "sy-ucomm이 아니라 sscrfields-ucomm을 봐요.",
    "버튼을 누른 뒤에는 셀렉션 스크린으로 돌아와요. 프로그램을 계속하려면 사용자가 실행(F8)을 눌러야 해요."
  ]
},
"SELECTION-SCREEN, SKIP · ULINE": {
  src: ["abapselection-screen_uline.htm"],
  g: [
    ["모양", [
      ["SELECTION-SCREEN SKIP [n].", "이미 채운 줄 아래에 빈 줄 n개(한 자리 숫자, 기본 1)를 넣어요.", "SKIP 2."],
      ["SELECTION-SCREEN ULINE.", "화면 폭(최대 83)만큼 새 줄에 가로선을 그어요.", ""],
      ["SELECTION-SCREEN ULINE [/][pos | POS_LOW | POS_HIGH](len).", "위치와 길이(두 자리까지)를 정해요. /면 새 줄이고 그때는 길이가 꼭 필요해요. BEGIN OF LINE 안에서는 /를 못 쓰고 위치를 빼면 지금 위치부터 그어요.", "ULINE /1(50)."],
      ["... MODIF ID modid", "ULINE에 수정 그룹을 줘요.", ""]
    ]]
  ],
  n: [
    "ldb_additions(FOR TABLE, ID 등)는 논리 DB의 셀렉션 include에서만 써요.",
    "선이 너무 길면 83칸(테두리 블록 안이면 블록 오른쪽 끝)에서 잘려요."
  ]
},
"MODIF ID (셀렉션 스크린 수정 그룹)": {
  p: [
    "MODIF ID는 SELECTION-SCREEN COMMENT·PUSHBUTTON·TAB·ULINE, [[PARAMETERS]], [[SELECT-OPTIONS]]에 붙일 수 있어요. 이름은 3글자까지 직접 써요. 화면을 만들 때 SCREEN 구조의 group1에 들어가요.",
    "group2, group3은 시스템이 채워요. group2는 논리 DB에서 정의한 요소면 DBS예요. group3은 요소 종류를 알려 줘서, 예를 들어 선택 기준의 HIGH 칸만 숨길 때 써요. group4는 내부용이에요."
  ],
  g: [
    ["SCREEN-GROUP3 값", [
      ["PAR", "선택 파라미터 입력 필드", ""],
      ["LOW / HGH", "선택 기준의 아래 / 위 경계 입력 필드", ""],
      ["TXT / TOT", "입력 필드 앞 글자 / 위 경계 앞 글자", ""],
      ["OPU", "선택 기준의 선택 옵션 아이콘", ""],
      ["VPU", "여러 값 입력 버튼", ""],
      ["COF / COM", "FOR FIELD로 이어진 출력 필드 / 이어지지 않은 출력 필드", ""],
      ["BLK", "블록 테두리·제목", ""],
      ["PBU", "푸시 버튼", ""],
      ["TAB / TST", "탭 제목 / 탭스트립", ""],
      ["ULI", "가로선", ""],
      ["ISX", "AS SEARCH PATTERN으로 Search Help에 이어진 파라미터 입력 필드", ""]
    ], ["값", "요소", "참고"]]
  ],
  n: [
    "그룹 단위로 바꾸는 코드는 [[AT SELECTION-SCREEN]] OUTPUT 안에서 [[LOOP AT SCREEN]] / [[MODIFY SCREEN]]으로 써요. 체크박스에 USER-COMMAND를 주면 체크하는 즉시 화면이 다시 그려져요."
  ]
},
"동적 선택 (FREE_SELECTIONS)": {
  p: [
    "동적 선택 화면은 시스템 함수 모듈이 만들고 보여 주고 처리해요. 따로 뜨는 셀렉션 스크린이나 다른 화면의 서브스크린으로 넣을 수 있어요.",
    "논리 DB에서는 SELECTION-SCREEN DYNAMIC SELECTIONS로 선언하고 런타임이 함수 모듈을 불러요(옛 기술). SUBMIT ... WITH FREE SELECTIONS로 값을 넘길 수 있어요."
  ],
  g: [
    ["함수 모듈", [
      ["FREE_SELECTIONS_INIT", "동적 선택을 할 대상(DDIC 테이블이나 자유로 정한 필드)을 정하고 선택 ID를 돌려줘요.", ""],
      ["FREE_SELECTIONS_DIALOG", "선택 ID로 화면을 띄워요. 사용자가 필드를 골라 조건을 넣고 저장하면 조건을 세 가지 형식으로 돌려줘요.", "WHERE 조건 형식 등"]
    ], ["함수 모듈", "하는 일", "참고"]]
  ],
  n: [
    "사용자 입력으로 만든 WHERE 조건을 동적 SQL에 쓸 때는 보안을 꼭 확인해요. CL_ABAP_DYN_PRG나 escape( )로 검사·이스케이프해요.",
    "돌려받는 형식과 파라미터 이름은 함수 모듈 문서(SE37)에서 확인해요."
  ],
  chk: ["FREE_SELECTIONS_INIT / FREE_SELECTIONS_DIALOG의 정확한 파라미터 이름(kind, tables_tab, where_clauses 등)은 원문에 없어서 예제는 대략 모양이에요. SE37에서 확인해요."]
}
});
