// ===== 원본 전체 묶음 7: ABAP CDS (8) 쓰지 말 것: DDIC-based View(DEFINE VIEW)와 옛 접근·어노테이션 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["CDS: DEFINE VIEW (DDIC-based View, 쓰지 말 것)","abencds_define_view_v1.htm","cds",1,"옛 CDS 뷰예요. DEFINE VIEW로 정의하고 @AbapCatalog.sqlViewName으로 이름을 준 CDS 관리 DDIC View가 함께 만들어져요. 7.40 SP05부터 오랫동안 유일한 CDS 뷰였지만, 7.55부터 나온 View Entity가 후속이라 새로 만들지 않아요.","// 옛 방식 (읽을 줄만 알면 돼요)\n@AbapCatalog.sqlViewName: 'ZV_FLIGHT_OLD'\n@AbapCatalog.compiler.compareFilter: true\n@ClientHandling.algorithm: #SESSION_VARIABLE\n@AccessControl.authorizationCheck: #CHECK\ndefine view ZI_FlightOld\n  with parameters pa_carr : s_carr_id\n  as select from sflight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      price\n}\nwhere carrid = :pa_carr","define view entity ZI_Flight as select from sflight { ... } (→ CDS: DEFINE VIEW ENTITY). 마이그레이션 프로그램 RUTDDLSV2MIGRATION"],
["CDS: DDIC-based View SELECT·Association (쓰지 말 것)","abencds_select_statement_v1.htm","cds",1,"DDIC-based View의 SELECT 문, 데이터 소스·JOIN, Association·Composition, 선택 목록, WHERE·GROUP BY·HAVING·UNION 규칙이에요. 구조는 View Entity와 거의 같지만 SELECT *, 이름 목록, 별칭을 쓴 ON 조건 같은 옛 문법이 있어요.","// 옛 방식: SELECT * 가 돼요(View Entity는 안 돼요)\n@AbapCatalog.sqlViewName: 'ZV_CARR_OLD'\ndefine view ZI_CarrierOld as select from scarr\n{\n  *\n}","View Entity의 CDS: SELECT (View Entity), CDS: ASSOCIATION (View Entity), CDS: 선택 목록 (element, KEY, AS), CDS: WHERE, GROUP BY, HAVING (View Entity), CDS: UNION, INTERSECT, EXCEPT (View Entity)를 써요."],
["CDS: DDIC-based View 식·함수·조건 (쓰지 말 것)","abencds_operands_and_expr_v1.htm","cds",1,"DDIC-based View의 피연산자(리터럴, 필드, :파라미터, 세션 변수), 식(산술·집계·CASE·CAST), 내장 함수, 조건, 경로 식 규칙이에요. View Entity와 함수 이름·뜻은 대부분 같고, 타입 리터럴이 없고 Domain 접두사 리터럴과 :pname 표기가 있는 점 등이 달라요.","// 옛 방식\n@AbapCatalog.sqlViewName: 'ZV_FLCALC_OLD'\ndefine view ZI_FlightCalcOld\n  with parameters p_rate : abap.dec( 5, 2 )\n  as select from sflight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      price * :p_rate             as Gross,\n      #s_class.'Y'                as EconomyClass\n}","View Entity의 식·함수 항목(CDS: 산술식, CDS: CASE (View Entity), CDS: CAST (View Entity), CDS: SQL 함수, CDS: 조건 (cds_cond), CDS: 경로 식 ...)을 써요."],
["CDS: CDS 관리 DDIC View (@AbapCatalog.sqlViewName, 쓰지 말 것)","abencds_database_view.htm","cds",1,"DDIC-based View를 활성화하면 함께 생기는 읽기 전용 DDIC DB 뷰예요. 이름은 @AbapCatalog.sqlViewName으로 정하고, DB SQL 뷰도 같은 이름으로 생겨요. 순수한 기술용 도우미라서 ABAP에서 이 이름으로 접근하지 않아요.","\" 쓰지 말 것: CDS 관리 DDIC View 이름으로 읽기 (7.50부터 엄격 모드에서 금지)\n\" SELECT * FROM zv_flight_old INTO TABLE @DATA(gt_old).\n\n\" CDS 엔티티 이름으로 읽어요\nSELECT * FROM zi_flightold( pa_carr = 'LH' ) INTO TABLE @DATA(gt_flight).","CDS 엔티티 이름으로 접근하고, 새 뷰는 View Entity로 만들어요(DDIC View가 생기지 않아요)."]
);

