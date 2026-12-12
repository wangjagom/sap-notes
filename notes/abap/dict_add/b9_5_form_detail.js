// ===== 묶음 1: FORM 하위 항목 =====
// FORM 본 항목이 길어져서 옛 매개변수 형태와 서브루틴을 새로 만들지 말아야 하는 이유를 따로 모았어요.
D.push(
["FORM, 세부","abapform_parameters.htm","call",1,"FORM의 옛 매개변수 형태(STRUCTURE, TABLES 줄 타입)와 서브루틴을 새로 만들지 말아야 하는 이유를 모아 둬요.","","클래스의 메서드(METHODS)"]
);
Object.assign(DETAIL, {
"FORM, 세부": {
  lvl: "심화", pre: ["FORM"],
  g: [
    ["옛 매개변수 형태", [
      ["{ VALUE(p) | p } [typing|structure]", "형식 매개변수 p를 정해요. VALUE를 쓰면 값 전달(복사본), 안 쓰면 참조 전달이에요. 타입을 안 쓰면 완전 generic 타입 any예요. typing을 쓰면 실제 매개변수를 넘길 때 타입을 검사하고 서브루틴 안에서 쓸 수 있는 오퍼랜드 위치도 정해져요.", "FORM f USING VALUE(p) TYPE i."],
      ["STRUCTURE struc", "TYPE/LIKE 대신 쓰는 옛 타이핑이에요. struc는 프로그램의 구조 데이터 오브젝트(데이터 타입 아님)나 DDIC의 평평한 구조예요. 형식 매개변수에 구조를 씌워서(casting) 컴포넌트에 접근해요. 실제 매개변수는 struc보다 길거나 같아야 하고, 구조체면 앞부분의 조각 모양이 맞아야 하고, 기본 필드면 문자형 평평한 타입이어야 해요. casting이 필요하면 generic 매개변수 + ASSIGN ... CASTING을 써요.", "FORM f USING p TYPE ty."],
      ["t [TYPE itab_type | LIKE itab | STRUCTURE struc] (TABLES)", "테이블 매개변수예요. TYPE에는 표준 테이블 타입(완전 또는 generic, STANDARD TABLE 포함), LIKE에는 표준 테이블, STRUCTURE에는 평평한 구조를 줘요. 안 쓰면 TYPE STANDARD TABLE이에요. STRUCTURE는 줄 타입에 구조를 씌우고 테이블 키는 generic이에요. 테이블 키는 타이핑에 완전히 정해져 있거나 generic이면 실제 매개변수에서 가져오므로 표준 키가 아닐 수 있어요. 함수 모듈처럼 타입이 안 맞는 실제 매개변수에 접근하면 예외 상황이 생길 수 있어요.", "USING / CHANGING으로 테이블 타입 매개변수"]
    ], ["형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "서브루틴을 새로 만들지 말아야 하는 이유: 매개변수 인터페이스가 메서드보다 약해요(키워드 매개변수 없이 위치로만 넘기고, 진짜 입력 매개변수가 참조 전달에는 없고, 타이핑이 선택이고, 선택 매개변수가 없어요). 모든 서브루틴이 암묵적으로 프로그램의 공개 인터페이스에 속해요. 외부에서 부르면 컴파일 단위가 내부 세션의 어느 프로그램 그룹에 들어가는지 정적으로 정할 수 없어서 위험해요.",
    "서브루틴을 아직 메서드로 못 바꾸는 곳(PERFORM ON COMMIT|ROLLBACK, GENERATE SUBROUTINE POOL)에서는 메서드 호출을 감싸는 래퍼로만 쓰고 다른 기능 코드를 넣지 않아요.",
    "문법상 FORM ... DEFINITION과 FORM ... IMPLEMENTATION으로 선언부와 구현부를 나눌 수 있지만 모든 도구가 지원하지 않아서 피해요."
  ],
  src: ["abapform_parameters.htm", "abapform_structure.htm", "abapform_tables.htm"]
}
});
