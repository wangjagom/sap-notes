// ===== 원본 전체 묶음 2: 흐름·선언·호출 (2) 내장 타입·내장 객체·피연산자 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["내장 ABAP 타입 (숫자·글자·바이트·날짜)","abenbuilt_in_types_complete.htm","d",0,"모든 ABAP 프로그램에서 바로 쓸 수 있는 기본 타입이에요. 숫자(b, s, i, int8, p, decfloat16, decfloat34, f), 글자(c, n, string), 바이트(x, xstring), 날짜·시각(d, t, utclong)이 있어요. b와 s는 내부용이라 직접 선언에 못 써요.","DATA gv_i    TYPE i.\nDATA gv_amt  TYPE p LENGTH 15 DECIMALS 2.\nDATA gv_text TYPE c LENGTH 20.\nDATA gv_num  TYPE n LENGTH 10.\nDATA gv_raw  TYPE x LENGTH 16.\nDATA gv_date TYPE d.\nDATA gv_ts   TYPE utclong.",""],
["제네릭 ABAP 타입 (any, data, clike ...)","abenbuilt_in_types_generic.htm","d",0,"속성 일부만 정한 '느슨한' 타입이에요. 필드 심볼과 형식 파라미터 타입 지정에만 쓰고, 실제 값이 들어올 때 그 타입이 제네릭 타입의 범위 안인지 검사해요. TYPE REF TO 뒤에는 data와 object만 쓸 수 있어요.","METHODS show\n  IMPORTING iv_any  TYPE any\n            iv_text TYPE csequence\n            it_tab  TYPE ANY TABLE.\n\nFIELD-SYMBOLS <lv_num> TYPE numeric.\nDATA lr_any TYPE REF TO data.",""],
["space (공백 상수)","abenspace.htm","d",0,"프로그램 어디서나 쓸 수 있는 내장 상수예요. 타입 c, 길이 1이고 공백 한 글자를 담고 있어요. 이름 space는 다른 용도로 쓸 수 없어요.","DATA gv_flag TYPE c LENGTH 1.\n\nIF gv_flag = space.\n  gv_flag = 'X'.\nENDIF.",""],
["me (자기 참조)","abenme.htm","oo",0,"인스턴스 메서드 안에서 자동으로 쓸 수 있는 지역 참조 변수예요. 지금 메서드를 실행 중인 객체 자신을 가리켜요. 값을 바꿀 수 없는 상수처럼 다뤄요.","METHOD set_carrid.\n  me->mv_carrid = iv_carrid.   \" 속성과 파라미터 이름이 비슷할 때\n  lcl_log=>add( me ).          \" 자기 자신을 넘기기\nENDMETHOD.",""],
["내장 함수 문법·숨김","abenbuilt_in_functions_syntax.htm","expr",0,"내장 함수를 부르는 두 가지 모양(이름 없는 인수 하나, 이름 붙은 인수 여러 개)과, 같은 이름의 메서드가 있을 때 함수가 가려지는 규칙이에요.","DATA(lv_len) = strlen( lv_text ).                   \" 이름 없는 인수\nDATA(lv_sub) = substring( val = lv_text off = 2 len = 3 ).  \" 이름 있는 인수",""],
["생성자 연산자 개요 (NEW, VALUE, CONV ...)","abenconstructor_expressions.htm","expr",0,"생성자 식은 '연산자 타입( 파라미터 )' 모양으로 값을 만들어 돌려줘요. 타입 자리에 #을 쓰면 놓인 자리에서 타입을 추론해요. 연산자는 NEW, VALUE, CONV, CORRESPONDING, CAST, REF, EXACT, REDUCE, FILTER, COND, SWITCH가 있어요.","DATA gt_carr TYPE STANDARD TABLE OF scarr WITH EMPTY KEY.\n\ngt_carr = VALUE #( ( carrid = 'LH' ) ( carrid = 'AA' ) ).\nDATA(lo)   = NEW lcl_flight( ).\nDATA(gv_s) = CONV string( 42 ).\nDATA(gv_t) = COND #( WHEN lines( gt_carr ) > 0 THEN `있음` ELSE `없음` ).",""],
["피연산자 위치 (읽기·쓰기)","abenoperands_data_objects.htm","asg",0,"문장에서 데이터 객체가 놓이는 자리는 값을 읽는 읽기 위치와 값을 바꾸는 쓰기 위치로 나뉘어요. 읽기 위치에는 리터럴·상수·식도 오지만, 쓰기 위치에는 바꿀 수 있는 데이터 객체만 와요.","DATA gv_text TYPE c LENGTH 10.\n\ngv_text = 'ABAP'.          \" 왼쪽: 쓰기 위치, 오른쪽: 읽기 위치\ngv_text+4(3) = '7.5'.      \" 오프셋/길이도 쓰기 위치에 올 수 있어요\nDATA(gv_up) = to_upper( gv_text ).  \" 함수는 읽기 위치",""],
["컴포넌트 선택자 (- -> => ~ ->*)","abenoperands_names.htm","asg",0,"구조체·객체·클래스·인터페이스의 구성 요소를 부를 때 쓰는 기호예요. 구조체는 -, 객체는 ->, 클래스 정적 성분은 =>, 인터페이스 성분은 ~, 데이터 참조의 대상은 ->*로 불러요. 여러 개를 이어서(chaining) 쓸 수 있어요.","gs_flight-carrid = 'LH'.                \" 구조체 컴포넌트\nlo_flight->mv_seats = 10.               \" 인스턴스 속성\nlcl_flight=>gv_count += 1.              \" 정적 속성\nlo_flight->lif_print~print( ).          \" 인터페이스 메서드\nlr_data->* = 5.                         \" 데이터 참조 대상\nlo_plan->get_flight( )->ms_data-carrid = 'AA'.  \" 이어 쓰기",""],
["오프셋/길이 (dobj+off(len))","abenoffset_length.htm","str",0,"글자형·바이트형 데이터 객체의 일부분을 '+오프셋(길이)'로 직접 가리켜요. 오프셋은 0부터 세요. 읽기 위치와 쓰기 위치 모두에 쓸 수 있어요.","DATA gv_date TYPE d VALUE '20261204'.\n\nDATA(gv_year)  = gv_date(4).      \" 2026\nDATA(gv_month) = gv_date+4(2).    \" 12\ngv_date+6(2) = '01'.              \" 일자만 바꾸기",""],
["! (이름 이스케이프)","abennames_escaping.htm","asg",0,"이름 앞에 !를 붙이면 그 단어를 ABAP 예약어가 아니라 피연산자 이름으로 읽어요. 예약어와 같은 이름의 파라미터·변수를 구별할 때 써요.","METHODS set\n  IMPORTING !value TYPE i\n            !data  TYPE string.",""],
["피연산자 지정 방법 (정적·괄호 동적)","abenoperands_specifying.htm","test",0,"피연산자 이름을 적는 방법은 세 가지예요. 이름을 직접 적는 정적 지정, 괄호 안 데이터 객체의 내용을 이름으로 쓰는 동적 지정 (name), 그리고 문장마다 정한 특별한 동적 지정이에요.","DATA gv_tab TYPE string VALUE `SCARR`.\nDATA gt_rows TYPE STANDARD TABLE OF scarr WITH EMPTY KEY.\n\nSELECT * FROM (gv_tab) INTO TABLE @gt_rows.     \" 동적 테이블 이름\nSORT gt_rows BY ('CARRNAME').                   \" 동적 컴포넌트 이름",""],
["연산자와 식 개요","abenoperators_expressions.htm","expr",0,"ABAP의 연산자와 식 종류를 정리한 항목이에요. 선언 연산자, 생성자 연산자, 대입·산술·문자열·비트·비교·논리 연산자가 있고, 이들로 논리식, 생성자 식, 테이블 식, 산술식, 문자열 식, 비트 식을 만들어요.","DATA(gv_sum)  = gv_a + gv_b * 2.                 \" 산술식\nDATA(gv_text) = |{ gv_sum } 건|.                 \" 문자열 식\nDATA(gs_row)  = gt_tab[ 1 ].                     \" 테이블 식\nIF gv_sum > 10 AND gv_text IS NOT INITIAL.       \" 논리식\nENDIF.",""]
);

