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

N("LOCAL", "함수 모듈과 서브루틴에서 임시로 값을 보호하는 옛 방식을 모아 둔 '임시 데이터 저장' 장에 속해요.");
N("LEAVE", "다른 옵션 없이 LEAVE만 쓰는 형태를 '옛 LEAVE'로 분류해요.");
N("ON CHANGE OF", "ENDON은 ON CHANGE OF로 연 문장 블록을 닫아요.");
N("MOVE", "source에 생성자 식, 테이블 식, 계산식을 못 쓰고, destination에 인라인 선언 DATA(var), FINAL(var)이나 쓰기 가능한 식을 못 써요. 이런 건 대입 연산자 =에서만 돼요.",
  "EXACT 없이 변환 예외를 처리하면 대상의 값은 정해지지 않아요. EXACT를 쓰면 source는 데이터 오브젝트만 되고, EXACT 없이는 함수형 메서드 호출과 일부 내장 함수도 source로 쓸 수 있어요.",
  "열거형(enumerated) 오브젝트에 MOVE EXACT나 EXACT 연산자를 쓰면 원래 안 되는 대입(숫자 값 대입)이 가능해져요.",
  "MOVE source ?TO destination은 destination ?= source와 같아요. 둘 다 참조 타입이어야 하고 ?TO는 다운캐스트를 허용하고 TO는 업캐스트만 허용해요.");
N("COMPUTE", "옛 계산 문장은 모두 쓰지 않는 대신 계산식과 += -= *= /= 대입 연산자를 써요. COMPUTE, ADD, SUBTRACT, MULTIPLY, DIVIDE, 그리고 -CORRESPONDING, ADD ... THEN ... UNTIL이 이 장에 있어요.");
N("SEARCH", "SEARCH를 FIND로 옮길 때 주의할 점: ENDING AT에 검색 대상 길이보다 큰 위치를 줄 수 있었지만 FIND의 SECTION OF에서는 예외가 나요. STARTING AT에 길이보다 큰 위치를 주면 SEARCH는 sy-subrc를 4로 두지만 FIND의 SECTION OF는 예외가 나요. STARTING AT에 위치 0을 주면 SEARCH는 sy-subrc 4이지만 FIND의 오프셋 -1은 예외예요. SEARCH는 못 찾아도 sy-fdpos를 채우지만 FIND는 sy-fdpos를 바꾸지 않으므로 FIND 뒤에 sy-fdpos를 평가하면 안 돼요. 문자열 함수로 옮기면 규칙이 또 달라서 함수 뒤에는 시스템 필드를 평가할 수 없어요.");
N("DETAIL", "옛 서식 장에는 DETAIL(FORMAT INTENSIFIED OFF), SUMMARY(FORMAT INTENSIFIED ON), INPUT(FORMAT INPUT ON)이 있고 모두 클래스 안에서 금지예요.");
N("SUMMING", "옛 계산 장에는 MINIMUM, MAXIMUM, SUMMING이 있어요. 각각 WRITE로 출력한 값의 최소(min_dobj), 최대(max_dobj), 합계(sum_dobj)를 암묵적 전역 변수에 모아요. 프로그램에서 한 번만 쓸 수 있고 클래스에서 금지예요. SUMMING은 숫자 오브젝트만 되고 숫자로 해석할 수 없거나 합계가 넘치면 잡을 수 없는 예외예요. 대체: nmin, nmax 내장 함수와 직접 계산.");
N("AT PF", "클래식 리스트의 옛 이벤트 장이에요. 기능 키 PFnn 대신 AT USER-COMMAND를 써요.");
})();