Object.assign(DETAIL, {
"CDS: DEFINE VIEW (DDIC-based View, 쓰지 말 것)": {
  lvl: "심화", pre: ["CDS: DEFINE VIEW ENTITY", "CDS: WITH PARAMETERS (입력 파라미터)", "CDS: EXTEND VIEW (DDIC-based View 확장, 쓰지 말 것)"],
  p: ["모양: [@entity_annot] @AbapCatalog.sqlViewName: 'CDS_DB_VIEW' [@view_annot] [DEFINE] [ROOT] VIEW ddic_based_view [name_list] [parameter_list] AS select_statement [;]. sqlViewName이 꼭 필요하고, 이 이름으로 CDS 관리 DDIC View와 DB SQL 뷰가 생겨요. 이 이름은 후속 시스템으로 전송한 뒤에는 바꿀 수 없어요.", "DDIC-based 엔티티는 CDS 엔티티이면서 DDIC 객체(DDIC View)이기도 해요. 지금 DDIC-based 엔티티 종류는 DDIC-based View 하나예요. 아래 위 호환을 위해 계속 지원돼요.", "View Entity의 장점: 활성화 때 DDIC View를 만들지 않음, 활성화 성능 향상, 문법 단순화, 더 엄격한 검사(어노테이션 검사 등).", "name_list ( name1, name2, ... ): 선택 목록 요소 이름을 순서대로 다시 정해요(AS 별칭을 덮어써요). 있으면 모든 요소 이름을 써야 하고, SELECT *나 $EXTENSION.*에는 쓸 수 없어요. 이름 목록이 있는 뷰는 EXTEND VIEW로 확장할 수 없어요.", "마이그레이션: RUTDDLS_MIGRATION_CANDIDATES로 View Entity로 옮길 수 있는지 평가하고, RUTDDLSV2MIGRATION이 옮기는 여러 단계를 자동화해요. RUT_WHERE_USE_SQLVIEW는 CDS 관리 DDIC View를 쓰는 곳을 찾아요."],
  g: [
    ["DDIC-based View 어노테이션 (View Entity와 다른 것)", [
      ["AbapCatalog.sqlViewName", "CDS 관리 DDIC View 이름(필수, 최대 16자)", "'ZV_FLIGHT_OLD'"],
      ["AbapCatalog.compiler.compareFilter", "경로 식 필터를 비교해 조인을 한 번만 만들어요. true를 권해요(View Entity는 자동)", "true"],
      ["AbapCatalog.buffering.status / type / numberOfKeyFields", "DDIC View의 테이블 버퍼링", "#ACTIVE / #GENERIC / 1"],
      ["ClientHandling.type", "#INHERITED(기본, 데이터 소스에 따라), #CLIENT_DEPENDENT, #CLIENT_INDEPENDENT", "#INHERITED"],
      ["ClientHandling.algorithm", "#AUTOMATED(종속일 때 기본, 조인 확장), #SESSION_VARIABLE($session.client로 거르기), #NONE(독립일 때 기본, 자동 처리 없음)", "#SESSION_VARIABLE"],
      ["AbapCatalog.preserveKey, AbapCatalog.dbHints", "옛 어노테이션(DDIC View 키 정의, DB 힌트)", ""]
    ], ["어노테이션", "뜻", "값 예"]]
  ],
  n: [
    "ROOT, parameter_list, Association·Composition 규칙은 View Entity와 같은 뜻이에요(→ [[CDS: DEFINE VIEW ENTITY]], [[CDS: WITH PARAMETERS (입력 파라미터)]]).",
    "옛 @ClientDependent: true/false는 @ClientHandling으로 대신해요. 확장은 [[CDS: EXTEND VIEW (DDIC-based View 확장, 쓰지 말 것)]]를 봐요.",
    "나머지 옵션과 주의는 [[CDS: DEFINE VIEW (DDIC-based View, 쓰지 말 것), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abencds_obsolete.htm",
    "abencds_entities_obsolete.htm",
    "abencds_ddic_entity.htm",
    "abencds_v1_views.htm",
    "abencds_view_anno_v1.htm",
    "abencds_define_root_view_v1.htm",
    "abencds_name_list_v1.htm",
    "abencds_parameter_list_v1.htm"
  ]
},
"CDS: DDIC-based View SELECT·Association (쓰지 말 것)": {
  lvl: "심화", pre: ["CDS: SELECT (View Entity)", "CDS: ASSOCIATION (View Entity)", "CDS: UNION, INTERSECT, EXCEPT (View Entity)"],
  g: [
    ["View Entity와 다른 점", [
      ["선택 목록 *", "데이터 소스의 모든 필드를 요소로 하고 현재 뷰의 Association을 모두 공개해요. 데이터 소스 뷰가 공개한 Association은 공개하지 않아요. 조인·UNION이 있으면 못 써요", "{ * }"],
      ["요소 이름", "CDS 관리 DDIC View의 필드 이름이 되어 DDIC 이름 규칙도 지켜야 해요", ""],
      ["Association ON 조건", "AS 별칭으로 소스 필드를 쓸 수 있고, 소스와 대상 필드의 = 비교가 하나 이상 있어야 해요. 오른쪽에 Domain 접두사 리터럴·파라미터·세션 변수(7.58부터 타입 리터럴도). 경로 식·식·함수 안 돼요.", ""],
      ["WHERE / HAVING 조건", "전용 cds_cond 규칙 페이지가 따로 있어요", ""],
      ["집합 연산", "UNION [ALL]만 있어요(INTERSECT·EXCEPT 없음)", ""]
    ], ["항목", "DDIC-based View", "예"]]
  ],
  n: [
    "새 뷰에는 [[CDS: SELECT (View Entity)]], [[CDS: ASSOCIATION (View Entity)]], [[CDS: UNION, INTERSECT, EXCEPT (View Entity)]]를 써요."
  ],
  chk: [
    "DDIC-based View의 각 절 세부 규칙은 View Entity와의 차이만 요약했어요. 옛 뷰를 고칠 때는 해당 _v1 원문 페이지를 확인해요."
  ],
  src: [
    "abencds_data_source_v1.htm",
    "abencds_joined_data_source_v1.htm",
    "abencds_association_v1.htm",
    "abencds_assoc_join_v1.htm",
    "abencds_simple_association_v1.htm",
    "abencds_composition_v1.htm",
    "abencds_to_parent_assoc_v1.htm",
    "abencds_cond_expr_on_assoc_v1.htm",
    "abencds_select_list_v1.htm",
    "abencds_select_list_entry_v1.htm",
    "abencds_element_annotations_v1.htm",
    "abencds_select_list_association_v1.htm",
    "abencds_select_clauses_v1.htm",
    "abencds_where_clause_v1.htm",
    "abencds_cond_expr_where_v1.htm",
    "abencds_group_by_v1.htm",
    "abencds_having_clause_v1.htm",
    "abencds_cond_expr_having_v1.htm",
    "abencds_union_v1.htm"
  ]
},
"CDS: DDIC-based View 식·함수·조건 (쓰지 말 것)": {
  lvl: "심화", pre: ["CDS: 피연산자 (리터럴, 필드, 열거 상수)", "CDS: SQL 함수 (숫자·문자열·COALESCE)", "CDS: 조건 (cds_cond)"],
  g: [
    ["View Entity와 다른 점 (대표)", [
      ["리터럴", "[#|:domain.]'문자' | 숫자. Domain 접두사로 고정값을 검사해요. 타입 리터럴은 없어요(Association ON 오른쪽만 7.58부터)", "#s_class.'Y'"],
      ["파라미터", ":pname 또는 $parameters.pname", ":p_rate"],
      ["세션 변수", "$session.vname. 뷰가 다른 뷰의 데이터 소스로 쓰일 때도 ABAP SQL이 값을 채워요", "$session.user"],
      ["CASE 조건", "searched CASE용 cds_cond 규칙 페이지가 따로 있어요", ""],
      ["경로 식 필터", "필터용 cds_cond 규칙 페이지가 따로 있어요", ""],
      ["함수", "숫자·문자열·COALESCE·변환·날짜 함수 이름과 뜻은 대부분 View Entity와 같아요", ""]
    ], ["항목", "DDIC-based View", "예"]]
  ],
  n: [
    "View Entity의 식·함수는 [[CDS: 피연산자 (리터럴, 필드, 열거 상수)]], [[CDS: SQL 함수 (숫자·문자열·COALESCE)]], [[CDS: 조건 (cds_cond)]], [[CDS: 경로 식 (path_expr, 필터, 카디널리티, 조인 종류)]]를 봐요."
  ],
  chk: [
    "DDIC-based View에서만 되거나 안 되는 함수·타입 조합의 전체 목록은 확인하지 않았어요."
  ],
  src: [
    "abencds_operands_v1.htm",
    "abencds_literal_v1.htm",
    "abencds_field_v1.htm",
    "abencds_parameter_v1.htm",
    "abencds_session_variable_v1.htm",
    "abencds_expressions_v1.htm",
    "abencds_arithmetic_expression_v1.htm",
    "abencds_aggregate_functions_v1.htm",
    "abencds_avg_as_v1.htm",
    "abencds_case_expression_v1.htm",
    "abencds_simple_case_expression_v1.htm",
    "abencds_searched_case_expr_v1.htm",
    "abencds_cond_expr_case_v1.htm",
    "abencds_cast_expression_v1.htm",
    "abencds_cast_expression_rules_v1.htm",
    "abencds_builtin_functions_v1.htm",
    "abencds_sql_functions_v1.htm",
    "abencds_sql_functions_numeric_v1.htm",
    "abencds_sql_functions_character_v1.htm",
    "abencds_coalesce_expression_v1.htm",
    "abencds_special_functions_v1.htm",
    "abencds_conversion_functions_v1.htm",
    "abencds_conv_func_types_v1.htm",
    "abencds_conv_func_unit_curr_v1.htm",
    "abencds_date_time_functions_v1.htm",
    "abencds_date_functions_v1.htm",
    "abencds_time_functions_v1.htm",
    "abencds_timestamp_functions_v1.htm",
    "abencds_timezone_functions_v1.htm",
    "abencds_date_time_conversions_v1.htm",
    "abencds_conditional_expression_v1.htm",
    "abencds_cond_expr_comp_v1.htm",
    "abencds_cond_expr_types_v1.htm",
    "abencds_cond_expr_betw_v1.htm",
    "abencds_cond_expr_like_v1.htm",
    "abencds_cond_expr_null_v1.htm",
    "abencds_cond_expr_initial_v1.htm",
    "abencds_cond_expr_operands_v1.htm",
    "abencds_path_expression_v1.htm",
    "abencds_path_expr_attr_v1.htm",
    "abencds_path_expr_card_v1.htm",
    "abencds_path_expr_jointype_v1.htm",
    "abencds_path_expression_filter_v1.htm",
    "abencds_cond_expr_filter_v1.htm",
    "abencds_select_parameters_v1.htm"
  ]
},
"CDS: CDS 관리 DDIC View (@AbapCatalog.sqlViewName, 쓰지 말 것)": {
  lvl: "심화", pre: ["CDS: DEFINE VIEW ENTITY"],
  p: ["CDS 관리 DDIC View는 DDIC-based View의 기술 바탕이에요. SE11에서 볼 수는 있지만 고칠 수 없어요. 접근 제어 같은 속성은 CDS 엔티티에만 정의할 수 있어요.", "DDIC 쪽에서는 평탄한 DDIC 구조처럼 쓸 수 있어요(하위 구조, Include, 테이블 타입 행 타입). 클라이언트 종속 뷰의 DDIC View에는 CDS 엔티티와 달리 항상 클라이언트 열이 있어요. 키는 일반 DDIC DB 뷰처럼 암시적으로 정해져요(7.58부터 기본적으로 CDS 엔티티 키와 같아요). 일반 DDIC 테이블 뷰와 달리 다른 뷰도 읽을 수 있어요.", "ABAP에서 이 이름(TYPE, ABAP SQL, Native SQL, AMDP, TABLES)으로 쓰는 것은 권하지 않아요. 특히 ABAP SQL 읽기는 쓰지 말 것이고 7.50부터 엄격 모드에서 금지예요. CDS DDL에서도 CDS 엔티티 이름으로 접근해요."],
  g: [
    ["DDIC-based View 테이블 버퍼링 조건", [
      ["어노테이션", "@AbapCatalog.buffering.status / type / numberOfKeyFields. 버퍼링은 DDIC View에 적용되고 DDIC DB 뷰와 같은 조건을 따라요", ""],
      ["데이터 소스", "뷰(DDIC·CDS)와 Table Function은 안 돼요", ""],
      ["그 밖", "입력 파라미터 불가, 종속 뷰는 $session.client만 직접 사용(#SESSION_VARIABLE 가능), 독립 뷰는 세션 변수 불가, 키에 NULL 불가, 키는 선택 목록에 직접, Data Aging 테이블 안 돼요.", ""],
      ["클라이언트 열", "종속 뷰는 numberOfKeyFields에 클라이언트 열을 포함해서 세요", ""],
      ["조건 미충족", "ABAP SQL이 버퍼를 건너뛰어요(View Entity는 아예 켤 수 없음)", ""]
    ], ["대상", "규칙", "예"]],
    ["옛 클라이언트 처리", [
      ["@ClientDependent: true", "@ClientHandling.type: #INHERITED + algorithm #AUTOMATED와 비슷. 단, 독립 소스 LEFT OUTER JOIN 종속 소스는 문법 오류", ""],
      ["@ClientDependent: false", "#CLIENT_INDEPENDENT + #NONE과 비슷. 종속 소스가 있어도 독립 뷰로 만들 수 있었어요", ""],
      ["규칙", "@ClientHandling과 함께 쓸 수 없어요. 새 정의는 @ClientHandling.type만", ""]
    ], ["어노테이션", "동작", "예"]],
    ["옛 어노테이션 (Obsolete CDS Annotations)", [
      ["AbapCatalog.dbHints", "DB별 힌트(#ADA SAP MaxDB, #DB2, #DB4, #DB6, #INF, #MSS ...). 대신 @Consumption.dbHints 등 프레임워크 어노테이션", ""],
      ["AbapCatalog.preserveKey", "DDIC View 키를 CDS 엔티티 KEY로 정할지. View Entity에는 필요 없어요", ""]
    ], ["어노테이션", "뜻", "예"]]
  ],
  n: [
    "새 뷰는 [[CDS: DEFINE VIEW ENTITY]]로 만들어 DDIC View 자체를 없애요."
  ],
  chk: [
    "DDIC-based View 클라이언트 처리 알고리즘별 조인 확장 표는 옮기지 않았어요(abencds_view_client_handling_v1.htm)."
  ],
  src: [
    "abencds_access_obsolete.htm",
    "abencds_annotation_obsolete.htm",
    "abencds_v1_buffering.htm",
    "abencds_view_client_handling_v1.htm",
    "abencds_view_client_handling_obs.htm"
  ]
}
});
