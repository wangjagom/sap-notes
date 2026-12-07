// ===== 원본 전체 묶음 7: ABAP CDS (3) View Entity 정의·SELECT·Association =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["CDS: DEFINE VIEW ENTITY","abencds_define_view_entity.htm","cds",0,"CDS DDL로 View Entity를 정의해요. SELECT 문 하나로 DB 테이블이나 다른 CDS 엔티티에서 필드를 골라 오는 뷰이고, 옛 DDIC-based View(DEFINE VIEW)의 후속이에요. 활성화하면 같은 이름의 전역 구조 타입도 생겨요.","@AccessControl.authorizationCheck: #CHECK\n@EndUserText.label: '항공편'\ndefine root view entity ZI_Flight\n  with parameters\n    p_date : abap.dats\n  as select from sflight\n  composition [0..*] of ZI_Booking as _Booking\n  association [1..1] to ZI_Carrier as _Carrier\n    on $projection.carrid = _Carrier.carrid\n{\n  key carrid,\n  key connid,\n  key fldate,\n      @Semantics.amount.currencyCode: 'currency'\n      price,\n      currency,\n      _Booking,\n      _Carrier\n}\nwhere fldate >= $parameters.p_date","옛 DEFINE VIEW(DDIC-based View, 쓰지 말 것) 대신 이것을 써요."],
["CDS: View Entity 클라이언트 처리","abencds_v2_view_client_handling.htm","cds",0,"View Entity는 클라이언트를 자동으로 처리해요. 데이터 소스 중 하나라도 클라이언트 종속이면 뷰도 클라이언트 종속이 되고, 세션 변수 $session.client로 현재 클라이언트만 걸러요. 어노테이션으로 바꿀 수 없어요.","// 클라이언트 필드는 선택 목록에 쓰지 않아요\ndefine view entity ZI_CarrierConn\n  as select from scarr\n    inner join spfli on spfli.carrid = scarr.carrid\n{\n  key scarr.carrid,\n  key spfli.connid,\n      scarr.carrname\n}\n// DB에서는 mandt = $session.client 조건이 자동으로 붙어요",""],
["CDS: WITH PARAMETERS (입력 파라미터)","abencds_parameter_list_v2.htm","cds",0,"CDS 엔티티에 입력 파라미터를 붙여요. 뷰 안에서는 $parameters.이름으로 쓰고, 이 뷰를 데이터 소스로 쓰는 쪽(다른 CDS, ABAP SQL)은 괄호 안에 실제 값을 넘겨야 해요.","define view entity ZI_FlightByDate\n  with parameters\n    @Environment.systemField: #SYSTEM_DATE\n    p_date : abap.dats,\n    p_carr : s_carr_id\n  as select from sflight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      $parameters.p_date as KeyDate\n}\nwhere carrid = $parameters.p_carr\n  and fldate >= $parameters.p_date\n\n// 다른 CDS에서: from ZI_FlightByDate( p_date : $session.system_date, p_carr : 'LH' )\n// ABAP SQL에서:\nSELECT * FROM zi_flightbydate( p_date = @sy-datum, p_carr = 'LH' )\n  INTO TABLE @DATA(lt_flight).",""],
["CDS: SELECT (View Entity)","abencds_select_statement_v2.htm","cds",0,"View Entity의 본문인 SELECT 문이에요. FROM 뒤 데이터 소스, Association 정의, 중괄호 안 선택 목록, 그리고 WHERE·GROUP BY·HAVING·집합 연산자 절로 이뤄져요. SELECT *와 ORDER BY는 쓸 수 없어요.","define view entity ZI_ConnSummary\n  as select distinct from spfli as Conn\n  association [1..1] to scarr as _Carrier\n    on $projection.carrid = _Carrier.carrid\n{\n  key Conn.carrid,\n  key Conn.cityfrom,\n      _Carrier\n}\nwhere Conn.countryfr = 'DE'",""],
["CDS: JOIN (View Entity)","abencds_joined_data_source_v2.htm","cds",0,"View Entity에서 두 데이터 소스를 INNER / LEFT OUTER / RIGHT OUTER / CROSS JOIN으로 합쳐요. 조인을 쓰면 선택 목록·WHERE의 모든 필드에 데이터 소스 이름(또는 별칭) 접두사가 필요해요.","define view entity ZI_FlightCarrier\n  as select from sflight as f\n    inner join scarr as c\n      on c.carrid = f.carrid\n    left outer to one join spfli as p\n      on  p.carrid = f.carrid\n      and p.connid = f.connid\n{\n  key f.carrid,\n  key f.connid,\n  key f.fldate,\n      c.carrname,\n      p.cityfrom,\n      p.cityto\n}",""],
["CDS: ASSOCIATION (View Entity)","abencds_simple_association_v2.htm","cds",0,"CDS Association은 두 엔티티 사이의 관계(ON 조건)를 이름 붙여 정의해 둔 것이에요. 경로 식(_assoc.필드)으로 쓸 때만 DB에서 조인이 되고, 선택 목록에 공개(expose)하면 다른 CDS와 ABAP SQL도 그 관계를 따라갈 수 있어요.","define view entity ZI_Connection\n  as select from spfli\n  association of many to one ZI_Carrier as _Carrier\n    on $projection.carrid = _Carrier.carrid\n  association [0..*] to sflight as _Flight\n    on  _Flight.carrid = spfli.carrid\n    and _Flight.connid = spfli.connid\n    with default filter _Flight.seatsocc < _Flight.seatsmax\n{\n  key carrid,\n  key connid,\n      cityfrom,\n      cityto,\n      _Carrier.carrname as CarrierName,  // 경로 식 → LEFT OUTER JOIN\n      _Carrier,                          // 공개만 → 조인 없음\n      _Flight\n}",""],
["CDS: COMPOSITION, ASSOCIATION TO PARENT","abencds_composition_v2.htm","cds",0,"RAP 비즈니스 객체의 부모-자식 구조를 정의해요. 부모는 COMPOSITION으로 자식(to-child)을, 자식은 ASSOCIATION TO PARENT로 부모를 가리켜요. 둘이 합쳐져 Composition Tree가 되고, 맨 위 엔티티는 ROOT로 표시해요.","// 자식 먼저: ZI_Booking\ndefine view entity ZI_Booking\n  as select from sbook\n  association to parent ZI_Flight as _Flight\n    on  $projection.carrid = _Flight.carrid\n    and $projection.connid = _Flight.connid\n    and $projection.fldate = _Flight.fldate\n{\n  key carrid,\n  key connid,\n  key fldate,\n  key bookid,\n      customid,\n      _Flight\n}\n\n// 부모: ZI_Flight\ndefine root view entity ZI_Flight\n  as select from sflight\n  composition of many ZI_Booking as _Booking\n{\n  key carrid,\n  key connid,\n  key fldate,\n      _Booking\n}",""],
["CDS: 선택 목록 (element, KEY, AS)","abencds_select_list_entry_v2.htm","cds",0,"View Entity의 중괄호 { } 안에 쉼표로 나열하는 요소 목록이에요. 필드, 경로 식, 리터럴, 파라미터, 세션 변수, 식, 함수, 공개할 Association을 쓸 수 있고, KEY로 키 요소를 표시해요.","define view entity ZI_FlightList\n  as select from sflight\n  association [1..1] to scarr as _Carrier\n    on $projection.carrid = _Carrier.carrid\n{\n      @EndUserText.label: '항공사'\n  key carrid,\n  key connid,\n  key fldate                         as FlightDate,\n      _Carrier.carrname              as CarrierName,\n      'X'                            as Flag,\n      $session.user                  as UserName,\n      seatsmax - seatsocc            as FreeSeats,\n      cast( price as abap.dec( 15, 2 ) ) as PriceDec,\n      _Carrier\n}",""],
["CDS: WHERE, GROUP BY, HAVING (View Entity)","abencds_select_clauses_v2.htm","cds",0,"View Entity SELECT의 선택 절이에요. WHERE로 행을 거르고, GROUP BY로 같은 값끼리 묶고(집계 함수를 쓰면 꼭 필요), HAVING으로 묶은 결과를 다시 걸러요. ORDER BY는 없어요.","define view entity ZI_CarrierStat\n  as select from sflight\n{\n  key carrid,\n      count( * )                     as Flights,\n      sum( seatsocc )                as Occupied,\n      max( price )                   as MaxPrice,\n      currency\n}\nwhere fldate >= $session.system_date\ngroup by carrid, currency\nhaving count( * ) > 10",""],
["CDS: UNION, INTERSECT, EXCEPT (View Entity)","abencds_union_v2.htm","cds",0,"여러 SELECT 결과를 하나로 합치는 집합 연산자예요. UNION은 합치고(ALL이 없으면 중복 제거), INTERSECT는 모두에 있는 행만, EXCEPT는 첫 결과에서 뒤 결과에 있는 행을 뺀 것만 남겨요. 뷰에 Metadata.ignorePropagatedAnnotations: true가 꼭 필요해요.","@Metadata.ignorePropagatedAnnotations: true\ndefine view entity ZI_AllCities\n  as select from spfli\n{\n  key cityfrom as City,\n  key countryfr as Country\n}\nunion\n  select from spfli\n{\n  key cityto   as City,\n  key countryto as Country\n}",""]
);

