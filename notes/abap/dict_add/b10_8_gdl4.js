// ===== 원본 전체 묶음 10-8: 프로그래밍 가이드라인 (4) 아키텍처 — OO, 오류 처리, UI, 데이터 저장 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["가이드라인: 객체지향 프로그래밍 (캡슐화, 모듈화, 상속, 생성자)", "abenarchitecture_gdl.htm", "gdl", 0,
 "ABAP Objects를 쓸 때의 기본 권장 사항이에요. 비공개 가시성·비공개 생성·final로 캡슐화하고, 잘게 쪼개지 않고 모듈화하고, 정적 클래스 대신 객체(필요하면 싱글턴)를 쓰고, 깊은 상속을 피하고, 인터페이스 구성요소는 인터페이스 참조 변수로 접근해요.",
 "CLASS lcl_flight_service DEFINITION FINAL CREATE PRIVATE.\n  PUBLIC SECTION.\n    CLASS-METHODS get_instance RETURNING VALUE(ro_instance) TYPE REF TO lcl_flight_service.\n    METHODS get_flights RETURNING VALUE(rt_flights) TYPE ty_flights.\n  PRIVATE SECTION.\n    CLASS-DATA go_instance TYPE REF TO lcl_flight_service.\n    DATA mt_cache TYPE ty_flights.\nENDCLASS.",
 "설계 일반은 이 항목의 원문 링크를 봐요."]
);
Object.assign(DETAIL, {
"가이드라인: 객체지향 프로그래밍 (캡슐화, 모듈화, 상속, 생성자)": {
 src: ["abenarchitecture_gdl.htm", "abenobj_oriented_gdl.htm", "abenencapsulation_guidl.htm", "abenmodularization_guidl.htm", "abenstatic_class_singleton_guidl.htm", "abeninheritance_guidl.htm", "abenclass_ref_interf_ref_guidl.htm", "abenlocal_type_glob_class_guidl.htm", "abeninstance_constructor_guidl.htm"],
 p: ["아키텍처 가이드라인은 ABAP 언어 구성 요소와 밀접한 몇 가지 측면만 다뤄요. 애플리케이션 전체 아키텍처 지침은 아니에요. 객체지향 설계 자체도 이 문서의 주제가 아니고 기본 권장과 ABAP 특징만 다뤄요.",
     "다른 객체지향 언어 경험자는 Java와의 차이를 알아야 해요. Java는 문자열 같은 상위 데이터 객체를 클래스로 모델링하지만 ABAP은 강력한 내장 타입(문자열, 인터널 테이블)을 가져요. 그래서 자기 컨테이너 클래스를 ABAP 클래스로 만드는 것은 대개 이득이 없어요. Java는 최적화와 JIT 컴파일로 메서드 속도를 내지만 ABAP은 강력하고 복잡한 개별 문장으로 속도를 내요. 적절한 인터널 테이블에 직접 접근하는 것이 손으로 짠 접근 로직보다 항상 빨라요."],
 g: [["OO 규칙", [
   ["캡슐화의 이점을 활용해요", "비공개 가시성 영역, 비공개 객체 생성, final 클래스를 최대한 써요. 캡슐화된 단위는 부작용이 없게 써요.", "public 구성요소를 최소로 하고, public 속성은 READ-ONLY로만 선언하고, 비공개 인스턴스 생성(CREATE PRIVATE)을 고려하고, 상위 클래스로 쓰지 않을 클래스는 FINAL로 표시해요. 클래스 안에서는 더 전역적인 데이터에 직접 접근하지 않고 자기 클래스의 속성만 바꿔요."],
   ["잘게 쪼개지 말고 모듈화해요", "클래스로 모듈화하되 사소한 기능마다 메서드를 만들지 않아요. 문장 한두 개짜리 메서드는 원칙이 아니라 예외여야 해요.", "메서드 호출 비용이 구현 실행 비용에 비해 작아야 해요. 예외: 다른 프로시저 호출만 감싸는 프로시저는 예외예요. 특히 함수 모듈과 서브루틴은 메서드 호출 하나만 담아 ABAP Objects로 위임해요."],
   ["정적 클래스를 쓰지 않아요", "정적 클래스 대신 객체를 써요. 여러 인스턴스를 원하지 않으면 싱글턴을 써요.", "정적 클래스는 처음 쓸 때 암묵적으로 로드되고 정적 생성자도 그때 실행돼서 초기화 시점을 제어할 수 없고, 내부 세션이 끝날 때까지 메모리에 남아요. 정적 생성자는 파라미터 인터페이스가 없고 예외를 전파하지 못해요. 정적 메서드는 재정의(redefine)와 참조 변수 접근이 안 돼서 다형성이 제한되고 ABAP Unit에서 의존성을 풀기도 어려워요. 예외: 사소한 기능만 가진 클래스는 정적 클래스도 되지만, 비사소한 클래스 생성자가 필요해지면 객체로 바꿔요."],
   ["깊은 상속 계층을 피해요", "상속 계층이 깊으면 유지보수가 어려워요.", "깊은 곳 클래스는 동작을 예측하기 어렵고, 하위 클래스가 많은 클래스는 수정 영향이 커요. 하위 클래스가 많은 것은 추상화 수준이 맞지 않는다는 신호일 수 있어요. 의도치 않은 상속을 막으려면 FINAL로 끊어요. 다형성이 목적이면 상속보다 인터페이스가 낫고 인터페이스만 쓸 거면 메서드 인터페이스를 써요."],
   ["인터페이스 구성요소는 인터페이스 참조 변수로 접근해요", "클래스 밖에서는 해당 인터페이스 타입의 참조 변수로만 접근하고 인터페이스 구성요소 선택자(~)를 쓰지 않아요.", "클래스 참조 변수로 ~를 쓰면 인터페이스에 없는 구성요소를 쓰는 것처럼 보여요. 클래스·인터페이스 안에서는 포함한 인터페이스 접근에 ~를 써도 되고, 별도 구성요소로 노출하려면 ALIASES로 별칭을 줘요."],
   ["전역 클래스의 로컬 타입 위치를 맞춰요", "클래스 풀의 로컬 선언은 용도에 맞는 위치에 둬요. 전역 클래스 구현에서만 쓰는 타입과 PRIVATE SECTION에서도 쓰는 타입은 위치가 달라요.", "CCDEF 인클루드를 바꾸면 항상 종속 클래스(하위 클래스, friend)가 무효화되는데, 이는 전역 클래스 PRIVATE SECTION에서 쓰는 로컬 타입에만 필요해요. 구현에서만 쓰는 로컬 타입과 로컬 클래스 구현부는 CCIMP 인클루드에 두면 바뀌어도 종속 클래스가 무효화되지 않아요. 테스트 클래스는 테스트 인클루드에만 만들어요."],
   ["전역 클래스의 인스턴스 생성자는 public에 선언해요", "CLASS ... DEFINITION의 CREATE 추가와 상관없이 항상 PUBLIC SECTION에 선언해요.", "전역 클래스는 가시성 영역별로 따로 저장되고, 컴파일 때 사용 방식에 따라 일부만 읽어서 다른 영역에 선언하면 부당한 구문 오류가 날 수 있어요. 예외: 로컬 클래스는 다른 가시성 영역에 둘 수 있고, CREATE에 맞춰야 해요."]
 ], ["규칙", "내용", "이유·예외"]]],


},
});

