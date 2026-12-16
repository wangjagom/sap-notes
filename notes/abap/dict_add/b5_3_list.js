// ===== 원본 전체 묶음 5: 화면·리스트 (3) 클래식 리스트, 스풀, 변환 루틴 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["클래식 리스트 (개요, 리스트 버퍼)","abenlist_overview.htm","list",0,"WRITE 같은 문장으로 만드는 글자 출력 화면이에요. 출력은 리스트 버퍼에 쌓였다가 리스트 다이나프로로 보여요(화면 리스트). 기본 리스트(sy-lsind 0) 위에 사용자 동작마다 세부 리스트가 20단계까지 쌓여요.","START-OF-SELECTION.\n  SELECT carrid, connid FROM spfli INTO TABLE @DATA(gt_spfli).\n  LOOP AT gt_spfli INTO DATA(gs_spfli).\n    WRITE / gs_spfli-carrid HOTSPOT.\n    HIDE gs_spfli-carrid.\n  ENDLOOP.\n\nAT LINE-SELECTION.          \" 세부 리스트 sy-lsind = 1, 2, ...\n  WRITE: / 'Level', sy-lsind, gs_spfli-carrid.",""],
["리스트 시스템 필드 (sy-lsind, sy-lisel ...)","abenlist_systemfields.htm","list",0,"리스트를 만들 때와 리스트 이벤트 뒤에 채워지는 시스템 필드예요. 지금 만드는 리스트 단계(sy-lsind), 사용자가 고른 줄 내용(sy-lisel), 줄 번호(sy-lilli) 등이 있어요.","AT LINE-SELECTION.\n  WRITE: / 'From level', sy-listi,\n         / 'Line',       sy-lilli,\n         / 'Text',       sy-lisel.\n  IF sy-lsind > 3.\n    sy-lsind = 1.    \" 1단계 리스트를 이 리스트로 바꿔요\n  ENDIF.",""],
["WRITE 출력 길이","abenwrite_output_length.htm","list",0,"WRITE로 값을 쓸 때 차지하는 칸 수(출력 길이)예요. 직접 주지 않으면 타입마다 정해진 길이를 써요. 리스트 버퍼에 쓰는 자리 수와 화면에 보이는 열 수를 함께 정해요.","DATA lv_i TYPE i VALUE 1234.\nDATA lv_d TYPE d VALUE '20261204'.\n\nWRITE / lv_i.          \" 길이 11, 오른쪽 맞춤\nWRITE / lv_d.          \" 길이 8 → 구분자가 들어가면 10이 필요해요\nWRITE /(10) lv_d.      \" 길이를 직접 줘요\nWRITE /(*) lv_i.       \" 값에 꼭 맞는 길이",""],
["WRITE 서식 옵션 (리스트)","abapwrite_int_options.htm","list",0,"WRITE 리스트 출력의 형식을 바꾸는 옵션이에요. 값 모양을 바꾸는 내부 서식(정렬, 소수, 통화, 날짜 모양, EDIT MASK)과 색·강조처럼 보이는 모양을 바꾸는 외부 서식(COLOR, HOTSPOT, INPUT ...)이 있어요.","WRITE: / ls_flight-price CURRENCY ls_flight-currency RIGHT-JUSTIFIED,\n         ls_flight-fldate DD/MM/YYYY,\n         ls_flight-seatsocc NO-ZERO COLOR COL_POSITIVE,\n         ls_flight-carrid USING NO EDIT MASK.",""],
["WRITE AS CHECKBOX · AS ICON · AS SYMBOL · AS LINE","abapwrite_list_elements.htm","list",0,"WRITE로 글자 대신 특별한 리스트 요소를 출력해요. 입력 가능한 체크박스, 아이콘, 기호, 선 요소예요. 서로 함께 쓸 수 없어요.","DATA lv_mark TYPE c LENGTH 1.\n\nLOOP AT lt_spfli INTO DATA(ls_spfli).\n  WRITE: / lv_mark AS CHECKBOX,\n           icon_green_light AS ICON,\n           ls_spfli-carrid.\nENDLOOP.",""],
["NEW-PAGE PRINT ON (스풀 리스트)","abapnew-page_print.htm","list",0,"이후 출력을 화면 리스트가 아니라 SAP 스풀 시스템의 스풀 리스트로 보내요. 페이지 단위로 스풀에 넘어가고, 스풀 요청 번호는 sy-spono에 들어가요. PRINT OFF로 닫아요.","DATA: ls_pri   TYPE pri_params,\n      lv_valid TYPE c LENGTH 1.\n\nCALL FUNCTION 'GET_PRINT_PARAMETERS'\n  EXPORTING no_dialog      = abap_false\n  IMPORTING out_parameters = ls_pri\n            valid          = lv_valid.\nIF lv_valid = abap_true.\n  NEW-PAGE PRINT ON PARAMETERS ls_pri NO DIALOG.\n  WRITE / 'Printed list'.\n  NEW-PAGE PRINT OFF.\nENDIF.",""],
["스풀 파라미터 (GET_PRINT_PARAMETERS)","abenprint_parameters.htm","list",0,"스풀 요청마다 정해야 하는 출력 장치, 부수, 페이지 형식 같은 값이에요. DDIC 구조 PRI_PARAMS(보관용은 ARC_PARAMS)에 담고, 반드시 함수 모듈 GET_PRINT_PARAMETERS로 만들어요.","CALL FUNCTION 'GET_PRINT_PARAMETERS'\n  EXPORTING destination    = 'LP01'\n            copies         = 1\n            immediately    = abap_false\n            no_dialog      = abap_true\n  IMPORTING out_parameters = ls_pri\n            valid          = lv_valid.",""],
["GET CURSOR (리스트)","abapget_cursor_list.htm","list",0,"리스트 이벤트 중에 커서가 놓인 출력 필드 이름이나 리스트 줄 번호를 알아내요. 값, 길이, 위치도 함께 받을 수 있어요.","AT LINE-SELECTION.\n  GET CURSOR FIELD DATA(lv_field) VALUE DATA(lv_value).\n  IF sy-subrc = 0 AND lv_field = 'LS_SPFLI-CARRID'.\n    WRITE: / 'Carrier', lv_value.\n  ENDIF.",""],
["SET CURSOR (리스트)","abapset_cursor_list.htm","list",0,"다음에 화면에 보일 리스트에서 커서를 놓을 자리를 정해요. 출력 필드와 줄, 줄만, 또는 열·줄 좌표로 정해요.","START-OF-SELECTION.\n  WRITE: / 'Carrier', lv_carrid INPUT ON.\n  SET CURSOR FIELD 'LV_CARRID' LINE 1.",""],
["CL_ABAP_LIST_UTILITIES","abencl_abap_list_utilities.htm","list",0,"클래식 리스트용 시스템 클래스예요. 출력 길이 계산, 리스트 버퍼 값 변환, 리스트에 필요한 열 수 계산 메서드가 있어서 동아시아 글자가 섞여도 열을 바르게 맞출 수 있어요.","DATA(lv_cols) = cl_abap_list_utilities=>dynamic_output_length( lv_text ).\nWRITE AT /(lv_cols) lv_text.",""],
["변환 루틴 (Conversion Exit)","abenconversion_exits.htm","ddic",0,"화면 필드와 ABAP 변수 사이, 그리고 WRITE 출력 때 기본 변환 대신 실행되는 변환이에요. 5글자 이름 CNVRT마다 CONVERSION_EXIT_CNVRT_INPUT과 _OUTPUT 함수 모듈 두 개로 만들어요. 대표 예는 ALPHA(앞 0 채우기)예요.","DATA lv_matnr TYPE c LENGTH 18 VALUE '123'.\n\nCALL FUNCTION 'CONVERSION_EXIT_ALPHA_INPUT'\n  EXPORTING input  = lv_matnr\n  IMPORTING output = lv_matnr.     \" '000000000000000123'\n\n\" 문자열 템플릿으로도 돼요\nDATA(lv_ext) = |{ lv_matnr ALPHA = OUT }|.   \" '123'",""],
["CL_DEMO_OUTPUT","abencl_demo_output.htm","list",0,"예제·테스트 프로그램에서 클래식 리스트 없이 데이터를 간단히 보여 주는 클래스예요. 인터널 테이블도 그대로 넘기면 표로 보여요. 운영 프로그램에는 쓰지 말아요.","SELECT carrid, carrname FROM scarr INTO TABLE @DATA(lt_scarr).\n\ncl_demo_output=>new( )->begin_section( `Carriers`\n  )->write_data( lt_scarr\n  )->display( ).\n\n\" 짧게\ncl_demo_output=>display( lt_scarr ).",""]
);