Object.assign(DETAIL, {
"CDS: DEFINE VIEW ENTITY": {
  src: ["abencds_v2_views.htm", "abencds_view_entity_anno.htm", "abencds_define_root_view_v2.htm"],
  p: [
    "모양은 [@엔티티 어노테이션 ...] [@뷰 엔티티 어노테이션 ...] [DEFINE] [ROOT] VIEW ENTITY 이름 [parameter_list] AS select_statement [;] 이에요. DEFINE과 끝의 세미콜론은 생략할 수 있어요.",
    "이름은 최대 30자이고 대소문자를 가리지 않아요(안에서는 대문자로 바뀌어요). DDL 소스 이름과 엔티티 이름이 같아야 해요. 이름은 AS ABAP의 전역 타입 네임스페이스에 들어가서, ABAP에서 TYPE zi_flight, TYPE TABLE OF zi_flight 처럼 구조 타입으로 쓸 수 있어요. 다만 DDIC 객체(테이블 필드 등)의 타입으로는 쓸 수 없어요.",
    "View Entity는 CDS SQL 엔티티라서 다른 CDS 엔티티의 데이터 소스, ABAP SQL 읽기 문장([[SELECT, FROM (데이터 소스)]])의 데이터 소스로 쓸 수 있어요. ABAP SQL로 CDS 엔티티를 읽으면 그 문장은 [[ABAP SQL 엄격 모드 (Strict Mode)]]로 검사돼요.",
    "ROOT를 붙이면 이 엔티티가 RAP 비즈니스 객체의 루트 엔티티가 돼요. 루트는 BO마다 정확히 하나이고, 부모가 없으며, COMPOSITION으로 자식을 가질 수 있어요(없어도 돼요). EXTEND VIEW ENTITY로 일반 뷰를 루트로 바꿀 수는 없어요.",
    "CDS Role(DEFINE ROLE)이 이 엔티티에 정의돼 있으면 ABAP SQL로 읽을 때 접근 제어가 자동으로 적용돼요. @AccessControl.authorizationCheck: #NOT_ALLOWED나 ABAP SQL의 WITH PRIVILEGED ACCESS로 끌 수 있어요."
  ],
  g: [
    ["View Entity 전용 어노테이션", [
      ["AbapCatalog.dataMaintenance", "ADT Data Preview 같은 도구에서 보기 제한: #RESTRICTED(기본), #DISPLAY_ONLY, #NOT_ALLOWED", "#RESTRICTED"],
      ["AbapCatalog.entityBuffer.definitionAllowed", "테이블 버퍼링(엔티티 버퍼) 허용. 기본 false, 값 없이 쓰면 true", "true"],
      ["AbapCatalog.viewEnhancementCategory[ ]", "확장 허용 범위: #PROJECTION_LIST(기본, 선택 목록·Association 추가), #GROUP_BY·#UNION(#PROJECTION_LIST와 함께, 집계·집합 연산자 뷰 확장 허용), #NONE(확장 금지)", "[#PROJECTION_LIST, #UNION]"],
      ["AbapCatalog.extensibility.dataSources[ ] / allowNewDatasources", "확장에서 쓸 수 있는 데이터 소스·Association 별칭 목록. allowNewDatasources는 View Entity에서는 false여야 해요(true는 Projection View만)", "['_Carrier']"],
      ["AccessControl.authorizationCheck", "#CHECK, #NOT_REQUIRED(기본), #MANDATORY, #NOT_ALLOWED, #PRIVILEGED_ONLY", "#CHECK"],
      ["DataAging.noAgingRestriction", "true면 ABAP SQL이 옛(aged) 데이터까지 모두 읽어요. 기본 false(현재 데이터만)", "true"],
      ["Metadata.ignorePropagatedAnnotations", "true면 이 뷰의 직접·파생 어노테이션만 평가하고, 아래 뷰에서 상속된 것은 무시해요", "true"],
      ["ObjectModel.usageType.dataClass", "#TRANSACTIONAL, #MASTER, #ORGANIZATIONAL, #CUSTOMIZING, #META, #MIXED(기본)", "#TRANSACTIONAL"],
      ["ObjectModel.usageType.serviceQuality", "#A(대량 트랜잭션), #B, #C(단건 조회), #D(분석), #X(특수, 기본), #P(계층 구조용)", "#C"],
      ["ObjectModel.usageType.sizeCategory", "스캔할 데이터 양: #S(<1천, 기본), #M(<10만), #L(<1천만), #XL(<1억), #XXL(1억 이상)", "#L"]
    ], ["어노테이션", "뜻", "값 예"]],
    ["서비스 품질 등급 규칙 (ObjectModel.usageType.serviceQuality)", [
      ["#A", "DDIC 테이블 3개 이하, 함수 호출·대량 집계 금지, 키로 한 행 읽기 1ms(필드 목록)/2ms(*) 미만", ""],
      ["#B", "테이블 5개 이하, 함수 호출·대량 집계 금지, 한 행 2ms/5ms 미만", ""],
      ["#C", "테이블 15개 이하, 대량 집계 금지, 한 행 10ms/20ms 미만", ""],
      ["#D", "테이블 100개 이하, 실제 데이터로 성능을 테스트·감시", ""],
      ["#X / #P", "#X는 100개 넘게 가능(테스트 필수), #P는 계층 구조용으로 업무 앱에서 직접 쓰지 않아요", ""]
    ], ["등급", "조건", "예"]]
  ],
  n: [
    "View Entity에는 클라이언트 처리 어노테이션, @AbapCatalog.sqlViewName, @AbapCatalog.compiler.compareFilter, @AbapCatalog.preserveKey, @AbapCatalog.buffering.*, @AbapCatalog.dbHints를 쓸 수 없어요. DB 힌트는 프레임워크 어노테이션 @Consumption.dbHints를 써요.",
    "LRAW·LCHR 타입 요소가 있는 뷰는 AbapCatalog.viewEnhancementCategory[#NONE]이 필수예요. #UNION은 이름과 달리 EXCEPT·INTERSECT 뷰 확장도 허용해요.",
    "클라이언트 독립 접근을 하는 뷰에는 접근 제어가 동작하지 않으니 #NOT_ALLOWED를 권해요.",
    "전송된 뒤에는 View Entity 이름을 바꿀 수 없어요. 엔티티 종류를 바꾸는 방법은 [[CDS: 순환 의존과 엔티티 종류 바꾸기]]를 봐요.",
    "옛 DDIC-based View와 비교는 [[CDS: DEFINE VIEW (DDIC-based View, 쓰지 말 것)]]를 봐요."
  ]
},
"CDS: View Entity 클라이언트 처리": {
  g: [
    ["조인할 때 자동으로 붙는 클라이언트 조건", [
      ["종속 + 종속", "INNER/LEFT/RIGHT OUTER JOIN은 ON 조건에 두 클라이언트 열 비교를 더해요. CROSS JOIN은 클라이언트 열 ON 조건을 가진 INNER JOIN으로 바뀌어요.", ""],
      ["독립(왼쪽) + 종속(오른쪽)", "LEFT OUTER JOIN이면 ON 조건에 오른쪽 클라이언트 열 = $session.client를 더해요.", ""],
      ["종속(왼쪽) + 독립(오른쪽)", "RIGHT OUTER JOIN이면 ON 조건에 왼쪽 클라이언트 열 = $session.client를 더해요.", ""],
      ["독립 + 독립", "아무것도 더하지 않아요.", ""],
      ["클라이언트 종속 DB 테이블 접근", "WHERE에 클라이언트 열 = $session.client 비교를 더해요. 클라이언트 종속 CDS 엔티티만 읽을 때는 더하지 않아요.", ""]
    ], ["경우", "자동 처리", "예"]]
  ],
  n: [
    "한 번의 읽기로 여러 클라이언트 데이터를 볼 수 없어요. ABAP SQL의 USING CLIENT / CLIENTS(→ [[ABAP SQL: 클라이언트 처리 (USING CLIENT, CLIENTS)]])와 옛 CLIENT SPECIFIED는 View Entity에 쓸 수 없어요.",
    "Native SQL이나 AMDP로 클라이언트 종속 뷰의 DB 객체를 읽으면 HANA 세션 변수 CDS_CLIENT 값이 맞아야 해요. AMDP 프로시저는 AMDP OPTIONS CDS SESSION CLIENT를 꼭 지정해야 하고(없으면 문법 오류), CDS Table Function으로 쓰는 AMDP 함수는 ABAP SQL이 값을 채워 줘요. HANA가 아닌 DB에서는 ABAP SQL 밖에서 세션 변수 값이 보장되지 않아요."
  ]
},
"CDS: WITH PARAMETERS (입력 파라미터)": {
  src: ["abencds_parameter_v2.htm", "abencds_select_parameters_v2.htm", "abencds_f1_param.htm", "abencds_typing.htm"],
  p: [
    "파라미터 정의 모양은 [@parameter_annot ...] pname : typing [@<parameter_annot ...] 이에요. 쉼표로 여러 개를 나열해요. 이름은 일반 이름 규칙을 따르고, 슬래시(/)를 쓸 수 없고, TRESE 테이블의 예약어도 안 돼요. 파라미터 이름은 요소·공개 Association과 같은 네임스페이스라서 겹치면 안 돼요. Table Function에서는 connection이라는 이름을 못 써요.",
    "typing은 DDIC Built-in 타입(abap.char( 10 ) 등), DDIC Data Element, CDS 사용자 정의 타입(Simple Type 등) 중 하나예요. 지금은 기본(elementary) 타입만 되고 구조·테이블 파라미터는 없어요. abap.accp, abap.geom_ewkb, abap.rawstring은 안 되고, abap.string은 View Entity와 Table Function 파라미터에서만 돼요.",
    "파라미터를 정의할 수 있는 엔티티: View Entity, Analytical Projection View, Table Function, Hierarchy, Custom Entity, Abstract Entity, (옛) DDIC-based View.",
    "실제 값 넘기기: CDS DDL에서는 엔티티 이름 바로 뒤에 ( pname1 : act1, pname2 : act2 )를 써요. 실제 값으로는 리터럴, 이 뷰의 파라미터, 세션 변수, CDS 열거 상수를 쓸 수 있어요. ABAP SQL에서는 콜론 대신 = 을 써요(→ [[SQL 파라미터 전달 (CDS 입력 파라미터)]])."
  ],
  g: [
    ["$parameters.pname을 쓸 수 있는 곳 (View Entity)", [
      ["선택 목록 요소", "별칭(AS)이 꼭 필요하고, 별칭은 파라미터 이름과 달라야 해요", "$parameters.p_date as KeyDate"],
      ["산술식, 집계식, CASE, CAST, 내장 함수의 피연산자", "타입이 맞아야 해요", "price * $parameters.p_rate"],
      ["WHERE·HAVING 조건의 오른쪽", "", "where fldate >= $parameters.p_date"],
      ["JOIN·Association ON 조건의 오른쪽", "", "on _F.carrid = $parameters.p_carr"],
      ["경로 식 필터·기본 필터 조건의 오른쪽", "", "_Flight[ fldate = $parameters.p_date ]"]
    ], ["위치", "규칙", "예"]],
    ["실제 파라미터 타입 맞추기", [
      ["같은 타입", "가장 좋아요", ""],
      ["문자형 → 길이가 다른 문자형", "허용", ""],
      ["숫자형 → 값 범위가 더 큰 숫자형", "허용", ""],
      ["Table Function에 abap.string", "FROM 뒤 Table Function의 파라미터·실제 값은 string도 돼요(Geo 같은 긴 값용)", ""]
    ], ["경우", "가능 여부", "예"]]
  ],
  n: [
    "@Environment.systemField로 표시한 파라미터는 ABAP SQL에서 값을 생략하면 해당 시스템 값(#SYSTEM_DATE 등)이 자동으로 넘어가요. 어노테이션은 [[CDS: ABAP 어노테이션 목록 (AbapCatalog, AccessControl, Semantics ...)]]을 봐요.",
    "지금은 View Entity, Table Function, Hierarchy를 데이터 소스로 쓸 때 실제 파라미터를 넘길 수 있어요. 선택 목록에서 Association을 공개할 때는 대상의 파라미터에 값을 넘길 수 없어요."
  ]
},
"CDS: SELECT (View Entity)": {
  src: ["abencds_data_source_v2.htm"],
  p: [
    "모양: SELECT [DISTINCT] FROM data_source [association1 association2 ...] { select_list } [clauses]. View Entity 정의에서는 AS select from ... 처럼 이어 써요.",
    "데이터 소스(data_source)는 DDIC DB 테이블, View Entity, Table Function, Hierarchy, (옛) DDIC-based View예요. 이름을 직접 쓰거나 경로 식(path_expr)으로 지정하고, 파라미터가 있으면 실제 값을 넘기고, AS로 별칭을 붙이고, JOIN으로 이어요. 경로 식의 Association 대상으로 Non-SQL 엔티티(Custom Entity 등)는 안 돼요.",
    "DISTINCT는 모든 열을 비교해서(키 필드만이 아니에요) 중복 행을 없애요. DISTINCT를 쓰면 LCHR, LRAW, STRING, RAWSTRING, GEOM_EWKB 타입 요소를 쓸 수 없어요."
  ],
  g: [
    ["SELECT의 구성", [
      ["FROM data_source", "읽을 데이터 소스와 JOIN", "from sflight as f inner join scarr as c on ..."],
      ["association ...", "이 뷰에서 쓸 Association 정의 (→ CDS: ASSOCIATION (View Entity))", "association [1..1] to scarr as _Carrier on ..."],
      ["{ select_list }", "요소 목록 (→ CDS: 선택 목록 (element, KEY, AS))", "{ key carrid, price }"],
      ["WHERE / GROUP BY / HAVING", "행 거르기·묶기 (→ CDS: WHERE, GROUP BY, HAVING (View Entity))", "where carrid = 'LH'"],
      ["UNION / INTERSECT / EXCEPT", "다른 SELECT와 합치기", "union all select from ..."]
    ], ["부분", "하는 일", "예"]]
  ],
  n: [
    "FROM 뒤를 경로 식으로 쓰고 이 뷰가 Association도 정의하면, Association ON 조건에 경로 식을 쓸 수 없어 충돌이 생겨요. ON 조건에 $projection을 쓰거나, 데이터 소스에 별칭을 주거나, Association 대상 이름을 접두사로 써서 피해요.",
    "SELECT *(전체 필드)와 ORDER BY는 View Entity에서 지원하지 않아요. 정렬은 ABAP SQL의 ORDER BY로 해요. 엔티티 종류별로 쓸 수 있는 데이터 소스는 [[CDS: 데이터 소스 매트릭스와 공통 DDL 요소]]를 봐요."
  ]
},
"CDS: JOIN (View Entity)": {
  g: [
    ["조인 종류", [
      ["[INNER] [cardinality] JOIN ... ON cds_cond", "ON 조건이 맞는 행만 남겨요. JOIN만 써도 INNER예요.", "inner join scarr as c on c.carrid = f.carrid"],
      ["LEFT OUTER [cardinality] JOIN ... ON cds_cond", "왼쪽 행은 모두 남기고, 맞는 짝이 없으면 오른쪽 요소는 NULL이에요(ABAP SQL로 읽으면 타입별 초기값)", "left outer to one join spfli as p on ..."],
      ["RIGHT OUTER JOIN ... ON cds_cond", "오른쪽 행을 모두 남겨요. cardinality는 쓸 수 없어요.", ""],
      ["CROSS JOIN", "두 소스의 모든 조합(곱). ON 조건이 없어요. 행 수 = 왼쪽 × 오른쪽", "cross join t000"],
      ["cardinality", "INNER·LEFT OUTER에만. 소스와 대상, 또는 대상만 적어요: EXACT ONE / MANY / ONE TO EXACT ONE / MANY / ONE, 또는 TO ONE, TO EXACT ONE, TO MANY. SQL Optimizer가 필요 없는 조인을 빼는 데 써요", "left outer to one join"]
    ], ["모양", "하는 일", "예"]],
    ["ON 조건 규칙", [
      ["연산자", "비교 연산자, BETWEEN, LIKE, IS [NOT] NULL, IS [NOT] INITIAL, NOT/AND/OR", ""],
      ["피연산자", "양쪽 데이터 소스의 필드, 리터럴, 파라미터, 세션 변수 등(오른쪽). 경로 식은 쓸 수 없어요", ""],
      ["필드 접두사", "필드마다 데이터 소스 이름이나 별칭을 붙여요", "f.carrid = c.carrid"]
    ], ["대상", "규칙", "예"]]
  ],
  order: "괄호가 없으면 INNER·OUTER 조인은 ON 조건 배치로 묶여요: 왼쪽부터 가장 가까운 ON 조건이 해당 JOIN에 붙고 그 부분이 암시적으로 괄호 쳐져요. CROSS JOIN은 왼쪽부터 평가해요. ( )로 순서를 명시할 수 있어요.",
  n: [
    "CROSS JOIN끼리만 섞으면 순서와 상관없이 결과가 같지만, INNER·OUTER와 섞으면 순서·괄호에 따라 결과가 달라질 수 있어요.",
    "cardinality를 실제 데이터와 다르게 적으면 결과가 정의되지 않을 수 있어요. 조인의 클라이언트 조건은 [[CDS: View Entity 클라이언트 처리]]처럼 자동으로 붙어요. ABAP SQL의 조인은 [[SELECT, FROM (데이터 소스)]]를 봐요."
  ]
},
"CDS: ASSOCIATION (View Entity)": {
  src: ["abencds_association_v2.htm", "abencds_assoc_join_v2.htm", "abencds_cardinality_v2.htm"],
  p: [
    "모양: ASSOCIATION [cardinality] [TO] target [AS _assoc] ON cds_cond [WITH DEFAULT FILTER cds_cond]. 현재 뷰가 Association 소스(source), target이 Association 대상(target)이에요. 대상은 DB 테이블, View Entity, Projection View, DDIC-based View, Table Function, Hierarchy, Abstract Entity, Custom Entity가 될 수 있어요.",
    "Association을 경로 식에서 쓰면 DB에서 조인으로 바뀌어요(소스가 왼쪽, 대상이 오른쪽, ON 조건이 조인 조건). 조인과 비교한 장점은 한 번 정의해서 여러 곳에서 다시 쓸 수 있고 복잡한 조인을 직접 쓰지 않아도 된다는 점이에요.",
    "대상이 Non-SQL 엔티티(Custom Entity, Abstract Entity)면 조인이 생기는 곳(경로 식 등)에 쓸 수 없어요. 대상이 Projection View면 경로 식에 쓸 수 없고 대상 필드를 선택 목록에 넣을 수도 없어요(공개만 가능)."
  ],
  g: [
    ["추가 부분", [
      ["cardinality (말로)", "OF {EXACT ONE | MANY | ONE} TO {EXACT ONE | MANY | ONE}: 소스와 대상 카디널리티를 함께 적어요. 이때 TO 키워드는 빼요. 권장 방식이에요(일부 경우 성능이 더 좋아요)", "association of many to one ZI_Carrier as _Carrier"],
      ["cardinality (숫자)", "[min..max]: 대상 카디널리티만 적어요. 소스는 암시적으로 MANY예요", "association [0..*] to sflight as _Flight"],
      ["cardinality 생략", "암시적으로 many-to-one이에요. 항상 명시하기를 권해요", "association to scarr as _Carrier"],
      ["AS _assoc", "Association 이름. 생략하면 대상 이름이 돼요. _로 시작하기를 권해요", "as _Carrier"],
      ["ON cds_cond", "관계 조건. 소스 필드는 데이터 소스 이름(별칭), 대상 필드는 _assoc. 접두사, 선택 목록 요소는 $projection. 접두사", "on $projection.carrid = _Carrier.carrid"],
      ["WITH DEFAULT FILTER cds_cond", "경로 식에서 필터를 안 주면 이 조건을 필터로 써요. 필터를 주면 그것으로 대체돼요", "with default filter _Flight.fldate > '20260101'"]
    ], ["추가", "뜻", "예"]],
    ["ON 조건 규칙", [
      ["연산자", "모든 비교 연산자, BETWEEN, LIKE, IS [NOT] NULL, IS [NOT] INITIAL, NOT/AND/OR", ""],
      ["왼쪽(lhs)", "두 데이터 소스의 필드. 비교 연산자면 타입 없는 리터럴도 가능해요.", ""],
      ["오른쪽(rhs)", "두 데이터 소스의 필드, 타입 없는 리터럴, 파라미터, 세션 변수. LIKE면 문자 리터럴만", ""],
      ["금지", "경로 식, CDS 식, 타입 리터럴(지금은 미지원)", ""],
      ["공개할 때", "Association을 선택 목록에 공개하면 ON 조건의 소스 필드도 선택 목록에 있어야 해요. $projection이 경로 식·리터럴·식을 가리키면 그 Association은 공개할 수 없어요", ""]
    ], ["대상", "규칙", "예"]],
    ["Association과 조인 (언제 조인이 생기나)", [
      ["FROM 뒤에 경로 식", "INNER JOIN이 생겨요", "from spfli._Carrier"],
      ["선택 목록에 공개만", "조인이 생기지 않아요. DB SQL에도 나타나지 않아요", "_Carrier"],
      ["대상 필드를 선택 목록에", "LEFT OUTER JOIN이 생겨요", "_Carrier.carrname"],
      ["WHERE에 경로 식", "LEFT OUTER JOIN(many to one)이 생겨요", "where _Carrier.currcode = 'EUR'"],
      ["다른 뷰가 공개된 Association을 사용", "그 뷰에서 LEFT OUTER JOIN이 생겨요", ""],
      ["ABAP SQL 경로 식", "LEFT OUTER JOIN이 생겨요", "SELECT \\_carrier-carrname ..."]
    ], ["사용 방법", "DB에서", "예"]]
  ],
  n: [
    "경로 식으로 만들어지는 LEFT OUTER JOIN은 to-one 카디널리티면 TO ONE, 그 밖이면 TO MANY가 붙어 HANA 최적화에 쓰여요. 실제 데이터와 맞지 않으면 결과가 정의되지 않을 수 있으니 데이터에 맞게 적어요. 맞지 않는 카디널리티는 보통 문법 검사 경고가 나요.",
    "말로 쓰는 문법과 숫자 문법을 섞을 수 없어요. 말로 쓰는 문법은 View Entity, Projection View, Custom Entity, Abstract Entity에서만 돼요. to-child Association의 소스 카디널리티는 EXACT ONE이어야 해요.",
    "숫자 카디널리티를 검사할 때는 ON 조건과 함께 기본 필터도 고려해요.",
    "자기 자신을 대상으로 하는 self Association은 정의한 뷰 안에서 조인이 생기는 곳에 쓸 수 없어요. 공개된 self Association은 [[CDS: DEFINE HIERARCHY]]나 ABAP SQL HIERARCHY 생성기의 계층 Association으로 쓸 수 있어요.",
    "조인 종류 바꾸기·필터 등 경로 식 속성은 [[CDS: 경로 식 (path_expr, 필터, 카디널리티, 조인 종류)]]를 봐요. ABAP SQL에서 쓰는 법은 [[SQL 경로 식 (\\_assoc)]]을 봐요. 순환 의존은 대량 활성화 문제를 일으키니 피해요."
  ]
},
"CDS: COMPOSITION, ASSOCIATION TO PARENT": {
  src: ["abencds_to_parent_assoc_v2.htm"],
  p: [
    "COMPOSITION [cardinality] [OF] target [AS _compos] 은 to-child Association이에요. ON 조건을 직접 쓰지 않고, 자식의 to-parent Association ON 조건에서 자동으로 만들어요. WITH DEFAULT FILTER도 쓸 수 없어요. 말로 쓰는 카디널리티의 소스 쪽은 EXACT ONE이어야 하고 생략하면 EXACT ONE이에요.",
    "ASSOCIATION TO PARENT target [AS _assoc] ON $projection.cds_cond 는 자식에서 부모를 가리켜요. ON 조건이 꼭 필요하고, 카디널리티는 직접 쓸 수 없고 to-one으로 만들어져요. 기본 필터도 안 돼요.",
    "순서가 중요해요. 자식이 먼저 to-parent Association을 정의해야 부모에서 COMPOSITION을 쓸 수 있어요(반대면 문법 오류). 지울 때는 to-child를 먼저 지워야 to-parent를 지울 수 있어요."
  ],
  g: [
    ["규칙", [
      ["대상 엔티티", "View Entity, DDIC-based View, Abstract Entity, Custom Entity", ""],
      ["자식 하나의 부모", "자식은 정확히 하나의 to-child Association의 대상이에요(부모가 하나)", ""],
      ["루트", "to-child의 대상은 루트일 수 없어요. 루트는 to-parent를 정의할 수 없어요", ""],
      ["자식의 to-parent", "정확히 하나, 자기 자신(self) 대상 불가, 같은 소스의 to-child 대상과 달라야 해요", ""],
      ["키", "to-parent를 정의한 자식, 또는 to-child·to-parent가 있는 뷰는 키 필드가 하나 이상 있어야 해요", ""],
      ["공개", "to-parent 이름은 선택 목록에 정확히 한 번, 속성·별칭 없이 써야 해요", "_Flight"],
      ["경로 식", "COMPOSITION 대상을 경로 식으로 지정할 수 없어요", ""],
      ["손자", "자식은 다시 부모가 되어 COMPOSITION을 가질 수 있어요", ""]
    ], ["대상", "규칙", "예"]]
  ],
  n: [
    "부모-자식 구조는 RAP의 Behavior Definition과 함께 쓰여요. 구조 그림은 [[CDS: DEFINE VIEW ENTITY]]의 루트 설명을 봐요."
  ]
},
"CDS: 선택 목록 (element, KEY, AS)": {
  src: ["abencds_select_list_v2.htm", "abencds_element_annotations_v2.htm", "abencds_select_list_association_v2.htm"],
  p: [
    "요소 이름은 뷰 안에서 유일해야 하고, 파라미터와 같은 네임스페이스예요. 필드는 원래 이름이 요소 이름이 되고 AS로 바꿀 수 있어요. 리터럴·파라미터·세션 변수·식·함수·CASE·CAST·열거 상수·$projection 재사용 식은 AS 별칭이 꼭 필요해요.",
    "조인을 쓰는 뷰에서는 모든 요소에 데이터 소스 접두사(sflight.carrid)가 필요해요. 이름이 유일해도 마찬가지예요.",
    "KEY는 키 요소를 표시해요. 키 요소는 선택 목록 맨 앞에 빈틈없이 와야 해요. ABAP SQL의 ORDER BY PRIMARY KEY, 접근 제어, 엔티티 버퍼가 키를 써요. 그 밖에는 의미를 적는 용도이고 DB 고유성을 보장하지 않아요. to-child·to-parent가 없으면 키 없이 정의할 수 있어요.",
    "Association 공개(expose_assoc): 경로 식을 요소로 쓰면 마지막 Association이 다른 CDS와 ABAP SQL에 공개돼요. 공개한 뷰가 새 Association 소스가 돼요. 공개된 Association은 선택 목록에는 있지만 결과 집합이나 ABAP 구조 타입의 구성 요소는 아니에요. 필터 조건을 붙여 공개하면 별칭이 꼭 필요하고, 일반 Association은 별칭을 바꿔 여러 번 공개할 수 있어요(to-child·to-parent는 안 돼요)."
  ],
  g: [
    ["요소 종류", [
      ["field [AS alias]", "데이터 소스의 필드", "carrid, f.price as Price"],
      ["expose_assoc [AS alias]", "Association(일반·to-child·to-parent) 공개", "_Carrier"],
      ["path_expr.element [AS alias]", "Association 대상의 필드. 결과에 포함돼요", "_Carrier.carrname"],
      ["literal AS alias", "리터럴", "'X' as Flag"],
      ["$parameters.p AS alias", "파라미터 (별칭은 파라미터 이름과 달라야 해요)", "$parameters.p_date as KeyDate"],
      ["$session.v AS alias", "세션 변수", "$session.user as UserName"],
      ["aggr_expr / arith_expr / builtin_func / case_expr / cast_expr AS alias", "집계식, 산술식, 내장 함수, CASE, CAST", "sum( seatsocc ) as Occ"],
      ["SQL 스칼라 함수 AS alias", "CDS 스칼라 함수 호출", "ZSF_ADD_TAX( ... ) as Gross"],
      ["$projection.elem (reuse_exp) AS alias", "같은 목록의 앞 식 재사용", "$projection.FreeSeats * 2 as X"],
      ["EnumConstant AS alias", "CDS 열거 상수", "ZT_STATUS.#CANCELLED as St"]
    ], ["모양", "뜻", "예"]],
    ["추가", [
      ["@element_annot", "요소 앞에 붙이는 어노테이션. View Entity는 어노테이션 정의가 있는지 엄격히 검사해요", "@EndUserText.label: '가격'"],
      ["KEY", "키 요소 표시", "key carrid"],
      ["AS alias", "요소 이름 지정", "fldate as FlightDate"]
    ], ["추가", "뜻", "예"]]
  ],
  n: [
    "DF16_DEC, DF34_DEC, DF16_RAW, DF34_RAW, DF16_SCL, DF34_SCL, PREC, VARC 타입 요소는 쓸 수 없어요. 클라이언트 필드는 선택 목록에 넣을 수 없어요(자동 처리).",
    "CHAR 요소는 최대 1333자예요. LRAW·LCHR 요소는 뷰 맨 끝에 하나만 둘 수 있고, 바로 앞에 최대 길이를 담은 INT2·INT4 필드가 있어야 해요.",
    "*(전체 필드와 Association 공개)는 View Entity에서 쓸 수 없어요.",
    "공개된 Association의 어노테이션은 CL_DD_DDL_ANNOTATION_SERVICE로 평가할 때 앞 단계 공개에서 상속돼요. 요소 어노테이션 목록은 [[CDS: ABAP 어노테이션 목록 (AbapCatalog, AccessControl, Semantics ...)]]을 봐요."
  ]
},
"CDS: WHERE, GROUP BY, HAVING (View Entity)": {
  src: ["abencds_where_clause_v2.htm", "abencds_group_by_v2.htm", "abencds_having_clause_v2.htm"],
  p: [
    "WHERE cds_cond: 조건에 맞는 행만 결과에 넣어요. 조건의 필드가 선택 목록에 없어도 돼요.",
    "GROUP BY field1, ..., path_expr1, ...: 같은 값을 가진 행을 한 행으로 묶어요. 선택 목록에 집계식이 있으면 꼭 써야 하고, 집계식이 아닌 요소는 모두 GROUP BY에 있어야 해요. 데이터 소스의 원래 이름으로 써야 하고 AS 별칭은 못 써요. 선택 목록에 있는 필드·경로 식만 쓸 수 있어요. LCHR, LRAW, STRING, RAWSTRING, GEOM_EWKB 타입은 안 돼요.",
    "HAVING cds_cond: GROUP BY와 함께만 쓰고, 묶은 결과에서 조건에 맞지 않는 행을 지워요. 집계식을 쓸 수 있어요.",
    "조인이 있는 뷰에서는 세 절 모두 필드에 데이터 소스 접두사가 필요해요."
  ],
  g: [
    ["절별 피연산자", [
      ["WHERE 연산자", "모든 비교 연산자, BETWEEN, LIKE, IS [NOT] NULL, IS [NOT] INITIAL, NOT/AND/OR", ""],
      ["WHERE 왼쪽", "필드, 경로 식, 내장 함수, SQL 스칼라 함수, CAST, 열거 상수. 비교 연산자면 리터럴·CASE·산술식도, IS NULL이면 CASE도", "where _Carrier.currcode = 'EUR'"],
      ["WHERE 오른쪽", "필드, 경로 식, 리터럴, 파라미터, 세션 변수, CAST, 내장 함수, 스칼라 함수, 열거 상수. 비교 연산자면 CASE·산술식도. LIKE면 문자 리터럴만", "where fldate >= $session.system_date"],
      ["HAVING 연산자", "비교 연산자, LIKE, IS [NOT] NULL, NOT/AND/OR. BETWEEN과 IS INITIAL은 안 돼요", ""],
      ["HAVING 왼쪽", "필드, 경로 식, 집계식, CASE, 산술식", "having sum( seatsocc ) > 100"],
      ["HAVING 오른쪽", "선택 목록 요소, 집계식, 리터럴, 파라미터, 경로 식, CASE, 산술식. LIKE면 문자 리터럴만", ""],
      ["경로 식 조건", "WHERE·HAVING의 경로 식은 Non-SQL 대상이 없고 모든 Association이 to-one(또는 to-one 속성 지정)이어야 해요", "_Carrier.carrname"]
    ], ["대상", "규칙", "예"]]
  ],
  order: "WHERE(행 선택) → GROUP BY(묶기) → 집계 계산 → HAVING(묶은 결과 거르기) 순서로 평가해요.",
  n: [
    "View Entity는 ORDER BY를 지원하지 않아요. 일부 DB가 뷰의 ORDER BY를 지원하지 않고, 뷰를 여러 층 쌓거나 복잡한 조인에서 결과가 정의되지 않을 수 있어서예요.",
    "조건 문법 자세히는 [[CDS: 조건 (cds_cond)]], 집계식은 [[CDS: 집계식 (SUM, COUNT, AVG ...)]]를 봐요."
  ]
},
"CDS: UNION, INTERSECT, EXCEPT (View Entity)": {
  src: ["abencds_set_operators.htm", "abencds_except_v2.htm", "abencds_intersect_v2.htm"],
  p: [
    "UNION [ALL] select_statement: 결과를 합쳐요. ALL이 없으면 먼저 모두 합친 뒤 모든 열(키만이 아니에요)이 같은 중복 행을 하나만 남겨요. INTERSECT select_statement: 모든 결과에 있는 서로 다른 행만 남겨요. EXCEPT select_statement: 첫 결과에서 뒤 결과에 있는 행을 빼고 서로 다른 행만 남겨요.",
    "공통 조건: 각 SELECT 결과의 요소 수가 같고 같은 위치끼리 타입이 호환돼야 해요. 결과가 다시 다음 집합 연산의 왼쪽이 될 수 있어요. 뷰에 @Metadata.ignorePropagatedAnnotations: true가 꼭 있어야 해요.",
    "첫 SELECT가 뷰의 모양(signature)을 정해요. 요소 이름(별칭 포함)과 키 요소는 모든 SELECT에서 같아야 하고(다르면 문법 오류), 요소 어노테이션은 첫 SELECT에만 쓸 수 있어요. DDIC 타입은 첫 SELECT 목록이 정하고, DB는 모든 열의 값 범위를 덮는 타입으로 결과를 만들어요.",
    "UNION은 ( )로 중첩할 수 있어요. 안쪽 UNION을 먼저 합쳐요."
  ],
  g: [
    ["타입 규칙", [
      ["UNION ALL", "모든 타입 가능. LRAW·LCHR는 맨 끝 하나만, 바로 앞에 길이용 INT2/INT4 필드", ""],
      ["UNION(ALL 없음), INTERSECT, EXCEPT", "STRING, RAWSTRING, LCHR, LRAW, GEOM_EWKB는 안 돼요", ""],
      ["길이·범위가 다를 때(w)", "첫 SELECT 타입이 뒤 것을 덮지 못하면 경고. 값이 잘리거나 ABAP SQL에서 예외가 날 수 있어요", "char(3) ∪ char(10)"],
      ["길이가 정확히 같아야(l), 소수 자리가 같아야(d)", "원본 호환 표에서 l·d로 표시된 조합", "dec(15,2) ∪ dec(15,2)"]
    ], ["경우", "규칙", "예"]],
    ["금액·수량과 Association (UNION)", [
      ["참조 어노테이션", "ignorePropagatedAnnotations 때문에 사라지니 첫 SELECT에서 다시 써요. CURR·QUAN·계산된 수량은 필수예요.", "@Semantics.amount.currencyCode: 'Currency'"],
      ["합칠 수 있는 짝", "계산된 수량은 계산된 수량끼리만. 금액·수량끼리는 타입이 맞으면 가능. CURR은 소수 자리가 같아야 하고 다른 타입과는 호환되지 않아요(CURR_TO_DECFLOAT_AMOUNT로 변환)", ""],
      ["Association 공개", "모든 SELECT에서 같은 카디널리티, 같은 위치, 같은 의미의 ON 조건으로 공개해야 해요. 별칭 이름은 달라도 돼요", ""]
    ], ["대상", "규칙", "예"]]
  ],
  n: [
    "UNION 뷰에서는 새 Composition을 정의할 수 없어요(데이터 소스에 정의된 to-child·to-parent를 공개하는 것은 돼요). 엔티티 버퍼를 허용한 뷰에서 UNION을 쓰면 키 중복 가능성 때문에 경고가 나요.",
    "UNION으로 합칠 수 있는 SELECT 수의 최대값은 DB마다 달라요. 넘으면 활성화되지 않아요. 첫 SELECT 타입이 짧으면 CAST로 넉넉한 타입을 정해 두는 것이 좋아요. 정규화되지 않은 테이블을 정규화된 모양으로 바꿀 때 UNION이 유용해요.",
    "ABAP SQL의 집합 연산은 [[UNION, INTERSECT, EXCEPT]]를 봐요."
  ],
  chk: ["타입 호환 표(w/l/d)의 칸별 조합은 옮기지 않았어요. 필요하면 abencds_union_v2.htm 표를 확인해요."]
}
});
