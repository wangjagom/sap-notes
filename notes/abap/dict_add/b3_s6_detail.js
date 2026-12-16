// ===== 묶음 6: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["기본 테이블 키 (primary_key, 표준 키, 빈 키), 세부","abenitab_key_primary.htm","it",0,"기본 테이블 키 (primary_key, 표준 키, 빈 키)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ABAP Unit (단위 테스트), 세부","abenabap_unit.htm","test",0,"ABAP Unit (단위 테스트)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CLASS ... FOR TESTING (테스트 클래스), 세부","abapclass_for_testing.htm","test",0,"CLASS ... FOR TESTING (테스트 클래스)의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"기본 테이블 키 (primary_key, 표준 키, 빈 키), 세부": {
  lvl: "심화", pre: ["기본 테이블 키 (primary_key, 표준 키, 빈 키)"],
  g: [
    ["기본 키 정하는 법 (이어서)", [
      ["키를 안 적음", "STANDARD면 표준 키가 돼요. TYPES에서는 제네릭 테이블 타입이 돼요.", ""]
    ], ["모양", "의미", "예"]]
  ]
},
"ABAP Unit (단위 테스트), 세부": {
  lvl: "심화", pre: ["ABAP Unit (단위 테스트)"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "CL_ABAP_UNIT_ASSERT의 메서드 목록은 원문 밖(SAP Help의 ABAP Unit)에 있어요.", ""],
      ["주의 2", "자세한 문법은 [[CLASS ... FOR TESTING (테스트 클래스)]], [[METHODS, FOR TESTING]], [[테스트 심 (TEST-SEAM 활용 예)]]을 봐요.", ""]
    ]]
  ]
},
"CLASS ... FOR TESTING (테스트 클래스), 세부": {
  lvl: "심화", pre: ["CLASS ... FOR TESTING (테스트 클래스)"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "운영 시스템에서 생성 여부는 프로필 파라미터 abap/test_generation이 정해요.", ""],
      ["주의 2", "fixture 메서드에는 FOR TESTING을 붙이지 않아요. 전역 테스트 클래스는 테스트 관계로 대상 코드를 꼭 정해야 해요.", ""],
      ["주의 3", "RISK LEVEL, DURATION은 옛 테스트 클래스 의사 주석을 대신해요.", ""]
    ]]
  ]
}
});
