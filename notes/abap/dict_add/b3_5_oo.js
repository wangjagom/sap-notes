// ===== 원본 전체 묶음 3: 클래스·DDIC (5) ABAP Objects 개념 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["ABAP Objects 개요","abenabap_objects.htm","oo",0,"ABAP의 객체 지향 부분이에요. 데이터(속성)와 기능(메서드)을 객체 하나로 묶고, 클래스·인터페이스·상속·이벤트로 프로그램을 만들어요. 클래스는 전역(Class Builder SE24, ADT)이나 지역(프로그램 안)으로 정의해요.","CLASS lcl_flight DEFINITION.\n  PUBLIC SECTION.\n    METHODS constructor IMPORTING iv_carrid TYPE s_carr_id.\n    METHODS get_name RETURNING VALUE(rv_name) TYPE s_carrname.\n  PRIVATE SECTION.\n    DATA mv_carrid TYPE s_carr_id.\nENDCLASS.\n\nCLASS lcl_flight IMPLEMENTATION.\n  METHOD constructor.\n    mv_carrid = iv_carrid.\n  ENDMETHOD.\n  METHOD get_name.\n    SELECT SINGLE carrname FROM scarr\n      WHERE carrid = @mv_carrid\n      INTO @rv_name.\n  ENDMETHOD.\nENDCLASS.\n\nSTART-OF-SELECTION.\n  DATA(lo_flight) = NEW lcl_flight( 'LH' ).\n  cl_demo_output=>display( lo_flight->get_name( ) ).",""],
["ABAP Objects: 클래스 구성 요소 (속성·타입·상수)","abenclass_components.htm","oo",0,"클래스는 속성(DATA, CLASS-DATA), 메서드(METHODS, CLASS-METHODS), 이벤트(EVENTS, CLASS-EVENTS), 타입·상수(TYPES, CONSTANTS)로 이뤄져요. 객체마다 따로 있는 인스턴스 구성 요소와 클래스에 하나만 있는 정적(static) 구성 요소로 나뉘어요.","CLASS lcl_counter DEFINITION.\n  PUBLIC SECTION.\n    TYPES ty_count TYPE i.\n    CONSTANTS c_max TYPE ty_count VALUE 100.\n    CLASS-DATA gv_total TYPE ty_count READ-ONLY.   \" 클래스에 하나\n    DATA mv_count TYPE ty_count READ-ONLY.         \" 객체마다 하나\n    METHODS add.\nENDCLASS.\n\nCLASS lcl_counter IMPLEMENTATION.\n  METHOD add.\n    mv_count += 1.\n    gv_total += 1.\n  ENDMETHOD.\nENDCLASS.",""],
["ABAP Objects: 가시성 (PUBLIC·PROTECTED·PRIVATE)","abenclass_visibility.htm","oo",0,"클래스 구성 요소를 어디서 볼 수 있는지 정하는 구역이에요. PUBLIC은 누구나, PROTECTED는 자기 클래스와 하위 클래스, PRIVATE는 자기 클래스만 봐요. 모든 구성 요소는 반드시 한 구역에 속해요. 캡슐화의 바탕이에요.","CLASS lcl_account DEFINITION.\n  PUBLIC SECTION.                 \" 누구나\n    METHODS deposit IMPORTING iv_amt TYPE p.\n  PROTECTED SECTION.              \" 자기 + 하위 클래스\n    DATA mv_owner TYPE string.\n  PRIVATE SECTION.                \" 자기 클래스만\n    DATA mv_balance TYPE p LENGTH 15 DECIMALS 2.\nENDCLASS.",""],
["ABAP Objects: 메서드 종류","abenclass_methods.htm","oo",0,"메서드는 클래스 안의 프로시저예요. 인스턴스 메서드(METHODS), 정적 메서드(CLASS-METHODS), 생성자, RETURNING 하나를 가진 함수형 메서드, 인터페이스의 선택(optional) 메서드, AMDP 메서드, 커널 메서드가 있어요. 파라미터는 기본으로 참조 전달이에요.","CLASS lcl_calc DEFINITION.\n  PUBLIC SECTION.\n    CLASS-METHODS add                       \" 정적 + 함수형\n      IMPORTING iv_a TYPE i\n                iv_b TYPE i DEFAULT 1\n      RETURNING VALUE(rv_sum) TYPE i.\nENDCLASS.\n\nCLASS lcl_calc IMPLEMENTATION.\n  METHOD add.\n    rv_sum = iv_a + iv_b.\n  ENDMETHOD.\nENDCLASS.\n\nSTART-OF-SELECTION.\n  DATA(lv_x) = lcl_calc=>add( iv_a = 2 ) * 10.   \" 식 안에서 호출",""],
["ABAP Objects: 생성자","abenconstructor.htm","oo",0,"객체나 클래스의 처음 상태를 정하는 특별한 메서드예요. 인스턴스 생성자 constructor는 NEW·CREATE OBJECT 직후 객체마다 한 번, 정적 생성자 class_constructor는 클래스를 처음 쓰기 전에 내부 세션마다 한 번 자동으로 불려요. 직접 부를 수 없어요.","CLASS lcl_conn DEFINITION.\n  PUBLIC SECTION.\n    CLASS-METHODS class_constructor.\n    METHODS constructor\n      IMPORTING iv_carrid TYPE s_carr_id\n      RAISING   cx_sy_itab_line_not_found.\n  PRIVATE SECTION.\n    CLASS-DATA gt_carr TYPE STANDARD TABLE OF scarr WITH EMPTY KEY.\n    DATA ms_carr TYPE scarr.\nENDCLASS.\n\nCLASS lcl_conn IMPLEMENTATION.\n  METHOD class_constructor.        \" 처음 한 번\n    SELECT * FROM scarr INTO TABLE @gt_carr.\n  ENDMETHOD.\n  METHOD constructor.              \" 객체마다\n    ms_carr = gt_carr[ carrid = iv_carrid ].\n  ENDMETHOD.\nENDCLASS.",""],
["ABAP Objects: 상속","abeninheritance.htm","oo",0,"INHERITING FROM으로 기존 클래스(상위 클래스)의 구성 요소를 모두 물려받은 새 클래스(하위 클래스)를 만들어요. 상위 클래스는 하나만 가질 수 있어요(단일 상속). 모든 클래스의 뿌리는 빈 클래스 object예요. 하위 클래스는 구성 요소를 더하거나 메서드를 재정의해요.","CLASS lcl_vehicle DEFINITION.\n  PUBLIC SECTION.\n    METHODS describe RETURNING VALUE(rv) TYPE string.\n  PROTECTED SECTION.\n    DATA mv_wheels TYPE i VALUE 4.\nENDCLASS.\n\nCLASS lcl_truck DEFINITION INHERITING FROM lcl_vehicle.\n  PUBLIC SECTION.\n    METHODS load IMPORTING iv_kg TYPE i.   \" 더한 구성 요소\nENDCLASS.",""],
["ABAP Objects: 재정의 (Redefinition)","abeninheritance_redefinition.htm","oo",0,"하위 클래스에서 상위 클래스의 PUBLIC·PROTECTED 인스턴스 메서드를 METHODS ... REDEFINITION으로 다시 구현하는 것이에요. 파라미터 모양은 바꿀 수 없어요. 재정의한 메서드 안에서 super->메서드( )로 원래 구현을 부를 수 있어요.","CLASS lcl_truck DEFINITION INHERITING FROM lcl_vehicle.\n  PUBLIC SECTION.\n    METHODS describe REDEFINITION.\nENDCLASS.\n\nCLASS lcl_truck IMPLEMENTATION.\n  METHOD describe.\n    rv = super->describe( ) && ` (truck)`.\n  ENDMETHOD.\nENDCLASS.",""],
["ABAP Objects: ABSTRACT와 FINAL","abeninheritance_abstract_final.htm","oo",0,"ABSTRACT 클래스는 객체를 만들 수 없고, ABSTRACT 메서드는 구현 없이 선언만 해서 하위 클래스가 구현해요. FINAL 클래스는 하위 클래스를 가질 수 없고, FINAL 메서드는 더 이상 재정의할 수 없어요.","CLASS lcl_shape DEFINITION ABSTRACT.\n  PUBLIC SECTION.\n    METHODS area ABSTRACT RETURNING VALUE(rv) TYPE f.\nENDCLASS.\n\nCLASS lcl_square DEFINITION INHERITING FROM lcl_shape FINAL.\n  PUBLIC SECTION.\n    METHODS area REDEFINITION.\n    DATA mv_side TYPE f VALUE 2.\nENDCLASS.\n\nCLASS lcl_square IMPLEMENTATION.\n  METHOD area.\n    rv = mv_side ** 2.\n  ENDMETHOD.\nENDCLASS.",""],
["ABAP Objects: 다형성","abeninheritance_references.htm","oo",0,"상위 클래스나 인터페이스 타입의 참조 변수 하나로 여러 하위 클래스 객체를 가리키고, 같은 메서드를 불러도 실제 객체의 클래스에 따라 다른 구현이 실행되는 성질이에요. 상속(재정의)과 인터페이스로 만들어요.","DATA gt_shapes TYPE STANDARD TABLE OF REF TO lcl_shape WITH EMPTY KEY.\n\ngt_shapes = VALUE #( ( NEW lcl_square( ) )\n                     ( NEW lcl_circle( ) ) ).    \" 업캐스트\n\nLOOP AT gt_shapes INTO DATA(lo_shape).\n  DATA(gv_area) = lo_shape->area( ).   \" 객체마다 다른 구현\nENDLOOP.",""],
["ABAP Objects: 인터페이스","abeninterfac.htm","oo",0,"클래스가 구현해야 할 구성 요소(메서드, 속성, 이벤트)의 목록이에요. 객체를 만들 수 없고, 클래스가 PUBLIC SECTION에서 INTERFACES로 구현해요. 구현된 구성 요소 이름은 intf~comp이고, 인터페이스 참조 변수로 여러 클래스를 같은 방법으로 다뤄요.","INTERFACE lif_printable.\n  METHODS print RETURNING VALUE(rv) TYPE string.\nENDINTERFACE.\n\nCLASS lcl_ticket DEFINITION.\n  PUBLIC SECTION.\n    INTERFACES lif_printable.\nENDCLASS.\n\nCLASS lcl_ticket IMPLEMENTATION.\n  METHOD lif_printable~print.\n    rv = `Ticket LH 0400`.\n  ENDMETHOD.\nENDCLASS.\n\nSTART-OF-SELECTION.\n  DATA lo_print TYPE REF TO lif_printable.\n  lo_print = NEW lcl_ticket( ).\n  DATA(lv_text) = lo_print->print( ).",""],
["ABAP Objects: 이벤트","abenevents_overview.htm","oo",0,"객체 상태가 바뀌었음을 알리는 장치예요. 클래스가 EVENTS로 선언하고 RAISE EVENT로 발생시키면, METHODS ... FOR EVENT로 만든 핸들러 메서드 중 SET HANDLER로 등록된 것들이 실행돼요. 발생시키는 쪽은 누가 받는지 몰라도 돼요.","CLASS lcl_booking DEFINITION.\n  PUBLIC SECTION.\n    EVENTS cancelled EXPORTING VALUE(ev_id) TYPE s_book_id.\n    METHODS cancel IMPORTING iv_id TYPE s_book_id.\nENDCLASS.\n\nCLASS lcl_log DEFINITION.\n  PUBLIC SECTION.\n    METHODS on_cancel FOR EVENT cancelled OF lcl_booking\n      IMPORTING ev_id sender.\nENDCLASS.\n\nCLASS lcl_booking IMPLEMENTATION.\n  METHOD cancel.\n    RAISE EVENT cancelled EXPORTING ev_id = iv_id.\n  ENDMETHOD.\nENDCLASS.\n\nCLASS lcl_log IMPLEMENTATION.\n  METHOD on_cancel.\n    MESSAGE |Booking { ev_id } cancelled| TYPE 'S'.\n  ENDMETHOD.\nENDCLASS.\n\nSTART-OF-SELECTION.\n  DATA(lo_book) = NEW lcl_booking( ).\n  DATA(lo_log)  = NEW lcl_log( ).\n  SET HANDLER lo_log->on_cancel FOR lo_book.\n  lo_book->cancel( '00000001' ).",""],
["ABAP Objects: Friends","abenfriends.htm","oo",0,"클래스가 FRIENDS로 지정한 다른 클래스·인터페이스에게 PROTECTED·PRIVATE 구성 요소까지 모두 열어 주는 것이에요. 친구는 CREATE 옵션과 상관없이 객체도 만들 수 있어요. 우정은 한쪽 방향이에요.","CLASS lcl_test DEFINITION DEFERRED.\n\nCLASS lcl_wallet DEFINITION FRIENDS lcl_test.\n  PRIVATE SECTION.\n    DATA mv_cash TYPE i.\nENDCLASS.\n\nCLASS lcl_test DEFINITION.\n  PUBLIC SECTION.\n    METHODS check.\nENDCLASS.\n\nCLASS lcl_test IMPLEMENTATION.\n  METHOD check.\n    DATA(lo_w) = NEW lcl_wallet( ).\n    lo_w->mv_cash = 100.    \" 친구라서 PRIVATE에 접근해요\n  ENDMETHOD.\nENDCLASS.",""],
["ABAP Objects: 객체와 객체 참조","abenobject.htm","oo",0,"객체는 클래스의 인스턴스예요. NEW나 CREATE OBJECT로 만들고, 객체 참조 변수(TYPE REF TO 클래스·인터페이스)로만 접근해요. 가리키는 참조가 하나도 없고 이벤트 핸들러로도 등록돼 있지 않으면 Garbage Collector가 지워요.","DATA lo_a TYPE REF TO lcl_flight.\n\nlo_a = NEW #( 'LH' ).          \" 객체 만들기\nDATA(lo_b) = lo_a.             \" 같은 객체를 가리켜요 (공유)\n\nIF lo_a IS BOUND.\n  CLEAR lo_a.                  \" 참조만 지워요. lo_b가 있어 객체는 살아 있어요\nENDIF.\n\nIF lo_b IS INSTANCE OF lcl_flight.\nENDIF.",""],
["ABAP Objects: 구성 요소 접근 (->, =>, ~, me, super)","abenclass_components_addressing.htm","oo",0,"클래스 안에서는 구성 요소 이름만 쓰고, 밖에서는 인스턴스는 참조->이름, 정적은 클래스=>이름, 인터페이스 구성 요소는 intf~이름으로 접근해요. me는 자기 객체, super->는 재정의로 가려진 상위 메서드예요. 이름을 변수에 담아 동적으로도 접근해요.","lo_flight->mv_carrid = 'LH'.          \" 인스턴스 속성\nlo_flight->get_name( ).               \" 인스턴스 메서드\nlcl_calc=>add( iv_a = 1 ).            \" 정적 메서드\nDATA(lv_max) = lcl_counter=>c_max.    \" 상수\nlo_ticket->lif_printable~print( ).    \" 클래스 참조로 인터페이스 메서드\n\nDATA(lv_meth) = `GET_NAME`.\nDATA lv_name TYPE s_carrname.\nCALL METHOD lo_flight->(lv_meth) RECEIVING rv_name = lv_name.   \" 동적 호출",""],
["ABAP Objects: 문장 모음과 엄격한 문법","abenabap_objects_statements.htm","oo",0,"ABAP Objects 전용 키워드(CLASS, METHODS, INTERFACES, RAISE EVENT, SET HANDLER ...) 목록과 규칙이에요. CLASS ... ENDCLASS 안에는 정해진 선언 문장만, 구현부에는 METHOD ... ENDMETHOD만 둘 수 있어요. 클래스 안의 모든 문장은 더 엄격한 문법 검사를 받아요.","CLASS lcl_demo DEFINITION.\n  PUBLIC SECTION.\n    TYPES ty_id TYPE c LENGTH 10.\n    INTERFACES lif_printable.\n    ALIASES print FOR lif_printable~print.\n    CONSTANTS c_ver TYPE i VALUE 1.\n    METHODS run.\n    EVENTS done.\n  PRIVATE SECTION.\n    DATA mv_id TYPE ty_id.\nENDCLASS.",""],
["ABAP Objects: Class Pool·Interface Pool","abenclass_interace_pools.htm","oo",0,"전역 클래스·인터페이스를 담는 ABAP 프로그램이에요. Class Pool(CLASS-POOL)에는 전역 클래스 하나와 그 클래스가 쓰는 지역 타입·상수·클래스·인터페이스·매크로만 둬요. Interface Pool에는 전역 인터페이스 하나만 둬요. SE24(Class Builder)나 ADT에서 만들어요.","\" 전역 클래스 ZCL_FLIGHT_UTIL (ADT 소스)\nCLASS zcl_flight_util DEFINITION PUBLIC FINAL CREATE PUBLIC.\n  PUBLIC SECTION.\n    CLASS-METHODS get_seats\n      IMPORTING iv_carrid TYPE s_carr_id\n      RETURNING VALUE(rv_seats) TYPE i.\nENDCLASS.\n\nCLASS zcl_flight_util IMPLEMENTATION.\n  METHOD get_seats.\n    SELECT SUM( seatsmax ) FROM sflight\n      WHERE carrid = @iv_carrid\n      INTO @rv_seats.\n  ENDMETHOD.\nENDCLASS.",""]
);

