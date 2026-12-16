// ===== 원본 전체 묶음 2: 흐름·선언·호출 (7) 논리식·비교 규칙·술어 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["논리식 (log_exp)","abenlogexp.htm","flow",0,"참 또는 거짓을 내는 조건식이에요. 비교식·술어식·술어 함수·술어 메서드 호출 같은 관계식 하나이거나, 그것들을 NOT, AND, OR, EQUIV와 괄호로 묶은 식이에요. IF, WHILE, CHECK, COND, WHERE 같은 곳에 써요.","IF ( gv_carrid = 'LH' OR gv_carrid = 'AA' )\n   AND gv_price BETWEEN 100 AND 900\n   AND lo_flight IS BOUND\n   AND NOT line_exists( gt_block[ connid = gv_connid ] ).\n  ...\nENDIF.",""],
["EQUIV (논리 동치)","abenlogexp_equiv.htm","flow",0,"두 논리식이 둘 다 참이거나 둘 다 거짓이면 참이 되는 연산자예요. NOT과 함께 쓰면 '하나만 참'인 XOR이 돼요. 우선순위는 NOT > AND > OR > EQUIV 순이에요.","IF gv_is_member = abap_true EQUIV gv_has_card = abap_true.\n  \" 둘 다 참이거나 둘 다 거짓\nENDIF.\n\nIF NOT ( gv_a > 0 EQUIV gv_b > 0 ).\n  \" 둘 중 하나만 양수 (XOR)\nENDIF.",""],
["비교 규칙 (비교 타입)","abenlogexp_rules.htm","flow",0,"타입이 다른 두 기본 피연산자를 비교할 때, 어떤 '비교 타입'으로 바꿔서 비교할지 정한 규칙이에요. 숫자끼리는 범위가 큰 숫자 타입, 숫자와 글자는 숫자 타입, 글자끼리는 길이를 맞춘 글자 비교가 기본이에요.","DATA gv_c TYPE c LENGTH 5 VALUE '00012'.\nDATA gv_i TYPE i VALUE 12.\nDATA gv_s TYPE string VALUE `AB`.\n\nIF gv_c = gv_i.   \" 비교 타입 i → 참\nENDIF.\nIF gv_s = 'AB  '. \" c의 뒤 공백 무시 → 참\nENDIF.",""],
["비교 규칙 (참조·구조체·열거형·테이블)","abenlogexp_rules_operands_struc.htm","flow",0,"기본 타입이 아닌 피연산자의 비교 규칙이에요. 참조는 같은 대상을 가리키면 같고, 구조체는 컴포넌트별로, 인터널 테이블은 줄 수부터 비교한 뒤 줄별로, 열거형은 같은 열거형끼리만 비교해요.","IF lo_a = lo_b.                 \" 같은 객체를 가리키나\nENDIF.\nIF gs_flight1 = gs_flight2.     \" 컴포넌트 전부 같나\nENDIF.\nIF gt_old <> gt_new.            \" 테이블 내용 비교\nENDIF.\nIF gv_status = ty_status-open.  \" 같은 열거형끼리\nENDIF.",""],
["BYTE-CO, BYTE-CN, BYTE-CA ... (바이트 비교)","abenlogexp_bytes.htm","flow",0,"바이트형(x, xstring) 피연산자끼리 '들어 있나'를 따지는 비교 연산자예요. 글자형의 CO, CA, CS와 같은 뜻을 바이트 단위로 해요. 결과에 따라 sy-fdpos에 위치나 길이가 들어가요.","DATA gv_x   TYPE xstring VALUE '0A0B0C'.\nDATA gv_set TYPE xstring VALUE '0A0B'.\n\nIF gv_x BYTE-CA gv_set.\n  \" 0A나 0B 중 하나라도 있어요. sy-fdpos = 0\nENDIF.\nIF gv_x BYTE-CO gv_set.\nELSE.\n  \" 0C가 있어서 거짓. sy-fdpos = 2\nENDIF.",""],
["O, Z, M (비트 패턴 비교)","abenlogexp_bitmasks.htm","flow",0,"바이트형 왼쪽 피연산자의 비트를 오른쪽 비트 마스크와 비교해요. O는 마스크의 1 비트가 모두 1인지, Z는 모두 0인지, M은 1과 0이 섞였는지 확인해요.","CONSTANTS lc_read  TYPE x LENGTH 1 VALUE '01'.\nCONSTANTS lc_write TYPE x LENGTH 1 VALUE '02'.\nDATA gv_flags TYPE x LENGTH 1 VALUE '03'.\n\nIF gv_flags O lc_read.     \" 읽기 비트가 켜져 있음\nENDIF.\nIF gv_flags Z lc_write.    \" 쓰기 비트가 꺼져 있음 → 거짓\nENDIF.",""],
["IS INSTANCE OF","abenlogexp_instance_of.htm","flow",0,"객체 참조 변수가 가리키는 객체가 어떤 클래스(또는 그 하위 클래스)의 인스턴스이거나 어떤 인터페이스를 구현했는지 확인해요. 다운캐스트 전에 검사하는 데 써요.","DATA lo_any TYPE REF TO object.\nlo_any = NEW lcl_car( ).\n\nIF lo_any IS INSTANCE OF lcl_vehicle.\n  DATA(lo_v) = CAST lcl_vehicle( lo_any ).\nENDIF.\nIF lo_any IS NOT INSTANCE OF lif_printable.\nENDIF.",""],
["IS SUPPLIED","abenlogexp_supplied.htm","flow",0,"메서드나 함수 모듈 안에서, 선택 파라미터에 호출하는 쪽이 실제 파라미터를 넘겼는지 확인해요. 출력 파라미터라면 호출자가 값을 받아 가겠다고 했는지를 알 수 있어요.","METHOD get_flights.\n  IF iv_connid IS SUPPLIED.\n    SELECT * FROM sflight WHERE carrid = @iv_carrid AND connid = @iv_connid\n      INTO TABLE @rt_flights.\n  ELSE.\n    SELECT * FROM sflight WHERE carrid = @iv_carrid INTO TABLE @rt_flights.\n  ENDIF.\n  IF ev_count IS SUPPLIED.\n    ev_count = lines( rt_flights ).\n  ENDIF.\nENDMETHOD.",""],
["contains( ), contains_any_of( ), contains_any_not_of( )","abencontains_functions.htm","str",0,"문자열 안에 어떤 부분 문자열·글자·정규식이 들어 있는지 참/거짓으로 돌려주는 술어 함수예요. 시작(start)·끝(end)·아무 곳(sub) 위치와 최소 횟수(occ)를 정할 수 있어요.","IF contains( val = gv_name sub = `air` case = abap_false ).\nENDIF.\nIF contains( val = gv_file end = `.csv` ).\nENDIF.\nIF contains( val = gv_mail pcre = `@.+\\.` ).\nENDIF.\nIF contains_any_of( val = gv_pw sub = `0123456789` ).\nENDIF.",""],
["matches( )","abenmatches_functions.htm","str",0,"문자열의 검색 범위 전체가 정규식(PCRE 또는 XPath)과 맞는지 참/거짓으로 돌려주는 술어 함수예요. 일부만 맞으면 거짓이에요.","IF matches( val = gv_connid pcre = `\\d{4}` ).\n  \" 숫자 4자리\nENDIF.\nIF NOT matches( val = gv_email pcre = `[^@\\s]+@[^@\\s]+` ).\n  MESSAGE 'Invalid e-mail' TYPE 'E'.\nENDIF.",""],
["술어 메서드 호출 (if lo->is_ok( ))","abenpredicative_method_calls.htm","flow",0,"함수형 메서드 호출 하나만으로 된 관계식이에요. 반환값이 초기값이 아니면 참, 초기값이면 거짓이에요. meth( ) IS NOT INITIAL의 줄임이에요.","IF lo_flight->is_full( ).\n  MESSAGE 'Flight is full' TYPE 'I'.\nENDIF.\n\nWHILE lo_reader->has_next( ).\n  lo_reader->next( ).\nENDWHILE.",""]
);

