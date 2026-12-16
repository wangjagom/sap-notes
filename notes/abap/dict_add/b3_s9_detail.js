// ===== 묶음 9: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["화면 속성 동적 변경 (SCREEN 구조), 세부","abenabap_dynpro_modify_screens_dyn.htm","dyn",0,"화면 속성 동적 변경 (SCREEN 구조)의 나머지 옵션과 주의를 모아 둬요.","",""],
["비교 규칙 (비교 타입), 세부","abenlogexp_rules.htm","flow",0,"비교 규칙 (비교 타입)의 나머지 옵션과 주의를 모아 둬요.","",""],
["선언 위치 (인라인 선언을 쓸 수 있는 곳), 세부","abendeclaration_positions.htm","prog",0,"선언 위치 (인라인 선언을 쓸 수 있는 곳)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ABAP 프로그램 유형, 세부","abenprogram_type_oview.htm","prog",0,"ABAP 프로그램 유형의 나머지 옵션과 주의를 모아 둬요.","",""],
["함수 모듈 인터페이스 (Function Builder), 세부","abenfunction.htm","prog",0,"함수 모듈 인터페이스 (Function Builder)의 나머지 옵션과 주의를 모아 둬요.","",""],
["OPEN DATASET, 세부","abapopen_dataset.htm","file",0,"OPEN DATASET의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"화면 속성 동적 변경 (SCREEN 구조), 세부": {
  lvl: "심화", pre: ["화면 속성 동적 변경 (SCREEN 구조)"],
  g: [
    ["SCREEN 구조 성분 (이어서)", [
      ["length (x 1)", "보이는 길이(VisLg)예요.", ""],
      ["active", "1 활성, 0 비활성(숨김)이에요.", ""],
      ["display_3d", "테두리(3D 틀)를 보여요.", ""],
      ["value_help", "0 없음, 1 커서가 있을 때만, 2 항상 F4 버튼을 보여요.", ""],
      ["request", "PAI에 입력이 있으면 1이에요. PBO에서 1로 넣으면 입력이 있는 것처럼 ON REQUEST 모듈이 불려요.", ""],
      ["values_in_combo", "드롭다운 목록 값이 있는지예요.", ""]
    ], ["성분", "뜻", "참고"]]
  ]
},
"비교 규칙 (비교 타입), 세부": {
  lvl: "심화", pre: ["비교 규칙 (비교 타입)"],
  g: [
    ["비교 타입 정하기 (대표) (이어서)", [
      ["x ↔ x, xstring", "바이트 비교. 짧은 x에 16진 00을 붙여요.", ""],
      ["d ↔ d, t ↔ t", "날짜·시각 그대로", ""],
      ["d, t ↔ 숫자", "숫자 타입(날짜는 날 수, 시각은 초)", ""],
      ["utclong ↔ utclong", "타임스탬프끼리만 돼요. 다른 타입과는 비교할 수 없어요.", ""]
    ], ["조합", "비교 타입", "예"]]
  ]
},
"선언 위치 (인라인 선언을 쓸 수 있는 곳), 세부": {
  lvl: "심화", pre: ["선언 위치 (인라인 선언을 쓸 수 있는 곳)"],
  g: [
    ["DATA·FINAL 선언 위치 (이어서)", [
      ["ABAP SQL", "SELECT ... INTO (elem1, ...), INTO wa, INTO TABLE itab, OPEN CURSOR dbcur(DATA만, FINAL 안 됨)", ""],
      ["그 밖", "DESCRIBE, GET PARAMETER, GET PF-STATUS, GET REFERENCE, GET RUN TIME, GET TIME FIELD, LOOP AT SCREEN INTO, MESSAGE INTO, READ DATASET LENGTH, GET DATASET, CALL TRANSFORMATION RESULT XML, GENERATE SUBROUTINE POOL, RAP 응답 파라미터", ""]
    ], ["자리", "문장", "예"]]
  ]
},
"ABAP 프로그램 유형, 세부": {
  lvl: "심화", pre: ["ABAP 프로그램 유형"],
  g: [
    ["프로그램 유형 (이어서)", [
      ["타입 그룹 (TYPE-POOL)", "실행 없음. TYPES, CONSTANTS만. 처리 블록·화면·텍스트 풀 없어요.", "새로 만들지 않아요"]
    ], ["유형 (시작 문장)", "실행·내용", "참고"]]
  ]
},
"함수 모듈 인터페이스 (Function Builder), 세부": {
  lvl: "심화", pre: ["함수 모듈 인터페이스 (Function Builder)"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "ADT의 인터페이스 정의는 ABAP 의사 문법이라 일반 문법 검사 대상이 아니에요.", ""],
      ["주의 2", "새 개발에서는 함수 모듈에 기능을 직접 넣지 말고 메서드를 불러요. 호출은 [[CALL FUNCTION]]을 봐요.", ""]
    ]]
  ]
},
"OPEN DATASET, 세부": {
  lvl: "심화", pre: ["OPEN DATASET"],
  g: [
    ["더 있는 옵션 (이어서)", [
      ["IGNORING CONVERSION ERRORS", "코드 페이지 변환 오류 예외를 막아요", ""],
      ["REPLACEMENT CHARACTER rc", "못 바꾼 글자를 rc로", ""],
      ["sy-subrc", "0 열림 / 8 OS가 못 열었어요", ""]
    ]],
    ["주의 더 보기", [
      ["주의 1", "인코딩·줄바꿈·LEGACY 모드는 [[OPEN DATASET, 인코딩·줄바꿈·엔디언·코드 페이지]], FILTER·TYPE은 [[OPEN DATASET, TYPE / FILTER (OS 옵션)]], 권한은 [[파일 접근 권한 (S_DATASET, SPTH, 파일 이름 검사)]]를 봐요.", ""]
    ]]
  ]
}
});
