// ===== 묶음 7: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["리스트 시스템 필드 (sy-lsind, sy-lisel ...), 세부","abenlist_systemfields.htm","list",0,"리스트 시스템 필드 (sy-lsind, sy-lisel ...)의 나머지 옵션과 주의를 모아 둬요.","",""],
["WRITE 출력 길이, 세부","abenwrite_output_length.htm","list",0,"WRITE 출력 길이의 나머지 옵션과 주의를 모아 둬요.","",""],
["WRITE 서식 옵션 (리스트), 세부","abapwrite_int_options.htm","list",0,"WRITE 서식 옵션 (리스트)의 나머지 옵션과 주의를 모아 둬요.","",""],
["셀렉션 스크린 처리 (이벤트 순서), 세부","abenselection_screen_events.htm","sel",0,"셀렉션 스크린 처리 (이벤트 순서)의 나머지 옵션과 주의를 모아 둬요.","",""],
["MODIF ID (셀렉션 스크린 수정 그룹), 세부","abapselection-screen_modif_id.htm","sel",0,"MODIF ID (셀렉션 스크린 수정 그룹)의 나머지 옵션과 주의를 모아 둬요.","",""],
["권한 개념 (권한 필드·권한 객체·권한 프로파일), 세부","abenbc_authority_check.htm","auth",0,"권한 개념 (권한 필드·권한 객체·권한 프로파일)의 나머지 옵션과 주의를 모아 둬요.","",""],
["SELECT, FOR ALL ENTRIES, 세부","abenwhere_all_entries.htm","sql",0,"SELECT, FOR ALL ENTRIES의 나머지 옵션과 주의를 모아 둬요.","",""],
["ABAP SQL: SQL 식 (sql_exp), 세부","abapsql_expr.htm","sql",0,"ABAP SQL: SQL 식 (sql_exp)의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"리스트 시스템 필드 (sy-lsind, sy-lisel ...), 세부": {
  lvl: "심화", pre: ["리스트 시스템 필드 (sy-lsind, sy-lisel ...)"],
  g: [
    ["리스트를 만들 때 (이어서)", [
      ["sy-srows / sy-scols", "지금 창의 줄 수 / 열 수예요.", ""]
    ], ["필드", "뜻", "참고"]],
    ["리스트 이벤트 뒤 (이어서)", [
      ["sy-staro / sy-staco", "보이던 첫 쪽의 첫 줄(머리글 포함) / 첫 열이에요.", ""],
      ["sy-ucomm", "이벤트를 일으킨 기능 코드예요.", ""],
      ["sy-pfkey", "보이는 리스트의 GUI 상태예요. 표준 리스트 상태면 STLI예요.", ""]
    ], ["필드", "뜻", "참고"]]
  ]
},
"WRITE 출력 길이, 세부": {
  lvl: "심화", pre: ["WRITE 출력 길이"],
  g: [
    ["기본 출력 길이 (이어서)", [
      ["d / t / utclong", "8 / 6 / 30", "d, t는 구분자를 넣을 자리가 모자라요."],
      ["열거형", "30 (값 이름으로 출력)", ""]
    ], ["타입", "길이", "참고"]]
  ]
},
"WRITE 서식 옵션 (리스트), 세부": {
  lvl: "심화", pre: ["WRITE 서식 옵션 (리스트)"],
  g: [
    ["내부 서식 (값 모양) (이어서)", [
      ["STYLE stl", "decfloat 출력 스타일을 정해요.", ""],
      ["USING NO EDIT MASK / EDIT MASK mask", "변환 루틴을 끄거나, 편집 마스크(또는 ==CNVRT 변환 루틴)를 써요.", "USING EDIT MASK '__:__'"],
      ["DD/MM/YY, MM/DD/YYYY, YYMMDD ...", "날짜 모양을 정해요.", ""]
    ], ["옵션", "하는 일", "예"]],
    ["외부 서식 (보이는 모양) (이어서)", [
      ["... = flag", "ON/OFF 대신 변수 값으로 정해요.", "INTENSIFIED = gv_flag"]
    ], ["옵션", "하는 일", "예"]]
  ]
},
"셀렉션 스크린 처리 (이벤트 순서), 세부": {
  lvl: "심화", pre: ["셀렉션 스크린 처리 (이벤트 순서)"],
  g: [
    ["이벤트 (이어서)", [
      ["ON HELP-REQUEST | VALUE-REQUEST FOR para | selcrit-low | selcrit-high", "F1·F4를 눌렀을 때예요(POH·POV). 다른 이벤트는 일어나지 않아요. ON VALUE-REQUEST에서 바꾼 값은 화면으로 옮겨져요.", ""],
      ["ON EXIT-COMMAND", "뒤로·종료·취소를 눌렀을 때 이것만 일어나요. 정리 작업을 해요.", ""]
    ], ["추가", "언제", "예"]]
  ]
},
"MODIF ID (셀렉션 스크린 수정 그룹), 세부": {
  lvl: "심화", pre: ["MODIF ID (셀렉션 스크린 수정 그룹)"],
  g: [
    ["SCREEN-GROUP3 값 (이어서)", [
      ["BLK", "블록 테두리·제목", ""],
      ["PBU", "푸시 버튼", ""],
      ["TAB / TST", "탭 제목 / 탭스트립", ""],
      ["ULI", "가로선", ""],
      ["ISX", "AS SEARCH PATTERN으로 Search Help에 이어진 파라미터 입력 필드", ""]
    ], ["값", "요소", "참고"]]
  ]
},
"권한 개념 (권한 필드·권한 객체·권한 프로파일), 세부": {
  lvl: "심화", pre: ["권한 개념 (권한 필드·권한 객체·권한 프로파일)"],
  g: [
    ["권한 용어 (이어서)", [
      ["복합 프로파일 (Composite Profile)", "PFCG가 나오기 전에 SU02로 프로파일을 손으로 관리하던 시절에 권한 구조를 정리하던 수단이에요. 꼭 필요하지는 않아요.", ""]
    ], ["용어", "뜻", "트랜잭션·참고"]]
  ]
},
"SELECT, FOR ALL ENTRIES, 세부": {
  lvl: "심화", pre: ["SELECT, FOR ALL ENTRIES"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "인터널 테이블의 중복 줄은 미리 지워 두면 DB 부담이 줄어요.", ""],
      ["주의 2", "중복 줄은 DB나 AS ABAP에서 지워져요. 결과에 PK 전체를 넣지 않으면 서로 다른 줄이 하나로 합쳐질 수 있어요.", ""],
      ["주의 3", "인터널 테이블이 비면 클라이언트 조건까지 포함해 WHERE 전체가 무시돼요(USING ALL CLIENTS면 모든 클라이언트를 읽어요).", ""],
      ["주의 4", "JOIN, 서브쿼리, FROM @itab로 바꿀 수 있는지 먼저 생각해요.", ""]
    ]]
  ]
},
"ABAP SQL: SQL 식 (sql_exp), 세부": {
  lvl: "심화", pre: ["ABAP SQL: SQL 식 (sql_exp)"],
  g: [
    ["SQL 식 종류 (이어서)", [
      ["sql_agg", "집계 식", "SUM( seatsocc )"],
      ["sql_win", "윈도 식", "RANK( ) OVER( ... )"],
      ["sql_null", "NULL", "ELSE NULL"]
    ]]
  ]
}
});
