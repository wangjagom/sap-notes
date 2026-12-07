// 아티팩트(키워드 사전, 2026-12-07)에서 옮겨 온 내용: REPLACE SECTION OF 세부 (원문 abapreplace_in_position.htm, abapreplace.htm로 확인)
(function(){
  const d = DETAIL["REPLACE"];
  if (!d) return;
  d.src = Array.from(new Set((d.src || []).concat(["abapreplace_in_position.htm"])));
  d.g.push(["위치로 바꾸기 (REPLACE SECTION OF)", [
    ["REPLACE SECTION [OFFSET off] [LENGTH len] OF dobj WITH new", "dobj의 off 위치부터 len 글자를 new로 바꿔요. OFFSET을 빼면 0, LENGTH를 빼면 끝까지예요.", "REPLACE SECTION OFFSET 3 LENGTH 4 OF lv_text WITH `0400`."],
    ["IN CHARACTER MODE / IN BYTE MODE", "글자 처리 / 바이트 처리예요. 기본은 글자예요. dobj와 new는 그에 맞는 타입이어야 해요.", ""],
    ["범위를 벗어난 off, len", "CX_SY_RANGE_OUT_OF_BOUNDS 예외가 나요.", ""]
  ]]);
  d.n.push("위치와 길이는 보통 FIND의 MATCH OFFSET, MATCH LENGTH로 먼저 구해서 넘겨요.");
  d.n.push("c처럼 길이가 고정된 변수는 바꾼 결과가 길어져 오른쪽이 잘리면 sy-subrc가 2예요. 이때 dobj의 뒤 공백도 그대로 다뤄요.");
})();
