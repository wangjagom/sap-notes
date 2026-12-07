// ===== 원본 전체 묶음 7: ABAP CDS (1) 개요·문법·타입·함수 정의 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["CDS: ABAP CDS 개요","abencds.htm","cds",0,"ABAP CDS(Core Data Services)는 DB 위에 의미 있는 데이터 모델을 소스 코드로 정의하는 방법이에요. 뷰·타입·함수·권한·서비스를 각각 전용 언어(DDL, TDL, FDL, DCL, SDL)로 쓰고, ABAP SQL과 RAP이 이 모델을 그대로 써요.","// DDL 소스: 데이터 모델\n@AccessControl.authorizationCheck: #CHECK\n@EndUserText.label: '항공편'\ndefine view entity ZI_Flight\n  as select from sflight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      price,\n      currency\n}",""],
["CDS: 일반 문법 규칙","abencds_general_syntax_rules.htm","cds",0,"CDS 소스 코드(DDL, DCL 등)에 공통으로 적용되는 규칙이에요. 키워드 대소문자, 이름 규칙(2~30자), 리터럴 쓰는 법, 주석(// 와 /* */), 세미콜론 같은 것을 정해요.","// 한 줄 주석\n/* 여러 줄\n   주석 */\ndefine view entity ZI_Carrier\n  as select from scarr\n{\n  key carrid,\n      carrname,\n      'It''s' as Quote,            // 작은따옴표는 두 번\n      abap.dats'20260101' as FromDate  // 타입 리터럴\n}",""],
["CDS: 데이터 타입 (DDIC Built-in 타입 표기)","abencds_overview_builtin_types.htm","cds",0,"CDS에는 자기만의 기본 타입이 없고 DDIC Built-in 타입을 abap.타입 모양으로 써요. 요소·파라미터 타이핑과 CAST 대상에 쓸 수 있는 타입이 조금씩 달라요.","define view entity ZI_FlightTyped\n  as select from sflight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      cast( seatsmax as abap.int4 )       as SeatsMax,\n      cast( carrid as abap.char( 10 ) )   as CarrierText,\n      cast( price as abap.dec( 15, 2 ) )  as PriceDec\n}",""],
["CDS: 금액·수량 필드 (Amount, Quantity, Calculated Quantity)","abencds_calc_quan.htm","cds",0,"CDS에서 금액은 통화 키(CUKY), 수량은 단위 키(UNIT)를 어노테이션으로 참조해야 의미가 생겨요. View Entity는 계산·비교·UNION에서 이 참조를 검사하고, 금액·수량끼리 계산한 결과는 '계산된 수량(calculated quantity)'이 돼요.","define view entity ZI_FlightAmount\n  as select from sflight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      @Semantics.amount.currencyCode: 'Currency'\n      price    as Price,\n      currency as Currency,\n      // 참조 정보를 떼고 숫자만\n      get_numeric_value( price ) as PriceValue\n}",""],
["CDS: NULL 값","abencds_null_values.htm","cds",0,"NULL은 DB가 '값이 정해지지 않음'을 나타내는 특별한 값이에요. CDS View Entity에서는 외부 조인, 집계 함수, 식에서 NULL이 생길 수 있고, IS NULL, COALESCE, CASE ... ELSE NULL 등으로 다뤄요.","define view entity ZI_CarrierFlights\n  as select from scarr\n    left outer join spfli on spfli.carrid = scarr.carrid\n{\n  key scarr.carrid,\n  key coalesce( spfli.connid, '0000' ) as ConnId,\n      scarr.carrname\n}\nwhere spfli.cityfrom is not null\n   or spfli.carrid is null",""],
["CDS: DEFINE TYPE (Simple Type)","abencds_define_simple_type.htm","cds",0,"CDS TDL로 기본(elementary) 데이터 타입을 정의해요. Data Element·Domain의 후속이라고 보면 되고, 어노테이션으로 라벨 같은 메타데이터를 함께 넘겨요. CDS 요소·파라미터·CAST와 ABAP의 TYPE 뒤에 쓸 수 있어요.","// TDL 소스 ZT_PRICE\n@EndUserText.label: '항공 요금'\ndefine type ZT_PRICE : abap.dec( 15, 2 );\n\n// TDL 소스 ZT_CARRIER (Data Element 기반)\n@EndUserText.label: '항공사'\ndefine type ZT_CARRIER : s_carr_id;\n\n// ABAP에서\nDATA lv_price TYPE zt_price.",""],
["CDS: DEFINE TYPE ... ENUM (Enumerated Type)","abencds_define_enum_type.htm","cds",0,"CDS TDL로 열거형(enum) 타입을 정의해요. 허용 값(열거 상수) 목록을 정해 두면, 그 타입으로 선언한 CDS 요소·파라미터·ABAP 변수에는 그 값만 들어갈 수 있어요.","// TDL 소스 ZT_FLIGHT_STATUS\n@EndUserText.label: '항공편 상태'\ndefine type ZT_FLIGHT_STATUS : abap.char( 1 ) enum\n{\n  @EndUserText.label: '계획'\n  PLANNED   = initial;\n  @EndUserText.label: '출발'\n  DEPARTED  = 'D';\n  @EndUserText.label: '취소'\n  CANCELLED = 'C';\n}\n\n// ABAP에서\nDATA lv_status TYPE zt_flight_status.\nlv_status = zt_flight_status-cancelled.",""],
["CDS: DEFINE SCALAR FUNCTION","abencds_define_scalar_function.htm","cds",0,"CDS FDL로 스칼라 함수(값 하나를 돌려주는 함수)를 정의해요. SQL 기반 스칼라 함수는 AMDP 스칼라 함수로 구현하고, View Entity의 식 자리에서 내장 함수처럼 불러 써요.","// FDL 소스 ZSF_ADD_TAX\ndefine scalar function ZSF_ADD_TAX\n  with parameters\n    amount : abap.dec( 15, 2 )\n    rate   : abap.dec( 5, 2 )\n  returns abap.dec( 15, 2 );\n\n// View Entity에서 사용\ndefine view entity ZI_FlightGross\n  as select from sflight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      ZSF_ADD_TAX( amount => price, rate => abap.dec'10.00' ) as Gross\n}",""]
);

