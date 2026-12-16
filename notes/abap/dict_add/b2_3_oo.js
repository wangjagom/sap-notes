// ===== 원본 전체 묶음 2: 흐름·선언·호출 (3) 클래스·인터페이스 선언 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["CLASS DEFINITION 옵션 (PUBLIC, INHERITING FROM, CREATE ...)","abapclass_options.htm","oo",0,"CLASS ... DEFINITION 뒤에 붙여 클래스의 성질을 정하는 추가 문법이에요. 전역 클래스(PUBLIC), 상속(INHERITING FROM), 추상·최종(ABSTRACT, FINAL), 누가 인스턴스를 만들 수 있는지(CREATE), 공유 메모리 사용 여부, 친구 클래스(FRIENDS)를 정해요.","CLASS lcl_vehicle DEFINITION ABSTRACT CREATE PROTECTED.\n  PUBLIC SECTION.\n    METHODS drive ABSTRACT.\nENDCLASS.\n\nCLASS lcl_car DEFINITION\n  INHERITING FROM lcl_vehicle\n  FINAL\n  CREATE PUBLIC\n  FRIENDS lcl_garage.\n  PUBLIC SECTION.\n    METHODS drive REDEFINITION.\nENDCLASS.",""],
["PUBLIC·PROTECTED·PRIVATE SECTION","abappublic.htm","oo",0,"클래스 선언부를 세 공개 영역으로 나눠요. PUBLIC은 어디서나, PROTECTED는 자기 클래스·하위 클래스·친구에서, PRIVATE는 자기 클래스와 친구에서만 접근할 수 있어요. 순서는 PUBLIC → PROTECTED → PRIVATE로 써요.","CLASS lcl_account DEFINITION.\n  PUBLIC SECTION.\n    METHODS deposit IMPORTING iv_amt TYPE p.\n    DATA mv_owner TYPE string READ-ONLY.\n  PROTECTED SECTION.\n    METHODS log.\n  PRIVATE SECTION.\n    DATA mv_balance TYPE p LENGTH 15 DECIMALS 2.\nENDCLASS.",""],
["CLASS, LOCAL FRIENDS","abapclass_local_friends.htm","oo",0,"클래스 풀 안의 지역 클래스·인터페이스를 그 전역 클래스의 친구로 만들어요. 주로 지역 테스트 클래스가 전역 클래스의 private 성분을 테스트할 때 써요. 선언부를 열지 않으므로 ENDCLASS를 쓰지 않아요.","\" 전역 클래스 ZCL_FLIGHT의 테스트 include\nCLASS ltc_flight DEFINITION DEFERRED.\nCLASS zcl_flight DEFINITION LOCAL FRIENDS ltc_flight.\n\nCLASS ltc_flight DEFINITION FOR TESTING\n  DURATION SHORT RISK LEVEL HARMLESS.\n  PRIVATE SECTION.\n    METHODS check_private FOR TESTING.\nENDCLASS.",""],
["INTERFACE intf (정의부)","abapinterface_definition.htm","oo",0,"INTERFACE intf. ... ENDINTERFACE. 로 인터페이스의 선언부를 정의해요. 인터페이스에는 공개 영역 구분이 없고 모든 성분이 공개예요. 구현부는 없고, 클래스가 INTERFACES로 구현해요.","INTERFACE lif_printable.\n  TYPES ty_text TYPE string.\n  CONSTANTS c_width TYPE i VALUE 80.\n  DATA mv_title TYPE ty_text.\n  METHODS print RETURNING VALUE(rv_text) TYPE ty_text.\n  EVENTS printed.\nENDINTERFACE.",""],
["메서드 파라미터 정의 (IMPORTING·EXPORTING·CHANGING·RETURNING·RAISING)","abapmethods_general.htm","oo",0,"METHODS, CLASS-METHODS로 메서드의 파라미터 인터페이스를 정의하는 규칙이에요. 입력(IMPORTING), 출력(EXPORTING), 입출력(CHANGING), 반환값(RETURNING)과 예외(RAISING 또는 옛 EXCEPTIONS)를 정한 순서대로 적어요.","METHODS get_flight\n  IMPORTING iv_carrid       TYPE s_carr_id\n            iv_connid       TYPE s_conn_id OPTIONAL\n            VALUE(iv_date)  TYPE s_date DEFAULT sy-datum\n  RETURNING VALUE(rs_flight) TYPE sflight\n  RAISING   cx_sy_itab_line_not_found.\n\nMETHODS adjust\n  EXPORTING ev_count TYPE i\n  CHANGING  ct_list  TYPE ty_flights.",""],
["METHODS, ABSTRACT·FINAL","abapmethods_abstract_final.htm","oo",0,"인스턴스 메서드를 추상(ABSTRACT) 또는 최종(FINAL)으로 만들어요. 추상 메서드는 구현 없이 하위 클래스가 REDEFINITION으로 구현해야 하고, 최종 메서드는 하위 클래스에서 다시 정의할 수 없어요. 클래스에서만 쓰고 인터페이스에서는 못 써요.","CLASS lcl_shape DEFINITION ABSTRACT.\n  PUBLIC SECTION.\n    METHODS area ABSTRACT RETURNING VALUE(rv) TYPE f.\n    METHODS name FINAL RETURNING VALUE(rv) TYPE string.\nENDCLASS.",""],
["METHODS, DEFAULT IGNORE·FAIL","abapmethods_default.htm","oo",0,"인터페이스 메서드를 '구현하지 않아도 되는' 선택 메서드로 만들어요. 구현하지 않은 메서드를 부르면 IGNORE는 빈 메서드처럼 아무것도 하지 않고, FAIL은 CX_SY_DYN_CALL_ILLEGAL_METHOD 예외를 일으켜요. 인터페이스에서만 써요.","INTERFACE lif_hook.\n  METHODS before_save DEFAULT IGNORE.\n  METHODS must_check  DEFAULT FAIL.\nENDINTERFACE.\n\nCLASS lcl_impl DEFINITION.\n  PUBLIC SECTION.\n    INTERFACES lif_hook.   \" 두 메서드 모두 구현하지 않아도 돼요\nENDCLASS.",""],
["METHODS, constructor (인스턴스 생성자)","abapmethods_constructor.htm","oo",0,"객체를 만들 때(NEW, CREATE OBJECT) 자동으로 한 번 실행되는 메서드예요. 이름은 constructor로 정해져 있고, IMPORTING 파라미터와 예외만 가질 수 있어요. 하위 클래스에서 구현하면 super->constructor를 꼭 불러야 해요.","CLASS lcl_car DEFINITION INHERITING FROM lcl_vehicle.\n  PUBLIC SECTION.\n    METHODS constructor IMPORTING iv_plate TYPE string.\n  PRIVATE SECTION.\n    DATA mv_plate TYPE string.\nENDCLASS.\nCLASS lcl_car IMPLEMENTATION.\n  METHOD constructor.\n    super->constructor( ).\n    mv_plate = iv_plate.\n  ENDMETHOD.\nENDCLASS.",""],
["CLASS-METHODS, class_constructor (정적 생성자)","abapclass-methods_constructor.htm","oo",0,"클래스를 처음 쓰기 직전에 내부 세션마다 딱 한 번 자동으로 실행되는 메서드예요. 파라미터가 없고 PUBLIC SECTION에만 선언할 수 있어요. 정적 속성 초기화에 써요.","CLASS lcl_config DEFINITION.\n  PUBLIC SECTION.\n    CLASS-DATA gt_carr TYPE STANDARD TABLE OF scarr WITH EMPTY KEY.\n    CLASS-METHODS class_constructor.\nENDCLASS.\nCLASS lcl_config IMPLEMENTATION.\n  METHOD class_constructor.\n    SELECT * FROM scarr INTO TABLE @gt_carr.\n  ENDMETHOD.\nENDCLASS.",""],
["METHODS, FOR EVENT (이벤트 핸들러)","abapmethods_event_handler.htm","oo",0,"메서드를 어떤 클래스·인터페이스 이벤트의 처리기(핸들러)로 선언해요. IMPORTING에는 이벤트의 파라미터 이름과 보낸 객체 sender만 적을 수 있어요. 실제로 반응하려면 SET HANDLER로 등록해야 해요.","CLASS lcl_listener DEFINITION.\n  PUBLIC SECTION.\n    METHODS on_booked FOR EVENT booked OF lcl_flight\n      IMPORTING ev_seats sender.\n    CLASS-METHODS on_reset FOR EVENT reset OF lcl_flight.\nENDCLASS.\n\nSET HANDLER lo_listener->on_booked FOR lo_flight.",""],
["INTERFACES, 구현 옵션 (ABSTRACT METHODS, DATA VALUES ...)","abapinterfaces_class.htm","oo",0,"클래스의 PUBLIC SECTION에서 INTERFACES로 인터페이스를 구현할 때 붙이는 추가 문법이에요. 인터페이스 메서드를 추상·최종으로 만들거나, 인터페이스 속성의 처음 값을 정하거나, 테스트 클래스에서 일부만 구현할 수 있어요.","CLASS lcl_report DEFINITION ABSTRACT.\n  PUBLIC SECTION.\n    INTERFACES lif_printable\n      ABSTRACT METHODS print\n      DATA VALUES mv_title = `Flights`.\nENDCLASS.\n\nCLASS ltd_double DEFINITION FOR TESTING.\n  PUBLIC SECTION.\n    INTERFACES lif_db PARTIALLY IMPLEMENTED.\nENDCLASS.",""]
);