D.push(
["가이드라인: 오류 처리 (예외, 어서션, 메시지)", "abenerror_handling_gdl.htm", "gdl", 0,
 "오류 상황에는 예외, 어서션, 메시지(대화 상자용), 의도한 프로그램 종료 중 알맞은 것을 골라요. 새 프로시저에는 클래스 기반 예외를 쓰고, 예외 카테고리와 예외 클래스를 상황에 맞게 고르고, 예외 텍스트는 메시지로 쓰고, 예외를 넘기기 전에 CLEANUP을 해요.",
 "TRY.\n    lo_flight->book( iv_seats = lv_seats ).\n  CATCH cx_flight_full INTO DATA(lx_full).\n    \" 상위 계층에서 이해할 수 있는 예외로 바꿔 던져요(원인은 previous에 보존)\n    RAISE EXCEPTION TYPE cx_booking_failed\n      EXPORTING previous = lx_full.\n  CLEANUP.\n    lo_flight->reset( ).\nENDTRY.\n\nASSERT lv_seats >= 0.   \" 프로그램 내부 불변 조건 확인",
 "예외 문법은 예외 처리 묶음의 항목을, 메시지 동작은 [[메시지 동작 (처리 환경별)]]을 봐요."]
);
Object.assign(DETAIL, {
"가이드라인: 오류 처리 (예외, 어서션, 메시지)": {
 src: ["abenerror_handling_gdl.htm", "abenreaction_error_guidl.htm", "abenclass_exception_guidl.htm", "abenexception_category_guidl.htm", "abenexception_texts_guidl.htm", "abenuse_exception_class_guidl.htm", "abenhandl_prop_except_guidl.htm", "abencleanup_guidl.htm", "abenassertions_guidl.htm", "abenmessages_guidl.htm"],
 p: ["오류 상황은 내부 오류(잘못된 구현이나 서비스의 잘못된 사용)와 외부 오류(잘못된 사용자 입력, 예상 밖 자원 부족) 둘로 나눠요."],
 g: [["규칙", [
   ["오류에 알맞게 반응해요", "예외, 어서션, 메시지, 프로그램 종료 중 상황에 맞는 개념을 골라요.", "예외는 사용자가 통제할 수 없는 예상 밖 상황(잘못된 파라미터 값, 파일 같은 외부 자원 없음)에, 어서션은 즉시 종료해야 하는 일관되지 않은 프로그램 상태에, 메시지는 클래식 다이나프로의 오류 대화 상자 용도로만 써요. 의도한 종료는 마지막 수단이에요. 어서션, RAISE SHORTDUMP, THROW SHORTDUMP, 종료 메시지로 할 수 있는데, 종료 메시지는 덤프에 정보를 가장 적게 넘겨요. 어서션은 로그를 남기고 밖에서 제어할 수 있어요. RAISE/THROW SHORTDUMP는 예외 객체와 속성을 넘겨요. 사용자에게 메시지를 줄지는 보통 더 높은 계층이 정해야 해서 하위 계층은 먼저 예외로 반응해요."],
   ["클래스 기반 예외를 써요", "새 프로시저에서는 기술적으로 클래식 예외를 안 써도 되면 클래스 기반 예외만 발생시켜요.", "클래식 예외는 반환 코드나 다름없고 호출자가 sy-subrc를 매번 확인해야 해요. 클래스 기반 예외는 프로그램 흐름을 바꾸고 호출 계층을 따라 전파되며 예외 객체가 추가 정보를 담아요. 예외: RFC용 함수 모듈은 클래스 기반 예외를 지원하지 않아서 클래식 예외로 구현·처리해야 해요."],
   ["알맞은 예외 카테고리를 써요", "CX_STATIC_CHECK는 처리나 선언을 강제하고 싶을 때, CX_DYNAMIC_CHECK는 선행 조건으로 막을 수 있는 오류 상황에, CX_NO_CHECK는 바로 처리할 수 없는 상황에 써요.", "CX_STATIC_CHECK는 구문 검사로 처리·선언 여부를 확인해요. 잘 설계된 애플리케이션에서는 CX_DYNAMIC_CHECK가 가장 많이 쓰여야 해요(예: 나눗셈 전에 분모가 0이 아님을 선행 조건으로 확인). CX_NO_CHECK가 아니면 자원 부족 같은 예외를 모든 인터페이스에서 선언해야 해요. 재개 가능성(resumable)은 클래스 속성이 아니라 RAISE EXCEPTION의 RESUMABLE로 정해요. CX_STATIC_CHECK와 CX_DYNAMIC_CHECK는 전파할 때 RESUMABLE로 선언하지 않으면 재개 가능성이 사라지고 CX_NO_CHECK는 항상 유지해요."],
   ["예외 텍스트는 메시지로 해요", "애플리케이션의 예외 클래스는 T100 메시지를 예외 텍스트로 써요. OTR 텍스트는 시스템 클래스에만 써요. 발생시킬 때는 클래스에 딸린 텍스트만 써요.", "OTR는 73자 제한이 없고 자리 표시자도 무제한이지만 도구 지원이 부족해요(ADT는 OTR 텍스트 미지원). 인스턴스 생성자의 TEXTID에 임의 데이터 객체를 넘기는 방식은 권하지 않아요. TEXTID에는 예외 클래스의 관련 상수만 넘겨요. 클래식 예외를 MESSAGE ... RAISING으로 감싼 경우는 IF_T100_DYN_MSG로 같은 메시지 텍스트를 쓸 수 있어요."],
   ["알맞은 예외 클래스만 써요", "올바른 카테고리와 이름, 속성, 텍스트, 문서를 가진 예외 클래스만 써요. 맞지 않는 클래스를 재사용하지 않아요.", "엉뚱한 의미의 예외를 던지면 상위 호출자가 잘못 처리할 위험이 커요. 절차: 현재 개념과 패키지 개념에서 쓸 수 있고 정확히 맞는 기존 예외 클래스를 찾고, 거의 맞으면 예외 텍스트를 추가하거나 넘겨서 구체화하고, 아니면 새로 만들어요(미리 정한 상속 계층 안에, 알맞은 카테고리로)."],
   ["예외는 상황에 맞게 잡거나 넘겨요", "현재 문맥에서 적절히 처리할 수 있는 예외만 잡아요. 하위 계층의 예외를 넘길 때는 현재 계층의 예외로 바꿔요.", "예외는 TRY 안에서 발생하면 CATCH를 찾고 아니면 호출 계층을 따라 올라가요. 상위 계층은 하위 구현을 몰라서 예외를 해석하지 못하므로 자동 전파에 의존하지 말고 원래 예외를 잡아 새 예외를 던지고, 원인은 PREVIOUS 속성으로 보존해요. 패키지 캡슐화에도 필요해요. 가장 일반적인 예외(CX_STATIC_CHECK, CX_DYNAMIC_CHECK, CX_NO_CHECK, CX_ROOT)는 가장 높은 계층에서만, 런타임 오류를 꼭 피해야 할 때만 잡아요."],
   ["넘기기 전에 정리해요", "예외를 상위로 넘기기 전에 CLEANUP 블록에서 필요한 정리를 해요.", "TRY 블록에서 발생한 예외를 바깥 TRY의 CATCH가 처리할 때, 예외 컨텍스트가 지워지기 전에 CLEANUP이 실행돼요. 예외를 넘길 때 현재 계층을 일관된 상태로 남겨야 해요."],
   ["어서션을 써요", "가능한 모든 곳에서 ASSERT로 프로그램 상태의 일관성을 확인해요.", "논리가 가정하는 조건이 깨졌다면 오류이니 바로 멈춰서 잘못된 데이터가 저장되는 같은 추가 피해를 막아요. 가정을 코드에 드러내는 효과도 있어요. 검사가 오래 걸리면 체크포인트 그룹에 연결해서 개발·테스트·운영에서 선택적으로 켜요. 예외: 잘못된 호출 파라미터 값이나 외부 자원 사용 가능 여부처럼 개발자가 통제할 수 없는 상태에는 어서션 대신 예외를 써요."],
   ["메시지는 클래식 다이나프로 오류 처리와 예외 텍스트에만 써요", "대화 메시지는 클래식 다이나프로의 PAI에서만 보내고, 그 밖에는 예외 텍스트로만 써요. 프로그램 종료를 위해서는 쓰지 않아요.", "애플리케이션 로직 프로시저에서 대화 메시지를 내면 SoC를 어기고 클래식 다이나프로 문맥으로 사용 범위가 좁아져요. 예외 error_message는 임시방편이에요. 메시지 타입 E, I, S, W는 PAI의 오류 대화에 계속 알맞고 FIELD와 CHAIN 문장이 이를 지원해요. 메시지 타입 A는 암묵적으로 ROLLBACK WORK를 실행하고 error_message로 처리할 때 의외의 결과가 나서 쓰지 않아요(ROLLBACK WORK와 LEAVE PROGRAM을 명시해요). 타입 X는 런타임 오류 MESSAGE_TYPE_X로 종료하므로 어서션이나 RAISE/THROW SHORTDUMP를 써요. 예외: 단축 덤프에 메시지 텍스트만 나오면 되는 종료 메시지는 쓸 수 있지만 사용자와의 소통 수단은 아니에요. 클래식 예외를 MESSAGE ... RAISING으로 던지면 메시지 정보가 sy-msgid, sy-msgv1 ~ sy-msgv4로 전달돼 RFC에서도 유용해요. 예외 객체를 MESSAGE에 직접 줄 때는 IF_T100_MESSAGE를 구현한 클래스여야 해요."]
 ], ["규칙", "내용", "이유·예외"]]],
 n: ["클래스 기반 예외 문법과 예외 클래스 구조는 예외 처리 묶음 항목을 봐요."]
},
});

