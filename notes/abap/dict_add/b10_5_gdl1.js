// ===== 원본 전체 묶음 10-5: 프로그래밍 가이드라인 (1) 일반 규칙·ABAP 고유 규칙 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["가이드라인: 일반 규칙 (관심사 분리, KISS, 정확성·품질)", "abenabap_pgl.htm", "gdl", 0,
 "ABAP 프로그래밍 가이드라인의 첫 묶음이에요. ABAP에만 해당하지 않는 업무 애플리케이션 공통 규칙으로, 관심사 분리(SoC)를 지키고, 단순하게(KISS) 만들고, 회사의 제품 표준과 점검 도구로 정확성과 품질을 지켜요.",
 "\" 관심사별로 클래스를 나눠요\nCLASS lcl_persistency DEFINITION.\n  PUBLIC SECTION.\n    CLASS-METHODS get_flights IMPORTING iv_carrid TYPE s_carr_id\n                              RETURNING VALUE(rt_flights) TYPE ty_flights.\nENDCLASS.\nCLASS lcl_application DEFINITION.\n  PUBLIC SECTION.\n    CLASS-METHODS sort_flights CHANGING ct_flights TYPE ty_flights.\nENDCLASS.\nCLASS lcl_presentation DEFINITION.\n  PUBLIC SECTION.\n    CLASS-METHODS display IMPORTING it_flights TYPE ty_flights.\nENDCLASS.",
 "나머지 가이드라인은 [[가이드라인: ABAP Objects와 프로그램 유형·속성]]부터 이어져요."]
);
Object.assign(DETAIL, {
"가이드라인: 일반 규칙 (관심사 분리, KISS, 정확성·품질)": {
 src: ["abengeneral_rules_gdl.htm", "abenseparation_concerns_guidl.htm", "abenkiss_principle_guidl.htm", "abencorrectness_quality_guidl.htm"],
 p: ["프로그래밍 가이드라인 문서는 ABAP 코드를 읽기 쉽고 안전하게 쓰기 위한 권장 규칙 모음이에요. 다섯 갈래로 나뉘어요: 일반 규칙, ABAP 고유 규칙, 구조와 스타일, 아키텍처, 견고한 ABAP(Robust ABAP). 각 규칙은 보통 배경, 규칙, 자세한 이유, 예외, 나쁜 예·좋은 예 순서로 설명돼요.",
     "관심사 분리(SoC)는 애플리케이션을 서로 겹침이 적은 단위로 나누는 원칙이에요. 모듈화, 캡슐화, 소프트웨어 계층으로 실현해요. 예전에는 한 리포트 안에서 화면 반응, 업무 로직, DB 접근이 뒤섞이는 일이 많았는데, 서비스 지향 구조를 기준으로 하면 더는 맞지 않아요."],
 g: [["일반 규칙 3가지", [
   ["관심사 분리(SoC)를 따라요", "업무 로직과 화면 표시 로직, 영속성(DB 접근), 외부 시스템 통신 로직을 분리하고 각각의 Repository 객체를 별도 패키지에 담아요. 단위끼리는 정해진 인터페이스로만 통신해요.", "안정성, 이해, 재사용, 전송, 유지보수, 테스트가 쉬워져요. 격리된 자동 단위 테스트의 전제 조건이기도 해요."],
   ["KISS 원칙을 따라요", "문제의 가장 단순한 해법을 골라요. 프로그램 복잡도를 가능한 한 낮게 유지해요.", "처음부터 복잡하게 설계했거나, 오래 유지보수하면서 기존 코드에 IF만 덧붙이면 복잡해져요. 이미 복잡한 코드는 리팩터링(관찰되는 동작은 그대로 구조만 개선)하고, 단위 테스트로 동작을 보장해요."],
   ["제품 표준을 지키고 검사해요", "회사의 제품 표준(접근성, 문서, 기능 정확성, 세계화(국제화·지역화), 성능, 보안, 사용성)을 지키고, 개발 중과 후에 모든 테스트 도구로 확인해요.", "표준과 가이드라인이 충돌하면 표준이 우선이에요(예: 성능·보안 때문에 어떤 방식이 금지될 때)."]
 ], ["규칙", "내용", "이유·참고"]],
 ["SoC를 실현하는 방법 (좋은 예 구조)", [
   ["UI 서비스", "사용자 인터페이스와 통신해요(선택 화면, ALV 같은 표시).", "presentation 클래스 예"],
   ["애플리케이션 로직", "실제 업무 처리예요(정렬, 계산, 검증).", "application 클래스 예"],
   ["영속성 서비스", "DB 같은 영속 데이터에 접근해요.", "persistency 클래스 예"],
   ["프록시 서비스", "외부 시스템과 통신해요.", ""],
   ["패키지 캡슐화", "각 관심사를 패키지로 나누고 Package Check as Server를 켜면 다른 패키지는 패키지 인터페이스로만 접근할 수 있어요. 구문 검사가 이를 확인해요. 접근 제어 목록으로 사용 범위를 더 좁힐 수도 있고, 하위 패키지로 더 세분해요.", "예: DB 테이블을 영속성 패키지에 모아 두면 다른 패키지 프로그램이 직접 접근하지 못해요."]
 ], ["요소", "하는 일", "참고"]],
 ["품질을 확인하는 도구", [
   ["확장 프로그램 검사(SLIN)", "정기적으로 실행하고 메시지를 모두 고쳐요.", ""],
   ["Code Inspector(SCI)", "표준 검사 변형으로 정기적으로 실행하고 메시지를 고쳐요.", ""],
   ["ABAP Unit", "프로시저 단위 기능을 모두 단위 테스트로 덮어요.", "[[ABAP Unit (단위 테스트)]]"],
   ["eCATT(SECATT)", "애플리케이션 기능을 시나리오 테스트로 덮어요.", ""],
   ["ABAP Memory Inspector(S_MEMORY_INSPECTOR)", "메모리 사용량을 확인해요. 디버거의 메모리 분석 기능도 있어요.", ""],
   ["ABAP 런타임 분석(SAT) / ABAP Profiler", "실행 시간과 성능을 확인해요. SAP GUI에서는 SAT, ADT에서는 ABAP Profiler를 써요.", ""],
   ["Coverage Analyzer(SCOV)", "테스트 커버리지를 확인해요. ABAP Unit Browser에도 통합돼 있어요.", ""],
   ["ABAP Test Cockpit(ATC)", "위 검사 중 중요한 것들을 실행하고 평가해요. CTS(Change and Transport System)와 연결돼 있어요.", "[[가이드라인: 최신 ABAP과 정확성 검사 (구문·확장·Code Inspector·ATC)]]"]
 ], ["도구", "쓰는 방법", "참고"]]],
 n: ["SoC를 한 프로그램 안의 서브루틴으로 흉내 내는 것보다, 관심사별 클래스(전역 클래스를 패키지별로)로 나누는 쪽을 권해요. 짧은 예제에서는 클래스 포장이 부담스러워 보여도 실제 프로그램이 커질수록 그 비율은 작아져요.",
     "기존 프로그램이 KISS를 어기고 있어 확장해야 한다면 점진적으로 리팩터링하는 것을 권해요. 이 리팩터링은 이후 모든 가이드라인을 지키는 데도 도움이 돼요. 원문 예시로 약 160문장, 중첩 깊이 12단계의 메서드가 나와요.",
     "보안은 [[보안: 외부 입력에 의한 위험 (SQL 인젝션 등)]]을, 전체 개요는 이 항목의 src 원문을 봐요."]
},
});

