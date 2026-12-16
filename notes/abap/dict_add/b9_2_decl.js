// ===== 원본 전체 묶음 9: 옛 문법 (2) 옛 선언 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
{
const H9 = ['옛 형태', '설명', '지금 쓰는 형태'];
D.push(
["TYPES, DATA 암묵적 타입 (옛 짧은 형태)","abaptypes_implicit.htm","d",1,"타입이나 길이를 생략하거나 dtype(len) 괄호 길이로 쓰던 옛 선언이에요. TYPE을 안 쓰면 c, 길이를 안 쓰면 그 타입의 기본 길이(p는 소수 자리 없음)가 돼요. 클래스와 인터페이스 안에서는 금지예요. d, f, i, t에 길이를 쓰는 것도 무시되고 경고가 나요.","TYPES: t1,           \" c 1글자\n       t2(5),        \" c 5글자\n       t3 TYPE p.    \" 기본 길이 p\nDATA: f1(8) TYPE d,  \" 길이 8은 무시돼요\n      f2(4) TYPE i.  \" 길이 4는 무시돼요","TYPES t1 TYPE c LENGTH 1.\nTYPES t3 TYPE p LENGTH 8 DECIMALS 0.\nDATA f1 TYPE d.\nDATA f2 TYPE i."],
["익명 컴포넌트 (구조체 안 리터럴·space)","abenanonymous_components.htm","d",1,"DATA, CONSTANTS, STATICS로 구조체를 선언할 때 컴포넌트 이름 대신 텍스트 리터럴이나 space(길이 지정 가능)를 쓰면 이름 없는 텍스트 필드가 그 자리에 생겨요. 리터럴이면 초기값과 길이는 리터럴 내용으로 정해지고, space이면 공백으로 채운 필드가 돼요. 이름이 없어서 구조체 이름과 오프셋/길이로만 접근할 수 있어요. 클래스·인터페이스 안에서는 금지예요.","DATA: BEGIN OF gs_line,\n        carrid TYPE c LENGTH 3,\n        '-',\n        space(2),\n        connid TYPE n LENGTH 4,\n      END OF gs_line.","이름 있는 컴포넌트로 바꿔요: filler1 TYPE c LENGTH 1 VALUE '-', filler2 TYPE c LENGTH 2. 이름이 있으면 직접 접근도 되고 채움 필드 역할도 그대로 해요."],
["TYPES, CLIENT SPECIFIED","abaptypes_client_specified.htm","d",1,"CDS 엔티티의 모든 컴포넌트 앞에 클라이언트 컬럼 하나를 더한 구조 타입을 만드는 옛 선언이에요. CLIENT SPECIFIED가 붙은 SELECT(암묵적 클라이언트 처리 끄기)의 결과 영역으로 쓰던 타입이에요.","TYPES ty_carr_clnt TYPE zi_carrier CLIENT SPECIFIED mandt.\nDATA gt_carr TYPE STANDARD TABLE OF ty_carr_clnt WITH EMPTY KEY.\nSELECT * FROM zi_carrier CLIENT SPECIFIED INTO TABLE @gt_carr.","클라이언트 전환은 USING CLIENT / USING ALL CLIENTS로 하고, 구조 타입은 TYPES ty TYPE zi_carrier 처럼 CLIENT SPECIFIED 없이 정의해요."],
["CLASS ... DEFINITION LOAD, INTERFACE ... LOAD","abapclass_interface_load.htm","oo",1,"전역 클래스·인터페이스를 미리 로드하라고 컴파일러에 알리던 옛 문장이에요. 지금 ABAP 컴파일러는 이 문장을 무시해요. 클래스나 인터페이스는 컴포넌트에 처음 접근할 때 자동으로 로드돼요.","CLASS cl_gui_cfw DEFINITION LOAD.\nINTERFACE if_ixml_node LOAD.","그냥 지워요. 상호 참조 때문에 필요한 경우는 CLASS ... DEFINITION DEFERRED를 써요."],
["인터페이스 작업 영역 (옛)","abeninterface_areas_obsolete.htm","d",1,"프로그램 그룹마다 하나만 만들어져서 주 프로그램과 거기서 로드한 프로그램이 함께 쓰는 전역 작업 영역이에요(TABLES, NODES, DATA ... COMMON PART). 프로그램 그룹이 사용자 동작·필드 값에 따라 달라질 수 있어서 오류가 나기 쉬워요. 지금도 쓸 수 있는 건 TABLES로 선언한 테이블 작업 영역뿐이고, COMMON PART와 TABLES *는 완전히 옛 방식이에요. NODES는 논리적 데이터베이스를 쓰지 않으면 필요 없어요.","TABLES scarr.            \" 테이블 작업 영역 (인터페이스 작업 영역)\nSELECT SINGLE * FROM scarr.   \" 옛 짧은 SELECT가 scarr에 읽어 와요","DATA gs_scarr TYPE scarr. 처럼 직접 선언한 구조와 SELECT SINGLE ... INTO @gs_scarr를 써요. 선택 화면 때문에 TABLES가 필요한 옛 보고서는 읽을 줄만 알아 둬요."],
["TYPES, DATA ... TABLE LINE","abaptable_line.htm","it",1,"기본 키를 정할 때 의사 컴포넌트 table_line 대신 TABLE LINE이라고 쓰던 옛 표기예요. 클래스 밖에서만 가능하고 컴파일러가 오류로 취급해도 좋을 호환용이에요.","TYPES ty_itab TYPE SORTED TABLE OF i WITH UNIQUE KEY TABLE LINE.","TYPES ty_itab TYPE SORTED TABLE OF i WITH UNIQUE KEY table_line."],
["헤더 라인 (Header Line)","abenitab_header_line.htm","it",1,"인터널 테이블 이름이 하나인데 데이터 오브젝트가 둘인 구조예요. 테이블 본체(table body)와, 같은 이름의 줄 하나짜리 작업 영역인 헤더 라인이 함께 있어요. 많은 옛 문장이 작업 영역을 안 쓰면 헤더 라인을 암묵적으로 써요. 클래스 안에서는 못 쓰고, 구조체 컴포넌트나 다른 테이블의 줄로도 못 써요.","DATA itab TYPE STANDARD TABLE OF scarr WITH HEADER LINE.\n\nitab-carrid = 'LH'.\nAPPEND itab.            \" 헤더 라인을 테이블 본체에 추가\nCLEAR itab[].           \" []가 있어야 본체가 비워져요\nLOOP AT itab.\n  WRITE: / itab-carrid.\nENDLOOP.","DATA gt_scarr TYPE STANDARD TABLE OF scarr WITH EMPTY KEY.\nDATA gs_scarr TYPE scarr.\nAPPEND gs_scarr TO gt_scarr.\nCLEAR gt_scarr.\nLOOP AT gt_scarr INTO gs_scarr. ... ENDLOOP."],
["DATA BEGIN OF ... OCCURS","abapdata_begin_of_occurs.htm","it",1,"DATA BEGIN OF itab OCCURS n. ... DATA END OF itab. 로 구조체 줄 타입과 헤더 라인이 있는 표준 테이블을 한 번에 선언하던 가장 옛날 방식이에요. n은 처음 메모리 요구량이고 숫자 리터럴이나 상수여야 해요. 클래스 안에서는 금지고, 이 변형에서는 헤더 라인 생성을 끌 수 없어요.","DATA: BEGIN OF itab OCCURS 0,\n        carrid TYPE s_carr_id,\n        connid TYPE s_conn_id,\n      END OF itab.\nitab-carrid = 'LH'.\nAPPEND itab.","DATA: BEGIN OF gs_row,\n        carrid TYPE s_carr_id,\n        connid TYPE s_conn_id,\n      END OF gs_row.\nDATA gt_itab LIKE TABLE OF gs_row.\n* 또는 TYPES로 줄 타입을 만들고 TYPE STANDARD TABLE OF ... WITH EMPTY KEY"],
["FIELD-SYMBOLS, 옛 타이핑 (타입 생략, STRUCTURE)","abapfield-symbols_obsolete_typing.htm","d",1,"필드 심볼 선언의 옛 형태 두 가지예요. 타입을 안 쓰면 any로 암묵 타입되고 프로그램 컨텍스트를 로드할 때 상수 space가 연결돼서 선언 직후에도 IS ASSIGNED가 참이에요. STRUCTURE struc DEFAULT dobj는 구조체를 씌운(casting) 필드 심볼이고, dobj가 초기에 연결돼요. 클래스 안에서는 둘 다 금지예요.","FIELD-SYMBOLS <fs_any>.\nDATA gv_wa TYPE c LENGTH 512.\nFIELD-SYMBOLS <gs_scarr> STRUCTURE scarr DEFAULT gv_wa.\n<gs_scarr>-carrid = 'LH'.","FIELD-SYMBOLS <fs_any> TYPE any.\nFIELD-SYMBOLS <gs_scarr> TYPE scarr.\nASSIGN gv_wa TO <gs_scarr> CASTING."],
["LIKE (옛 DDIC 참조)","abenlike_obsolete.htm","d",1,"클래스 밖에서 LIKE로 DDIC의 평평한 구조와 그 컴포넌트까지 가리킬 수 있던 옛 방식이에요. TYPES, DATA 같은 선언문, 완전한 타이핑, PARAMETERS에서 쓸 수 있어요. 깊은 DDIC 구조의 평평한 컴포넌트는 가리킬 수 없어요. 같은 이름의 데이터 오브젝트가 지역에 있으면 DDIC 타입이 가려져요.","DATA gs_scarr LIKE scarr.\nDATA gv_id LIKE scarr-carrid.","DATA gs_scarr TYPE scarr.\nDATA gv_id TYPE scarr-carrid.\n* LIKE는 데이터 오브젝트를 가리킬 때만: DATA gs_copy LIKE gs_scarr."]
);

Object.assign(DETAIL, {
"TYPES, DATA 암묵적 타입 (옛 짧은 형태)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["암묵적 짧은 형태", [
      ["TYPES dtype", "TYPE 없이 쓰면 c 타입 길이 1이에요.", "TYPES dtype TYPE c LENGTH 1."],
      ["TYPES dtype(len)", "괄호 길이 표기로 c 타입이에요.", "TYPES dtype TYPE c LENGTH len."],
      ["TYPES dtype LENGTH len", "TYPE 없이 LENGTH만 쓰면 c로 간주해요.", "TYPE c를 같이 써요"],
      ["TYPES dtype TYPE c|n|p|x", "길이를 안 쓰면 그 타입의 기본 길이예요. p는 소수 자리가 없어요. 클래스·인터페이스 밖에서만 가능해요.", "LENGTH(와 p는 DECIMALS)를 모두 써요"],
      ["TYPES dtype(len) TYPE p / dtype TYPE p DECIMALS dec", "p 타입의 옛 길이·소수 자리 표기예요.", "TYPE p LENGTH len DECIMALS dec"],
      ["dtype(len) TYPE d|f|i|t", "길이는 무시되고 미리 정해진 길이만 쓸 수 있어요. 클래스·인터페이스에서는 문법 오류, 밖에서는 경고예요. 괄호 문법에서만 가능하고 LENGTH 옵션으로는 못 써요.", "길이 없이 TYPE d|f|i|t만"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "TYPES, DATA, STATICS, CONSTANTS 모두 같은 규칙이에요.",
    "읽기 쉽도록 옵션을 빠짐없이 쓰는 것이 좋다고 해요."
  ],
  src: [
    "abentypes_data_obsolete.htm",
    "abendeclaration_wrong_length.htm",
    "abenobsolete_declarations.htm"
  ]
},
"익명 컴포넌트 (구조체 안 리터럴·space)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["익명 컴포넌트 규칙", [
      ["구조체 안 텍스트 리터럴", "이름 없는 텍스트 필드가 그 자리에 생겨요. 초기값은 리터럴 내용이고 길이도 내용에 따라 정해져요.", "이름 있는 컴포넌트 TYPE c LENGTH n VALUE '...'"],
      ["구조체 안 space 또는 space(len)", "공백으로 채워진 텍스트 필드가 생겨요. 이름이 space인 컴포넌트가 생기는 게 아니에요.", "이름 있는 filler 컴포넌트"],
      ["접근 방법", "구조체 이름과 오프셋/길이로만 접근해요(예: gs_line+3(1)).", "이름으로 직접 접근"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "DATA, CONSTANTS, STATICS의 구조체 선언에서만 가능하고 클래스·인터페이스에서는 금지예요."
  ],
  src: [

  ]
},
"TYPES, CLIENT SPECIFIED": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["CLIENT SPECIFIED 타입", [
      ["TYPES dtype TYPE cds_entity CLIENT SPECIFIED clnt.", "CDS 엔티티의 모든 컴포넌트 앞에 클라이언트 컬럼 clnt(클라이언트 컬럼 타입)가 하나 더 붙은 구조 타입을 만들어요.", "TYPES dtype TYPE cds_entity."],
      ["cds_entity로 쓸 수 있는 것", "추상(abstract)이 아닌 CDS 엔티티: CDS view entity, CDS DDIC 기반 뷰(옛), CDS table function, CDS hierarchy.", ""],
      ["clnt", "이름 규칙에 맞는 아무 이름이나 돼요. 데이터 소스의 실제 클라이언트 컬럼 이름과는 상관이 없어요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "클라이언트 의존 CDS table function에 쓰면 AMDP 함수 구현의 반환 줄 구조와 같은 타입이 나와요. 하지만 AMDP 함수 구현은 일반 함수 메서드처럼 호출하지 못하므로 ABAP 프로그램에서는 이 타입이 필요 없어요.",
    "암묵적 클라이언트 처리는 끄지 않고 필요하면 USING 옵션으로 클라이언트를 바꿔요. 그래서 TYPES의 CLIENT SPECIFIED도 옛 방식이 되었어요."
  ],
  src: [

  ]
},
"CLASS ... DEFINITION LOAD, INTERFACE ... LOAD": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["LOAD 변형", [
      ["CLASS class DEFINITION LOAD.", "클래스를 미리 로드하라는 문장이에요. 컴파일러가 무시해요.", "지워요"],
      ["INTERFACE intf LOAD.", "인터페이스를 미리 로드하라는 문장이에요. 컴파일러가 무시해요.", "지워요"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "예전에는 전역 클래스·인터페이스에 순환 접근이 있어서 컴파일이 실패할 때만 필요했어요. 지금은 그런 순환이 피해지고 컴포넌트에 처음 접근할 때 자동 로드돼요.",
    "이 변형은 CLASS·INTERFACE 문에 정의된 문맥 말고 다른 곳에서도 쓸 수 있었어요."
  ],
  src: [
    "abenaddress_obsolet.htm"
  ]
},
"인터페이스 작업 영역 (옛)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["인터페이스 작업 영역 종류", [
      ["TABLES dbtab", "DB 테이블·뷰·구조와 같은 구조의 전역 작업 영역을 만들어요. 여전히 특별한 용도(옛 선택 화면, 다이나프로 필드 연결)에서 쓰여요.", "DATA wa TYPE dbtab."],
      ["TABLES *dbtab", "같은 구조의 작업 영역을 하나 더 만드는 완전히 옛 방식이에요.", "필요한 만큼 DATA로 선언"],
      ["DATA ... COMMON PART", "프로그램 그룹 사이에서 공유되는 공통 데이터 영역이에요. 완전히 옛 방식이에요.", "클래스 속성이나 공유 오브젝트"],
      ["NODES", "논리적 데이터베이스와 보고서 사이의 인터페이스 작업 영역이에요. LDB를 안 쓰면 필요 없어요.", "ABAP SQL"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "프로그램 그룹에 한 번만 만들어져서 로드된 프로그램끼리 함께 쓰므로 어떤 프로그램이 같은 그룹인지에 따라 동작이 달라지고, 유지 보수도 어려워요."
  ],
  src: [

  ]
},
"TYPES, DATA ... TABLE LINE": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["TABLE LINE", [
      ["WITH ... KEY TABLE LINE", "클래스 밖의 TYPES, DATA 등에서 table_line 대신 쓸 수 있는 옛 표기예요.", "WITH ... KEY table_line"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "컴파일러가 오류로 취급하게 해도 좋을 만큼 호환성 때문에만 남은 표기예요."
  ],
  src: [

  ]
},
"헤더 라인 (Header Line)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  p: ["헤더 라인은 인터널 테이블과 이름이 같고 줄 타입이 같은 작업 영역이에요. 그래서 한 프로그램에 같은 이름의 데이터 오브젝트가 둘 있어요. 이름만 쓰면 문장과 오퍼랜드 위치에 따라 헤더 라인이거나 테이블 본체예요. 헤더 라인을 쓰는 이유가 따로 없고 성능 이점도 없어요.", "본체만 가리키려면 이름 뒤에 [ ]를 붙여요(itab[]). 헤더 라인이 없는 테이블은 [ ]를 안 붙여도 늘 본체예요. 문법 검사가 [ ]를 붙이라고 강제하는 위치도 많아요. 아주 옛 프로그램에서는 [ ] 대신 의사 컴포넌트 *sys*를 쓰기도 했어요."],
  g: [
    ["헤더 라인이 생기는 경우", [
      ["DATA ... WITH HEADER LINE", "DATA TABLE OF, DATA RANGE OF에서 만들어요. 테이블 타입의 줄이 테이블 같은 타입이면 안 되지만, 테이블 같은 컴포넌트를 가진 구조 줄은 괜찮아요.", "별도 작업 영역 DATA wa TYPE ..."],
      ["DATA BEGIN OF ... OCCURS", "구조체 표준 테이블과 헤더 라인을 같이 만들어요.", "DATA lt LIKE TABLE OF wa."],
      ["RANGES", "범위 테이블과 헤더 라인을 만들어요.", "DATA r TYPE RANGE OF ..."],
      ["SELECT-OPTIONS", "선택 테이블(헤더 라인 있음)을 만들어요.", "선택 테이블은 헤더 라인을 쓰지 말고 별도 작업 영역을 써요"],
      ["TABLES 매개변수 (함수 모듈·서브루틴)", "넘기는 테이블에 헤더 라인이 없으면 빈 헤더 라인이 만들어져요.", "CHANGING 매개변수"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]],
    ["이름만 썼을 때 본체를 가리키는 위치", [
      ["인터널 테이블 처리 문장에서 처리할 테이블을 쓰는 자리", "예: LOOP AT itab, SORT itab, DELETE itab.", ""],
      ["테이블을 받는 식 안", "FOR ... IN itab, 테이블 식, SPLIT ... INTO TABLE, CONCATENATE LINES OF, SELECT ... INTO TABLE, READ REPORT ... INTO.", ""],
      ["그 밖에 본체", "EXPORT/IMPORT 데이터 클러스터, FREE, 옛 SEARCH, ABAP SQL 동적 토큰(DB 테이블 제외).", ""],
      ["그 밖의 위치", "대부분 헤더 라인이에요.", "itab[]로 본체를 분명히 가리켜요"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "LIKE로 헤더 라인 있는 테이블을 가리키면 헤더 라인 자체(itab)나 본체(itab[]) 중 하나만 가리켜요. 헤더 라인 포함 전체 테이블은 가리킬 수 없어요.",
    "필드 심볼, 포매 매개변수(TABLES 제외), 데이터 참조는 본체나 헤더 라인 중 하나만 가리켜서 모호하지 않아요. 헤더 라인 있는 테이블을 TABLES 매개변수에 넘기면 본체와 헤더 라인이 모두 넘어가요.",
    "RTTS는 헤더 라인을 지원하지 않아요. 타입 설명 오브젝트는 본체나 헤더 라인 중 한쪽만 설명해요. CREATE DATA로는 헤더 라인 있는 테이블을 만들 수 없어요.",
    "나머지 옵션과 주의는 [[헤더 라인 (Header Line), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abapdata_header_line.htm",
    "abenitab_declare_obsolete.htm"
  ]
},
"DATA BEGIN OF ... OCCURS": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["문장 모양", [
      ["DATA BEGIN OF itab OCCURS n. ... DATA END OF itab.", "구조체 줄 타입의 표준 테이블 itab과 헤더 라인을 선언해요. 사이 선언이 줄 타입의 컴포넌트예요. n은 숫자 리터럴이나 숫자 상수로 처음 메모리 요구량을 정해요.", "DATA BEGIN OF wa. ... DATA END OF wa. DATA itab LIKE TABLE OF wa."],
      ["... VALID BETWEEN intlim1 AND intlim2", "DATA END OF에 붙여요. 옛 PROVIDE 문장이 간격 한계로 쓸 컬럼(d, i, n, t 타입)을 정해요.", "PROVIDE 자체를 쓰지 않아요"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "이 문장 묶음이 인터널 테이블의 가장 오래된 선언 형태예요. 줄이 열(컬럼)로 이루어진 진짜 테이블이었어요.",
    "대체 코드에서 헤더 라인 역할은 작업 영역 wa가 맡아요. LIKE TABLE OF wa는 테이블 타입과 키를 기본값으로 채운 짧은 선언이에요.",
    "이 형태는 클래스 안에서 금지고, 헤더 라인을 끌 수 없어요. 새로 쓰면 안 돼요."
  ],
  src: [

  ]
},
"FIELD-SYMBOLS, 옛 타이핑 (타입 생략, STRUCTURE)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["옛 타이핑", [
      ["FIELD-SYMBOLS <fs>.  (타입 없음)", "완전 generic 타입 any로 암묵 타입돼요. 컨텍스트를 로드할 때 상수 space가 연결돼서 초기 상태가 아니고, IS ASSIGNED가 참이에요.", "FIELD-SYMBOLS <fs> TYPE any."],
      ["STRUCTURE struc DEFAULT dobj", "struc(프로그램 지역 구조 데이터 오브젝트나 DDIC의 평평한 구조)를 필드 심볼에 씌워요. 타입이 완전히 정해진 것처럼 기술 속성을 물려받아요. dobj는 처음에 연결되는 데이터 오브젝트예요.", "FIELD-SYMBOLS <fs> TYPE struc. ASSIGN dobj TO <fs> CASTING."]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "STRUCTURE에 연결하는 데이터 오브젝트는 길이가 구조 이상이어야 해요. 구조체면 앞부분의 조각 모양이 맞아야 하고, 기본 필드면 문자형·평평해야 해요. ASSIGN으로 연결할 때도 같아요.",
    "STRUCTURE 필드 심볼은 타입 지정 필드 심볼과 구조 casting 도구를 섞은 모양이에요. 타입은 TYPE이나 LIKE로 정하고 casting은 ASSIGN ... CASTING으로 해요."
  ],
  src: [
    "abenfield_symbols_obsolete.htm"
  ]
},
"LIKE (옛 DDIC 참조)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["LIKE가 DDIC를 가리키는 옛 쓰임", [
      ["DATA wa LIKE scarr.", "클래스 밖에서 DDIC의 평평한 구조를 가리켜요.", "DATA wa TYPE scarr."],
      ["DATA f LIKE scarr-carrid.", "DDIC 구조의 컴포넌트를 가리켜요.", "DATA f TYPE scarr-carrid."],
      ["PARAMETERS p LIKE ...", "선택 화면 매개변수의 타입을 LIKE로 정해요.", "PARAMETERS p TYPE ..."],
      ["CDS 엔티티, CDS가 관리하는 DDIC 뷰", "LIKE로 가리킬 수 없어요.", "TYPE을 써요"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "LIKE는 데이터 오브젝트를 가리킬 때만 써요. 데이터 타입을 가리킬 때는 항상 TYPE이에요."
  ],
  src: [
    "abenobsolete_typing.htm"
  ]
}
});
}
