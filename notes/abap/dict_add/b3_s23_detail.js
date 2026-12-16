// ===== 묶음 23: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["CDS: SQL 함수 (숫자·문자열·COALESCE), 세부","abencds_sql_functions_v2.htm","cds",0,"CDS: SQL 함수 (숫자·문자열·COALESCE)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: 날짜·시각 함수 (DATS_, TSTMP_, UTCL_ ...), 세부","abencds_date_time_functions_v2.htm","cds",0,"CDS: 날짜·시각 함수 (DATS_, TSTMP_, UTCL_ ...)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: DEFINE VIEW ENTITY AS PROJECTION ON (Transactional Query), 세부","abencds_define_view_as_projection.htm","cds",0,"CDS: DEFINE VIEW ENTITY AS PROJECTION ON (Transactional Query)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: Projection 목록 (LOCALIZED, VIRTUAL, REDIRECTED TO), 세부","abencds_proj_view_element.htm","cds",0,"CDS: Projection 목록 (LOCALIZED, VIRTUAL, REDIRECTED TO)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: Analytical Query (DEFINE TRANSIENT VIEW ENTITY), 세부","abencds_define_view_as_analytical.htm","cds",0,"CDS: Analytical Query (DEFINE TRANSIENT VIEW ENTITY)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: Analytical Query (DEFINE TRANSIENT VIEW ENTITY), 세부 2","abencds_define_view_as_analytical.htm","cds",0,"CDS: Analytical Query (DEFINE TRANSIENT VIEW ENTITY)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: DEFINE TABLE FUNCTION, 세부","abencds_f1_define_table_function.htm","cds",0,"CDS: DEFINE TABLE FUNCTION의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: DEFINE HIERARCHY, 세부","abencds_f1_define_hierarchy.htm","cds",0,"CDS: DEFINE HIERARCHY의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: DEFINE HIERARCHY, 세부 2","abencds_f1_define_hierarchy.htm","cds",0,"CDS: DEFINE HIERARCHY의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: EXTEND VIEW ENTITY, 세부","abencds_extend_view_entity.htm","cds",0,"CDS: EXTEND VIEW ENTITY의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: DEFINE ROLE, 세부","abencds_f1_define_role.htm","cds",0,"CDS: DEFINE ROLE의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: DCL 리터럴·사용자 조건, 세부","abencds_f1_cond_literal.htm","cds",0,"CDS: DCL 리터럴·사용자 조건의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: DCL 상속 조건 (INHERITING CONDITIONS, REPLACING), 세부","abencds_f1_cond_inherit.htm","cds",0,"CDS: DCL 상속 조건 (INHERITING CONDITIONS, REPLACING)의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP BDL: 문법 규칙과 Pragma, 세부","abenbdl_syntax.htm","rap",0,"RAP BDL: 문법 규칙과 Pragma의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP BDL: managed / unmanaged (Implementation Type), 세부","abenbdl_impl_type.htm","rap",0,"RAP BDL: managed / unmanaged (Implementation Type)의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"CDS: SQL 함수 (숫자·문자열·COALESCE), 세부": {
  lvl: "심화", pre: ["CDS: SQL 함수 (숫자·문자열·COALESCE)"],
  g: [
    ["문자열 함수 (이어서)", [
      ["LPAD(arg, len, src) / RPAD(...)", "길이 len으로 맞추고 왼쪽 / 오른쪽을 src로 채워요", "lpad( connid, 6, '0' )"],
      ["LTRIM(arg, char) / RTRIM(arg, char)", "앞 / 뒤의 char 문자(와 뒤 공백) 지우기", "ltrim( connid, '0' )"],
      ["REPLACE(a1, a2, a3)", "a1 안의 a2를 모두 a3로(대소문자 구분)", "replace( cityfrom, ' ', '_' )"],
      ["REPLACE_REGEXPR(PCRE =>, VALUE =>, WITH =>, RESULT_LENGTH => [, OCCURRENCE =>][, CASE_SENSITIVE =>][, SINGLE_LINE =>][, MULTI_LINE =>][, UNGREEDY =>])", "PCRE 정규식 바꾸기. RESULT_LENGTH 1~1333 필수, OCCURRENCE 기본은 모두(ALL), CASE_SENSITIVE 기본 'true', 나머지 기본 'false'. 결과 SSTRING", "replace_regexpr( pcre => '\\\\s+', value => cityfrom, with => ' ', result_length => 40 )"],
      ["SUBSTRING(arg, pos, len)", "pos부터 len자", "substring( fldate, 1, 4 )"]
    ], ["함수", "뜻", "예"]],
    ["주의 더 보기", [
      ["주의 1", "결과 문자열 타입은 인자 중 SSTRING이 있으면 SSTRING, 아니면 CHAR예요. ABAP SQL 쪽은 [[SQL 숫자 함수 (ABS, CEIL, DIV, MOD, ROUND ...)]], [[SQL 문자열 함수 (CONCAT, SUBSTRING, REPLACE_REGEXPR ...)]]를 봐요.", ""]
    ]]
  ]
},
"CDS: 날짜·시각 함수 (DATS_, TSTMP_, UTCL_ ...), 세부": {
  lvl: "심화", pre: ["CDS: 날짜·시각 함수 (DATS_, TSTMP_, UTCL_ ...)"],
  g: [
    ["날짜·시간 변환", [
      ["TSTMP_TO_DATS / TSTMP_TO_TIMS / TSTMP_TO_DST (tstmp,tzone,clnt,on_error)", "DEC 15 타임스탬프에서 시간대별 지역 날짜 / 시각 / 서머타임 표시", ""],
      ["DATS_TIMS_TO_TSTMP(date,time,tzone,clnt,on_error)", "지역 날짜·시각 → 타임스탬프", ""],
      ["TSTMPL_TO_UTCL(tstmpl,on_error,on_initial) / TSTMPL_FROM_UTCL(utcl,on_null)", "TIMESTAMPL(DEC 21,7) ↔ UTCLONG (시간대 계산 없음)", ""],
      ["DATS_TO_DATN(dats,on_error,on_initial) / DATS_FROM_DATN(datn,on_null)", "DATS ↔ DATN", ""],
      ["TIMS_TO_TIMN(tims,on_error) / TIMS_FROM_TIMN(timn,on_null)", "TIMS ↔ TIMN", ""],
      ["on_error / on_initial / on_null", "CHAR(10) 리터럴 'FAIL'(예외), 'NULL'(NULL), 'INITIAL'(초기값). 대소문자 구분, 잘못 쓰면 예외", "'NULL'"]
    ], ["함수", "뜻", "예"]]
  ]
},
"CDS: DEFINE VIEW ENTITY AS PROJECTION ON (Transactional Query), 세부": {
  lvl: "심화", pre: ["CDS: DEFINE VIEW ENTITY AS PROJECTION ON (Transactional Query)"],
  g: [
    ["WHERE 규칙 (Transactional Query)", [
      ["연산자", "비교, BETWEEN, LIKE, IS [NOT] INITIAL, NOT/AND/OR", ""],
      ["왼쪽", "projected entity의 필드(목록에 없어도 돼요)", "where carrid <> 'XX'"],
      ["오른쪽", "projected entity의 필드, 타입 없는 리터럴, 세션 변수. LIKE면 문자 리터럴. 타입 리터럴은 아직 안 돼요", ""]
    ], ["대상", "규칙", "예"]]
  ]
},
"CDS: Projection 목록 (LOCALIZED, VIRTUAL, REDIRECTED TO), 세부": {
  lvl: "심화", pre: ["CDS: Projection 목록 (LOCALIZED, VIRTUAL, REDIRECTED TO)"],
  g: [
    ["Association 공개 추가", [
      ["filter [[cardinality:] cds_cond]", "필터 조건과(바뀌는 경우에만) 새 카디널리티. 카디널리티만 단독으로는 안 돼요. 조인 종류는 쓸 수 없어요. $projection.으로 목록 요소를 쓸 수 있어요. 필터를 붙이면 AS 별칭 필수예요.", "_Assoc[to exact one: field1 = $projection.field1] as _F"],
      ["REDIRECTED TO proj_view", "대상을 그 대상의 Projection View로 바꿔요. to-child·to-parent도 이걸로 리다이렉트하면 일반 Association이 돼요", ""],
      ["REDIRECTED TO COMPOSITION CHILD proj_view", "to-child를 자식 Projection View로", ""],
      ["REDIRECTED TO PARENT proj_view", "to-parent를 부모 Projection View로", ""]
    ], ["추가", "뜻", "예"]]
  ]
},
"CDS: Analytical Query (DEFINE TRANSIENT VIEW ENTITY), 세부": {
  lvl: "심화", pre: ["CDS: Analytical Query (DEFINE TRANSIENT VIEW ENTITY)"],
  g: [
    ["요소 목록 규칙", [
      ["field [AS alias]", "measure·dimension은 그대로 유지되고 타입을 바꿀 수 없어요", ""],
      ["path_expr.element [: LOCALIZED]", "언어 의존(LOCALIZED)과 시간 의존([to one: date_from = $parameters.key_date], key_date는 DATS·DATN이고 @Semantics.businessDate)만", ""],
      ["arith_expr AS alias", "#FORMULA 필수, 경로 필드는 피연산자로 못 써요", ""],
      ["내장 함수", "CURR_TO_DECFLOAT_AMOUNT, GET_NUMERIC_VALUE, DATS_DAYS_BETWEEN, DATS_ADD_DAYS, CURRENCY_CONVERSION, UNIT_CONVERSION (#FORMULA 필수)", ""],
      ["CURRENCY_CONVERSION 제약", "amount는 필드나 CURR_TO_DECFLOAT_AMOUNT(필드), source_currency는 필드, target_currency에 $projection 불가. client, round, decimal_shift, decimal_shift_back, error_handling 안 돼요.", ""],
      ["UNIT_CONVERSION 제약", "quantity·source_unit은 필드, target_unit에 $projection 불가. client, error_handling 안 돼요.", ""]
    ], ["모양", "규칙", "예"]],
    ["WHERE 규칙", [
      ["연산자", "비교, BETWEEN, LIKE, INITIAL, AND/OR/NOT. 같은 필드는 OR, 다른 필드는 AND로 엮어요. 중첩 부정(NOT ... <>)은 안 돼요", ""],
      ["왼쪽", "dimension 필드", "carrid = 'LH'"],
      ["오른쪽", "타입 없는 리터럴, 세션 변수($session.system_date, $session.user_date만), 파라미터. 경로 식·타입 리터럴 안 돼요.", ""]
    ], ["대상", "규칙", "예"]],
    ["요소 목록 규칙 (이어서)", [
      ["분석 스칼라 함수, CASE, CAST, 타입 리터럴, 세션 변수, $projection", "별칭 필수", ""],
      ["VIRTUAL 계산된 단위 AS alias", "분석 런타임이 단위 값을 채워요", ""],
      ["parameter AS alias", "숫자형(NUMC 제외)·단위·통화 키만. 숫자형 요소면 #FORMULA 필수예요.", ""]
    ], ["모양", "규칙", "예"]]
  ],
  n: [
    "이어지는 내용은 [[CDS: Analytical Query (DEFINE TRANSIENT VIEW ENTITY), 세부 2]]에 있어요."
  ]
},
"CDS: Analytical Query (DEFINE TRANSIENT VIEW ENTITY), 세부 2": {
  lvl: "심화", pre: ["CDS: Analytical Query (DEFINE TRANSIENT VIEW ENTITY)"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "분석 스칼라 함수는 [[CDS: DEFINE SCALAR FUNCTION]]을 봐요. 프로토콜은 InA(Information Access)이고 Service Binding 종류로 제공돼요.", ""]
    ]]
  ]
},
"CDS: DEFINE TABLE FUNCTION, 세부": {
  lvl: "심화", pre: ["CDS: DEFINE TABLE FUNCTION"],
  g: [
    ["함수 어노테이션", [
      ["AbapCatalog.dataMaintenance", "Data Preview 제한", "#RESTRICTED"],
      ["AccessControl.authorizationCheck", "접근 제어 방식", "#CHECK"],
      ["ClientHandling.type / ClientHandling.algorithm", "클라이언트 처리", "#CLIENT_DEPENDENT"],
      ["DataAging.noAgingRestriction", "Data Aging 무시", "true"],
      ["ObjectModel.usageType.*", "dataClass, serviceQuality, sizeCategory", ""]
    ], ["어노테이션", "뜻", "값 예"]],
    ["주의 더 보기", [
      ["주의 1", "스칼라 함수와 차이: Table Function은 테이블을, CDS 스칼라 함수는 값 하나를 돌려줘요(→ [[CDS: DEFINE SCALAR FUNCTION]]). AMDP 쪽은 [[AMDP 함수 구현 (테이블 함수, 스칼라 함수)]]를 봐요.", ""]
    ]]
  ]
},
"CDS: DEFINE HIERARCHY, 세부": {
  lvl: "심화", pre: ["CDS: DEFINE HIERARCHY"],
  g: [
    ["계층 속성 ($node.)", [
      ["HIERARCHY_RANK / HIERARCHY_PARENT_RANK", "INT8. 노드 고유 번호 / 부모의 번호(루트는 0)", "$node.hierarchy_rank"],
      ["HIERARCHY_TREE_SIZE", "INT8. 자신을 포함한 자손 수", ""],
      ["HIERARCHY_LEVEL", "INT4. 루트는 1, 아래로 갈수록 +1", ""],
      ["HIERARCHY_IS_CYCLE / HIERARCHY_IS_ORPHAN", "INT1. 순환 / 고아 노드면 1", ""],
      ["NODE_ID / PARENT_ID", "SSTRING(1333). 노드 ID / 부모 노드 ID", ""],
      ["VALID_FROM / VALID_UNTIL", "시간 계층의 유효 구간", ""]
    ], ["속성", "뜻", "예"]],
    ["옵션 (이어서)", [
      ["DEPTH depth", "루트에서 내려갈 단계 수. 0은 루트만, 음수는 노드 없음. ORPHANS IGNORE일 때만", "depth 3"],
      ["NODETYPE node_type", "노드 종류를 나타내는 요소 이름(메타데이터, IF_DD_CDS_READ_API_HIER_C2P~GET_NODETYPE_FIELD로 읽어요)", ""],
      ["LOAD BULK | INCREMENTAL | load_option", "BULK(기본) 원본 전체 로드, INCREMENTAL 루트에서 닿는 행만. 파라미터(CHAR/SSTRING 길이 11 이상)도 가능해요.", ""],
      ["MULTIPLE PARENTS NOT ALLOWED | LEAVES ONLY | ALLOWED", "부모 여러 개 허용 범위. 기본 NOT ALLOWED", ""],
      ["ORPHANS IGNORE | ERROR | ROOT", "고아 노드: 기본 IGNORE(빼요), ERROR(예외), ROOT(루트로 넣고 HIERARCHY_IS_ORPHAN 표시)", ""],
      ["CYCLES ERROR | BREAKUP", "순환: 기본 ERROR(예외), BREAKUP(끊고 HIERARCHY_IS_CYCLE = 1). BREAKUP은 MULTIPLE PARENTS ALLOWED가 필요", ""]
    ], ["옵션", "뜻", "예"]],
    ["옵션 (이어서)", [
      ["GENERATE SPANTREE", "각 자식에 루트로부터 경로 하나만(가장 짧은 것, 같으면 처음 찾은 것). MULTIPLE PARENTS·ORPHANS·CYCLES를 함께 못 쓰고 ALLOWED·BREAKUP이 암시돼요(HANA HIERARCHY_SPANTREE)", ""],
      ["CACHE ON | OFF | FORCE", "DB의 계층 결과 캐시. ON(기본, 원본이 결정적이면), OFF, FORCE(항상)", ""]
    ], ["옵션", "뜻", "예"]]
  ],
  n: [
    "이어지는 내용은 [[CDS: DEFINE HIERARCHY, 세부 2]]에 있어요."
  ]
},
"CDS: DEFINE HIERARCHY, 세부 2": {
  lvl: "심화", pre: ["CDS: DEFINE HIERARCHY"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "ABAP SQL의 계층 생성기·탐색기는 [[SQL 계층 (CDS 계층, HIERARCHY 생성기)]], [[SQL 계층 탐색기 (HIERARCHY_DESCENDANTS ...)]]를 봐요. Hierarchy 접근 제어 제한은 [[CDS: DEFINE ROLE]]을 봐요.", ""]
    ]]
  ]
},
"CDS: EXTEND VIEW ENTITY, 세부": {
  lvl: "심화", pre: ["CDS: EXTEND VIEW ENTITY"],
  g: [
    ["추가와 제한 (EXTEND VIEW ENTITY) (이어서)", [
      ["Projection·Custom·Abstract 필드를 경로로", "확장에서도 경로 식으로 가져올 수 없어요", ""]
    ], ["대상", "규칙", "예"]]
  ]
},
"CDS: DEFINE ROLE, 세부": {
  lvl: "심화", pre: ["CDS: DEFINE ROLE"],
  g: [
    ["Hierarchy 접근 제어 제한", [
      ["임의 요소 조건", "계층 구성이 깨질 수 있어 안 돼요", ""],
      ["DIRECTORY Association 요소", "DEFINE HIERARCHY ... DIRECTORY ... FILTER BY가 있으면 그 Association 요소는 돼요(계층을 만든 뒤 적용돼 생성 비용은 들어요)", ""],
      ["DB 선택을 만들지 않는 조건", "요소 없는 PFCG 조건, 왼쪽 호스트 식만 쓴 조건, TRUE/FALSE/VOID", ""]
    ], ["대상", "규칙", "예"]],
    ["주의 더 보기", [
      ["주의 1", "접근 제어는 DB 선택 조건을 바꾸므로 성능에 영향을 줄 수 있어요(조건 복잡도, 엔티티 복잡도, 사용자 PFCG 역할 데이터 양 등). 비상 모드(사용자 SAP*)에서는 모든 CDS 접근 제어가 꺼져요.", ""]
    ]]
  ]
},
"CDS: DCL 리터럴·사용자 조건, 세부": {
  lvl: "심화", pre: ["CDS: DCL 리터럴·사용자 조건"],
  g: [
    ["왼쪽 호스트 식", [
      ["$parameters.pname", "엔티티 파라미터 실제 값", ""],
      ["$session.vname", "세션 변수 값(지원 범위가 CDS보다 좁을 수 있어요)", ""],
      ["리터럴", "", ""],
      ["CONTEXT_NODE_VALUES", "SAP 전용 DCL 함수", ""]
    ], ["모양", "뜻", "예"]],
    ["리터럴 조건 (이어서)", [
      ["EXISTS", "여러 집합 값 요소 조건을 같은 대상 행에 묶어요", ""]
    ], ["모양", "뜻", "예"]]
  ]
},
"CDS: DCL 상속 조건 (INHERITING CONDITIONS, REPLACING), 세부": {
  lvl: "심화", pre: ["CDS: DCL 상속 조건 (INHERITING CONDITIONS, REPLACING)"],
  g: [
    ["바꾸기 단계 (replacement_step) (이어서)", [
      ["IF ALL CONDITIONS VOID THEN TRUE|FALSE|VOID", "남은 조건이 VOID뿐이면 전체를 바꿔요", ""]
    ], ["단계", "뜻", "예"]]
  ]
},
"RAP BDL: 문법 규칙과 Pragma, 세부": {
  lvl: "심화", pre: ["RAP BDL: 문법 규칙과 Pragma"],
  g: [
    ["Feature Table (요소별 도입 릴리스 예)", [
      ["unmanaged / managed / projection", "7.73·7.53 / 7.77·7.54 / 7.77·7.54", ""],
      ["strict / strict(2)", "7.84·7.56 / 7.89·7.57", ""],
      ["with draft", "7.81·7.55", ""],
      ["extensible", "7.89·7.57", ""],
      ["with managed instance filter, use side effects", "7.93·7.58 / 7.91·7.58", ""],
      ["with privileged mode", "7.83·7.56 (7.89·7.57부터 Obsolete, with privileged mode disabling 사용)", ""]
    ], ["요소", "릴리스 (Cloud·온프레미스)", "비고"]]
  ]
},
"RAP BDL: managed / unmanaged (Implementation Type), 세부": {
  lvl: "심화", pre: ["RAP BDL: managed / unmanaged (Implementation Type)"],
  g: [
    ["헤더에 쓸 수 있는 것 (이어서)", [
      ["foreign entity EntityName;", "다른 BO 엔티티를 응답에 포함", ""]
    ], ["요소", "의미", "예"]]
  ]
}
});
