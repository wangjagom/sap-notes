// ===== 묶음 12: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["DDIC: Delivery Class, 세부","abenddic_database_tables_delivery.htm","ddic",0,"DDIC: Delivery Class의 나머지 옵션과 주의를 모아 둬요.","",""],
["DDIC: View 종류, 세부","abenddic_views.htm","ddic",0,"DDIC: View 종류의 나머지 옵션과 주의를 모아 둬요.","",""],
["DDIC: Built-in 타입 목록, 세부","abenddic_builtin_types.htm","ddic",0,"DDIC: Built-in 타입 목록의 나머지 옵션과 주의를 모아 둬요.","",""],
["DDIC: 숫자 타입 (INT, DEC, DECFLOAT, FLTP), 세부","abenddic_builtin_types_int_pack.htm","ddic",0,"DDIC: 숫자 타입 (INT, DEC, DECFLOAT, FLTP)의 나머지 옵션과 주의를 모아 둬요.","",""],
["DDIC: Currency·Quantity Field (CURR/CUKY, QUAN/UNIT), 세부","abenddic_currency_field.htm","ddic",0,"DDIC: Currency·Quantity Field (CURR/CUKY, QUAN/UNIT)의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"DDIC: Delivery Class, 세부": {
  lvl: "심화", pre: ["DDIC: Delivery Class"],
  g: [
    ["Delivery Class (이어서)", [
      ["W", "시스템 관리 데이터. 관리 객체의 이송 객체로 옮겨요", "TFDIR"]
    ], ["값", "뜻", "예"]]
  ]
},
"DDIC: View 종류, 세부": {
  lvl: "심화", pre: ["DDIC: View 종류"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "Table View는 Dictionary DDL로 관리할 수 없어요. SE11에서만 만들어요.", ""],
      ["주의 2", "View를 정의하는 것은 보통 데이터 모델 설계 단계의 일이고, 기본 테이블에 알맞은 Index가 있어야 빨라요.", ""]
    ]]
  ]
},
"DDIC: Built-in 타입 목록, 세부": {
  lvl: "심화", pre: ["DDIC: Built-in 타입 목록"],
  g: [
    ["글자·바이트 타입 (이어서)", [
      ["RAWSTRING (256~)", "BLOB", "xstring"]
    ], ["DDIC 타입", "뜻", "ABAP 타입"]],
    ["특수 타입 (이어서)", [
      ["QUAN (1~31, 소수 0~14) / UNIT (2~3)", "수량 / 단위 키", "p / c LENGTH m"],
      ["GEOM_EWKB", "기하 데이터", "xstring"],
      ["DF16_SCL, DF34_SCL, PREC, VARC", "Obsolete", "decfloat16/34, s, c"]
    ], ["DDIC 타입", "뜻", "ABAP 타입"]]
  ]
},
"DDIC: 숫자 타입 (INT, DEC, DECFLOAT, FLTP), 세부": {
  lvl: "심화", pre: ["DDIC: 숫자 타입 (INT, DEC, DECFLOAT, FLTP)"],
  g: [
    ["DECFLOAT 출력 스타일 (Domain 또는 성분에 꼭 정해요) (이어서)", [
      ["Engineering", "지수가 3의 배수, 정수 자리 1~999", "1.2345E+03"]
    ], ["스타일", "모양", "예"]],
    ["주의 더 보기", [
      ["주의 1", "가능하면 대체 타입 대신 DECFLOAT16/34를 써요. 숫자 타입 고르기는 [[숫자 타입 고르기 (i, int8, p, decfloat, f)]]도 봐요.", ""]
    ]]
  ]
},
"DDIC: Currency·Quantity Field (CURR/CUKY, QUAN/UNIT), 세부": {
  lvl: "심화", pre: ["DDIC: Currency·Quantity Field (CURR/CUKY, QUAN/UNIT)"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "WRITE ... UNIT은 QUAN 필드에만 써요. CL_ABAP_DECFLOAT=>CONVERT_CURR_TO_DECFLOAT / CONVERT_DECFLOAT_TO_CURR로 금액을 DECFLOAT로 바꿀 수 있어요. 새 금액 필드는 CURR보다 DECFLOAT 타입을 권해요.", ""],
      ["주의 2", "CDS의 CURRENCY_CONVERSION도 2자리 소수를 가정해요.", ""]
    ]]
  ]
}
});
