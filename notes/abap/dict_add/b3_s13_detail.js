// ===== 묶음 13: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["CL_SHM_AREA·영역 클래스 (ATTACH_FOR_READ ...), 세부","abenshm_area_class.htm","oo",0,"CL_SHM_AREA·영역 클래스 (ATTACH_FOR_READ ...)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ABAP Objects: 문장 모음과 엄격한 문법, 세부","abenabap_objects_statements.htm","oo",0,"ABAP Objects: 문장 모음과 엄격한 문법의 나머지 옵션과 주의를 모아 둬요.","",""],
["FIND IN TABLE, 세부","abapfind_itab.htm","it",0,"FIND IN TABLE의 나머지 옵션과 주의를 모아 둬요.","",""],
["REPLACE IN TABLE, 세부","abapreplace_itab.htm","it",0,"REPLACE IN TABLE의 나머지 옵션과 주의를 모아 둬요.","",""],
["FOR GROUPS ... OF, FOR ... IN GROUP, 세부","abenfor_groups_of.htm","it",0,"FOR GROUPS ... OF, FOR ... IN GROUP의 나머지 옵션과 주의를 모아 둬요.","",""],
["인터널 테이블 성능, 세부","abenitab_perfo.htm","it",0,"인터널 테이블 성능의 나머지 옵션과 주의를 모아 둬요.","",""],
["메시 경로 처리 (LOOP, FOR, INSERT, MODIFY, DELETE mesh_path), 세부","abenmesh_path_usage.htm","it",0,"메시 경로 처리 (LOOP, FOR, INSERT, MODIFY, DELETE mesh_path)의 나머지 옵션과 주의를 모아 둬요.","",""],
["보조 테이블 키 (secondary key), 세부","abenitab_key_secondary.htm","it",0,"보조 테이블 키 (secondary key)의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"CL_SHM_AREA·영역 클래스 (ATTACH_FOR_READ ...), 세부": {
  lvl: "심화", pre: ["CL_SHM_AREA·영역 클래스 (ATTACH_FOR_READ ...)"],
  g: [
    ["CL_SHM_AREA 인스턴스 성분 (이어서)", [
      ["SHM_COMMIT_EVENT, SHM_ROLLBACK_EVENT", "확정·취소 때 일어나는 이벤트", ""]
    ], ["성분", "내용", "비고"]]
  ]
},
"ABAP Objects: 문장 모음과 엄격한 문법, 세부": {
  lvl: "심화", pre: ["ABAP Objects: 문장 모음과 엄격한 문법"],
  g: [
    ["ABAP Objects 전용 키워드 (이어서)", [
      ["RAISE EVENT, SET HANDLER", "이벤트 발생, 핸들러 등록", ""]
    ], ["키워드", "하는 일", "예"]]
  ]
},
"FIND IN TABLE, 세부": {
  lvl: "심화", pre: ["FIND IN TABLE"],
  g: [
    ["옵션 (이어서)", [
      ["MATCH LINE l", "마지막으로 찾은 줄 번호예요.", ""],
      ["MATCH OFFSET o / MATCH LENGTH n", "마지막으로 찾은 위치 / 길이예요.", ""],
      ["RESULTS itab | wa", "찾은 것마다 줄 번호(LINE), 위치, 길이를 받아요. LINE, OFFSET, LENGTH 순으로 정렬돼요.", ""],
      ["SUBMATCHES s1 s2 ...", "정규식 그룹에 맞은 글자를 받아요.", ""]
    ]],
    ["주의 더 보기", [
      ["주의 1", "sy-tabix, sy-fdpos는 바뀌지 않아요.", ""]
    ]]
  ]
},
"REPLACE IN TABLE, 세부": {
  lvl: "심화", pre: ["REPLACE IN TABLE"],
  g: [
    ["옵션 (이어서)", [
      ["REPLACEMENT LINE l / OFFSET o / LENGTH n", "마지막으로 바꾼 줄 번호 / 위치 / 길이예요.", ""],
      ["RESULTS itab | wa", "바꾼 것마다 줄 번호와 위치를 받아요.", ""]
    ]]
  ]
},
"FOR GROUPS ... OF, FOR ... IN GROUP, 세부": {
  lvl: "심화", pre: ["FOR GROUPS ... OF, FOR ... IN GROUP"],
  g: [
    ["FOR GROUPS ... OF (이어서)", [
      ["INDEX INTO idx", "그룹 번호(1부터)예요.", ""],
      ["WHERE ( 조건 )", "조건에 맞는 줄만 묶어요.", ""]
    ], ["모양", "뜻", "예"]]
  ]
},
"인터널 테이블 성능, 세부": {
  lvl: "심화", pre: ["인터널 테이블 성능"],
  g: [
    ["요령 (이어서)", [
      ["SORT AS TEXT", "언어별 정렬을 여러 번 할 때는 CONVERT TEXT INTO SORTABLE CODE가 나을 수 있어요.", ""]
    ], ["요령", "설명", "예"]]
  ]
},
"메시 경로 처리 (LOOP, FOR, INSERT, MODIFY, DELETE mesh_path), 세부": {
  lvl: "심화", pre: ["메시 경로 처리 (LOOP, FOR, INSERT, MODIFY, DELETE mesh_path)"],
  g: [
    ["문장 (이어서)", [
      ["SET ASSOCIATION mesh_path ...", "줄의 ON 조건 필드를 채워서 관계를 맺어요.", ""]
    ], ["문장", "하는 일", "예"]]
  ]
},
"보조 테이블 키 (secondary key), 세부": {
  lvl: "심화", pre: ["보조 테이블 키 (secondary key)"],
  g: [
    ["선언과 사용 (이어서)", [
      ["itab[ KEY k INDEX n ]", "정렬 보조 키의 n번째 줄", ""]
    ], ["모양", "의미", "비고"]]
  ]
}
});