D.push(
["가이드라인: ABAP Objects와 프로그램 유형·속성", "abenabap_specific_rules_gdl.htm", "gdl", 0,
 "ABAP 언어와 런타임 특성에서 나온 가이드라인이에요. 새 개발에는 ABAP Objects를 쓰고, 프로그램 유형은 클래스 풀 우선으로 고르고, 프로그램 속성은 기본값(Standard ABAP, 고정 소수점 산술 켬, 논리 DB 없음)을 그대로 두고, 원본 언어는 프로젝트 단위로 정해요.",
 "\" 실행 프로그램은 START-OF-SELECTION에서 메서드만 불러요\nCLASS lcl_app DEFINITION.\n  PUBLIC SECTION.\n    CLASS-METHODS main.\nENDCLASS.\nCLASS lcl_app IMPLEMENTATION.\n  METHOD main.\n    \" 실제 처리\n  ENDMETHOD.\nENDCLASS.\n\nSTART-OF-SELECTION.\n  lcl_app=>main( ).",
 "프로그램 유형 자체는 [[ABAP 프로그램 유형]]을 봐요."]
);
Object.assign(DETAIL, {
"가이드라인: ABAP Objects와 프로그램 유형·속성": {
 src: ["abenabap_obj_progr_model_guidl.htm", "abenprogr_type_features_gdl.htm", "abenprogram_type_guidl.htm", "abenprogram_property_guidl.htm", "abenoriginal_langu_guidl.htm"],
 p: ["ABAP은 절차형(이벤트 블록, 다이얼로그 모듈, 함수 모듈, 서브루틴)과 객체지향(ABAP Objects)을 둘 다 지원하는 하이브리드 언어예요. 둘은 서로 호출할 수 있어요. 하이브리드가 된 가장 큰 이유는 하위 호환이에요.",
     "ABAP Objects는 데이터 캡슐화(public, protected, private), 명시적 인스턴스 생성(CREATE OBJECT, 자동 가비지 컬렉션), 상속, 독립 인터페이스, 이벤트(publish/subscribe), 서로 겹치지 않는 명시적 개념, 정리된 구문, 새 기술 접근(GUI 컨트롤, Web Dynpro ABAP, RTTS, ICF는 클래스 기반 인터페이스만 제공) 면에서 절차형보다 낫다고 설명해요."],
 g: [["규칙", [
   ["ABAP Objects를 써요", "새 개발과 개선에는 ABAP Objects를 쓰고 절차형 처리 블록은 예외적으로만 만들어요.", "예외: ABAP Objects에는 아직 RFC를 대신할 RMI, 업데이트 함수 모듈(CALL FUNCTION IN UPDATE TASK) 대체, COMMIT WORK·ROLLBACK WORK 중 서브루틴 호출(PERFORM ON COMMIT|ROLLBACK) 대체가 없어요."],
   ["알맞은 프로그램 유형을 골라요", "전역 클래스·인터페이스는 클래스 풀·인터페이스 풀이 자동으로 정해져요. 클래스 라이브러리에 넣지 않을 완결 기능은 서브루틴 풀에 로컬 클래스로 구현해요. 함수 모듈이 필요하면 함수 풀이 자동으로 정해져요. 클래식 다이나프로·선택 화면도 함수 풀로 감싸요. 백그라운드 처리용은 실행 프로그램이에요. 새 모듈 풀과 타입 풀은 만들지 않아요.", "모듈 풀은 SoC를 충분히 지원하지 못하고, 타입 풀은 DDIC 타입과 클래스·인터페이스의 타입·상수로 대체돼 obsolete예요."],
   ["프로그램 속성은 기본값을 써요", "ABAP 언어 버전은 Standard ABAP 이상, 고정 소수점 산술(Fixed Point Arithmetic) 켬, 논리 데이터베이스 지정 안 함. 정한 뒤에는 바꾸지 않아요.", "Non-Unicode ABAP은 쓰면 안 돼요. 고정 소수점 산술을 끄면 p 타입 소수점 위치가 계산에서 무시돼요. 논리 DB는 새로 만들지 않고, 기존 것은 함수 모듈 LDB_PROCESS로 메서드에서 읽어요."],
   ["원본 언어를 프로젝트 단위로 정해요", "프로젝트(하위 프로젝트) 시작 때 원본 언어를 신중히 정하고, 개발자는 그 언어로만 객체를 만들어요.", "모두 같은 모국어면 그 언어(단일 언어 개발)를 써요. 다국어 팀이면 모두가 이해하는 언어(보통 영어) 또는 일부에서 다수 개발자의 모국어를 쓸 수 있어요. 원본 언어는 만들 때의 로그온 언어예요."]
 ], ["규칙", "내용", "이유·예외"]],
 ["프로그램 유형별 특징", [
   ["실행 프로그램", "함수 모듈을 뺀 모든 처리 블록과 클래식 다이나프로·선택 화면을 지원해요. SUBMIT이나 트랜잭션 코드로 실행해요. 백그라운드 처리용으로만 써요.", "START-OF-SELECTION에서 메서드만 부르고 다른 이벤트 블록은 쓰지 않아요."],
   ["클래스 풀", "전역 클래스 하나의 선언 문장(로컬 타입·인터페이스·클래스도 가능)을 담고 처리 블록은 메서드만이에요. 클래식 다이나프로·선택 화면은 없어요.", "Class Builder로 만들어요."],
   ["인터페이스 풀", "전역 인터페이스 선언만 담아요. 호출·실행할 수 없어요.", "Class Builder로 만들어요."],
   ["함수 풀(함수 그룹)", "리포팅 이벤트 블록을 뺀 모든 처리 블록과 다이나프로·선택 화면을 지원해요. RFC·업데이트 함수 모듈은 함수 풀에서만 만들 수 있어요.", "실제 로직은 로컬 클래스에 두고 함수 모듈과 다이얼로그 모듈은 메서드 호출만 해요."],
   ["모듈 풀", "리포팅 이벤트 블록과 함수 모듈을 뺀 모든 처리 블록을 지원하고 트랜잭션 코드로 실행해요.", "새로 만들지 않아요."],
   ["서브루틴 풀", "LOAD-OF-PROGRAM, 서브루틴, 메서드를 쓸 수 있고 다이나프로·선택 화면은 없어요.", "로컬 클래스를 담는 독립 컨테이너로 제안돼요. OO 트랜잭션으로 호출해요."],
   ["타입 풀(타입 그룹)", "TYPES와 CONSTANTS만 담아요. 호출·실행할 수 없어요.", "ABAP Dictionary로 만들어요. 새로 만들지 않아요."]
 ], ["프로그램 유형", "특징", "참고"]]],
 n: ["프로그램 실행은 독립 실행(트랜잭션 코드로 시작하거나 SUBMIT)과 호출 실행(다른 프로그램의 프로시저를 부름) 둘로 나뉘어요. 트랜잭션에는 메서드에 연결된 OO 트랜잭션과 다이나프로에 연결된 다이얼로그 트랜잭션이 있어요.",
     "클래스·인터페이스 풀 이외의 프로그램 유형을 아직 쓴다면 확장 프로그램 검사의 'Obsolete Statements (OO Context)' 검사를 켜서 클래스 안과 같은 엄격한 구문 검사를 적용해요.",
     "ABAP 740 SP05부터 ABAP SQL 구문 검사의 strict 모드는 Standard ABAP 버전이면서 고정 소수점 산술이 켜진 프로그램을 요구해요.",
     "원본 언어와 상관없이 프로젝트의 용어를 통일하고, 다국어 프로젝트에서는 개발 시작 전에 용어 번역을 끝내 두면 좋아요.",
     "관련 개념: [[ABAP 언어 버전 (Standard ABAP, ABAP for Cloud Development, Key Users)]], [[ABAP 프로그램 유형]]."]
},
});