Object.assign(DETAIL, {
"논리식 (log_exp)": {
  lvl: "기본", pre: [],
  order: "우선순위: ( ) > NOT > AND > OR > EQUIV",
  p: ["관계식(rel_exp)의 종류: 비교식(=, <, BETWEEN, IN, CO ...), 술어식(IS INITIAL, IS BOUND, IS ASSIGNED, IS SUPPLIED, IS INSTANCE OF), 술어 함수(contains, matches, line_exists), 술어 메서드 호출이에요.", "대부분의 관계식 피연산자 자리는 일반 식 위치라서 데이터 객체, 내장 함수, 함수형 메서드, 계산식, 생성자 식, 테이블 식을 쓸 수 있어요.", "ABAP에는 진짜 불리언 타입이 없어요. 논리식의 결과를 변수에 담으려면 [[xsdbool( ), boolc( )]]로 abap_bool 값으로 바꿔요."],
  g: [
    ["불리언 연산자", [
      ["NOT log_exp", "참·거짓을 뒤집어요. 가장 강하게 묶여요.", "NOT lv IS INITIAL"],
      ["log_exp AND log_exp", "둘 다 참이면 참", ""],
      ["log_exp OR log_exp", "하나라도 참이면 참", ""],
      ["log_exp EQUIV log_exp", "참·거짓이 같으면 참", ""],
      ["( log_exp )", "괄호로 우선순위를 바꿔요. 괄호 앞뒤에 공백이 있어야 해요.", "( a OR b ) AND c"]
    ], ["모양", "의미", "예"]],
    ["쓰는 곳", [
      ["제어 문장", "IF, ELSEIF, WHILE, CHECK, ASSERT", ""],
      ["조건 식", "COND #( WHEN log_exp THEN ... )", ""],
      ["불리언 함수", "xsdbool( log_exp )", ""],
      ["인터널 테이블 WHERE", "LOOP AT ... WHERE log_exp, DELETE ... WHERE ...", ""]
    ], ["위치", "예", "비고"]]
  ],
  n: [
    "AND와 OR를 섞을 때는 괄호로 뜻을 분명하게 적어요.",
    "AND로 이은 식은 앞에서 거짓이 나오면 뒤를 계산하지 않을 수 있지만, 그 동작에 기대는 코드는 피하는 게 좋아요."
  ],
  chk: [
    "논리식 평가의 단락 평가(short-circuit) 보장 여부는 abenlogexp_boole.htm 원문을 다시 확인해요."
  ],
  src: [
    "abenabap_flow_logic.htm",
    "abenlogical_expr_func.htm",
    "abenlogexp_boole.htm",
    "abenlogexp_bracket.htm",
    "abenpredicate.htm"
  ]
},
"EQUIV (논리 동치)": {
  lvl: "심화", pre: [],
  g: [
    ["진리표", [
      ["참 EQUIV 참", "참", ""],
      ["거짓 EQUIV 거짓", "참", ""],
      ["참 EQUIV 거짓", "거짓", ""],
      ["NOT ( a EQUIV b )", "a와 b 중 하나만 참이면 참 (XOR)", ""]
    ], ["식", "결과", "비고"]]
  ],
  n: [
    "한 괄호 단계 안에서는 EQUIV로 두 식만 이을 수 있어요. 세 개 이상이면 괄호를 써요.",
    "불리언 연산자 NOT과 비교 연산자의 NOT(NOT BETWEEN, NOT IN, IS NOT)을 헷갈리지 않아요. NOT a NOT IN r는 NOT ( a NOT IN r )이에요.",
    "OR는 둘 중 하나라도 참이면 참이에요. AND보다 약하게 묶여요."
  ],
  src: [
    "abenlogexp_not.htm",
    "abenlogexp_or.htm"
  ]
},
"비교 규칙 (비교 타입)": {
  lvl: "기본", pre: ["비교 연산자 = <> < > <= >=", "CO CN CA NA CS NS CP NP"],
  p: ["호환되지 않는 기본 피연산자를 비교하면, 비교 타입이 아닌 쪽을 비교 타입으로 변환한 뒤 비교해요. 비교 타입은 내장 ABAP 타입 중 하나예요.", "계산식도 비교의 피연산자가 될 수 있어요. 산술식은 산술식의 계산 타입과 다른 쪽 타입으로, 문자열 식은 string으로, 비트 식은 x 계열로 비교 타입을 정해요."],
  g: [
    ["비교 타입 정하기 (대표)", [
      ["decfloat가 끼면", "decfloat34", ""],
      ["숫자끼리 (decfloat 없음)", "f > p > int8 > i > s > b 중 큰 쪽", "i와 p → p"],
      ["숫자 ↔ c, string, n", "숫자 쪽 타입. 단, i·s·b는 i, p와는 31자리 p", "'00012' = 12 → 참"],
      ["c ↔ c, string", "글자 비교. 짧은 c 쪽 뒤에 공백을 붙여 길이를 맞춰요.", ""],
      ["n ↔ n", "글자 비교(길이 맞춤 시 앞에 0)", ""],
      ["n ↔ c, string", "p 타입으로 비교해요(n이 숫자 문자열일 때).", ""]
    ], ["조합", "비교 타입", "예"]],
    ["비교 타입별 규칙", [
      ["숫자", "숫자 값을 비교해요. f는 반올림 오차 때문에 같음 비교가 위험해요. decfloat는 자리 수(scale, precision)를 보지 않아요.", ""],
      ["글자", "현재 코드 페이지의 이진 표현으로 비교해요. 언어별 정렬 순서(locale)는 쓰지 않아요.", "CONVERT TEXT로 locale 순서"],
      ["바이트", "바이트 값을 앞에서부터 비교해요.", ""],
      ["날짜·시각", "유효한 값이면 앞뒤 순서가 시간 순서와 같아요.", ""]
    ], ["비교 타입", "규칙", "비고"]]
  ],
  n: [
    "string과 c를 비교하면 c의 뒤 공백은 무시되지만 string의 뒤 공백은 남아요. `A ` = 'A'는 거짓일 수 있어요.",
    "변환할 수 없는 값(숫자가 아닌 글자를 숫자와 비교)이면 예외가 나요.",
    "일반 비교 연산자 =, <> 등은 [[비교 연산자 = <> < > <= >=]], 글자형 전용은 [[CO CN CA NA CS NS CP NP]]에 있어요.",
    "나머지 옵션과 주의는 [[비교 규칙 (비교 타입), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenlogexp_op.htm",
    "abenlogexp_compare_all.htm",
    "abenlogexp_rules_operands.htm",
    "abencomparison_type.htm",
    "abenlogexp_rules_operands_dobj.htm",
    "abenlogexp_numeric.htm",
    "abenlogexp_character.htm",
    "abenlogexp_byte.htm",
    "abenlogexp_date_time.htm",
    "abenlogexp_rules_expressions.htm",
    "abenlogexp_rules_expr_arith.htm",
    "abenlogexp_rules_expr_char.htm",
    "abenlogexp_rules_expr_bit.htm"
  ]
},
"비교 규칙 (참조·구조체·열거형·테이블)": {
  lvl: "심화", pre: [],
  g: [
    ["규칙", [
      ["참조 변수", "데이터 참조끼리, 객체 참조끼리만 비교해요. 같은 객체를 가리키면 같아요. 빈 참조는 어떤 참조보다 작아요.", ""],
      ["데이터 참조", "같은 주소여도 가리키는 타입이 호환되지 않으면 다르다고 봐요(구조체와 그 첫 컴포넌트처럼).", ""],
      ["무효 참조", "지워진 대상을 가리키는 초기값 아닌 참조와 비교하면 잡을 수 없는 실행 오류가 나요.", ""],
      ["호환 구조체", "컴포넌트별로(하위 구조체는 재귀적으로) 비교해요. 처음 다른 컴포넌트가 결과를 정해요.", ""],
      ["flat 구조체 (비호환)", "조각 보기가 짧은 쪽 길이까지 맞아야 해요. 짧은 쪽을 공백·초기값으로 채운 뒤 조각별로 비교해요.", ""],
      ["flat 구조체 ↔ 기본 필드", "글자형 구조체는 c 필드처럼 비교해요.", ""]
    ], ["피연산자", "규칙", "비고"]]
  ],
  n: [
    "헤더 줄이 있는 옛 테이블은 itab[]로 본문을 지정해야 테이블 비교가 돼요.",
    "나머지 옵션과 주의는 [[비교 규칙 (참조·구조체·열거형·테이블), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenlogexp_rules_operands_ref.htm",
    "abenlogexp_rules_operands_enum.htm",
    "abenlogexp_rules_operands_itab.htm",
    "abenlogexp_rules_operands_mesh.htm"
  ]
},
"BYTE-CO, BYTE-CN, BYTE-CA ... (바이트 비교)": {
  lvl: "심화", pre: [],
  g: [
    ["연산자", [
      ["BYTE-CO", "o1이 o2의 바이트로만 이뤄졌으면 참. 거짓이면 sy-fdpos = 처음 맞지 않는 바이트 위치, 참이면 o1 길이", ""],
      ["BYTE-CN", "BYTE-CO의 반대", ""],
      ["BYTE-CA", "o1에 o2의 바이트가 하나라도 있으면 참. 참이면 sy-fdpos = 처음 찾은 위치", ""],
      ["BYTE-NA", "BYTE-CA의 반대", ""],
      ["BYTE-CS", "o1에 o2 바이트열이 통째로 들어 있으면 참. 참이면 sy-fdpos = 시작 위치", ""],
      ["BYTE-NS", "BYTE-CS의 반대", ""]
    ], ["연산자", "참일 때", "비고"]]
  ],
  n: [
    "xstring이 비어 있을 때의 특수 규칙이 있어요. 예: BYTE-CA에서 한쪽이 빈 xstring이면 항상 거짓이에요."
  ]
},
"O, Z, M (비트 패턴 비교)": {
  lvl: "심화", pre: [],
  g: [
    ["연산자", [
      ["O (Ones)", "마스크의 1 비트가 o1에서 모두 1이면 참. 마스크가 모두 0이면 항상 참", ""],
      ["Z (Zeros)", "마스크의 1 비트가 o1에서 모두 0이면 참. 마스크가 모두 0이면 항상 참", ""],
      ["M (Mixed)", "마스크의 1 비트 중 o1에서 1인 것과 0인 것이 둘 다 있으면 참. 마스크가 모두 0이면 항상 거짓", ""]
    ], ["연산자", "참일 때", "비고"]]
  ],
  n: [
    "두 피연산자 모두 x나 xstring이어야 해요. o1이 짧으면 오른쪽에 16진 00을 붙이고, 다른 변환은 하지 않아요.",
    "마스크에서 0인 비트 자리는 결과에 영향을 주지 않아요."
  ]
},
"IS INSTANCE OF": {
  lvl: "심화", pre: ["CASE TYPE OF"],
  g: [
    ["판단 기준", [
      ["참조가 초기값 아님", "동적 타입(실제 객체 클래스)이 class이거나 그 하위 클래스, 또는 intf를 구현했으면 참", ""],
      ["참조가 초기값", "정적 타입이 class이거나 그 하위 클래스, 또는 intf를 포함하면 참", ""],
      ["IS NOT INSTANCE OF", "결과를 뒤집어요.", ""]
    ]]
  ],
  n: [
    "oref는 정적 타입이 클래스나 인터페이스인 객체 참조여야 해요. 필드 심볼·파라미터는 TYPE any여도 되지만 실행 중에는 객체 참조여야 해요.",
    "결과가 정적으로 항상 정해지는 경우(이미 하위 타입이 보장되는 경우)는 문법 경고가 날 수 있어요.",
    "여러 타입으로 갈라야 하면 [[CASE TYPE OF]]가 깔끔해요."
  ]
},
"IS SUPPLIED": {
  lvl: "심화", pre: [],
  g: [
    ["규칙", [
      ["쓸 수 있는 곳", "메서드와 함수 모듈 안. 선택 형식 파라미터만", ""],
      ["입력·입출력 파라미터", "호출할 때 실제 파라미터를 연결했으면 참", ""],
      ["출력 파라미터", "호출자가 받을 변수를 연결했으면 참 → 필요 없는 계산을 건너뛸 수 있어요.", ""],
      ["IS NOT SUPPLIED", "결과를 뒤집어요.", ""]
    ]]
  ],
  n: [
    "CALL FUNCTION ... STARTING NEW TASK로 불린 함수 모듈에서는 평가되지 않아요. 업데이트 함수 모듈, 오래된 RFC 라이브러리에서 부른 경우에도 특별 규칙이 있어요.",
    "DEFAULT 값이 있는 파라미터도 실제로 넘겼는지만 따져요. 값이 기본값과 같은지는 상관없어요."
  ]
},
"contains( ), contains_any_of( ), contains_any_not_of( )": {
  lvl: "기본", pre: [],
  g: [
    ["모양", [
      ["contains( val = t sub = s )", "t 안 어디에든 s가 있으면 참", ""],
      ["contains( val = t start = s ) / end = s", "검색 범위의 시작 / 끝에 s가 있으면 참", ""],
      ["contains( val = t pcre = re ) / xpath = re", "정규식과 맞는 부분이 있으면 참", ""],
      ["contains_any_of( val = t sub = s )", "s의 글자 중 하나라도 t에 있으면 참", ""],
      ["contains_any_not_of( val = t sub = s )", "s에 없는 글자가 t에 하나라도 있으면 참", ""],
      ["case = abap_false", "대소문자 구분 안 함(contains만)", ""]
    ]]
  ],
  n: [
    "sub·start·end에 빈 문자열을 주면 CX_SY_STRG_PAR_VAL 예외가 나요.",
    "PCRE·XPath 정규식은 확장 모드로 컴파일돼요. 패턴 안 공백과 #는 무시되니, 넣으려면 이스케이프하거나 (?-x)로 확장 모드를 꺼요.",
    "비교 연산자 대신 쓸 수 있어요. CO는 NOT contains_any_not_of( ), CA는 contains_any_of( ), CS는 대소문자를 맞춘 contains( )예요. 술어 함수는 고정 길이 인수의 뒤 공백을 항상 무시해요.",
    "나머지 옵션과 주의는 [[contains( ), contains_any_of( ), contains_any_not_of( ), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenpredicate_functions.htm",
    "abenpredicate_functions_strgs.htm",
    "abenchar_comp_op_vs_funct.htm"
  ]
},
"matches( )": {
  lvl: "기본", pre: [],
  g: [
    ["모양", [
      ["matches( val = t pcre = re )", "범위 전체가 PCRE와 맞으면 참", ""],
      ["matches( val = t xpath = re )", "XPath 정규식", ""],
      ["case = abap_false", "대소문자 무시", ""],
      ["off, len", "검사 범위", ""],
      ["regex = re", "옛 POSIX 정규식", "쓰지 말 것"]
    ]]
  ],
  n: [
    "맞는 부분을 꺼내려면 match( ) 함수나 FIND ... PCRE를 써요."
  ]
},
"술어 메서드 호출 (if lo->is_ok( ))": {
  lvl: "기본", pre: [],
  g: [
    ["술어식 종류 (IS ...)", [
      ["IS INITIAL", "초기값인지", "IS INITIAL"],
      ["IS BOUND", "참조가 유효한지", "IS BOUND"],
      ["IS ASSIGNED", "필드 심볼이 연결됐는지", "IS ASSIGNED"],
      ["IS SUPPLIED", "선택 파라미터를 받았는지", "IS SUPPLIED"],
      ["IS INSTANCE OF", "객체 타입 검사", "IS INSTANCE OF"],
      ["meth( )", "술어 메서드 호출 = meth( ) IS NOT INITIAL", ""]
    ], ["술어", "검사", "더 보기"]]
  ],
  n: [
    "반환값 타입이 abap_bool인 '술어 메서드'(is_..., has_...)가 술어 메서드 호출에 가장 잘 맞아요.",
    "반환값이 abap_bool이 아닌 메서드도 쓸 수 있지만, 'abap_false가 아니면 참'이 아니라 '초기값이 아니면 참'이라는 점을 기억해요. 예를 들어 ' '가 아닌 'N'을 돌려주면 참이에요."
  ],
  src: [
    "abenpredicate_expressions.htm"
  ]
}
});