Object.assign(DETAIL, {
"CLASS DEFINITION 옵션 (PUBLIC, INHERITING FROM, CREATE ...)": {
  lvl: "기본", pre: ["METHODS, REDEFINITION"],
  g: [
    ["옵션", [
      ["PUBLIC", "클래스 라이브러리의 전역 클래스로 만들어요. 클래스 풀에서 한 클래스에만 붙고, Class Builder가 자동으로 넣어요. 없으면 그 프로그램의 지역 클래스예요.", "CLASS zcl_a DEFINITION PUBLIC."],
      ["INHERITING FROM super", "super의 직접 하위 클래스가 돼요. 상위 클래스는 하나뿐이에요(단일 상속). 안 적으면 빈 추상 클래스 object를 상속해요.", ""],
      ["ABSTRACT", "추상 클래스예요. 인스턴스를 만들 수 없고, 추상 메서드를 가질 수 있어요.", ""],
      ["FINAL", "최종 클래스예요. 하위 클래스를 만들 수 없고, 모든 메서드가 자동으로 최종이에요.", ""],
      ["CREATE PUBLIC", "어디서나 인스턴스를 만들 수 있어요(기본값).", ""],
      ["CREATE PROTECTED", "자기 클래스, 하위 클래스, 친구만 만들 수 있어요.", ""]
    ]]
  ],
  n: [
    "하위 클래스는 상위 클래스의 모든 성분을 공개 영역 그대로 물려받지만, public·protected 성분만 볼 수 있어요. 물려받은 메서드는 [[METHODS, REDEFINITION]]으로 다시 구현할 수 있어요.",
    "상속 경로에 있는 모든 클래스의 public·protected 성분은 한 이름 공간이에요. 하위 클래스에서 같은 이름의 새 성분을 만들 수 없어요(생성자는 예외).",
    "CREATE PROTECTED·PRIVATE 클래스를 상속하면, 하위 클래스도 그 이상으로 넓힐 수 없어요(상위 클래스가 친구로 지정한 경우는 예외).",
    "나머지 옵션과 주의는 [[CLASS DEFINITION 옵션 (PUBLIC, INHERITING FROM, CREATE ...), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abapclass_definition.htm"
  ]
},
"PUBLIC·PROTECTED·PRIVATE SECTION": {
  lvl: "기본", pre: [],
  p: ["공개 영역은 클래스 선언부(CLASS ... DEFINITION과 ENDCLASS 사이)에서만 써요. 각 영역에는 TYPES, DATA, CLASS-DATA, CONSTANTS, METHODS, CLASS-METHODS, EVENTS, CLASS-EVENTS, INTERFACES, ALIASES를 둘 수 있어요.", "클래스가 ABAP Objects에서 가장 작은 캡슐화 단위예요. 그래서 메서드는 자기 객체뿐 아니라 같은 클래스의 다른 인스턴스의 private 성분도 쓸 수 있어요."],
  g: [
    ["접근 범위", [
      ["PUBLIC SECTION", "모든 곳 (클래스의 바깥 인터페이스)", "공개 메서드, READ-ONLY 속성"],
      ["PROTECTED SECTION", "자기 클래스, 하위 클래스, 친구", "하위 클래스가 다시 정의할 메서드"],
      ["PRIVATE SECTION", "자기 클래스, 친구", "내부 상태"]
    ], ["영역", "접근할 수 있는 곳", "쓰임"]]
  ],
  n: [
    "하위 클래스 안에서도 상위 클래스 타입의 참조 변수로는 protected 성분에 접근할 수 없어요(다른 갈래의 객체를 바꿀 수 있기 때문이에요).",
    "private 메서드는 다시 정의할 수 없어요. 그래서 ABSTRACT로 만들 수도 없어요.",
    "protected·private 속성이라도 참조나 필드 심볼로 밖에 넘기면 바깥에서 바뀔 수 있어요.",
    "패키지 개념(package check)이 켜져 있으면 공개 영역이어도 다른 패키지에서 쓰지 못할 수 있어요."
  ],
  src: [
    "abapprotected.htm",
    "abapprivate.htm",
    "abenclass_component.htm"
  ]
},
"CLASS, LOCAL FRIENDS": {
  lvl: "심화", pre: [],
  g: [
    ["모양", [
      ["CLASS gcl DEFINITION LOCAL FRIENDS c1 i1 ...", "지역 클래스·인터페이스를 전역 클래스 gcl의 친구로 지정해요. 적어도 하나는 적어야 해요.", ""],
      ["CLASS c1 DEFINITION DEFERRED.", "친구로 지정할 지역 클래스를 먼저 알려 둬요.", ""]
    ]]
  ],
  n: [
    "이 문장은 클래스 풀(전역 클래스)의 지역 include(테스트 include, 지역 타입 include)에서만 써요.",
    "지역 클래스가 자기 선언부에서부터 전역 클래스의 모든 성분을 써야 하면, CLASS ... DEFERRED로 먼저 등록하고 이 문장을 앞쪽에 둬요."
  ]
},
"INTERFACE intf (정의부)": {
  lvl: "기본", pre: [],
  g: [
    ["옵션과 성분", [
      ["INTERFACE intf PUBLIC.", "전역 인터페이스예요. 인터페이스 풀에서 Class Builder가 만들어요.", ""],
      ["TYPES, CONSTANTS", "타입·상수. intf=>c_x 처럼 바로 쓸 수 있어요.", "lif_a=>c_width"],
      ["DATA, CLASS-DATA", "인스턴스·정적 속성. 구현 클래스에서 intf~attr이 돼요.", ""],
      ["METHODS, CLASS-METHODS", "메서드 선언만 있어요. 항상 암시적으로 추상이에요.", ""],
      ["EVENTS, CLASS-EVENTS", "이벤트", ""],
      ["INTERFACES intf2", "다른 인터페이스를 포함해 합성 인터페이스를 만들어요.", ""]
    ]]
  ],
  n: [
    "인터페이스에서는 ABSTRACT, FINAL, REDEFINITION을 쓸 수 없어요. 선택 메서드는 [[METHODS, DEFAULT IGNORE·FAIL]]로 만들어요.",
    "인터페이스 상수·타입을 쓰려고 인터페이스를 구현할 필요는 없어요.",
    "나머지 옵션과 주의는 [[INTERFACE intf (정의부), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abeninterface_component.htm",
    "abapendinterface.htm"
  ]
},
"메서드 파라미터 정의 (IMPORTING·EXPORTING·CHANGING·RETURNING·RAISING)": {
  lvl: "기본", pre: [],
  order: "IMPORTING → EXPORTING → CHANGING → RETURNING → RAISING|EXCEPTIONS",
  p: ["함수형 메서드는 RETURNING VALUE(r)로 반환값을 하나 가진 메서드예요. IMPORTING, EXPORTING, CHANGING, RAISING과 함께 쓸 수 있고, 반환값은 정확히 하나예요. 반환값은 항상 값 전달이고 완전한 타입이어야 해요.", "파라미터 이름만 적으면 참조 전달, VALUE(p)는 값 전달, REFERENCE(p)는 참조 전달을 명시해요. 참조로 받은 IMPORTING 파라미터는 메서드 안에서 바꿀 수 없어요.", "모든 형식 파라미터에는 타입 지정(TYPE, LIKE, TYPE REF TO ...)이 꼭 있어야 해요. 실제 파라미터를 넘길 때 이 타입으로 검사해요. 자세한 규칙은 [[타이핑 (TYPE any, TYPE data ...)]]에 있어요.", "선택 파라미터를 받았는지는 메서드 안에서 [[IS SUPPLIED]]로 확인해요."],
  g: [
    ["추가 문법", [
      ["IMPORTING p TYPE t", "입력 파라미터. 선택이 아니면 호출할 때 꼭 넘겨야 해요.", ""],
      ["... PREFERRED PARAMETER p", "모든 입력·입출력 파라미터가 선택일 때, meth( a ) 모양으로 부르면 a를 p에 넣어요.", ""],
      ["EXPORTING p TYPE t", "출력 파라미터. 값 전달이면 메서드가 정상 종료할 때만 실제 파라미터로 복사돼요.", ""],
      ["CHANGING p TYPE t", "입출력 파라미터", ""],
      ["RETURNING VALUE(r) TYPE t", "반환값 하나. 함수형 호출 meth( )에 써요.", ""],
      ["RAISING cx1 RESUMABLE(cx2)", "전파하는 클래스 기반 예외. RESUMABLE은 재개 가능하게 전파해요.", ""]
    ]]
  ],
  n: [
    "EXPORTING 파라미터를 참조 전달로 받으면 메서드 시작 시점에 실제 파라미터의 원래 값이 그대로 보이고, 예외로 끝나도 바뀐 값이 남아요. 값 전달이면 시작할 때 초기화되고 정상 종료 때만 복사돼요.",
    "RETURNING 파라미터는 메서드 시작할 때 초기화돼요. 그래서 반환값을 받는 변수를 메서드 안에서 다시 읽으면 안 돼요.",
    "참조 변수 타입 파라미터는 메서드가 바꿀 수 없으면 업캐스트처럼 검사하고, 바꿀 수 있으면 실제 파라미터와 호환돼야 해요.",
    "나머지 옵션과 주의는 [[메서드 파라미터 정의 (IMPORTING·EXPORTING·CHANGING·RETURNING·RAISING), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abapmethods_functional.htm",
    "abapmethods_parameters.htm",
    "abapclass-methods_general.htm",
    "abapclass-methods_functional.htm"
  ]
},
"METHODS, ABSTRACT·FINAL": {
  lvl: "기본", pre: [],
  g: [
    ["규칙", [
      ["ABSTRACT", "추상 클래스에서만 써요. 구현부에 METHOD를 쓰지 않고, 하위 클래스가 REDEFINITION으로 구현해요.", ""],
      ["FINAL", "하위 클래스에서 다시 정의할 수 없어요. FINAL 클래스에서는 이미 모든 메서드가 최종이라 붙일 수 없어요.", ""],
      ["인스턴스 생성자", "ABSTRACT 불가. 항상 최종이라 FINAL은 적어도 되고 안 적어도 돼요.", ""],
      ["정적 메서드", "다시 정의할 수 없으므로 ABSTRACT, FINAL 둘 다 못 써요.", ""],
      ["private 메서드", "다시 정의할 수 없으므로 ABSTRACT를 못 써요.", ""]
    ]]
  ],
  n: [
    "인터페이스 메서드는 항상 암시적으로 추상이에요. 구현 클래스에서 추상이나 최종으로 만들려면 [[INTERFACES, 구현 옵션 (ABSTRACT METHODS, DATA VALUES ...)]]을 써요."
  ]
},
"METHODS, DEFAULT IGNORE·FAIL": {
  lvl: "심화", pre: [],
  g: [
    ["동작", [
      ["DEFAULT IGNORE", "구현이 없으면 빈 메서드처럼 동작해요. 값 전달 출력 파라미터는 초기화돼서 돌아가요.", ""],
      ["DEFAULT FAIL", "구현이 없으면 CX_SY_DYN_CALL_ILLEGAL_METHOD 예외가 나고, 처리하지 않으면 실행 오류 CALL_METHOD_NOT_IMPLEMENTED예요.", ""],
      ["쓸 수 있는 메서드", "인터페이스의 인스턴스·정적 메서드와 이벤트 핸들러. 생성자와 테스트 메서드는 안 돼요.", ""]
    ]]
  ],
  n: [
    "BAdI 인터페이스 메서드에도 써요. DEFAULT IGNORE는 CALL BADI의 기본 동작과 같아요.",
    "상속 경로에서 구현이 없으면 기본 동작이 적용돼요. 하위 클래스에서 선택 메서드를 REDEFINITION했다면 직접 구현도 하는 게 좋아요."
  ]
},
"METHODS, constructor (인스턴스 생성자)": {
  lvl: "기본", pre: [],
  p: ["모든 클래스에는 constructor라는 메서드가 미리 있어요. 직접 선언하지 않으면 바로 위 상위 클래스의 파라미터 인터페이스를 그대로 쓰고 그 생성자를 자동으로 불러요.", "하위 클래스에서 생성자를 구현하면 super->constructor( )를 반드시 직접 불러야 해요(상위가 object뿐인 클래스는 예외). 상위 생성자를 부르기 전에는 me->와 인스턴스 성분을 쓸 수 없고, RETURN이나 CHECK로 빠져나갈 수도 없어요.", "생성자가 예외로 끝나면 객체는 만들어지지 않고 참조 변수는 원래 값을 유지해요."],
  g: [
    ["선언 모양", [
      ["METHODS constructor [FINAL]", "인스턴스 생성자", ""],
      ["IMPORTING params [PREFERRED PARAMETER p]", "입력 파라미터만 가질 수 있어요. EXPORTING, CHANGING, RETURNING은 없어요.", ""],
      ["RAISING cx ... / EXCEPTIONS e ...", "예외 선언", ""]
    ]],
    ["지역 클래스에서 선언할 수 있는 영역", [
      ["CREATE PUBLIC", "PUBLIC SECTION", ""],
      ["CREATE PROTECTED", "PUBLIC 또는 PROTECTED SECTION", ""],
      ["CREATE PRIVATE", "PUBLIC, PROTECTED, PRIVATE SECTION 어디든", ""]
    ], ["CREATE 옵션", "생성자 위치", "비고"]]
  ],
  n: [
    "전역 클래스에서는 기술적 이유로 항상 PUBLIC SECTION에 선언해요.",
    "상위 클래스 생성자 안에서 다시 정의된 메서드를 부르면 하위 클래스 구현이 아니라 상위 클래스 구현이 실행돼요."
  ]
},
"CLASS-METHODS, class_constructor (정적 생성자)": {
  lvl: "기본", pre: [],
  p: ["'클래스에 접근'은 인스턴스를 만들거나 =>로 정적 성분을 쓰는 것이에요. 클래스의 타입이나 상수만 쓰는 것은 접근으로 치지 않아서 정적 생성자를 부르지 않아요.", "하위 클래스에 처음 접근하면, 상속 트리에서 아직 정적 생성자가 실행되지 않은 가장 위 상위 클래스부터 차례로 내려오며 실행해요."],
  g: [
    ["규칙", [
      ["선언 위치", "PUBLIC SECTION에만", ""],
      ["파라미터", "없어요. 클래스 기반 예외도 RAISING으로 선언할 수 없어요.", ""],
      ["접근", "자기 클래스의 정적 성분만. 자기 클래스 이름을 명시해 부를 수 없어요.", ""],
      ["실행 시점", "정해지지 않았지만 첫 접근 전에는 반드시 실행돼요.", ""],
      ["끝까지 실행", "중간에 실패하면 실행 오류가 나요.", ""]
    ]]
  ],
  n: [
    "정적 생성자끼리 실행 순서는 프로그램 흐름에 따라 달라지니 순서에 기대지 않게 만들어요."
  ]
},
"METHODS, FOR EVENT (이벤트 핸들러)": {
  lvl: "기본", pre: [],
  g: [
    ["규칙", [
      ["FOR EVENT evt OF class|intf", "그 클래스(와 하위 클래스) 또는 인터페이스를 구현한 클래스의 이벤트를 처리해요.", ""],
      ["IMPORTING p1 p2 ...", "이벤트에 정의된 출력 파라미터 이름만 적을 수 있어요. 모두 선택 파라미터예요.", ""],
      ["IMPORTING ... sender", "인스턴스 이벤트일 때 이벤트를 일으킨 객체 참조를 받아요.", ""],
      ["CLASS-METHODS ... FOR EVENT", "정적 메서드 핸들러", ""],
      ["ABSTRACT, FINAL, DEFAULT", "일반 메서드처럼 붙일 수 있어요.", ""]
    ]]
  ],
  n: [
    "핸들러의 공개 영역은 이벤트의 공개 영역보다 넓을 수 없어요.",
    "이벤트 핸들러에는 RAISING으로 클래스 기반 예외를 선언할 수 없어요.",
    "RAP 비즈니스 이벤트용 METHODS ... FOR ENTITY EVENT와는 다른 문법이에요."
  ],
  src: [
    "abapclass-methods_event_handler.htm"
  ]
},
"INTERFACES, 구현 옵션 (ABSTRACT METHODS, DATA VALUES ...)": {
  lvl: "심화", pre: [],
  p: ["구현하면 인터페이스 성분이 클래스의 공개 성분이 되고 intf~comp라는 이름을 가져요. 클래스는 인터페이스 메서드를 모두 구현해야 해요. 다만 DEFAULT 선택 메서드, ABSTRACT METHODS로 지정한 메서드, 테스트 클래스의 PARTIALLY IMPLEMENTED는 예외예요.", "합성 인터페이스(다른 인터페이스를 INTERFACES로 포함한 인터페이스)를 구현하면, 포함된 인터페이스도 모두 같은 높이에서 구현돼요. 성분은 자기를 선언한 인터페이스 이름으로 불러요(intf1~intf2~comp처럼 겹쳐 쓰지 않아요).", "인터페이스 안에서 INTERFACES를 쓰면 합성 인터페이스가 돼요. 이때는 추가 옵션을 쓸 수 없어요."],
  g: [
    ["추가 문법", [
      ["ABSTRACT METHODS m1 m2", "지정한 인터페이스 메서드를 추상으로 만들어요. 클래스가 ABSTRACT여야 해요.", ""],
      ["FINAL METHODS m1 m2", "지정한 메서드를 최종으로 만들어요.", ""],
      ["ALL METHODS ABSTRACT|FINAL", "모든 인터페이스 메서드를 추상 또는 최종으로 만들어요.", ""],
      ["DATA VALUES a1 = v1", "인터페이스 속성의 처음 값을 정해요. 상수는 안 돼요.", ""],
      ["PARTIALLY IMPLEMENTED", "테스트 클래스(FOR TESTING)에서만. 구현하지 않은 메서드를 부르면 예외가 나요.", "테스트 더블"]
    ]]
  ],
  n: [
    "상위 클래스가 이미 구현한 인터페이스는 다시 구현할 수 없어요."
  ],
  src: [
    "abapinterfaces_ifac.htm"
  ]
}
});