Object.assign(DETAIL, {
"ABAP Objects 개요": {
  lvl: "기본", pre: ["CLASS", "METHODS", "INTERFACE"],
  p: ["객체 지향의 기본 개념은 객체(속성 + 메서드), 클래스(객체의 설계도), 객체 참조(객체를 가리키는 주소)예요. 객체의 특징으로 캡슐화, 다형성, 상속이 있어요([[ABAP Objects: 가시성 (PUBLIC·PROTECTED·PRIVATE)]], [[ABAP Objects: 다형성]], [[ABAP Objects: 상속]]).", "클래스 정의는 선언부(CLASS ... DEFINITION)와 구현부(CLASS ... IMPLEMENTATION)로 나뉘어요. 선언부에 모든 구성 요소를 가시성 구역에 나눠 적고, 메서드가 있으면 구현부에서 METHOD ... ENDMETHOD로 구현해요. 인터페이스는 INTERFACE ... ENDINTERFACE로 선언만 하고 구현부가 없어요.", "전역 클래스와 지역 클래스는 저장 위치와 보이는 범위만 다르고 쓰는 방법은 거의 같아요. 전역 클래스는 공개 인터페이스에 공개 타입만 쓸 수 있고, 전역·지역 Friends를 구분해요."],
  g: [
    ["전역 vs 지역 클래스", [
      ["전역 클래스", "Class Library(Repository)의 Class Pool에 저장. 모든 프로그램에서 보여요(패키지 검사). CLASS ... DEFINITION PUBLIC", "ZCL_FLIGHT_UTIL"],
      ["지역 클래스", "프로그램 안에 정의(Interface Pool, Type Pool 제외). 그 프로그램에서만 정적으로 써요", "LCL_FLIGHT"],
      ["이름 찾기 순서", "같은 이름이면 지역 클래스를 먼저 찾고, 없으면 전역 클래스", ""],
      ["도구", "SE24 Class Builder(폼·소스 모드), ADT(소스 모드만)", ""]
    ], ["구분", "내용", "예"]],
    ["객체 지향 용어", [
      ["캡슐화", "구현을 숨기고 정해진 인터페이스로만 다루게 해요", "PRIVATE 속성 + PUBLIC 메서드"],
      ["다형성", "같은 이름의 메서드가 클래스마다 다르게 동작", "lo_shape->area( )"],
      ["상속", "상위 클래스의 데이터와 메서드를 물려받아요", "INHERITING FROM"]
    ], ["용어", "뜻", "예"]]
  ],
  n: [
    "지역 클래스의 선언부는 전역 데이터 선언에 속해서 프로그램 앞쪽에 둬요. 구현부는 위치가 상관없지만 보통 끝이나 선언부 바로 뒤에 둬요. 뒤에 둘 때는 다음 실행 문장을 START-OF-SELECTION 같은 처리 블록에 넣어요.",
    "여러 프로그램이 쓰는 클래스는 전역 클래스로 만들어요. 지역 클래스를 Include로 돌려 쓰지 않아요.",
    "문장 자체는 [[CLASS]], [[METHODS]], [[INTERFACE]]를 봐요. 예제 패키지 SABAP_DEMOS_CAR_RENTAL에 완성된 객체 지향 앱이 있어요."
  ],
  src: [
    "abenobject_orientation.htm",
    "abenclass_interface_definition.htm",
    "abenclasses.htm"
  ]
},
"ABAP Objects: 클래스 구성 요소 (속성·타입·상수)": {
  lvl: "기본", pre: ["CLASS-DATA"],
  p: ["클래스 안에서는 모든 구성 요소가 보이고, 모두 한 이름 공간이라 이름이 달라야 해요. 인터페이스에도 같은 구성 요소를 선언할 수 있어요.", "인스턴스 속성(DATA)은 객체마다 상태를 가지고, 정적 속성(CLASS-DATA)은 클래스에 하나만 있어서 모든 객체가 같이 봐요. 한 객체가 바꾸면 다른 객체에도 보여요. 프로그램이 끝날 때까지 살아 있어요.", "READ-ONLY를 주면 밖에서는 읽기만 돼요(PRIVATE가 아닌 속성). 구조체 속성은 BOXED로 Static Box를 만들어 잘 안 쓰는 구조체의 메모리를 아낄 수 있어요(초기값 공유).", "속성의 데이터 타입은 클래스의 정적 속성이에요. 그래서 객체를 만들지 않고도 LIKE cl_x=>attr 이나 LIKE lo_ref->attr 처럼 타입을 가져올 수 있어요.", "공개 TYPES와 CONSTANTS를 전역 클래스에 두면 Type Pool이 필요 없어요. 상수는 값을 바꿀 수 없는 정적 속성이에요."],
  g: [
    ["구성 요소", [
      ["DATA / CLASS-DATA", "인스턴스 속성 / 정적 속성", "DATA mv_id TYPE i."],
      ["METHODS / CLASS-METHODS", "인스턴스 메서드 / 정적 메서드", ""],
      ["EVENTS / CLASS-EVENTS", "인스턴스 이벤트 / 정적 이벤트", ""],
      ["TYPES", "클래스 안 타입(객체와 무관, 하나만)", "TYPES ty_id TYPE i."],
      ["CONSTANTS", "상수(정적, 변경 불가)", "CONSTANTS c_max TYPE i VALUE 9."],
      ["INTERFACES / ALIASES", "인터페이스 구현 / 별명", ""]
    ], ["문장", "구성 요소", "예"]]
  ],
  n: [
    "초기 참조 변수로 인스턴스 속성에 접근하면 잡을 수 없는 예외가 나요(인스턴스 메서드 호출은 잡을 수 있는 예외).",
    "COMMON PART는 클래스에서 못 써요.",
    "정적 속성 문장은 [[CLASS-DATA]]를 봐요."
  ],
  src: [
    "abenclass_attributes.htm",
    "abenclass_types_constants.htm"
  ]
},
"ABAP Objects: 가시성 (PUBLIC·PROTECTED·PRIVATE)": {
  lvl: "기본", pre: ["PUBLIC·PROTECTED·PRIVATE SECTION"],
  p: ["PUBLIC 구성 요소가 클래스의 공개 인터페이스예요. 꼭 필요한 것만 PUBLIC에 두고 신중하게 설계해요. 전역 클래스는 릴리스한 뒤에 공개 부분을 바꾸기 어려워요.", "캡슐화 단위는 클래스예요. 그래서 메서드는 같은 클래스의 다른 객체의 PRIVATE 구성 요소에도 접근할 수 있어요. 단, 하위 클래스는 상위 클래스의 PRIVATE에 접근할 수 없어요(Friends가 아니면).", "상속해도 구성 요소의 가시성은 바뀌지 않아요. 하위 클래스의 PUBLIC = 자기 PUBLIC + 모든 상위 PUBLIC, PROTECTED = 자기 PROTECTED + 모든 상위 PROTECTED, PRIVATE = 자기 PRIVATE뿐이에요. 밖에서 보면 PROTECTED는 PRIVATE와 같아요.", "하위 클래스는 상속 트리의 다른 가지에 있는 클래스의 PROTECTED 구성 요소에는 접근할 수 없어요. 같은 상위 클래스에서 물려받았어도요(그림 참고)."],
  g: [
    ["누가 볼 수 있나", [
      ["같은 클래스와 Friends", "PUBLIC O / PROTECTED O / PRIVATE O", ""],
      ["하위 클래스", "PUBLIC O / PROTECTED O / PRIVATE X", ""],
      ["그 밖 모든 사용자", "PUBLIC O / PROTECTED X / PRIVATE X", ""]
    ], ["사용자", "볼 수 있는 구역", "예"]],
    ["상속 가지와 PROTECTED (c1, c2가 cx를 상속)", [
      ["c2 안에서 lref2(TYPE REF TO c2)->mx( )", "돼요", ""],
      ["c2 안에서 lrefx(TYPE REF TO cx)->mx( )", "지금은 되지만 확장 검사 경고. 앞으로 금지될 수 있어 쓰지 않아요", ""],
      ["c2 안에서 lref1(TYPE REF TO c1)->mx( )", "문법 오류(다른 가지)", ""]
    ], ["접근", "결과", "예"]]
  ],
  n: [
    "원문은 가시성 구역이 '최대 네 개'라고 해요. 7.58에는 PUBLIC, PROTECTED, PRIVATE에 더해 패키지 가시성 구역이 언급돼요.",
    "구역을 여는 문장은 [[PUBLIC·PROTECTED·PRIVATE SECTION]]을 봐요."
  ],
  chk: [
    "네 번째 가시성 구역(패키지 가시성, PACKAGE SECTION)의 문법과 규칙은 이 묶음 원문에 설명이 없어요. 또 키워드 목록 원문에는 PRIVATE SECTION 설명이 'package visibility section'으로 적혀 있어 원문 오타로 보여요. 7.58 서버 문서에서 확인해요."
  ],
  src: [
    "abeninheritance_visibility.htm"
  ]
},
"ABAP Objects: 메서드 종류": {
  lvl: "기본", pre: ["메서드 파라미터 정의 (IMPORTING·EXPORTING·CHANGING·RETURNING·RAISING)"],
  p: ["메서드는 자기 클래스의 모든 객체의 모든 속성에 접근할 수 있어요. 정적 호출은 meth( ... ) 식, 동적 호출은 CALL METHOD예요.", "인스턴스 메서드는 모든 속성을 쓰고 모든 이벤트를 발생시켜요. 정적 메서드는 정적 속성만 쓰고 정적 이벤트만 발생시켜요.", "함수형 메서드는 RETURNING 파라미터가 정확히 하나예요. 독립 문장뿐 아니라 식 안(피연산자 자리)에서도 부르고, 메서드 체인(a( )->b( ))도 만들어요.", "파라미터는 IMPORTING, EXPORTING, CHANGING, RETURNING이에요. 이름만 쓰면 참조 전달, VALUE(p)면 값 전달이에요. RETURNING은 값 전달만 돼요. 참조 전달 IMPORTING은 메서드 안에서 바꿀 수 없어요. 모든 파라미터는 TYPE·LIKE로 타입을 줘야 해요. 입력 파라미터는 OPTIONAL(초기값)이나 DEFAULT(시작 값)로 선택 파라미터가 돼요."],
  g: [
    ["메서드 종류", [
      ["인스턴스 메서드", "METHODS. 객체로 불러요", "lo->run( )"],
      ["정적 메서드", "CLASS-METHODS. 클래스로 불러요", "lcl=>run( )"],
      ["생성자", "constructor, class_constructor. 자동 호출", ""],
      ["함수형 메서드", "RETURNING 하나. 식 안에서 호출", "IF lo->is_ok( )."],
      ["선택 메서드", "인터페이스에서 DEFAULT IGNORE(빈 메서드)·DEFAULT FAIL(예외)", ""],
      ["AMDP 메서드", "BY DATABASE PROCEDURE / FUNCTION. DB에서 실행", ""]
    ], ["종류", "내용", "예"]],
    ["파라미터 전달", [
      ["p", "참조 전달(기본)", "IMPORTING iv_id TYPE i"],
      ["VALUE(p)", "값 전달", "IMPORTING VALUE(iv_id) TYPE i"],
      ["REFERENCE(p)", "참조 전달을 명시", ""],
      ["OPTIONAL / DEFAULT", "선택 파라미터(입력만)", "iv_n TYPE i DEFAULT 1"]
    ], ["모양", "뜻", "예"]]
  ],
  n: [
    "클래스 메서드는 이름이 같은 내장 함수를 가려요(파라미터 수·타입과 무관). 메서드 이름을 내장 함수(lines, strlen ...)와 같게 짓지 않아요.",
    "초기 참조 변수로 인스턴스 메서드를 부르면 잡을 수 있는 예외(CX_SY_REF_IS_INITIAL)가 나요.",
    "ABAP에는 일반 ABAP 코드로 쓰는 소멸자가 없어요. 자원 정리는 메서드를 직접 불러서 해요.",
    "나머지 옵션과 주의는 [[ABAP Objects: 메서드 종류, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenmethod_parameters.htm",
    "abenkernel_methods.htm",
    "abenc_destructor.htm"
  ]
},
"ABAP Objects: 생성자": {
  lvl: "기본", pre: ["METHODS, constructor (인스턴스 생성자)", "CLASS-METHODS, class_constructor (정적 생성자)"],
  order: "NEW lcl_c( ) 실행 → lcl_c의 constructor 시작 → super->constructor( ) → 상위 constructor 실행 → 돌아와서 lcl_c의 나머지 실행. 정적 생성자는 아직 안 불린 가장 위 상위 클래스부터 아래로 차례로 불려요.",
  p: ["속성의 처음 값은 DATA ... VALUE로 정적으로 줄 수 있어요. 처음 상태를 실행 중에 정해야 할 때 생성자가 필요해요.", "인스턴스 생성자는 IMPORTING 파라미터와 예외만 가질 수 있어요(출력 파라미터 없음). 전역 클래스는 PUBLIC SECTION에서만 선언해요. 지역 클래스는 CREATE 옵션과 같거나 더 넓은 구역에 선언해요. 선언하지 않으면 상위 클래스 생성자의 인터페이스를 쓰는 암시적 생성자가 있어요.", "정적 생성자는 PUBLIC SECTION에 CLASS-METHODS class_constructor로 선언하고, 파라미터와 예외가 없어요. 객체를 만들거나 정적 구성 요소(타입·상수 제외)를 처음 쓰기 직전에 불려요. 실행 시점과 여러 클래스 사이의 순서는 정해져 있지 않아요.", "상속에서 하위 클래스 생성자는 반드시 super->constructor( )로 바로 위 상위 클래스 생성자를 불러야 해요(object의 바로 아래 클래스는 예외). super->constructor 전에는 정적 메서드처럼 동작해서 me와 인스턴스 구성 요소를 쓸 수 없어요."],
  g: [
    ["인스턴스 생성자 vs 정적 생성자", [
      ["이름", "constructor / class_constructor", ""],
      ["선언", "METHODS / CLASS-METHODS (PUBLIC SECTION)", ""],
      ["파라미터", "IMPORTING과 예외만 / 없어요.", ""],
      ["호출 시점", "객체를 만들 때마다 / 내부 세션에서 클래스를 처음 쓸 때 한 번", ""],
      ["직접 호출", "불가(super->constructor만) / 안 돼요.", ""]
    ], ["항목", "인스턴스 / 정적", "예"]],
    ["CREATE 옵션과 생성자 가시성", [
      ["CREATE PUBLIC", "누구나 객체를 만들 수 있어요", ""],
      ["CREATE PROTECTED", "자기 클래스와 하위 클래스만", ""],
      ["CREATE PRIVATE", "자기 클래스만. 하위 클래스는 super->constructor를 못 불러 객체를 못 만들어요", "싱글턴"]
    ], ["옵션", "누가 만들 수 있나", "예"]],
    ["파라미터 채우기", [
      ["NEW / CREATE OBJECT", "객체 클래스부터 위로 올라가며 처음 명시적으로 정의된 생성자의 인터페이스를 채워요", ""],
      ["super->constructor( )", "바로 위 상위 클래스부터 위로 올라가며 처음 명시적으로 정의된 생성자를 채워요", ""],
      ["명시적 생성자가 없음", "파라미터를 넘기지 않아요", ""]
    ], ["호출", "규칙", "예"]]
  ],
  n: [
    "생성자 안에서 me로 인스턴스 메서드를 부르면, 하위 클래스가 재정의했더라도 생성자 클래스의 구현이 실행돼요(일반 규칙의 예외).",
    "정적 생성자는 자기 클래스의 정적 메서드를 부를 수 있지만, 그 메서드는 정적 생성자가 다 끝났다고 가정하면 안 돼요.",
    "선언 문법은 [[METHODS, constructor (인스턴스 생성자)]], [[CLASS-METHODS, class_constructor (정적 생성자)]]를 봐요."
  ],
  src: [
    "abenconstructor_visibility.htm",
    "abeninheritance_constructors.htm"
  ]
},
"ABAP Objects: 상속": {
  lvl: "기본", pre: ["CLASS DEFINITION 옵션 (PUBLIC, INHERITING FROM, CREATE ...)"],
  p: ["하위 클래스는 상위 클래스의 모든 구성 요소를 가지지만, PRIVATE 구성 요소는 보이지 않아요. 하위 클래스에 같은 이름의 PRIVATE 구성 요소를 따로 둘 수 있고, 재정의하지 않은 상속 메서드는 상위 클래스의 PRIVATE 속성을 써요.", "상속 트리의 한 경로에 있는 PUBLIC·PROTECTED 구성 요소는 한 이름 공간이라 이름이 달라야 해요. PRIVATE은 클래스 안에서만 유일하면 돼요.", "정적 구성 요소는 상속 트리에 하나만 있어요. 하위 클래스 이름으로 불러도 실제로는 선언한 클래스의 구성 요소예요. 그래서 하위 클래스 이름으로 상위 클래스의 정적 메서드를 부르면 상위 클래스의 정적 생성자만 불려요. 정적 속성 값 변경은 모든 하위 클래스에 보여요.", "깊은 상속 계층은 피해요(프로그래밍 가이드라인)."],
  g: [
    ["CREATE 옵션과 상속", [
      ["상위 CREATE PUBLIC(또는 없음)", "하위는 아무 CREATE나 가능. 없으면 CREATE PUBLIC", ""],
      ["상위 CREATE PROTECTED", "하위는 아무 CREATE나 가능. 없으면 CREATE PROTECTED", ""],
      ["상위 CREATE PRIVATE, 하위가 친구 아님", "하위는 암시적으로 CREATE NONE. 객체를 못 만들어요. CREATE 옵션도 못 줘요", ""],
      ["상위 CREATE PRIVATE, 하위가 친구", "없으면 CREATE PRIVATE. 모든 CREATE 옵션 가능해요.", ""]
    ], ["경우", "결과", "예"]],
    ["용어", [
      ["Superclass / Subclass", "상위 클래스 / 하위 클래스", ""],
      ["단일 상속", "직접 상위 클래스는 하나, 직접 하위 클래스는 여럿", ""],
      ["object", "모든 상속 트리의 뿌리. 구성 요소가 없는 빈 클래스. 적지 않아도 항상 있어요", "TYPE REF TO object"]
    ], ["용어", "뜻", "예"]]
  ],
  n: [
    "CREATE PRIVATE 클래스에는 FINAL도 주는 것이 좋아요. 하위 클래스를 만들어도 객체를 만들 수 없으니까요.",
    "상위 클래스의 정적 이벤트를 상위 클래스의 정적 메서드에서 발생시키면, 하위 클래스용으로 등록한 핸들러는 받지 못해요.",
    "선언 문법은 [[CLASS DEFINITION 옵션 (PUBLIC, INHERITING FROM, CREATE ...)]]을 봐요."
  ],
  src: [
    "abeninheritance_name_space.htm",
    "abeninheritance_statical.htm",
    "abeninheritance_instantiation.htm"
  ]
},
"ABAP Objects: 재정의 (Redefinition)": {
  lvl: "기본", pre: ["METHODS, REDEFINITION"],
  p: ["메서드 선언과 원래 구현은 상위 클래스에 남고, 하위 클래스에 새 구현이 생겨 원래 구현을 가려요. 재정의한 메서드는 하위 클래스의 PRIVATE 속성을 써요.", "하위 클래스 객체를 가리키는 참조라면, 참조 변수가 상위 클래스 타입이어도 재정의된 메서드가 실행돼요. me도 마찬가지예요. 상위 메서드 m1이 me->m2( )를 부르고 하위가 m2를 재정의했다면, 하위 객체에서 m1을 부를 때 재정의된 m2가 실행돼요."],
  g: [
    ["규칙", [
      ["대상", "상위 클래스의 PUBLIC·PROTECTED 인스턴스 메서드", ""],
      ["불가", "정적 메서드, PRIVATE 메서드, FINAL 메서드, 생성자", ""],
      ["인터페이스", "파라미터 모양을 바꿀 수 없어요", ""],
      ["원래 구현 호출", "super->meth( ... )", "super->describe( )"],
      ["인터페이스 메서드", "구현된 뒤에는 하위 클래스에서 재정의 가능해요.", "METHODS lif~m REDEFINITION."]
    ], ["항목", "내용", "예"]]
  ],
  n: [
    "커널 메서드를 ABAP 메서드로, ABAP 메서드를 커널 메서드로 재정의할 수도 있어요(SAP 내부).",
    "문법은 [[METHODS, REDEFINITION]]을 봐요."
  ],
  src: [

  ]
},
"ABAP Objects: ABSTRACT와 FINAL": {
  lvl: "기본", pre: ["METHODS, ABSTRACT·FINAL"],
  g: [
    ["조합", [
      ["CLASS ... ABSTRACT", "객체를 만들 수 없어요. 추상 메서드를 가질 수 있어요", ""],
      ["METHODS ... ABSTRACT", "선언만, 같은 클래스에서 구현 불가. 하위 클래스가 구현", ""],
      ["CLASS ... FINAL", "하위 클래스 불가. 상속 트리를 닫아요", ""],
      ["METHODS ... FINAL", "하위 클래스에서 재정의 안 돼요.", ""],
      ["ABSTRACT + FINAL 클래스", "정적 구성 요소만 쓸 수 있어요. 정적 클래스용", "유틸리티 클래스"]
    ], ["모양", "효과", "예"]]
  ],
  n: [
    "구체(concrete) 인스턴스 메서드는 같은 클래스의 추상 메서드를 부를 수 있어요(인스턴스 생성자는 제외).",
    "PRIVATE 메서드는 재정의할 수 없어서 추상 메서드가 될 수 없어요.",
    "문법은 [[METHODS, ABSTRACT·FINAL]]을 봐요."
  ],
  src: [

  ]
},
"ABAP Objects: 다형성": {
  lvl: "기본", pre: ["업캐스트·다운캐스트 (=, ?=)"],
  p: ["하위 클래스 참조는 항상 상위 클래스(또는 그 인터페이스) 타입 변수에 넣을 수 있어요(업캐스트). 대상 변수는 언제나 TYPE REF TO object가 될 수 있어요([[업캐스트·다운캐스트 (=, ?=)]]).", "정적으로는 참조 변수 타입(정적 타입)에 있는 구성 요소만 부를 수 있어요. 하위 클래스에서 더한 구성 요소는 다운캐스트하거나 동적 접근으로만 써요.", "인터페이스는 상속과 별개로 다형성을 줘요. 상속 트리의 클래스들은 인터페이스를 몇 개든 구현할 수 있지만, 한 인터페이스는 한 상속 트리에서 한 번만 구현돼요. 그래서 intf~comp 이름이 트리 전체에서 유일해요."],
  g: [
    ["다형성을 만드는 방법", [
      ["상속 + 재정의", "상위 클래스 참조로 하위 객체의 재정의 메서드 실행", "DATA lo TYPE REF TO lcl_shape."],
      ["인터페이스", "인터페이스 참조로 구현 클래스마다 다른 메서드 실행", "DATA li TYPE REF TO lif_printable."],
      ["선택 인터페이스 메서드", "구현이 없으면 상속 경로를 따라 재정의가 나올 때까지 기본 동작", ""]
    ], ["방법", "내용", "예"]]
  ],
  n: [
    "다운캐스트 전에 IS INSTANCE OF나 CASE TYPE OF로 확인할 수 있어요."
  ],
  src: [
    "abeninheritance_interfaces.htm"
  ]
},
"ABAP Objects: 인터페이스": {
  lvl: "기본", pre: ["INTERFACE", "INTERFACES"],
  p: ["INTERFACES는 클래스의 PUBLIC SECTION에만 써요. 구현하면 인터페이스 구성 요소가 PUBLIC 구역에 더해지고, intf~comp로 불러요. ALIASES로 짧은 별명을 줄 수 있어요. 구현할 때 메서드를 ABSTRACT·FINAL로 표시하거나 속성 초기값을 줄 수 있어요.", "클래스는 추상·선택 메서드가 아닌 모든 인터페이스 메서드를 METHOD intf~meth.로 구현해야 해요.", "인터페이스는 중첩할 수 있어요. 인터페이스 안에서 INTERFACES로 다른 인터페이스(Component Interface)를 넣어요. 모든 구성 요소는 같은 단계에 있고, 여러 경로로 들어와도 한 번만 있어요. 클래스가 중첩 인터페이스를 구현하면 관련 인터페이스가 모두 같은 단계로 구현되고 각 메서드는 한 번만 구현해요."],
  g: [
    ["접근 방법", [
      ["iref->attr, iref->meth( )", "인터페이스 참조로 (권장)", "lo_print->print( )"],
      ["cref->intf~attr, cref->intf~meth( )", "클래스 참조로 (권장하지 않아요)", ""],
      ["intf=>const", "인터페이스 이름으로는 상수만", "lif_x=>c_max"],
      ["class=>intf~attr, class=>intf~meth( )", "정적 속성·메서드는 구현 클래스 이름으로", ""],
      ["iref = cref / iref1 = iref2", "업캐스트(항상 가능)", ""],
      ["cref ?= iref / CAST", "다운캐스트(실행 중 검사)", ""]
    ], ["모양", "뜻", "예"]],
    ["중첩 인터페이스", [
      ["INTERFACE i3. INTERFACES i2. ENDINTERFACE.", "i2와 i2 안의 i1이 i3의 구성 요소", ""],
      ["ALIASES a FOR i2~comp", "한 단계보다 깊은 구성 요소에 이름 주기", ""],
      ["cref->i3~i2~comp", "이런 중첩 접근은 안 돼요", ""]
    ], ["모양", "뜻", "예"]]
  ],
  n: [
    "인터페이스에는 가시성 구역이 없어요. 구성 요소는 항상 구현 클래스의 PUBLIC을 넓혀요. 구현부도 없어요.",
    "문장은 [[INTERFACE]], [[INTERFACES]], [[ALIASES]]를 봐요."
  ],
  src: [
    "abeninterface_composition.htm"
  ]
},
"ABAP Objects: 이벤트": {
  lvl: "기본", pre: ["EVENTS", "CLASS-EVENTS", "RAISE EVENT"],
  p: ["일반 메서드 호출은 부르는 쪽이 대상을 정하지만, 이벤트는 받는 쪽(핸들러)이 어떤 이벤트에 반응할지 정해요. 발생시키는 쪽과 받는 쪽이 실행 중에 연결돼서 서로 느슨하게 묶여요. 핸들러가 하나도 없어도 돼요.", "등록된 핸들러는 동기적으로 실행돼요. RAISE EVENT 뒤, 다음 문장 전에 모두 실행돼요. 핸들러가 여럿이면 순서는 정해져 있지 않아요.", "이벤트는 출력 파라미터(EXPORTING, 값 전달)를 가지고, 핸들러는 그것을 입력으로 받아요. 항상 암시적 파라미터 sender(발생시킨 객체 참조)가 있어요.", "핸들러 메서드를 직접 부를 수도 있어요(등록 없이 처리하거나 이벤트를 흉내 낼 때)."],
  g: [
    ["이벤트 문장", [
      ["EVENTS / CLASS-EVENTS", "인스턴스 이벤트 / 정적 이벤트 선언", ""],
      ["RAISE EVENT", "이벤트 발생. 인스턴스 이벤트는 인스턴스 메서드에서만, 정적 이벤트는 모든 메서드에서", ""],
      ["METHODS ... FOR EVENT evt OF class|intf", "핸들러 메서드 선언", ""],
      ["SET HANDLER h FOR obj | FOR ALL INSTANCES", "핸들러 등록. ACTIVATION abap_false로 해제", ""]
    ], ["문장", "하는 일", "예"]],
    ["상속과 이벤트", [
      ["상위 클래스에서 선언", "보이는 모든 하위 클래스에서 발생시킬 수 있어요", ""],
      ["핸들러 선언 클래스", "그 클래스와 더 구체적인(하위) 클래스에서 발생한 이벤트만 처리", ""],
      ["상위 클래스 메서드에서 발생", "하위 클래스용으로 선언한 핸들러는 못 받아요(정적 이벤트에서 특히 중요)", ""]
    ], ["경우", "결과", "예"]]
  ],
  n: [
    "핸들러로 등록된 객체는 다른 참조가 없어도 Garbage Collector가 지우지 않아요.",
    "문장은 [[EVENTS]], [[CLASS-EVENTS]], [[RAISE EVENT]], [[SET HANDLER]], [[METHODS, FOR EVENT (이벤트 핸들러)]]를 봐요."
  ],
  src: [
    "abenclass_events.htm",
    "abeninheritance_events.htm"
  ]
},
"ABAP Objects: Friends": {
  lvl: "심화", pre: ["CLASS, LOCAL FRIENDS"],
  p: ["친구는 우정을 준 클래스의 모든 구성 요소에 가시성과 READ-ONLY에 상관없이 접근해요.", "우정은 한 방향이에요. 우정을 준 클래스가 자동으로 친구의 친구가 되지 않아요.", "친구의 하위 클래스와, 친구를 Component Interface로 가진 인터페이스도 친구가 돼요. 그래서 상속 트리 위쪽 클래스에 우정을 주면 많은 클래스에 열려요. object에 우정을 주면 모든 클래스가 친구예요. FINAL 클래스에 주는 것이 가장 안전해요.", "우정을 '주는 것'은 상속되지 않아요. 상위 클래스의 친구가 하위 클래스의 친구가 되지는 않아요."],
  g: [
    ["FRIENDS 옵션", [
      ["CLASS ... DEFINITION ... FRIENDS c1 ...", "지역 클래스에서. 같은 프로그램과 Class Library의 클래스·인터페이스에게", "FRIENDS lcl_test"],
      ["CLASS ... DEFINITION PUBLIC ... GLOBAL FRIENDS c1 ...", "전역 클래스에서. 다른 전역 클래스·인터페이스에게(Class Builder가 생성)", ""],
      ["CLASS ... DEFINITION LOCAL FRIENDS c1 ...", "독립 문장. Class Pool의 전역 클래스가 자기 지역 클래스에게(테스트 클래스 등)", ""]
    ], ["모양", "쓰는 곳", "예"]]
  ],
  n: [
    "전역 인터페이스에 우정을 주면 그 인터페이스를 구현하는 모든 클래스가 친구가 돼요. 패키지 개념으로 범위를 줄여요.",
    "CREATE PRIVATE 상위 클래스가 하위 클래스나 인터페이스에 우정을 주면 하위 클래스도 객체를 만들 수 있어요.",
    "LOCAL FRIENDS 문법은 [[CLASS, LOCAL FRIENDS]]를 봐요."
  ],
  src: [

  ]
},
"ABAP Objects: 객체와 객체 참조": {
  lvl: "기본", pre: ["업캐스트·다운캐스트 (=, ?=)", "CREATE OBJECT"],
  p: ["객체는 기본으로 내부 세션의 데이터 영역(heap)에 살아요. 여러 트랜잭션에서 같이 쓰려면 Shared Objects, DB와 연결된 영속 객체는 Object Services를 써요.", "객체 참조 변수는 초기값(아무것도 안 가리킴)이거나 객체를 가리켜요. 가리키면 IS BOUND가 참이에요. 참조 변수는 깊은(deep) 타입이에요. 참조로 속성과 메서드에 접근하고, 이벤트에는 접근하지 않아요.", "정적 타입은 참조 변수를 선언한 타입(클래스·인터페이스)이고, 동적 타입은 실제로 가리키는 객체의 클래스예요. 대입할 때 대상의 정적 타입이 원본의 동적 타입보다 일반적이어야 해요.", "인터널 테이블 줄에 참조 변수가 있으면 객체 속성을 키처럼 쓸 수 있어요(LOOP WHERE, READ TABLE KEY, 테이블 식, SORT BY, DELETE·MODIFY WHERE). 줄이 참조 변수 하나면 table_line->attr로 써요."],
  g: [
    ["대입 (업캐스트, 정적 검사)", [
      ["cref1 = cref2", "같은 클래스이거나 cref1이 상위 클래스. cref1은 언제나 object 가능해요.", ""],
      ["iref1 = iref2", "같은 인터페이스이거나 iref2 인터페이스가 iref1을 포함", ""],
      ["iref1 = cref1", "cref1 클래스(또는 상위)가 iref1 인터페이스를 구현", ""],
      ["cref1 = iref1", "cref1이 TYPE REF TO object일 때만", ""]
    ], ["대입", "조건", "예"]],
    ["다운캐스트 (실행 중 검사)", [
      ["cref ?= iref", "맞지 않으면 CX_SY_MOVE_CAST_ERROR", ""],
      ["CAST class( oref )", "식 안에서 같은 효과", "CAST lcl_truck( lo_v )->load( 10 )"],
      ["CASE TYPE OF ... WHEN TYPE c INTO DATA(lo)", "검사와 다운캐스트를 한 번에", ""],
      ["IS INSTANCE OF", "다운캐스트 가능 여부 검사", ""]
    ], ["모양", "결과", "예"]],
    ["객체 수명", [
      ["살아 있는 동안", "객체·속성(일부)을 가리키는 heap 참조나 필드 심볼이 있거나, 메서드가 이벤트 핸들러로 등록돼요.", ""],
      ["지워질 수 있음", "참조도 핸들러 등록도 없으면 Garbage Collector가 지워요", ""],
      ["약한 참조", "객체를 살려 두지 않는 참조", "CL_ABAP_WEAK_REFERENCE"]
    ], ["상태", "조건", "예"]]
  ],
  n: [
    "CLEAR oref는 참조만 초기화해요. 객체는 다른 참조가 없을 때 Garbage Collector가 지워요.",
    "TYPE REF TO object 변수는 참조를 담아 넘기는 그릇으로 쓰고, 정적 접근은 못 하고 동적 접근만 돼요.",
    "관련 항목: [[업캐스트·다운캐스트 (=, ?=)]], [[CAST #( )]], [[NEW #( )]], [[CREATE OBJECT]], [[CL_ABAP_WEAK_REFERENCE (약한 참조)]]."
  ],
  src: [
    "abenreferences.htm",
    "abenclass_attributes_as_key.htm"
  ]
},
"ABAP Objects: 구성 요소 접근 (->, =>, ~, me, super)": {
  lvl: "기본", pre: ["CALL METHOD", "ABAP Objects: 객체와 객체 참조", "me (자기 참조)"],
  p: ["정적 접근에서는 참조 변수의 정적 타입에 있는 구성 요소만 보여요. 상위 클래스 타입 참조는 상위 구성 요소만, 인터페이스 참조는 인터페이스 구성 요소만 알아요.", "동적 접근에서 클래스 참조는 동적 타입(실제 객체 클래스)으로 구성 요소를 찾아요. 그래서 TYPE REF TO object로도 모든 구성 요소에 동적으로 접근할 수 있어요. 인터페이스 참조는 동적 접근에서도 정적 타입을 써서 인터페이스 구성 요소만 돼요(intf~가 항상 붙어요).", "인스턴스 속성의 타입은 정적 성질이라 LIKE 뒤에 클래스=>속성이나 참조->속성을 객체 없이 쓸 수 있어요.", "me는 인스턴스 메서드 안의 자기 참조예요. 메서드의 지역 변수에 가려진 속성에 접근하거나 자기 참조를 다른 객체에 넘길 때 써요([[me (자기 참조)]])."],
  g: [
    ["정적 접근", [
      ["oref->attr / oref->meth( )", "인스턴스 속성 / 메서드", "lo->mv_id"],
      ["class=>attr / class=>meth( )", "정적 속성 / 메서드", "lcl=>gv_total"],
      ["intf~comp", "구현된 인터페이스 구성 요소", "lo->lif_x~print( )"],
      ["me->attr / me->meth( )", "자기 객체", "me->mv_id"],
      ["super->meth( )", "재정의로 가려진 상위 메서드", ""],
      ["super->constructor( )", "하위 클래스 생성자에서 상위 생성자 호출(필수)", ""]
    ], ["모양", "뜻", "예"]],
    ["동적 접근", [
      ["ASSIGN (f) TO <fs>", "완전 동적. f = 'LO->MV_ID'", ""],
      ["ASSIGN oref->(f) TO <fs>", "인스턴스 속성 이름만 동적", ""],
      ["ASSIGN (f1)=>(f2) TO <fs>", "클래스와 정적 속성 이름 동적", ""],
      ["CALL METHOD oref->(f)", "인스턴스 메서드 동적 호출", ""],
      ["CALL METHOD class=>(f) / (c)=>meth / (c)=>(f)", "정적 메서드 동적 호출", ""],
      ["CALL METHOD (f) / me->(f)", "같은 클래스 메서드 동적 호출", ""]
    ], ["모양", "뜻", "예"]]
  ],
  n: [
    "동적 호출의 실제 파라미터는 PARAMETER-TABLE(abap_parmbind_tab)로 동적으로 넘길 수 있어요([[CALL METHOD]]).",
    "참조 변수가 든 인터널 테이블에서는 comp->attr를 키로 쓸 수 있어요([[ABAP Objects: 객체와 객체 참조]])."
  ],
  src: [

  ]
},
"ABAP Objects: 문장 모음과 엄격한 문법": {
  lvl: "심화", pre: [],
  p: ["ABAP Objects를 도입하면서 언어를 정리했어요. 클래스 안의 모든 문장(정의와 메서드 구현)은 더 엄격한 문법 검사를 받고, 일부 옛 문장은 클래스 안에서 아예 못 써요. 이 엄격한 문법은 클래스 밖에서도 쓰는 것이 좋아요. 클래스 밖에서는 호환성 때문에 옛 문법을 막지 못할 뿐이에요.", "메서드 안에서는 모든 프로시저에서 허용되는 ABAP 문장을 쓸 수 있어요. 다만 엄격한 문법이 적용돼요."],
  g: [
    ["ABAP Objects 전용 키워드", [
      ["CLASS ... ENDCLASS / INTERFACE ... ENDINTERFACE", "클래스 / 인터페이스 정의", ""],
      ["PUBLIC / PROTECTED / PRIVATE SECTION", "가시성 구역", ""],
      ["DATA, CLASS-DATA, METHODS, CLASS-METHODS, EVENTS, CLASS-EVENTS", "구성 요소 선언", ""],
      ["INTERFACES, ALIASES", "인터페이스 구현, 별명", ""],
      ["METHOD ... ENDMETHOD", "메서드 구현", ""],
      ["CREATE OBJECT, CALL METHOD", "객체 생성, 동적 메서드 호출", ""]
    ], ["키워드", "하는 일", "예"]],
    ["선언부에 쓸 수 있는 문장", [
      ["CLASS ... DEFINITION 안", "SECTION 문장, TYPES, INTERFACES, ALIASES, CONSTANTS, CLASS-DATA, DATA, CLASS-METHODS, METHODS, CLASS-EVENTS, EVENTS", ""],
      ["CLASS ... IMPLEMENTATION 안", "METHOD ... ENDMETHOD만", ""],
      ["INTERFACE 안", "선언부와 같은 문장(SECTION 제외)", ""]
    ], ["위치", "문장", "예"]]
  ],
  n: [
    "CLASS ... ENDCLASS, INTERFACE ... ENDINTERFACE 사이에는 메서드 밖에 위 목록 외의 문장을 둘 수 없어요.",
    "어떤 옛 문법이 금지되는지는 각 문장 설명과 Obsolete 언어 요소 목록에 있어요.",
    "나머지 옵션과 주의는 [[ABAP Objects: 문장 모음과 엄격한 문법, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abendefining_classes_interfaces.htm",
    "abendefining_methods.htm",
    "abenobjects_keywords.htm",
    "abenabap_objects_strict.htm"
  ]
},
"ABAP Objects: Class Pool·Interface Pool": {
  lvl: "기본", pre: [],
  p: ["Class Pool의 지역 선언(타입, 상수, 인터페이스, 클래스)은 전역 클래스의 PRIVATE 구역과 구현부에서 쓸 수 있어요. 보통은 메서드만 지역 도우미 클래스를 써서, 지역 선언을 바꿔도 전역 클래스 인터페이스에 영향이 없어요. PRIVATE 구역 선언이 지역 타입을 쓰면, 바꿀 때 하위 클래스와 Friends도 다시 컴파일돼요.", "Class Builder와 ADT는 Class Pool을 여러 Include(가시성 구역마다, 메서드마다, 지역 정의 CCDEF·지역 구현 CCIMP, ABAP Unit 테스트 클래스)로 나눠 관리해요."],
  g: [
    ["Class Pool에 둘 수 있는 것", [
      ["CLASS ... PUBLIC ... ENDCLASS", "전역 클래스 하나", ""],
      ["TYPES, CONSTANTS", "지역 타입·상수", ""],
      ["INTERFACE ... ENDINTERFACE, CLASS ... ENDCLASS", "지역 인터페이스·클래스", "lcl_helper"],
      ["DEFINE ... END-OF-DEFINITION", "매크로(구현부에서 사용)", ""],
      ["TYPE-POOLS", "문법상 되지만 무시돼요(Obsolete)", ""]
    ], ["문장", "내용", "예"]],
    ["Class Pool·Interface Pool에서 안 되는 것", [
      ["메서드 말고 다른 처리 블록", "START-OF-SELECTION, AT SELECTION-SCREEN, GET, AT LINE-SELECTION, MODULE, FUNCTION, FORM 정의 불가(외부 함수 모듈·서브루틴 호출은 돼요)", ""],
      ["프로그램 사이 공유 데이터", "TABLES, NODES, DATA ... COMMON PART 안 돼요.", ""],
      ["자기 화면", "Dynpro·셀렉션 스크린 정의 불가. 필요하면 Function Pool에 넣어요. 리스트 대신 ALV(CL_SALV_TABLE)", ""],
      ["Extract", "FIELD-GROUPS 안 돼요.", ""]
    ], ["금지", "내용", "대신"]]
  ],
  n: [
    "Interface Pool에는 전역 인터페이스 선언만 두고, 구현부는 항상 비어 있어요.",
    "프로그램 시작 문장은 [[CLASS-POOL]], [[INTERFACE-POOL]]을 봐요."
  ],
  src: [

  ]
}
});
