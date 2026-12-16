// 묶음 9 원문 페이지 연결: 기존 항목에 하위 원문 페이지 링크를 달고, 빠진 내용만 덧붙여요(바꾸기·지우기 없음).
(function(){
const S = {
"FORM": ["abenabap_subroutines.htm", "abapform_parameters.htm", "abapform_structure.htm", "abapform_tables.htm", "abapendform.htm"],
"LOCAL": ["abenlocal_obsolete.htm"],
"LEAVE": ["abenobsolete_leave.htm"],
"ON CHANGE OF": ["abapendon.htm"],
"CATCH SYSTEM-EXCEPTIONS": [],
"MOVE": ["abenobsolete_assignments.htm", "abapmove_obs.htm", "abendata_internal_obsolete.htm"],
"COMPUTE": ["abencomputing_obsolete.htm"],
"SEARCH": ["abenmigrate_search_to_find.htm"],
"DETAIL": ["abenformat_obsolete.htm"],
"SUMMING": ["abencalculate_obsolete.htm"],
"AT PF": ["abenlist_event_obsolete.htm"]
};
Object.keys(S).forEach(k => { if (DETAIL[k]) DETAIL[k].src = Array.from(new Set((DETAIL[k].src || []).concat(S[k]))); else console.warn('no DETAIL', k); });

const G = (k, g) => { if (DETAIL[k]) (DETAIL[k].g = DETAIL[k].g || []).push(g); else console.warn('no DETAIL', k); };
const N = (k, ...t) => { if (DETAIL[k]) (DETAIL[k].n = DETAIL[k].n || []).push(...t); else console.warn('no DETAIL', k); };

N("MOVE", "source에 생성자 식, 테이블 식, 계산식을 못 쓰고, destination에 인라인 선언 DATA(var), FINAL(var)이나 쓰기 가능한 식을 못 써요. 이런 건 대입 연산자 =에서만 돼요.",
  "EXACT 없이 변환 예외를 처리하면 대상의 값은 정해지지 않아요. EXACT를 쓰면 source는 데이터 오브젝트만 되고, EXACT 없이는 함수형 메서드 호출과 일부 내장 함수도 source로 쓸 수 있어요.",
  "열거형(enumerated) 오브젝트에 MOVE EXACT나 EXACT 연산자를 쓰면 원래 안 되는 대입(숫자 값 대입)이 가능해져요.",
  "MOVE source ?TO destination은 destination ?= source와 같아요. 둘 다 참조 타입이어야 하고 ?TO는 다운캐스트를 허용하고 TO는 업캐스트만 허용해요.");
})();