D.push(
["가이드라인: 사용자 인터페이스 (UI 기술, 클래식 UI 캡슐화, 리스트, 접근성)", "abenuser_interfaces_gdl.htm", "gdl", 0,
 "새 애플리케이션 UI에는 Web Dynpro ABAP나 SAPUI5를 쓰고, 클래식 다이나프로·선택 화면이 아직 필요하면 함수 풀에 따로 캡슐화하고, 클래식 리스트 대신 ALV를 쓰고, 어떤 기술이든 접근성을 지켜요.",
 "\" 함수 풀의 다이얼로그 모듈은 로직 없이 메서드 호출만 해요\nMODULE user_command_0100 INPUT.\n  lcl_screen_controller=>handle_command( sy-ucomm ).\nENDMODULE.",
 "리스트와 다이나프로 문법은 [[CALL SCREEN]], 선택 화면 항목들을 봐요."]
);
Object.assign(DETAIL, {
"가이드라인: 사용자 인터페이스 (UI 기술, 클래식 UI 캡슐화, 리스트, 접근성)": {
 src: ["abenuser_interfaces_gdl.htm", "abeninterface_tech_guidl.htm", "abenencap_class_interf_guidl.htm", "abenlist_guidl.htm", "abenaccessibility_guidl.htm"],
 g: [["규칙", [
   ["Web Dynpro ABAP나 SAPUI5를 써요", "새 애플리케이션의 UI는 가능하면 Web Dynpro ABAP나 SAPUI5로 만들어요.", "이 둘은 ABAP의 표준 현대 웹 UI 기술이고 MVC가 SoC를 보장해요. BSP는 Web Dynpro ABAP의 전신으로, 단일 HTML 페이지에 스크립팅이 필요하고 Web Dynpro ABAP으로 못 만드는 경우에만 써요. 클래식 SAP GUI 기술(다이나프로, 선택 화면, 리스트)은 포털에서 접근 가능해야 하는 현대 업무 애플리케이션에 부족하고 MVC도 지원하지 않아요. 예외: UI 기술끼리는 호환되지 않아서 클래식 다이나프로 기반 애플리케이션의 일부를 Web Dynpro나 SAPUI5로 바꾸기 어려워요. SoC로 엄격히 설계했다면 UI 기술 교체가 쉬워요."],
   ["클래식 다이나프로와 선택 화면은 캡슐화해요", "클래식 다이나프로와 선택 화면은 그 용도로 마련한 논리 계층의 프로그램에서만 만들어요. 프로그램 유형으로 함수 풀을 쓸 수 있어요.", "표시 로직과 애플리케이션 로직을 나눠야 개별 구성 요소 재사용, UI와 무관한 자동 로직 테스트, UI 기술 교체가 돼요. 클래식 UI는 전역 변수로 통신하므로 객체지향과 맞지 않아요. 클래스 풀은 다이나프로·선택 화면을 지원하지 않아 함수 풀만 쓸 수 있는데, 이때 함수 풀은 전역 클래스처럼 간주해요(전역 선언부 데이터가 private 속성, 함수 모듈이 public 메서드 역할). 함수 풀에는 UI 요소와 로컬 클래스 형태의 표시 로직만 둬요. 예외: 백그라운드로 실행하는 실행 프로그램은 파라미터 인터페이스가 프로그램 자체에 정의한 표준 선택 화면이어야 해서 함수 풀 캡슐화가 안 돼요."],
   ["SAP List Viewer를 써요", "클래식 리스트를 쓰지 않아요. 다이나프로 기반 클래식 UI를 쓰더라도 운영 프로그램에서는 ALV나 다른 GUI 컨트롤 기반 기술을 써요.", "리스트 처리는 ABAP 런타임의 전역 데이터와 이벤트에 기대고, 리스트 버퍼는 클래스·객체가 아니라 실행 프로그램이나 다이나프로 시퀀스에 묶이며, 출력과 로직 분리가 거의 불가능하고, UI가 표준화되지 않아 대개 접근성이 없어요. ALV는 접근성 요건을 자동으로 충족해요. 예외: 운영 시스템에서 쓰지 않는 작은 도우미 프로그램은 시스템 콘솔 출력으로 클래식 리스트를 계속 써도 돼요(Java의 System.out.println, C의 printf 같은 역할). 간단한 콘솔 출력에는 XML 기반 출력 스트림(CL_DEMO_OUTPUT_STREAM 예시)도 쓸 수 있어요."],
   ["접근성을 보장해요", "어떤 UI 기술이든 장애가 있는 사용자도 쓸 수 있게 만들어요.", "스크린 리더와 확대기가 처리할 수 있어야 해요. 모든 입력·출력 필드에 의미 있는 레이블, 모든 테이블 열에 헤더, 모든 아이콘에 툴팁, 색만으로 정보를 표현하지 않기, 입력·출력 필드를 제목 있는 프레임으로 묶기가 요건이에요. SAPUI5, Web Dynpro ABAP, ALV는 접근 가능한 UI만 만들게 하고, 옛 기술은 개발자 책임이에요. 클래식 다이나프로와 선택 화면은 검사 도구가 일부 위반을 보고하고, 클래식 리스트는 표시할 때만 검사가 가능해요. 브라우저 컨트롤로 HTML을 보여 줄 때는 CL_HTMLTIDY로 형식과 접근성을 검사한 파일만 표시해요."]
 ], ["규칙", "내용", "이유·예외"]]],
 n: ["Web Dynpro ABAP와 SAPUI5는 ABAP 언어에 속하지 않아서 이 가이드라인은 구체적 지침을 다루지 않아요."]
},
});

