// ===== 원본 전체 묶음 2: 흐름·선언·호출 (1) 데이터 타입과 데이터 객체 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["ABAP 타입 계층 (데이터 타입·객체 타입)","abentype_hierarchy.htm","d",0,"ABAP의 타입은 크게 데이터 타입과 객체 타입으로 나뉘어요. 데이터 타입은 기본·참조·복합 타입으로, 객체 타입은 클래스와 인터페이스로 다시 나뉘어요. 타입은 설명일 뿐이고, 타입으로 만든 객체(인스턴스)가 실제 메모리를 차지해요.","TYPES ty_carrid TYPE c LENGTH 3.          \" 기본 타입\nTYPES ty_ref    TYPE REF TO data.         \" 참조 타입\nTYPES ty_tab    TYPE STANDARD TABLE OF scarr\n                WITH EMPTY KEY.           \" 복합 타입\n\nDATA gv_carrid TYPE ty_carrid.            \" 데이터 객체\nDATA lo_obj    TYPE REF TO lcl_flight.    \" 객체 타입(클래스) 참조",""],
["데이터 객체의 성질 (이름·익명·리터럴, 정적·동적, flat·deep)","abendobj_general.htm","d",0,"데이터 객체를 나누는 기준을 정리한 항목이에요. 만드는 방법(이름 있는 객체, 익명 객체, 리터럴), 바꿀 수 있는지(변수, 상수, 불변 변수), 크기가 정해졌는지(정적, 동적), 참조를 품었는지(flat, deep)로 나눠요.","DATA gv_name TYPE string.            \" 이름 있는 변수, 동적(길이 가변), deep\nCONSTANTS lc_max TYPE i VALUE 10.    \" 상수\nFINAL(gv_today) = sy-datum.          \" 불변 변수\nDATA(lr_num) = NEW i( 5 ).           \" 익명 데이터 객체 (힙)\ngv_name = 'LH'.                      \" 'LH'는 리터럴",""],
["바이트 순서·정렬 (endian, alignment)","abenalignment.htm","d",0,"숫자 같은 데이터가 메모리에 놓이는 기술 규칙이에요. 바이트 순서(big/little endian)는 서버 CPU가 정하고, 정렬은 타입마다 시작 주소가 특정 수의 배수여야 한다는 규칙이에요. 보통은 자동으로 맞춰지지만 캐스팅이나 구조체 비교에서 신경 써야 해요.","IF cl_abap_char_utilities=>endian = 'B'.\n  \" big endian 서버\nELSE.\n  \" little endian 서버\nENDIF.",""],
["string·xstring (가변 길이 문자열)","abenstring.htm","d",0,"string(텍스트)과 xstring(바이트)은 길이가 실행 중에 내용에 맞춰 바뀌는 동적 데이터 객체예요. 처음 값은 길이 0인 빈 문자열이고, c와 달리 뒤 공백도 그대로 유지해요.","DATA gv_s   TYPE string.\nDATA gv_x   TYPE xstring.\nDATA gv_len TYPE i.\n\ngv_s = `LH 0400 `.          \" 뒤 공백 포함 8글자\ngv_len = strlen( gv_s ).\ngv_x = cl_abap_codepage=>convert_to( gv_s ).",""],
["참조 변수 (데이터 참조·객체 참조)","abendata_references.htm","d",0,"참조는 인스턴스를 가리키는 포인터예요. 데이터 객체를 가리키면 데이터 참조, 클래스 인스턴스를 가리키면 객체 참조예요. 참조 변수의 선언 타입(REF TO 뒤)이 정적 타입이고, 실제로 가리키는 대상의 타입이 동적 타입이에요.","DATA lr_data TYPE REF TO data.           \" 데이터 참조 (제네릭)\nDATA lr_sflt TYPE REF TO sflight.        \" 데이터 참조 (완전한 타입)\nDATA lo_obj  TYPE REF TO lcl_flight.     \" 객체 참조\n\nlr_sflt = NEW #( carrid = 'LH' ).\nlr_data = lr_sflt.                       \" 업캐스트\nIF lr_sflt IS BOUND.\n  lr_sflt->connid = '0400'.              \" 컴포넌트 접근\nENDIF.",""],
["CL_ABAP_WEAK_REFERENCE (약한 참조)","abencl_abap_weak_reference.htm","oo",0,"객체를 가리키지만 가비지 컬렉터를 막지 않는 참조예요. 일반 참조가 하나도 없으면 객체가 지워질 수 있고, 그 뒤에는 GET이 빈 참조를 돌려줘요. 캐시처럼 '있으면 쓰고 없으면 다시 만드는' 곳에 써요.","DATA(lo_flight) = NEW lcl_flight( ).\nDATA(lo_weak) = NEW cl_abap_weak_reference( lo_flight ).\n\nCLEAR lo_flight.        \" 강한 참조 없음 → GC 대상\n\nlo_flight ?= lo_weak->get( ).\nIF lo_flight IS NOT BOUND.\n  lo_flight = NEW #( ).  \" 이미 지워졌으면 다시 만들어요\nENDIF.",""],
["구조체 종류 (flat·nested·deep)","abendata_objects_structure.htm","d",0,"구조체는 여러 컴포넌트를 메모리에 이어서 놓은 데이터 객체예요. 컴포넌트에 따라 flat 구조체(참조성 컴포넌트 없음), nested 구조체(하위 구조체 포함), deep 구조체(string, 인터널 테이블, 참조 포함)로 불러요. deep 구조체는 글자 필드처럼 다룰 수 없어요.","TYPES: BEGIN OF ty_flat,          \" flat\n         carrid TYPE s_carr_id,\n         connid TYPE s_conn_id,\n       END OF ty_flat,\n       BEGIN OF ty_deep,          \" deep\n         carrid  TYPE s_carr_id,\n         note    TYPE string,\n         flights TYPE STANDARD TABLE OF sflight WITH EMPTY KEY,\n       END OF ty_deep.",""],
["BOXED (정적 박스)","abenboxed_components.htm","d",0,"하위 구조체나 구조체 속성을 상위 구조체 안에 직접 두지 않고 내부 참조로 따로 두게 하는 추가 문법이에요. 값을 쓰기 전까지는 서버 공용 초기값을 같이 쓰기(initial value sharing) 때문에, 많이 만들어지지만 드물게 채워지는 구조체의 메모리를 아껴요.","TYPES: BEGIN OF ty_order,\n         id   TYPE i,\n         addr TYPE ty_address BOXED,   \" 정적 박스\n       END OF ty_order.\n\nCLASS lcl_cache DEFINITION.\n  PUBLIC SECTION.\n    DATA ms_info TYPE ty_address BOXED.\nENDCLASS.",""],
["인터널 테이블 종류 고르기 (STANDARD·SORTED·HASHED)","abenitab_cat.htm","it",0,"인터널 테이블의 타입은 줄 타입, 테이블 종류, 테이블 키로 정해져요. 가장 자주 쓰는 한 줄 접근 방식에 맞춰 종류를 골라요. 인덱스로 주로 읽으면 STANDARD, 키 일부로 순서대로 읽으면 SORTED, 고유 키로만 읽으면 HASHED가 좋아요.","DATA gt_std  TYPE STANDARD TABLE OF sflight WITH EMPTY KEY.\nDATA gt_sort TYPE SORTED TABLE OF sflight\n             WITH NON-UNIQUE KEY carrid connid.\nDATA gt_hash TYPE HASHED TABLE OF scarr\n             WITH UNIQUE KEY carrid.\n\nDATA(gs_first) = gt_std[ 1 ].                 \" 인덱스 접근\nDATA(gs_lh)    = gt_hash[ carrid = 'LH' ].    \" 해시 키 접근",""],
["기본 테이블 키 (primary_key, 표준 키, 빈 키)","abenitab_key_primary.htm","it",0,"모든 인터널 테이블에는 기본 키(primary key)가 하나 있어요. 이름은 primary_key예요. 직접 정하지 않은 STANDARD 테이블은 표준 키(DEFAULT KEY)를 갖고, STANDARD 테이블은 키 필드가 없는 빈 키(EMPTY KEY)도 가질 수 있어요.","TYPES ty_t1 TYPE STANDARD TABLE OF scarr WITH DEFAULT KEY.  \" 표준 키\nTYPES ty_t2 TYPE STANDARD TABLE OF scarr WITH EMPTY KEY.    \" 빈 키\nTYPES ty_t3 TYPE SORTED TABLE OF scarr\n            WITH UNIQUE KEY primary_key COMPONENTS carrid.\n\nDATA gt_t3 TYPE ty_t3.\nDATA(ls) = gt_t3[ KEY primary_key carrid = 'LH' ].",""],
["보조 테이블 키 (secondary key)","abenitab_key_secondary.htm","it",0,"기본 키 말고 해시 키나 정렬 키를 최대 15개까지 더 정의할 수 있어요. 보조 키로 읽으면 항상 최적화된 접근이 돼서, STANDARD 테이블도 빠른 키 검색을 할 수 있어요. 쓸 때는 키 이름을 꼭 적어요.","TYPES ty_flights TYPE STANDARD TABLE OF sflight\n  WITH NON-UNIQUE KEY carrid connid fldate\n  WITH NON-UNIQUE SORTED KEY by_plane COMPONENTS planetype.\n\nDATA gt_flights TYPE ty_flights.\n\nLOOP AT gt_flights INTO DATA(gs_f) USING KEY by_plane\n     WHERE planetype = 'A380'.\nENDLOOP.\nDATA(gs_one) = gt_flights[ KEY by_plane planetype = '747-400' ].",""],
["키 중복 처리 (unique·non-unique)","abenitab_key_duplicates.htm","it",0,"고유 키(UNIQUE)를 가진 테이블에 같은 키 값의 줄을 넣으려 할 때와, 고유하지 않은 키에서 중복 줄이 어떤 순서로 놓이는지를 정한 규칙이에요. INSERT ... INTO TABLE 한 줄 넣기만 중복을 조용히 무시하고(sy-subrc 4), 나머지는 실행 오류가 나요.","DATA gt_carr TYPE SORTED TABLE OF scarr WITH UNIQUE KEY carrid.\n\nINSERT VALUE #( carrid = 'LH' ) INTO TABLE gt_carr.\nINSERT VALUE #( carrid = 'LH' ) INTO TABLE gt_carr.\nIF sy-subrc = 4.\n  \" 중복이라 넣지 않았어요\nENDIF.",""],
["인터널 테이블 메모리 (INITIAL SIZE, 줄 관리 비용)","abenitab_initial_mem_req.htm","it",0,"인터널 테이블은 메모리를 블록 단위로 받아요. 처음 받는 블록이 초기 메모리 요구량이고 INITIAL SIZE로 바꿀 수 있어요. 줄마다 인덱스나 해시 관리용 메모리가 조금씩 더 들어요.","DATA gt_small TYPE STANDARD TABLE OF scarr\n              WITH EMPTY KEY\n              INITIAL SIZE 4.   \" 중첩 테이블에서만 의미가 있어요",""],
["deep 데이터 객체 메모리 (공유·최대 크기)","abenmemory_consumption.htm","d",0,"string, 인터널 테이블, 참조, boxed 컴포넌트 같은 deep 데이터 객체는 내부 참조(8바이트)와 따로 잡히는 헤더·실제 데이터로 이뤄져요. 같은 종류끼리 대입하면 내용을 바로 복사하지 않고 공유(sharing)했다가, 한쪽을 바꿀 때 복사해요.","DATA gt_a TYPE STANDARD TABLE OF sflight WITH EMPTY KEY.\nSELECT * FROM sflight INTO TABLE @gt_a.\n\nDATA(gt_b) = gt_a.     \" 아직 공유: 본문을 복사하지 않아요\nDELETE gt_b INDEX 1.   \" 이때 gt_b 쪽 본문이 복사돼요",""],
["유효 범위와 가시성 (지역·클래스·프로그램)","abenlifetime_and_visibility.htm","d",0,"선언한 위치(문맥)가 타입과 데이터 객체가 언제까지 살고 어디서 보이는지를 정해요. 프로시저 안 지역 데이터는 호출 동안만, 클래스 정적 속성은 내부 세션 동안, 인스턴스 속성은 객체가 사는 동안, 프로그램 전역 데이터는 프로그램이 메모리에 있는 동안 살아요.","DATA gv_count TYPE i.                 \" 프로그램 전역\n\nCLASS lcl_cnt DEFINITION.\n  PUBLIC SECTION.\n    CLASS-DATA gv_total TYPE i.       \" 내부 세션 동안\n    DATA mv_own TYPE i.               \" 객체가 사는 동안\n    METHODS run.\nENDCLASS.\nCLASS lcl_cnt IMPLEMENTATION.\n  METHOD run.\n    DATA lv_tmp TYPE i.               \" 메서드 실행 동안\n  ENDMETHOD.\nENDCLASS.",""],
["절대 타입 이름 (\\TYPE=...)","abentype_names.htm","d",0,"타입을 정의된 문맥까지 포함해 하나로 딱 집어내는 글자 이름이에요. \\TYPE=, \\CLASS=, \\PROGRAM= 같은 조각을 이어 써요. 동적 타입 지정(CREATE DATA ... TYPE (name))이나 RTTS에서 같은 이름의 지역 타입과 전역 타입을 구별할 때 써요.","DATA lr TYPE REF TO data.\n\nCREATE DATA lr TYPE ('\\TYPE=SFLIGHT').\nCREATE DATA lr TYPE ('\\PROGRAM=ZDEMO\\CLASS=LCL_A\\TYPE=TY_ROW').\n\nDATA(lo_type) = cl_abap_typedescr=>describe_by_data( lr->* ).\nDATA(lv_abs)  = lo_type->absolute_name.",""],
["타입 호환성 (기술 속성)","abencompatibility.htm","d",0,"두 데이터 타입의 기술 속성(기본 타입, 길이, 소수 자리, 구조, 테이블 종류·키 등)이 모두 같으면 호환된다고 해요. 호환되면 대입할 때 변환 없이 복사하고, 필드 심볼·파라미터 타입 검사도 통과해요.","TYPES ty_a TYPE c LENGTH 10.\nDATA gv_1 TYPE ty_a.\nDATA gv_2 TYPE c LENGTH 10.   \" ty_a와 호환\nDATA gv_3 TYPE c LENGTH 20.   \" 길이가 달라 호환되지 않아요\n\ngv_1 = gv_2.   \" 그대로 복사\ngv_1 = gv_3.   \" 변환 규칙으로 대입 (잘림)",""]
);

