// ===== 원본 전체 묶음 10-8b: 프로그래밍 가이드라인 (5) 견고한 ABAP — 데이터 타입과 데이터 객체 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["가이드라인: 데이터 타입·변수 선언 (Robust ABAP)", "abenrobust_abap_gdl.htm", "gdl", 0,
 "견고한 프로그램을 위한 데이터 타입·데이터 객체 규칙이에요. 독립 타입을 쓰고, 타입·상수는 가장 캡슐화되는 곳에 선언하고, 전역 변수를 만들지 않고, 인라인 선언은 지역으로만 쓰고(한 번만 쓰면 FINAL), 문자열은 string, 참/거짓은 abap_bool을 써요.",
 "TYPES ty_seats TYPE i.                     \" 의미 있는 독립 타입\nCONSTANTS gc_max_seats TYPE ty_seats VALUE 500.\n\nMETHOD book.\n  FINAL(lv_free) = is_flight-seatsmax - is_flight-seatsocc.   \" 한 번만 쓰는 값\n  DATA lv_ok TYPE abap_boolean VALUE abap_false.\n  IF lv_free > 0.\n    lv_ok = abap_true.\n  ENDIF.\nENDMETHOD.",
 "선언 문법은 [[가이드라인: 프로그램·프로시저 구조 (전역 선언, 지역 선언)]]도 함께 봐요."]
);
Object.assign(DETAIL, {
"가이드라인: 데이터 타입·변수 선언 (Robust ABAP)": {
  lvl: "기본", pre: ["가이드라인: 프로그램·프로시저 구조 (전역 선언, 지역 선언)", "가이드라인: 이름 짓기"],
  p: ["Robust ABAP 갈래는 개발자와 유지보수 담당자 모두에게 예상대로 동작하는 신뢰할 수 있는 프로그램을 만들기 위한 규칙이에요. 데이터 타입과 데이터 객체, 대입·계산, 시스템 필드, 인터널 테이블, 모듈화 단위, 동적 프로그래밍 기법, 국제화로 나뉘어요.", "데이터 타입은 데이터 객체를 설명해요(메서드가 없는 클래스와 비슷해요). 데이터 객체는 데이터 타입의 인스턴스고, 이름 있는 데이터 객체는 프로그램·프로시저를 로드할 때 암묵적으로, 이름 없는(anonymous) 것은 CREATE DATA로 만들어져요. 이름 있는 데이터 객체는 변수(DATA, CLASS-DATA 등)나 상수(CONSTANTS)예요. 런타임에는 기술 속성만 의미가 있고 의미 정보는 가독성에 중요해서, 이 규칙들 중 일부는 구조와 스타일에도 속해요."],
  g: [
    ["규칙", [
      ["독립 데이터 타입을 써요", "데이터 객체를 선언할 때 bound 타입을 만들지 말고 독립 데이터 타입을 써요.", "bound 타입은 DATA 문장에 기술 속성을 직접 적어 데이터 객체의 속성으로만 존재하는 타입이에요. 독립 타입은 여러 데이터 객체(파라미터, 필드 심볼 포함)가 재정의 없이 쓰고, 나중에 한곳에서 바꿀 수 있고, 뜻 있는 이름으로 의미를 줘요. 기술적으로 같아도 의미가 다르면 다른 타입을 선언해요."],
      ["타입과 상수는 알맞은 문맥에 선언해요", "가능한 모든 소비자가 볼 수 있되 그 밖에서는 안 보이는 문맥, 즉 가장 잘 캡슐화되는 곳에 선언해요.", "한 메서드에서만 쓰면 지역으로, 한 로컬 클래스에서만 쓰면 그 클래스의 가시성 영역(또는 인터페이스)에, 여러 로컬 클래스가 쓰면 타입만 담은 로컬 클래스·인터페이스에 둬요. 프로그램 간에 필요하면 ABAP Dictionary나 전역 클래스·인터페이스에 둬요. 인클루드 프로그램으로 여러 프로그램이 재사용하는 타입·데이터 객체 선언을 만드는 것은 허용되지 않아요."],
      ["전역 변수를 선언하지 않아요", "프로그램 전역 선언부에 변수를 선언하지 않아요. 변수는 클래스·인터페이스 속성이나 메서드 안의 지역 변수로만 선언해요(FIELD-SYMBOLS도 마찬가지).", "ABAP Objects 사용 규칙에서 나와요. 프로그램 변수는 애플리케이션 상태인데 객체지향에서는 상태가 클래스·객체에 있어요. 데이터는 클래스의 가시성 영역에서만 오용으로부터 충분히 보호돼요. 예외: 클래식 다이나프로·선택 화면과 통신하는 인터페이스로는 전역 변수가 필요해요. 이때만 DATA, TABLES, CONTROLS(일반 다이나프로), PARAMETERS, SELECT-OPTIONS(선택 화면)를 쓰고 최대한 캡슐화해요."],
      ["인라인 선언은 지역으로만 써요", "지역 데이터를 지원하는 처리 블록에서만 인라인 선언을 쓰고, 현재 블록의 지역 선언처럼 다뤄요. 현재 문맥에서 한 번만 쓰이는 변수는 DATA(var)보다 FINAL(var)을 우선해요.", "인라인 선언은 지역 선언은 프로시저 맨 앞이라는 규칙의 예외예요. 연산 문장 안에 쓰기 때문이에요. 처리 블록에 지역 데이터가 없으면(예: 이벤트 블록) 전역이 돼서 위 규칙에 걸려요."],
      ["불변 변수를 고려해요", "한 쓰기 위치에서만 채우고 나머지는 읽기만 하는 변수는 불변 변수(FINAL)로 선언해요.", "의도치 않은 값 변경을 막아요. 상수의 견고함과 어느 위치에서든 채울 수 있는 유연함을 합쳤고, 루프 안 불변 변수는 매 회차 값이 안정돼요."],
      ["구조체 성분을 INCLUDE로 끌어오지 않아요", "구조체를 선언할 때 INCLUDE로 다른 구조체의 성분을 합치지 않고, 필요하면 진짜 하위 구조체로 넣어요.", "이름 충돌, 포함된 구조체를 제한 없이 다루지 못함(타입 정보가 성분마다 저장됨), boxed 성분으로 선언 불가(초기값 공유가 안 돼 메모리가 늘어요), BEGIN OF ... END OF 체인을 끊는다는 이유예요. 진짜 하위 구조체가 불가능하면 접미사로 충돌을 피해요."]
    ], ["규칙", "내용", "이유·예외"]]
  ],
  n: [
    "이 가이드라인에서 변수 이름 접두사는 [[가이드라인: 이름 짓기]]를 봐요.",
    "나머지 옵션과 주의는 [[가이드라인: 데이터 타입·변수 선언 (Robust ABAP), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenrobust_abap_gdl.htm",
    "abendata_type_obj_gdl.htm",
    "abenbound_independent_dtype_guidl.htm",
    "abendeclaration_dtypes_const_guidl.htm",
    "abendeclaration_variables_guidl.htm",
    "abendeclaration_inline_guidl.htm",
    "abenimmutable_variables_guidl.htm",
    "abenincluding_structures_guidl.htm",
    "abenusing_types_guidl.htm",
    "abenref_types_objects_guidl.htm",
    "abentable_work_area_guidl.htm",
    "abenliterals_guidl.htm",
    "abenstrings_guidl.htm",
    "abenstart_values_guidl.htm",
    "abendataobjects_true_value_guidl.htm"
  ]
},
});