Object.assign(DETAIL, {
"CDS: ABAP CDS 개요": {
  src: ["abencds_syntax.htm", "abencds_language_elements.htm", "abencds_entities.htm", "abencds_f1_ddl_syntax.htm", "abencds_view_entity.htm"],
  p: [
    "ABAP CDS는 SAP의 CDS 개념을 AS ABAP에 맞게 구현한 것이에요. DB 테이블 위에 '항공편', '예약' 같은 의미 있는 모델을 만들고, ABAP SQL은 그 모델을 테이블처럼 읽어요. SAP HANA의 인메모리 장점을 살리기 쉬워요. RAP(ABAP RESTful Application Programming Model)은 CDS 데이터 모델 위에 동작(behavior)을 붙여 애플리케이션을 만들어요.",
    "CDS 객체는 언어별로 다른 소스 코드 종류에 들어가요. 각 소스는 ADT(ABAP Development Tools for Eclipse)에서 편집해요.",
    "DDL 소스의 CDS Entity는 이름이 전역 타입 네임스페이스에 들어가서, ABAP에서 TYPE ZI_Flight 처럼 구조 타입으로도 쓸 수 있어요. 데이터 정의(Data Definition)의 엔티티 종류는 View Entity, Projection View, Table Function, Hierarchy, Custom Entity, Abstract Entity가 있어요. 옛 DDIC-based View(DEFINE VIEW)는 쓰지 말 것이에요.",
    "어노테이션(@...)은 모든 CDS 소스에 붙여 메타데이터를 더해요. 원본의 '기능 표(Feature Tables)' 페이지에는 언어 요소마다 처음 나온 릴리스가 정리돼 있어요.",
    "CDS 모델은 CSN(CDS Schema Notation)이라는 데이터 형식으로 다른 플랫폼(예: SAP Analytics Cloud)과 메타데이터를 주고받을 수 있어요."
  ],
  g: [
    ["CDS 언어와 소스 종류", [
      ["CDS DDL (Data Definition)", "데이터 모델(엔티티)을 정의해요. 어노테이션 정의(DDLA), 메타데이터 확장(DDLX), 튜닝 객체도 DDL 계열이에요.", "CDS: DEFINE VIEW ENTITY"],
      ["CDS TDL (Type Definition)", "Simple Type, Enumerated Type을 정의해요.", "CDS: DEFINE TYPE (Simple Type)"],
      ["CDS FDL (Function Definition)", "스칼라 함수를 정의해요.", "CDS: DEFINE SCALAR FUNCTION"],
      ["CDS DCL (Data Control)", "CDS 접근 제어(Role, Access Policy ...)를 정의해요.", "CDS: DEFINE ROLE"],
      ["CDS SDL (Service Definition)", "OData 등으로 공개할 엔티티 묶음을 정의해요.", "CDS: DEFINE SERVICE"],
      ["BDL (Behavior Definition)", "RAP의 동작 정의예요. CDS 밖의 RAP 영역이에요.", ""]
    ], ["언어", "하는 일", "항목"]],
    ["CDS Entity 종류 (DDL)", [
      ["View Entity", "SELECT로 데이터를 모으는 기본 뷰", "define view entity"],
      ["Projection View", "다른 뷰 위에서 용도별로 깎아 낸 뷰", "define view entity ... as projection on"],
      ["Table Function", "AMDP 함수로 결과를 만드는 엔티티", "define table function"],
      ["Hierarchy", "부모-자식 관계로 계층을 만드는 엔티티", "define hierarchy"],
      ["Custom Entity", "ABAP 클래스로 직접 읽는 엔티티 (SQL 불가)", "define custom entity"],
      ["Abstract Entity", "DB 인스턴스 없이 타입만 정의", "define abstract entity"],
      ["DDIC-based View (Obsolete)", "옛 CDS 뷰. DDIC View를 함께 만들어요.", "define view (쓰지 말 것)"]
    ], ["종류", "설명", "문법"]]
  ],
  n: [
    "CDS 소스 코드는 SE11이 아니라 ADT에서만 만들고 편집해요. 활성화하면 DB에 SQL 뷰 등이 생기고, 전송된 뒤 대상 시스템에서 다시 활성화돼요.",
    "새 개발에는 DDIC-based View 대신 [[CDS: DEFINE VIEW ENTITY]]를 써요."
  ]
},
"CDS: 일반 문법 규칙": {
  g: [
    ["규칙", [
      ["키워드", "모두 대문자, 모두 소문자, 또는 첫 글자만 대문자로 써요. 그 밖의 섞어 쓰기는 안 돼요.", "SELECT, select, Select"],
      ["이름", "대소문자를 가리지 않아요. 2~30자, 글자·숫자·_·/만 쓰고, 글자·/·_로 시작해요.", "ZI_Flight"],
      ["이름 관례", "Association 이름은 _로 시작하는 것을 권해요.", "_Carrier"],
      ["여러 부분 이름", "점(.)으로 이어요. 경로, 데이터 소스 접두사 붙은 필드, 구조화된 어노테이션에 써요.", "sflight.carrid, _Carrier.carrname"],
      ["예약어", "ALL, AND, AS, ASSOCIATION, AVG, CASE, CAST, COUNT, CROSS, DISTINCT, EXISTS, EXTEND, FROM, FULL, GROUP, HAVING, INNER, JOIN, KEY, LEFT, MAX, MIN, NOT, NULL, ON, OR, ORDER, RIGHT, SELECT, SUM, UNION, VIEW, WHEN, WHERE는 이름으로 못 써요.", ""],
      ["타입 없는 리터럴", "글자는 작은따옴표 안, 숫자는 0~9 숫자열(부호, 소수점 가능)이에요.", "'LH', 100, -1.5"],
      ["타입 리터럴", "View Entity와 Hierarchy에서 abap.타입'값' 모양으로 써요.", "abap.dats'20260101'"],
      ["이스케이프", "작은따옴표는 '' 로, 역슬래시는 \\\\ 로 써요. DDIC-based View는 역슬래시 이스케이프가 안 돼요.", "'It''s'"],
      ["주석", "// 는 줄 끝까지, /* */ 는 줄 안이나 여러 줄", ""],
      ["구분자", "문장 끝에 세미콜론(;)을 쓸 수 있고, 꼭 필요한 곳도 있어요.", ""]
    ], ["대상", "규칙", "예"]]
  ],
  n: ["보호된 이름 목록은 DDIC 테이블 TRESE에 있어요. 파라미터 이름 등은 여기 있는 예약어를 쓸 수 없어요."]
},
"CDS: 데이터 타입 (DDIC Built-in 타입 표기)": {
  src: ["abencds_data_types.htm", "abencds_builtin_types.htm", "abencds_user_defined_types.htm"],
  p: [
    "CDS 고유의 기본 타입은 아직 없어요. DDIC Built-in 타입을 abap. 접두사와 함께 써요. 길이·소수 자리가 정해진 타입(INT4 등)은 괄호 값을 생략할 수 있어요. ACCP만은 항상 abap.accp(6)처럼 길이를 써야 해요.",
    "직접 만든 타입이 필요하면 CDS 사용자 정의 타입(Simple Type, Enumerated Type)을 써요. 이 타입들은 전역 타입처럼 ABAP에서도 쓸 수 있어요."
  ],
  g: [
    ["CDS 표기와 쓸 수 있는 곳", [
      ["abap.char(len), abap.numc(len), abap.sstring(len)", "요소, 파라미터, CAST 대상 모두 가능해요.", "abap.char( 10 )"],
      ["abap.int1/int2/int4/int8, abap.dec(len,dec), abap.d16n, abap.d34n, abap.fltp", "요소, 파라미터, CAST 대상 모두 가능해요.", "abap.dec( 15, 2 )"],
      ["abap.curr(len,dec), abap.cuky, abap.quan(len,dec), abap.unit", "요소, 파라미터, CAST 대상 모두 가능해요.", "abap.curr( 15, 2 )"],
      ["abap.dats, abap.tims, abap.datn, abap.timn, abap.utcl", "요소, 파라미터, CAST 대상 모두 가능해요.", "abap.dats"],
      ["abap.clnt, abap.lang", "요소, 파라미터, CAST 대상 모두 가능해요.", ""],
      ["abap.raw(len)", "요소, 파라미터는 되지만 CAST 대상은 안 돼요.", ""],
      ["abap.string, abap.rawstring, abap.geom_ewkb", "요소 타이핑만 돼요(파라미터·CAST 불가).", ""],
      ["abap.accp(6)", "Table Function 요소에만 써요. 오래된 타입이에요.", ""]
    ], ["표기", "쓸 수 있는 곳", "예"]]
  ],
  n: [
    "CDS Simple Type에는 abap.accp와 abap.fltp를 쓸 수 없어요. fltp 대신 decfloat 타입을 써요.",
    "DDIC 쪽 타입 설명은 [[DDIC: Built-in 타입 목록]]을 봐요."
  ]
},
"CDS: 금액·수량 필드 (Amount, Quantity, Calculated Quantity)": {
  src: ["aben_cds_special_data_types.htm", "abencds_amount_field.htm", "abencds_quantity_field.htm", "abencds_calculated_quantity.htm", "abencds_arit_exp_calc_v2.htm"],
  p: [
    "금액 필드(amount field)는 통화의 가장 작은 단위로 저장된 정수처럼 다뤄요. 타입은 CURR, DECFLOAT34, DEC, FLTP가 될 수 있어요. CURR이면 @Semantics.amount.currencyCode로 통화 키(CUKY 타입 필드)를 꼭 참조해야 하고, 다른 타입은 참조를 붙이면 금액 필드가 돼요. 소수 자리는 기본 2자리이고, 다른 통화는 TCURX 테이블에 따로 정해요.",
    "수량 필드(quantity field)는 QUAN, DECFLOAT16/34, DEC, FLTP, INT1/2/4 타입이 될 수 있어요. QUAN이면 @Semantics.quantity.unitOfMeasure로 단위 키(UNIT 타입 필드, T006 값)를 꼭 참조해요.",
    "계산된 수량(calculated quantity)은 금액·수량 필드로 계산한 결과 타입이에요. DDIC 타입은 DECFLOAT34이고, 같은 뷰 안의 CHAR 타입 '계산된 단위(calculated unit)' 필드를 @Semantics.quantity.unitOfMeasure: 'calculatedUnit'으로 참조해야 해요. 계산된 단위 타이핑에는 Data Element DD_CDS_CALCULATED_UNIT를 쓸 수 있어요.",
    "View Entity는 산술식, 집계 함수, CASE, UNION, INTERSECT, 비교에서 이 참조를 확인해요. CAST는 금액·수량 정보를 다루지 않아요(대상이 CURR이면 통화 참조, QUAN이면 단위 참조만 필요해요)."
  ],
  g: [
    ["산술식 결과 (View Entity)", [
      ["금액 ± 금액 (같은 통화 키)", "금액", "price + price"],
      ["금액 * 숫자, 금액 / 숫자", "금액", "price * 2"],
      ["금액 / 금액, 수량 / 수량", "참조 없는 숫자 또는 계산된 수량(키가 같으면 숫자)", ""],
      ["금액 * 금액, 금액 * 수량, 금액 / 수량 등", "계산된 수량 (계산된 단위 필요)", "price / distance"],
      ["숫자 / 금액", "계산된 수량", ""]
    ], ["계산", "결과", "예"]],
    ["관련 함수", [
      ["GET_NUMERIC_VALUE( arg )", "금액·수량에서 참조를 떼고 숫자만 돌려줘요.", "get_numeric_value( price )"],
      ["CURR_TO_DECFLOAT_AMOUNT( arg )", "CURR 금액을 소수 자리 이동까지 해서 DECFLOAT34 금액으로 바꿔요. 결과는 계속 금액이에요.", "curr_to_decfloat_amount( price )"]
    ], ["함수", "하는 일", "예"]]
  ],
  n: [
    "참조 어노테이션은 아래 엔티티로 전파(propagate)돼요. 다시 정의할 수는 있지만 꼭 할 필요는 없어요(DDIC-based View는 제외).",
    "한 뷰에서 계산된 단위 하나는 계산된 수량 하나에만 참조로 쓸 수 있어요.",
    "계산된 수량은 View Entity와 Projection View에서만 돼요."
  ],
  chk: ["금액·수량 산술식의 모든 조합 결과표(abencds_arit_exp_calc_v2)는 요약만 했어요. 정확한 조합은 원문 표를 확인해요."]
},
"CDS: NULL 값": {
  g: [
    ["NULL이 생기는 곳과 다루는 법", [
      ["외부 조인", "짝이 없는 쪽 열이 NULL이 돼요.", "left outer join"],
      ["집계 함수", "대상 행이 없으면 NULL이 될 수 있어요.", "max( price )"],
      ["식", "NULL이 들어간 식은 대개 NULL이에요.", ""],
      ["IS [NOT] NULL", "NULL인지 검사해요.", "where x is null"],
      ["COALESCE( a, b )", "a가 NULL이면 b를 돌려줘요.", "coalesce( spfli.connid, '0000' )"],
      ["CASE ... ELSE NULL", "View Entity의 CASE에서 명시적으로 NULL을 돌려줘요.", ""],
      ["on_null 파라미터", "날짜·시간 변환 함수에서 NULL 처리 방식을 정해요.", ""]
    ], ["대상", "설명", "예"]]
  ],
  n: ["ABAP으로 읽어 들일 때 NULL은 초기값이 돼요. 자세한 것은 [[ABAP SQL: NULL 값]]을 봐요."]
},
"CDS: DEFINE TYPE (Simple Type)": {
  src: ["abencds_tdl.htm", "abencds_types.htm", "abencds_define_type.htm", "abencds_simple_types.htm", "abencds_simple_type_anno.htm", "abencds_dtel.htm", "abencds_simple_type.htm"],
  p: [
    "TDL 소스 하나에 타입 하나를 정의하고, 타입 이름과 소스 이름이 같아야 해요. 이름은 전역 타입 네임스페이스에 들어가서 Data Element·클래스 이름과 겹치면 안 돼요. 활성화하면 메타데이터가 시스템 테이블에 생겨요. 한 번 활성화한 이름은 바꿀 수 없어요.",
    "타입은 세 가지로 지정해요: DDIC Built-in 타입(abap.dec(15,2) 등), DDIC Data Element, 다른 Simple Type. 다른 Simple Type 위에 쌓으면 어노테이션을 물려받고 덮어쓸 수 있어요. 쌓는 깊이는 최대 5단계예요.",
    "Data Element로 타이핑하면 타입·길이·소수 자리와 함께 변환 루틴, 소문자 허용, 변경 문서 플래그, 필드 라벨이 어노테이션 값으로 물려와요. Search Help, 짧은·긴 라벨, Domain의 출력 길이는 물려오지 않아요. 값 도움은 Consumption.valueHelpDefinition 어노테이션으로 줘요.",
    "쓸 수 있는 곳: 다른 Simple Type, View Entity와 Projection View의 CAST(Projection은 PRESERVING TYPE과 함께), Custom·Abstract Entity의 요소, 여러 엔티티의 파라미터, ABAP의 TYPE 뒤. RTTI로 속성을 읽을 수 있어요. DDIC 안(Data Element, DDIC View 타이핑)에서는 못 써요."
  ],
  g: [
    ["타입 어노테이션 (type_annot)", [
      ["AbapCatalog.typeSpec.changeDocumentRelevant", "이 타입을 참조하는 필드의 변경을 변경 문서에 기록할지", "true / false"],
      ["AbapCatalog.typeSpec.conversionExit", "변환 루틴 이름", "'ALPHA'"],
      ["EndUserText.label / heading / quickInfo", "필드 라벨(중간), 열 머리글, 짧은 설명", "'항공사'"],
      ["ObjectModel.upperCase", "대문자로 바꿀지 (소문자 허용 반대)", "true"],
      ["Consumption.valueHelpDefinition", "값 도움 정의 (프레임워크용)", ""]
    ], ["어노테이션", "뜻", "값"]],
    ["Data Element 속성 → Simple Type 어노테이션", [
      ["변환 루틴", "AbapCatalog.typeSpec.conversionExit", ""],
      ["소문자", "ObjectModel.upperCase", ""],
      ["변경 문서 플래그", "AbapCatalog.typeSpec.changeDocumentRelevant", ""],
      ["필드 라벨 머리글 / 중간 / 짧은 설명", "EndUserText.heading / label / quickInfo", ""]
    ], ["DDIC 속성", "어노테이션", "비고"]]
  ],
  n: [
    "Simple Type에는 메타데이터 확장(DDLX)을 붙일 수 없어요. 쓰는 쪽 엔티티에서 확장해요.",
    "Simple Type은 RAP·OData·Fiori용으로 설계돼서 SAP GUI·다이나프로 지원은 기본 수준이에요.",
    "어노테이션 값은 CL_DD_DDL_ANNOTATION_SERVICE로, 타입을 쓰는 필드는 CL_DD_SOBJECT_FACTORY로 평가할 수 있어요.",
    "C1(시스템 내부 사용), C2(원격 API) 계약으로 릴리스할 수 있어요."
  ]
},
"CDS: DEFINE TYPE ... ENUM (Enumerated Type)": {
  src: ["abencds_enumeration_types.htm", "abencds_enum_type_anno.htm", "abencds_use_enum_type.htm", "abencds_enum_field_v2.htm"],
  p: [
    "기본 타입(BaseType)은 저장 모양을 정해요: abap.int1, abap.int2, abap.int4, abap.char(1~8), abap.numc(1~8). 각 열거 상수에 기본 타입에 맞는 값(타입 없는 리터럴)을 주고, 정확히 한 상수에는 INITIAL을 줘서 기본 타입의 초기값을 갖게 해요. 상수 이름과 값은 타입 안에서 유일해야 하고, 순서는 상관없어요.",
    "다른 열거형 위에 쌓으면(DEFINE TYPE ZT_B : ZT_A;) 상수를 그대로 물려받고 ENUM 블록을 쓰지 않아요.",
    "View Entity에서는 EnumType.#Constant 모양으로 상수를 SELECT 목록, 비교, CASE에 써요. CAST로 열거형 ↔ 기본 타입을 바꿀 수 있어요.",
    "ABAP에서 쓰면 처음 쓰는 곳 앞에 타입 이름과 같은 열거 구조체가 프로그램 전역에 암시적으로 선언돼요. 구조체 컴포넌트가 상수이고, 정의 순서가 아니라 알파벳 순으로 놓여요. 그다음부터는 ABAP 열거형([[열거형 사용 (enum)]])과 똑같이 써요. 타입 설명 클래스는 CL_ABAP_ENUMDESCR예요."
  ],
  g: [
    ["구성 요소", [
      ["@type_annot", "타입 머리 어노테이션 (선택)", "@EndUserText.label: '상태'"],
      ["BaseType", "int1, int2, int4, char(1~8), numc(1~8) 중 하나", "abap.char( 1 )"],
      ["@enum_annot", "상수 앞 어노테이션. EndUserText.heading, EndUserText.label만 돼요.", "@EndUserText.label: '취소'"],
      ["Constant = Value", "상수 이름(최대 30자)과 값", "CANCELLED = 'C';"],
      ["Constant = INITIAL", "초기값 상수. 정확히 하나 있어야 해요.", "PLANNED = initial;"]
    ], ["부분", "뜻", "예"]],
    ["CDS에서 쓰는 곳", [
      ["요소·파라미터 타이핑", "그 열거형 값만 받아요.", "p_status : ZT_FLIGHT_STATUS"],
      ["SELECT 목록의 상수", "EnumType.#Constant", "ZT_FLIGHT_STATUS.#CANCELLED as Status"],
      ["CAST", "기본 타입 값을 열거형으로, 또는 반대로", "cast( fstatus as ZT_FLIGHT_STATUS )"],
      ["비교·CASE", "같은 열거형끼리 비교해요.", "case Status when ZT_FLIGHT_STATUS.#DEPARTED then ..."]
    ], ["위치", "설명", "예"]]
  ],
  n: [
    "열거형은 항상 elementary 타입이에요. 디버거에서는 ENUM으로 보여요.",
    "DDIC 안의 타입으로는 쓸 수 없고, 메타데이터 확장도 지원하지 않아요."
  ],
  chk: ["CDS 열거형 요소를 쓸 수 있는 연산자 위치의 상세 목록(abencds_use_enum_type)은 요약만 했어요."]
},
"CDS: DEFINE SCALAR FUNCTION": {
  src: ["abencds_fdl.htm", "abencds_fdl_concept.htm", "abencds_functions.htm", "abencds_scalar_functions.htm", "abencds_ana_scalar_function.htm", "abencds_sql_scalar_function.htm", "abencds_scalar_typing.htm", "abencds_with_reference_type.htm", "abencds_parameter_passing.htm", "abencds_scalar_func_impl_ref.htm"],
  p: [
    "CDS 함수는 사용자 정의 함수(SQL 기반 스칼라 함수)와 SAP이 주는 시스템 함수(분석용 스칼라 함수, SQL 기반 스칼라 함수)로 나뉘어요. 내장 함수(숫자·문자열·날짜 함수 등)는 FDL로 정의된 게 아니라 별개예요. Table Function은 이름과 달리 CDS 함수가 아니라 데이터 정의예요.",
    "SQL 기반 스칼라 함수는 개발 객체 세 개로 이뤄져요. ① FDL의 DEFINE SCALAR FUNCTION(정의), ② ADT 양식 편집기에서 만드는 스칼라 함수 구현 참조(이름 = 함수 이름 + _SQL), ③ FOR SCALAR FUNCTION으로 선언한 AMDP 함수 메서드(SQLScript 구현).",
    "분석용 스칼라 함수(구현 참조 이름 + _ANA)는 ABAP Analytical Engine 같은 분석 런타임이 계산해요. SAP만 정의할 수 있고 Analytical Query 요소 목록에서 써요: CALENDAR_OPERATION, CALENDAR_SHIFT, DEVIATION_RATIO, HRY_NODE_SIGN_VALUE, RATIO_OF, SQRT.",
    "이름은 최대 26자(구현 참조 접미사 4자를 남겨요), QCM으로 시작하면 안 되고, 첫째·둘째·셋째·마지막 글자가 _이면 안 돼요. 입력 파라미터 수에는 제한이 없어요.",
    "부를 때는 ( pname => 실제값, ... )으로 넘겨요. 실제값 타입이 파라미터 타입과 정확히 같아야 해요. 리터럴, 파라미터, 세션 변수, 필드, 내장 함수, 산술식, 집계식, CAST, CASE, 다른 스칼라 함수, $projection, 경로 식을 넘길 수 있어요."
  ],
  g: [
    ["타이핑 (typing)", [
      ["dtype", "DDIC Built-in 타입", "abap.dec( 15, 2 )"],
      ["simple_type / data_element", "CDS Simple Type, DDIC Data Element", "ZT_PRICE"],
      ["numeric", "제네릭 타입. 입력 파라미터만 돼요(any는 분석용만).", "amount : numeric"],
      ["TYPE OF pname", "다른 입력 파라미터 타입을 따라가요. 반환값이나, 이미 TYPE OF인 파라미터는 참조할 수 없어요.", "returns type of amount"]
    ], ["모양", "뜻", "예"]],
    ["WITH REFERENCE TYPE (금액·수량 참조)", [
      ["#CUKY", "통화 키 참조가 있어야 해요. abap.curr면 필수예요.", "amount : abap.curr(15,2) with reference type #CUKY"],
      ["#UNIT", "단위 키 참조. abap.quan이면 필수예요.", ""],
      ["#CALC", "계산된 단위 참조", ""],
      ["#NONE", "참조 없음", ""],
      ["OF pname", "다른 파라미터의 참조 종류를 따라가요.", "returns ... with reference type of amount"],
      ["CASE WHEN p1: ref [AND ...] THEN ref ... [ELSE ref] END", "입력 참조 조합에 따라 반환 참조 종류를 정해요.", ""]
    ], ["값", "뜻", "예"]]
  ],
  n: [
    "#CUKY, #UNIT, #CALC를 요구하는 파라미터에는 참조 정보를 줄 수 있는 실제값(어노테이션된 필드, 경로 식 등)만 넘길 수 있어요.",
    "$projection으로 넘긴 값은 어노테이션을 물려받지 않아서 통화·단위 참조가 사라져요.",
    "한 함수는 런타임 환경마다 구현 참조를 하나씩 가질 수 있어요.",
    "AMDP 구현은 [[AMDP 함수 구현 (테이블 함수, 스칼라 함수)]]를 봐요."
  ]
}
});