D.push(
["가이드라인: 데이터 저장 (영속 저장, DB 접근, 클라이언트, 공유 메모리)", "abendata_storage_gdl.htm", "gdl", 0,
 "영속 데이터는 DB 테이블(원시 데이터), 데이터 클러스터(가공된 데이터), 파일(외부 교환) 순으로 계획하고, DB 접근은 ABAP SQL을 우선하고, 현재 클라이언트 데이터만 읽고, 프로그램 간 버퍼링에는 Shared Objects를 로더·브로커 클래스로 감싸 써요.",
 "SELECT carrid, connid, cityfrom, cityto\n  FROM spfli\n  WHERE carrid = @lv_carrid\n  INTO TABLE @DATA(lt_spfli).   \" 현재 클라이언트만, CLIENT SPECIFIED 없이",
 "ABAP SQL은 SQL 묶음 항목, 공유 객체는 [[세션과 메모리 영역 (사용자 세션, ABAP 세션, 내부 세션)]]을 봐요."]
);
Object.assign(DETAIL, {
"가이드라인: 데이터 저장 (영속 저장, DB 접근, 클라이언트, 공유 메모리)": {
 src: ["abendata_storage_gdl.htm", "abenpersistent_data_storage_guidl.htm", "abendatabase_access_guidl.htm", "abenclient_handling_guidl.htm", "abenuse_shared_memory_guidl.htm", "abenuse_shared_objects_guidl.htm"],
 g: [["규칙", [
   ["영속 저장을 신중히 계획해요", "저장 매체와 매체 사이 데이터 이동 경로를 신중히 골라요. 기본 원칙은 DB 테이블은 원시 데이터, 데이터 클러스터는 형식이 있는 데이터, 파일은 외부 시스템과의 교환이에요.", "AS ABAP에서는 관계형 DB 테이블이 항상 1순위예요(ABAP SQL, 객체 지향은 Object Services, 보조 연결은 DBA Cockpit으로 관리). 데이터 클러스터(EXPORT/IMPORT)는 분석 결과, 제1정규형이 아닌 데이터(중첩 인터널 테이블), XML로 직렬화한 객체 네트워크에 써요. 호스트 컴퓨터나 프레젠테이션 서버의 파일은 코드 페이지, 바이트 순서 같은 플랫폼 의존성이 있어 가장 알맞지 않아요."],
   ["ABAP SQL을 써요", "일반 DB 접근에는 ABAP SQL을 쓰고, ABAP SQL이 맞지 않는 작업에만 AMDP와 Native SQL을 써요.", "ABAP SQL만 DB 플랫폼 독립이 보장돼요. DB 테이블을 작업 영역 선언용 구조 타입으로 바로 쓸 수 있고 테이블 버퍼링은 ABAP SQL만 지원해요. Native SQL을 써야 하면 AMDP나 ADBC를 써요. ABAP SQL이나 CDS로 만들 수 있는 것을 DB 프로시저로 옮겨도 성능 이득이 없어요. 플랫폼 독립 서비스라면 지원하는 모든 DB용 구현을 제공해야 해요."],
   ["다른 클라이언트의 데이터에 접근하지 않아요", "업무 애플리케이션의 영속성 서비스에서는 현재 클라이언트의 데이터만 접근해요.", "클라이언트는 독립된 애플리케이션 데이터 영역이고 각 클라이언트는 자기 완결 단위로 봐요. 업무 애플리케이션의 ABAP SQL에서는 USING CLIENT와 CLIENT SPECIFIED를 쓰지 않고, Native SQL이나 AMDP에서도 현재 클라이언트만 선택해요. sy-mandt는 Native SQL·AMDP로 클라이언트 의존 테이블이나 뷰에 접근할 때만 필요해요. 클라이언트 독립 테이블은 보통 시스템 테이블이라 시스템 프로그램만 접근해요. CLIENT SPECIFIED는 쿼리에서 완전히 obsolete이고 쓰기 문장에서는 부분적으로 obsolete예요."],
   ["명시적 버퍼링은 Shared Objects로 해요", "프로그램 간 데이터 버퍼링에는 Shared Objects를 쓰고, 알맞은 시나리오는 공유 버퍼와 배타 버퍼예요. 접근은 로더 클래스와 브로커 클래스로 감싸요.", "Shared Objects(CREATE AREA HANDLE)는 교차 트랜잭션 애플리케이션 버퍼(SHARED MEMORY, SHARED BUFFER)에 비해 데이터 객체를 서로의 의존 관계까지 포함해 여럿 저장할 수 있고, 내부 세션의 객체처럼 쓸 수 있고(연결된 동안 내부 세션의 확장처럼), 여러 프로그램이 복사 없이 같은 영역에 동시에 접근해요. 공유 버퍼는 읽기가 많고 드물게(하루 한 번~시간당 한 번 이하) 보통 한 프로그램이 바꾸는 큰 데이터(예: 카탈로그)고, 배타 버퍼는 한 소비자만 읽고 쓰는 장기 데이터(예: 구매자가 채우고 판매원이 읽는 장바구니)예요. 현재 잠금 로직으로는 읽기·쓰기가 많거나 쓰기가 잦은 범용 공유 메모리 프로그래밍은 불가능해요."]
 ], ["규칙", "내용", "이유·예외"]]],
 n: ["공유 메모리는 AS 인스턴스의 모든 프로그램이 쓰고, 영속 저장소보다 훨씬 빨라요. 테이블 버퍼링은 ABAP Dictionary에서 테이블을 정의할 때 지정해 암묵적으로 써요."]
},
});
