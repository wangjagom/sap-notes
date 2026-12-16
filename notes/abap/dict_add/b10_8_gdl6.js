// ===== 원본 전체 묶음 10-8c: 프로그래밍 가이드라인 (6) 견고한 ABAP — 대입·계산·데이터 접근 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["가이드라인: 대입·계산·데이터 접근 (Robust ABAP)","abenassignment_access_gdl.htm","gdl",0,"타입 변환을 피하고, n·d·t 타입에는 유효한 값만 넣고, 숫자는 전 세계 공통 표기로, 숫자 타입은 값에 맞게(정수는 i·int8, 고정 소수점은 p, 부동 소수점은 decfloat) 고르고, 반올림 오류·0으로 나누기·암묵적 캐스팅을 피해요.","DATA gv_count TYPE i.\nDATA gv_price TYPE p LENGTH 8 DECIMALS 2.\nDATA gv_date  TYPE d VALUE '20260101'.   \" d의 초기값은 유효한 날짜가 아니라서 VALUE를 줘요\n\nIF gv_count <> 0.\n  gv_price = gv_total / gv_count.     \" 0으로 나누기를 선행 조건으로 막아요\nENDIF.\nTRY.\n    gv_count = EXACT #( gv_text ).      \" 손실 없는 대입으로 유효성 검사\n  CATCH cx_sy_conversion_error.\nENDTRY.","변환 규칙 자체는 [[대입 변환 규칙 (기본 타입)]], 숫자 타입은 [[숫자 타입 고르기 (i, int8, p, decfloat, f)]]를 봐요."]
);
Object.assign(DETAIL, {
"가이드라인: 대입·계산·데이터 접근 (Robust ABAP)": {
  lvl: "기본", pre: ["대입 변환 규칙 (기본 타입)", "숫자 타입 고르기 (i, int8, p, decfloat, f)"],
  p: ["대입은 타입이 호환이면 내용을 그대로 복사하고, 호환이 아니면서 알맞은 변환 규칙이 있으면 변환해서 넣어요. 계산은 계산식에서 하고, 산술식은 결과를 포함한 모든 오퍼랜드의 데이터 타입에 따른 계산 타입으로 실행돼요."],
  g: [
    ["규칙", [
      ["변환을 피해요", "가능하면 같은 데이터 타입의 호환되는 데이터 객체끼리 대입해요.", "타입 변환은 실행 시간이 더 들고 의도와 다른 결과가 나올 수 있어요. 변환 규칙이 예상 밖의 결과를 내는 경우는 특히 피해요."],
      ["유효한 값만 대입해요", "대입·계산에서 n, d, t 타입 데이터 객체에는 유효한 값만 채워요.", "성능 때문에 런타임은 대입 뒤 대상 값이 유효한지 매번 검사하지 않아요. d 타입 초기값은 그 자체로 유효한 날짜가 아니라서 VALUE로 알맞은 시작 값을 줘야 해요. 날짜 산술 결과가 0이면 유효하지 않은 초기값이니 따로 처리가 필요할 수 있어요. 다른 곳에서 채우는 값은 쓰기 전에 EXACT 연산자의 손실 없는 대입으로 검사하는 것이 좋아요(d 초기값은 EXACT에서 유효로 해석하고, 값 00010101은 ABAP SQL에서만 유효한 날짜로 봐요)."],
      ["예상 밖의 변환 결과를 피해요", "대상 타입에 맞는 내용이고 예상한 결과가 나오는 경우에만 대입해요. 모든 변환 규칙을 끝까지 활용하지 않아요. 손실 없는 대입을 고려해요.", "ABAP 변환 규칙은 가능한 한 많은 조합을 예외 없이 허용하는 철학이라 다른 언어와 달라요. 그 때문에 유효하지 않은 값이 생기거나, 기본 데이터 객체와 구조체 사이 또는 호환되지 않는 구조체 사이 대입에서 암묵적 캐스팅이 일어나요. 유효하지 않은 값에서 유효한 값이 만들어져도 독자가 기대한 결과가 아닐 수 있어 유지보수가 어려워요."],
      ["텍스트 필드 리터럴에 뒤 공백을 쓰지 않아요", "의미 없는 오퍼랜드 위치의 리터럴에도 뒤 공백을 쓰지 않아요.", "텍스트 필드 리터럴('...')의 뒤 공백은 메모리를 쓰지만 c 타입처럼 오퍼랜드 위치에서 보통 무시돼요. 텍스트 문자열 리터럴(`...`)에서는 항상 의미가 있어요. ' '이나 ''처럼 비어 보이는 리터럴은 뒤 공백이 의미 있는 곳에서 함정이 돼요."],
      ["숫자는 전 세계에서 통하는 표기를 써요", "숫자 대입용 문자열은 모든 가능한 대상 타입이 받는 표기로 만들어요. 부호는 항상 왼쪽에, 공백 없이 써요.", "소수나 지수 숫자용 리터럴이 없어서 문자 리터럴로 표현하고, 표기는 수학식, 상업식, 과학식 세 가지예요. 대상 타입에 따라 받는 표기가 달라요: decfloat16·decfloat34는 세 가지 모두 받고, f도 세 가지 모두 받는데 수학·상업 표기는 부호와 숫자 사이에 공백이 없고 숫자 앞에 공백이 있을 때만이에요. p, i는 수학·상업 표기만 받아요. 공백 없는 수학 표기가 XML 스키마 데이터 타입의 정규 표현과도 맞아요."],
      ["숫자 타입을 알맞게 골라요", "표현할 값에 맞게 속도와 정확도를 고려해서 골라요: 정수는 i, int8, 고정 소수점은 p, 부동 소수점은 decfloat16, decfloat34, f는 예외적일 때만.", "카운터, 인덱스, 오프셋, 시간 간격 같은 정수는 가장 빠른 i나 int8을 써요. 범위를 넘으면 소수 자릿수 없는 p, 그래도 넘으면 decfloat를 써요. 소수 자릿수가 정해진 값은 p를 써요. 소수 부동 소수점 하드웨어를 ABAP 런타임이 지원하면 decfloat 계산이 p 계산보다 빨라질 수 있어요."]
    ], ["규칙", "내용", "이유·예외"]]
  ],
  n: [
    "문자열 템플릿과 서식은 문자열 묶음 항목을 봐요.",
    "나머지 옵션과 주의는 [[가이드라인: 대입·계산·데이터 접근 (Robust ABAP), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenassignment_access_gdl.htm",
    "abenassignemnt_diff_types_guidl.htm",
    "abenavoiding_invalid_values_guidl.htm",
    "abenuse_conversion_rules_guidl.htm",
    "abentrailing_blanks_literals_guidl.htm",
    "abennumbers_guidl.htm",
    "abenselect_numeric_type_guidl.htm",
    "abenrounding_error_guidl.htm",
    "abendivision_zero_guidl.htm",
    "abencasting_guidl.htm",
    "abenruntime_error_data_obj_guidl.htm",
    "abenunknown_container_guidl.htm",
    "abenref_transf_global_data_guidl.htm"
  ]
},
});
