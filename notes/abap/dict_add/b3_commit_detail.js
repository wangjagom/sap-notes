// ===== 묶음 3: COMMIT WORK 하위 항목 =====
// COMMIT WORK 본 항목이 길어져서 실행될 때 일어나는 일의 순서를 따로 모았어요.
D.push(
["COMMIT WORK, 세부","abapcommit.htm","sql",0,"COMMIT WORK가 실행될 때 일어나는 일을 순서대로 모아 둬요.","COMMIT WORK AND WAIT.",""]
);
Object.assign(DETAIL, {
"COMMIT WORK, 세부": {
  lvl: "심화", pre: ["COMMIT WORK"],
  g: [
    ["실행 순서 ①~④", [
      ["① PERFORM ... ON COMMIT 서브루틴", "등록 순서나 LEVEL 순서로 지금 work process에서", ""],
      ["② Object Services 이벤트", "영속 객체 변경을 모아 업데이트 모듈로 등록", ""],
      ["③ VB1 업데이트 모듈", "한 DB LUW에서 등록 순서대로 (AND WAIT면 끝날 때까지 기다림)", ""],
      ["④ bgRFC (IN BACKGROUND UNIT)", "RFC 목적지마다 한 DB LUW", ""]
    ]],
    ["실행 순서 ⑤~", [
      ["⑤ VB2 업데이트 모듈", "VB1이 모두 성공한 뒤 별도 DB LUW", ""],
      ["⑥ SAP 잠금 처리", "ENQUEUE의 _SCOPE에 따라", ""],
      ["⑦ 모든 열린 연결에 DB 커밋", "DB 커서가 모두 닫혀요", ""],
      ["이벤트 TRANSACTION_FINISHED", "CL_SYSTEM_TRANSACTION_STATE, KIND = COMMIT_WORK", ""]
    ]]
  ]
}
});
