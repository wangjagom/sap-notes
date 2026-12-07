// START-OF-EDITING / END-OF-EDITING 설명 보강 (원문 abapstart-of-editing.htm, abapend-of-editing.htm로 확인)
(function(){
  const fix = (k, after, todo) => {
    const d = DETAIL[k]; if (!d) return;
    d.n = (d.n || []).concat([
      "실행 프로그램에서 " + after + " 바로 다음에 일어나는 이벤트예요.",
      "원문은 이 이벤트 블록을 구현할 필요가 없다고 해요. 할 일은 " + todo + "에 넣어요."
    ]);
  };
  fix("START-OF-EDITING", "START-OF-SELECTION", "START-OF-SELECTION");
  fix("END-OF-EDITING", "END-OF-SELECTION", "START-OF-SELECTION의 끝(옛 코드라면 END-OF-SELECTION)");
  const e = D.find(r => r[0] === "END-OF-EDITING"); if (e) e[4] = "END-OF-SELECTION 바로 다음에 일어나는 옛 이벤트 블록이에요.";
  const s = D.find(r => r[0] === "START-OF-EDITING"); if (s) s[4] = "START-OF-SELECTION 바로 다음에 일어나는 옛 이벤트 블록이에요.";
})();
