// ===== 묶음 26: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["헤더 라인 (Header Line), 세부","abenitab_header_line.htm","it",1,"헤더 라인 (Header Line)의 나머지 옵션과 주의를 모아 둬요.","",""],
["인터널 테이블 문장의 짧은 형태 (헤더 라인), 세부","abenitab_short_forms.htm","it",1,"인터널 테이블 문장의 짧은 형태 (헤더 라인)의 나머지 옵션과 주의를 모아 둬요.","",""],
["EDITOR-CALL FOR itab, 세부","abapeditor-call_for_itab.htm","test",1,"EDITOR-CALL FOR itab의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"헤더 라인 (Header Line), 세부": {
  lvl: "심화", pre: ["헤더 라인 (Header Line)"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "함정: 헤더 라인 있는 TABLES 매개변수를 CLEAR itab.로 비우면 헤더 라인만 비워져요. 본체는 CLEAR itab[].로 비워요.", ""],
      ["주의 2", "READ TABLE itab INTO itab 같은 암묵적 짧은 형태를 명시적으로 완성한 것도 피해야 할 헤더 라인 사용이에요. 헤더 라인이 불가피하더라도(선택 테이블, TABLES 매개변수) 별도 작업 영역을 써요.", ""],
      ["주의 3", "수업 코드에서 OCCURS, HEADER LINE, RANGES, TABLES 매개변수는 아직 자주 보여요. 읽을 줄은 알아 둬요.", ""]
    ]]
  ]
},
"인터널 테이블 문장의 짧은 형태 (헤더 라인), 세부": {
  lvl: "심화", pre: ["인터널 테이블 문장의 짧은 형태 (헤더 라인)"],
  g: [
    ["암묵적으로 붙는 헤더 라인 (이어서)", [
      ["DELETE TABLE itab.", "헤더 라인의 값을 키로 줄을 지워요.", "DELETE TABLE itab FROM wa."]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ]
},
"EDITOR-CALL FOR itab, 세부": {
  lvl: "심화", pre: ["EDITOR-CALL FOR itab"],
  g: [
    ["옵션과 sy-subrc (이어서)", [
      ["sy-subrc 4", "저장 기능으로 끝내지 않았어요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ]
}
});