D.push(
["가이드라인: 최신 ABAP과 정확성 검사 (구문·확장·Code Inspector·ATC)", "abenmodern_abap_guidl.htm", "gdl", 0,
 "새 개발에는 obsolete(쓰지 말 것) 언어 요소를 쓰지 않고, 구문 검사 경고, 확장 프로그램 검사(SLIN), Code Inspector 표준 변형, ABAP Test Cockpit 결과를 모두 정리한 뒤 릴리스해요.",
 "\" 확장 프로그램 검사의 오탐은 메시지가 알려 주는 프라그마로만 억제하고 이유를 주석으로 남겨요\nDATA lv_unused TYPE i ##NEEDED.   \" 나중 확장용으로 둔 변수",
 "프라그마는 [[프라그마 (##)]], 의사 주석은 [[의사 주석 (\"#EC)]]를 봐요."]
);
Object.assign(DETAIL, {
"가이드라인: 최신 ABAP과 정확성 검사 (구문·확장·Code Inspector·ATC)": {
 src: ["abenmodern_abap_guidl.htm", "abencheck_correctness_gdl.htm", "abensyntax_check_guidl.htm", "abenextended_program_check_guidl.htm", "abencode_inspector_guidl.htm", "abenabap-testcockpit_guidl.htm"],
 g: [["규칙", [
   ["obsolete 언어 요소를 쓰지 않아요", "새 개발에는 쓰지 말고, 새 개념이 나오면 점진적으로 갈아타요.", "obsolete는 더 나은 대안이 있거나 오류를 부르기 쉬운 요소에만 붙어요. ABAP Objects 안에서는 대부분 구문으로 금지돼요."],
   ["구문 검사 경고를 무시하지 않아요", "구문 오류는 검사가 멈추고 경고는 계속 진행돼요. 완성된 프로그램에는 구문 경고가 없어야 해요.", "경고는 예측하기 어려운 오류를 부르고, 이후 릴리스에서 오류로 바뀌어 업그레이드 뒤 못 쓰게 될 수 있어요. 일부 경고는 프라그마로 숨겨요. 패키지 검사 경고도 모두 고쳐요(Package Check as Server)."],
   ["확장 프로그램 검사를 써요", "SLIN이나 ABAP Workbench에서 활성 프로그램에 실행해요. ATC 관련 검사에서 메시지가 나오면 안 돼요.", "정당한 메시지만 해당 프라그마로 억제하고 이유를 주석으로 남겨요. SET EXTENDED CHECK OFF는 구간 전체의 메시지를 끄므로 쓰지 않아요."],
   ["Code Inspector 표준 변형을 써요", "릴리스 전에 표준 검사 변형(SCI)을 실행하고 오류 메시지를 고쳐요.", "확장 프로그램 검사와 겹치지 않는 성능·보안 위험을 주로 알려 줘요(예: SELECT의 불리한 WHERE 조건, 값 전달 파라미터, 안전하지 않은 프로그램 호출). 정당하면 의사 주석으로 억제하고 주석으로 이유를 덧붙여요."],
   ["ABAP Test Cockpit을 설정해 써요", "ATC가 있으면 전송 릴리스 전에 관련 개발 객체 전체에 ATC를 실행해 메시지가 없게 하고, ATC 검사를 전송 릴리스에 직접 연결해요.", "ATC를 제대로 설정하면 앞의 구문 경고, 확장 프로그램 검사, Code Inspector 규칙을 모두 포함해요."]
 ], ["규칙", "내용", "이유·예외"]]],
 n: ["확장 프로그램 검사는 보안 검사도 포함하는데, 고객 시스템에서는 별도 라이선스 절차가 필요해요. ATC에서 이 검사를 실행하고 관리하면 전송 릴리스에 통합할 수 있어요.",
     "한 프로그램 부분에서 낡은 요소와 새 요소를 섞을 수는 있지만, 같은 목적에 FIND와 SEARCH처럼 서로 다른 문장을 함께 쓰지 말고 일관되게 써요. 기존 프로시저를 고칠 때는 일관성 때문에 낡은 요소를 이어 쓰지 말고 프로시저 전체를 새 요소로 바꿔요(단위 테스트로 보호). 명확히 구분되는 것은 클래식 예외와 클래스 기반 예외뿐이에요.",
     "ATC는 SAP 밖에서는 AS ABAP 7.0 EhP2 SP12, 7.0 EhP3 SP05, 7.3 EhP1 SP05, 7.4 SP02부터 쓸 수 있어요."]
},
});
