// 묶음 5 원문 페이지 연결: 기존 항목에 하위 원문 페이지 링크를 달고, 빠진 옵션만 덧붙여요(기존 내용은 바꾸지 않아요).
(function(){
const S = {
"GET CURSOR": ["abapget_cursor_field.htm"],
"SELECTION-SCREEN, BEGIN OF (화면)": ["abapselection-screen_normal.htm"],
"SELECTION-SCREEN": ["abapselection-screen_layout.htm"],
"SELECTION-SCREEN INCLUDE": [
"abapselection-screen_include_param.htm",
"abapselection-screen_include_selop.htm",
"abapselection-screen_include_comnt.htm",
"abapselection-screen_include_pushb.htm",
"abapselection-screen_include_block.htm"
],
"PARAMETERS": ["abapparameters_type.htm", "abapparameters_screen.htm", "abapparameters_value.htm"],
"SELECT-OPTIONS": ["abapselect-options_for.htm", "abapselect-options_screen.htm", "abapselect-options_value.htm"],
"WRITE": ["abapwrite_skip.htm"],
"NEW-PAGE": ["abapnew-page_options.htm"],
"READ LINE": ["abapread_line_result.htm"],
"MODIFY LINE": ["abapmodify_line_modification.htm"],
"SCROLL": ["abapscroll_list_horizontal.htm", "abapscroll_list_vertical.htm"],
"DESCRIBE LIST": ["abapdescribe_list_page_properties.htm"],
"SET PF-STATUS": ["abapset_pf-status_list.htm"],
"SET TITLEBAR": ["abapset_titlebar_list.htm"],
"AT LINE-SELECTION": ["abapat_list_event.htm"],
"AT USER-COMMAND": ["abapat_list_event.htm"]
};
Object.keys(S).forEach(k => { if (DETAIL[k]) DETAIL[k].src = Array.from(new Set((DETAIL[k].src || []).concat(S[k]))); else console.warn('no DETAIL', k); });

// 빠진 옵션 덧붙이기
const G = (k, g) => { if (DETAIL[k] && DETAIL[k].g) DETAIL[k].g.push(g); };
const N = (k, t) => { if (DETAIL[k]) (DETAIL[k].n = DETAIL[k].n || []).push(t); };

G("SELECT-OPTIONS", ["더 있는 옵션 (원본 전체)", [
  ["FOR (name)", "low·high를 c 45로 만들고, 실행 중 name에 든 DDIC 성분대로 길이·F1·F4를 보여 줘요.", ""],
  ["VISIBLE LENGTH vlen", "입력 칸의 보이는 길이를 줄여요.", ""],
  ["DEFAULT val1 [TO val2] [OPTION opt] [SIGN sgn]", "첫 줄의 low, high, option, sign 시작값을 정해요. option은 TO가 없으면 eq·ne·ge·gt·le·lt·cp·np, 있으면 bt·nb예요. sign은 i·e예요.", "DEFAULT 'AA' TO 'LH' OPTION nb SIGN i"],
  ["NO DATABASE SELECTION", "논리 DB의 동적 선택으로 값이 넘어가지 않게 해요(옛 기술).", ""],
  ["SELECT_OPTIONS_RESTRICT", "화면을 보내기 전에 고를 수 있는 선택 옵션을 줄이고 E(제외)를 막는 함수 모듈이에요.", ""]
], ["옵션", "하는 일", "예"]]);
N("SELECT-OPTIONS", "선택 테이블은 헤더 줄이 있는 표준 테이블이에요. 헤더 줄은 읽지도 바꾸지도 말고, 따로 작업 영역이나 필드 심볼로 다뤄요.");
N("SELECT-OPTIONS", "선택 옵션 CP·NP는 첫 칸에 * 또는 +가 있어야 해요. *나 +를 입력하면 자동으로 CP가 돼요. 아이콘이 초록이면 I, 빨강이면 E예요.");

G("AT SELECTION-SCREEN", ["더 있는 이벤트 (원본 전체)", [
  ["ON END OF selcrit", "여러 값 입력 창에서 선택 테이블 전체가 넘어온 뒤예요. ON selcrit는 줄마다 일어나요.", ""],
  ["ON EXIT-COMMAND", "뒤로·종료·취소를 누르면 이것만 일어나요. 정리 작업을 해요.", ""],
  ["ON HELP-REQUEST | VALUE-REQUEST FOR selcrit-low | selcrit-high", "선택 기준은 아래·위 칸을 따로 지정해요.", ""]
], ["추가", "언제", "참고"]]);
N("AT SELECTION-SCREEN", "이벤트 순서와 처리가 끝나는 경우는 [[셀렉션 스크린 처리 (이벤트 순서)]]를 봐요.");

G("SELECTION-SCREEN, BEGIN OF (화면)", ["TITLE과 AS WINDOW 자세히", [
  ["TITLE title", "8자 이하 이름이면 c 70 전역 변수가 생기고, TEXT-idf면 텍스트 심볼을 써요. 없으면 프로그램 제목이에요.", "TITLE TEXT-t01"],
  ["AS WINDOW", "CALL SELECTION-SCREEN ... STARTING AT으로 모달 대화 상자로 띄워요. 경고·오류 메시지도 대화 상자로 보여요.", ""],
  ["AS SUBSCREEN [NO INTERVALS] [NESTING LEVEL n]", "서브스크린으로 만들어요.", "SELECTION-SCREEN, AS SUBSCREEN 항목"]
], ["옵션", "하는 일", "예"]]);

G("SELECTION-SCREEN INCLUDE", ["하위 형태 (원본 전체)", [
  ["INCLUDE PARAMETERS para [OBLIGATORY [OFF]] [MODIF ID m]", "앞 셀렉션 스크린의 파라미터를 다시 보여 줘요. OFF로 원래의 OBLIGATORY를 끌 수 있어요.", ""],
  ["INCLUDE SELECT-OPTIONS selcrit [OBLIGATORY [OFF]] [NO INTERVALS [OFF]] [NO-EXTENSION [OFF]] [MODIF ID m]", "선택 기준을 다시 보여 줘요.", ""],
  ["INCLUDE COMMENT [/][pos](len) text [FOR FIELD sel] [MODIF ID m]", "앞에서 이름으로 만든 COMMENT를 다시 써요. 텍스트 심볼은 안 돼요.", ""],
  ["INCLUDE PUSHBUTTON [/][pos](len) text [USER-COMMAND fcode] [MODIF ID m]", "앞에서 만든 버튼을 다시 써요. USER-COMMAND가 없으면 원래 기능 코드예요.", ""],
  ["INCLUDE BLOCKS block", "앞에서 만든 블록(탭 블록 포함)을 같은 구조로 다시 만들어요.", ""],
  ["... ID id", "논리 DB 셀렉션 include에서만 써요.", ""]
], ["모양", "하는 일", "참고"]]);

G("NEW-PAGE", ["page_options 자세히", [
  ["WITH-TITLE | NO-TITLE", "표준 제목을 켜고 꺼요. 기본: 기본 리스트 켬, 세부 리스트 끔.", ""],
  ["WITH-HEADING | NO-HEADING", "열 머리글을 켜고 꺼요. 기본은 위와 같아요.", ""],
  ["LINE-COUNT n", "이후 쪽의 줄 수를 정하고 sy-linct에 넣어요. 0 이하나 60000 초과면 60000이에요.", ""],
  ["LINE-SIZE n", "줄 폭을 정하고 sy-linsz에 넣어요. 0이나 1023 초과면 창 폭 기준 기본값이에요. 아직 출력이 없는 단계에서만 효과가 있어요.", ""],
  ["NO-TOPOFPAGE", "다음 NEW-PAGE까지 TOP-OF-PAGE를 일으키지 않아요.", ""],
  ["PRINT ON ... / PRINT OFF", "스풀 리스트를 열고 닫아요.", "NEW-PAGE PRINT ON (스풀 리스트) 항목"]
], ["옵션", "하는 일", "참고"]]);
N("NEW-PAGE", "화면 리스트와 스풀 리스트에서는 LINE-COUNT를 정하지 않는 것이 좋아요. 고정 쪽 길이는 양식 같은 리스트에서만 써요.");

G("READ LINE", ["result 자세히", [
  ["LINE VALUE INTO wa", "리스트 버퍼 줄 전체의 서식된 내용을 wa에 넣어요.", ""],
  ["FIELD VALUE dobj1 [INTO wa1] ...", "줄에 출력된 변수의 출력 영역을 그 변수(또는 wa)에 넣어요. 같은 이름이 여러 번 있으면 첫 번째만, 없으면 무시해요.", ""],
  ["변환", "c 타입 원본처럼 변환해요. 변환 루틴은 돌지 않아요. 구분자가 든 숫자는 문제가 될 수 있어서 입력 칸(체크박스 등) 읽기에 주로 쓰고, 다른 값은 HIDE로 저장해요.", ""]
], ["옵션", "하는 일", "참고"]]);

G("MODIFY LINE", ["source 자세히", [
  ["LINE VALUE FROM wa", "줄 전체를 wa 내용으로 덮어써요.", ""],
  ["FIELD VALUE dobj1 [FROM wa1] ...", "출력 영역을 지금 값(또는 wa)으로 바꿔요. 길면 잘리고 짧으면 오른쪽을 공백으로 채워요. LINE VALUE보다 우선해요.", ""],
  ["LINE FORMAT / FIELD FORMAT dobj ...", "FORMAT의 옵션으로 줄 전체 / 출력 영역의 모양을 바꿔요. FRAMES는 못 써요. FIELD FORMAT이 우선해요.", ""],
  ["처리 순서", "먼저 줄을 sy-lisel 내용으로 덮은 뒤 위 옵션을 적용해요.", ""]
], ["옵션", "하는 일", "참고"]]);

G("SCROLL", ["가로·세로 옵션 자세히", [
  ["TO COLUMN col", "화면의 첫 열을 col로 정해요. 줄 폭을 넘으면 줄 폭으로 하고 sy-subrc 4예요.", ""],
  ["LEFT | RIGHT [BY n PLACES]", "맨 왼쪽(1) / 맨 오른쪽, 또는 sy-staco에서 n칸 이동해요. 범위를 넘으면 sy-subrc 4예요.", ""],
  ["TO FIRST PAGE | LAST PAGE | PAGE pag [LINE lin]", "맨 위에 보일 쪽(과 머리글 아래 첫 줄)을 정해요.", ""],
  ["FORWARD | BACKWARD [n PAGES]", "창 높이(sy-srows)만큼, 또는 n쪽 이동해요.", ""]
], ["옵션", "하는 일", "참고"]]);

G("DESCRIBE LIST", ["page_properties (DESCRIBE LIST PAGE p ...)", [
  ["LINE-SIZE / LINE-COUNT", "쪽의 줄 폭 / 쪽 길이를 받아요.", ""],
  ["LINES", "그 쪽에 출력된 줄 수(머리글·바닥글 포함)를 받아요.", ""],
  ["FIRST-LINE", "그 쪽 첫 줄의 리스트 전체 기준 번호를 받아요.", ""],
  ["TOP-LINES / TITLE-LINES / HEAD-LINES", "머리글 줄 수 / 표준 제목 줄 수 / 열 머리글 줄 수를 받아요.", ""],
  ["END-LINES", "바닥글로 남겨 둔 줄 수를 받아요.", ""]
], ["옵션", "받는 값", "참고"]]);

G("SET PF-STATUS", ["리스트에서 쓸 때", [
  ["리스트 단계별 상태", "리스트 단계마다 정한 상태가 붙어 있어서, 아래 단계로 돌아가면 그 단계의 상태로 보여요.", ""],
  ["SET PF-STATUS space.", "표준 리스트 상태(sy-pfkey = STLI)를 정해요. AT LINE-SELECTION이 있으면 F2·더블클릭에 PICK이 붙어요.", ""],
  ["... IMMEDIATELY", "세부 리스트를 만드는 이벤트 블록에서 쓰면 지금 보이는 리스트(sy-listi)부터 적용해요.", ""]
], ["경우", "동작", "참고"]]);
N("SET PF-STATUS", "리스트용 상태는 Menu Painter에서 리스트 상태를 템플릿으로 넣어 만들면 리스트 기본 기능이 함께 들어가요.");
N("SET TITLEBAR", "리스트에서는 리스트 단계마다 정한 제목이 붙어 있어서, 아래 단계로 돌아가면 그 단계의 제목이 보여요. 제목을 못 찾으면 sy-subrc 4이고 'SAP'이 보여요. 제목은 70자까지예요.");

G("GET CURSOR", ["field_properties (일반 화면)", [
  ["LENGTH len", "커서가 놓인 화면 요소의 길이를 받아요.", ""],
  ["AREA area", "테이블 컨트롤 안이면 그 컨트롤 이름을 받아요.", ""]
], ["옵션", "받는 값", "참고"]]);

G("AT LINE-SELECTION", ["리스트 이벤트 공통 (AT list_event)", [
  ["sy-lsind", "이벤트마다 1씩 늘어요.", ""],
  ["HIDE 값", "커서가 놓인 줄의 HIDE 값이 되살아나요.", ""],
  ["채워지는 시스템 필드", "sy-cpage, sy-cucol, sy-curow, sy-lilli, sy-lisel, sy-listi, sy-staco, sy-staro, sy-ucomm", ""],
  ["끝난 뒤", "NEW-PAGE PRINT OFF가 자동으로 실행돼요.", ""]
], ["항목", "내용", "참고"]]);
N("AT LINE-SELECTION", "시스템 필드 뜻은 [[리스트 시스템 필드 (sy-lsind, sy-lisel ...)]]를 봐요.");
})();
