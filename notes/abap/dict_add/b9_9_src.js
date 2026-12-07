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

N("FORM", "서브루틴을 새로 만들지 말아야 하는 이유: 매개변수 인터페이스가 메서드보다 약해요(키워드 매개변수 없이 위치로만 넘기고, 진짜 입력 매개변수가 참조 전달에는 없고, 타이핑이 선택이고, 선택 매개변수가 없어요). 모든 서브루틴이 암묵적으로 프로그램의 공개 인터페이스에 속해요. 외부에서 부르면 컴파일 단위가 내부 세션의 어느 프로그램 그룹에 들어가는지 정적으로 정할 수 없어서 위험해요.",
  "서브루틴을 아직 메서드로 못 바꾸는 곳(PERFORM ON COMMIT|ROLLBACK, GENERATE SUBROUTINE POOL)에서는 메서드 호출을 감싸는 래퍼로만 쓰고 다른 기능 코드를 넣지 않아요.",
  "문법상 FORM ... DEFINITION과 FORM ... IMPLEMENTATION으로 선언부와 구현부를 나눌 수 있지만 모든 도구가 지원하지 않아서 피해요.",
  "수업 코드에서는 FORM과 PERFORM이 아직 자주 보여요. 읽을 줄은 알아 둬요.");
G("FORM", ["옛 매개변수 형태", [
  ["{ VALUE(p) | p } [typing|structure]", "형식 매개변수 p를 정해요. VALUE를 쓰면 값 전달(복사본), 안 쓰면 참조 전달이에요. 타입을 안 쓰면 완전 generic 타입 any예요. typing을 쓰면 실제 매개변수를 넘길 때 타입을 검사하고 서브루틴 안에서 쓸 수 있는 오퍼랜드 위치도 정해져요.", "FORM f USING VALUE(p) TYPE i."],
  ["STRUCTURE struc", "TYPE/LIKE 대신 쓰는 옛 타이핑이에요. struc는 프로그램의 구조 데이터 오브젝트(데이터 타입 아님)나 DDIC의 평평한 구조예요. 형식 매개변수에 구조를 씌워서(casting) 컴포넌트에 접근해요. 실제 매개변수는 struc보다 길거나 같아야 하고, 구조체면 앞부분의 조각 모양이 맞아야 하고, 기본 필드면 문자형 평평한 타입이어야 해요. casting이 필요하면 generic 매개변수 + ASSIGN ... CASTING을 써요.", "FORM f USING p TYPE ty."],
  ["t [TYPE itab_type | LIKE itab | STRUCTURE struc] (TABLES)", "테이블 매개변수예요. TYPE에는 표준 테이블 타입(완전 또는 generic, STANDARD TABLE 포함), LIKE에는 표준 테이블, STRUCTURE에는 평평한 구조를 줘요. 안 쓰면 TYPE STANDARD TABLE이에요. STRUCTURE는 줄 타입에 구조를 씌우고 테이블 키는 generic이에요. 테이블 키는 타이핑에 완전히 정해져 있거나 generic이면 실제 매개변수에서 가져오므로 표준 키가 아닐 수 있어요. 함수 모듈처럼 타입이 안 맞는 실제 매개변수에 접근하면 예외 상황이 생길 수 있어요.", "USING / CHANGING으로 테이블 타입 매개변수"]
], ["형태", "설명", "지금 쓰는 형태"]]);
N("FORM", "ENDFORM은 FORM으로 연 서브루틴 정의를 닫아요.");
N("LOCAL", "함수 모듈과 서브루틴에서 임시로 값을 보호하는 옛 방식을 모아 둔 '임시 데이터 저장' 장에 속해요.");
N("LEAVE", "다른 옵션 없이 LEAVE만 쓰는 형태를 '옛 LEAVE'로 분류해요.");
N("ON CHANGE OF", "ENDON은 ON CHANGE OF로 연 문장 블록을 닫아요.");
N("MOVE", "EXACT 옵션: MOVE EXACT source TO destination은 destination = EXACT #( source )와 같은 무손실 대입이에요. 값이 사라지거나 잘못되면 예외가 나고, 예외가 나면 문장은 실행되지 않고 대상은 바뀌지 않아요. EXACT 없이 변환 예외를 처리하면 대상의 값은 정해지지 않아요. EXACT를 쓰면 source는 데이터 오브젝트만 되고, EXACT 없이는 데이터 오브젝트 외에 함수형 메서드 호출과 일부 내장 함수도 source로 쓸 수 있어요(확장 함수형 오퍼랜드 위치).",
  "MOVE에서 못 쓰는 것: source에 생성자 식, 테이블 식, 계산식. destination에 인라인 선언 DATA(var), FINAL(var)이나 쓰기 가능한 식. 이런 건 대입 연산자 = 에서만 돼요.",
  "열거형(enumerated) 오브젝트에 MOVE EXACT나 EXACT 연산자를 쓰면 원래 안 되는 대입(숫자 값 대입)이 가능해져요.",
  "MOVE source ?TO destination은 destination ?= source와 같아요. 둘 다 참조 타입이어야 하고 ?TO는 다운캐스트를 허용하고 TO는 업캐스트만 허용해요.");
N("COMPUTE", "옛 계산 문장은 모두 쓰지 않는 대신 계산식과 += -= *= /= 대입 연산자를 써요. COMPUTE, ADD, SUBTRACT, MULTIPLY, DIVIDE, 그리고 -CORRESPONDING, ADD ... THEN ... UNTIL이 이 장에 있어요.");
N("SEARCH", "SEARCH를 FIND로 옮길 때 주의할 점: ENDING AT에 검색 대상 길이보다 큰 위치를 줄 수 있었지만 FIND의 SECTION OF에서는 예외가 나요. STARTING AT에 길이보다 큰 위치를 주면 SEARCH는 sy-subrc를 4로 두지만 FIND의 SECTION OF는 예외가 나요. STARTING AT에 위치 0을 주면 SEARCH는 sy-subrc 4이지만 FIND의 오프셋 -1은 예외예요. SEARCH는 못 찾아도 sy-fdpos를 채우지만 FIND는 sy-fdpos를 바꾸지 않으므로 FIND 뒤에 sy-fdpos를 평가하면 안 돼요. 문자열 함수로 옮기면 규칙이 또 달라서 함수 뒤에는 시스템 필드를 평가할 수 없어요.");
N("DETAIL", "옛 서식 장에는 DETAIL(FORMAT INTENSIFIED OFF), SUMMARY(FORMAT INTENSIFIED ON), INPUT(FORMAT INPUT ON)이 있고 모두 클래스 안에서 금지예요.");
N("SUMMING", "옛 계산 장에는 MINIMUM, MAXIMUM, SUMMING이 있어요. 각각 WRITE로 출력한 값의 최소(min_dobj), 최대(max_dobj), 합계(sum_dobj)를 암묵적 전역 변수에 모아요. 프로그램에서 한 번만 쓸 수 있고 클래스에서 금지예요. SUMMING은 숫자 오브젝트만 되고 숫자로 해석할 수 없거나 합계가 넘치면 잡을 수 없는 예외예요. 대체: nmin, nmax 내장 함수와 직접 계산.");
N("AT PF", "클래식 리스트의 옛 이벤트 장이에요. 기능 키 PFnn 대신 AT USER-COMMAND를 써요.");
})();
