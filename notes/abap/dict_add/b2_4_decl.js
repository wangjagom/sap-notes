// ===== 원본 전체 묶음 2: 흐름·선언·호출 (4) 선언문·리터럴·인라인 선언·타이핑 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["TYPES, INDICATORS (지시자 구조)","abaptypes_indicators.htm","d",0,"기존 구조체 타입에 지시자 구조(indicator structure)를 마지막 컴포넌트로 덧붙인 새 구조체 타입을 만들어요. 주로 ABAP SQL UPDATE ... INDICATORS에서 어떤 열을 바꿀지 표시하는 데 써요.","TYPES ty_upd TYPE sflight WITH INDICATORS col_ind.\n\nDATA gt_upd TYPE STANDARD TABLE OF ty_upd WITH EMPTY KEY.\ngt_upd = VALUE #( ( carrid = 'LH' connid = '0400' fldate = '20261224'\n                    price = '899.00' col_ind-price = '01' ) ).\n\nUPDATE sflight FROM TABLE @gt_upd\n       INDICATORS SET STRUCTURE col_ind.",""],
["TYPES·DATA, LOB HANDLE (LOB 핸들 구조)","abaptypes_lob_handle.htm","d",0,"DB 테이블 타입을 바탕으로, LOB 열(BLOB, CLOB)만 스트리밍·로케이터용 참조 컴포넌트로 바꾼 deep 구조체(LOB 핸들 구조)를 만들어요. ABAP SQL에서 큰 LOB을 조금씩 읽고 쓸 때 작업 영역으로 써요.","TYPES ty_doc TYPE zdoc_tab\n  READER FOR COLUMNS content.\n\nDATA gs_doc TYPE ty_doc.\nSELECT SINGLE * FROM zdoc_tab WHERE id = @gv_id INTO @gs_doc.\nWHILE gs_doc-content->data_available( ).\n  DATA(gv_chunk) = gs_doc-content->read( 1024 ).\nENDWHILE.\ngs_doc-content->close( ).",""],
["리터럴 (숫자·문자)","abenliteral.htm","d",0,"소스 코드에 값을 직접 적은 데이터 객체예요. 숫자 리터럴(12, -5), 텍스트 필드 리터럴('abc', 타입 c), 텍스트 문자열 리터럴(`abc`, 타입 string)이 있어요. 소수나 날짜는 문자 리터럴로 적어요.","DATA gv_i TYPE i VALUE 42.                              \" 숫자 리터럴 (i)\nDATA gv_p TYPE p LENGTH 8 DECIMALS 2 VALUE '12.50'.     \" 소수는 문자 리터럴\nDATA gv_c TYPE c LENGTH 3 VALUE 'LH'.                   \" 텍스트 필드 리터럴\nDATA gv_s TYPE string VALUE `LH 0400`.                  \" 텍스트 문자열 리터럴",""],
["리터럴 연산자 (&)","abenliteral_operator.htm","d",0,"같은 종류의 문자 리터럴 두 개 이상을 &로 이어 리터럴 하나로 만들어요. 컴파일할 때 합쳐지므로 긴 리터럴을 여러 줄에 나눠 적을 때 써요. 실행 중에 문자열을 잇는 &&와는 달라요.","CONSTANTS lc_sql TYPE string VALUE\n  `SELECT carrid, connid ` &\n  `FROM spfli ` &\n  `WHERE countryfr = 'DE'`.\n\nDATA(gv_msg) = 'Flight ' & 'list'.   \" 'Flight list' (뒤 공백 유지)",""],
["텍스트 심볼 (text-xxx)","abentext_symbols.htm","txt",0,"화면에 보일 글자를 프로그램의 텍스트 요소로 따로 관리해요. text-001처럼 읽고, 번역할 수 있어요.","DATA gv_title TYPE string.\n\nWRITE / text-001.                 \" 텍스트 심볼 001\ngv_title = text-t01.\nMESSAGE 'No data found'(e01) TYPE 'S'.",""],
["DATA, VALUE·READ-ONLY (data_options)","abapdata_options.htm","d",0,"DATA 선언에만 있는 두 가지 추가 문법이에요. VALUE는 변수의 처음 값을, READ-ONLY는 클래스·인터페이스 공개 속성을 밖에서는 읽기만 하게 만들어요.","DATA lv_count TYPE i VALUE 10.\nDATA lv_text  TYPE string VALUE IS INITIAL.\n\nCLASS lcl_flight DEFINITION.\n  PUBLIC SECTION.\n    DATA mv_seats TYPE i READ-ONLY.\nENDCLASS.",""],
["DATA( ) 인라인 선언","abendata_inline.htm","d",0,"쓰기 위치에서 DATA(var)로 변수를 바로 선언해요. 타입은 그 자리에서 정적으로 추론돼요. 선언은 컴파일 때 이뤄져서, 그 문장이 실제로 실행되지 않아도 변수는 있어요.","DATA(gv_count) = lines( gt_flights ).\n\nSELECT * FROM scarr INTO TABLE @DATA(gt_carr).\n\nLOOP AT gt_carr INTO DATA(gs_carr).\nENDLOOP.\n\nREAD TABLE gt_carr INTO DATA(gs_lh) WITH KEY carrid = 'LH'.\nlo_obj->get( IMPORTING ev_value = DATA(gv_value) ).",""],
["FINAL( ) 인라인 불변 변수","abenfinal_inline.htm","d",0,"FINAL(var)로 불변 변수를 인라인 선언해요. DATA( )와 같은 자리에 쓰지만, 선언한 그 자리 말고는 어디서도 값을 바꿀 수 없어요. 한 번 정하고 읽기만 하는 값에 써요.","FINAL(gv_today) = cl_abap_context_info=>get_system_date( ).\n\nSELECT * FROM sflight INTO TABLE @FINAL(gt_flights).\n\nLOOP AT gt_flights INTO FINAL(gs_f).\n  \" gs_f = ... 처럼 다시 쓰면 문법 오류예요\nENDLOOP.",""],
["LET ... IN (식 안 지역 선언)","abaplet.htm","expr",0,"생성자 식 안에서 LET으로 보조 변수나 필드 심볼을 만들고 값을 넣어요. 보조 필드는 그 식 안에서만 쓸 수 있어요. 같은 값을 여러 번 쓰거나 식을 읽기 쉽게 나눌 때 써요.","DATA(gv_text) = CONV string(\n  LET gv_rate = '1.1'\n      gv_base = 100\n  IN gv_base * gv_rate ).\n\nDATA(gt_out) = VALUE ty_texts(\n  FOR ls IN gt_flights\n  LET gv_free = ls-seatsmax - ls-seatsocc\n  IN ( |{ ls-carrid } { ls-connid }: { gv_free }| ) ).",""],
["타이핑 (TYPE any, TYPE data ...)","abentyping.htm","d",0,"형식 파라미터와 필드 심볼에 타입을 지정하는 것을 타이핑이라고 해요. 완전한 타입으로 지정하면 기술 속성이 정확히 맞아야 하고, 제네릭 타입으로 지정하면 그 범위 안의 어떤 타입이든 받아요.","METHODS write_any IMPORTING iv_val TYPE any.        \" 제네릭\nMETHODS write_tab IMPORTING it_tab TYPE INDEX TABLE. \" 제네릭 테이블\nMETHODS write_one IMPORTING is_row TYPE sflight.     \" 완전한 타입\n\nFIELD-SYMBOLS <ls_row> TYPE LINE OF ty_flights.\nFIELD-SYMBOLS <lv_num> TYPE numeric.",""],
["타이핑 검사 규칙","abentyping_check.htm","d",0,"실제 파라미터를 형식 파라미터에 넘기거나 메모리를 필드 심볼에 연결할 때 타입이 맞는지 검사하는 규칙이에요. 리터럴, 함수형 메서드 반환값, 함수·식을 실제 파라미터로 넘길 때는 특별 규칙이 있어요.","METHODS show IMPORTING iv_len TYPE i\n                       iv_txt TYPE c.     \" c는 길이가 제네릭\n\nshow( iv_len = 10 iv_txt = 'Hello' ).     \" 리터럴: 값 전달, 길이 5\nshow( iv_len = strlen( lv_s ) * 2\n      iv_txt = to_upper( lv_c ) ).        \" 식·함수도 넘길 수 있어요",""]
);

