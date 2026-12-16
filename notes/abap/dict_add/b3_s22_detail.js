// ===== 묶음 22: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["DDIC: Global Temporary Table (GTT), 세부","abenddic_database_tables_gtt.htm","ddic",0,"DDIC: Global Temporary Table (GTT)의 나머지 옵션과 주의를 모아 둬요.","",""],
["DDIC DDL: DEFINE TABLE, 세부","abenddicddl_define_table.htm","ddic",0,"DDIC DDL: DEFINE TABLE의 나머지 옵션과 주의를 모아 둬요.","",""],
["DDIC: Built-in 함수 (SQL·특수 함수), 세부","abenddic_builtin_functions.htm","ddic",0,"DDIC: Built-in 함수 (SQL·특수 함수)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: ABAP CDS 개요, 세부","abencds.htm","cds",0,"CDS: ABAP CDS 개요의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: 일반 문법 규칙, 세부","abencds_general_syntax_rules.htm","cds",0,"CDS: 일반 문법 규칙의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: 데이터 타입 (DDIC Built-in 타입 표기), 세부","abencds_overview_builtin_types.htm","cds",0,"CDS: 데이터 타입 (DDIC Built-in 타입 표기)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: NULL 값, 세부","abencds_null_values.htm","cds",0,"CDS: NULL 값의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: 어노테이션 문법 (@Anno), 세부","abencds_annotations_syntax.htm","cds",0,"CDS: 어노테이션 문법 (@Anno)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: ABAP 어노테이션 목록 (AbapCatalog, AccessControl, Semantics ...), 세부","abencds_annotations_abap_tables.htm","cds",0,"CDS: ABAP 어노테이션 목록 (AbapCatalog, AccessControl, Semantics ...)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: DEFINE VIEW ENTITY, 세부","abencds_define_view_entity.htm","cds",0,"CDS: DEFINE VIEW ENTITY의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: ASSOCIATION (View Entity), 세부","abencds_simple_association_v2.htm","cds",0,"CDS: ASSOCIATION (View Entity)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: COMPOSITION, ASSOCIATION TO PARENT, 세부","abencds_composition_v2.htm","cds",0,"CDS: COMPOSITION, ASSOCIATION TO PARENT의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: 선택 목록 (element, KEY, AS), 세부","abencds_select_list_entry_v2.htm","cds",0,"CDS: 선택 목록 (element, KEY, AS)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: WHERE, GROUP BY, HAVING (View Entity), 세부","abencds_select_clauses_v2.htm","cds",0,"CDS: WHERE, GROUP BY, HAVING (View Entity)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: 피연산자 (리터럴, 필드, 열거 상수), 세부","abencds_operands_v2.htm","cds",0,"CDS: 피연산자 (리터럴, 필드, 열거 상수)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: 세션 변수 ($session), 세부","abencds_session_variable_v2.htm","cds",0,"CDS: 세션 변수 ($session)의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"DDIC: Global Temporary Table (GTT), 세부": {
  lvl: "심화", pre: ["DDIC: Global Temporary Table (GTT)"],
  g: [
    ["GTT에서 정해진 설정 (이어서)", [
      ["Key Field", "15개까지", ""]
    ], ["항목", "값", "예"]]
  ]
},
"DDIC DDL: DEFINE TABLE, 세부": {
  lvl: "심화", pre: ["DDIC DDL: DEFINE TABLE"],
  g: [
    ["Foreign Key 애너테이션 (foreign_key_annos)", [
      ["@AbapCatalog.foreignKey.label", "FK 짧은 설명", ""],
      ["@AbapCatalog.foreignKey.keyType", "#NON_KEY, #KEY, #TEXT_KEY", "#KEY"],
      ["@AbapCatalog.foreignKey.screenCheck", "true / false (화면 입력 검사)", "true"],
      ["@AbapCatalog.foreignKey.messageClass / messageNumber", "입력 검사 메시지", ""]
    ], ["애너테이션", "하는 일", "예"]],
    ["Geodata (geo_annos)", [
      ["@AbapCatalog.geo.spatialRefSystem : 'id'", "GEOM_EWKB 필드의 Spatial Reference System ID. 없으면 0. 활성화 뒤에는 못 바꿔요", "'4326'"]
    ], ["애너테이션", "하는 일", "예"]]
  ]
},
"DDIC: Built-in 함수 (SQL·특수 함수), 세부": {
  lvl: "심화", pre: ["DDIC: Built-in 함수 (SQL·특수 함수)"],
  g: [
    ["변환 함수", [
      ["BINTOHEX, HEXTOBIN", "RAW ↔ CHAR(NUMC)", ""],
      ["CURRENCY_CONVERSION, UNIT_CONVERSION", "통화·단위 변환", ""],
      ["TO_BLOB, TO_CLOB, AS_GEO_JSON", "RAW → RAWSTRING, SSTRING → STRING, GEOM_EWKB → JSON (ABAP SQL만)", ""],
      ["FLTP_TO_DEC", "FLTP → packed (CDS만)", ""],
      ["DECIMAL_SHIFT", "통화에 맞춰 소수점 이동 (DDIC-based View만)", ""],
      ["CURR_TO_DECFLOAT_AMOUNT, GET_NUMERIC_VALUE", "금액·수량 → DECFLOAT34 (View Entity만)", ""]
    ], ["함수", "하는 일", "예"]],
    ["날짜·시간 함수", [
      ["DATS_ADD_DAYS, DATS_ADD_MONTHS, DATS_DAYS_BETWEEN, DATS_IS_VALID", "DATS 날짜 계산·검사", "DATS_ADD_DAYS( fldate, 7, 'INITIAL' )"],
      ["DATN_ADD_DAYS, DATN_ADD_MONTHS, DATN_DAYS_BETWEEN", "DATN 날짜 계산", ""],
      ["DATS_TO_DATN, DATS_FROM_DATN, TIMS_TO_TIMN, TIMS_FROM_TIMN, TIMS_IS_VALID", "글자형 ↔ DB 날짜·시각 변환, 검사", ""],
      ["TSTMP_... (ADD_SECONDS, SECONDS_BETWEEN, TO_DATS, TO_TIMS, TO_DST, IS_VALID, CURRENT_UTCTIMESTAMP), DATS_TIMS_TO_TSTMP", "packed 타임스탬프 계산·변환", ""],
      ["UTCL_CURRENT, UTCL_ADD_SECONDS, UTCL_SECONDS_BETWEEN, TSTMPL_TO_UTCL, TSTMPL_FROM_UTCL", "UTCLONG 타임스탬프", ""],
      ["ABAP_SYSTEM_TIMEZONE, ABAP_USER_TIMEZONE", "시스템·사용자 시간대", ""]
    ], ["함수", "하는 일", "예"]],
    ["날짜·시간 함수 (이어서)", [
      ["ADD_DAYS, ADD_MONTHS, DAYS_BETWEEN, EXTRACT_YEAR ~ EXTRACT_SECOND, DAYNAME, MONTHNAME, WEEKDAY, IS_VALID", "일반 날짜 함수 (ABAP SQL만)", "EXTRACT_YEAR( fldate )"]
    ], ["함수", "하는 일", "예"]]
  ]
},
"CDS: ABAP CDS 개요, 세부": {
  lvl: "심화", pre: ["CDS: ABAP CDS 개요"],
  g: [
    ["CDS Entity 종류 (DDL) (이어서)", [
      ["DDIC-based View (Obsolete)", "옛 CDS 뷰. DDIC View를 함께 만들어요.", "define view (쓰지 말 것)"]
    ], ["종류", "설명", "문법"]]
  ]
},
"CDS: 일반 문법 규칙, 세부": {
  lvl: "심화", pre: ["CDS: 일반 문법 규칙"],
  g: [
    ["규칙 (이어서)", [
      ["타입 리터럴", "View Entity와 Hierarchy에서 abap.타입'값' 모양으로 써요.", "abap.dats'20260101'"],
      ["이스케이프", "작은따옴표는 '' 로, 역슬래시는 \\\\ 로 써요. DDIC-based View는 역슬래시 이스케이프가 안 돼요.", "'It''s'"],
      ["주석", "// 는 줄 끝까지, /* */ 는 줄 안이나 여러 줄", ""],
      ["구분자", "문장 끝에 세미콜론(;)을 쓸 수 있고, 꼭 필요한 곳도 있어요.", ""]
    ], ["대상", "규칙", "예"]]
  ]
},
"CDS: 데이터 타입 (DDIC Built-in 타입 표기), 세부": {
  lvl: "심화", pre: ["CDS: 데이터 타입 (DDIC Built-in 타입 표기)"],
  g: [
    ["CDS 표기와 쓸 수 있는 곳 (이어서)", [
      ["abap.string, abap.rawstring, abap.geom_ewkb", "요소 타이핑만 돼요(파라미터·CAST 불가).", ""],
      ["abap.accp(6)", "Table Function 요소에만 써요. 오래된 타입이에요.", ""]
    ], ["표기", "쓸 수 있는 곳", "예"]]
  ]
},
"CDS: NULL 값, 세부": {
  lvl: "심화", pre: ["CDS: NULL 값"],
  g: [
    ["NULL이 생기는 곳과 다루는 법 (이어서)", [
      ["on_null 파라미터", "날짜·시간 변환 함수에서 NULL 처리 방식을 정해요.", ""]
    ], ["대상", "설명", "예"]]
  ]
},
"CDS: 어노테이션 문법 (@Anno), 세부": {
  lvl: "심화", pre: ["CDS: 어노테이션 문법 (@Anno)"],
  g: [
    ["주요 자리 (scope)", [
      ["엔티티·뷰 어노테이션", "DEFINE VIEW ENTITY, DEFINE TABLE FUNCTION 등 문장 앞", "@EndUserText.label"],
      ["요소 어노테이션", "SELECT 목록·요소 목록의 요소 앞 (DDIC-based는 뒤에도)", "@Semantics.amount.currencyCode"],
      ["파라미터 어노테이션", "파라미터 앞(일부는 뒤에도)", "@Environment.systemField"],
      ["확장·메타데이터 확장 어노테이션", "EXTEND, ANNOTATE 문장 앞", "@Metadata.layer"],
      ["서비스·역할·Access Policy 어노테이션", "DEFINE SERVICE, DEFINE ROLE, DEFINE ACCESSPOLICY, DEFINE PFCG_MAPPING 앞", "@MappingRole"],
      ["타입 어노테이션", "DEFINE TYPE 앞", "@EndUserText.label"]
    ], ["자리", "위치", "예"]]
  ]
},
"CDS: ABAP 어노테이션 목록 (AbapCatalog, AccessControl, Semantics ...), 세부": {
  lvl: "심화", pre: ["CDS: ABAP 어노테이션 목록 (AbapCatalog, AccessControl, Semantics ...)"],
  g: [
    ["엔티티·뷰 어노테이션 (이어서)", [
      ["AbapCatalog.extensibility.allowNewCompositions", "Composition으로 새 자식 노드를 붙이는 확장 허용", "true"],
      ["AbapCatalog.entityBuffer.definitionAllowed", "View Entity 버퍼(엔티티 버퍼) 정의 허용", "true"],
      ["AbapCatalog.dataMaintenance", "데이터 유지보수 방식", "#RESTRICTED"],
      ["ObjectModel.usageType.serviceQuality / sizeCategory / dataClass", "성능 기대치(#A~#D, #X, #P), 데이터 양(#S~#XXL), 데이터 종류(#MASTER, #TRANSACTIONAL, #CUSTOMIZING ...)", ""],
      ["ObjectModel.query.implementedBy", "Custom Entity를 구현하는 ABAP 클래스", "'ABAP:ZCL_FLIGHT_QUERY'"],
      ["Environment.sql.passValueForClient", "클라이언트 필드 비교에 ? 대신 리터럴 값을 넘길지", "true"]
    ], ["어노테이션", "뜻", "값 예"]],
    ["엔티티·뷰 어노테이션 (이어서)", [
      ["ClientHandling.type / algorithm", "Table Function 등의 클라이언트 처리", "#CLIENT_DEPENDENT / #SESSION_VARIABLE"],
      ["DataAging.noAgingRestriction", "SAP HANA Data Aging에서 옛 데이터 처리", "true"]
    ], ["어노테이션", "뜻", "값 예"]],
    ["요소 어노테이션 (이어서)", [
      ["ObjectModel.virtualElementCalculatedBy", "Projection View 가상 요소를 계산하는 ABAP 클래스", "'ABAP:ZCL_VIRT'"],
      ["Aggregation.default", "분석용 측정값(measure)의 기본 집계 (#SUM, #MAX ...)", "#SUM"]
    ], ["어노테이션", "뜻", "값 예"]]
  ]
},
"CDS: DEFINE VIEW ENTITY, 세부": {
  lvl: "심화", pre: ["CDS: DEFINE VIEW ENTITY"],
  g: [
    ["서비스 품질 등급 규칙 (ObjectModel.usageType.serviceQuality)", [
      ["#A", "DDIC 테이블 3개 이하, 함수 호출·대량 집계 금지, 키로 한 행 읽기 1ms(필드 목록)/2ms(*) 미만", ""],
      ["#B", "테이블 5개 이하, 함수 호출·대량 집계 금지, 한 행 2ms/5ms 미만", ""],
      ["#C", "테이블 15개 이하, 대량 집계 금지, 한 행 10ms/20ms 미만", ""],
      ["#D", "테이블 100개 이하, 실제 데이터로 성능을 테스트·감시", ""],
      ["#X / #P", "#X는 100개 넘게 가능(테스트 필수), #P는 계층 구조용으로 업무 앱에서 직접 쓰지 않아요", ""]
    ], ["등급", "조건", "예"]],
    ["View Entity 전용 어노테이션 (이어서)", [
      ["Metadata.ignorePropagatedAnnotations", "true면 이 뷰의 직접·파생 어노테이션만 평가하고, 아래 뷰에서 상속된 것은 무시해요", "true"],
      ["ObjectModel.usageType.dataClass", "#TRANSACTIONAL, #MASTER, #ORGANIZATIONAL, #CUSTOMIZING, #META, #MIXED(기본)", "#TRANSACTIONAL"],
      ["ObjectModel.usageType.serviceQuality", "#A(대량 트랜잭션), #B, #C(단건 조회), #D(분석), #X(특수, 기본), #P(계층 구조용)", "#C"],
      ["ObjectModel.usageType.sizeCategory", "스캔할 데이터 양: #S(<1천, 기본), #M(<10만), #L(<1천만), #XL(<1억), #XXL(1억 이상)", "#L"]
    ], ["어노테이션", "뜻", "값 예"]],
    ["주의 더 보기", [
      ["주의 1", "전송된 뒤에는 View Entity 이름을 바꿀 수 없어요. 엔티티 종류를 바꾸는 방법은 [[CDS: 순환 의존과 엔티티 종류 바꾸기]]를 봐요.", ""],
      ["주의 2", "옛 DDIC-based View와 비교는 [[CDS: DEFINE VIEW (DDIC-based View, 쓰지 말 것)]]를 봐요.", ""]
    ]]
  ]
},
"CDS: ASSOCIATION (View Entity), 세부": {
  lvl: "심화", pre: ["CDS: ASSOCIATION (View Entity)"],
  g: [
    ["Association과 조인 (언제 조인이 생기나)", [
      ["FROM 뒤에 경로 식", "INNER JOIN이 생겨요", "from spfli._Carrier"],
      ["선택 목록에 공개만", "조인이 생기지 않아요. DB SQL에도 나타나지 않아요", "_Carrier"],
      ["대상 필드를 선택 목록에", "LEFT OUTER JOIN이 생겨요", "_Carrier.carrname"],
      ["WHERE에 경로 식", "LEFT OUTER JOIN(many to one)이 생겨요", "where _Carrier.currcode = 'EUR'"],
      ["다른 뷰가 공개된 Association을 사용", "그 뷰에서 LEFT OUTER JOIN이 생겨요", ""],
      ["ABAP SQL 경로 식", "LEFT OUTER JOIN이 생겨요", "SELECT \\_carrier-carrname ..."]
    ], ["사용 방법", "DB에서", "예"]],
    ["주의 더 보기", [
      ["주의 1", "자기 자신을 대상으로 하는 self Association은 정의한 뷰 안에서 조인이 생기는 곳에 쓸 수 없어요. 공개된 self Association은 [[CDS: DEFINE HIERARCHY]]나 ABAP SQL HIERARCHY 생성기의 계층 Association으로 쓸 수 있어요.", ""],
      ["주의 2", "조인 종류 바꾸기·필터 등 경로 식 속성은 [[CDS: 경로 식 (path_expr, 필터, 카디널리티, 조인 종류)]]를 봐요. ABAP SQL에서 쓰는 법은 [[SQL 경로 식 (\\_assoc)]]을 봐요. 순환 의존은 대량 활성화 문제를 일으키니 피해요.", ""]
    ]]
  ]
},
"CDS: COMPOSITION, ASSOCIATION TO PARENT, 세부": {
  lvl: "심화", pre: ["CDS: COMPOSITION, ASSOCIATION TO PARENT"],
  g: [
    ["규칙 (이어서)", [
      ["경로 식", "COMPOSITION 대상을 경로 식으로 지정할 수 없어요", ""],
      ["손자", "자식은 다시 부모가 되어 COMPOSITION을 가질 수 있어요", ""]
    ], ["대상", "규칙", "예"]]
  ]
},
"CDS: 선택 목록 (element, KEY, AS), 세부": {
  lvl: "심화", pre: ["CDS: 선택 목록 (element, KEY, AS)"],
  g: [
    ["요소 종류 (이어서)", [
      ["aggr_expr / arith_expr / builtin_func / case_expr / cast_expr AS alias", "집계식, 산술식, 내장 함수, CASE, CAST", "sum( seatsocc ) as Occ"],
      ["SQL 스칼라 함수 AS alias", "CDS 스칼라 함수 호출", "ZSF_ADD_TAX( ... ) as Gross"],
      ["$projection.elem (reuse_exp) AS alias", "같은 목록의 앞 식 재사용", "$projection.FreeSeats * 2 as X"],
      ["EnumConstant AS alias", "CDS 열거 상수", "ZT_STATUS.#CANCELLED as St"]
    ], ["모양", "뜻", "예"]],
    ["주의 더 보기", [
      ["주의 1", "공개된 Association의 어노테이션은 CL_DD_DDL_ANNOTATION_SERVICE로 평가할 때 앞 단계 공개에서 상속돼요. 요소 어노테이션 목록은 [[CDS: ABAP 어노테이션 목록 (AbapCatalog, AccessControl, Semantics ...)]]을 봐요.", ""]
    ]]
  ]
},
"CDS: WHERE, GROUP BY, HAVING (View Entity), 세부": {
  lvl: "심화", pre: ["CDS: WHERE, GROUP BY, HAVING (View Entity)"],
  g: [
    ["절별 피연산자 (이어서)", [
      ["경로 식 조건", "WHERE·HAVING의 경로 식은 Non-SQL 대상이 없고 모든 Association이 to-one(또는 to-one 속성 지정)이어야 해요", "_Carrier.carrname"]
    ], ["대상", "규칙", "예"]]
  ]
},
"CDS: 피연산자 (리터럴, 필드, 열거 상수), 세부": {
  lvl: "심화", pre: ["CDS: 피연산자 (리터럴, 필드, 열거 상수)"],
  g: [
    ["타입 리터럴 종류 (이어서)", [
      ["금액·수량", "abap.curr'…', abap.quan'…'", "abap.curr'123.45'"]
    ], ["종류", "모양", "예"]]
  ]
},
"CDS: 세션 변수 ($session), 세부": {
  lvl: "심화", pre: ["CDS: 세션 변수 ($session)"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "응용 세션 변수를 쓰는 View Entity는 대체 객체(replacement object)로 쓸 수 있어야 해서 입력 파라미터가 없어야 해요. AMDP에서 쓸 수 없고, ADT Data Preview도 안 돼요. 응용 세션 변수는 View Entity에서만 지원하고, 응용 프로그램에서는 읽기만 해요.", ""],
      ["주의 2", "HANA 세션 변수 자체는 [[SAP HANA 세션 변수 (CLIENT, CDS_CLIENT ...)]]를 봐요.", ""]
    ]]
  ]
}
});
