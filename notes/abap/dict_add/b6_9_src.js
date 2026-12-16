// 묶음 6 원문 페이지 연결: 기존 항목에 하위 원문 페이지를 달고, 빠진 옵션·주의만 덧붙여요(바꾸기·지우기 없음).
(function(){
const S = {
"RECEIVE": [
"abapreceive_para.htm"
],
"CALL TRANSFORMATION": [
"abapcall_transformation_options.htm"
],
"CREATE OBJECT, OLE": [
"abenole2.htm"
]
};
Object.keys(S).forEach(k => { if (DETAIL[k]) DETAIL[k].src = Array.from(new Set((DETAIL[k].src || []).concat(S[k]))); else console.warn('no DETAIL', k); });

const addG = (k, g) => { if (DETAIL[k]) { DETAIL[k].g = DETAIL[k].g || []; DETAIL[k].g.push(g); } };
const addN = (k, list) => { if (DETAIL[k]) { DETAIL[k].n = DETAIL[k].n || []; list.forEach(t => DETAIL[k].n.push(t)); } };

// ----- RECEIVE -----

// ----- CALL TRANSFORMATION -----

// ----- OLE -----
const OLE_RC = ["sy-subrc (OLE 공통)", [
  ["0", "성공했어요.", ""],
  ["1", "SAP GUI와 통신 오류예요.", ""],
  ["2", "SAP GUI에서 함수 호출 오류예요(CALL METHOD는 메서드 호출 오류).", ""],
  ["3", "CREATE OBJECT: 프레젠테이션 쪽 메모리 문제 / 그 밖: 속성 설정 오류예요.", ""],
  ["4", "속성 읽기 오류예요(CALL METHOD, GET·SET PROPERTY).", ""]
], ["값", "뜻", ""]];
})();