Object.assign(DETAIL, {
"클래식 리스트 (개요, 리스트 버퍼)": {
  lvl: "기본", pre: ["LEAVE TO LIST-PROCESSING", "AT LINE-SELECTION", "AT USER-COMMAND"],
  p: ["리스트 출력은 리스트 버퍼에 쓰여 리스트 다이나프로로 보이거나(화면 리스트), 페이지 단위로 SAP 스풀 시스템으로 가요(스풀 리스트, [[NEW-PAGE PRINT ON (스풀 리스트)]]).", "화면 순서를 부를 때마다 새 리스트 버퍼가 열려요. 버퍼 하나에는 기본 리스트(0)와 세부 리스트(1~20)까지 21개가 들어가요. 출력 문장은 sy-lsind 단계의 '지금 리스트'에 써요. 기본 리스트를 보여 주지 않으면 다른 단계도 만들 수 없어요.", "기본 리스트는 실행 프로그램에서 END-OF-SELECTION 뒤 자동으로 보이거나, 화면 처리 중 [[LEAVE TO LIST-PROCESSING]]으로 보여요. 한 번 보인 리스트는 닫혀서 더 쓸 수 없고, 읽거나([[READ LINE]]) 고칠([[MODIFY LINE]]) 수만 있어요.", "보인 리스트에서 [[AT LINE-SELECTION]], [[AT USER-COMMAND]] 같은 리스트 이벤트가 일어나면 이벤트 블록의 출력이 새 세부 리스트(한 단계 위)가 되고, 블록이 끝나면 자동으로 보여요. 아무것도 쓰지 않으면 이전 단계가 다시 보여요."],
  g: [
    ["리스트 문장 묶음", [
      ["만들기", "WRITE, ULINE, FORMAT, SET BLANK LINES, SKIP, NEW-LINE, BACK, POSITION, SET LEFT SCROLL-BOUNDARY, NEW-PAGE, RESERVE, HIDE, SET MARGIN, PRINT-CONTROL", ""],
      ["버퍼 다루기", "READ LINE, MODIFY LINE, SCROLL LIST, DESCRIBE LIST", "스풀 리스트에는 못 써요."],
      ["보여 주기", "LEAVE TO LIST-PROCESSING, LEAVE LIST-PROCESSING, WINDOW, SET PF-STATUS, SET TITLEBAR, SET CURSOR, GET CURSOR", ""],
      ["이벤트", "TOP-OF-PAGE, END-OF-PAGE, AT LINE-SELECTION, AT USER-COMMAND, (옛) AT PFnn, SET USER-COMMAND", ""]
    ], ["묶음", "문장", "참고"]],
    ["리스트 구조", [
      ["줄 폭", "최대 1023칸이에요. 지금 폭은 sy-linsz예요(LINE-SIZE).", ""],
      ["페이지", "리스트는 1쪽부터 시작하고, 쪽당 최대 60000줄이에요. 쪽당 줄 수는 sy-linct(0이면 최대)예요.", "LINE-COUNT"],
      ["리스트 커서", "출력 위치는 sy-colno(열)와 sy-linno(줄)예요. 지금 쪽은 sy-pagno예요.", ""],
      ["머리글·바닥글", "기본 리스트는 텍스트 요소의 표준 머리글(제목 + 열 머리글)이 붙어요. TOP-OF-PAGE로 줄을 더하고, 바닥글은 END-OF-PAGE에서만 써요. 머리글은 세로 스크롤해도 고정돼요.", ""]
    ], ["항목", "규칙", "참고"]],
    ["세부 리스트 스택 줄이기", [
      ["뒤로 (BACK)", "이전 리스트를 보이고 sy-lsind를 1 줄여요. 기본 리스트에서 누르면 화면 순서를 빠져나가요.", ""],
      ["sy-lsind에 값 넣기", "이벤트 블록에서 0 이상 지금보다 작은 값을 넣으면, 블록이 끝날 때 지금 리스트가 그 단계를 대신하고 그 위 단계는 지워져요.", "sy-lsind = 1."]
    ], ["방법", "결과", "예"]]
  ],
  n: [
    "원문은 운영 프로그램에서 클래식 리스트를 직접 쓰지 말라고 해요. 표 출력은 ALV(CL_SALV_TABLE 등), 간단한 글 출력은 텍스트 편집기·브라우저 컨트롤, 콘솔 출력은 출력 스트림(CL_DEMO_OUTPUT_STREAM)을 써요.",
    "리스트 이벤트 블록이 끝날 때마다 NEW-LINE이 자동으로 실행돼요. 리스트 이벤트 뒤에는 NEW-PAGE PRINT OFF도 자동으로 실행돼요.",
    "SET USER-COMMAND로 사용자 동작 없이 리스트 이벤트를 일으킬 수 있어요."
  ],
  src: [
    "abenabap_dynpro_list.htm",
    "abenabap_lists.htm",
    "abenlists_displayed.htm",
    "abenabap_lists_complex.htm",
    "abenabap_lists_interactive.htm"
  ]
},
"리스트 시스템 필드 (sy-lsind, sy-lisel ...)": {
  g: [
    ["리스트를 만들 때", [
      ["sy-pagno", "지금 리스트의 지금 쪽 번호(1부터)예요.", ""],
      ["sy-linno", "지금 쪽의 지금 줄 번호(1부터)예요.", ""],
      ["sy-colno", "리스트 커서의 열(1부터)이에요.", ""],
      ["sy-linct", "쪽당 줄 수예요. LINE-COUNT를 안 줬으면 0이에요.", ""],
      ["sy-linsz", "줄 폭이에요(LINE-SIZE).", ""],
      ["sy-title", "리스트 제목이에요(텍스트 요소 또는 SET TITLEBAR).", ""],
      ["sy-srows / sy-scols", "지금 창의 줄 수 / 열 수예요.", ""]
    ], ["필드", "뜻", "참고"]],
    ["리스트 이벤트 뒤", [
      ["sy-lsind", "지금 만드는 리스트 단계예요(기본 0, 세부 1~20). 프로그램에서 바꿀 수 있어요.", ""],
      ["sy-listi", "이벤트가 일어난(보이던) 리스트 단계예요.", ""],
      ["sy-lilli", "고른 줄의 리스트 안 절대 줄 번호예요.", ""],
      ["sy-lisel", "고른 줄의 내용이에요(앞 255자).", ""],
      ["sy-curow / sy-cucol", "창 안에서 커서의 줄(1부터) / 열(2부터)이에요.", ""],
      ["sy-cpage", "보이던 첫 쪽 번호예요.", ""],
      ["sy-staro / sy-staco", "보이던 첫 쪽의 첫 줄(머리글 포함) / 첫 열이에요.", ""],
      ["sy-ucomm", "이벤트를 일으킨 기능 코드예요.", ""],
      ["sy-pfkey", "보이는 리스트의 GUI 상태예요. 표준 리스트 상태면 STLI예요.", ""]
    ], ["필드", "뜻", "참고"]]
  ],
  n: [
    "리스트 이벤트에서 커서가 줄 위에 있으면 [[HIDE]]로 저장한 값이 그 줄 것으로 되살아난 뒤 위 필드들이 채워져요.",
    "READ LINE을 실행해도 이 필드들이 바뀌어요. 프로그램 SHOWLISY로 값 변화를 볼 수 있어요."
  ]
},
"WRITE 출력 길이": {
  p: [
    "출력 길이는 WRITE AT [/][pos][(len)]의 len으로 직접 주거나, 주지 않으면 아래 표의 기본 길이를 써요. len 자리에 *를 주면 값에 꼭 맞는 길이, **를 주면 타입에 필요한 최대 길이가 돼요.",
    "출력 길이가 값의 모양보다 짧으면 잘려요. 숫자는 앞에 *가 붙어 잘렸다고 알리고, 글자는 오른쪽이 잘려요. 리스트에 실제로 보이는 열 수는 리스트 버퍼 자리 수와 다를 수 있어요(넓은 글자)."
  ],
  g: [
    ["기본 출력 길이", [
      ["b / s / i / int8", "3 / 5 / 11 / 20", "s는 5자리 음수의 부호 자리가 모자라요."],
      ["p", "2 × 길이 (+1 소수점이 있으면)", "소수 자리가 많으면 모자랄 수 있어요."],
      ["decfloat16 / decfloat34 / f", "24 / 46 / 24", ""],
      ["c / n", "변수 길이, 최대 255", ""],
      ["string, 글자 리터럴", "리스트에 필요한 열 수만큼이에요.", "뒤 공백은 잘려요."],
      ["x / xstring", "2 × 길이(최대 255) / 2 × 바이트 수", ""],
      ["d / t / utclong", "8 / 6 / 30", "d, t는 구분자를 넣을 자리가 모자라요."],
      ["열거형", "30 (값 이름으로 출력)", ""]
    ], ["타입", "길이", "참고"]]
  ],
  n: [
    "DDIC 타입을 참조한 변수는 Domain에 정한 출력 길이를 써요(STRING, SSTRING, RAWSTRING 제외).",
    "열을 정확히 맞추려면 [[CL_ABAP_LIST_UTILITIES]]로 필요한 길이를 계산해요."
  ]
},
"WRITE 서식 옵션 (리스트)": {
  src: ["abapwrite_ext_options.htm"],
  p: [
    "내부 서식 옵션은 [[WRITE TO]]의 서식 옵션과 같아요. 다만 리스트에서는 출력 길이에 맞춰 결과를 조정해요. 변환 루틴이 실행되면 다른 내부 서식 옵션은 무시돼요.",
    "외부 서식 옵션은 [[FORMAT]]과 뜻이 같지만, 그 WRITE 한 번, 그 속성 하나에만 적용돼요. 앞뒤 출력과 사이 공백은 FORMAT 설정을 따라요."
  ],
  g: [
    ["내부 서식 (값 모양)", [
      ["LEFT-JUSTIFIED / CENTERED / RIGHT-JUSTIFIED", "출력 칸 안에서 정렬해요.", ""],
      ["EXPONENT exp", "f 타입의 지수를 정해요.", ""],
      ["NO-GROUPING / NO-SIGN / NO-ZERO", "천 단위 구분 없음 / 부호 없음 / 0이면 빈칸이에요.", ""],
      ["CURRENCY cur / UNIT unit", "통화·단위에 맞는 소수 자리로 써요.", ""],
      ["DECIMALS dec / ROUND scale", "소수 자리 수 / 10의 거듭제곱으로 나눠 반올림해요.", ""],
      ["ENVIRONMENT TIME FORMAT / TIME ZONE tz", "시각 형식을 사용자 설정으로 / 타임스탬프를 시간대로 바꿔 써요.", ""],
      ["STYLE stl", "decfloat 출력 스타일을 정해요.", ""],
      ["USING NO EDIT MASK / EDIT MASK mask", "변환 루틴을 끄거나, 편집 마스크(또는 ==CNVRT 변환 루틴)를 써요.", "USING EDIT MASK '__:__'"],
      ["DD/MM/YY, MM/DD/YYYY, YYMMDD ...", "날짜 모양을 정해요.", ""]
    ], ["옵션", "하는 일", "예"]],
    ["외부 서식 (보이는 모양)", [
      ["COLOR {col [ON] | OFF | = n}", "배경색이에요.", "COLOR COL_NEGATIVE"],
      ["INTENSIFIED / INVERSE", "강조 / 반전이에요.", ""],
      ["HOTSPOT", "한 번 클릭으로 줄 선택 이벤트가 일어나요.", ""],
      ["INPUT", "입력 가능한 칸으로 만들어요.", ""],
      ["FRAMES", "-와 |를 선 요소로 바꿀지 정해요.", "FRAMES OFF"],
      ["RESET", "모든 외부 서식을 기본으로 되돌려요.", ""],
      ["... = flag", "ON/OFF 대신 변수 값으로 정해요.", "INTENSIFIED = lv_flag"]
    ], ["옵션", "하는 일", "예"]],
    ["출력 길이 * / **와 함께 쓸 때", [
      ["NO-SIGN, CURRENCY, DECIMALS, ROUND, UNIT", "먼저 적용한 결과로 길이를 정해요.", ""],
      ["USING EDIT MASK + *", "리스트에 필요한 정확한 길이를 써요.", ""],
      ["USING EDIT MASK + **", "마스크 길이의 두 배를 써요.", ""],
      ["DD/MM/YY 등 + * / **", "마스크 길이(6, 8, 10)를 써요.", ""]
    ], ["조합", "규칙", "참고"]]
  ]
},
"WRITE AS CHECKBOX · AS ICON · AS SYMBOL · AS LINE": {
  src: ["abenwrite_lines.htm"],
  g: [
    ["리스트 요소", [
      ["AS CHECKBOX", "길이 1 글자형 변수를 입력 가능한 체크박스로 써요. 첫 글자가 X/x면 체크돼요. 사용자가 바꾼 값은 리스트 버퍼에 저장돼 READ LINE ... FIELD VALUE로 읽어요. 출력 길이(len)는 줄 수 없고, INPUT, NO-GAP, UNDER 외 서식은 무시돼요.", "WRITE lv_mark AS CHECKBOX."],
      ["AS ICON", "타입 풀 ICON의 상수(내부 ID)를 아이콘으로 써요. 아이콘이 아닌 값이면 공백이에요. 스풀에 맞지 않는 아이콘도 있어요.", "WRITE icon_green_light AS ICON."],
      ["AS SYMBOL", "타입 풀 SYM의 상수를 기호로 써요.", "WRITE sym_phone AS SYMBOL."],
      ["AS LINE", "타입 풀 LINE의 상수를 모서리·십자 같은 선 요소로 써요.", "WRITE line_top_left_corner AS LINE."]
    ], ["옵션", "하는 일", "예"]],
    ["자동 선 요소 (WRITE, Lines)", [
      ["-와 |", "가로·세로로 붙어 보이면 이어진 선 요소(모서리, T, 십자)로 바뀌어요. 혼자 있는 |도 세로선이 돼요.", ""],
      ["sy-uline", "출력하면 ULINE처럼 가로선이 돼요.", "WRITE / sy-uline(40)."],
      ["FRAMES OFF", "자동 바꾸기를 꺼요.", ""]
    ], ["입력", "결과", "참고"]]
  ],
  n: [
    "체크박스만 있는 빈 줄은 [[SET BLANK LINES]] ON을 먼저 실행해야 보여요. INPUT OFF를 같이 주면 읽기 전용 체크박스가 돼요.",
    "글자 맨 앞에 @아이콘ID@가 있으면 AS ICON 없이도 아이콘으로 보여요. 원치 않는 아이콘이 나올 수 있으니 주의해요. 아이콘 목록은 프로그램 SHOWICON, 기호는 SHOWSYMB로 봐요.",
    "자동 선 요소로 쓸 변수에는 -, |와 공백만 넣어요."
  ],
  chk: ["AS LINE의 상수 예(line_top_left_corner)는 타입 풀 LINE에서 이름을 확인해요."]
},
"NEW-PAGE PRINT ON (스풀 리스트)": {
  src: ["abenprint.htm", "abenprint_on_off.htm", "abenprint_spool.htm", "abenprint_control.htm", "abenprint_screen.htm"],
  p: [
    "스풀 리스트는 리스트 버퍼에 남지 않고 페이지마다 스풀 시스템으로 넘어가요. 그래서 아주 커질 수 있지만, 앞 페이지를 다시 참조할 수는 없어요. 스풀 요청의 리스트는 스풀에 저장하거나, 인쇄하거나, ArchiveLink로 보관해요.",
    "스풀은 NEW-PAGE PRINT ON, 셀렉션 스크린의 실행+인쇄, [[SUBMIT]] ... TO SAP-SPOOL, 백그라운드 작업(VIA JOB + TO SAP-SPOOL)으로 켜져요. 프로그램 시작부터 켜진 스풀은 그 프로그램 안에서 끌 수 없고, 백그라운드에서는 항상 켜져 있어요. NEW-PAGE PRINT ON으로 켠 것만 PRINT OFF로 꺼요.",
    "스풀 리스트 단계는 20개까지 쌓여요. 단계마다 스풀 요청이 하나이고, 그 단계의 첫 출력이 요청을 열어 번호를 sy-spono에 넣어요. NEW-PAGE PRINT ON으로 만든 단계 위에 다시 NEW-PAGE PRINT ON으로 단계를 쌓을 수는 없어요."
  ],
  g: [
    ["추가 옵션", [
      ["PRINT ON", "새 스풀 리스트 단계를 열어요. 화면 리스트를 만드는 중이면 그 위에 쌓여요.", ""],
      ["... NEW-SECTION", "이미 PRINT ON 중일 때 예외 대신, 파라미터가 같고 PRNEW가 비었으면 지금 요청에 이어 쓰고, 다르면 지금 요청을 닫고 새로 열어요.", "NEW-SECTION 없이 겹치면 CX_SY_NESTED_PRINT_ON"],
      ["PARAMETERS pri_params", "PRI_PARAMS 구조로 스풀 파라미터를 줘요.", ""],
      ["ARCHIVE PARAMETERS arc_params", "pri_params에 보관이 켜져 있으면 ARC_PARAMS로 보관 파라미터를 줘요.", ""],
      ["NO DIALOG", "기본 스풀 대화 상자를 띄우지 않아요. 꼭 함께 써요.", ""],
      ["PRINT OFF", "PRINT ON으로 연 스풀 리스트를 닫아요.", ""]
    ], ["옵션", "하는 일", "참고"]],
    ["스풀 제어와 화면 리스트 인쇄", [
      ["SET MARGIN", "스풀 리스트의 위·왼쪽 여백을 정해요.", ""],
      ["PRINT-CONTROL INDEX-LINE 등", "광학 보관용 서식 정보를 스풀에 써요. 프린터 제어 명령을 쓰는 형태는 옛 문법이에요.", ""],
      ["화면 리스트의 인쇄 기능", "다 만든 화면 리스트를 스풀로 바꿔요. 머리글·쪽 번호가 맞지 않고 넓은 리스트는 잘려서 테스트용으로만 써요.", ""]
    ], ["항목", "내용", "참고"]]
  ],
  n: [
    "PRINT ON은 프로그램이 끝나거나 화면 순서를 떠나기 전에 꼭 PRINT OFF로 닫아요.",
    "기본 스풀 대화 상자를 쓰면 뒤로가기가 동작하지 않고 취소 때 파라미터가 엉킬 수 있어요. GET_PRINT_PARAMETERS로 대화 상자를 먼저 띄우고 PRINT ON ... NO DIALOG를 써요. 파라미터 없이 NO DIALOG만 쓰면 문법 경고가 나요.",
    "PRINT ON 외의 옛 스풀 추가 옵션(DESTINATION, COPIES 등 직접 지정)은 쓰지 말아요.",
    "양식(form) 출력은 스풀 리스트 대신 Adobe Forms, Smart Forms 같은 별도 기술을 써요."
  ]
},
"스풀 파라미터 (GET_PRINT_PARAMETERS)": {
  src: ["abenprint_parameters_window.htm", "abenprint_parameters_function.htm", "abenprint_parameters_overview.htm"],
  p: [
    "PRI_PARAMS와 ARC_PARAMS는 프로그램에서 직접 고치면 안 돼요. 직접 고친 구조를 NEW-PAGE PRINT ON이나 SUBMIT TO SAP-SPOOL에 넘기면 런타임 오류가 나요. 항상 GET_PRINT_PARAMETERS로 만들어요.",
    "GET_PRINT_PARAMETERS는 넘긴 값을 기본값으로 쓰고 나머지는 사용자 마스터 등에서 채워서 완전한(또는 빈) 파라미터 묶음을 돌려줘요. 기본으로 스풀 대화 상자를 띄우고, NO_DIALOG = 'X'면 띄우지 않아요.",
    "실행+인쇄나 화면 리스트 인쇄처럼 대화 상자가 자동으로 뜨는 경우에는 SET_PRINT_PARAMETERS로 기본값을 정해 둬요. INITIALIZATION에서 부르는 것이 좋아요."
  ],
  g: [
    ["주요 입력 파라미터 (→ PRI_PARAMS 성분)", [
      ["DESTINATION (PDEST)", "출력 장치(프린터, 팩스)예요.", ""],
      ["COPIES (PRCOP)", "부수예요. 기본 1.", ""],
      ["IMMEDIATELY (PRIMM)", "X 바로 인쇄, 공백 나중에 직접 인쇄예요.", ""],
      ["LAYOUT (PAART)", "페이지 형식이에요.", ""],
      ["LINE_COUNT (LINCT) / LINE_SIZE (LINSZ)", "쪽당 줄 수 / 줄 폭이에요.", ""],
      ["LIST_NAME (PLIST) / LIST_TEXT (PRTXT)", "스풀 요청 이름 / 설명이에요.", ""],
      ["EXPIRATION (PEXPI)", "보관 일수예요. 기본 8일.", ""],
      ["NEW_LIST_ID (PRNEW)", "X면 새 스풀 요청을 만들어요(기본).", ""],
      ["RELEASE (PRREL)", "X면 인쇄 뒤 바로 지워요.", ""],
      ["ARCHIVE_MODE (ARMOD)", "1 인쇄만, 2 보관만, 3 인쇄+보관이에요.", ""],
      ["IN_PARAMETERS", "PRI_PARAMS 전체를 넘겨요. 따로 준 값이 우선해요.", ""]
    ], ["파라미터", "뜻", "참고"]],
    ["제어 파라미터", [
      ["NO_DIALOG", "X면 대화 상자를 띄우지 않아요.", ""],
      ["MODE = PARAMS", "기본이에요. 사용자가 인쇄나 취소를 골라요.", ""],
      ["MODE = PARAMSEL", "PARAMS와 같고 선택 표지(cover page) 체크박스가 더 있어요.", ""],
      ["MODE = BATCH", "백그라운드 요청용이에요. REPORT에 프로그램 이름을 줘요.", ""],
      ["MODE = CURRENT / DEFVALS / DISPLAY", "지금 스풀 값 / 기본값 / 보기만 해요.", ""]
    ], ["파라미터", "뜻", "참고"]],
    ["출력 파라미터", [
      ["OUT_PARAMETERS / OUT_ARCHIVE_PARAMETERS", "완전하거나 빈 PRI_PARAMS / ARC_PARAMS예요.", ""],
      ["VALID", "X면 인쇄·보관할 수 있어요. 대화 상자에서 취소하면 공백이에요.", "꼭 검사해요."],
      ["VALID_FOR_SPOOL_CREATION", "X면 스풀 요청은 만들 수 있어요(인쇄 보장은 아님).", ""]
    ], ["파라미터", "뜻", "참고"]]
  ],
  n: [
    "GET_PRINT_PARAMETERS는 대화 상자만큼 엄격하게 일관성을 검사하지 않아요. 예를 들어 잘못된 DESTINATION이면 LP01로 바꾸고 IMMEDIATELY를 지워요.",
    "여러 번 이어 불러서, 처음에는 대화 상자로 받고 나중에 일부 값만 바꿀 수 있어요."
  ]
},
"GET CURSOR (리스트)": {
  src: ["abapget_cursor_list_field.htm", "abapget_cursor_list_line.htm"],
  g: [
    ["모양", [
      ["GET CURSOR FIELD field [field_properties].", "커서가 놓인 출력 필드의 이름을 받아요. 전역 변수 이름만 알 수 있고, 리터럴이나 안 보이는 변수면 field가 초기화돼요. 필드 심볼로 쓴 출력이면 원래 변수 이름이 나와요.", ""],
      ["GET CURSOR LINE line [line_properties].", "커서가 놓인 리스트 줄 번호(i)를 받아요.", ""]
    ], ["모양", "하는 일", "참고"]],
    ["field_properties / line_properties", [
      ["VALUE val", "출력 영역(또는 줄 전체)의 서식된 내용을 받아요.", ""],
      ["LENGTH len", "출력 영역 길이(LINE이면 줄 폭)를 받아요.", ""],
      ["[DISPLAY] OFFSET off", "보이는 영역 안 커서 위치예요(0부터).", ""],
      ["MEMORY OFFSET off", "리스트 버퍼 안 글자 위치예요. 잘린 표시(< >) 위면 가려진 글자 위치예요.", ""],
      ["LINE lin (FIELD일 때)", "줄 번호도 같이 받아요.", ""]
    ], ["옵션", "받는 값", "참고"]],
    ["sy-subrc", [
      ["0", "커서가 필드나 줄 위에 있어요.", ""],
      ["4", "커서가 필드나 줄 위에 없어요.", ""]
    ], ["값", "뜻", "참고"]]
  ],
  n: [
    "구조체 일부를 오프셋·길이로 출력한 곳이면, 구조 전체를 덮으면 구조 이름이, 일부면 그 부분이 시작하는 성분 이름이 나와요.",
    "일반 화면에서 쓰는 형태는 [[GET CURSOR]]를 봐요."
  ]
},
"SET CURSOR (리스트)": {
  g: [
    ["모양", [
      ["FIELD field LINE line [[DISPLAY|MEMORY] OFFSET off]", "line번 줄에서 이름이 field인 출력 영역에 커서를 둬요. 그 줄에 여러 번 나오면 첫 영역이에요. OFFSET이 없으면 영역 첫 열이에요.", "SET CURSOR FIELD 'LV_CARRID' LINE 3."],
      ["LINE line [[DISPLAY|MEMORY] OFFSET off]", "줄과 그 줄 안 위치로 커서를 둬요.", ""],
      ["col lin", "창 안의 열·줄 좌표로 둬요.", ""],
      ["DISPLAY OFFSET / MEMORY OFFSET", "보이는 열 기준 / 리스트 버퍼 글자 기준이에요.", ""]
    ], ["모양", "하는 일", "예"]]
  ],
  n: [
    "다음에 보일 리스트(지금 리스트, 또는 세부 리스트를 안 만들었으면 이전 리스트)에 적용돼요. 위치가 보이는 영역 밖이거나 선 요소면 무시돼요.",
    "SET CURSOR가 없으면 첫 입력 가능 필드나 명령 필드에 커서가 가요. 입력 가능한 영역이 아니면 커서 대신 영역 전체가 선택돼 보여요.",
    "일반 화면에서 쓰는 형태는 [[SET CURSOR]]를 봐요."
  ]
},
"CL_ABAP_LIST_UTILITIES": {
  g: [
    ["주요 메서드", [
      ["DYNAMIC_OUTPUT_LENGTH", "값을 리스트에 보이는 데 필요한 열 수를 돌려줘요.", ""],
      ["MEMORY_TO_DISPLAY / DISPLAY_OFFSET", "리스트 버퍼 위치와 보이는 열 위치를 바꿔 계산해요.", ""],
      ["리스트 버퍼 값 변환", "READ LINE으로 읽은 서식된 값을 원래 타입 값으로 바꿀 때 써요.", ""]
    ], ["메서드", "하는 일", "참고"]]
  ],
  n: ["원문은 클래스의 용도만 짧게 설명해요. 메서드 이름과 파라미터는 SE24에서 확인해요."],
  chk: ["메서드 이름(DYNAMIC_OUTPUT_LENGTH 등)은 원문에 없어요. 서버의 CL_ABAP_LIST_UTILITIES 정의에서 확인이 필요해요."]
},
"변환 루틴 (Conversion Exit)": {
  p: [
    "변환 루틴은 DDIC Domain의 속성, Screen Painter 화면 필드 속성, WRITE ... USING EDIT MASK '==CNVRT'로 붙여요.",
    "화면 필드가 변환 루틴이 있는 Domain을 참조하거나 속성에 직접 붙어 있으면, 화면 → ABAP 때 INPUT, ABAP → 화면 때 OUTPUT 루틴이 자동으로 돌아요. ABAP 변수가 그런 Domain을 참조하면 [[WRITE]]와 [[WRITE TO]]가 기본으로 OUTPUT 루틴을 써요. USING [NO] EDIT MASK로 바꿀 수 있어요.",
    "셀렉션 스크린 필드([[PARAMETERS]], [[SELECT-OPTIONS]])와 SUBMIT으로 넘긴 값에도 변환 루틴이 돌아요."
  ],
  g: [
    ["함수 모듈 규칙", [
      ["CONVERSION_EXIT_CNVRT_INPUT", "보이는 형식 → ABAP 내부 형식이에요.", "ALPHA: '123' → '0000000123'"],
      ["CONVERSION_EXIT_CNVRT_OUTPUT", "ABAP 내부 형식 → 보이는 형식이에요.", "ALPHA: '0000000123' → '123'"],
      ["함수 그룹", "두 함수 모듈을 같은 함수 그룹에 두고, 그 그룹에는 다른 함수 모듈을 넣지 않아요.", ""],
      ["필수 파라미터", "입력 INPUT, 출력 OUTPUT이에요. INPUT 루틴의 INPUT, OUTPUT 루틴의 OUTPUT은 제네릭 타입으로 둬요.", ""],
      ["REFVAL (선택)", "CURR·QUAN 화면 필드면 참조 필드(CUKY·UNIT) 값이 자동으로 들어가요. WRITE USING EDIT MASK에서는 안 채워져요.", ""]
    ], ["항목", "규칙", "예"]],
    ["자주 쓰는 변환 루틴", [
      ["ALPHA", "숫자만 있으면 앞을 0으로 채우고(INPUT), 앞 0을 지워요(OUTPUT).", "문자열 템플릿 ALPHA = IN / OUT"],
      ["MATN1", "자재 번호 변환이에요.", ""],
      ["CUNIT", "단위의 내부·외부(언어별) 표기를 바꿔요.", ""]
    ], ["이름", "하는 일", "참고"]]
  ],
  n: [
    "변환 루틴 안에서는 프로그램 흐름을 끊거나 SAP LUW를 끝내는 문장을 쓸 수 없어요. OUTPUT 루틴에서는 종료 메시지(A)만, INPUT 루틴에서는 종료·오류 메시지 등 일부만 허용돼요.",
    "WRITE의 다른 서식 옵션은 변환 루틴이 실행되면 무시돼요."
  ],
  chk: ["INPUT 루틴에서 허용되는 메시지 종류 목록이 원문 뒷부분에 있어요(종료, 오류 ... ). MATN1, CUNIT은 원문 밖 일반 지식이라 서버에서 확인해요."]
},
"CL_DEMO_OUTPUT": {
  g: [
    ["주요 메서드", [
      ["BEGIN_SECTION / NEXT_SECTION / END_SECTION", "제목을 만들고 제목 단계를 열고 닫아요.", ""],
      ["WRITE_DATA", "어떤 ABAP 데이터든(구조, 테이블 포함) 출력 스트림에 써요.", "write_data( lt_scarr )"],
      ["WRITE_TEXT / WRITE_XML / WRITE_JSON / WRITE_HTML", "글자, XML, JSON, HTML을 서식 있게 써요.", ""],
      ["WRITE", "데이터와 고정폭 글자를 모두 받는 일반 메서드예요.", ""],
      ["LINE", "가로선을 그어요.", ""],
      ["DISPLAY", "지금 스트림을 닫고 새로 열어요. SAP GUI가 있으면 창에 보여요. 데이터를 바로 넘길 수도 있어요.", "cl_demo_output=>display( lt_scarr )."],
      ["DISPLAY_... (정적만)", "WRITE_...처럼 쓰고 바로 보여 줘요.", ""],
      ["GET", "DISPLAY처럼 닫지만 보여 주지 않고 서식된 결과를 문자열로 돌려줘요.", ""],
      ["NEW( mode ) / SET_MODE", "인스턴스를 만들거나(정적 메서드용) 출력 형식(HTML 기본, TEXT, JSON, XML)을 정해요.", ""]
    ], ["메서드", "하는 일", "예"]]
  ],
  n: [
    "운영 프로그램에서는 쓰면 안 돼요. 예제, 로컬 테스트, 잠깐의 확인용이에요.",
    "인스턴스 메서드는 자기 참조(me)를 돌려줘서 이어 부를 수 있어요(메서드 체이닝). 인터페이스 IF_DEMO_OUTPUT으로도 써요.",
    "ADT의 ABAP 콘솔과 연결돼서, IF_OO_ADT_CLASSRUN 클래스나 F9로 실행한 프로그램의 출력이 콘솔에 보여요. 간단한 입력용 CL_DEMO_INPUT도 있지만 셀렉션 스크린만큼 강하지 않아요.",
    "내부적으로 CL_DEMO_OUTPUT_STREAM이 데이터를 XML로 모으고, 처리 클래스가 HTML·텍스트·JSON으로 바꿔요."
  ]
}
});