Object.assign(DETAIL, {
"TYPES, INDICATORS (지시자 구조)": {
  lvl: "심화", pre: [],
  p: ["새 타입은 원래 구조체의 컴포넌트를 모두 가지고, 맨 끝에 지시자 구조 ind를 하나 더 가져요. 지시자 구조는 원래 구조체의 1단계 컴포넌트와 같은 이름·순서의 컴포넌트를 가지며, 기본 타입은 x 길이 1이에요.", "AS BITFIELD를 쓰면 하위 구조체 대신 컴포넌트마다 1비트씩인 x 타입 바이트 필드(압축 지시자 구조)가 돼요.", "UPDATE ... INDICATORS에서는 인라인 선언을 쓸 수 없어서 이 문법이 특히 쓸모 있어요. UPDATE에는 실제 지시자 구조만 되고 압축 지시자 구조(BITFIELD)는 안 돼요."],
  g: [
    ["모양", [
      ["TYPES t TYPE struct WITH INDICATORS ind", "지시자 컴포넌트 타입은 x LENGTH 1", ""],
      ["... WITH INDICATORS ind TYPE type", "지시자 컴포넌트 타입을 직접 정해요.", "TYPE abap_bool"],
      ["... WITH INDICATORS ind AS BITFIELD", "압축 지시자 구조(비트 필드)", "SELECT의 null 지시자"]
    ]]
  ],
  n: [
    "하위 구조체, 참조, 테이블 컴포넌트도 1단계 컴포넌트 하나당 지시자 하나로 다뤄요.",
    "SELECT ... INDICATORS NULL STRUCTURE로 null 지시자를 받을 때도 같은 구조를 써요."
  ]
},
"TYPES·DATA, LOB HANDLE (LOB 핸들 구조)": {
  lvl: "심화", pre: [],
  p: ["지정하지 않은 열은 TYPE dbtab과 똑같이 만들고, 지정한 LOB 열은 같은 이름의 LOB 핸들 컴포넌트(클래스·인터페이스 참조)로 만들어요.", "한 구조는 읽기용 또는 쓰기용 중 하나로만 만들 수 있어요. 읽기용은 READER, LOCATOR, LOB HANDLE만, 쓰기용은 WRITER, LOCATOR만 써요. 같은 열을 두 타입에 겹쳐 지정하거나 불필요하게 나눠 적으면 안 돼요.", "DATA에도 같은 모양(DATA dobj TYPE dbtab lob_handle_type FOR lob_handle_columns)이 있어요."],
  g: [
    ["lob_handle_type (컴포넌트 정적 타입)", [
      ["READER", "BLOB: CL_ABAP_DB_X_READER, CLOB: CL_ABAP_DB_C_READER", "읽기 스트리밍"],
      ["WRITER", "BLOB: CL_ABAP_DB_X_WRITER, CLOB: CL_ABAP_DB_C_WRITER", "쓰기 스트리밍"],
      ["LOCATOR", "BLOB: CL_ABAP_DB_X_LOCATOR, CLOB: CL_ABAP_DB_C_LOCATOR", "로케이터"],
      ["LOB HANDLE", "BLOB: IF_ABAP_DB_BLOB_HANDLE, CLOB: IF_ABAP_DB_CLOB_HANDLE", "읽기 전용, 실제 종류는 실행 중 결정"]
    ], ["추가 문법", "정적 타입", "쓰임"]],
    ["lob_handle_columns (대상 열)", [
      ["COLUMNS b1 c1 ...", "개별 BLOB·CLOB 열", ""],
      ["ALL [OTHER] BLOB COLUMNS", "(나머지) 모든 BLOB 열", ""],
      ["ALL [OTHER] CLOB COLUMNS", "(나머지) 모든 CLOB 열", ""],
      ["ALL [OTHER] COLUMNS", "(나머지) 모든 LOB 열", ""]
    ], ["모양", "대상", "비고"]]
  ],
  n: [
    "READER와 WRITER, WRITER와 LOB HANDLE은 한 TYPES 문에 같이 못 써요.",
    "ALL OTHER ... 를 쓰려면 앞에 COLUMNS로 개별 열을 적어도 하나 적어야 하고, ALL OTHER 뒤에는 다른 열 지정이 올 수 없어요.",
    "GEOM_EWKB 타입 열은 BLOB으로 지원되지 않아요."
  ],
  chk: [
    "예제의 zdoc_tab은 CLOB 열 content를 가진 가상의 테이블이에요. 실제 서버에서 LOB 열이 있는 테이블로 바꿔 시험해요."
  ],
  src: [
    "abaptypes_lob_handle_type.htm",
    "abaptypes_lob_handle_columns.htm",
    "abapdata_lob_handle.htm"
  ]
},
"리터럴 (숫자·문자)": {
  lvl: "입문", pre: [],
  g: [
    ["리터럴 종류", [
      ["숫자 리터럴 123, -5", "숫자 31자리까지. -2,147,483,648~2,147,483,647이면 i, 넘으면 p(15자리까지 8바이트, 16~31자리 16바이트)예요.", "lv = -12."],
      ["텍스트 필드 리터럴 '...'", "타입 c, 길이는 따옴표 안 글자 수(뒤 공백 포함). 1~255글자. ''는 공백 한 글자예요. 작은따옴표는 ''로 두 번 적어요.", "'It''s'"],
      ["텍스트 문자열 리터럴 `...`", "타입 string, 255글자까지. ``는 길이 0 빈 문자열. 백쿼트는 ``로 두 번 적어요.", "`abc`"],
      ["'literal'(idf)", "텍스트 심볼 idf가 있으면 그것을, 없으면 리터럴을 써요. 문자열 리터럴에는 못 붙여요.", "'Total'(t01)"]
    ], ["모양", "규칙", "예"]]
  ],
  n: [
    "숫자 리터럴에는 소수점이나 지수 표기를 쓸 수 없어요. 소수는 '12.5'처럼 문자 리터럴로 적고, 필요하면 CONV로 바꿔요.",
    "int8 숫자 리터럴은 없어요. CONV int8( ... )를 써요.",
    "-5(붙여 쓴 부호)는 숫자 리터럴이지만 - 5(띄어 쓴 부호)는 실행 중에 계산하는 산술식이에요.",
    "나머지 옵션과 주의는 [[리터럴 (숫자·문자), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenobjects_statements.htm",
    "abenuntyped_number_literals.htm",
    "abenuntyped_character_literals.htm"
  ]
},
"리터럴 연산자 (&)": {
  lvl: "심화", pre: [],
  g: [
    ["규칙", [
      ["'...' & '...'", "텍스트 필드 리터럴끼리. 뒤 공백도 그대로 유지해요.", ""],
      ["`...` & `...`", "텍스트 문자열 리터럴끼리", ""],
      ["|...| & |...|", "문자열 템플릿도 이을 수 있어요.", ""],
      ["섞기", "'...'와 `...`를 섞을 수 없어요. 숫자 리터럴에는 못 써요.", ""],
      ["길이", "합친 결과도 255글자를 넘을 수 없어요. 더 길면 실행 중에 &&로 이어요.", ""]
    ]]
  ],
  n: [
    "괄호 안 동적 지정, 쉼표로 나눈 괄호 목록(WHERE ... IN ( ... )), 네이티브 SQL 안에서는 리터럴 연산자를 쓸 수 없어요."
  ]
},
"텍스트 심볼 (text-xxx)": {
  lvl: "기본", pre: ["WRITE", "MESSAGE"],
  g: [
    ["모양", [
      ["text-idf", "idf는 영숫자와 _로 된 세 글자 ID예요. 현재 로드된 텍스트 풀에서 읽어요.", "text-001"],
      ["'literal'(idf)", "텍스트 심볼이 있으면 대신 쓰고, 없으면 리터럴을 써요.", "'Error'(e01)"],
      ["없는 ID", "text-idf는 초기값인 c 길이 1 필드처럼 다뤄져요.", ""]
    ]]
  ],
  n: [
    "타입은 c이고 길이는 텍스트 요소에서 정한 최대 길이(mlen)예요. 상수처럼 읽기 위치에만 써요.",
    "번역 환경과 연결되니 화면에 보이는 텍스트는 텍스트 심볼로 관리해요. 번역하면 길어질 수 있으니 최대 길이를 넉넉히 잡아요.",
    "text라는 이름의 구조체를 만들면 세 글자 컴포넌트와 충돌해요. 구조체 이름을 text로 짓지 않아요.",
    "텍스트 심볼은 SE38 > 이동 > 텍스트 요소에서 관리해요."
  ],
  chk: [
    "텍스트 요소 메뉴 경로(SE38 > 이동 > 텍스트 요소)는 시스템에서 확인해요."
  ]
},
"DATA, VALUE·READ-ONLY (data_options)": {
  lvl: "기본", pre: [],
  g: [
    ["추가 문법", [
      ["VALUE val", "처음 값. 리터럴이나 상수만 돼요. LOAD-OF-PROGRAM 전에 들어가요.", "VALUE 'X'"],
      ["VALUE IS INITIAL", "타입의 초기값(안 적은 것과 같아요)", ""],
      ["READ-ONLY", "클래스의 PUBLIC SECTION이나 인터페이스의 속성을 밖에서는 읽기만 하게 해요. 클래스 안 메서드(하위 클래스 포함)와 친구는 바꿀 수 있어요.", "DATA mv TYPE i READ-ONLY."]
    ]]
  ],
  n: [
    "인터페이스의 DATA에는 VALUE를 못 써요. 구현 클래스에서 INTERFACES ... DATA VALUES로 정해요.",
    "VALUE 값의 타입이 다르면 프로그램을 생성할 때 변환해요. 변환할 수 없어도 문법 오류가 아니라 생성 시 예외가 나요. utclong은 올바른 타임스탬프 글자여야 해요.",
    "인터널 테이블과 참조 변수에는 VALUE IS INITIAL만 쓸 수 있어요.",
    "옛 COMMON PART는 [[DATA, COMMON PART]]예요."
  ]
},
"DATA( ) 인라인 선언": {
  lvl: "기본", pre: [],
  p: ["인라인 선언은 '바로 앞에 DATA var TYPE ... 문을 쓴 것'의 줄임으로 이해하면 돼요. 타입은 그 쓰기 위치의 피연산자 타입에서 완전히 정적으로 정해져야 해요.", "같은 문장의 읽기 위치에서는 방금 선언한 변수를 쓸 수 없어요. 대입문의 오른쪽에는 인라인 선언이 올 수 없어요.", "인라인 선언은 지역 문맥을 새로 열지 않아요. IF나 LOOP 블록 안에서 선언해도 그 프로시저 전체에서 유효하고, 같은 문맥에서 같은 이름으로 두 번 선언할 수 없어요."],
  g: [
    ["대표 선언 위치", [
      ["DATA(v) = 식.", "대입 왼쪽", ""],
      ["LOOP AT itab INTO DATA(wa)", "작업 영역", "REFERENCE INTO DATA(r)도 돼요"],
      ["READ TABLE ... INTO DATA(wa)", "", ""],
      ["SELECT ... INTO @DATA(wa) / INTO TABLE @DATA(itab)", "ABAP SQL 결과", "테이블은 STANDARD, 빈 키"],
      ["meth( IMPORTING p = DATA(v) )", "메서드의 출력 파라미터", "RECEIVING r = DATA(v)"],
      ["FIND ... MATCH COUNT DATA(n)", "문장의 결과 자리", ""]
    ], ["위치", "설명", "비고"]]
  ],
  n: [
    "현재 문맥에 data라는 이름의 데이터 객체가 있으면 DATA(var)를 data의 오프셋/길이 접근으로 읽어요(문법 경고). data라는 이름을 쓰지 않아요.",
    "가이드라인: 인라인 선언은 지역적으로만 써요. 프로시저 앞부분의 넓은 범위 변수는 DATA 문으로 선언하는 게 읽기 쉬워요.",
    "나머지 옵션과 주의는 [[DATA( ) 인라인 선언, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abeninline_declarations.htm"
  ]
},
"FINAL( ) 인라인 불변 변수": {
  lvl: "기본", pre: [],
  g: [
    ["DATA( )와 비교", [
      ["선언 위치", "DATA( )와 같아요. 단 OPEN CURSOR 뒤에는 못 써요(CLOSE CURSOR에서 다시 쓰기 때문이에요).", ""],
      ["다시 쓰기", "다른 쓰기 위치에서 바꾸면 문법 오류나 잡을 수 없는 실행 오류 MOVE_TO_LIT_NOTALLOWED_NODATA가 나요.", ""],
      ["반복", "LOOP ... INTO FINAL(wa)처럼 루프 안에 있으면 실행 중 여러 번 값이 들어가요. 그래도 다른 자리에서는 못 바꿔요.", ""]
    ], ["항목", "설명", "비고"]]
  ],
  n: [
    "final이라는 이름의 데이터 객체가 있으면 FINAL(var)는 오프셋/길이 접근으로 읽혀요."
  ]
},
"LET ... IN (식 안 지역 선언)": {
  lvl: "심화", pre: [],
  p: ["LET 식은 그 식(또는 하위 식)보다 먼저 계산돼요. 보조 필드는 선언한 곳부터 식 안의 피연산자 위치에서 쓸 수 있고, 식 밖에서는 정적으로 접근할 수 없어요.", "보조 필드는 현재 프로시저·프로그램의 데이터 객체와 같은 이름 공간에 있어요. 이미 있는 이름으로 만들 수 없고, LET 뒤에 같은 이름의 변수를 선언할 수도 없어요.", "같은 이름의 보조 필드를 다른 식에서 다시 쓰면 처음 선언한 타입을 따라야 해요."],
  g: [
    ["모양과 쓰는 곳", [
      ["LET v = rhs IN", "보조 변수. 타입은 rhs에서 추론해요.", "LET gv_x = 2 IN"],
      ["LET <fs> = wrexpr IN", "보조 필드 심볼. 쓸 수 있는 식(테이블 식 등)에 연결해요.", "LET <ls> = lt[ 1 ] IN"],
      ["CONV, VALUE, NEW, REF, EXACT, CORRESPONDING ... ( LET ... IN ... )", "생성자 식 맨 앞", ""],
      ["COND #( LET ... IN WHEN ... )", "조건 식 맨 앞이나 THEN 뒤", ""],
      ["FOR ... LET ... IN", "반복마다 계산", ""],
      ["REDUCE #( INIT ... FOR ... LET ... NEXT ... )", "", ""]
    ], ["모양", "설명", "예"]]
  ],
  src: [
    "abenlocal_expr_declarations.htm"
  ]
},
"타이핑 (TYPE any, TYPE data ...)": {
  lvl: "기본", pre: [],
  p: ["타이핑이 정하는 것: ① 실제 파라미터·메모리를 넘길 때 검사할 타입 ② 형식 파라미터·필드 심볼을 쓸 수 있는 피연산자 위치 ③ 정적 접근에 쓸 타입 속성이에요.", "제네릭 타이핑: TYPE 뒤에 제네릭 타입(object 제외)이나, LIKE 뒤에 제네릭으로 타입 지정된 필드 심볼·파라미터를 적어요. 실제 타입이 제네릭 타입의 부분 집합인지 검사하고, 나머지 속성은 실제 파라미터에서 받아요. 메서드 파라미터는 모든 제네릭 타입이 되지만, 서브루틴 파라미터와 필드 심볼은 '아무것도 안 적는' 완전 제네릭 타이핑을 못 써요.", "완전한 타이핑: TYPE 뒤에 제네릭이 아닌 타입(DDIC, CDS, 전역 클래스 공개 타입, 지역 TYPES, 내장 타입), LIKE 뒤에 데이터 객체를 적어요. 실제 파라미터의 기술 속성이 정확히 같아야 해요(리터럴은 예외). TYPE REF TO data/object도 완전한 타이핑으로 쳐요."],
  g: [
    ["모양", [
      ["TYPE generic_type", "제네릭 타이핑", "TYPE any, TYPE csequence, TYPE ANY TABLE"],
      ["LIKE <generic_fs> | generic_para", "다른 제네릭 필드 심볼·파라미터의 타이핑을 따라요.", ""],
      ["TYPE complete_type", "완전한 타이핑", "TYPE sflight"],
      ["TYPE LINE OF table_type", "테이블 타입의 줄 타입", "TYPE LINE OF ty_flights"],
      ["TYPE REF TO type", "참조 변수 타이핑", "TYPE REF TO lcl_a"],
      ["LIKE dobj / LIKE LINE OF itab / LIKE REF TO dobj", "데이터 객체 기준", ""]
    ]]
  ],
  n: [
    "제네릭으로 받은 파라미터를 인터널 테이블 위치(LOOP AT 등)에 쓰려면 알맞은 테이블 종류 제네릭 타입(ANY TABLE, INDEX TABLE ...)으로 타이핑해야 해요.",
    "열거형을 기대하는 읽기 위치에는 같은 열거형 타입의 피연산자만 와요. 제네릭 파라미터는 쓰기 위치에서는 돼요."
  ],
  src: [
    "abentyping_syntax.htm",
    "abentyping_generic.htm",
    "abentyping_complete.htm"
  ]
},
"타이핑 검사 규칙": {
  lvl: "심화", pre: [],
  p: ["일반 규칙은 필드 심볼에 데이터 객체를 연결할 때와, 이름 있는 데이터 객체를 입력·입출력·출력 파라미터에 넘길 때 엄격하게 적용돼요.", "값 전달 파라미터에도 참조 전달 기준으로 검사해요. 그래서 필요 이상으로 엄격할 때가 있어요.", "참조 변수는 업캐스트만 되고 다운캐스트는 안 돼요. 참조 타입 입력 파라미터는 프로시저 안에서 바꾸지 않을 때만 업캐스트가 돼요. 서브루틴 파라미터에는 업캐스트도 안 돼요."],
  g: [
    ["특별 규칙", [
      ["리터럴", "c·string 리터럴, i·p 숫자 리터럴은 원래는 안 맞는 타입에도 넘길 수 있어요. 항상 값 전달이 되고, 범위를 넘으면 잡을 수 없는 예외가 나요.", "d 파라미터에는 8글자 문자 리터럴"],
      ["리터럴 → 제네릭 파라미터", "남은 속성(길이 등)을 리터럴 내용에서 정해요.", "TYPE c ← 'Hello' → 길이 5"],
      ["함수형 메서드 반환값 (식 위치)", "반환값 타입과 피연산자 타입이 호환돼야 해요. 제네릭 p 파라미터에 넘기면 소수 자리만 물려받고 길이는 16이에요.", ""],
      ["RECEIVING r = a", "일반 타이핑 규칙 대신 변환 가능하기만 하면 돼요. 참조는 업캐스트만 돼요.", ""],
      ["함수·식을 실제 파라미터로", "메서드 입력 파라미터, 함수 모듈 입력 파라미터, NEW·RAISE EXCEPTION의 입력에 넘길 수 있어요. 왼쪽부터, 안쪽부터 계산한 뒤 호출해요.", "show( strlen( lv ) )"],
      ["숫자 함수·산술식", "메서드에서는 숫자형이나 any로 타이핑한 입력 파라미터에만 넘길 수 있어요.", ""]
    ], ["경우", "규칙", "예"]]
  ],
  n: [
    "동적 메서드 호출에도 같은 규칙이 적용되지만 실행 중 처리 비용이 크니, 식 대신 보조 변수를 넘기는 게 좋아요. 함수 모듈 호출은 항상 동적이라 규칙이 더 느슨해요.",
    "시스템 필드(sy-...)는 실제 파라미터로 넘기지 않아요. 호출 중에 값이 바뀔 수 있어요.",
    "나머지 옵션과 주의는 [[타이핑 검사 규칙, 세부]]에 모아 뒀어요."
  ],
  chk: [
    "리터럴 검사 표(타입별 요구 조건)의 n, p, t, x 항목은 abentyping_literals.htm 원문 표로 다시 확인해요."
  ],
  src: [
    "abentyping_check_general.htm",
    "abentyping_return_values.htm",
    "abentyping_literals.htm",
    "abentyping_arith_expr.htm"
  ]
}
});
