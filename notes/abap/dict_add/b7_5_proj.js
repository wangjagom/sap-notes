// ===== 원본 전체 묶음 7: ABAP CDS (5) Projection View (Transactional Query·Interface·Analytical Query) =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["CDS: Projection View 개요 (PROVIDER CONTRACT)","abencds_proj_views.htm","cds",0,"Projection View는 다른 View Entity(projected entity)를 바탕으로 용도에 맞게 요소를 골라 내는 뷰예요. DEFINE [TRANSIENT] VIEW ENTITY ... AS PROJECTION ON으로 정의하고, PROVIDER CONTRACT로 종류(Transactional Query, Transactional Interface, Analytical Query)를 정해요.","// 계층: 테이블 → 인터페이스 뷰 → (Transactional Interface) → Projection View → 서비스\ndefine root view entity ZC_Flight\n  provider contract transactional_query\n  as projection on ZI_Flight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      price,\n      currency,\n      _Booking : redirected to composition child ZC_Booking\n}",""],
["CDS: DEFINE VIEW ENTITY AS PROJECTION ON (Transactional Query)","abencds_define_view_as_projection.htm","cds",0,"RAP 비즈니스 객체의 프로젝션 층(Consumption 층)을 만드는 Projection View예요. 아래 BO의 요소 일부를 공개하고, 필터·리다이렉트·가상 요소·새 읽기 전용 Association을 더해 서비스용 모델을 만들어요.","define root view entity ZC_Flight\n  provider contract transactional_query\n  as projection on ZI_Flight as Flight\n  association [0..1] to ZI_PlaneType as _Plane\n    on $projection.PlaneType = _Plane.planetype\n  redefine association _Carrier\n    [ 1: carrid <> '' ] as _CarrierF\n    redirected to ZC_Carrier\n{\n  key carrid,\n  key connid,\n  key fldate,\n      planetype as PlaneType,\n      price,\n      currency,\n      _Booking : redirected to composition child ZC_Booking,\n      _Plane,\n      _CarrierF\n}\nwhere carrid <> 'XX'",""],
["CDS: Projection 목록 (LOCALIZED, VIRTUAL, REDIRECTED TO)","abencds_proj_view_element.htm","cds",0,"Projection View의 중괄호 { } 안 요소 목록이에요. 아래 엔티티의 필드, 경로 식(.element, LOCALIZED 텍스트), 공개할 Association(필터, REDIRECTED TO), 의미만 바꾸는 CAST, 가상 요소(VIRTUAL)를 쓸 수 있어요.","define view entity ZC_Booking\n  as projection on ZI_Booking\n{\n  key carrid,\n  key connid,\n  key fldate,\n  key bookid,\n      customid,\n      _Customer.name                       as CustomerName,\n      _Text.description : localized        as Description,\n      cast( customid as s_customer preserving type ) as Customer,\n      @ObjectModel.virtualElementCalculatedBy: 'ABAP:ZCL_BOOKING_VIRT'\n      virtual DaysToFlight : abap.int4,\n      _Flight : redirected to parent ZC_Flight,\n      _Customer[ 1: country = 'DE' ]        as _GermanCustomer\n}",""],
["CDS: Transactional Interface (PROVIDER CONTRACT TRANSACTIONAL_INTERFACE)","abencds_define_view_as_interface.htm","cds",0,"RAP BO의 안정적인 공개 인터페이스 층을 만드는 Projection View예요. 아래 엔티티의 요소를 골라 공개하는 것만 할 수 있고, 새 Association·가상 요소·식은 넣을 수 없어요. C1 계약으로 릴리스하고 그 위에 Transactional Query를 만들어요.","define root view entity ZR_FlightTP\n  provider contract transactional_interface\n  as projection on ZI_Flight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      price,\n      currency,\n      _Booking : redirected to composition child ZR_BookingTP\n}\nwhere carrid <> 'XX'",""],
["CDS: Analytical Query (DEFINE TRANSIENT VIEW ENTITY)","abencds_define_view_as_analytical.htm","cds",0,"분석용 쿼리를 CDS로 모델링하는 Projection View예요. Analytical Cube View나 Dimension View 위에 정의하고, DB에 SQL 뷰를 만들지 않는 TRANSIENT 뷰라서 분석 엔진(ABAP Analytical Engine, InA 프로토콜)만 읽을 수 있어요.","@AccessControl.authorizationCheck: #NOT_ALLOWED\n@EndUserText.label: '항공사별 매출 쿼리'\ndefine transient view entity ZQ_FlightRevenue\n  provider contract analytical_query\n  with parameters\n    p_target : abap.cuky\n  as projection on ZI_FlightCube\n{\n  carrid,\n  _Carrier.carrname : localized       as CarrierName,\n  connid,\n  @Semantics.amount.currencyCode: 'currency'\n  Revenue,\n  currency,\n  // restricted measure (선택)\n  case when carrid = 'LH' then Revenue end as RevenueLH,\n  // formula\n  @Aggregation.default: #FORMULA\n  Revenue / SeatsOcc                  as RevenuePerSeat\n}\nwhere fldate >= $session.system_date",""]
);

