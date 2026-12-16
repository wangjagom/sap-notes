// ===== 원본 전체 묶음 1: 내부 데이터 처리 (2) 숫자 함수·숫자 클래스 =====
D.push(
["abs( ), sign( ), ceil( ), floor( ), trunc( ), frac( )","abennumerical_functions.htm","expr",0,"숫자 하나를 받아 절댓값, 부호, 올림, 내림, 정수 부분, 소수 부분을 돌려주는 내장 함수예요.","DATA gv_p TYPE p LENGTH 8 DECIMALS 2 VALUE '-12.34'.\n\nDATA(gv_abs)   = abs( gv_p ).     \" 12.34\nDATA(gv_ceil)  = ceil( gv_p ).    \" -12.00\nDATA(gv_floor) = floor( gv_p ).   \" -13.00\nDATA(gv_trunc) = trunc( gv_p ).   \" -12.00\nDATA(gv_frac)  = frac( gv_p ).    \" -0.34",""],
["ipow( )","abenpower_function.htm","expr",0,"거듭제곱을 계산해요. ** 연산자와 달리 계산 타입이 f로 바뀌지 않아서 결과가 더 정확하고 보통 더 빨라요.","DATA(gv_pow) = ipow( base = '1.2' exp = 2 ).   \" 1.44\nDATA(gv_kb)  = ipow( base = 2 exp = 10 ).      \" 1024",""],
["nmax( ), nmin( )","abennmax_nmin_functions.htm","expr",0,"숫자 2~9개 중에서 가장 큰 값 또는 가장 작은 값을 돌려줘요.","DATA(gv_max) = nmax( val1 = gv_a val2 = gv_b val3 = gv_c ).\nDATA(gv_min) = nmin( val1 = gv_price val2 = 1000 ).",""],
["sqrt( ), exp( ), log( ), sin( ) 등 부동 소수점 함수","abenfloating_point_functions.htm","expr",0,"제곱근, 지수, 로그, 삼각 함수 같은 수학 함수예요. 인수가 decfloat면 decfloat34로, 아니면 f로 계산해요.","DATA(gv_root) = sqrt( CONV decfloat34( 2 ) ).\nDATA(gv_ln)   = log( CONV decfloat34( 10 ) ).",""],
["round( ), rescale( )","abendec_floating_point_functions.htm","expr",0,"10진 부동 소수점 값을 정한 소수 자리(dec)나 유효 자릿수(prec)로 반올림해요. rescale은 자리를 늘려 0을 붙일 수도 있어요. 결과 타입은 항상 decfloat34예요.","DATA(gv_r1) = round( val = '1234.56789' dec = 2 ).    \" 1234.57\nDATA(gv_r2) = round( val = '1234.56789' dec = -2 ).   \" 1.2E+3\nDATA(gv_r3) = round( val = '2.5' dec = 0\n                     mode = cl_abap_math=>round_half_even ).   \" 2\nDATA(gv_s)  = rescale( val = '1.5' dec = 3 ).          \" 1.500",""],
["CL_ABAP_MATH 등 숫자 시스템 클래스","abencl_abap_math.htm","expr",0,"숫자 타입의 최솟값·최댓값 상수, 반올림 방식 상수, 10진 부동 소수점 도우미, 큰 정수와 유리수 계산 클래스예요.","DATA(gv_max_i) = cl_abap_math=>max_int4.   \" 2147483647\n\n\" 글자 → decfloat34 (반올림 정보까지 받기)\ncl_abap_decfloat=>read_decfloat34(\n  EXPORTING string = `12.3456`\n  IMPORTING value  = DATA(gv_dec) ).",""],
["난수 (CL_ABAP_RANDOM)","abenrandom_number_class.htm","expr",0,"의사 난수(Mersenne Twister)를 만드는 시스템 클래스예요. 타입마다 전용 클래스가 있어요.","DATA(lo_rnd) = cl_abap_random_int=>create(\n                 seed = CONV i( sy-uzeit )\n                 min  = 1\n                 max  = 100 ).\nDATA(gv_dice) = lo_rnd->get_next( ).",""]
);

