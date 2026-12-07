// ===== 원본 전체 묶음 7: ABAP CDS (6) Table Function·Hierarchy·Custom/Abstract Entity·확장·튜닝·서비스 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["CDS: DEFINE TABLE FUNCTION","abencds_f1_define_table_function.htm","cds",0,"CDS Table Function은 결과를 AMDP 테이블 함수(DB 고유 SQL, HANA SQLScript)로 계산하는 CDS 엔티티예요. CDS 쪽에는 파라미터와 결과 요소 목록만 정의하고, IMPLEMENTED BY METHOD로 구현 AMDP 메서드를 연결해요.","// DDL 소스\n@EndUserText.label: '항공사별 좌석 합계'\n@ClientHandling.type: #CLIENT_DEPENDENT\ndefine table function ZTF_CarrierSeats\n  with parameters\n    @Environment.systemField: #CLIENT\n    p_client : abap.clnt,\n    p_from   : abap.dats\n  returns {\n    client   : abap.clnt;\n    key carrid : s_carr_id;\n    seats    : abap.int4;\n  }\n  implemented by method zcl_tf_carrier=>get_seats;\n\n// AMDP 클래스\nCLASS zcl_tf_carrier DEFINITION PUBLIC FINAL.\n  PUBLIC SECTION.\n    INTERFACES if_amdp_marker_hdb.\n    CLASS-METHODS get_seats FOR TABLE FUNCTION ztf_carrierseats.\nENDCLASS.\nCLASS zcl_tf_carrier IMPLEMENTATION.\n  METHOD get_seats BY DATABASE FUNCTION FOR HDB LANGUAGE SQLSCRIPT\n                   OPTIONS READ-ONLY USING sflight.\n    RETURN SELECT mandt AS client, carrid, SUM( seatsocc ) AS seats\n             FROM sflight\n            WHERE mandt = :p_client AND fldate >= :p_from\n            GROUP BY mandt, carrid;\n  ENDMETHOD.\nENDCLASS.",""],
["CDS: DEFINE HIERARCHY","abencds_f1_define_hierarchy.htm","cds",0,"CDS Hierarchy는 부모-자식 Association을 따라 SQL 계층을 만드는 엔티티예요. SOURCE 뷰와 그 뷰가 공개한 self Association(CHILD TO PARENT ASSOCIATION)을 지정하고, 시작 조건·형제 정렬·깊이·고아/순환 처리 같은 옵션을 정해요. SAP HANA에서만 써요.","// 원본 뷰: 직원 → 상사 self Association\ndefine view entity ZI_EmpSource\n  as select from zemployee\n  association [0..1] to ZI_EmpSource as _Manager\n    on $projection.manager = _Manager.empid\n{\n  key empid,\n      manager,\n      name,\n      _Manager\n}\n\n// 계층\ndefine hierarchy ZH_Employee\n  with parameters\n    p_root : abap.char( 10 )\n  as parent child hierarchy(\n    source ZI_EmpSource\n    child to parent association _Manager\n    start where empid = $parameters.p_root\n    siblings order by name ascending\n    depth 5\n    orphans root\n    cycles breakup\n    multiple parents allowed\n  )\n{\n  empid,\n  manager,\n  name,\n  $node.hierarchy_level as HierLevel,\n  $node.hierarchy_rank  as HierRank\n}",""],
["CDS: DEFINE CUSTOM ENTITY","abencds_f1_define_custom_entity.htm","cds",0,"Custom Entity는 SQL이 아니라 ABAP 클래스로 데이터를 읽는 CDS 엔티티예요. CDS에는 요소·파라미터·Association 같은 인터페이스만 정의하고, 데이터는 @ObjectModel.query.implementedBy의 클래스(IF_RAP_QUERY_PROVIDER)가 RAP 쿼리 엔진에 돌려줘요. RAP Unmanaged Query의 바탕이에요.","@EndUserText.label: '외부 항공편 조회'\n@ObjectModel.query.implementedBy: 'ABAP:ZCL_FLIGHT_QUERY'\ndefine custom entity ZCE_ExtFlight\n  with parameters\n    p_date : abap.dats\n{\n  key carrid   : s_carr_id;\n  key connid   : s_conn_id;\n      price    : s_price;\n      currency : s_currcode;\n      _Carrier : association [1..1] to ZI_Carrier\n                   on $projection.carrid = _Carrier.carrid;\n}\n\n// 쿼리 클래스\nCLASS zcl_flight_query DEFINITION PUBLIC FINAL.\n  PUBLIC SECTION.\n    INTERFACES if_rap_query_provider.\nENDCLASS.",""],
["CDS: DEFINE ABSTRACT ENTITY","abencds_f1_define_abstract_entity.htm","cds",0,"Abstract Entity는 DB 객체 없이 타입(구조)과 메타데이터만 정의하는 CDS 엔티티예요. RAP 액션·이벤트의 파라미터 타입처럼 DDIC 구조보다 풍부한 타입이 필요할 때나 데이터 모델 시안을 만들 때 써요.","@EndUserText.label: '예약 액션 파라미터'\ndefine root abstract entity ZA_BookParam\n  with parameters\n    p_mode : abap.char( 1 )\n{\n  key carrid    : s_carr_id;\n  key connid    : s_conn_id;\n      seats     : abap.int4;\n      _Customer : association [0..1] to ZI_Customer\n                    on _Customer.id = $projection.carrid;\n}\n\n// ABAP에서 타입으로\nDATA ls_param TYPE za_bookparam.",""],
["CDS: 데이터 소스 매트릭스와 공통 DDL 요소","abencds_data_source_matrix.htm","cds",0,"CDS 엔티티 종류마다 FROM 뒤에 쓸 수 있는 데이터 소스, Association·Composition 대상이 될 수 있는 엔티티를 정리한 표예요.","// View Entity는 View Entity, Table Function, Hierarchy, DB 테이블을 FROM에 쓸 수 있어요\ndefine view entity ZI_Mix\n  as select from ZTF_CarrierSeats( p_client : $session.client, p_from : abap.dats'20260101' ) as s\n    inner join scarr as c on c.carrid = s.carrid\n{\n  key s.carrid,\n      c.carrname,\n      s.seats\n}",""],
["CDS: EXTEND VIEW ENTITY","abencds_extend_view_entity.htm","cds",0,"View Entity나 Projection View에 요소·Association을 덧붙이는 확장이에요. 원래 뷰를 고치지 않고 별도 DDL 소스로 전송할 수 있고, 원래 요소를 바꾸거나 지울 수는 없어요. Custom Entity와 Abstract Entity는 EXTEND CUSTOM ENTITY, EXTEND ABSTRACT ENTITY로 확장해요.","extend view entity ZI_Flight with\n  association [0..1] to ZI_PlaneType as _ZZPlane\n    on $projection.zzplanetype = _ZZPlane.planetype\n{\n  sflight.planetype   as zzplanetype,\n  sflight.seatsmax_b  as zzseatsbusiness,\n  _ZZPlane\n}\n\n// Custom Entity 확장\nextend custom entity ZCE_ExtFlight with\n{\n  zznote : abap.char( 40 );\n}",""],
["CDS: EXTEND VIEW (DDIC-based View 확장, 쓰지 말 것)","abencds_extend_view.htm","cds",1,"옛 DDIC-based View(DEFINE VIEW)를 확장하고 DDIC Append View를 함께 만드는 문장이에요. DDIC-based View가 쓰지 말 것이 되어서 이 확장도 옛 방식이에요.","@AbapCatalog.sqlViewAppendName: 'ZXFLIGHT_APP'\nextend view ZI_OldFlight with ZX_OldFlight\n{\n  sflight.planetype as zzplanetype\n}","View Entity·Projection View에는 EXTEND VIEW ENTITY를 써요."],
["CDS: 순환 의존과 엔티티 종류 바꾸기","abencds_cycle_problems.htm","cds",0,"CDS 엔티티끼리 데이터 소스·Association으로 서로 의존하다 원래 엔티티로 돌아오면 순환 의존이 생겨 활성화가 어려워져요. 또 이미 활성화·전송된 CDS 엔티티도 소스를 바꿔 다른 종류(예: View Entity → Custom Entity)로 바꿀 수 있어요.","// 순환 예 (피하기)\n// ZI_A: association to ZI_B ... 를 경로 식으로 사용\n// ZI_B: association to ZI_A ... 를 경로 식으로 사용\n// → DB 객체끼리 순환이 생겨 활성화 실패\n\n// 종류 바꾸기: 소스 첫 줄만 바꾸고 규칙에 맞게 고친 뒤 활성화\n// define view entity ZI_Flight as select from sflight { ... }\n// ↓\n// define custom entity ZI_Flight { key carrid : s_carr_id; ... }",""],
["CDS: DEFINE VIEW ENTITY BUFFER (엔티티 버퍼)","abencds_define_view_entity_buffer.htm","cds",0,"View Entity의 테이블 버퍼링 방식을 정하는 튜닝 객체(Tuning Object)예요. 뷰에 @AbapCatalog.entityBuffer.definitionAllowed: true가 있어야 하고, 계층(LAYER)마다 버퍼링 종류를 하나씩 정할 수 있어요.","// View Entity\n@AccessControl.authorizationCheck: #NOT_REQUIRED\n@AbapCatalog.entityBuffer.definitionAllowed: true\ndefine view entity ZI_CarrierBuf\n  as select from scarr\n{\n  key carrid,\n      carrname,\n      currcode\n}\n\n// 엔티티 버퍼 (별도 소스)\ndefine view entity buffer on ZI_CarrierBuf\n  layer customer\n  type generic number of key elements 1",""],
["CDS: SERIES_GENERATE_ (시스템 테이블 함수)","abencds_series_generators.htm","cds",0,"CDS 시스템 엔티티 중 시스템 테이블 함수예요. SERIES_GENERATE_DATE, _INTEGER, _TIME, _TIMESTAMP는 시작값부터 step 간격으로 날짜·숫자·시각·타임스탬프 줄을 만들어 테이블로 돌려줘요. CDS와 ABAP SQL에서 데이터 소스로 써요.","// CDS View Entity\ndefine view entity ZI_MonthSeries\n  as select from series_generate_date(\n    step       : 30,\n    from_value : abap.datn'20260101',\n    to_value   : abap.datn'20261231' )\n{\n  key element_number,\n      generated_period_start,\n      generated_period_end\n}\n\n// ABAP SQL\nSELECT * FROM series_generate_integer( step = 10, from_value = 0, to_value = 100 )\n  ORDER BY element_number\n  INTO TABLE @DATA(lt_series).",""],
["CDS: DEFINE SERVICE","abensrvd_define_service.htm","cds",0,"CDS SDL로 Service Definition을 만들어 CDS 엔티티를 RAP 비즈니스 서비스로 공개해요. EXPOSE로 엔티티를 나열하고, Service Binding이 OData·InA·SQL 같은 프로토콜을 붙여요.","@EndUserText.label: '항공편 서비스'\n@AbapCatalog.extensibility.extensible: true\ndefine service ZUI_FLIGHT_O4\n{\n  expose ZC_Flight  as Flight;\n  expose ZC_Booking as Booking;\n  expose ZI_Carrier as Carrier;\n}",""],
["CDS: EXTEND SERVICE","abensrvd_extend_service.htm","cds",0,"기존 Service Definition에 공개할 엔티티를 덧붙이는 확장이에요. 원래 서비스가 @AbapCatalog.extensibility.extensible: true로 확장을 허용해야 해요.","extend service ZUI_FLIGHT_O4 with\n{\n  expose ZC_ZZPlaneType as ZZPlaneType;\n}",""]
);

