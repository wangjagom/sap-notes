// 목차 맨 위 개요 페이지 연결
(function(){
  const add = (k, f) => { const d = DETAIL[k]; if (d) d.src = Array.from(new Set((d.src || []).concat(f))); };
  add("ABAP 개요 (AS ABAP, 프로그래밍 모델, 특징)", ["abenabap.htm", "abenportability.htm"]);
  add("대입 변환 규칙 (기본 타입)", ["abenabap_data_working.htm"]);
})();
