// ===== 원본 전체 묶음 1: 내부 데이터 처리 (1) 대입·변환·계산 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["대입 변환 규칙 (기본 타입)","abenconversion_elementary.htm","asg",0,"타입이 다른 변수끼리 대입할 때 값이 어떻게 바뀌는지 정한 규칙이에요. 타입이 같으면(호환) 그대로 복사하고, 다르면 이 규칙대로 바꾼 뒤 넣어요. 바꿀 수 없는 값이면 예외가 나요.","DATA lv_c TYPE c LENGTH 6 VALUE '12.5'.\nDATA lv_i TYPE i.\nDATA lv_n TYPE n LENGTH 6.\n\nlv_i = lv_c.   \" 13 (반올림)\nlv_n = lv_i.   \" 000013 (오른쪽 맞춤, 앞을 0으로 채움)",""],
["대입 변환 규칙 (구조체·테이블)","abenconversion_struc.htm","asg",0,"구조체나 인터널 테이블을 다른 타입에 대입할 때의 규칙이에요. 평평한(flat) 구조체는 조각(fragment) 모양이 맞아야 하고, 인터널 테이블은 줄 타입만 맞으면 대입할 수 있어요.","TYPES: BEGIN OF ty_a,\n         carrid TYPE c LENGTH 3,\n         connid TYPE n LENGTH 4,\n       END OF ty_a.\nDATA ls_a TYPE ty_a.\nDATA lv_text TYPE c LENGTH 7.\n\nlv_text = 'LH 0400'.\nls_a = lv_text.   \" 글자만 있는 구조체라 c처럼 대입돼요",""],
["업캐스트·다운캐스트 (=, ?=)","abapmove_cast.htm","asg",0,"참조 변수끼리 대입하는 규칙이에요. 더 구체적인 타입에서 더 일반적인 타입으로 넣는 업캐스트는 =로, 반대 방향인 다운캐스트는 ?= (또는 CAST)로 해요. 다운캐스트는 실행할 때 검사해서 맞지 않으면 예외가 나요.","DATA lo_any TYPE REF TO object.\nDATA lo_flight TYPE REF TO lcl_flight.\n\nlo_any = NEW lcl_flight( ).      \" 업캐스트\nlo_flight ?= lo_any.             \" 다운캐스트\nlo_flight = CAST #( lo_any ).    \" 같은 다운캐스트",""],
["CL_ABAP_CORRESPONDING","abencl_abap_corresponding.htm","asg",0,"구조체나 인터널 테이블 사이에서 이름이 같은 필드끼리 옮기는데, 어떤 필드를 어디로 옮길지(매핑)를 실행 중에 정할 수 있는 시스템 클래스예요. CORRESPONDING #( ) 의 동적 버전이에요.","DATA(lt_map) = VALUE cl_abap_corresponding=>mapping_table(\n  ( level = 0 kind = cl_abap_corresponding=>mapping_component\n    srcname = 'CARRID' dstname = 'AIRLINE' ) ).\n\nDATA(lo_mapper) = cl_abap_corresponding=>create(\n  source      = ls_src\n  destination = ls_dst\n  mapping     = lt_map ).\n\nlo_mapper->execute( EXPORTING source = ls_src\n                    CHANGING  destination = ls_dst ).",""],
["다중 대입 (a = b = c)","abapmove_multiples.htm","asg",0,"한 문장에서 같은 값을 여러 변수에 차례로 넣어요. 오른쪽부터 왼쪽으로 한 단계씩 대입해요.","DATA: lv_a TYPE string,\n      lv_b TYPE string,\n      lv_c TYPE string.\n\nlv_a = lv_b = lv_c = `LH`.",""],
["숫자 타입 고르기 (i, int8, p, decfloat, f)","abennumber_types.htm","asg",0,"계산에 쓰는 숫자 타입의 차이예요. 개수·순번은 i, 금액·수량처럼 소수 자리가 정해진 값은 p, 자리가 크게 달라지는 소수는 decfloat34를 써요. f는 이진 소수라 0.815 같은 값을 정확히 못 담아요.","DATA lv_count TYPE i.                        \" 개수, 순번\nDATA lv_price TYPE p LENGTH 16 DECIMALS 2.   \" 금액\nDATA lv_rate  TYPE decfloat34.               \" 자리 수가 자유로운 소수\n\nlv_count += 1.\nlv_price = '1234.56'.",""],
["계산 타입 (산술식)","abenarith_type.htm","asg",0,"산술식은 '계산 타입' 하나로 계산해요. 식에 들어간 타입 중 범위가 가장 큰 타입이 계산 타입이 되고, 중간 결과도 그 타입으로 계산해요. 그래서 같은 식이라도 결과를 받는 변수 타입에 따라 답이 달라질 수 있어요.","DATA lv_i TYPE i.\nDATA lv_p TYPE p LENGTH 8 DECIMALS 2.\n\nlv_i = 7 / 2.   \" 계산 타입 i → 4 (반올림)\nlv_p = 7 / 2.   \" 계산 타입 p → 3.50",""]
);

