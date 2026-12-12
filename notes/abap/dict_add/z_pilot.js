// 사전 정리 시험 (dict_guide.md 6번의 10개 항목). 이 파일이 마지막에 읽혀서 앞의 내용을 덮어써요.
// 항목마다 D 줄(한 줄 정의 D[4], 기본 문법 D[5], D[6]), DETAIL, VER(구·신 비교)을 여기서 한 번에 정해요.
// 비교가 끝나고 고른 쪽을 원래 자리(dict-src.html, dict_add/*.js)로 옮길 때 이 파일은 지워요.
{
  const setD = (k, d, s, a) => { const r = D.find(x => x[0] === k); r[4] = d; r[5] = s; r[6] = a; };

  // ---------- SELECT ----------
  setD("SELECT", "DB 테이블에서 원하는 줄과 필드를 읽어 변수나 인터널 테이블에 넣어요.",
`SELECT carrid, connid, fldate, price
  FROM sflight
  WHERE carrid = @pa_carr
  INTO TABLE @DATA(gt_flight).`, "");
  DETAIL["SELECT"] = {
    lvl: "입문", pre: ["DATA", "TYPES, 테이블 타입", "SELECT SINGLE"],
    order: "절은 SELECT 필드 → FROM → WHERE → GROUP BY → HAVING → ORDER BY → INTO(또는 APPENDING) → UP TO n ROWS → OFFSET 순서로 써요. FROM을 맨 앞에 두고 싶으면 SELECT FROM 테이블 FIELDS 필드 형태로 써요.",
    g: [
      ["어떤 줄?", [
        ["WHERE 조건", "읽을 줄의 조건을 정해요. AND, OR, BETWEEN, LIKE, IN을 쓸 수 있어요. [[SELECT, WHERE]]에 자세히 있어요.", "WHERE carrid = @pa_carr AND price > 500"],
        ["SINGLE", "조건에 맞는 줄 하나만 읽어요. [[SELECT SINGLE]]에 따로 정리했어요.", "SELECT SINGLE ..."],
        ["DISTINCT", "결과에서 완전히 같은 줄은 하나만 남겨요.", "SELECT DISTINCT carrid FROM spfli ..."],
        ["FOR ALL ENTRIES IN @itab", "인터널 테이블의 줄마다 조건을 만들어 읽어요. [[SELECT, FOR ALL ENTRIES]]에 따로 정리했어요.", ""],
        ["UP TO n ROWS", "최대 n줄까지만 읽어요.", "UP TO 100 ROWS"]
      ]],
      ["어디서 어디로?", [
        ["FROM 테이블 [AS 별칭]", "읽을 DB 테이블(또는 뷰)을 정해요. 클라이언트(MANDT)는 현재 클라이언트로 자동으로 걸러져요.", "FROM sflight AS f"],
        ["... JOIN ... ON", "여러 테이블을 연결해 읽어요. [[SELECT, JOIN]]에 따로 정리했어요.", ""],
        ["INTO @wa", "한 줄을 구조체나 변수에 넣어요. SINGLE이 없으면 SELECT ... ENDSELECT 반복이 돼요.", "INTO @DATA(gs_flight)"],
        ["INTO TABLE @itab", "여러 줄을 인터널 테이블에 한 번에 넣어요. 테이블의 원래 내용은 지워져요.", "INTO TABLE @DATA(gt_flight)"],
        ["APPENDING TABLE @itab", "원래 내용을 지우지 않고 뒤에 덧붙여요.", "APPENDING TABLE @gt_flight"],
        ["INTO CORRESPONDING FIELDS OF [TABLE]", "이름이 같은 필드에만 넣어요. 받는 쪽 구조가 SELECT 필드 순서와 다를 때 써요.", "INTO CORRESPONDING FIELDS OF TABLE @gt_out"]
      ]],
      ["어느 필드? · 정렬", [
        ["필드1, 필드2, ...", "읽을 필드를 쉼표로 나눠 적어요.", "SELECT carrid, connid, price"],
        ["*", "모든 필드를 읽어요. 필요한 필드만 적는 편이 빨라요.", "SELECT *"],
        ["필드 AS 이름", "결과 필드의 이름을 바꿔요. INTO CORRESPONDING이나 인라인 선언과 함께 써요.", "price AS ticket_price"],
        ["ORDER BY", "정렬 순서를 정해요. ORDER BY PRIMARY KEY로 PK 순서대로 정렬할 수 있어요.", "ORDER BY carrid, fldate DESCENDING"]
      ]],
      ["심화", [
        ["COUNT, SUM, AVG, MIN, MAX", "여러 줄을 한 값으로 모아요. [[SELECT, 집계 함수]]를 참고해요.", "SUM( seatsocc ) AS occ"],
        ["GROUP BY", "같은 값끼리 묶어요. 집계하지 않는 필드는 모두 GROUP BY에 적어요.", "GROUP BY carrid"],
        ["HAVING", "묶은 결과에 조건을 걸어요.", "HAVING COUNT(*) > 10"],
        ["OFFSET n", "앞의 n줄을 건너뛰고 읽어요. ORDER BY와 함께 써요.", "ORDER BY fldate OFFSET 20"]
      ]]
    ],
    n: [
      "ABAP 변수 앞에는 @를 붙이고, 필드 목록은 쉼표로 나눠요. 이 두 가지는 함께 지켜야 해요.",
      "sy-subrc가 0이면 한 줄 이상 읽었고, 4면 맞는 줄이 없어요. 읽은 줄 수는 sy-dbcnt에 있고, 다른 sy-subrc 값은 [[SELECT 절 구성 (mainquery_clauses)]]에 있어요.",
      "INTO에 구조체를 쓰고 SINGLE을 빼면 [[ENDSELECT (SELECT 반복)]]까지 한 줄씩 반복해요. 여러 줄은 INTO TABLE로 한 번에 읽는 편이 빨라요.",
      "LOOP 안에서 SELECT를 반복하지 말고, JOIN이나 FOR ALL ENTRIES로 한 번에 읽어요."
    ],
    chk: ["INTO를 필드 목록 바로 뒤에 쓰는 옛 순서가 7.58 엄격 모드에서 어디까지 허용되는지는 서버에서 확인해 봐야 해요."]
  };
  VER["SELECT"] = {
    o: `SELECT carrid connid fldate price
  FROM sflight
  INTO TABLE gt_flight
  WHERE carrid = pa_carr.`,
    n: `SELECT carrid, connid, fldate, price
  FROM sflight
  WHERE carrid = @pa_carr
  INTO TABLE @DATA(gt_flight).

" FROM을 앞에 두는 형태
SELECT FROM sflight
  FIELDS carrid, connid, fldate, price
  WHERE carrid = @pa_carr
  INTO TABLE @DATA(gt_flight2).`,
    od: ["필드는 띄어쓰기로 나누고, ABAP 변수 앞에 아무것도 붙이지 않아요.", "INTO를 WHERE 앞에 써도 돼요.", "한 문장 안에서 구문법과 신문법을 섞을 수 없어요."],
    nd: ["필드는 쉼표로 나누고, ABAP 변수(호스트 변수) 앞에는 @를 붙여요. 이 둘 중 하나를 쓰면 다른 것도 지켜야 해요(엄격 모드).", "INTO는 WHERE, GROUP BY, ORDER BY 뒤에 와요.", "INTO TABLE @DATA( )로 결과 테이블을 바로 선언해요.", "FIELDS를 쓰는 형태는 7.50부터예요."],
    v: "7.40 SP05부터"
  };

  // ---------- LOOP AT itab ----------
  setD("LOOP AT itab", "인터널 테이블의 줄을 하나씩 꺼내 처리해요.",
`LOOP AT gt_flight INTO DATA(gs_flight) WHERE carrid = 'LH'.
  WRITE: / gs_flight-connid, gs_flight-fldate.
ENDLOOP.`, "");
  DETAIL["LOOP AT itab"] = {
    lvl: "입문", pre: ["DATA", "TYPES, 테이블 타입", "APPEND"],
    g: [
      ["어떤 줄?", [
        ["WHERE 조건", "조건에 맞는 줄만 돌아요.", "LOOP AT gt_flight INTO DATA(gs_flight) WHERE carrid = 'LH'."],
        ["FROM n TO m", "n번째부터 m번째 줄까지만 돌아요.", "LOOP AT gt_flight INTO gs_flight FROM 1 TO 10."]
      ]],
      ["어디서 어디로?", [
        ["INTO wa", "줄마다 구조체에 복사해요.", "INTO DATA(gs_flight)"],
        ["ASSIGNING <fs>", "복사하지 않고 줄에 바로 연결해요([[FIELD-SYMBOLS]]). 값을 바꾸면 테이블이 바로 바뀌고, 복사가 없어서 빨라요.", "ASSIGNING FIELD-SYMBOL(<gs_flight>)"],
        ["TRANSPORTING NO FIELDS", "아무것도 복사하지 않아요. 조건에 맞는 줄 수만 셀 때 써요.", ""]
      ]],
      ["그 밖의 옵션", [
        ["AT FIRST / AT NEW / AT END OF / AT LAST", "처음, 값이 바뀌는 곳, 마지막에서 따로 처리해요. [[AT (LOOP 그룹 처리)]]를 참고해요.", ""]
      ]],
      ["심화", [
        ["STEP n", "n줄씩 건너뛰며 돌아요. 음수면 거꾸로 돌아요.", "LOOP AT gt_flight INTO gs_flight STEP 2."],
        ["USING KEY 이름", "Secondary Key 순서로 돌거나, Secondary Key로 WHERE를 빠르게 처리해요.", ""],
        ["REFERENCE INTO dref", "줄마다 데이터 참조를 받아요.", "REFERENCE INTO DATA(gr_flight)"],
        ["GROUP BY", "줄을 값으로 묶어 그룹마다 돌아요. [[LOOP AT ... GROUP BY]]를 참고해요.", ""]
      ]]
    ],
    n: [
      "LOOP 안에서 지금 몇 번째 줄인지는 sy-tabix에 있어요. LOOP가 끝난 뒤 sy-subrc가 0이면 한 줄 이상 돌았다는 뜻이에요.",
      "INTO로 받은 구조체를 바꿔도 테이블은 그대로예요. 바꾸려면 ASSIGNING을 쓰거나 MODIFY를 써요.",
      "LOOP 안에서 LOOP를 또 돌면 줄 수의 곱만큼 반복해서 느려져요. 안쪽은 정렬·해시 테이블이나 READ TABLE로 바꿔요.",
      "AT NEW, AT END OF는 그 필드와 왼쪽 필드들의 값이 바뀌는 곳을 기준으로 해요. 먼저 같은 순서로 SORT해요."
    ],
    src: ["abaploop_at_itab_result.htm", "abaploop_at_itab_cond.htm", "abapendat.htm", "abaploop_at_itab_variants.htm", "abapendloop.htm"]
  };
  VER["LOOP AT itab"] = {
    o: `DATA gs_flight TYPE sflight.

LOOP AT gt_flight INTO gs_flight WHERE carrid = pa_carr.
  WRITE: / gs_flight-connid, gs_flight-fldate.
ENDLOOP.`,
    n: `LOOP AT gt_flight INTO DATA(gs_flight) WHERE carrid = pa_carr.
  WRITE: / gs_flight-connid, gs_flight-fldate.
ENDLOOP.

" 값을 고칠 때는 필드 심볼로
LOOP AT gt_flight ASSIGNING FIELD-SYMBOL(<gs_flight>).
  <gs_flight>-price = <gs_flight>-price * '0.9'.
ENDLOOP.`,
    od: ["작업 영역을 미리 선언하고 INTO로 한 줄씩 받아요. 고친 값은 MODIFY로 다시 써 넣어야 해요."],
    nd: ["INTO DATA( )로 작업 영역을 바로 만들어요.", "ASSIGNING FIELD-SYMBOL( )은 줄을 복사하지 않고 직접 가리켜서, 값을 바꾸면 테이블에 바로 반영돼요. MODIFY가 필요 없어요."],
    v: "7.40 SP02부터"
  };

  // ---------- READ TABLE itab ----------
  setD("READ TABLE itab", "인터널 테이블에서 조건에 맞는 줄 하나를 읽어요.",
`READ TABLE gt_flight INTO DATA(gs_flight)
     WITH KEY carrid = 'LH' connid = '0400'.
IF sy-subrc = 0.
  WRITE gs_flight-price.
ENDIF.`, "테이블 식 gt_flight[ carrid = 'LH' ]도 많이 써요.");
  DETAIL["READ TABLE itab"] = {
    lvl: "입문", pre: ["TYPES, 테이블 타입", "LOOP AT itab", "시스템 필드 sy-"],
    g: [
      ["어떤 줄?", [
        ["INDEX n", "n번째 줄을 읽어요. 표준·정렬 테이블에서 써요.", "READ TABLE gt_flight INTO gs_flight INDEX 1."],
        ["WITH KEY 필드 = 값 ...", "원하는 필드 값으로 찾아요. 처음 맞는 줄을 읽어요.", "WITH KEY carrid = 'LH' connid = '0400'"],
        ["WITH KEY ... BINARY SEARCH", "정렬된 표준 테이블에서 빠르게 찾아요. 같은 필드로 먼저 SORT해야 해요.", "WITH KEY carrid = 'LH' BINARY SEARCH"],
        ["WITH TABLE KEY ...", "테이블 키 전체로 찾아요. 정렬·해시 테이블에서 가장 빨라요.", "WITH TABLE KEY carrid = 'LH' connid = '0400' fldate = gv_date"]
      ]],
      ["어디서 어디로?", [
        ["INTO wa", "찾은 줄을 구조체에 복사해요.", "INTO DATA(gs_flight)"],
        ["ASSIGNING <fs>", "복사하지 않고 필드 심볼을 그 줄에 연결해요. 필드 심볼을 바꾸면 테이블이 바로 바뀌어요.", "ASSIGNING FIELD-SYMBOL(<gs_flight>)"],
        ["TRANSPORTING NO FIELDS", "아무것도 복사하지 않고 줄이 있는지(sy-subrc)와 위치(sy-tabix)만 알아내요.", "READ TABLE gt_flight TRANSPORTING NO FIELDS WITH KEY carrid = 'LH'."]
      ]],
      ["심화", [
        ["FROM wa", "구조체 wa의 키 필드 값으로 찾아요.", "READ TABLE gt_flight FROM gs_key INTO gs_flight."],
        ["REFERENCE INTO dref", "그 줄을 가리키는 데이터 참조를 받아요.", "REFERENCE INTO DATA(gr_flight)"],
        ["INTO wa TRANSPORTING 필드 ...", "정한 필드만 wa에 복사해요.", "INTO gs_flight TRANSPORTING price"]
      ]]
    ],
    n: [
      "찾으면 sy-subrc가 0이고 sy-tabix에 그 줄 번호가 들어가요. 못 찾으면 0이 아닌 값(보통 4)이에요.",
      "BINARY SEARCH를 쓰기 전에 같은 필드, 같은 순서로 SORT하지 않으면 있는 줄도 못 찾을 수 있어요.",
      "INTO로 읽은 구조체를 바꿔도 테이블은 바뀌지 않아요. 테이블을 고치려면 MODIFY를 쓰거나 처음부터 ASSIGNING으로 읽어요.",
      "있는지만 확인할 때는 [[line_exists( )]]가 더 짧아요."
    ],
    chk: [
      "BINARY SEARCH에서 못 찾았을 때 sy-subrc가 4와 8 중 무엇이 되는지는 상황마다 달라요. 원문 abapread_table.htm에서 확인해요.",
      "WITH TABLE KEY, FROM wa 설명의 '테이블 키', '키 필드'는 문구 규칙상 PK로 써야 하지만, 인터널 테이블의 Table Key는 DB의 PK와 다르고 Secondary Key일 수도 있어서 그대로 뒀어요. 인터널 테이블에서 쓸 이름을 정해야 해요."
    ],
    src: ["abapread_table_key.htm", "abapread_table_free.htm", "abapread_table_index.htm", "abapread_table_outdesc.htm", "abapread_table_transport_options.htm", "abenitab.htm", "abentable_processing_statements.htm"]
  };
  VER["READ TABLE itab"] = {
    o: `DATA gs_flight TYPE sflight.

READ TABLE gt_flight INTO gs_flight
     WITH KEY carrid = 'LH' connid = '0400'.
IF sy-subrc = 0.
  WRITE gs_flight-price.
ENDIF.

READ TABLE gt_flight INTO gs_flight INDEX 1.`,
    n: `TRY.
    DATA(gs_flight) = gt_flight[ carrid = 'LH' connid = '0400' ].
    WRITE gs_flight-price.
  CATCH cx_sy_itab_line_not_found.
ENDTRY.

" 없으면 빈 줄을 받기
DATA(gs_first) = VALUE #( gt_flight[ 1 ] OPTIONAL ).`,
    od: ["찾은 결과는 sy-subrc(0 = 찾음, 4 = 없음)로 확인해요.", "정렬된 표준 테이블에서는 BINARY SEARCH를 붙여 빠르게 찾았어요."],
    nd: ["테이블 식 itab[ ]은 줄이 없으면 sy-subrc가 아니라 예외 CX_SY_ITAB_LINE_NOT_FOUND가 나요. TRY로 받거나 VALUE #( ... OPTIONAL )을 써요.", "있는지만 볼 때는 line_exists( ), 위치는 line_index( )를 써요.", "테이블 식은 sy-subrc를 바꾸지 않아요. 앞의 sy-subrc를 보고 판단하면 안 돼요."],
    v: "7.40 SP02부터"
  };

  // ---------- DATA ----------
  setD("DATA", "값을 담을 변수를 만들어요. TYPE으로 타입을 정하고 VALUE로 처음 값을 넣을 수 있어요.",
`DATA gv_carrid TYPE s_carr_id VALUE 'LH'.
DATA gs_flight TYPE sflight.
DATA gt_flight TYPE STANDARD TABLE OF sflight WITH EMPTY KEY.
" 인터널 테이블 선언은 TYPES, 테이블 타입 항목에 자세히 있어요.`, "");
  DETAIL["DATA"] = {
    lvl: "입문",
    g: [
      ["자주 쓰는 옵션", [
        ["TYPE 타입", "기본 타입, Data Element, 테이블 필드, 구조체, 로컬 TYPES를 적어요.", "DATA gv_price TYPE sflight-price."],
        ["LIKE 변수", "이미 있는 변수와 같은 타입으로 만들어요.", "DATA gv_old LIKE gv_price."],
        ["LENGTH n / DECIMALS n", "c, n, x, p의 길이와 p의 소수 자리를 정해요.", "DATA gv_rate TYPE p LENGTH 5 DECIMALS 1."],
        ["VALUE 값", "처음 값을 넣어요. IS INITIAL로 초기값을 적을 수도 있어요.", "DATA gv_carrid TYPE s_carr_id VALUE 'LH'."],
        ["TYPE STANDARD TABLE OF ...", "인터널 테이블을 만들어요. [[TYPES, 테이블 타입]]을 참고해요.", "DATA gt_flight TYPE STANDARD TABLE OF sflight WITH EMPTY KEY."]
      ]],
      ["심화", [
        ["TYPE REF TO 클래스", "객체 참조 변수를 만들어요.", "DATA go_alv TYPE REF TO cl_salv_table."],
        ["TYPE RANGE OF 타입", "범위 테이블(SIGN, OPTION, LOW, HIGH)을 만들어요. [[TYPES, RANGE OF]]를 참고해요.", "DATA gt_carr TYPE RANGE OF s_carr_id."],
        ["READ-ONLY", "클래스 공개 속성을 밖에서 읽기만 할 수 있게 해요.", "DATA mv_count TYPE i READ-ONLY."]
      ]]
    ],
    n: [
      "길이는 괄호보다 LENGTH로 쓰는 게 권장돼요.",
      "TYPE을 빼면 c 타입 길이 1이 되는 옛 문법이에요. 항상 TYPE을 적어요.",
      "값을 넣는 자리에서 바로 만드는 인라인 선언 DATA(이름)도 많이 써요."
    ],
    src: ["abapdata_simple.htm", "abapdata_referring.htm", "abapdata_enum.htm", "abapdata_references.htm", "abapdata_itab.htm", "abapdata_keydef.htm", "abapdata_primary_key.htm", "abapdata_secondary_key.htm", "abapdata_ranges.htm"]
  };
  VER["DATA"] = {
    o: `DATA: gv_carrid TYPE s_carr_id,
      gs_flight TYPE sflight,
      gt_flight TYPE TABLE OF sflight,
      gv_lines  TYPE i.

SELECT * FROM sflight INTO TABLE gt_flight
  WHERE carrid = pa_carr.
DESCRIBE TABLE gt_flight LINES gv_lines.`,
    n: `SELECT * FROM sflight
  WHERE carrid = @pa_carr
  INTO TABLE @DATA(gt_flight).

DATA(gv_lines) = lines( gt_flight ).`,
    od: ["쓸 변수를 프로그램(또는 메서드) 맨 위에 모두 선언해요.", "변수 이름 앞의 g(전역)·l(지역), v(값)·s(구조)·t(테이블) 같은 접두사로 종류를 구분해요."],
    nd: ["값을 처음 넣는 자리에서 DATA(이름)으로 바로 선언해요(인라인 선언). 타입은 오른쪽 값에서 정해져요.", "리터럴로 선언하면 타입이 좁아져요. DATA(gv_x) = 'LH'는 길이 2짜리 c, DATA(gv_n) = 10은 i 타입이 돼요.", "인라인으로 선언한 변수도 블록(IF, LOOP) 안이 아니라 프로그램이나 메서드 전체에서 보여요."],
    v: "7.40 SP02부터"
  };

  // ---------- PARAMETERS ----------
  setD("PARAMETERS", "셀렉션 스크린에 값 하나를 받는 입력 필드를 만들어요. 체크박스나 라디오 버튼으로도 만들 수 있어요.",
`PARAMETERS pa_carr TYPE s_carr_id OBLIGATORY DEFAULT 'LH'.`, "");
  DETAIL["PARAMETERS"] = {
    lvl: "입문", pre: ["DATA", "REPORT"],
    g: [
      ["타입 옵션", [
        ["TYPE 타입", "입력 필드의 타입을 정해요. Data Element를 쓰면 F1·F4 도움말이 따라와요. 입력 필드가 있는 파라미터는 타입이 기본·평평해야 하고 f, xstring은 안 돼요(string은 가능).", "PARAMETERS pa_carr TYPE s_carr_id."],
        ["LENGTH n", "글자 길이를 정해요.", "PARAMETERS pa_text TYPE c LENGTH 20."],
        ["TYPE p DECIMALS dec", "p 타입의 소수 자리를 정해요.", "PARAMETERS pa_rate TYPE p LENGTH 8 DECIMALS 2."],
        ["LIKE dobj", "이미 선언한 변수의 속성(DDIC 참조 포함)을 그대로 받아요.", "PARAMETERS pa_carr LIKE gs_spfli-carrid."]
      ]],
      ["화면 옵션", [
        ["OBLIGATORY", "꼭 입력해야 하는 필드가 돼요.", ""],
        ["AS CHECKBOX", "체크박스로 만들어요. 체크하면 'X', 아니면 공백이에요.", "PARAMETERS pa_test AS CHECKBOX."],
        ["RADIOBUTTON GROUP 그룹", "라디오 버튼으로 만들어요. 같은 그룹 중 하나만 고를 수 있어요. 한 셀렉션 스크린에 같은 그룹 버튼이 둘 이상 있어야 하고, 그룹 이름(4글자까지)은 프로그램 전체에서 하나뿐이어야 해요.", "PARAMETERS pa_list RADIOBUTTON GROUP g1."],
        ["AS LISTBOX VISIBLE LENGTH n", "드롭다운 목록으로 만들어요. USER-COMMAND를 주면 고르는 즉시 AT SELECTION-SCREEN이 일어나요.", ""],
        ["MODIF ID 이름", "[[LOOP AT SCREEN]]에서 묶어서 숨기거나 잠글 때 쓰는 그룹 이름이에요.", "MODIF ID adv"],
        ["USER-COMMAND 코드", "체크박스나 라디오 버튼을 누르면 바로 화면 이벤트가 일어나요.", "USER-COMMAND chg"]
      ]],
      ["값 옵션", [
        ["DEFAULT 값", "처음 보이는 값을 정해요. MEMORY ID보다 우선해요.", "DEFAULT 'LH'"],
        ["LOWER CASE", "소문자를 대문자로 바꾸지 않아요.", ""],
        ["MEMORY ID 아이디", "사용자 메모리(SPA/GPA)와 값을 주고받아요.", "MEMORY ID car"],
        ["VALUE CHECK", "Domain 고정값과 Check Table로 입력값을 검사해요. DDIC 타입에만 쓰고, CHECKBOX, RADIOBUTTON, LISTBOX, NO-DISPLAY와는 함께 못 써요. 빈 값도 Check Table 검사를 해서 OBLIGATORY와 함께 쓰는 것이 좋아요.", ""],
        ["MATCHCODE OBJECT 이름", "Search Help를 연결해요.", ""]
      ]],
      ["심화", [
        ["NO-DISPLAY", "화면에 보이지 않는 필드로 만들어요. SUBMIT ... WITH로만 값을 채우고, 참조 타입·열거형 말고는 어떤 타입이든 될 수 있어요.", ""],
        ["LIKE (name)", "c 132 변수를 만들고, 실행 중 name에 든 DDIC 구조 성분 이름대로 길이·F1·F4를 보여 줘요. 선택 텍스트가 없으면 이름표가 'Dynamic Parameter'예요.", ""],
        ["VISIBLE LENGTH vlen", "보이는 길이를 줄이고 내용은 스크롤돼요.", ""],
        ["DEFAULT의 전달 시점", "SUBMIT이면 LOAD-OF-PROGRAM과 INITIALIZATION 사이, 그 밖에는 첫 CALL SELECTION-SCREEN 때 OUTPUT 전에 넣어요. 이미 값이 있으면 넣지 않아요.", ""]
      ]]
    ],
    n: [
      "이름은 8글자까지 쓸 수 있어요.",
      "화면에 보이는 이름표는 선택 텍스트(Goto → Text Elements → Selection Texts)에서 정해요.",
      "라디오 버튼 그룹은 처음 버튼이 기본으로 선택돼요. 라디오 버튼에는 OBLIGATORY를 쓸 수 없어요.",
      "DDIC 타입을 참조하면 F1·F4와 변환 루틴은 따라오지만, 일반 화면처럼 DDIC 자동 값 검사는 하지 않아요. 검사가 필요하면 VALUE CHECK나 [[AT SELECTION-SCREEN]]에서 직접 해요."
    ],
    chk: ["TYPE 줄의 '기본·평평해야 하고 … string은 가능'은 원래 문장 그대로예요. string은 평평한(flat) 타입이 아닌데 된다고 해서 서로 맞는지 원문 abapparameters_type.htm에서 확인해요."],
    src: ["abapparameters_type.htm", "abapparameters_screen.htm", "abapparameters_value.htm"]
  };

  // ---------- MESSAGE ----------
  setD("MESSAGE", "메시지를 보여 줘요. 메시지 유형(S, I, W, E, A, X)에 따라 프로그램 흐름이 달라져요.",
`MESSAGE e001(zflight) WITH gv_carrid.
" zflight는 예시 메시지 클래스 이름이에요.`, "");
  DETAIL["MESSAGE"] = {
    lvl: "기본", pre: ["AT SELECTION-SCREEN", "START-OF-SELECTION", "메시지 저장 (T100, 메시지 클래스, 자리 표시자)"],
    g: [
      ["메시지 유형", [
        ["S (상태)", "화면 아래 상태 표시줄에 보여 주고 계속 진행해요.", "MESSAGE s001(zflight)."],
        ["I (정보)", "팝업 창으로 보여 주고, 확인을 누르면 계속 진행해요.", ""],
        ["W (경고)", "경고를 보여 줘요. 입력 화면에서는 다시 입력받고 Enter로 넘어갈 수 있어요.", ""],
        ["E (오류)", "오류를 보여 주고 처리를 멈춰요. 입력 화면에서는 다시 입력받아요.", ""],
        ["A (중단)", "현재 트랜잭션을 끝내요.", ""],
        ["X (종료)", "실행 오류(덤프)로 프로그램을 끝내요.", ""]
      ]],
      ["그 밖의 옵션", [
        ["메시지 쓰는 법", "유형+번호(메시지 클래스) 또는 직접 글자를 써요. 형태 전체는 [[MESSAGE, 지정 방식]]에 있어요.", "MESSAGE e001(zflight).\nMESSAGE 'Saved' TYPE 'S'.\nMESSAGE TEXT-m01 TYPE 'I'."],
        ["WITH 값1 ... 값4", "메시지의 &1~&4(또는 &) 자리에 값을 넣어요.", "MESSAGE e002(zflight) WITH gv_carrid gv_connid."],
        ["DISPLAY LIKE 유형", "보여 주는 모양만 바꿔요. 흐름은 원래 유형대로예요.", "MESSAGE 'No data' TYPE 'S' DISPLAY LIKE 'E'."],
        ["INTO 변수", "보여 주지 않고 메시지 글자만 변수에 넣어요. 프로그램 흐름도 끊기지 않아요.", "MESSAGE e001(zflight) INTO DATA(gv_msg)."],
        ["RAISING 예외", "함수·메서드의 클래식 예외를 발생시키면서 메시지를 남겨요. [[MESSAGE ... RAISING (옛 예외 + 메시지)]]를 참고해요.", ""],
        ["ID ... TYPE ... NUMBER ...", "메시지 클래스와 번호를 변수로 정해요.", "MESSAGE ID 'ZFLIGHT' TYPE 'E' NUMBER '001'."]
      ]]
    ],
    n: [
      "메시지 클래스는 SE91에서 만들어요. REPORT의 MESSAGE-ID로 기본 클래스를 정하면 괄호 부분을 생략할 수 있어요.",
      "같은 E 메시지도 보낸 곳(셀렉션 화면 이벤트, START-OF-SELECTION, 화면 PAI 등)에 따라 보이는 곳과 그다음 흐름이 달라요. 블록별 표는 [[메시지 동작 (처리 환경별)]]에 있어요(원문: Behavior of Messages · Messages in Dialog Processing).",
      "데이터가 없을 때 프로그램을 끝내지 않고 알리려면 TYPE 'S' DISPLAY LIKE 'E'를 많이 써요."
    ],
    chk: ["START-OF-SELECTION에서 TYPE 'E'를 냈을 때 정확히 어디로 돌아가는지는 원문 abenabap_message_types.htm 계열 문서와 서버에서 확인해요."],
    src: ["abapmessage_msg.htm", "abapmessage_text.htm", "abapmessage_into.htm", "abenmessage_interfaces.htm"]
  };

  // MESSAGE에서 길이를 넘는 부분을 하위 항목으로 나눴어요 (dict_guide.md 2. 길이).
  D.push(["MESSAGE, 지정 방식", "abapmessage_msg.htm", "txt", 0,
    "MESSAGE에서 보낼 메시지를 정하는 여러 형태와, 화면에 나오는 글자가 정해지는 규칙을 모았어요.",
    "MESSAGE i014(sabapdemos).\nMESSAGE ID gv_msgid TYPE gv_msgty NUMBER gv_msgno.", ""]);
  DETAIL["MESSAGE, 지정 방식"] = {
    lvl: "심화", pre: ["MESSAGE", "메시지 저장 (T100, 메시지 클래스, 자리 표시자)"],
    g: [
      ["메시지 지정 형태", [
        ["tn (정적 짧은 형태)", "메시지 유형 t(한 글자)와 번호 n(3자리)을 바로 이어서 써요. 메시지 클래스는 프로그램 시작 문장의 MESSAGE-ID로 정해요.", "MESSAGE i014. (REPORT rep MESSAGE-ID sabapdemos.)"],
        ["tn(id) (정적 긴 형태)", "메시지 클래스를 괄호에 직접 써요. MESSAGE-ID를 덮어쓰고, 괄호 안 이름은 변수 내용이 아니라 그 이름의 메시지 클래스예요.", "MESSAGE i014(sabapdemos)."],
        ["ID mid TYPE mtype NUMBER num (동적 형태)", "메시지 클래스, 유형, 번호를 데이터 객체 내용으로 줘요. mid, mtype은 대문자 문자형이고 num은 길이 3인 n 타입이에요. 잘못된 유형은 잡을 수 없는 예외를 일으켜요.", "MESSAGE ID mid TYPE mtype NUMBER num."],
        ["oref [TYPE mtype]", "IF_T100_MESSAGE를 구현한 클래스의 객체 참조로 메시지를 정해요(함수형 오퍼랜드 위치). WITH와 INTO는 쓸 수 없어요. T100KEY의 MSGID, MSGNO, ATTR1~ATTR4를 평가해요. 유형은 TYPE으로 주거나, 정적으로 IF_T100_DYN_MSG를 알면 MSGTY가 쓰여요.", "[[메시지 시스템 인터페이스 (IF_T100_MESSAGE, IF_T100_DYN_MSG)]]. IF_MESSAGE만 구현한 클래스는 호환성으로 GET_TEXT, GET_LONGTEXT 반환값을 짧은·긴 텍스트로 쓰고 sy-msgid, sy-msgno는 따로 채워지지 않아요."],
        ["text TYPE mtype", "문자열을 메시지의 짧은 텍스트로 보내요(문자형 식 위치, 앞 300글자만). 긴 텍스트는 정의할 수 없고 WITH와 INTO를 쓸 수 없어요.", "sy-msgid, sy-msgno가 특정 값으로 채워지지 않아서 드물게만 써요. any, data 형식 파라미터가 오퍼랜드이면 MESSAGE text 변형으로 처리돼요."],
        ["INTO text", "메시지의 짧은 텍스트를 text에 넣어요. 메시지 유형은 상관없고 프로그램 흐름이 끊기지 않고 메시지 처리도 일어나지 않아요. text는 문자형 변수나 인라인 선언(DATA( ), FINAL( ), string)이에요.", "text 변형이나 oref 변형에는 쓸 수 없어요."]
      ], ["형태", "내용", "예·참고"]]
    ],
    n: [
      "메시지를 찾는 순서: 로그온 언어 → AS ABAP의 보조 언어 → 영어예요. 모두 없으면 메시지 유형, 클래스, 번호를 대문자로 콜론(:)으로 이은 글자가 짧은 텍스트가 돼요. MESSAGE의 시스템 필드는 항상 지정한 값으로 채워져요.",
      "메시지는 최대 269글자예요. T100 짧은 텍스트(최대 73글자)에는 자리 표시자 &를 4개까지 두고, WITH로 각각 최대 50글자 문자열로 바꿔 넣어요.",
      "확장 프로그램 검사가 정적으로 지정한 메시지가 있는지 확인해요."
    ],
    chk: ["첫 번째 주의는 원래 문장 그대로라 세 문장이에요. 마지막 문장 'MESSAGE의 시스템 필드는 항상 지정한 값으로 채워져요'가 글자를 못 찾았을 때만의 얘기인지, text 형태(sy-msgid, sy-msgno가 특정 값으로 안 채워짐)와 어떻게 맞는지 원문 abapmessage_msg.htm에서 확인한 뒤 나눠요."],
    src: ["abapmessage_text.htm", "abapmessage_into.htm", "abenmessage_interfaces.htm"]
  };

  // ---------- LOOP AT SCREEN ----------
  setD("LOOP AT SCREEN", "화면 요소를 하나씩 돌면서 숨김, 입력 가능 같은 속성을 바꿔요.",
`LOOP AT SCREEN INTO DATA(gs_screen).
  IF gs_screen-group1 = 'ADV'.
    gs_screen-active = '0'.
    MODIFY SCREEN FROM gs_screen.
  ENDIF.
ENDLOOP.`, "");
  DETAIL["LOOP AT SCREEN"] = {
    lvl: "기본", pre: ["PARAMETERS", "AT SELECTION-SCREEN", "LOOP AT itab"],
    g: [
      ["어디서 어디로?", [
        ["LOOP AT SCREEN INTO wa.", "화면 요소 속성을 구조체로 하나씩 받아요.", "LOOP AT SCREEN INTO DATA(gs_screen)."],
        ["... ENDLOOP.", "블록을 닫아요.", ""]
      ]],
      ["자주 바꾸는 속성 (SCREEN 구조)", [
        ["name", "화면 요소 이름이에요(대문자).", "IF gs_screen-name = 'PA_CARR'."],
        ["group1 ~ group4", "[[PARAMETERS]]의 MODIF ID로 준 그룹 이름이에요.", "IF gs_screen-group1 = 'ADV'."],
        ["active", "'0'이면 숨겨요.", ""],
        ["input", "'0'이면 입력할 수 없어요.", ""],
        ["required", "'1'이면 필수 입력이에요.", ""],
        ["intensified / invisible", "강조 / 입력값 감추기(비밀번호 모양)예요.", ""]
      ]]
    ],
    n: [
      "바꾼 뒤 [[MODIFY SCREEN]] FROM wa를 꼭 써야 적용돼요.",
      "셀렉션 스크린에서는 AT SELECTION-SCREEN OUTPUT, 일반 화면에서는 PBO 안에서 써요."
    ]
  };
  VER["LOOP AT SCREEN"] = {
    o: `LOOP AT SCREEN.
  IF screen-name = 'PA_CONN'.
    screen-input = 0.
    MODIFY SCREEN.
  ENDIF.
ENDLOOP.`,
    n: `LOOP AT SCREEN INTO DATA(gs_screen).
  IF gs_screen-name = 'PA_CONN'.
    gs_screen-input = 0.
    MODIFY SCREEN FROM gs_screen.
  ENDIF.
ENDLOOP.`,
    od: ["SCREEN이라는 헤더 라인(내장 구조)에 값이 들어와요. 바꾼 뒤 MODIFY SCREEN을 꼭 해요."],
    nd: ["INTO로 작업 영역을 받고 MODIFY SCREEN FROM으로 돌려줘요. 헤더 라인을 쓰지 않는 형태예요."],
    v: "7.40 이후 권장 형태"
  };

  // ---------- FIELD-SYMBOLS ----------
  setD("FIELD-SYMBOLS", "필드 심볼을 선언해요. 필드 심볼은 변수나 테이블 줄이 있는 자리를 직접 가리켜서, 값을 복사하지 않고 그 자리에서 바로 읽고 바꿔요.",
`FIELD-SYMBOLS <gs_flight> TYPE sflight.
LOOP AT gt_flight ASSIGNING <gs_flight>.
  <gs_flight>-price = <gs_flight>-price * '1.1'.
ENDLOOP.`, "");
  DETAIL["FIELD-SYMBOLS"] = {
    lvl: "기본", pre: ["DATA", "LOOP AT itab"],
    g: [
      ["타입 정하기", [
        ["FIELD-SYMBOLS <fs> TYPE 타입", "정한 타입의 데이터에만 연결할 수 있어요.", "FIELD-SYMBOLS <gs_flight> TYPE sflight."],
        ["FIELD-SYMBOLS <fs> LIKE LINE OF itab", "테이블 한 줄과 같은 타입이에요.", "FIELD-SYMBOLS <gs_flight> LIKE LINE OF gt_flight."]
      ]],
      ["심화", [
        ["FIELD-SYMBOLS <fs> TYPE ANY", "어떤 데이터에도 연결할 수 있어요.", ""],
        ["FIELD-SYMBOLS <fs> TYPE ANY TABLE / STANDARD TABLE", "어떤 인터널 테이블에도 연결할 수 있어요.", ""]
      ]]
    ],
    n: [
      "이름은 꼭 < >로 감싸요.",
      "필드 심볼은 값을 복사하지 않고 원래 자리를 가리켜요. 바꾸면 원래 데이터가 바뀌어요.",
      "ASSIGN이나 ASSIGNING으로 연결하기 전에 쓰면 실행 오류(덤프)가 나요. 확실하지 않으면 [[IS ASSIGNED]]로 먼저 확인해요."
    ],
    src: ["abenabap_field_symbols.htm"]
  };
  VER["FIELD-SYMBOLS"] = {
    o: `FIELD-SYMBOLS <gs_flight> TYPE sflight.

LOOP AT gt_flight ASSIGNING <gs_flight>.
  <gs_flight>-price = <gs_flight>-price * '1.1'.
ENDLOOP.`,
    n: `LOOP AT gt_flight ASSIGNING FIELD-SYMBOL(<gs_flight>).
  <gs_flight>-price = <gs_flight>-price * '1.1'.
ENDLOOP.`,
    od: ["필드 심볼을 먼저 FIELD-SYMBOLS로 선언한 다음 ASSIGNING에 써요."],
    nd: ["ASSIGNING FIELD-SYMBOL(<이름>)으로 쓰는 자리에서 바로 선언해요. 타입은 테이블의 줄 타입이 돼요.", "READ TABLE ... ASSIGNING, ASSIGN 문에서도 같은 형태로 쓸 수 있어요."],
    v: "7.40 SP02부터"
  };

  // ---------- VALUE #( ) ----------
  setD("VALUE #( )", "구조체나 인터널 테이블 값을 한 번에 만들어요. 적지 않은 필드는 초기값이 돼요.",
`gs_flight = VALUE #( carrid = 'LH' connid = '0400' ).`, "");
  DETAIL["VALUE #( )"] = {
    lvl: "기본", pre: ["DATA", "TYPES, 테이블 타입", "APPEND"],
    g: [
      ["만드는 것", [
        ["VALUE #( 필드 = 값 ... )", "구조체를 만들어요. 적지 않은 필드는 초기값이에요.", "gs_flight = VALUE #( carrid = 'LH' connid = '0400' )."],
        ["VALUE #( ( ... ) ( ... ) )", "괄호 하나가 한 줄인 인터널 테이블을 만들어요. 줄이 구조체면 ( 필드 = 값 ... ), 구조체가 아니면 ( 값 )으로 써요.", "gt_carr = VALUE #( ( carrid = 'LH' ) ( carrid = 'AA' ) )."],
        ["VALUE 타입( ... )", "#(자동) 대신 타입을 직접 적어요. 인라인 선언 때 필요해요.", "DATA(gt_carr) = VALUE ty_t_carr( ( 'LH' ) )."],
        ["VALUE #( )", "아무것도 적지 않으면 그 타입의 초기값이에요. 모든 타입에 쓸 수 있어요.", ""]
      ]],
      ["그 밖의 옵션", [
        ["BASE 기존값", "기존 내용을 지우지 않고 그 위에 더해요.", "gt_carr = VALUE #( BASE gt_carr ( carrid = 'LH' ) )."],
        ["VALUE #( itab[ ... ] OPTIONAL | DEFAULT 값 )", "테이블 식이 못 찾았을 때 예외 대신 초기값(또는 기본값)을 줘요.", ""]
      ]],
      ["심화", [
        ["FOR ... IN ...", "다른 테이블을 돌며 줄을 만들어요. [[FOR (테이블 반복 식)]]을 참고해요.", ""],
        ["LET 변수 = 값 IN", "식 안에서 쓸 임시 변수를 만들어요.", ""],
        ["LINES OF jtab [FROM i1] [TO i2] [STEP n] [USING KEY k]", "다른 테이블의 줄을 통째로 넣어요.", ""],
        ["comp = v ( ... ) ( ... )", "앞에 적은 컴포넌트 값을 뒤 줄들에 공통으로 넣어요.", ""]
      ]]
    ],
    n: [
      "VALUE로 만들면 결과 변수는 새로 채워져요. 기존 줄을 남기려면 BASE를 써요.",
      "# 자리 타입은 왼쪽 변수에서 정해져요. 왼쪽이 DATA( ) 인라인이면 #를 쓸 수 없어요.",
      "대상 테이블 자신을 VALUE 안에서 쓰면, 계산 전에 대상이 먼저 초기화돼요. 원래 값이 필요하면 BASE나 LET으로 먼저 보관해요."
    ],
    src: ["abenvalue_constructor_params_init.htm", "abenvalue_constructor_params_struc.htm", "abenvalue_constructor_params_itab.htm", "abenvalue_constructor_params_lspc.htm"]
  };
  VER["VALUE #( )"] = {
    o: `gs_conn-carrid = 'LH'. gs_conn-connid = '0400'.
APPEND gs_conn TO gt_conn.
gs_conn-carrid = 'AA'. gs_conn-connid = '0017'.
APPEND gs_conn TO gt_conn.`,
    n: `gt_conn = VALUE #( ( carrid = 'LH' connid = '0400' )
                   ( carrid = 'AA' connid = '0017' ) ).

" 기존 줄을 남기고 더하기
gt_conn = VALUE #( BASE gt_conn ( carrid = 'UA' connid = '0941' ) ).`,
    od: ["줄마다 작업 영역을 채우고 APPEND해요."],
    nd: ["VALUE #( )는 구조나 테이블을 한 번에 만들어요. 괄호 하나가 한 줄이에요.", "BASE 없이 쓰면 원래 내용은 지워지고 새로 만들어져요."],
    v: "7.40 SP02부터"
  };

  // ---------- MOVE (옛 문법) ----------
  setD("MOVE", "값을 옮기던 옛 명령이에요. 지금은 대입 연산자 =를 써요.", "MOVE gv_a TO gv_b.", "gv_b = gv_a.");
  DETAIL["MOVE"] = {
    lvl: "심화", pre: ["= (대입 연산자)"],
    h: ["옛 형태", "설명", "지금 쓰는 형태"],
    g: [
      ["옛 형태와 지금 형태", [
        ["MOVE a TO b.", "a를 b에 넣어요.", "b = a."],
        ["MOVE a ?TO b.", "참조 변수의 다운캐스트예요. 둘 다 참조 타입이어야 하고, TO는 업캐스트만 돼요.", "b ?= a. 또는 b = CAST #( a )."],
        ["MOVE EXACT a TO b.", "값이 사라지거나 잘못되면 예외를 내는 대입이에요.", "b = EXACT #( a )."]
      ]]
    ],
    n: [
      "MOVE EXACT에서 예외가 나면 문장이 실행되지 않고 b는 그대로예요. EXACT 없이 변환 예외를 처리하면 b의 값은 정해지지 않아요.",
      "MOVE는 source에 생성자 식, 테이블 식, 계산식을 못 쓰고, 대상에 인라인 선언(DATA( ), FINAL( ))이나 쓰기 가능한 식을 못 써요. 이런 건 = 에서만 돼요.",
      "EXACT를 쓰면 source는 데이터 오브젝트만 돼요. EXACT가 없으면 함수형 메서드 호출과 일부 내장 함수도 source로 쓸 수 있어요.",
      "열거형(enumerated) 변수에 MOVE EXACT나 EXACT #( )를 쓰면 원래 안 되는 숫자 값 대입이 가능해져요."
    ],
    src: ["abenobsolete_assignments.htm", "abapmove_obs.htm", "abendata_internal_obsolete.htm"]
  };
}