Object.assign(DETAIL, {
"abs( ), sign( ), ceil( ), floor( ), trunc( ), frac( )": {
  lvl: "기본", pre: [],
  g: [
    ["함수", [
      ["abs( x )", "절댓값이에요.", "abs( -5 )  \" 5"],
      ["sign( x )", "음수면 -1, 0이면 0, 양수면 1이에요.", "sign( -5 )  \" -1"],
      ["ceil( x )", "x보다 작지 않은 가장 작은 정수예요(올림).", "ceil( '1.2' )  \" 2"],
      ["floor( x )", "x보다 크지 않은 가장 큰 정수예요(내림).", "floor( '-1.2' )  \" -2"],
      ["trunc( x )", "정수 부분이에요. 음수면 결과도 음수예요.", "trunc( '-1.7' )  \" -1"],
      ["frac( x )", "소수 부분이에요. 음수면 결과도 음수예요.", "frac( '-1.7' )  \" -0.7"]
    ], ["함수", "결과", "예"]]
  ],
  n: [
    "산술식 밖에서는 인수 타입이 결과 타입이 돼요. 산술식 안에서는 식 전체의 계산 타입으로 계산해요.",
    "인수가 숫자 타입이 아니면 d, t, x는 i로, c, n, string은 p로 바꿔서 계산해요. utclong은 쓸 수 없어요.",
    "항상 x = trunc( x ) + frac( x )가 성립해요."
  ]
},
"ipow( )": {
  lvl: "심화", pre: [],
  g: [
    ["파라미터", [
      ["base = 값", "밑이에요. 어떤 숫자 타입이든 돼요. 결과 타입은 이 값으로 정해져요.", ""],
      ["exp = n", "지수예요. i 타입으로 바꿔서 써요.", ""]
    ], ["파라미터", "뜻", "예"]]
  ],
  n: [
    "base가 0이면 exp는 0 이상이어야 해요.",
    "'1.2' ** 2 는 계산 타입이 f라서 1.4399999999999999가 되지만, ipow( base = '1.2' exp = 2 )는 1.44예요."
  ]
},
"nmax( ), nmin( )": {
  lvl: "심화", pre: ["cmax( ), cmin( )"],
  g: [
    ["파라미터", [
      ["val1 = a val2 = b", "꼭 넣어야 하는 두 값이에요.", ""],
      ["val3 ... val9", "더 넣을 값이에요. val3부터 빈칸 없이 차례로 채워요.", ""]
    ], ["파라미터", "뜻", "예"]]
  ],
  n: [
    "모든 인수로 계산 타입을 정하고, 그 타입으로 비교해요. 결과 타입도 그 계산 타입이에요.",
    "글자 중 가장 큰(작은) 값은 [[cmax( ), cmin( )]]를 써요."
  ]
},
"sqrt( ), exp( ), log( ), sin( ) 등 부동 소수점 함수": {
  lvl: "심화", pre: [],
  g: [
    ["함수", [
      ["sqrt( x )", "제곱근이에요. x ≥ 0이어야 해요.", ""],
      ["exp( x )", "e의 x제곱이에요.", ""],
      ["log( x ) / log10( x )", "자연로그 / 상용로그예요. x > 0이어야 해요.", ""],
      ["sin, cos, tan", "삼각 함수예요. decfloat34로는 계산할 수 없어요.", ""],
      ["asin, acos, atan", "역삼각 함수예요. asin, acos의 x는 -1~1이에요. decfloat34로는 계산할 수 없어요.", ""],
      ["sinh, cosh, tanh", "쌍곡선 함수예요. decfloat34로는 계산할 수 없어요.", ""]
    ], ["함수", "뜻", "예"]]
  ],
  n: [
    "decfloat 인수를 받을 수 있는 함수는 exp, log, log10, sqrt뿐이에요. 나머지를 decfloat34 계산 타입 식에 쓰면 문법 오류나 CX_SY_UNSUPPORTED_FUNCTION 예외가 나요.",
    "정의 범위를 벗어난 값(음수의 sqrt 등)은 CX_SY_ARG_OUT_OF_DOMAIN 예외가 나요.",
    "sin, cos, tan은 인수가 약 1억보다 크면 결과가 부정확해져요."
  ]
},
"round( ), rescale( )": {
  lvl: "기본", pre: [],
  g: [
    ["파라미터", [
      ["val = 값", "반올림할 값이에요. 먼저 decfloat34로 바꿔요.", ""],
      ["dec = n", "소수 n자리까지 남겨요. 음수면 정수 부분의 자리에서 반올림해요(-2면 백의 자리).", "round( val = x dec = 2 )"],
      ["prec = n", "유효 자릿수 n개로 맞춰요. n은 1 이상이에요.", "round( val = x prec = 3 )"],
      ["mode = m", "반올림 방식이에요. CL_ABAP_MATH의 ROUND_... 상수만 써요. 없으면 ROUND_HALF_UP이에요.", ""]
    ], ["파라미터", "뜻", "예"]],
    ["mode 값 (CL_ABAP_MATH=>)", [
      ["ROUND_HALF_UP", "가장 가까운 값으로, 딱 중간이면 0에서 먼 쪽으로 반올림해요(상거래 반올림).", "2.5 → 3"],
      ["ROUND_HALF_DOWN", "딱 중간이면 0에 가까운 쪽으로 반올림해요.", "2.5 → 2"],
      ["ROUND_HALF_EVEN", "딱 중간이면 끝자리가 짝수인 쪽으로 반올림해요.", "2.5 → 2, 3.5 → 4"],
      ["ROUND_UP", "항상 0에서 먼 쪽으로 올려요.", "2.1 → 3"],
      ["ROUND_DOWN", "항상 0 쪽으로 버려요.", "2.9 → 2"],
      ["ROUND_CEILING", "항상 큰 값 쪽(양의 방향)으로 올려요.", "-2.1 → -2"]
    ], ["상수", "방식", "예"]],
    ["round와 rescale 차이", [
      ["round", "자리를 줄일 수만 있어요. 이미 원하는 자리보다 짧으면 그대로 둬요.", "round( val = '1.5' dec = 3 )  \" 1.5"],
      ["rescale", "자리를 줄이거나 늘려요. 늘리면 오른쪽에 0이 붙어요. 34자리를 넘으면 예외가 나요.", "rescale( val = '1.5' dec = 3 )  \" 1.500"]
    ], ["함수", "특징", "예"]]
  ],
  n: [
    "dec와 prec 중 하나만 꼭 써요.",
    "decfloat 값의 '스케일(scaling)'은 소수 자리 수예요. 1.50과 1.5는 값은 같지만 스케일이 2와 1로 달라요. 끝의 0을 지우려면 CL_ABAP_MATH=>NORMALIZE를 써요.",
    "나머지 옵션과 주의는 [[round( ), rescale( ), 세부]]에 모아 뒀어요."
  ],
  chk: [
    "ROUND_FLOOR는 원문 표의 설명 문장이 ROUND_CEILING과 같게 적혀 있어요. 이름대로 음의 방향(작은 값 쪽) 반올림으로 정리했어요. 서버에서 한 번 확인해 봐요."
  ]
},
"CL_ABAP_MATH 등 숫자 시스템 클래스": {
  lvl: "심화", pre: [],
  g: [
    ["클래스", [
      ["CL_ABAP_MATH", "MIN_INT4, MAX_INT4 같은 타입별 최솟값·최댓값 상수, ROUND_... 반올림 방식 상수, f 값을 15자리로 반올림하는 ROUND_F_TO_15_DECS, decfloat 정규화 NORMALIZE, 스케일·정밀도를 알려 주는 GET_SCALE, GET_NUMBER_OF_DIGITS 같은 메서드가 있어요.", "cl_abap_math=>max_int4"],
      ["CL_ABAP_DECFLOAT", "READ_DECFLOAT34 / READ_DECFLOAT16은 글자를 decfloat로 바꾸면서 반올림 여부를 알려 줘요. CONVERT_CURR_TO_DECFLOAT / CONVERT_DECFLOAT_TO_CURR는 통화 키에 맞춰 금액을 바꿔요.", ""],
      ["CL_ABAP_BIGINT", "크기 제한 없는 정수로 계산해요.", ""],
      ["CL_ABAP_RATIONAL", "유리수(분수)로 계산해서 나눗셈에서도 오차가 없어요.", "cl_abap_rational=>factory_from_string( iv_value = `1` )"]
    ], ["클래스", "하는 일", "예"]]
  ],
  n: [
    "f 값을 출력할 때 1.005가 1.00499...로 보이는 문제는 round( val = f dec = 15 )나 ROUND_F_TO_15_DECS로 두 번 반올림해서 피해요."
  ],
  chk: [
    "CL_ABAP_MATH의 메서드 이름(GET_SCALE, GET_NUMBER_OF_DIGITS)은 원문 예제 화면 기준이에요. 정확한 시그니처는 SE24나 ADT에서 클래스를 열어 확인해요."
  ],
  src: [
    "abenfloating_point_class.htm",
    "abencl_abap_decfloat_doc.htm",
    "abencl_abap_bigint_doc.htm",
    "abencl_abap_rational_doc.htm"
  ]
},
"난수 (CL_ABAP_RANDOM)": {
  lvl: "심화", pre: [],
  g: [
    ["클래스", [
      ["CL_ABAP_RANDOM_INT", "i 타입 난수예요. CREATE( seed min max )로 만들고 GET_NEXT( )로 받아요.", ""],
      ["CL_ABAP_RANDOM_INT8", "int8 타입 난수예요.", ""],
      ["CL_ABAP_RANDOM_FLOAT", "f 타입 난수예요.", ""],
      ["CL_ABAP_RANDOM_PACKED", "p 타입 난수예요. 소수 1~14자리용으로 CL_ABAP_RANDOM_PACKED_DEC1 ~ DEC14가 따로 있어요.", ""],
      ["CL_ABAP_RANDOM_DECFLOAT16 / 34", "decfloat 타입 난수예요.", ""],
      ["CL_ABAP_RANDOM", "위 클래스들의 바탕이 되는 일반 난수 생성기예요.", ""]
    ], ["클래스", "하는 일", "예"]]
  ],
  n: [
    "같은 seed로 만들면 같은 순서의 값이 나와요. 매번 다르게 하려면 시각 같은 값을 seed로 줘요.",
    "의사 난수라서 비밀번호나 암호 키처럼 보안이 필요한 값에는 쓰지 않아요."
  ],
  chk: [
    "CREATE 메서드의 파라미터 이름(seed, min, max)은 원문 예제 기준이에요. 클래스마다 조금 다를 수 있어요."
  ]
}
});
