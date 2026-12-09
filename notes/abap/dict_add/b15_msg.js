// 12월 9일: 메시지 동작(Behavior of Messages) 항목을 찾기 쉽게 연결
(function () {
  const k = "메시지 동작 (처리 환경별)";
  DETAIL[k].al = (DETAIL[k].al || []).concat(["Behavior of Messages", "Messages in Dialog Processing", "메시지 유형별 동작", "메시지가 보이는 곳", "S 메시지 다음 화면", "I 메시지 팝업"]);
  DETAIL["MESSAGE"].n = (DETAIL["MESSAGE"].n || []).concat([
    "메시지가 어디에 보이고 그다음 흐름이 어떻게 되는지는 보낸 곳(PBO, PAI, AT SELECTION-SCREEN, START-OF-SELECTION 등)에 따라 달라요. 블록별 표는 [[메시지 동작 (처리 환경별)]]에 있어요(원문: Behavior of Messages · Messages in Dialog Processing)."
  ]);
})();