Object.assign(DETAIL, {
"CDS: DEFINE TABLE FUNCTION": {
  src: ["abencds_table_functions.htm", "abencds_func_client_handling.htm", "abencds_func_client_handling_obs.htm", "abencds_f1_function_annotations.htm", "abencds_f1_func_parameter_list.htm", "abencds_f1_return_list.htm", "abencds_f1_return_list_element.htm", "abencds_f1_return_list_annotation.htm"],
  p: [
    "모양: [@entity_annot ...] [@function_annot ...] [DEFINE] TABLE FUNCTION table_function [parameter_list] RETURNS { element1; element2; ...; } IMPLEMENTED BY METHOD amdp_class=>amdp_method [;]. 이름은 최대 30자이고 전역 타입 네임스페이스에 들어가요.",
    "Table Function은 CDS SQL 엔티티라서 다른 CDS 엔티티의 데이터 소스, ABAP 타입, ABAP SQL 읽기에 쓸 수 있어요. DDIC 객체의 타입으로는 쓸 수 없어요. 구현 메서드는 AMDP 클래스 안에서 FOR TABLE FUNCTION table_function으로 선언한 AMDP 함수 구현이고, 하나의 Table Function에만 연결할 수 있어요.",
    "파라미터(WITH PARAMETERS)는 AMDP 함수의 입력 파라미터가 되고, 요소 목록(RETURNS)은 반환 테이블의 열이 돼요. 파라미터 타입은 abap.accp, abap.geom_ewkb, abap.rawstring을 뺀 타입(→ [[CDS: WITH PARAMETERS (입력 파라미터)]])이에요.",
    "요소는 [@element_annot] [KEY] name : typing [@<element_annot]; 모양이고 세미콜론으로 구분해요(마지막에도 세미콜론). 키 요소는 앞쪽에 모아요(클라이언트 필드는 계산에서 빼요). 요소 어노테이션은 앞(@)이나 뒤(@<)에 쓸 수 있어요."
  ],
  g: [
    ["클라이언트 처리 (@ClientHandling.type)", [
      ["#CLIENT_DEPENDENT (기본)", "요소 목록 첫 요소가 CLNT 타입 클라이언트 필드여야 해요. 이 필드는 AMDP 반환 테이블의 열이지만 CDS 구조 타입의 구성 요소는 아니에요. ABAP SQL은 현재 클라이언트(또는 USING CLIENT 값) 행만 골라요", "client : abap.clnt;"],
      ["#CLIENT_INDEPENDENT", "클라이언트 필드가 필요 없어요. 첫 요소가 CLNT여도 일반 요소예요", ""],
      ["CLNT 파라미터", "클라이언트 종속 함수의 CLNT 파라미터에는 @Environment.systemField: #CLIENT를 꼭 붙여요. ABAP SQL이 클라이언트 값을 넘겨줘요", "@Environment.systemField: #CLIENT"],
      ["옛 @ClientDependent: true/false", "#CLIENT_DEPENDENT / #CLIENT_INDEPENDENT와 같아요. 쓰지 말 것이고 @ClientHandling과 함께 쓸 수 없어요", ""]
    ], ["설정", "동작", "예"]],
    ["함수 어노테이션", [
      ["AbapCatalog.dataMaintenance", "Data Preview 제한", "#RESTRICTED"],
      ["AccessControl.authorizationCheck", "접근 제어 방식", "#CHECK"],
      ["ClientHandling.type / ClientHandling.algorithm", "클라이언트 처리", "#CLIENT_DEPENDENT"],
      ["DataAging.noAgingRestriction", "Data Aging 무시", "true"],
      ["ObjectModel.usageType.*", "dataClass, serviceQuality, sizeCategory", ""]
    ], ["어노테이션", "뜻", "값 예"]]
  ],
  n: [
    "AMDP를 지원하는 DB에서만 쓸 수 있어요. 먼저 CDS 엔티티를 활성화하고 나서 AMDP 구현을 만들어요(AMDP 구현은 Table Function을 만들 때 없어야 해요). 전송할 때 CDS 엔티티와 AMDP 구현이 다른 단계로 가서 그 사이에는 쓸 수 없는 상태일 수 있어요.",
    "클라이언트 종속 함수는 AMDP 구현이 필요한 데이터를 올바르게 돌려줘야 해요. 특히 조인 ON 조건의 클라이언트 열을 정확히 쓰고, 성능을 위해 클라이언트 파라미터로 미리 걸러요. 구현에서 세션 변수 CDS_CLIENT를 읽으면 USING CLIENT는 CDS_CLIENT에만 작용해요.",
    "클라이언트 종속 함수의 CDS 구조 타입과 AMDP 반환 행 타입은 호환되지 않아요(AMDP 함수는 어차피 ABAP에서 직접 부를 수 없어요).",
    "스칼라 함수와 차이: Table Function은 테이블을, CDS 스칼라 함수는 값 하나를 돌려줘요(→ [[CDS: DEFINE SCALAR FUNCTION]]). AMDP 쪽은 [[AMDP 함수 구현 (테이블 함수, 스칼라 함수)]]를 봐요."
  ]
},
"CDS: DEFINE HIERARCHY": {
  src: ["abencds_hierarchies.htm", "abencds_hiera_client_handling.htm", "abencds_f1_hierarchy_annotations.htm", "abencds_f1_hiera_parameter_list.htm", "abencds_f1_hiera_element_list.htm", "abencds_f1_hiera_element.htm", "abencds_f1_hiera_elem_annotation.htm", "abencds_hierarchy_attributes.htm"],
  p: [
    "모양: [어노테이션] [DEFINE] HIERARCHY hierarchy [parameter_list] AS PARENT CHILD HIERARCHY( SOURCE cds_view CHILD TO PARENT ASSOCIATION _assoc [옵션 ...] SIBLINGS ORDER BY ... ) { element_list }.",
    "활성화하면 DB에 같은 이름의 뷰(ABAP 관리 DB 객체)가 생기고, 그 뷰가 HIERARCHY 같은 계층 생성 함수를 불러요. DDIC 저장소 객체는 생기지 않아요. Hierarchy는 CDS persistent 엔티티이고, 데이터 소스·ABAP 타입·ABAP SQL 읽기에 쓸 수 있어요. 지금은 표준 DB가 SAP HANA일 때만 돼요.",
    "SOURCE에는 View Entity나 (옛) DDIC-based View만 쓸 수 있어요(Hierarchy는 다른 Hierarchy의 소스가 될 수 없어요). 계층 Association은 SOURCE가 공개한 self Association이고, ON 조건은 = 비교를 AND로 엮은 것만 되고, 각 비교는 소스 필드와 _assoc.필드를 비교해요. 소스에 계층 속성과 같은 이름의 필드가 있으면 별칭을 줘야 해요.",
    "클라이언트 처리: 어노테이션으로 정할 수 없어요. 옛 @ClientHandling.type: #INHERITED처럼 소스의 클라이언트 종속성을 따르고, 종속이면 계층을 만들기 전에 $session.client가 아닌 행을 지워요.",
    "요소: [KEY] { _assoc [AS alias] | element [AS alias] | $node.hierarchy_attribute AS alias } 모양이에요. 소스 요소, 공개할 Association, $node.로 시작하는 계층 속성을 쓸 수 있어요. 파라미터는 PERIOD의 VALID FROM/TO, START WHERE와 DIRECTORY FILTER BY의 오른쪽, DEPTH, LOAD에 :pname 또는 $parameters.pname으로 써요."
  ],
  g: [
    ["옵션", [
      ["SOURCE cds_view", "필수. 계층 원본 뷰", "source ZI_EmpSource"],
      ["CHILD TO PARENT ASSOCIATION _assoc", "필수. 부모-자식 관계를 정하는 self Association", "child to parent association _Manager"],
      ["PERIOD FROM f1 TO f2 VALID FROM from TO to", "시간 계층(temporal). f1·f2는 DATS 또는 TIMESTAMP·TIMESTAMPL. 기간이 부모의 유효 구간과 겹치는 노드만, 속성 VALID_FROM·VALID_UNTIL이 생겨요(HANA HIERARCHY_TEMPORAL). GENERATE SPANTREE와 함께 못 써요", ""],
      ["DIRECTORY _dir FILTER BY cds_cond", "원본 행을 = 비교(AND)로 걸러요. 오른쪽은 타입 리터럴이나 파라미터", ""],
      ["START WHERE cds_cond", "루트 노드 집합 조건. 생략하면 부모 열이 초기값인 행. 명시하기를 권해요", "start where manager is initial"],
      ["SIBLINGS ORDER BY f [ASCENDING|DESCENDING], ...", "필수. 형제 노드 정렬(기본 ASCENDING)", "siblings order by name"],
      ["DEPTH depth", "루트에서 내려갈 단계 수. 0은 루트만, 음수는 노드 없음. ORPHANS IGNORE일 때만", "depth 3"],
      ["NODETYPE node_type", "노드 종류를 나타내는 요소 이름(메타데이터, IF_DD_CDS_READ_API_HIER_C2P~GET_NODETYPE_FIELD로 읽어요)", ""],
      ["LOAD BULK | INCREMENTAL | load_option", "BULK(기본) 원본 전체 로드, INCREMENTAL 루트에서 닿는 행만. 파라미터(CHAR/SSTRING 길이 11 이상)도 가능해요.", ""],
      ["MULTIPLE PARENTS NOT ALLOWED | LEAVES ONLY | ALLOWED", "부모 여러 개 허용 범위. 기본 NOT ALLOWED", ""],
      ["ORPHANS IGNORE | ERROR | ROOT", "고아 노드: 기본 IGNORE(빼요), ERROR(예외), ROOT(루트로 넣고 HIERARCHY_IS_ORPHAN 표시)", ""],
      ["CYCLES ERROR | BREAKUP", "순환: 기본 ERROR(예외), BREAKUP(끊고 HIERARCHY_IS_CYCLE = 1). BREAKUP은 MULTIPLE PARENTS ALLOWED가 필요", ""],
      ["GENERATE SPANTREE", "각 자식에 루트로부터 경로 하나만(가장 짧은 것, 같으면 처음 찾은 것). MULTIPLE PARENTS·ORPHANS·CYCLES를 함께 못 쓰고 ALLOWED·BREAKUP이 암시돼요(HANA HIERARCHY_SPANTREE)", ""],
      ["CACHE ON | OFF | FORCE", "DB의 계층 결과 캐시. ON(기본, 원본이 결정적이면), OFF, FORCE(항상)", ""]
    ], ["옵션", "뜻", "예"]],
    ["계층 속성 ($node.)", [
      ["HIERARCHY_RANK / HIERARCHY_PARENT_RANK", "INT8. 노드 고유 번호 / 부모의 번호(루트는 0)", "$node.hierarchy_rank"],
      ["HIERARCHY_TREE_SIZE", "INT8. 자신을 포함한 자손 수", ""],
      ["HIERARCHY_LEVEL", "INT4. 루트는 1, 아래로 갈수록 +1", ""],
      ["HIERARCHY_IS_CYCLE / HIERARCHY_IS_ORPHAN", "INT1. 순환 / 고아 노드면 1", ""],
      ["NODE_ID / PARENT_ID", "SSTRING(1333). 노드 ID / 부모 노드 ID", ""],
      ["VALID_FROM / VALID_UNTIL", "시간 계층의 유효 구간", ""]
    ], ["속성", "뜻", "예"]]
  ],
  n: [
    "계층 속성은 요소 목록에 적어야 구조 타입에 들어가요. 다른 CDS의 데이터 소스, ABAP 타입, ABAP SQL의 *로 읽을 때는 목록에 적은 요소만 나와요. 그 밖의 ABAP SQL 읽기에서는 계층 열 이름으로도 쓸 수 있어요.",
    "CDS Hierarchy는 ABAP SQL Engine이 처리할 수 없어서, ABAP SQL로 읽으면 테이블 버퍼를 건너뛰어요.",
    "ABAP SQL의 계층 생성기·탐색기는 [[SQL 계층 (CDS 계층, HIERARCHY 생성기)]], [[SQL 계층 탐색기 (HIERARCHY_DESCENDANTS ...)]]를 봐요. Hierarchy 접근 제어 제한은 [[CDS: DEFINE ROLE]]을 봐요."
  ],
  chk: ["Hierarchy 어노테이션 목록은 AbapCatalog.dataMaintenance, AccessControl.authorizationCheck 두 개만 확인했어요."]
},
"CDS: DEFINE CUSTOM ENTITY": {
  src: ["abencds_custom_entities.htm", "abencds_f1_custom_query.htm", "abencds_f1_custom_parameter_list.htm", "abencds_f1_custom_element_list.htm", "abencds_f1_custom_element.htm", "abencds_f1_custom_element_anno.htm", "abencds_f1_custom_association.htm", "abencds_f1_custom_composition.htm", "abencds_f1_custom_tp_association.htm"],
  p: [
    "모양: [@entity_annot] [@ObjectModel.query.implementedBy: 'ABAP:class_name'] [DEFINE] [ROOT] CUSTOM ENTITY name [parameter_list] { element1; element2; ...; } [;]. 활성화하면 메타데이터만 생기고 DB나 AS ABAP에 다른 객체는 생기지 않아요(DDIC 구조도 없음). 이름은 최대 30자예요.",
    "쓰는 경우: 데이터가 BLOB 같은 비관계형 저장소나 SAP liveCache에 있을 때, 앱 서버 로직이 필요해 CDS로 계산할 수 없을 때, DCL로 권한을 표현할 수 없을 때, HTTP 클라이언트로 데이터를 가져올 때.",
    "Non-SQL 엔티티라서 다른 CDS·ABAP SQL의 데이터 소스나 경로 식에 쓸 수 없어요. ABAP에서 TYPE으로 구조 타입을 쓰고 RTTI로 볼 수 있어요. 다른 엔티티의 Association 대상이 될 수 있지만 공개만 되고 조인은 안 돼요(RAP 쿼리 엔진이 쓰는 Fiori OData에서만 따라가요).",
    "@ObjectModel.query.implementedBy로 연결한 클래스는 IF_RAP_QUERY_PROVIDER를 구현해야 해요. ABAP 런타임이 아니라 RAP 쿼리 엔진 같은 프레임워크가 불러요. ABAP Cloud에서는 이 어노테이션이 필수예요. 다른 CDS 엔티티에 붙이면 그 엔티티의 원래 쿼리를 프레임워크 접근 때 대신해요."
  ],
  g: [
    ["요소 목록", [
      ["[KEY] name : typing;", "요소. 키 요소가 최소 하나 있어야 해요", "key carrid : s_carr_id;"],
      ["_assoc : association [card] to target on cds_cond [with default filter cds_cond];", "Association. AS 없이 이름을 앞에 써요. 항상 공개되지만 경로 식에 못 써요", "_Carrier : association [1..1] to ZI_Carrier on ..."],
      ["_compos : composition [card] of target;", "to-child Association", "_Item : composition [0..*] of ZCE_Item;"],
      ["_to_parent : association to parent target on $projection.cds_cond;", "to-parent Association", ""],
      ["@element_annot", "요소·Association 앞에만 써요", "@EndUserText.label: '가격'"],
      ["WITH PARAMETERS", "인터페이스 모델링용. 요소 목록에서 쓸 수 없어요", "with parameters p_date : abap.dats"]
    ], ["모양", "뜻", "예"]],
    ["Association 대상 (Custom Entity)", [
      ["가능", "View Entity, Table Function, Hierarchy, 다른 Custom Entity, Abstract Entity, DDIC-based View, DDIC DB 테이블, DDIC DB 뷰", ""],
      ["ON 조건", "View Entity와 비슷하지만 제약이 더 있어요", ""]
    ], ["항목", "규칙", "예"]]
  ],
  n: [
    "Custom Entity에는 DCL 접근 제어가 없어요. 필요하면 쿼리 클래스에서 직접 권한을 검사해요. 메타데이터 확장(ANNOTATE ENTITY)도 지원하지 않아요.",
    "ROOT와 Composition으로 RAP BO의 루트·부모·자식 노드가 될 수 있어요. AssociationRef·ElementRef 어노테이션 값으로 쓸 수 있어요.",
    "확장은 [[CDS: EXTEND VIEW ENTITY]]의 EXTEND CUSTOM ENTITY를 봐요."
  ],
  chk: ["Custom Entity Association ON 조건의 추가 제약 세부는 확인하지 않았어요(abencds_f1_custom_association.htm)."]
},
"CDS: DEFINE ABSTRACT ENTITY": {
  src: ["abencds_abstract_entities.htm", "abencds_f1_entity_parameter_list.htm", "abencds_f1_absent_element_list.htm", "abencds_f1_absent_list_element.htm", "abencds_f1_absent_list_annotation.htm", "abencds_f1_absent_association.htm", "abencds_absent_composition.htm", "abencds_absent_to_parent_assoc.htm"],
  p: [
    "모양: [@entity_annot] [DEFINE] [ROOT] ABSTRACT ENTITY name [parameter_list] { element1; element2; ...; } [;]. 활성화하면 메타데이터만 생기고 DB 객체·클라이언트 처리는 없어요. Non-SQL 엔티티예요.",
    "ABAP에서는 TYPE으로 구조 타입을 쓰고 RTTI로 볼 수 있어요. SELECT의 데이터 소스나 경로 식에는 쓸 수 없어요. 다른 엔티티의 Association·Composition 대상이 될 수 있지만 공개만 돼요. ANNOTATE ENTITY로 메타데이터 확장을 붙일 수 있고, 어노테이션은 CL_DD_DDL_ANNOTATION_SERVICE로 읽어요.",
    "ROOT를 붙이면 BO 계층의 루트가 돼요(정확히 하나, 부모 없음, COMPOSITION으로 자식 가능).",
    "요소 목록은 Custom Entity와 같은 모양(name : typing; / _assoc : association ...; / _compos : composition ...; / _to_parent : association to parent ...;)이에요. 요소 어노테이션은 앞에만 쓸 수 있어요(@< 불가). 파라미터는 인터페이스 모델링용이고 피연산자로 쓸 수 없고 요소 목록에도 넣을 수 없어요."
  ],
  g: [
    ["Custom Entity와 다른 점", [
      ["Association 조건", "cds_cond에 세션 변수를 쓸 수 없어요", ""],
      ["to-parent ON 조건", "대상이 다른 Abstract Entity면 ON 조건을 생략할 수 있어요", "_Parent : association to parent ZA_Head;"],
      ["키", "키가 꼭 필요하다는 규칙이 없어요", ""],
      ["쿼리 클래스", "없어요. 데이터를 읽지 않는 순수 타입이에요", ""]
    ], ["항목", "Abstract Entity", "예"]],
    ["쓰임", [
      ["RAP 타입", "액션·함수 파라미터, 결과, 이벤트 파라미터 같은 DDIC 구조보다 풍부한 타입", "action book parameter ZA_BookParam"],
      ["모델 시안", "데이터 객체 없이 데이터 모델 모양만 먼저 정의", ""],
      ["프레임워크", "파라미터·Association을 RAP 같은 프레임워크가 평가", ""]
    ], ["용도", "설명", "예"]]
  ],
  n: ["확장은 [[CDS: EXTEND VIEW ENTITY]]의 EXTEND ABSTRACT ENTITY를 봐요."]
},
"CDS: 데이터 소스 매트릭스와 공통 DDL 요소": {
  g: [
    ["FROM 뒤 데이터 소스 (조인도 같음)", [
      ["View Entity", "View Entity, Table Function, Hierarchy, DDIC-based View, DDIC DB 테이블 (Transactional Interface·DB 뷰·외부 뷰 불가)", ""],
      ["Transactional Query", "View Entity, Transactional Interface, DDIC-based View", ""],
      ["Transactional Interface / Analytical Projection View", "View Entity, DDIC-based View", ""],
      ["Hierarchy (SOURCE)", "View Entity, DDIC-based View", ""],
      ["DDIC-based View (옛)", "View Entity, Table Function, Hierarchy, DDIC-based View, DB 테이블, DB 뷰, 외부 뷰", ""],
      ["Table Function, Custom Entity, Abstract Entity", "FROM 절이 없어요", ""]
    ], ["엔티티", "FROM에 올 수 있는 것", "예"]],
    ["Association 대상", [
      ["View Entity, Transactional Query", "View Entity, Projection View, Table Function, Hierarchy, Custom Entity, Abstract Entity, DDIC-based View, DB 테이블 (DB 뷰·외부 뷰 불가)", ""],
      ["Custom Entity", "View Entity, Table Function, Hierarchy, Custom Entity, Abstract Entity, DDIC-based View, DB 테이블, DB 뷰 (Projection View 불가)", ""],
      ["Abstract Entity", "View Entity, Table Function, Hierarchy, Custom Entity, Abstract Entity 등 (Projection View 불가)", ""]
    ], ["정의하는 엔티티", "대상", "예"]]
  ],
  p: [
    "Custom Entity와 Abstract Entity는 다른 CDS의 데이터 소스가 될 수 없어요. Projection View도 일반적으로 데이터 소스가 될 수 없고, Transactional Query가 Transactional Interface를 쓰는 경우만 예외예요.",
    "Transactional Interface·Query의 데이터 소스는 RAP BO의 일부(루트이거나 Composition Tree 안)여야 하고, Analytical Query의 데이터 소스는 Analytical Cube·Dimension View여야 해요.",
    "공통 DDL 요소(entity_annot, parameter, parameter_annot, typing, element_annot)는 여러 엔티티 정의에서 똑같이 쓰여요. 파라미터와 typing은 [[CDS: WITH PARAMETERS (입력 파라미터)]], 어노테이션은 [[CDS: ABAP 어노테이션 목록 (AbapCatalog, AccessControl, Semantics ...)]]을 봐요."
  ],
  n: ["표는 Association을 '정의'할 때 기준이에요. 공개(expose)와는 별개예요."],
  chk: ["Abstract Entity의 Association 대상 칸과 Composition 대상 표 전체는 확인하지 않았어요(abencds_data_source_matrix.htm)."]
},
"CDS: EXTEND VIEW ENTITY": {
  src: ["abencds_view_extension.htm", "abencds_view_extend.htm", "abencds_extend_custom_entity.htm", "abencds_extend_abstract_entity.htm"],
  p: [
    "모양: EXTEND VIEW ENTITY cds_view_entity | projection_view WITH [association ...] { select_list_extension } [GROUP BY field1, ...] [EXCEPT | INTERSECT | UNION [ALL] { ... }] [;]. 한 뷰에 확장을 여러 개 붙일 수 있어요.",
    "조건: 원래 뷰의 AbapCatalog.viewEnhancementCategory[ ]가 맞아야 해요. 기본·#PROJECTION_LIST는 집계·집합 연산자가 없는 뷰, #GROUP_BY는 집계식이 있는 뷰, #UNION은 집합 연산자가 있는 뷰를 확장하게 해 줘요. #NONE이면 확장할 수 없어요. AbapCatalog.extensibility.extensible이 false면 안 돼요.",
    "확장할 수 있는 것: 새 Association 정의·공개(새 to-parent는 안 되고, 새 to-child는 대상이 자식으로서 to-parent를 갖추면 돼요), View Entity가 대상이면 View Entity 요소 전부(경로 식, 식, 함수 ...), Projection View가 대상이면 Projection 목록 기능(가상 요소, LOCALIZED, REDEFINE·리다이렉트 Association). 새 요소 이름은 유일해야 해서 겹치면 AS로 바꿔요.",
    "EXTEND CUSTOM ENTITY name WITH { element; ... } / EXTEND ABSTRACT ENTITY name WITH { element; ... }: 원래 엔티티가 확장을 허용해야 해요(기본 허용, extensible: false면 안 돼요). 새 요소, 새 Association, 조건을 갖춘 새 to-child를 덧붙일 수 있어요. 새 키, 새 파라미터, to-parent, ROOT, 머리 어노테이션은 안 돼요. Custom Entity 확장은 쿼리 클래스의 시그니처를 바꿔요: 확장 데이터 소스에서 MOVE-CORRESPONDING으로 넘기거나 소유자가 제공한 BAdI로 처리해요."
  ],
  g: [
    ["추가와 제한 (EXTEND VIEW ENTITY)", [
      ["GROUP BY field1, ...", "집계식이 있는 뷰에 집계가 아닌 요소를 추가하면 꼭 써요. 원래 뷰에 집계식이 하나 이상 있어야 해요", "group by sflight.planetype"],
      ["EXCEPT | INTERSECT | UNION [ALL] { ... }", "집합 연산자 뷰를 확장할 때 원래 뷰의 각 절마다 같은 연산자로 써요. ALL은 원래 UNION ALL마다 써요", "union { scarr.url as zzurl }"],
      ["확장의 확장", "안 돼요", ""],
      ["새 파라미터, ROOT, KEY, 머리 어노테이션", "안 돼요", ""],
      ["LRAW·LCHR 요소가 있는 뷰", "확장 불가(#NONE 강제)", ""],
      ["엔티티 버퍼 허용 뷰", "definitionAllowed: true면 확장할 수 없어요", ""],
      ["Projection·Custom·Abstract 필드를 경로로", "확장에서도 경로 식으로 가져올 수 없어요", ""]
    ], ["대상", "규칙", "예"]],
    ["확장 문장 종류", [
      ["EXTEND VIEW ENTITY (7.55~)", "View Entity·Projection View 확장. Append View 없음, WITH 뒤 이름 없음, 머리 어노테이션 없어요.", ""],
      ["EXTEND CUSTOM ENTITY (7.57~)", "Custom Entity 확장", ""],
      ["EXTEND ABSTRACT ENTITY (7.56~)", "Abstract Entity 확장", ""],
      ["EXTEND VIEW (7.40 SP08~)", "DDIC-based View 확장, DDIC Append View를 함께 만들어요(옛 방식)", ""]
    ], ["문장", "용도", "예"]]
  ],
  n: [
    "제한된 ABAP 언어 버전(ABAP Cloud)에서는 C0 계약(확장용)으로 릴리스된 API만 확장할 수 있어요.",
    "확장마다 자기 DDL 소스가 있고, 원래 엔티티와 다른 편집기에서 편집해요. Switch가 할당된 패키지에 만들면 Switch Framework와 연결돼요.",
    "EXTEND VIEW로도 View Entity를 확장할 수는 있지만 View Entity 전용 문법을 쓸 수 없으니 EXTEND VIEW ENTITY를 써요."
  ]
},
"CDS: EXTEND VIEW (DDIC-based View 확장, 쓰지 말 것)": {
  src: ["abencds_f1_extend_view_annotations.htm"],
  p: [
    "모양: @AbapCatalog.sqlViewAppendName: 'APPEND_VIEW' [@extension_annot ...] EXTEND VIEW ddic_based_view WITH cds_view_extension [association ...] { select_list_extension } [GROUP BY ...] [UNION [ALL] { ... }] [;]. 확장할 뷰는 CDS 엔티티 이름으로 써요(CDS 관리 DDIC View 이름은 안 돼요).",
    "확장 조건(viewEnhancementCategory)과 GROUP BY·UNION 추가 규칙은 EXTEND VIEW ENTITY와 비슷해요."
  ],
  g: [
    ["확장 어노테이션", [
      ["AbapCatalog.sqlViewAppendName", "DDIC Append View 이름. 최대 16자, 글자·숫자·_, 네임스페이스 접두사로 시작", "'ZXFLIGHT_APP'"]
    ], ["어노테이션", "뜻", "값 예"]]
  ],
  n: ["새 개발에는 [[CDS: EXTEND VIEW ENTITY]]를 써요."],
  chk: ["EXTEND VIEW의 다른 extension_annot(AbapCatalog 이외)은 확인하지 않았어요."]
},
"CDS: 순환 의존과 엔티티 종류 바꾸기": {
  src: ["abencds_transitions.htm"],
  p: [
    "기술적 의존: 활성화로 만든 DB 객체끼리도 의존해요(예: 다른 뷰를 데이터 소스로 씀, 경로 식이 조인으로 바뀜). 기술적 순환은 DB에 만들 수 없어서 활성화가 안 돼요. 데이터 소스 순환은 보통 문법 오류로, 경로 식 순환은 활성화할 때 드러나요.",
    "의미적 의존: DB 객체에는 나타나지 않는 메타데이터 의존이에요(예: 경로 식으로 쓰지 않고 공개만 한 Association). 의미적 순환은 활성화할 수 있지만 한 번에는 안 돼요. 대량 활성화는 먼저 의미 관계 없이, 그다음 관계를 넣어 단계별로 시도하는데 아직 모든 경우에 되지는 않아요. 안 되면 소스를 잠시 고쳐 의존을 빼고 단계별로 활성화해야 하고, 전송한 시스템에서도 같은 문제가 생겨 여러 번 나눠 전송해야 해요. 그것도 안 되면 데이터 모델에서 순환을 없애요(예: 공개 Association 대신 명시적 조인).",
    "엔티티 종류 바꾸기: 활성화·전송 뒤에도 소스 코드를 바꿔 다른 CDS 소스 종류로 바꿀 수 있어요. 예를 들어 DEFINE VIEW ENTITY ... AS SELECT FROM을 DEFINE CUSTOM ENTITY로 바꾸고 규칙에 맞게 고친 뒤 활성화해요. 소비자에게 영향이 없으면 요소·Association·어노테이션·절 이름도 자유롭게 바꿀 수 있어요."
  ],
  g: [
    ["지원하는 종류 바꾸기", [
      ["View Entity, Projection View, Hierarchy →", "Custom Entity, Abstract Entity", ""],
      ["Custom Entity →", "View Entity, Projection View, Abstract Entity, Hierarchy, DDIC-based View", ""],
      ["Abstract Entity →", "View Entity, Projection View, Custom Entity, Hierarchy, DDIC-based View", ""],
      ["DDIC-based View →", "View Entity, Projection View, Custom Entity, Abstract Entity (마이그레이션 프로그램 RUTDDLSV2MIGRATION)", ""],
      ["EXTEND VIEW →", "EXTEND VIEW ENTITY", ""],
      ["Table Function", "활성화 뒤에는 다른 종류로 바꿀 수 없어요", ""]
    ], ["원래 종류", "바꿀 수 있는 종류", "예"]]
  ],
  n: [
    "뷰를 Non-SQL 엔티티(Custom·Abstract)로 바꾸는 것은 소비자가 없을 때만 돼요. Custom·Abstract Entity 위에는 뷰를 만들 수 없기 때문이에요.",
    "순환은 활성화가 가능하더라도 되도록 줄이고, 데이터를 계층적으로 보는 모델을 만들어요. DDIC 객체끼리는 의미적 의존만 있고 기술적 의존은 없어요."
  ]
},
"CDS: DEFINE VIEW ENTITY BUFFER (엔티티 버퍼)": {
  src: ["abencds_tuning_objects.htm", "abencds_entity_buffers.htm", "abencds_v2_view_buffering.htm"],
  p: [
    "모양: DEFINE VIEW ENTITY BUFFER ON cds_view_entity LAYER {CORE | LOCALIZATION | INDUSTRY | PARTNER | CUSTOMER} TYPE {SINGLE | GENERIC NUMBER OF KEY ELEMENTS n | FULL | NONE}. ABAP 튜닝 객체는 데이터 정의와 따로 정의·전송하는 객체이고, 지금은 엔티티 버퍼만 있어요. ADT에 전용 편집기가 있어요.",
    "View Entity 버퍼링은 CDS 엔티티 자체에 정의해요(옛 DDIC-based View는 CDS 관리 DDIC View에 정의했어요). 조건을 만족하지 못하는 뷰는 아예 버퍼링을 켤 수 없어요(옛 방식은 ABAP SQL이 버퍼를 건너뛰었어요). 엔티티 버퍼가 활성인 동안은 뷰의 definitionAllowed 어노테이션을 지울 수 없어요."
  ],
  g: [
    ["버퍼링 종류와 계층", [
      ["TYPE SINGLE", "단일 레코드 버퍼링", ""],
      ["TYPE GENERIC NUMBER OF KEY ELEMENTS n", "앞 키 n개 기준 일반 버퍼링. n은 키 수 이하 양수 리터럴", "type generic number of key elements 1"],
      ["TYPE FULL", "전체 버퍼링", ""],
      ["TYPE NONE", "버퍼링 끄기(아래 계층에서 켠 것을 위 계층에서 끌 때)", ""],
      ["LAYER", "우선순위 낮은 것부터 CORE(ABAP Platform) < LOCALIZATION(SAP 응용) < INDUSTRY < PARTNER < CUSTOMER. 계층마다 하나만", "layer customer"]
    ], ["추가", "뜻", "예"]],
    ["definitionAllowed: true인 View Entity 조건", [
      ["데이터 소스", "DDIC DB 테이블, 또는 역시 버퍼 허용인 View Entity만", ""],
      ["키", "키 요소 하나 이상, 합계 900바이트 이하, LOB 불가. 키가 고유해야 버퍼가 바르게 동작해요", ""],
      ["금지", "입력 파라미터, 현재 시각처럼 DB 내용에만 의존하지 않는 계산, $session.client 이외 세션 변수, Data Aging 테이블, 고객 확장(extensible·viewEnhancementCategory로 허용 불가)", ""],
      ["UNION [ALL]", "키 중복 가능성 때문에 문법 경고", ""]
    ], ["대상", "조건", "예"]]
  ],
  n: [
    "@AbapCatalog.buffering.status / type / numberOfKeyFields는 DDIC-based View용이라 View Entity에서는 안 돼요.",
    "여러 층에 버퍼(테이블 버퍼와 엔티티 버퍼 등)를 두면 데이터가 중복 저장돼요. 버퍼 일반은 [[테이블 버퍼링 (Table Buffering)]]을 봐요."
  ]
},
"CDS: SERIES_GENERATE_ (시스템 테이블 함수)": {
  src: ["abencds_system_entities.htm", "abencds_system_table_functions.htm"],
  g: [
    ["시리즈 생성기", [
      ["SERIES_GENERATE_DATE", "from_value·to_value DATN, 결과 기간 DATN", "step: 30 (일)"],
      ["SERIES_GENERATE_INTEGER", "정수 시리즈", "step = 10"],
      ["SERIES_GENERATE_TIME", "시각 시리즈", ""],
      ["SERIES_GENERATE_TIMESTAMP", "타임스탬프 시리즈", ""]
    ], ["함수", "뜻", "예"]],
    ["공통 파라미터와 결과 열", [
      ["step", "INT4, 0보다 커야 해요. to_value - from_value보다 크면 빈 테이블", ""],
      ["from_value / to_value", "시작값 / 끝값(끝값 자체는 결과에 들어가지 않아요)", ""],
      ["generated_period_start / generated_period_end", "각 구간의 시작·끝. 끝이 다음 구간의 시작이 돼요", ""],
      ["element_number", "1부터 매기는 구간 번호(DATE는 INT8)", ""],
      ["fraction_of_min_max_range", "(구간 끝 - 구간 시작) / (to_value - from_value), FLTP", ""]
    ], ["이름", "뜻", "예"]]
  ],
  p: ["CDS 시스템 엔티티는 기본 기능을 제공하는 엔티티로, 다른 CDS와 ABAP SQL에서 쓸 수 있어요. 시스템 테이블 함수는 CDS Table Function으로 만든 시스템 엔티티예요. CDS에서는 파라미터를 콜론(:), ABAP SQL에서는 = 으로 넘겨요."],
  n: ["ABAP SQL에서 시리즈 생성기를 쓰면 7.56부터 엄격 모드가 적용돼요(→ [[ABAP SQL 엄격 모드 (Strict Mode)]])."],
  chk: ["SERIES_GENERATE_INTEGER·TIME·TIMESTAMP의 파라미터·결과 열 타입 세부는 확인하지 않았어요."]
},
"CDS: DEFINE SERVICE": {
  src: ["abencds_service_definitions.htm", "abencds_f1_sdl_syntax.htm", "abencds_define_service_annos.htm", "abensrvd_provider_contract.htm"],
  p: [
    "모양: [@service_annot ...] [DEFINE] SERVICE service [PROVIDER CONTRACTS contract] { EXPOSE cds_entity1 [AS alias1]; [EXPOSE ...;] }. 이름은 CDS 엔티티와 같은 네임스페이스예요. 엔티티를 최소 하나 공개해야 하고, 각 EXPOSE는 세미콜론으로 끝나요.",
    "공개할 수 있는 것: CDS 뷰(View Entity, Projection View ...), Abstract Entity, Custom Entity. AS 별칭을 주면 서비스에서는 그 이름으로 접근해요. 문법 검사·활성화 때 공개한 엔티티 사이의 관계는 검사하지 않아요.",
    "일반 엔티티를 공개하면 AS ABAP 밖에서 Service Binding 프로토콜로 데이터를 조회할 수 있고, RAP BO의 루트를 공개하면 트랜잭션 쓰기도 할 수 있어요. 비즈니스 서비스로 쓰려면 Service Binding으로 RESTful 프로토콜(OData 등)에 연결해요.",
    "SDL 소스는 ADT 전용 편집기에서 편집하고, Repository Browser에서도 볼 수 있어요."
  ],
  g: [
    ["PROVIDER CONTRACTS", [
      ["INA", "InA 프로토콜용 검사. 공개 엔티티는 분석 쿼리여야 해요: @Analytics.query: true 쿼리(이때는 정확히 하나만) 또는 provider contract analytical_query Projection View(여러 개 가능)", "provider contracts ina"],
      ["SQL", "Service Binding 종류 SQL과 같은 검사", "provider contracts sql"],
      ["규칙", "하나만 지정. Service Binding과 맞아야 해요(아니면 오류). 바인딩에 영향이 없으면 활성화·전송 뒤에도 바꿀 수 있어요. C0(확장) 릴리스의 조건이에요", ""]
    ], ["계약", "뜻", "예"]],
    ["서비스 어노테이션", [
      ["AbapCatalog.extensibility.extensible", "Service Definition 확장 허용. 기본 false, 값 없이 쓰면 true. C0 릴리스의 조건", "true"],
      ["EndUserText.label", "번역 가능한 서비스 설명", "'항공편 서비스'"]
    ], ["어노테이션", "뜻", "값 예"]]
  ],
  n: [
    "여러 엔티티를 공개하면 서로 의미가 이어져야 해요. Association이 있는 뷰를 공개하면 대상도 공개하고, RAP BO 루트를 공개하면 Composition Tree의 다른 엔티티도 공개하기를 권해요.",
    "7.58에서 PROVIDER CONTRACTS 값은 INA와 SQL 두 가지예요. OData용 서비스는 계약 없이 정의하고 Service Binding에서 OData V2/V4를 골라요."
  ]
},
"CDS: EXTEND SERVICE": {
  g: [
    ["규칙", [
      ["조건", "원래 Service Definition에 @AbapCatalog.extensibility.extensible: true", ""],
      ["EXPOSE", "원래와 같은 규칙. 원래 데이터 모델 엔티티나 확장 엔티티 모두 가능해요.", "expose ZC_ZZPlaneType as ZZPlaneType;"],
      ["이름", "원래 서비스와 모든 확장에서 유일해야 해요. 겹치면 AS로 별칭. 확장의 네임스페이스를 따라야 해요(Z 확장이면 공개 이름도 Z로 시작, 별칭으로 맞출 수 있어요)", ""],
      ["중복 공개", "같은 엔티티를 별칭을 바꿔 다시 공개해도 경고가 나요", ""],
      ["제한", "확장의 확장 불가, 서비스 어노테이션 불가, 원래 내용 수정·삭제 안 돼요.", ""]
    ], ["대상", "규칙", "예"]]
  ],
  n: ["원래 서비스 정의는 [[CDS: DEFINE SERVICE]]를 봐요."]
}
});