Object.assign(DETAIL, {
"대입 변환 규칙 (기본 타입)": {
  src: ["abenconversion_rules.htm", "abenconversion_type_c.htm", "abenconversion_type_n.htm", "abenconversion_type_string.htm", "abenconversion_type_ibs.htm", "abenconversion_type_p.htm", "abenconversion_type_decfloat.htm", "abenconversion_type_f.htm", "abenconversion_type_d.htm", "abenconversion_type_t.htm", "abenconversion_type_x.htm", "abenconversion_type_utclong.htm", "abennumerical_value.htm"],
  p: [
    "대입은 세 가지 경우로 나뉘어요. ① 두 타입이 호환되면(타입, 길이, 소수 자리가 모두 같으면) 바꾸지 않고 그대로 복사해요. ② 호환되지 않지만 변환 규칙이 있으면 규칙대로 바꿔서 넣어요. ③ 변환 규칙도 없으면 대입할 수 없어요. 문법 검사에서 걸리거나 실행 중에 잡을 수 없는 오류가 나요.",
    "변환하다 값이 대상 타입의 범위를 넘거나 숫자로 읽을 수 없으면 CX_SY_CONVERSION_ERROR의 하위 예외가 나요. TRY ... CATCH로 잡을 수 있어요. 예외가 난 뒤 대상 변수의 값은 믿으면 안 돼요.",
    "날짜(d), 시각(t), 타임스탬프(utclong)끼리는 변환 규칙이 없거나 제한적이에요. 예를 들어 d → t는 대입할 수 없어요.",
    "값을 잃지 않을 때만 대입하고 싶으면 [[EXACT #( )]]를, 타입을 바꿔서 넘기고 싶으면 [[CONV #( )]]를 써요."
  ],
  g: [
    ["글자 → 숫자", [
      ["c, string → i, int8", "수학 표기(-12.5)나 상거래 표기(12.5-)로 된 숫자여야 해요. 소수는 반올림해요. 공백만 있으면 0이에요.", "lv_i = '12.5'.  \" 13"],
      ["c, string → p", "대상의 소수 자리에 맞춰 반올림해요.", "lv_p = '3.456'.  \" DECIMALS 2면 3.46"],
      ["c, string → decfloat16/34", "과학 표기(1.5E3)도 읽을 수 있어요. 자리 수를 넘으면 16자리나 34자리로 반올림해요.", ""],
      ["c, string → f", "과학 표기로 읽어요.", ""],
      ["숫자가 아닌 글자", "CX_SY_CONVERSION_NO_NUMBER 예외가 나요.", "lv_i = 'ABC'.  \" 예외"],
      ["범위를 넘는 값", "CX_SY_CONVERSION_OVERFLOW 예외가 나요.", ""],
      ["string 길이 0", "숫자 대상에는 0이 들어가요.", ""]
    ], ["원본 → 대상", "결과", "예"]],
    ["숫자 → 글자", [
      ["i, p → c", "상거래 표기로 오른쪽에 맞춰 넣어요. 음수는 맨 뒤에 -가 붙고, 양수는 그 자리가 공백이에요.", "lv_c = -12.  \" '      12-'"],
      ["i, p → string", "공백 없이 숫자와 부호 자리만큼의 길이가 돼요.", ""],
      ["i, p → n", "절댓값만 오른쪽 맞춤으로 넣고 앞은 0으로 채워요. 짧으면 왼쪽이 잘려요. p는 정수로 반올림해요.", "lv_n = 13.  \" '000013'"]
    ], ["원본 → 대상", "결과", "예"]],
    ["글자끼리", [
      ["c → c", "왼쪽부터 넣어요. 뒤 공백은 옮기지 않아요. 대상이 길면 오른쪽을 공백으로 채우고, 짧으면 오른쪽이 잘려요.", ""],
      ["c → string", "뒤 공백을 뺀 길이가 돼요.", "CONV string( 'abcd    ' )  \" `abcd`"],
      ["c → n", "숫자만 골라 오른쪽에 맞추고 앞을 0으로 채워요. 숫자가 아닌 글자는 버려요.", "lv_n = 'A1B2'.  \" '000012'"],
      ["n → c, string", "c와 같은 규칙이에요.", ""],
      ["n → n", "오른쪽에 맞추고 앞을 0으로 채워요. 짧으면 왼쪽이 잘려요.", ""]
    ], ["원본 → 대상", "결과", "예"]],
    ["날짜·시각", [
      ["c → d", "길이 8짜리 c처럼 넣어요. yyyymmdd가 아니면 잘못된 날짜가 들어가요(예외 없음).", ""],
      ["c → t", "길이 6짜리 c처럼 넣지만, 뒤 공백도 옮기고 남는 자리는 0으로 채워요.", ""],
      ["d → i", "0001-01-01부터 며칠째인지 숫자가 돼요. 잘못된 날짜면 0이에요.", "lv_i = sy-datum.  \" 날짜 계산에 써요"],
      ["d → n", "왼쪽부터 넣고, 짧으면 오른쪽이 잘려요.", "n LENGTH 4에 넣으면 연도만 남아요"],
      ["d ↔ t", "변환 규칙이 없어요. 문법 오류나 실행 오류가 나요.", ""],
      ["c, string → utclong", "2026-12-04T10:30:00 같은 타임스탬프 글자여야 해요. 아니면 CX_SY_CONVERSION_NO_DATE_TIME 예외가 나요.", "CONV utclong( '2026-12-04 10:30:00' )"]
    ], ["원본 → 대상", "결과", "예"]]
  ],
  n: [
    "c 타입의 뒤 공백은 대입할 때 거의 항상 무시돼요. 뒤 공백까지 string에 옮기려면 CONCATENATE ... RESPECTING BLANKS를 써요.",
    "호환되는 타입끼리 대입할 때는 값을 검사하지 않아요. 잘못된 날짜가 이미 들어 있으면 그대로 복사돼요.",
    "숫자를 사람이 읽을 글자로 바꿀 때는 변환보다 문자열 템플릿의 서식 옵션이나 WRITE ... TO가 나아요."
  ]
},
"대입 변환 규칙 (구조체·테이블)": {
  src: ["abenconversion_flat_flat.htm", "abenconversion_flat_elementary.htm", "abenunicode_fragment_view.htm", "abenconversion_itab.htm", "abenconversion_mesh.htm", "abenconversion_enumerated.htm"],
  p: [
    "평평한(flat) 구조체는 문자열이나 인터널 테이블 같은 깊은(deep) 구성 요소가 없는 구조체예요. 시스템은 이런 구조체를 '조각(fragment)'으로 나눠 봐요. 글자형 필드가 이어진 부분이 한 조각, 숫자 필드 하나가 한 조각이 되는 식이에요.",
    "두 구조체의 조각 모양이 같으면 그대로 대입돼요. 다르면 원칙적으로 대입할 수 없어요. 이름은 보지 않으니, 이름이 같은 필드끼리 옮기려면 [[CORRESPONDING #( )]]나 [[MOVE-CORRESPONDING]]을 써요."
  ],
  g: [
    ["구조체", [
      ["평평한 구조체 → 평평한 구조체", "조각 모양이 같으면 그대로 복사해요. 길이만 다르면 짧은 쪽 길이까지 옮기고, 대상이 더 길면 나머지는 초기값이에요.", ""],
      ["p 필드가 든 구조체", "p 필드는 길이만 보고 소수 자리는 보지 않아요. 소수점 위치가 바뀔 수 있으니 조심해요.", ""],
      ["글자만 있는 구조체 ↔ 단일 필드", "구조체를 c 필드처럼 다뤄요. 단일 필드는 어떤 기본 타입이든 괜찮아요.", "ls_a = 'LH 0400'."],
      ["글자 아닌 필드가 섞인 구조체 ↔ 단일 필드", "단일 필드는 c여야 하고, 구조체 앞부분이 그만큼 긴 글자 조각이어야 해요. 그 조각만 주고받아요.", ""],
      ["열거형 필드가 든 구조체", "열거형 필드는 따로 한 조각이에요. 두 구조체의 같은 위치에 같은 타입으로 있어야 해요.", ""]
    ], ["경우", "규칙", "예"]],
    ["인터널 테이블", [
      ["itab → itab", "줄 타입만 호환되거나 변환 가능하면 돼요. 테이블 종류, 키, 줄 수는 상관없어요.", "lt_sorted = lt_standard."],
      ["대입 과정", "대상 테이블을 먼저 비우고, 원본 줄마다 새 줄을 만들어 넣어요. 정렬 테이블이면 자동으로 정렬돼요.", ""],
      ["itab ↔ 테이블 아닌 변수", "대입할 수 없어요. 문법 오류나 OBJECTS_MOVE_NOT_SUPPORTED 실행 오류가 나요.", ""]
    ], ["경우", "규칙", "예"]],
    ["그 밖", [
      ["메시(mesh)", "메시 타입끼리는 호환될 때만 대입해요.", ""],
      ["열거형", "같은 열거형 타입끼리만 대입해요. 기본 타입 값과 주고받으려면 CONV를 써요.", "lv_num = CONV i( lv_enum )."]
    ], ["경우", "규칙", "예"]]
  ],
  n: [
    "구조체끼리 바로 대입하는 코드는 필드 하나만 추가돼도 깨질 수 있어요. 이름이 같은 필드끼리 옮기는 CORRESPONDING이 더 안전해요.",
    "조각 모양 때문에 문법 오류가 나면 ABAP 편집기의 오류 메시지 옆 정보 버튼으로 두 구조체의 조각 모양을 볼 수 있어요."
  ]
},
"업캐스트·다운캐스트 (=, ?=)": {
  src: ["abenset_references.htm", "abenconversion_references.htm", "abenconversion_references_data.htm", "abenconversion_references_objects.htm"],
  p: [
    "참조 변수에는 정적 타입(선언한 타입)과 동적 타입(실제로 가리키는 객체의 클래스)이 있어요. 업캐스트는 정적 타입이 더 일반적인 쪽(상위 클래스, 인터페이스, object)으로 넣는 거예요. 항상 안전해서 =로 해요.",
    "다운캐스트는 일반적인 쪽에서 구체적인 쪽으로 넣는 거예요. 실제 객체가 그 타입이 맞는지 실행할 때만 알 수 있어서 ?= 나 [[CAST #( )]]를 써야 해요. 맞지 않으면 CX_SY_MOVE_CAST_ERROR 예외가 나고 대상 변수는 원래 값을 그대로 가져요.",
    "데이터 참조도 같은 원리예요. TYPE REF TO data처럼 일반 타입으로 된 참조를 TYPE REF TO i처럼 완전한 타입의 참조로 넣을 때가 다운캐스트예요."
  ],
  g: [
    ["객체 참조 업캐스트 (=)", [
      ["클래스 → 상위 클래스", "대상 클래스가 같거나 상위 클래스면 돼요.", "lo_vehicle = lo_car."],
      ["클래스 → 인터페이스", "원본 클래스가 그 인터페이스를 구현하면 돼요.", "lif_print = lo_car."],
      ["인터페이스 → 인터페이스", "대상이 같거나 포함된(component) 인터페이스면 돼요.", ""],
      ["아무거나 → object", "object는 모든 클래스의 맨 위라서 항상 돼요.", "lo_any = lo_car."]
    ]],
    ["다운캐스트 (?=, CAST)", [
      ["상위 → 하위 클래스", "실제 객체가 하위 클래스여야 해요.", "lo_car ?= lo_vehicle."],
      ["CAST 타입( 참조 )", "식 안에서 바로 다운캐스트해요. 임시 변수가 필요 없어요.", "CAST lcl_car( lo_vehicle )->drive( )."],
      ["IS INSTANCE OF", "다운캐스트 전에 될지 미리 확인해요.", "IF lo_vehicle IS INSTANCE OF lcl_car."],
      ["CASE TYPE OF ... WHEN TYPE ... INTO", "실제 클래스에 따라 나누고 그 타입 변수로 받아요.", ""]
    ]],
    ["데이터 참조", [
      ["완전한 타입 → data", "업캐스트예요. =로 돼요.", "DATA lr_any TYPE REF TO data.\nlr_any = REF #( lv_count )."],
      ["data → 완전한 타입", "다운캐스트예요. 실제 데이터 타입이 맞아야 해요.", "lr_int ?= lr_any."],
      ["구조체 타입끼리", "필드 구성이 같아도 같은 구조체 타입으로 선언한 게 아니면 서로 맞지 않아요.", ""]
    ]]
  ],
  n: [
    "?= 왼쪽에는 인라인 선언 DATA( )를 쓸 수 없어요. =에는 쓸 수 있어요.",
    "초기 참조(아무것도 안 가리키는 참조)는 다운캐스트해도 예외가 나지 않아요.",
    "상속 트리에서 서로 다른 가지에 있는 클래스끼리는 =도 ?=도 쓸 수 없어요. 문법 오류가 나요.",
    "?=는 다중 대입(a = b = c)에 쓸 수 없어요. 옛 형태 MOVE ... ?TO 대신 ?=를 써요."
  ]
},
"CL_ABAP_CORRESPONDING": {
  src: ["abencl_abap_corresponding_1.htm", "abencl_abap_corresponding_3.htm", "abencl_abap_corresponding_2.htm"],
  p: [
    "먼저 CREATE 메서드로 매핑 객체를 만들고, 그 객체의 EXECUTE를 여러 번 불러 써요. 매핑 객체를 만드는 데 시간이 들어서 한 번 만들어 여러 번 쓸 때 좋아요.",
    "매핑 규칙은 MAPPING_TABLE 타입 인터널 테이블에 줄로 적어요. 규칙에 없는 필드는 이름이 같은 필드끼리 옮겨요."
  ],
  g: [
    ["메서드", [
      ["CREATE( source destination mapping [discarding_duplicates] )", "매핑 객체를 만들어요. source, destination에는 옮길 구조체나 테이블(타입 정보용)을 넘겨요.", ""],
      ["EXECUTE( source [keeping_lines] CHANGING destination )", "실제로 옮겨요. keeping_lines가 없으면 대상 테이블을 먼저 비워요.", ""],
      ["CREATE_WITH_VALUE( ... )", "필드에 고정값이나 기본값을 넣는 규칙도 쓸 수 있어요(MAPPING_TABLE_VALUE의 VALUE 열).", ""],
      ["CREATE_USING( destination using mapping ) / EXECUTE_USING", "조회용(lookup) 테이블에서 값을 찾아 넣어요. CORRESPONDING ... USING의 동적 버전이에요.", ""]
    ], ["메서드", "하는 일", "예"]],
    ["매핑 테이블의 KIND 값", [
      ["mapping_component (1)", "SRCNAME 필드를 DSTNAME 필드로 옮겨요.", ""],
      ["mapping_except_component (2)", "SRCNAME 필드는 이름이 같아도 옮기지 않아요.", ""],
      ["mapping_except_all (3)", "그 단계의 이름 같은 필드는 모두 옮기지 않아요.", ""],
      ["mapping_discarding_duplicates (9)", "원본 테이블의 중복 줄을 버려요. 대상은 고유 키가 있어야 해요.", ""],
      ["mapping_value (16)", "VALUE에 든 값을 항상 넣어요(CREATE_WITH_VALUE).", ""],
      ["mapping_default_value (32)", "원본 필드가 초기값일 때만 VALUE 값을 넣어요(CREATE_WITH_VALUE).", ""]
    ], ["값", "뜻", "예"]]
  ],
  n: [
    "구조체끼리 옮길 때 대상의 나머지 필드는 원래 값을 유지해요. CORRESPONDING에 BASE를 쓴 것과 같아요.",
    "중첩된 인터널 테이블도 항상 풀어서 옮겨요(CORRESPONDING의 DEEP과 같아요).",
    "같은 단계(LEVEL)에 있는 필드끼리만 매핑할 수 있어요. 하위 구조체의 필드를 위 단계 필드로 옮길 수 없어요.",
    "잘못된 파라미터를 넘기면 CX_CORR_DYN_ERROR 예외가 나요."
  ]
},
"다중 대입 (a = b = c)": {
  g: [["모양", [
    ["d1 = d2 = ... = d = 값.", "먼저 d = 값을 하고, 그다음 ... = d, d1 = d2 순서로 오른쪽에서 왼쪽으로 대입해요.", "lv_a = lv_b = `LH`."]
  ]]],
  n: [
    "왼쪽 변수들은 이미 선언된 변수여야 해요. 인라인 선언 DATA( )는 쓸 수 없어요.",
    "단계마다 변환이 일어나요. 타입이 서로 다르면 값이 여러 번 바뀔 수 있으니, 그럴 때는 문장을 나눠요.",
    "참조 다운캐스트 ?=는 다중 대입에 쓸 수 없어요."
  ]
},
"숫자 타입 고르기 (i, int8, p, decfloat, f)": {
  g: [["타입", [
    ["i", "4바이트 정수예요. -2147483648 ~ 2147483647. 개수, 순번, 길이, 위치에 써요. 나눗셈은 반올림하고, 범위를 넘으면 예외가 나요.", "DATA lv_count TYPE i."],
    ["int8", "8바이트 정수예요. 약 ±922경까지예요. i로 모자랄 때 써요.", "DATA lv_big TYPE int8."],
    ["p", "고정 소수점 수예요. LENGTH(1~16바이트)와 DECIMALS(소수 자리)를 정해요. 금액, 수량처럼 소수 자리가 정해진 값에 써요. 계산은 i보다 조금 느려요.", "DATA lv_price TYPE p LENGTH 16 DECIMALS 2."],
    ["decfloat16 / decfloat34", "10진 부동 소수점이에요. 16자리 / 34자리까지 정확해요. 소수 자리 수가 값마다 달라질 때 써요.", "DATA lv_rate TYPE decfloat34."],
    ["f", "이진 부동 소수점이에요. 계산은 빠르지만 0.815 같은 10진 소수를 정확히 못 담아요(0.81499999...). 대부분 decfloat34로 대신해요.", ""],
    ["b, s (INT1, INT2)", "1바이트, 2바이트 정수예요. 프로그램에서 직접 쓸 수 없고 Dictionary 타입 INT1, INT2로만 생겨요. 계산할 때는 i처럼 다뤄요.", ""]
  ], ["타입", "특징과 쓰는 곳", "예"]]],
  n: [
    "n(숫자 텍스트)은 숫자 타입이 아니라 글자 타입이에요. 우편번호, 계좌번호처럼 숫자로 된 '글자'에 쓰고 계산에는 쓰지 않아요.",
    "p 타입은 소수 자리 수가 전체 자리 수보다 크지 않게 정해요. 그렇지 않으면 DB나 XML로 바꿀 때 예외가 날 수 있어요.",
    "모든 숫자 타입을 함께 가리키는 일반 타입은 numeric이에요."
  ]
},
"계산 타입 (산술식)": {
  src: ["abenarith_brackets.htm", "abenlossless_calculation.htm", "abapcompute_arith.htm"],
  order: "계산 타입은 우선순위대로 정해요: decfloat16/34가 하나라도 있으면 decfloat34 → f가 있거나 ** 를 쓰면 f → p가 있으면 p → int8이 있으면 int8 → 그 밖에는 i.",
  p: [
    "계산 타입을 정할 때는 식의 모든 피연산자와 결과를 받는 변수의 타입까지 함께 봐요. 그래서 lv_i = 7 / 2는 i로 계산해서 4(반올림)가 되고, DECIMALS 2인 p 변수에 받으면 3.50이 돼요.",
    "결과를 인라인 선언 DATA( )로 받으면 받는 변수가 아직 없으니 식에 들어간 타입만으로 계산 타입을 정해요. 이때 p가 되면 소수 자리 없는 p LENGTH 8로 선언돼요. 소수가 잘리는 일이 생기니 주의해요."
  ],
  g: [
    ["숫자가 아닌 피연산자", [
      ["d, t", "i로 보고 계산해요.", "lv_d + 1  \" 하루 뒤"],
      ["c, n, string", "p로 보고 계산해요.", ""],
      ["x, xstring", "i로 보고 계산해요.", ""],
      ["utclong", "산술식에 쓸 수 없어요. utclong_add( ) 같은 함수를 써요.", ""]
    ], ["피연산자 타입", "계산할 때", "예"]],
    ["계산 규칙", [
      ["i, int8", "중간 결과도 정수예요. 나눗셈은 반올림해요. 범위를 넘으면 CX_SY_ARITHMETIC_OVERFLOW예요.", "7 / 2 → 4"],
      ["p", "중간 결과는 소수점 위치를 고정하지 않고 31자리까지 계산해요. 넘치면 63자리로 다시 계산하고, 그래도 넘치면 CX_SY_ARITHMETIC_OVERFLOW예요.", ""],
      ["decfloat34", "34자리 정밀도로 계산해요.", ""],
      ["f", "이진 부동 소수점으로 계산해요. 결과가 플랫폼에 따라 조금 다를 수 있어요.", ""],
      ["( )", "괄호 안을 먼저 계산해요. 여는 괄호 뒤, 닫는 괄호 앞에 공백이 필요해요.", "( lv_a + lv_b ) * 2"]
    ], ["계산 타입", "규칙", "예"]],
    ["손실 없는 계산", [
      ["EXACT 타입( 산술식 )", "decfloat34로 계산하면서 반올림이 필요한 순간 CX_SY_CONVERSION_ROUNDING 예외를 내요. +, -, *, / 와 abs, round 같은 일부 함수만 쓸 수 있고, 타입에 f는 쓸 수 없어요.", "EXACT decfloat34( 1 / 3 )  \" 예외"]
    ], ["모양", "하는 일", "예"]]
  ],
  n: [
    "0으로 나누면 CX_SY_ZERODIVIDE 예외가 나요. 단, 0 / 0은 0이에요.",
    "정수 나눗셈 몫만 원하면 DIV, 나머지는 MOD를 써요. / 는 반올림해요.",
    "식이 복잡해서 계산 타입이 헷갈리면 CONV #( )로 타입을 직접 정해 줘요."
  ]
}
});