Object.assign(DETAIL, {
"ABAP 타입 계층 (데이터 타입·객체 타입)": {
  lvl: "심화", pre: ["TYPES"],
  p: ["타입은 순수한 설명이라 작업용 메모리를 갖지 않고 관리 정보만 가져요. 객체는 타입의 인스턴스로 실제 메모리를 차지해요. 같은 타입의 객체는 모두 같은 기술 속성을 가져요.", "데이터 타입은 데이터 객체를 설명해요. 내장 타입이거나, 프로그램 안에서 [[TYPES]]로 정의하거나, ABAP Dictionary·CDS 엔티티에서 정의해요. 객체 타입(클래스, 인터페이스)은 내장된 것이 없어서 항상 프로그램이나 클래스 라이브러리에서 정의해요.", "제네릭 데이터 타입(any, data, clike 등)은 속성 일부만 정한 타입이에요. 데이터 객체를 만들 수는 없고, 필드 심볼과 형식 파라미터 타입 지정에만 써요. 자세한 목록은 [[제네릭 ABAP 타입 (any, data, clike ...)]]에 있어요.", "가시성: ABAP Dictionary, CDS, 전역 클래스·인터페이스의 공개 영역에 정의한 타입은 모든 프로그램에서 보이고, 나머지는 정의한 문맥 안에서만 보여요."],
  g: [
    ["타입 계층", [
      ["기본 타입 (elementary)", "다른 타입으로 이뤄지지 않은 타입이에요. 길이가 고정된 것(c, n, d, t, p, i ...)과 가변인 것(string, xstring)이 있어요.", "TYPE i, TYPE string"],
      ["참조 타입", "REF TO로 만들어요. 데이터 참조와 객체 참조(클래스·인터페이스 참조)로 나뉘어요.", "TYPE REF TO data"],
      ["복합 타입 (complex)", "구조체 타입과 테이블 타입이에요.", "BEGIN OF ... END OF, TABLE OF"],
      ["클래스", "객체를 완전히 설명해요. 데이터와 메서드·이벤트를 가져요.", "CLASS lcl_a DEFINITION"],
      ["인터페이스", "객체의 일부 면만 설명하고 여러 클래스가 구현해요.", "INTERFACE lif_a"]
    ], ["갈래", "설명", "예"]]
  ],
  src: [
    "abentypes_and_objects.htm",
    "abendata_types.htm",
    "abendata_objects.htm"
  ]
},
"데이터 객체의 성질 (이름·익명·리터럴, 정적·동적, flat·deep)": {
  lvl: "심화", pre: ["DATA", "CREATE DATA", "NEW #( )"],
  p: ["이름 있는 데이터 객체는 [[DATA]] 같은 선언문으로 만들고 이름으로 불러요. 문맥(프로그램, 클래스, 객체, 프로시저)이 시작할 때 만들어지고 문맥이 사는 동안 살아요.", "익명 데이터 객체는 [[CREATE DATA]]나 [[NEW #( )]]로 힙에 만들고 데이터 참조 변수로만 다뤄요. 만든 프로그램의 내부 세션에 있고, 가리키는 참조가 없으면 가비지 컬렉터가 지워요.", "리터럴은 소스 코드에 적은 값 자체로 완전히 정해지는 데이터 객체예요. 그 밖에 sy 필드, space, me 같은 내장 데이터 객체와 일부 문장이 몰래 만드는 객체도 있어요.", "비트·바이트 관점: 모든 데이터 객체는 결국 메모리의 바이트 열이에요. 타입이 그 바이트를 어떻게 읽을지 정해요. 같은 바이트를 다른 타입으로 보는 것이 캐스팅이고, 값을 다른 타입의 바이트로 바꿔 쓰는 것이 변환이에요."],
  g: [
    ["나누는 기준", [
      ["변수 / 상수 / 불변 변수", "변수는 언제든 바꿀 수 있어요. CONSTANTS는 선언할 때 값을 정하고 못 바꿔요. FINAL( )로 만든 불변 변수는 한 번 채운 뒤 읽기만 해요.", "DATA, CONSTANTS, FINAL( )"],
      ["정적 / 동적", "정적 객체는 길이가 타입으로 고정돼요. string과 인터널 테이블은 내용에 따라 크기가 바뀌는 동적 객체예요.", "c LENGTH 10 / string"],
      ["flat / deep", "flat은 내용 자체가 데이터예요. deep(string, 인터널 테이블, 참조, boxed 컴포넌트)은 내용이 다른 메모리를 가리키는 참조예요.", ""],
      ["이름 있는 / 익명", "이름으로 부르는지, 데이터 참조로만 부르는지의 차이예요.", "DATA / NEW"]
    ], ["기준", "설명", "예"]]
  ],
  n: [
    "불변 변수는 쓰기 위치에서 딱 한 번 채우고 그 뒤로 읽기만 하는 변수에 쓰면 프로그램이 더 튼튼해져요."
  ],
  src: [
    "abendata_bits_and_bytes.htm"
  ]
},
"바이트 순서·정렬 (endian, alignment)": {
  lvl: "심화", pre: [],
  p: ["i, int8, decfloat16, decfloat34, f, s 타입의 이진 표현은 하드웨어에 따라 달라요. 가장 큰 자리 바이트를 먼저 두면 big endian, 가장 작은 자리 바이트를 먼저 두면 little endian이에요. 현재 서버의 값은 CL_ABAP_CHAR_UTILITIES=>ENDIAN에 있어요.", "EXPORT ... TO DATA BUFFER로 저장한 데이터를 IMPORT로 읽으면 바이트 순서는 자동으로 처리돼요. 파일로 이진 데이터를 주고받을 때는 직접 신경 써야 해요.", "정렬(alignment)은 타입별로 메모리 시작 주소가 특정 수로 나누어떨어져야 한다는 규칙이에요. 선언하면 자동으로 맞춰지고, 그래서 구조체 안에 빈 자리(alignment gap)가 생길 수 있어요."],
  g: [
    ["정렬 규칙 (주소가 나누어떨어져야 하는 수)", [
      ["s", "2", ""],
      ["i", "4", ""],
      ["int8, decfloat16, f, utclong", "8", ""],
      ["decfloat34", "16", ""],
      ["글자형 (c, n, d, t, string 내용)", "2 (UCS-2)", ""],
      ["deep 객체 (string, 참조 등)", "4", ""]
    ], ["타입", "나누는 수", "비고"]]
  ],
  n: [
    "정렬을 직접 신경 써야 하는 경우: 구조체끼리 대입·비교할 때(조각 보기), 다른 타입으로 캐스팅할 때, DB 테이블과 다른 타입의 작업 영역을 ABAP SQL에 쓸 때예요.",
    "문장이 특정 정렬을 기대하는데 맞지 않으면 예외가 나요.",
    "나머지 옵션과 주의는 [[바이트 순서·정렬 (endian, alignment), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenbyteorder.htm"
  ]
},
"string·xstring (가변 길이 문자열)": {
  lvl: "입문", pre: [],
  p: ["string은 c의, xstring은 x의 동적 버전이에요. 텍스트 문자열과 텍스트 필드의 공통 제네릭 타입은 csequence, 바이트 쪽은 xsequence예요.", "같은 타입의 string끼리 대입하면 내용을 복사하지 않고 공유해요. 최대 크기는 프로필 파라미터 ztta/max_memreq_MB로 정해지고 최대 2GB예요. 넘으면 CX_SY_STRING_SIZE_TOO_LARGE 예외가 나요.", "string은 deep 타입이라, string을 품은 구조체는 deep 구조체가 되고 글자 필드처럼 다룰 수 없어요. ABAP Dictionary에서는 SSTRING, STRING, RAWSTRING이 대응돼요."],
  g: [
    ["string과 c 비교", [
      ["길이", "string은 내용에 맞춰 바뀌어요. c는 선언한 길이로 고정이에요.", ""],
      ["뒤 공백", "string은 유지해요. c는 대부분 무시해요.", "`AB ` (3글자)"],
      ["리터럴", "string용은 백쿼트 `...`, c용은 작은따옴표 '...'예요.", "`abc` / 'abc'"],
      ["처음 값", "길이 0인 빈 문자열이에요.", "IS INITIAL → 참"],
      ["xstring 리터럴", "일반 ABAP에는 xstring 전용 리터럴이 없어요(ABAP SQL·CDS에는 타입 있는 리터럴이 있어요).", ""]
    ], ["항목", "설명", "예"]]
  ]
},
"참조 변수 (데이터 참조·객체 참조)": {
  lvl: "기본", pre: ["IS BOUND", "업캐스트·다운캐스트 (=, ?=)", "CREATE DATA"],
  p: ["정적 타입은 항상 동적 타입과 같거나 더 일반적이에요. 이 규칙을 지키려고 참조끼리 대입할 때 [[업캐스트·다운캐스트 (=, ?=)]] 규칙이 적용돼요.", "데이터 참조는 어떤 데이터 객체든, 그 일부(구조체 컴포넌트, 테이블 줄, 오프셋/길이로 정한 부분)까지 가리킬 수 있어요. 정적 타입은 제네릭 data이거나 완전한 데이터 타입이에요. [[NEW #( )]], [[CREATE DATA]]로 새 객체를 만들고, [[GET REFERENCE]]나 [[REF #( )]], REFERENCE INTO로 기존 객체를 가리켜요. 대상은 ->*로 읽어요.", "객체 참조는 클래스 인스턴스를 가리켜요. 클래스 참조 변수는 클래스의 보이는 컴포넌트 전체에, 인터페이스 참조 변수는 그 인터페이스 컴포넌트에만 접근해요.", "힙 참조는 힙에 있는 객체(클래스 인스턴스, 익명 데이터 객체, 인스턴스 속성)를 가리켜요. 힙 참조가 남아 있으면 가비지 컬렉터가 대상을 지우지 않아요. 스택 참조는 프로그램 전역 데이터나 프로시저 지역 데이터를 가리키는 데이터 참조이고, 대상을 붙잡아 두지 않아요. 객체 참조는 항상 힙 참조예요."],
  g: [
    ["참조 종류", [
      ["데이터 참조", "TYPE REF TO data 또는 TYPE REF TO 타입", "DATA lr TYPE REF TO i."],
      ["클래스 참조", "TYPE REF TO 클래스", "DATA lo TYPE REF TO lcl_a."],
      ["인터페이스 참조", "TYPE REF TO 인터페이스", "DATA li TYPE REF TO lif_a."],
      ["힙 참조", "NEW, CREATE로 만든 객체나 인스턴스 속성을 가리켜요. 대상을 살려 둬요.", ""],
      ["스택 참조", "지역 변수·전역 변수를 REF, GET REFERENCE로 가리켜요. 프로시저가 끝나면 무효가 될 수 있어요.", "lr = REF #( gv_local )."]
    ], ["종류", "만드는 법·특징", "예"]]
  ],
  n: [
    "빈 참조(null)로 인스턴스 속성에 접근하면 잡을 수 없는 실행 오류가, 인스턴스 메서드를 부르면 잡을 수 있는 예외(CX_SY_REF_IS_INITIAL)가 나요.",
    "초기값이 아닌 참조도 지워진 대상을 가리키면 무효일 수 있어요. 유효한지는 [[IS BOUND]]로 확인해요.",
    "프로시저 지역 변수를 가리키는 스택 참조를 밖으로 내보내면, 프로시저가 끝난 뒤 그 참조는 무효가 돼요."
  ],
  src: [
    "abendata_reference_type.htm",
    "abenobject_reference_type.htm",
    "abenheap_stack_reference.htm"
  ]
},
"CL_ABAP_WEAK_REFERENCE (약한 참조)": {
  lvl: "심화", pre: [],
  g: [
    ["메서드", [
      ["CONSTRUCTOR( oref )", "가리킬 객체 참조를 받아 약한 참조를 만들어요.", "NEW cl_abap_weak_reference( lo )"],
      ["GET( )", "가리키는 객체 참조를 돌려줘요. 이미 지워졌으면 빈 참조예요.", "lo ?= lo_weak->get( )."]
    ]]
  ],
  n: [
    "CL_ABAP_SOFT_REFERENCE는 메모리가 부족해질 때까지 객체를 살려 두는 소프트 참조용이지만, 지금은 약한 참조와 똑같이 구현돼 있어요."
  ]
},
"구조체 종류 (flat·nested·deep)": {
  lvl: "기본", pre: ["TYPES BEGIN OF", "DATA BEGIN OF"],
  p: ["구조체 타입은 프로그램에서는 [[TYPES BEGIN OF]], [[DATA BEGIN OF]]로, 실행 중에는 RTTC로 만들어요. ABAP Dictionary의 Structure, DB 테이블, 뷰와 CDS 엔티티도 구조체 타입이에요.", "flat 구조체는 글자형 컴포넌트만 있으면 글자 필드처럼 대입·비교할 수 있어요. 그렇지 않으면 구조체 조각 보기(fragment view)에 따라 다뤄요.", "deep 구조체의 내용은 참조이므로 글자 필드처럼 쓸 수 없어요. 오프셋/길이 접근도 할 수 없어요."],
  g: [
    ["구조체 종류", [
      ["flat 구조체", "deep 컴포넌트가 없어요. 하위 구조체가 있어도 flat일 수 있어요.", "carrid, connid만 있는 구조체"],
      ["nested 구조체", "하위 구조체를 하나 이상 가져요.", "addr TYPE ty_address"],
      ["deep 구조체", "string, 인터널 테이블, 참조, boxed 컴포넌트를 하나 이상 가져요.", "note TYPE string"],
      ["flat 글자형 구조체", "글자형(c, n, d, t) 컴포넌트만 가져요. c처럼 쓸 수 있어요.", ""]
    ], ["종류", "조건", "예"]]
  ],
  n: [
    "구조체 컴포넌트 이름은 뜻이 드러나게 짓고, INCLUDE로 다른 구조체 컴포넌트를 끼워 넣는 것은 가능하면 피하라는 것이 가이드라인이에요."
  ]
},
"BOXED (정적 박스)": {
  lvl: "심화", pre: [],
  p: ["boxed 컴포넌트는 상위 구조체 안에 실제 구조체 대신 내부 참조를 두는 컴포넌트예요. 그래서 항상 deep 컴포넌트이고, 이를 품은 구조체는 deep 구조체가 돼요. 하지만 프로그램에서는 고정 길이 정적 객체처럼 다뤄요.", "지금 선언할 수 있는 boxed 컴포넌트는 정적 박스(static box)뿐이에요. TYPES의 하위 구조체나 클래스·인터페이스의 구조체 속성([CLASS-]DATA)에 BOXED를 붙여요.", "정적 박스는 처음에 서버(AS 인스턴스)의 PXA에 한 번만 저장된 초기값을 가리켜요(초기값 공유). 박스나 그 컴포넌트에 쓰거나, 참조·필드 심볼을 거는 등 특정 동작을 하면 공유가 풀리고 내부 세션에 자기 메모리를 잡아요."],
  g: [
    ["쓸 수 있는 곳", [
      ["TYPES comp TYPE struc_type BOXED", "구조체 타입 안의 하위 구조체", "TYPES BEGIN OF ... addr TYPE ty_addr BOXED ..."],
      ["DATA attr TYPE struc_type BOXED", "클래스·인터페이스의 구조체 인스턴스 속성", ""],
      ["CLASS-DATA attr TYPE struc_type BOXED", "구조체 정적 속성", ""],
      ["ABAP Dictionary Structure", "DDIC Structure에도 둘 수 있지만, DB 테이블은 flat이어야 해서 못 둬요.", ""]
    ], ["모양", "대상", "예"]]
  ],
  n: [
    "BOXED는 구조체 타입에만 붙일 수 있어요. 일반 프로그램 변수(DATA)에는 못 쓰고 클래스 속성에만 써요.",
    "RTTS에서는 CL_ABAP_TYPEDESCR=>TYPEKIND_BREF로 구별돼요."
  ],
  chk: [
    "초기값 공유가 풀리는 정확한 동작 목록은 abenstatic_boxes.htm 원문으로 다시 확인해요."
  ],
  src: [
    "abenstatic_boxes.htm",
    "abaptypes_boxed.htm",
    "abapdata_boxed.htm"
  ]
},
"인터널 테이블 종류 고르기 (STANDARD·SORTED·HASHED)": {
  lvl: "기본", pre: [],
  p: ["인터널 테이블은 줄 수가 정해지지 않은 동적 배열이에요. 메모리 관리는 런타임이 알아서 해요. DB 데이터를 프로그램 안에 담아 가공할 때 가장 많이 써요.", "테이블 타입은 세 가지 기술 속성으로 완전히 정해져요. ① 줄 타입: 어떤 데이터 타입이든 돼요. 구조체면 컴포넌트를 열이라고 불러요. ② 테이블 종류: 관리 방식과 접근 방식을 정해요. ③ 테이블 키: 줄을 찾는 기준이에요.", "STANDARD와 SORTED는 인덱스를 가진 인덱스 테이블이에요. HASHED는 인덱스가 없고 해시 함수로만 찾아요.", "한 줄 접근은 READ TABLE, LOOP AT, MODIFY 같은 문장이나 테이블 식 itab[ ... ], 메시 경로로 해요. 작업 영역으로 복사하거나, 필드 심볼·데이터 참조로 줄에 직접 연결해요."],
  g: [
    ["테이블 종류", [
      ["STANDARD TABLE", "내부 인덱스로 관리해요. 기본 키는 항상 NON-UNIQUE이고, 기본 키로 찾으면 줄 수에 비례해 느려져요. APPEND로 채우고 인덱스로 읽을 때 알맞아요.", "WITH EMPTY KEY / WITH DEFAULT KEY"],
      ["SORTED TABLE", "항상 기본 키 순서로 정렬돼 있어요. 키 접근은 이진 검색이라 줄 수의 로그에 비례해요. 키 앞부분으로 범위를 읽거나 순서대로 처리할 때 알맞아요.", "WITH UNIQUE | NON-UNIQUE KEY ..."],
      ["HASHED TABLE", "해시로만 관리해요. 키는 반드시 UNIQUE이고, 키 접근 시간이 줄 수와 거의 상관없어요. 전체 키로만 읽는 큰 테이블에 알맞아요.", "WITH UNIQUE KEY ..."]
    ], ["종류", "특징", "키"]]
  ],
  n: [
    "STANDARD 테이블을 다 채운 뒤 정렬하고 BINARY SEARCH로 읽으면 키 접근 비용이 로그 수준으로 줄어요. 하지만 보통은 SORTED나 보조 키를 쓰는 편이 깔끔해요.",
    "SORTED 테이블에는 정렬을 깨는 APPEND·인덱스 INSERT를 하면 실행 오류가 나요.",
    "HASHED 테이블에서 키 일부만으로 찾으면 전체를 훑어봐요."
  ],
  src: [
    "abendobj_itab.htm",
    "abenitab_data_type.htm",
    "abenitab_access.htm"
  ]
},
"기본 테이블 키 (primary_key, 표준 키, 빈 키)": {
  lvl: "기본", pre: [],
  p: ["기본 키 컴포넌트는 TYPES, DATA 등의 UNIQUE|NON-UNIQUE KEY로 정해요. 처리 문장(READ TABLE ... WITH TABLE KEY 등)은 보조 키를 적지 않으면 기본 키를 암시적으로 써요. 다만 테이블 식에서 기본 키를 쓰려면 KEY primary_key(또는 별칭)를 직접 적어야 해요.", "기본 키로 접근하는 속도는 키가 아니라 테이블 종류가 정해요. SORTED·HASHED는 최적화되고, STANDARD는 줄을 하나씩 훑어요.", "표준 키(DEFAULT KEY): 구조체 줄이면 글자형·바이트형 기본 컴포넌트 전부(하위 구조체는 풀어서)가 키예요. 그런 컴포넌트가 없으면 STANDARD 테이블에서는 빈 키가 돼요. 구조체가 아닌 줄이면 줄 전체가 키예요(줄이 테이블이면 빈 키).", "빈 키(EMPTY KEY): STANDARD 테이블에서만 가능해요. 키 순서가 없는 배열처럼 쓸 때 알맞아요. 명시적으로 WITH EMPTY KEY를 쓰거나, SELECT ... INTO TABLE @DATA(itab)처럼 인라인 선언하거나, 표준 키에 해당 컴포넌트가 없을 때 생겨요."],
  g: [
    ["기본 키 정하는 법", [
      ["WITH UNIQUE KEY c1 c2", "고유 기본 키 (SORTED, HASHED)", "HASHED TABLE OF scarr WITH UNIQUE KEY carrid"],
      ["WITH NON-UNIQUE KEY c1 c2", "고유하지 않은 기본 키 (STANDARD, SORTED)", ""],
      ["WITH ... KEY primary_key [ALIAS a] COMPONENTS c1", "기본 키 이름을 명시하고 별칭을 줄 수 있어요.", ""],
      ["WITH ... KEY table_line", "줄 전체가 키예요.", "TABLE OF string WITH UNIQUE KEY table_line"],
      ["WITH DEFAULT KEY", "표준 키", ""],
      ["WITH EMPTY KEY", "빈 키 (STANDARD 전용)", ""]
    ], ["모양", "의미", "예"]]
  ],
  n: [
    "표준 키는 숫자 필드를 빼고 글자 필드를 모두 포함해 의도치 않게 길어지기 쉬워요. 키가 필요하면 직접 적고, 필요 없으면 EMPTY KEY를 쓰는 게 좋아요.",
    "빈 키 테이블에 SORT itab(키 없이), READ TABLE ... WITH TABLE KEY, DELETE ADJACENT DUPLICATES(COMPARING 없이)처럼 기본 키에 기대는 문장을 쓰면 의도와 다르게 동작해요. 예: 키 없는 SORT는 아무것도 하지 않아요.",
    "SORTED·HASHED 키는 기본이든 보조든 비어 있을 수 없어요.",
    "나머지 옵션과 주의는 [[기본 테이블 키 (primary_key, 표준 키, 빈 키), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenitab_key.htm",
    "abenitab_standard_key.htm",
    "abenitab_empty_key.htm"
  ]
},
"보조 테이블 키 (secondary key)": {
  lvl: "심화", pre: [],
  p: ["보조 키는 UNIQUE|NON-UNIQUE SORTED KEY 이름 COMPONENTS ... 또는 UNIQUE HASHED KEY 이름 COMPONENTS ...로 정의해요. 정렬 보조 키마다 보조 인덱스가 하나씩 생겨요.", "쓰는 곳: 키 접근은 WITH [TABLE] KEY 키이름, 인덱스 접근은 USING KEY 키이름, 테이블 식은 itab[ KEY 키이름 ... ]이에요. 보조 키는 이름을 적어야만 쓰이고, 저절로 고르지 않아요.", "갱신: 줄을 넣거나 지우면 UNIQUE 보조 키는 바로 갱신돼요(direct update). NON-UNIQUE 보조 키는 다음에 그 키를 직접 쓸 때 갱신돼요(lazy update). 고유성이 깨지면 잡을 수 있는 예외나 실행 오류가 나요.", "기존 줄의 키 필드를 필드 심볼이나 참조로 바꾸면 보조 키 관리는 다음 사용 때 갱신돼요."],
  g: [
    ["선언과 사용", [
      ["WITH UNIQUE HASHED KEY k COMPONENTS c1", "해시 보조 키 (항상 UNIQUE)", ""],
      ["WITH UNIQUE SORTED KEY k COMPONENTS c1", "고유 정렬 보조 키", ""],
      ["WITH NON-UNIQUE SORTED KEY k COMPONENTS c1", "고유하지 않은 정렬 보조 키", ""],
      ["READ TABLE itab WITH KEY k COMPONENTS c1 = v", "보조 키로 한 줄 읽기", ""],
      ["LOOP AT itab ... USING KEY k", "보조 키 순서·인덱스로 반복", ""],
      ["itab[ KEY k c1 = v ]", "테이블 식에서 보조 키 사용", ""]
    ], ["모양", "의미", "비고"]],
    ["쓰기 좋은 경우·주의", [
      ["좋은 경우", "한 번 크게 만들고 거의 바꾸지 않으면서 여러 기준으로 자주 읽는 큰 테이블이에요.", ""],
      ["해시 보조 키", "컴포넌트를 너무 많이 넣지 않아요. 많으면 정렬 키가 나아요.", ""],
      ["STANDARD + 보조 키로 DELETE", "보조 키로 지워도 기본 인덱스 항목을 순서대로 찾아야 해서 최적화되지 않아요.", ""],
      ["작은 테이블", "특정 컴포넌트의 고유성을 보장하려고 쓸 수는 있어요.", ""]
    ], ["항목", "설명", "비고"]]
  ],
  n: [
    "보조 키가 있는 테이블은 몇몇 위치에서 못 써요. SUBMIT WITH의 rspar·range_tab, FIND/REPLACE IN TABLE, SPLIT INTO TABLE, 동적 SQL 조각(SELECT 목록, WHERE 등)에는 보조 키 없는 STANDARD 테이블만 돼요. RFC의 TABLES 파라미터에도 보조 키가 없어야 해요.",
    "보조 키 관리 비용이 있으니, 자주 바뀌는 테이블에는 신중하게 써요.",
    "나머지 옵션과 주의는 [[보조 테이블 키 (secondary key), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenitab_key_secondary_update.htm",
    "abenitab_key_secondary_usage.htm",
    "abenitab_key_secondary_restrict.htm"
  ]
},
"키 중복 처리 (unique·non-unique)": {
  lvl: "기본", pre: [],
  p: ["고유 키에서 중복이 생기려 하면 먼저 기본 키를 검사하고, 다음에 고유 보조 키를 검사해요.", "고유하지 않은 정렬 키에서는 중복 줄의 순서가 정해져 있어요. 한 줄씩 키로 넣으면(INSERT ... INTO TABLE, 보조 키의 lazy update) 나중에 넣은 줄이 기존 중복 줄들 앞에 놓여요. 묶음 작업(테이블 대입, INSERT LINES OF)은 원본의 순서를 유지해요."],
  g: [
    ["고유 기본 키에 중복을 넣으려 할 때", [
      ["INSERT wa INTO TABLE itab", "넣지 않고 sy-subrc = 4예요. 중복 거르기에 자주 써요.", ""],
      ["INSERT ... INDEX, APPEND", "실행 오류 ITAB_DUPLICATE_KEY", ""],
      ["INSERT LINES OF, COLLECT", "실행 오류 ITAB_DUPLICATE_KEY", ""],
      ["=, IMPORT 같은 묶음 작업", "실행 오류 ITAB_DUPLICATE_KEY", ""],
      ["고유 보조 키 위반 (한 줄 넣기)", "INSERT, APPEND 한 줄 작업이면 잡을 수 있는 예외 CX_SY_ITAB_DUPLICATE_KEY", ""],
      ["고유 보조 키 위반 (묶음 작업)", "실행 오류 ITAB_DUPLICATE_KEY", ""]
    ], ["작업", "결과", "비고"]]
  ],
  src: [
    "abenitab_key_secondary_duplicates.htm"
  ]
},
"인터널 테이블 메모리 (INITIAL SIZE, 줄 관리 비용)": {
  lvl: "심화", pre: [],
  p: ["초기 메모리 요구량은 테이블 타입의 속성이지만 기술 속성은 아니라서 호환성에 영향을 주지 않아요.", "첫 블록은 줄을 넣기 전에 잡혀요. 부족하면 두 배씩 늘리는 방식으로 블록을 더 잡다가, 어느 한계를 넘으면 8~16KB 고정 크기 블록으로 받아요.", "CLEAR로 테이블을 비워도 초기 메모리는 돌려주지 않아요. 전부 돌려주려면 FREE를 써요."],
  g: [
    ["줄마다 드는 관리 메모리 (평균)", [
      ["테이블 인덱스", "줄당 약 6바이트. 논리 순서와 물리 순서가 같으면 0이에요.", "STANDARD, SORTED, 정렬 보조 키"],
      ["해시 관리", "줄당 약 18바이트. DELETE나 SORT를 한 뒤에는 약 30바이트예요.", "HASHED, 해시 보조 키"]
    ], ["관리 방식", "추가 메모리", "쓰는 곳"]]
  ],
  n: [
    "INITIAL SIZE는 보통 필요 없어요. 줄이 적은 중첩(테이블 안의 테이블) 테이블에서 메모리를 아낄 때만 의미가 있어요."
  ],
  src: [
    "abenitab_key_memory.htm"
  ]
},
"deep 데이터 객체 메모리 (공유·최대 크기)": {
  lvl: "심화", pre: [],
  p: ["flat 데이터 객체는 크기가 타입으로 정해진 정적 객체예요. deep 객체는 내부 참조를 품고, 그 참조가 가리키는 헤더와 실제 데이터(문자열, 테이블 본문, 하위 구조체, 익명 객체, 인스턴스)가 따로 있어요.", "deep 객체의 참조 자체는 8바이트예요. 동적 메모리를 아직 요청하지 않은 string·테이블·boxed 컴포넌트는 정확히 8바이트만 차지해요. 헤더는 대략 수십~150바이트 정도예요.", "공유: 참조 변수 대입은 참조만 복사해요. 같은 종류의 string끼리, 줄 타입에 테이블이 없는 같은 종류의 인터널 테이블끼리 대입하면 내용은 공유하고 관리 정보만 복사해요. 한쪽을 바꾸려 할 때 비로소 내용을 복사해요(copy-on-write).", "최대 크기: 문자열 자리 수와 테이블 줄 수는 내부적으로 4바이트 정수로 세서 2,147,483,647이 상한이에요. string과 HASHED 테이블은 한 번에 받을 수 있는 가장 큰 메모리 블록(최대 2GB, 보통 ztta/max_memreq_MB로 더 제한)에도 묶여요."],
  g: [
    ["deep 컴포넌트가 많은 복합 객체", [
      ["드문드문 채워짐", "deep 컴포넌트 대부분이 비어 있으면 각각 8바이트만 들어요. 문제 없어요.", ""],
      ["중복 내용이 많음", "같은 값을 대입해 만들면 공유 덕분에 메모리가 적게 들어요.", ""],
      ["작은 내용이 많음", "헤더 비용이 데이터보다 커질 수 있어요. 테이블 안의 아주 작은 테이블처럼요. 구조를 다시 생각해 봐요.", ""]
    ], ["경우", "설명", "비고"]]
  ],
  n: [
    "메모리 사용량은 디버거의 메모리 분석이나 메모리 인스펙터로 확인할 수 있어요."
  ],
  src: [
    "abenmemory_consumption_1.htm",
    "abenmemory_consumption_2.htm",
    "abenmemory_consumption_3.htm",
    "abenmemory_consumption_4.htm"
  ]
},
"유효 범위와 가시성 (지역·클래스·프로그램)": {
  lvl: "기본", pre: [],
  g: [
    ["선언 위치별 수명·가시성", [
      ["프로시저 안 (메서드, 함수 모듈, 서브루틴)", "호출할 때 만들어지고 끝나면 지워져요. 지역 데이터, 형식 파라미터, 컴파일 단위의 전역 데이터가 보여요. 메서드는 자기 클래스 컴포넌트도 봐요.", "METHOD ... DATA lv ... ENDMETHOD."],
      ["클래스 컴포넌트", "정적 속성은 내부 세션 동안, 인스턴스 속성은 객체가 사는 동안 살아요. 보이는 범위는 PUBLIC/PROTECTED/PRIVATE SECTION이 정해요.", "CLASS-DATA, DATA"],
      ["프로그램 전역 선언부", "프로그램이 내부 세션에 올라와 있는 동안 살아요. 그 프로그램 안 모든 곳(지역 클래스 포함)에서 보여요.", "DATA gv ..."]
    ], ["위치", "수명과 가시성", "예"]]
  ],
  n: [
    "지역 선언이 같은 이름의 전역 선언을 가려요. 프로시저 안에서는 지역 데이터 이름이 우선해요."
  ]
},
"절대 타입 이름 (\\TYPE=...)": {
  lvl: "심화", pre: [],
  g: [
    ["모양", [
      ["\\TYPE=name", "전역 타입 (DDIC, 타입 풀 등)", "\\TYPE=SFLIGHT"],
      ["\\CLASS=name / \\INTERFACE=name", "전역 클래스·인터페이스", "\\CLASS=CL_ABAP_TYPEDESCR"],
      ["\\CLASS=c\\TYPE=t", "전역 클래스 안의 타입", ""],
      ["\\PROGRAM=p\\TYPE=t", "프로그램 전역 타입", ""],
      ["\\PROGRAM=p\\CLASS=c\\TYPE=t", "지역 클래스 안의 타입", ""],
      ["\\CLASS=c\\METHOD=m\\TYPE=t", "메서드 안의 지역 타입", ""]
    ]]
  ],
  n: [
    "RTTS의 ABSOLUTE_NAME 속성이 이 모양의 이름을 돌려줘요.",
    "이름은 대문자로 적어요. 동적 타입 지정 위치에서 상대 이름 대신 써서 가려진 타입을 정확히 고를 수 있어요.",
    "나머지 옵션과 주의는 [[절대 타입 이름 (\\TYPE=...), 세부]]에 모아 뒀어요."
  ]
},
"타입 호환성 (기술 속성)": {
  lvl: "심화", pre: ["대입 변환 규칙 (기본 타입)", "업캐스트·다운캐스트 (=, ?=)"],
  p: ["참조 타입을 뺀 데이터 타입의 호환성은 기술 속성만으로 정해져요. 이름이 달라도 기술 속성이 같으면 호환돼요.", "참조 변수는 정적 타입 말고 동적 타입도 있으므로, 대입 가능성은 [[업캐스트·다운캐스트 (=, ?=)]] 규칙(대입 가능성, convertibility)으로 따로 판단해요."],
  g: [
    ["기술 속성 (모두 같아야 호환)", [
      ["기본 타입", "내장 타입, 길이, 소수 자리가 같아야 해요.", "p LENGTH 8 DECIMALS 2 ↔ 같은 정의"],
      ["구조체", "컴포넌트 수, 순서, 각 컴포넌트의 기술 속성이 같아야 해요. 이름은 상관없어요.", ""],
      ["테이블", "줄 타입, 테이블 종류, 기본 키가 같아야 해요. 보조 키와 INITIAL SIZE는 영향을 주지 않아요.", ""],
      ["열거형", "같은 열거형 타입이어야 해요.", ""]
    ], ["종류", "조건", "예"]]
  ],
  n: [
    "호환되지 않아도 변환 규칙이 있으면 대입할 수 있어요. [[대입 변환 규칙 (기본 타입)]] 참고."
  ]
}
});