Object.assign(DETAIL, {
"내장 ABAP 타입 (숫자·글자·바이트·날짜)": {
  lvl: "입문", pre: [],
  p: ["내장 ABAP 타입은 모두 기본 타입이고 제네릭 타입 simple에 속해요. b와 s를 빼면 TYPES, DATA, 타입 지정에 모두 쓸 수 있어요.", "p, c, n, x는 길이가 타입에 포함되지 않는 제네릭 타입이라, 선언할 때 LENGTH(p는 DECIMALS도)를 적어요. 안 적으면 표준 길이를 써요.", "처음 값을 정하지 않으면 각 타입의 초기값이 들어가요. 그 밖에 cursor라는 프로그램 전역 타입이 있는데, 지금은 i와 같고 DB 커서 변수에 써요.", "숫자 타입 고르는 요령은 [[숫자 타입 고르기 (i, int8, p, decfloat, f)]]에 있어요."],
  g: [
    ["숫자 타입", [
      ["i / int8", "4바이트 / 8바이트 정수. 초기값 0", "-2,147,483,648 ~ 2,147,483,647 / 약 ±9.2×10^18"],
      ["p", "팩 숫자. 1~16바이트(표준 8), 소수 자리 0~14. 자리 수는 2×길이-1", "금액·수량"],
      ["decfloat16 / decfloat34", "10진 부동 소수점. 8바이트 16자리 / 16바이트 34자리", ""],
      ["f", "이진 부동 소수점. 8바이트, 약 17자리", "근삿값 계산"],
      ["b / s", "1바이트 / 2바이트 정수. 내부용(DDIC INT1, INT2에 대응)", "직접 선언 불가"]
    ], ["타입", "길이·특징", "비고"]],
    ["글자·바이트 타입", [
      ["c", "텍스트 필드. 1~262,143글자(표준 1). 초기값은 모두 공백", ""],
      ["n", "숫자 텍스트. 1~262,143글자(표준 1). 숫자 0~9만 유효, 초기값은 모두 0", "우편번호, 사번"],
      ["string", "가변 길이 텍스트. 초기값은 빈 문자열", ""],
      ["x", "바이트 필드. 1~524,287바이트(표준 1). 초기값 16진 00", ""],
      ["xstring", "가변 길이 바이트 문자열", ""]
    ], ["타입", "길이·특징", "비고"]],
    ["날짜·시각 타입", [
      ["d", "날짜. 8글자 yyyymmdd. 초기값 00000000", "sy-datum"],
      ["t", "시각. 6글자 hhmmss. 초기값 000000", "sy-uzeit"],
      ["utclong", "타임스탬프. 8바이트, 0001-01-01부터 9999-12-31까지 100나노초 단위. 초기값은 특별한 빈 값", "utclong_current( )"]
    ], ["타입", "길이·특징", "비고"]]
  ],
  n: [
    "d와 t는 글자형이지만 계산에서는 숫자처럼 쓸 수 있어요. 날짜 계산은 [[날짜·시각 필드 계산 (d, t)]] 참고."
  ],
  src: [
    "abenbuilt_in.htm",
    "abenbuilt_in_types.htm",
    "abenbuiltin_types_numeric.htm",
    "abenbuiltin_types_character.htm",
    "abenbuiltin_types_byte.htm",
    "abenbuiltin_types_date_time.htm"
  ]
},
"제네릭 ABAP 타입 (any, data, clike ...)": {
  p: [
    "제네릭 타입은 여러 완전한 타입을 아우르는 불완전한 타입이에요. ASSIGN으로 필드 심볼에 연결하거나 실제 파라미터를 넘길 때, 실제 타입이 제네릭 타입의 부분 집합인지 검사해요.",
    "data로 타입을 지정하면 any와 거의 같지만, data 파라미터에는 숫자 함수, 설명 함수, 산술식을 실제 파라미터로 넘길 수 없어요.",
    "사용자가 만드는 제네릭 타입도 하나 있어요. TYPES ... TABLE OF나 DDIC 테이블 타입에서 기본 키를 적지 않았거나 일부만 적으면(또는 보조 키를 불완전하게 적으면) 제네릭 테이블 타입이 돼요."
  ],
  g: [["제네릭 타입 목록", [
    ["any / data", "모든 데이터 타입", "TYPE any"],
    ["simple", "기본 타입, 열거형, 글자형 flat 구조체", ""],
    ["clike", "글자형: c, n, string, d, t, 글자형 flat 구조체", ""],
    ["csequence", "텍스트형: c, string", ""],
    ["xsequence", "바이트형: x, xstring", ""],
    ["numeric", "숫자형: (b, s), i, int8, p, decfloat16, decfloat34, f", ""],
    ["decfloat", "decfloat16, decfloat34", ""],
    ["c / n / x / p", "길이(p는 소수 자리도)가 열려 있는 타입", "TYPE c"],
    ["any table", "모든 테이블 종류", "TYPE ANY TABLE"],
    ["index table", "STANDARD, SORTED", "TYPE INDEX TABLE"],
    ["standard table / table", "STANDARD 테이블", ""],
    ["sorted table / hashed table", "SORTED / HASHED 테이블", ""],
    ["object", "모든 객체 타입(상속 계층의 뿌리). TYPE REF TO object로만 써요.", "TYPE REF TO object"]
  ], ["타입", "아우르는 범위", "예"]]],
  n: [
    "제네릭 타입으로는 데이터 객체를 만들 수 없어요. DATA lv TYPE any. 는 문법 오류예요.",
    "제네릭으로 받은 파라미터를 다룰 때는 [[ASSIGN]]과 [[RTTS (CL_ABAP_TYPEDESCR, 실행 중 타입 정보)]]를 함께 써요."
  ]
},
"space (공백 상수)": {
  lvl: "입문", pre: [],
  g: [
    ["내장 데이터 객체", [
      ["space", "c 길이 1, 공백 한 글자", "IF lv = space."],
      ["me", "인스턴스 메서드 안의 자기 참조", "me (자기 참조)"],
      ["sy-...", "시스템 필드", "시스템 필드 sy-"]
    ], ["이름", "내용", "더 보기"]]
  ],
  n: [
    "c 고정 길이 필드처럼 뒤 공백이 대부분 무시돼요. 그래서 CONCATENATE ... SEPARATED BY space 같은 자리에서는 공백이 사라질 수 있어요. 공백을 확실히 넣으려면 문자열 리터럴 ` `를 써요.",
    "space라는 이름은 데이터 객체, 컴포넌트, 속성, 파라미터 이름으로 쓸 수 없어요."
  ],
  src: [
    "abenbuilt_in_objects.htm"
  ]
},
"me (자기 참조)": {
  lvl: "기본", pre: [],
  g: [
    ["특징", [
      ["정적 타입", "메서드를 구현한 클래스예요.", ""],
      ["값 변경", "할 수 없어요. 지역 상수처럼 다뤄요.", ""],
      ["예약어", "me는 속성, 파라미터, 지역 변수 이름으로 쓸 수 없어요.", ""],
      ["정적 메서드", "정적 메서드 안에는 me가 없어요.", ""]
    ]]
  ],
  n: [
    "하위 클래스 생성자에서 super->constructor로 상위 생성자를 부르는 동안에도 me는 만들어지는 하위 클래스 인스턴스를 가리켜요. 하지만 상위 생성자 안에서 메서드를 부르면 상위 클래스의 구현이 실행돼요."
  ]
},
"내장 함수 문법·숨김": {
  src: ["abenbuilt_in_functions.htm", "abenbuilt_in_functions_overview.htm", "abenbuilt_in_functions_hiding.htm"],
  p: [
    "이름 없는 인수 하나짜리 함수는 입력 파라미터가 하나인 함수형 메서드 호출과 같은 모양이에요. 이름 있는 인수 함수는 보통 주 인수 val과 선택 인수들로 이뤄져요.",
    "내장 함수는 기능 위치(읽기 위치)에 써요. 종류는 논리 함수, 숫자 함수, 문자열 함수, 바이트 함수, 테이블 함수, 날짜·시각 함수 등이에요.",
    "클래스 안에서는 같은 이름의 메서드가 내장 함수를 항상 가려요. 인수 수나 타입이 달라도 마찬가지예요. 정적 메서드는 그 클래스의 모든 메서드에서, 인스턴스 메서드는 인스턴스 메서드에서 가려요."
  ],
  g: [["함수 종류 (대표)", [
    ["논리 함수", "boolc, xsdbool, contains, matches, line_exists", "xsdbool( ), boolc( )"],
    ["숫자 함수", "abs, ceil, round, nmax, ipow ...", ""],
    ["문자열 함수", "strlen, substring, find, replace, condense ...", "문자열 함수 모음"],
    ["테이블 함수", "lines, line_index, line_exists", ""],
    ["날짜·시각 함수", "utclong_current, utclong_add ...", ""]
  ], ["갈래", "함수", "더 보기"]]],
  n: ["가려진 내장 함수를 클래스 안에서 쓰고 싶으면 메서드 이름을 바꾸는 수밖에 없어요. 그래서 메서드 이름을 strlen, lines 같은 내장 함수 이름으로 짓지 않아요."]
},
"생성자 연산자 개요 (NEW, VALUE, CONV ...)": {
  lvl: "기본", pre: [],
  g: [
    ["연산자", [
      ["NEW", "객체·익명 데이터 객체를 만들고 참조를 돌려줘요.", "NEW #( )"],
      ["VALUE", "구조체·테이블 등의 값을 만들어요.", "VALUE #( )"],
      ["CONV", "타입 변환", "CONV #( )"],
      ["CORRESPONDING", "이름이 같은 컴포넌트끼리 옮긴 값", "CORRESPONDING #( )"],
      ["CAST", "참조 다운캐스트", "CAST #( )"],
      ["REF", "데이터 참조 얻기", "REF #( )"]
    ], ["연산자", "만드는 것", "더 보기"]]
  ],
  n: [
    "#로 타입을 추론할 수 없는 자리(예: 제네릭 파라미터)에서는 타입을 직접 적어야 해요.",
    "생성자 식 안에서 LET으로 보조 변수를 선언할 수 있어요. [[LET ... IN (식 안 지역 선언)]] 참고.",
    "나머지 옵션과 주의는 [[생성자 연산자 개요 (NEW, VALUE, CONV ...), 세부]]에 모아 뒀어요."
  ]
},
"피연산자 위치 (읽기·쓰기)": {
  lvl: "심화", pre: [],
  g: [
    ["읽기 위치에 올 수 있는 것", [
      ["리터럴, 상수, 변수", "이름, 필드 심볼 <fs>, 완전한 타입의 데이터 참조 dref->*", ""],
      ["텍스트 심볼", "text-idf (idf는 세 글자 ID)", "text-001"],
      ["오프셋/길이", "글자형·바이트형의 부분", "lv+2(3)"],
      ["테이블 본문", "itab[] (헤더 줄이 있는 옛 테이블 구별용)", ""],
      ["함수·식", "내장 함수, 함수형 메서드, 생성자 식, 테이블 식, 계산식", ""]
    ], ["항목", "설명", "예"]],
    ["쓰기 위치에 올 수 있는 것", [
      ["바꿀 수 있는 데이터 객체", "변수, 필드 심볼, dref->* (리터럴, 상수, 텍스트 심볼, 바꿀 수 없는 형식 파라미터는 안 돼요)", ""],
      ["오프셋/길이", "flat 글자형·바이트형의 부분", "lv+4(2) = '01'."],
      ["선언식", "DATA( ), FINAL( ), FIELD-SYMBOL( )", ""],
      ["쓸 수 있는 식", "NEW class( )->attr, CAST type( )->dobj, 테이블 식 itab[ ... ]", "lt[ 1 ]-seatsocc = 0."]
    ], ["항목", "설명", "예"]]
  ],
  src: [
    "abenoperands.htm",
    "abendata_objects_usage_reading.htm",
    "abendata_objects_usage_writing.htm"
  ]
},
"컴포넌트 선택자 (- -> => ~ ->*)": {
  lvl: "심화", pre: [],
  g: [
    ["선택자", [
      ["struct-comp", "구조체 컴포넌트. 왼쪽에는 구조체, 구조체를 돌려주는 메서드 호출, 테이블 식이 올 수 있어요.", "gs_f-carrid"],
      ["ref->comp", "객체(또는 데이터 참조가 가리키는 구조체)의 컴포넌트. 왼쪽은 참조 변수나 참조를 돌려주는 식이에요.", "lo->mv_a, lr_struc->carrid"],
      ["class=>comp", "클래스의 정적 컴포넌트. 인스턴스가 없어도 돼요. 인터페이스의 타입·상수도 intf=>로 불러요.", "lcl_a=>gv_cnt"],
      ["intf~comp", "클래스 안에서 구현한 인터페이스 컴포넌트", "lo->lif_a~run( )"],
      ["dref->*", "데이터 참조가 가리키는 데이터 객체 전체", "lr_i->* = 1."],
      ["ref->(name)", "동적 컴포넌트 이름 (ASSIGN 등)", "ASSIGN lo->('MV_A') TO <fs>."]
    ], ["모양", "의미", "예"]]
  ],
  n: [
    "이어 쓰기 규칙: - 왼쪽 전체는 구조체여야 하고, -> 왼쪽 전체는 참조 변수여야 하고, =>는 이름 맨 앞에 한 번만 올 수 있어요.",
    "빈 참조에 ->*를 쓰면 잡을 수 없는 실행 오류 DATREF_NOT_ASSIGNED가 나요. ASSIGN에서는 예외가 아니라 sy-subrc로 알려줘요.",
    "제네릭 data 참조의 ->*는 대부분 위치에 쓸 수 있지만, DEFAULT 값, 테이블 컴포넌트, 인덱스 테이블을 기대하는 자리에는 못 써요.",
    "인터페이스 컴포넌트는 가능하면 클래스 참조의 intf~comp보다 인터페이스 참조 변수로 부르는 게 가이드라인이에요."
  ],
  src: [
    "abenstructure_component_selector.htm",
    "abenobject_component_selector.htm",
    "abenclass_component_selector.htm",
    "abeninterface_component_selector.htm",
    "abendereferencing_operator.htm",
    "abencomponent_chaining_selector.htm"
  ]
},
"오프셋/길이 (dobj+off(len))": {
  lvl: "기본", pre: ["substring( )"],
  p: ["오프셋 off와 길이 len은 i 타입 양의 정수예요. 오프셋만 적으면 거기서 끝까지, 길이만 적으면 처음부터 len만큼이에요. len 자리에 *를 쓰면 데이터 객체 끝까지예요.", "쓸 수 있는 대상은 기본 글자형·바이트형과, 글자형 컴포넌트만 있는(또는 첫 조각이 글자형인) flat 구조체예요. 글자형은 글자 단위, 나머지는 바이트 단위로 세요.", "범위를 벗어나면 정적으로 알 수 있을 때는 문법 오류, 아니면 CX_SY_RANGE_OUT_OF_BOUNDS 예외가 나요. ASSIGN만 예외적으로 필드 경계 밖을 가리킬 수 있어요."],
  g: [
    ["부분의 타입", [
      ["c → c, n → n", "같은 타입", ""],
      ["d, t → n", "날짜·시각의 부분은 n이에요.", "gv_date(4) → n 길이 4"],
      ["string → string, xstring → xstring", "같은 타입. string에는 길이 0도 돼요.", ""],
      ["x → x", "같은 타입", ""],
      ["구조체 → c", "구조체 길이와 정확히 같으면 구조체 자체로 다뤄요.", ""]
    ], ["원래 타입", "부분 타입", "예"]]
  ],
  n: [
    "오프셋을 숫자 리터럴로 적을 때 앞에 +/- 부호를 붙일 수 없어요.",
    "string은 쓰기 위치에서 오프셋/길이를 쓸 수 없어요. 읽기 위치나 substring( )을 써요.",
    "가능하면 [[substring( )]] 같은 함수가 읽기 쉽고 안전해요."
  ]
},
"! (이름 이스케이프)": {
  lvl: "심화", pre: [],
  g: [
    ["규칙", [
      ["!name", "name을 피연산자로 읽어요.", "!value"],
      ["체인 앞", "!는 이어 쓴 이름의 맨 앞에만 붙일 수 있어요. 선택자 뒤 컴포넌트 앞에는 못 붙여요.", "!struc-comp"],
      ["문장 첫 단어", "키워드로 시작하는 문장의 첫 단어에는 효과가 없어요.", ""]
    ]]
  ],
  n: [
    "메서드 파라미터 선언에서 가장 많이 봐요. 이클립스(ADT)의 자동 생성 코드가 파라미터 앞에 !를 붙여요."
  ]
},
"피연산자 지정 방법 (정적·괄호 동적)": {
  lvl: "심화", pre: [],
  g: [
    ["세 가지 방법", [
      ["정적 지정", "이름을 직접 적어요. 데이터 객체 이름을 적으면 그 내용이 아니라 이름 자체를 써요.", "SORT itab BY carrid."],
      ["괄호 안 동적 지정 (name)", "괄호 안 글자형 데이터 객체의 내용이 이름이에요. 대문자로 적어야 하는 경우가 많아요.", "SORT itab BY (gv_comp)."],
      ["문장별 동적 지정", "문장에 따라 리터럴이나 데이터 객체 내용을 그대로 쓰는 특별한 모양이에요.", "CALL FUNCTION gv_name"]
    ], ["방법", "설명", "예"]]
  ],
  n: [
    "동적 지정의 내용이 맞지 않으면 실행 중에 예외가 나요. 사용자 입력을 그대로 넣지 말고 화이트리스트로 검사해요(코드 주입 방지)."
  ]
},
"연산자와 식 개요": {
  lvl: "기본", pre: [],
  g: [
    ["연산자", [
      ["선언 연산자", "DATA( ), FINAL( ), FIELD-SYMBOL( )", "DATA(lv) = 1."],
      ["생성자 연산자", "NEW, VALUE, CONV, CORRESPONDING, CAST, REF, EXACT, REDUCE, FILTER, COND, SWITCH", ""],
      ["대입 연산자", "=, ?=, +=, -=, *=, /=, &&=", ""],
      ["산술 연산자", "+ - * / DIV MOD **", ""],
      ["비트 연산자", "BIT-AND BIT-OR BIT-XOR BIT-NOT", ""],
      ["문자열 연산자", "&& 와 문자열 템플릿 |...|", ""]
    ], ["갈래", "연산자", "예"]],
    ["식이 오는 위치", [
      ["쓰기 위치", "선언식, NEW/CAST의 ->, 테이블 식", ""],
      ["읽기 위치", "논리식, 생성자 식, 테이블 식, 메시 경로, 산술식, 문자열 식, 비트 식", ""],
      ["함수", "내장 함수, 함수형 메서드, 메서드 체인", ""]
    ], ["위치", "올 수 있는 것", "비고"]]
  ],
  n: [
    "나머지 옵션과 주의는 [[연산자와 식 개요, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenoperands_expressions.htm",
    "abenoperators.htm",
    "abenexpressions.htm",
    "abenfunctions_expressions.htm"
  ]
}
});
