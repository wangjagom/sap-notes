// ===== 묶음 10: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["문자열 함수 모음, 세부","abenstring_functions.htm","str",0,"문자열 함수 모음의 나머지 옵션과 주의를 모아 둬요.","",""],
["문자열 템플릿 서식 옵션, 세부","abapcompute_string_format_options.htm","str",0,"문자열 템플릿 서식 옵션의 나머지 옵션과 주의를 모아 둬요.","",""],
["contains( ), contains_any_of( ), contains_any_not_of( ), 세부","abencontains_functions.htm","str",0,"contains( ), contains_any_of( ), contains_any_not_of( )의 나머지 옵션과 주의를 모아 둬요.","",""],
["CREATE DATA, 세부","abapcreate_data.htm","d",0,"CREATE DATA의 나머지 옵션과 주의를 모아 둬요.","",""],
["열거형 사용 (enum), 세부","abenenumerated_types_usage.htm","d",0,"열거형 사용 (enum)의 나머지 옵션과 주의를 모아 둬요.","",""],
["날짜·시각 필드 계산 (d, t), 세부","abenchar_date_time_fields_numlike.htm","dt",0,"날짜·시각 필드 계산 (d, t)의 나머지 옵션과 주의를 모아 둬요.","",""],
["날짜·시각 시스템 필드 (sy-datum, sy-uzeit, sy-datlo ...), 세부","abentime_system_fields.htm","dt",0,"날짜·시각 시스템 필드 (sy-datum, sy-uzeit, sy-datlo ...)의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"문자열 함수 모음, 세부": {
  lvl: "심화", pre: ["문자열 함수 모음"],
  g: [
    ["자주 쓰는 함수 (이어서)", [
      ["segment( val = s index = n sep = c )", "구분자로 나눈 n번째 조각이에요.", ""],
      ["concat_lines_of( table = t sep = c )", "테이블 줄을 이어 붙여요.", ""],
      ["repeat( val = s occ = n )", "n번 반복해요.", ""],
      ["reverse( s )", "글자 순서를 뒤집어요.", ""]
    ]]
  ]
},
"문자열 템플릿 서식 옵션, 세부": {
  lvl: "심화", pre: ["문자열 템플릿 서식 옵션"],
  g: [
    ["날짜·시각", [
      ["DATE = RAW | ISO | USER | ENVIRONMENT", "d 타입의 모양이에요. ISO는 yyyy-mm-dd, USER는 사용자 설정이에요. 기본은 RAW(yyyymmdd 그대로)예요.", "{ sy-datum DATE = USER }"],
      ["TIME = RAW | ISO | USER | ENVIRONMENT", "t 타입의 모양이에요. ISO는 hh:mm:ss예요.", "{ sy-uzeit TIME = ISO }"],
      ["TIMESTAMP = SPACE | ISO | USER | ENVIRONMENT", "utclong이나 p 타임스탬프(TIMESTAMP, TIMESTAMPL)의 모양이에요. SPACE는 yyyy-mm-dd hh:mm:ss.fffffff, ISO는 날짜와 시각 사이에 T가 들어가요.", "{ gv_ts TIMESTAMP = ISO }"],
      ["TIMEZONE = tz", "타임스탬프를 그 시간대의 현지 날짜·시각으로 바꿔서 찍어요. tz는 TTZZ 테이블의 시간대예요.", "{ gv_ts TIMEZONE = 'KOREA' }"],
      ["COUNTRY = 나라 키", "이 값 하나만 그 나라 형식으로 찍어요. SET COUNTRY와 달리 다른 문장에 영향을 주지 않아요.", "{ gv_amt COUNTRY = 'DE' }"]
    ]],
    ["템플릿 안의 특수 문자", [
      ["\\n, \\r, \\t", "줄바꿈, 캐리지 리턴, 탭이에요.", "|A\\nB|"],
      ["\\|, \\{, \\}, \\\\", "그 문자 자체를 넣을 때 앞에 \\를 붙여요.", "|\\{ 괄호 \\}|"]
    ]],
    ["숫자 (이어서)", [
      ["STYLE = SIMPLE | SIGN_AS_POSTFIX | SCALE_PRESERVING | SCIENTIFIC | SCIENTIFIC_WITH_LEADING_ZERO | SCALE_PRESERVING_SCIENTIFIC | ENGINEERING", "decfloat34로 바꿔서 정한 모양으로 찍어요. CURRENCY, SIGN과 함께 못 써요.", "{ gv_rate STYLE = SCIENTIFIC }"]
    ]]
  ]
},
"contains( ), contains_any_of( ), contains_any_not_of( ), 세부": {
  lvl: "심화", pre: ["contains( ), contains_any_of( ), contains_any_not_of( )"],
  g: [
    ["모양 (이어서)", [
      ["off, len", "검색 범위", ""],
      ["occ = n", "최소 n번 나와야 참", ""]
    ]]
  ]
},
"CREATE DATA, 세부": {
  lvl: "심화", pre: ["CREATE DATA"],
  g: [
    ["더 많은 모양 (묶음 2 보충) (이어서)", [
      ["... AREA HANDLE handle", "Shared Objects 영역 인스턴스 버전 안에 만들어요.", ""]
    ]],
    ["주의 더 보기", [
      ["주의 1", "새 코드에서 타입이 정적으로 정해져 있으면 NEW #( )가 더 짧아요. CREATE DATA는 타입을 실행 중에 정할 때 써요.", ""]
    ]]
  ]
},
"열거형 사용 (enum), 세부": {
  lvl: "심화", pre: ["열거형 사용 (enum)"],
  g: [
    ["쓰는 규칙 (이어서)", [
      ["메서드 파라미터 타입", "그 열거형 값만 넘길 수 있어서 잘못된 값을 막아요.", ""]
    ], ["쓰는 곳", "규칙", "예"]],
    ["주의 더 보기", [
      ["주의 1", "실행 중에 타입 정보를 보려면 RTTI 클래스 CL_ABAP_ENUMDESCR를 써요.", ""]
    ]]
  ]
},
"날짜·시각 필드 계산 (d, t), 세부": {
  lvl: "심화", pre: ["날짜·시각 필드 계산 (d, t)"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "1582-10-05 ~ 1582-10-14는 율리우스력 → 그레고리력 전환으로 없는 날짜예요.", ""],
      ["주의 2", "d와 t를 서로 대입하거나 비교할 수 없어요.", ""],
      ["주의 3", "요일, 주차 같은 달력 정보는 함수 그룹 SCAL의 함수 모듈로도 구할 수 있어요.", ""]
    ]]
  ]
},
"날짜·시각 시스템 필드 (sy-datum, sy-uzeit, sy-datlo ...), 세부": {
  lvl: "심화", pre: ["날짜·시각 시스템 필드 (sy-datum, sy-uzeit, sy-datlo ...)"],
  g: [
    ["시스템 필드 (이어서)", [
      ["sy-fdayw (b)", "공장 달력 기준 요일이에요. 1=월 ~ 5=금이에요.", ""],
      ["sy-tzone (i)", "시스템 시각과 UTC의 차이(초)예요. 서머타임은 빼고 계산해요.", ""]
    ], ["필드", "내용", "예"]]
  ]
}
});
