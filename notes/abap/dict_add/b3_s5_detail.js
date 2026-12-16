// ===== 묶음 5: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["대입 변환 규칙 (기본 타입), 세부","abenconversion_elementary.htm","asg",0,"대입 변환 규칙 (기본 타입)의 나머지 옵션과 주의를 모아 둬요.","",""],
["METHODS, 세부","abapmethods.htm","oo",0,"METHODS의 나머지 옵션과 주의를 모아 둬요.","",""],
["CLASS DEFINITION 옵션 (PUBLIC, INHERITING FROM, CREATE ...), 세부","abapclass_options.htm","oo",0,"CLASS DEFINITION 옵션 (PUBLIC, INHERITING FROM, CREATE ...)의 나머지 옵션과 주의를 모아 둬요.","",""],
["INTERFACE intf (정의부), 세부","abapinterface_definition.htm","oo",0,"INTERFACE intf (정의부)의 나머지 옵션과 주의를 모아 둬요.","",""],
["메서드 파라미터 정의 (IMPORTING·EXPORTING·CHANGING·RETURNING·RAISING), 세부","abapmethods_general.htm","oo",0,"메서드 파라미터 정의 (IMPORTING·EXPORTING·CHANGING·RETURNING·RAISING)의 나머지 옵션과 주의를 모아 둬요.","",""],
["메서드 호출 (단독·함수형·체인), 세부","abenmethod_calls_static.htm","oo",0,"메서드 호출 (단독·함수형·체인)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ABAP Objects: 메서드 종류, 세부","abenclass_methods.htm","oo",0,"ABAP Objects: 메서드 종류의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"대입 변환 규칙 (기본 타입), 세부": {
  lvl: "심화", pre: ["대입 변환 규칙 (기본 타입)"],
  g: [
    ["글자끼리", [
      ["c → c", "왼쪽부터 넣어요. 뒤 공백은 옮기지 않아요. 대상이 길면 오른쪽을 공백으로 채우고, 짧으면 오른쪽이 잘려요.", ""],
      ["c → string", "뒤 공백을 뺀 길이가 돼요.", "CONV string( 'abcd    ' )  \" `abcd`"],
      ["c → n", "숫자만 골라 오른쪽에 맞추고 앞을 0으로 채워요. 숫자가 아닌 글자는 버려요.", "gv_n = 'A1B2'.  \" '000012'"],
      ["n → c, string", "c와 같은 규칙이에요.", ""],
      ["n → n", "오른쪽에 맞추고 앞을 0으로 채워요. 짧으면 왼쪽이 잘려요.", ""]
    ], ["원본 → 대상", "결과", "예"]],
    ["날짜·시각", [
      ["c → d", "길이 8짜리 c처럼 넣어요. yyyymmdd가 아니면 잘못된 날짜가 들어가요(예외 없음).", ""],
      ["c → t", "길이 6짜리 c처럼 넣지만, 뒤 공백도 옮기고 남는 자리는 0으로 채워요.", ""],
      ["d → i", "0001-01-01부터 며칠째인지 숫자가 돼요. 잘못된 날짜면 0이에요.", "gv_i = sy-datum.  \" 날짜 계산에 써요"],
      ["d → n", "왼쪽부터 넣고, 짧으면 오른쪽이 잘려요.", "n LENGTH 4에 넣으면 연도만 남아요"],
      ["d ↔ t", "변환 규칙이 없어요. 문법 오류나 실행 오류가 나요.", ""],
      ["c, string → utclong", "2026-12-04T10:30:00 같은 타임스탬프 글자여야 해요. 아니면 CX_SY_CONVERSION_NO_DATE_TIME 예외가 나요.", "CONV utclong( '2026-12-04 10:30:00' )"]
    ], ["원본 → 대상", "결과", "예"]],
    ["글자 → 숫자 (이어서)", [
      ["string 길이 0", "숫자 대상에는 0이 들어가요.", ""]
    ], ["원본 → 대상", "결과", "예"]]
  ]
},
"METHODS, 세부": {
  lvl: "심화", pre: ["METHODS"],
  g: [
    ["파라미터 (이어서)", [
      ["VALUE(p) / REFERENCE(p)", "값을 복사해서 넘길지, 원래 자리를 넘길지 정해요. RETURNING은 VALUE만 돼요.", ""]
    ]]
  ]
},
"CLASS DEFINITION 옵션 (PUBLIC, INHERITING FROM, CREATE ...), 세부": {
  lvl: "심화", pre: ["CLASS DEFINITION 옵션 (PUBLIC, INHERITING FROM, CREATE ...)"],
  g: [
    ["옵션 (이어서)", [
      ["CREATE PRIVATE", "자기 클래스와 친구만 만들 수 있어요. 싱글턴·팩토리 패턴에 써요.", ""],
      ["SHARED MEMORY ENABLED", "인스턴스를 Shared Objects 영역(공유 메모리)에 만들 수 있어요.", ""],
      ["FOR TESTING", "ABAP Unit 테스트 클래스예요.", ""],
      ["FOR BEHAVIOR OF", "RAP 동작 풀(behavior pool)의 전역 클래스예요.", ""],
      ["[GLOBAL] FRIENDS c1 i1 ...", "적은 클래스·인터페이스가 이 클래스의 protected·private 성분에 접근할 수 있어요. GLOBAL은 전역 클래스에서 다른 전역 클래스를 친구로 지정할 때 써요.", ""]
    ]],
    ["주의 더 보기", [
      ["주의 1", "친구 관계는 한 방향이고 물려받지 않아요. 친구의 하위 클래스는 친구가 아니에요.", ""]
    ]]
  ]
},
"INTERFACE intf (정의부), 세부": {
  lvl: "심화", pre: ["INTERFACE intf (정의부)"],
  g: [
    ["옵션과 성분 (이어서)", [
      ["ALIASES", "성분 별칭", ""]
    ]]
  ]
},
"메서드 파라미터 정의 (IMPORTING·EXPORTING·CHANGING·RETURNING·RAISING), 세부": {
  lvl: "심화", pre: ["메서드 파라미터 정의 (IMPORTING·EXPORTING·CHANGING·RETURNING·RAISING)"],
  g: [
    ["추가 문법 (이어서)", [
      ["EXCEPTIONS e1 e2", "옛 비클래스 예외. RAISING과 같이 못 써요.", "쓰지 말 것"],
      ["OPTIONAL", "선택 파라미터. 안 넘기면 타입의 초기값이에요.", ""],
      ["DEFAULT def", "선택 파라미터. 안 넘기면 def의 값을 써요.", "DEFAULT sy-datum"],
      ["VALUE(p) / REFERENCE(p)", "값 전달 / 참조 전달", ""]
    ]]
  ]
},
"메서드 호출 (단독·함수형·체인), 세부": {
  lvl: "심화", pre: ["메서드 호출 (단독·함수형·체인)"],
  g: [
    ["모양 (이어서)", [
      ["meth( )-comp", "반환 구조체의 컴포넌트", "lo->get_row( )-carrid"],
      ["CALL METHOD meth EXPORTING ...", "옛 정적 모양. 지금은 동적 호출에만 써요.", "CALL METHOD"]
    ], ["모양", "설명", "예"]]
  ]
},
"ABAP Objects: 메서드 종류, 세부": {
  lvl: "심화", pre: ["ABAP Objects: 메서드 종류"],
  g: [
    ["메서드 종류 (이어서)", [
      ["커널 메서드", "BY KERNEL MODULE. SAP 내부용. 구현부는 비어 있어야 해요", ""],
      ["C 소멸자", "destructor. SAP 내부용. SYSTEM-CALL C-DESTRUCTOR만 가능해요.", ""]
    ], ["종류", "내용", "예"]],
    ["주의 더 보기", [
      ["주의 1", "파라미터 문법은 [[메서드 파라미터 정의 (IMPORTING·EXPORTING·CHANGING·RETURNING·RAISING)]]를 봐요.", ""]
    ]]
  ]
}
});