Object.assign(DETAIL, {
"CDS: Projection View 개요 (PROVIDER CONTRACT)": {
  src: ["abencds_pv_provider_contract.htm", "abencds_pv_no_contract.htm"],
  p: [
    "Projection View가 바탕으로 삼는 엔티티를 projected entity라고 해요. 이름은 전역 타입 네임스페이스에 들어가요. 클라이언트 처리는 View Entity와 같은 규칙으로 자동이에요(→ [[CDS: View Entity 클라이언트 처리]]). 다른 CDS 뷰를 데이터 소스로 쓰는 버퍼링은 동작하지 않아서 테이블 버퍼링은 안 돼요.",
    "PROVIDER CONTRACT는 뷰가 쓰일 시나리오(어느 런타임에서 실행되는지, 어떤 기능과 문법 검사가 적용되는지)를 정해요. 항상 지정하기를 권해요.",
    "Composition Tree의 자식 엔티티는 부모의 계약을 물려받아서 자식에는 계약을 쓸 수 없어요. to-parent Association이나 부모로 리다이렉트가 있는 Projection View에는 계약을 쓰지 않아요."
  ],
  g: [
    ["Projection View 종류", [
      ["PROVIDER CONTRACT TRANSACTIONAL_QUERY", "RAP BO의 프로젝션 층. CDS SQL 엔티티. RAP 쿼리·트랜잭션 엔진이 실행. 다른 CDS 엔티티의 데이터 소스로 못 씀", "define root view entity ZC_... provider contract transactional_query"],
      ["PROVIDER CONTRACT TRANSACTIONAL_INTERFACE", "안정적인 공개 인터페이스 층(RAP BO Interface 바탕). SQL 엔티티. Transactional Query의 데이터 소스로만 써요", "provider contract transactional_interface"],
      ["PROVIDER CONTRACT ANALYTICAL_QUERY", "분석 쿼리. Non-SQL 엔티티(TRANSIENT). 분석 엔진이 실행", "define transient view entity ... provider contract analytical_query"],
      ["계약 없음 (Deprecated)", "TRANSACTIONAL_QUERY와 같이 동작하지만 문법 검사가 조금 달라요. 권하지 않아요", ""]
    ], ["종류", "용도", "예"]],
    ["계약 없음과 TRANSACTIONAL_QUERY의 차이", [
      ["경로 필드를 $projection으로 ON 조건에", "TRANSACTIONAL_QUERY는 되고, 계약 없음은 안 돼요", ""],
      ["projected entity가 Transactional Interface", "TRANSACTIONAL_QUERY 계약이 필수예요(없으면 문법 오류)", ""]
    ], ["경우", "차이", "예"]]
  ],
  n: [
    "앞으로 다른 Provider Contract가 더 나올 예정이라고 원문에 적혀 있어요.",
    "Projection View 위에 서비스를 정의하는 방법은 [[CDS: DEFINE SERVICE]]를 봐요."
  ]
},
"CDS: DEFINE VIEW ENTITY AS PROJECTION ON (Transactional Query)": {
  src: ["abencds_pv_transactional_query.htm", "abencds_proj_view_annotations.htm", "abencds_proj_view_association.htm", "abencds_proj_view_redefined_assoc.htm", "abencds_proj_view_cond_expr.htm"],
  p: [
    "모양: [@엔티티·프로젝션 뷰 어노테이션] DEFINE [ROOT] VIEW ENTITY projection_view [PROVIDER CONTRACT TRANSACTIONAL_QUERY] AS PROJECTION ON cds_entity [AS alias] [association ...] [redefined_assoc ...] { projection_list } [WHERE cds_cond].",
    "projected entity는 View Entity, Transactional Interface, (옛) DDIC-based View만 돼요. 경로 식으로 지정할 수 없어요. 한 엔티티 위에 여러 Projection View를 만들 수 있어요. 이름 규칙은 View Entity와 같아요(30자, DDL 소스 이름과 같음).",
    "Transactional Query는 반드시 RAP BO의 일부예요. 스스로 루트이거나, Composition으로 루트에 닿아야 해요. ROOT는 projected entity의 위치와 같아야 해요: 아래가 루트면 Projection도 루트, 아래가 루트가 아니면 루트가 될 수 없고 아래에 to-parent Association이 있어야 해요.",
    "ABAP에서 구조 타입으로 쓰고 ABAP SQL로 읽을 수 있지만, 지금은 다른 CDS 엔티티의 데이터 소스로 쓸 수 없어요. 옛 ABAP Programming Model for SAP Fiori의 Consumption View를 대신해요.",
    "새 Association: ASSOCIATION [cardinality] TO target [AS _assoc] ON cds_cond [WITH DEFAULT FILTER cds_cond]. 규칙은 View Entity와 같지만 읽기 전용이고 공개만 할 수 있어요(경로 식으로 대상 필드를 가져올 수 없어요). to-child·to-parent는 정의할 수 없어요. RAP 쿼리 엔진 같은 소비 프레임워크가 해석할 관계를 모델링하는 용도예요.",
    "REDEFINE ASSOCIATION [source.]_ProjAssoc [filter] [AS _NewName] redirection: 아래 엔티티의 Association을 머리 부분에서 다시 정의해요. REDIRECTED TO ...가 꼭 필요하고, 원래 대상에도 Projection View가 있어야 해요. 재정의해도 source. 접두사로 원래 Association을 공개할 수 있어요. EXTEND VIEW ENTITY에서도 쓸 수 있어요."
  ],
  g: [
    ["Projection View 어노테이션 (머리 부분)", [
      ["AbapCatalog.dataMaintenance", "Data Preview 제한(#RESTRICTED 등)", "#RESTRICTED"],
      ["AbapCatalog.extensibility.*", "확장 허용. allowNewDatasources: true는 Projection View에서만 돼요", ""],
      ["AccessControl.authorizationCheck", "접근 제어 방식", "#CHECK"],
      ["Metadata.ignorePropagatedAnnotations", "요소 어노테이션 상속 끄기", "true"],
      ["ObjectModel.*", "usageType, query.implementedBy 등", ""],
      ["안 되는 것", "클라이언트 처리 어노테이션(항상 #session_variable_filter), DataAging 어노테이션", ""]
    ], ["어노테이션", "뜻", "값 예"]],
    ["WHERE 규칙 (Transactional Query)", [
      ["연산자", "비교, BETWEEN, LIKE, IS [NOT] INITIAL, NOT/AND/OR", ""],
      ["왼쪽", "projected entity의 필드(목록에 없어도 돼요)", "where carrid <> 'XX'"],
      ["오른쪽", "projected entity의 필드, 타입 없는 리터럴, 세션 변수. LIKE면 문자 리터럴. 타입 리터럴은 아직 안 돼요", ""]
    ], ["대상", "규칙", "예"]]
  ],
  n: [
    "머리 어노테이션은 projected entity에서 상속되지 않아요. 요소·Association 어노테이션은 상속돼요.",
    "Transactional Query의 CDS 접근 제어는 projected entity와 대칭으로 정의하고, 아래 엔티티의 접근 제어 동작을 모두 물려받아야 해요(→ [[CDS: DEFINE ROLE]]).",
    "REDEFINE의 숫자 카디널리티는 min 0·1, max 1·*만 돼요. to-parent 리다이렉트의 카디널리티는 바꿀 수 없어요."
  ]
},
"CDS: Projection 목록 (LOCALIZED, VIRTUAL, REDIRECTED TO)": {
  src: ["abencds_proj_view_element_list.htm", "abencds_element_annotations_pv.htm", "abencds_proj_view_path_expr.htm", "abencds_proj_view_expose_assoc.htm", "abencds_pv_assoc_modified.htm", "abencds_pv_assoc_redirected.htm", "abencds_proj_view_virtual_element.htm"],
  g: [
    ["요소 종류", [
      ["[KEY] proj_element [AS alias]", "projected entity의 요소. 같은 요소를 별칭을 바꿔 여러 번 공개할 수 있어요", "price as FlightPrice"],
      ["expose_assoc [filter] [AS alias] [: redirection]", "아래 엔티티의 Association(일반·to-child·to-parent) 공개. 경로 식으로는 공개 못 해요", "_Booking : redirected to composition child ZC_Booking"],
      ["path_expr.element [AS alias] [: LOCALIZED]", "Association 대상의 요소. 모든 Association이 필터로 to-one이어야 해요", "_Carrier[1: carrid <> ''].carrname"],
      ["cast_expr AS alias", "대상은 Simple Type·Data Element만, PRESERVING TYPE 필수(의미 정보만 바꿔요)", "cast( x as zt_price preserving type )"],
      ["VIRTUAL elem_name : typing", "가상 요소(읽기 전용, projected entity에 없음)", "virtual Days : abap.int4"]
    ], ["모양", "뜻", "예"]],
    ["Association 공개 추가", [
      ["filter [[cardinality:] cds_cond]", "필터 조건과(바뀌는 경우에만) 새 카디널리티. 카디널리티만 단독으로는 안 돼요. 조인 종류는 쓸 수 없어요. $projection.으로 목록 요소를 쓸 수 있어요. 필터를 붙이면 AS 별칭 필수예요.", "_Assoc[to exact one: field1 = $projection.field1] as _F"],
      ["REDIRECTED TO proj_view", "대상을 그 대상의 Projection View로 바꿔요. to-child·to-parent도 이걸로 리다이렉트하면 일반 Association이 돼요", ""],
      ["REDIRECTED TO COMPOSITION CHILD proj_view", "to-child를 자식 Projection View로", ""],
      ["REDIRECTED TO PARENT proj_view", "to-parent를 부모 Projection View로", ""]
    ], ["추가", "뜻", "예"]]
  ],
  p: [
    "KEY: Projection View는 projected entity와 정확히 같은 키 요소를 같은 순서로 정의해야 해요.",
    "LOCALIZED: 텍스트 Association(텍스트 제공 뷰)으로 연결된 텍스트 요소를 사용자 로그온 언어로 보여줘요. 앞 경로는 모두 1건으로 필터돼야 해요. _Text[to exact one: Language = $session.system_language].name 을 쓴 것과 같은 뜻이에요.",
    "경로 식: View Entity와 비슷하지만 필터에 조인 종류를 쓸 수 없고, 결과 행 수가 projected entity와 같아야 해서 지나가는 모든 Association의 대상 카디널리티가 1이어야 해요(필터로 맞춰요). 파라미터는 넘길 수 있어요.",
    "VIRTUAL: ABAP SQL로 읽으면 초기값이에요. RAP 쿼리 엔진 같은 프레임워크가 채워요. 예를 들어 @ObjectModel.virtualElementCalculatedBy로 가상 요소 인터페이스를 구현한 ABAP 클래스를 연결해요. @ObjectModel.query.implementedBy로 ABAP 클래스에서 데이터를 읽는 Projection View에서도 쓸 수 있어요.",
    "요소 어노테이션 상속: 공개한 요소·Association은 projected entity의 요소 어노테이션을 물려받고, 같은 어노테이션을 다시 쓰면 덮어써요. 식·함수 안에서 쓴 필드는 상속되지 않아요(CAST PRESERVING TYPE은 예외로 상속돼요). @Metadata.ignorePropagatedAnnotations로 상속을 끌 수 있어요. Projection View는 요소 어노테이션 정의가 있는지 엄격히 검사해요."
  ],
  n: [
    "ON 조건에 쓰인 요소는 Association을 공개할 때 목록에도 있어야 해요. 공개된 Association은 결과 집합·ABAP 타입의 구성 요소가 아니에요.",
    "아래 엔티티에서 ElementRef로 다른 요소를 가리키는 어노테이션은, Projection에서 그 요소에 별칭을 붙이면 참조가 따라오지 않아요. Projection에서 별칭 이름으로 어노테이션을 다시 써야 해요. 분석 Projection View의 Aggregation.default는 상속되고 덮어쓸 수 없어요.",
    "일반 Association을 to-child·to-parent로 특수화하는 리다이렉트는 안 돼요. 공개한 Association은 ElementRef·AssociationRef 어노테이션 값으로 쓸 수 있어요."
  ]
},
"CDS: Transactional Interface (PROVIDER CONTRACT TRANSACTIONAL_INTERFACE)": {
  src: ["abencds_pv_transactional_interface.htm", "abencds_element_list_interface.htm", "abencds_interface_cond_expr.htm"],
  p: [
    "모양: DEFINE [ROOT] VIEW ENTITY projection_view PROVIDER CONTRACT TRANSACTIONAL_INTERFACE AS PROJECTION ON cds_entity [AS alias] { projection_list } [WHERE cds_cond].",
    "projected entity는 View Entity나 (옛) DDIC-based View이고, RAP BO의 일부(루트이거나 to-parent Association이 있음)여야 해요. 보통 시스템 안에서 C1 계약으로 릴리스하고, 확장용으로 C0 계약도 줄 수 있어요. C1으로 릴리스되면 소비자가 그 위에 Transactional Query를 만들 수 있어요.",
    "ABAP 구조 타입으로 쓰고 ABAP SQL로 읽을 수 있어요. CDS 안에서는 Transactional Query의 데이터 소스로만 쓸 수 있어요."
  ],
  g: [
    ["목록과 WHERE", [
      ["[KEY] proj_element [AS alias]", "요소 공개(별칭 바꿔 여러 번 가능)", "price"],
      ["proj_assoc [AS alias]", "Association 공개·리다이렉트. 필터 추가는 안 돼요", "_Booking : redirected to composition child ZR_BookingTP"],
      ["cast_expr AS alias", "Simple Type·Data Element 대상, PRESERVING TYPE 필수예요.", ""],
      ["안 되는 것", "새 Association, 식, 가상 요소, LOCALIZED 텍스트, 파라미터", ""],
      ["WHERE", "비교, BETWEEN, LIKE, IS [NOT] INITIAL, NOT/AND/OR. 왼쪽은 projected entity 필드, 오른쪽은 필드·리터럴·세션 변수. LIKE면 문자 리터럴", "where carrid <> 'XX'"]
    ], ["모양", "규칙", "예"]]
  ],
  n: [
    "릴리스 계약(C0, C1)은 ABAP Cloud의 릴리스 계약(Release Contract) 설명을 봐요. RAP BO Interface 자세한 내용은 RAP 개발 가이드에 있어요."
  ]
},
"CDS: Analytical Query (DEFINE TRANSIENT VIEW ENTITY)": {
  src: ["abencds_analytical_query_apv.htm", "abencds_measure_dimension_apv.htm", "abencds_parameter_list_apv.htm", "abencds_element_list_apv.htm", "abencds_element_apv.htm", "abencds_path_expr_apv.htm", "abencds_case_expression_apv.htm", "abencds_where_apv.htm"],
  p: [
    "모양: [@엔티티 어노테이션] @AccessControl.authorizationCheck: #NOT_ALLOWED [@프로젝션 뷰 어노테이션] DEFINE TRANSIENT VIEW ENTITY analytical_query PROVIDER CONTRACT ANALYTICAL_QUERY [parameter_list] AS PROJECTION ON cds_entity [AS alias] { element_list } [WHERE cds_cond].",
    "TRANSIENT는 필수이고, ABAP 서버의 런타임 객체만 만들고 DB SQL 뷰는 만들지 않아요. 그래서 ABAP SQL로 읽을 수 없고 다른 CDS의 데이터 소스도 될 수 없어요. 이름은 최대 28자예요(분석 엔진이 앞에 2C를 붙여서).",
    "@AccessControl.authorizationCheck: #NOT_ALLOWED가 꼭 필요해요. 쿼리 자체에는 접근 제어를 정의하지 않고 projected entity의 접근 제어가 적용돼요.",
    "projected entity는 @Analytics.dataCategory: #CUBE인 Analytical Cube View 또는 #DIMENSION인 Analytical Dimension View예요. 그 필드는 측정값(measure)과 차원(dimension)으로 해석돼요. 옛 CDS Analytical Query보다 SQL 객체가 없고, 어노테이션이 적고, 문법 검사가 좋아졌고, 타입 리터럴·금액 처리 같은 View Entity 기능을 써요."
  ],
  g: [
    ["분석 개념", [
      ["Dimension 필드", "그룹·필터에 쓰는 특성(고객, 날짜, 지역). CHAR, NUMC, DATS, TIMS, INT1~8, DATN, TIMN, UNIT, CUKY, LANG, CLNT, SSTRING, RAW(16), UTCLONG. 한 번만 공개할 수 있어요", "carrid"],
      ["Measure 필드", "집계할 수 있는 수치. @Aggregation.default로 집계 방식. DEC, CURR, QUAN, DECFLOAT, FLTP, 날짜·시각, 정수, DF16_DEC 등. 별칭을 바꿔 여러 번 공개 가능해요.", "Revenue"],
      ["Formula", "쿼리에서 새로 만든 필드: 산술식, CURRENCY_CONVERSION, UNIT_CONVERSION, formula CASE. @Aggregation.default: #FORMULA 필수예요.", "Revenue / SeatsOcc"],
      ["Selection (restricted measure)", "CASE WHEN 차원조건 THEN 측정값 [ELSE NULL] END", "case when carrid = 'LH' then Revenue end"],
      ["텍스트·속성", "경로 식으로 가져와요", "_Carrier.carrname : localized"]
    ], ["종류", "뜻", "예"]],
    ["요소 목록 규칙", [
      ["field [AS alias]", "measure·dimension은 그대로 유지되고 타입을 바꿀 수 없어요", ""],
      ["path_expr.element [: LOCALIZED]", "언어 의존(LOCALIZED)과 시간 의존([to one: date_from = $parameters.key_date], key_date는 DATS·DATN이고 @Semantics.businessDate)만", ""],
      ["arith_expr AS alias", "#FORMULA 필수, 경로 필드는 피연산자로 못 써요", ""],
      ["내장 함수", "CURR_TO_DECFLOAT_AMOUNT, GET_NUMERIC_VALUE, DATS_DAYS_BETWEEN, DATS_ADD_DAYS, CURRENCY_CONVERSION, UNIT_CONVERSION (#FORMULA 필수)", ""],
      ["CURRENCY_CONVERSION 제약", "amount는 필드나 CURR_TO_DECFLOAT_AMOUNT(필드), source_currency는 필드, target_currency에 $projection 불가. client, round, decimal_shift, decimal_shift_back, error_handling 안 돼요.", ""],
      ["UNIT_CONVERSION 제약", "quantity·source_unit은 필드, target_unit에 $projection 불가. client, error_handling 안 돼요.", ""],
      ["분석 스칼라 함수, CASE, CAST, 타입 리터럴, 세션 변수, $projection", "별칭 필수", ""],
      ["VIRTUAL 계산된 단위 AS alias", "분석 런타임이 단위 값을 채워요", ""],
      ["parameter AS alias", "숫자형(NUMC 제외)·단위·통화 키만. 숫자형 요소면 #FORMULA 필수예요.", ""]
    ], ["모양", "규칙", "예"]],
    ["WHERE 규칙", [
      ["연산자", "비교, BETWEEN, LIKE, INITIAL, AND/OR/NOT. 같은 필드는 OR, 다른 필드는 AND로 엮어요. 중첩 부정(NOT ... <>)은 안 돼요", ""],
      ["왼쪽", "dimension 필드", "carrid = 'LH'"],
      ["오른쪽", "타입 없는 리터럴, 세션 변수($session.system_date, $session.user_date만), 파라미터. 경로 식·타입 리터럴 안 돼요.", ""]
    ], ["대상", "규칙", "예"]]
  ],
  n: [
    "파라미터는 View Entity처럼 $parameters.pname으로 쓰고, 요소·산술식·CAST·CASE·내장 함수·WHERE에 쓸 수 있어요. @Semantics.businessDate.At는 파라미터 하나에만 붙여요(분석 엔진이 시간 의존을 하나만 지원).",
    "projected entity의 파라미터에는 AS PROJECTION ON cds_entity( p : $parameters.p )로 값을 넘겨요.",
    "formula CASE는 CASE WHEN 조건(measure 필드) THEN result1 ELSE {result2 | NULL} END 모양이고 @Aggregation.default: #FORMULA를 붙여요. restricted measure의 WHEN 필드는 dimension, formula CASE의 WHEN 필드는 measure여야 해요.",
    "분석 스칼라 함수는 [[CDS: DEFINE SCALAR FUNCTION]]을 봐요. 프로토콜은 InA(Information Access)이고 Service Binding 종류로 제공돼요."
  ]
}
});
