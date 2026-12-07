// ===== 원본 전체 묶음 7: ABAP CDS (7) 접근 제어 (CDS DCL) =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["CDS: DEFINE ROLE","abencds_f1_define_role.htm","cds",0,"CDS DCL로 CDS Role을 정의해요. Role 안의 접근 규칙(GRANT SELECT ON ... WHERE ...)이 CDS 엔티티에 대한 추가 선택 조건이 되어, ABAP SQL로 그 엔티티를 읽을 때마다 자동으로 적용돼요. Role은 모든 사용자에게 암시적으로 할당돼요.","// DCL 소스 ZI_FLIGHT\n@EndUserText.label: '항공편 접근 제어'\n@MappingRole: true\ndefine role ZI_Flight {\n  grant select on ZI_Flight\n    where ( carrid ) = aspect pfcg_auth( S_CARRID, CARRID, ACTVT = '03' )\n      and currency = 'EUR';\n}\n\n// ABAP: 접근 제어가 자동으로 적용돼요\nSELECT * FROM zi_flight INTO TABLE @DATA(lt_flight).\n// 끄기(특권 접근)\nSELECT * FROM zi_flight WITH PRIVILEGED ACCESS INTO TABLE @DATA(lt_all).",""],
["CDS: GRANT SELECT ON (접근 규칙)","abencds_dcl_role_cond_rule.htm","cds",0,"DEFINE ROLE 안에 쓰는 접근 규칙이에요. WHERE 조건이 있는 조건부 규칙, 조건 없는 전체 접근 규칙, Transactional Projection View용 프로젝션 규칙이 있어요. 같은 엔티티의 여러 규칙은 COMBINATION MODE로 OR 또는 AND로 합쳐요.","@MappingRole: true\ndefine role ZC_Flight {\n  // 조건부 규칙\n  grant select on ZI_Booking\n    with optional elements ( agencynum default false )\n    combination mode or\n    where agencynum = '00000100'\n       or ( customid ) = aspect user;\n\n  // 프로젝션 규칙\n  grant select on ZC_Flight\n    as projection on ZI_Flight\n    fallback association _Base;\n}",""],
["CDS: DCL 리터럴·사용자 조건","abencds_f1_cond_literal.htm","cds",0,"Role의 접근 조건 중 엔티티 요소를 고정 값과 비교하는 리터럴 조건과, 현재 로그온 사용자 이름과 비교하는 사용자 조건(ASPECT user)이에요.","grant select on ZI_Booking\n  where class = 'Y'\n    and fldate between '20260101' and '20261231'\n    and agencynum ?= '00000100'\n    and ( createdby ) = aspect user\n    and _Customer.country like 'D%';",""],
["CDS: DCL PFCG 조건 (ASPECT pfcg_auth)","abencds_f1_cond_pfcg.htm","cds",0,"엔티티 요소를 SAP 권한 개념의 권한 객체(PFCG 역할로 준 권한)와 연결하는 조건이에요. 현재 사용자의 권한 값으로 선택 조건을 만들어서, 권한이 있는 행만 읽게 해요. AUTHORITY-CHECK를 DB 조회 조건으로 옮긴 것이라고 보면 돼요.","grant select on ZI_Flight\n  where ( carrid ) = aspect pfcg_auth( S_CARRID, CARRID, ACTVT = '03' )\n    // 필드 없는 권한 객체 확인: 권한이 하나라도 있으면 참\n    and ( ) = aspect pfcg_auth( S_TCODE, TCD = 'ZFLIGHT' )\n    // 초기값·NULL이면 통과\n    and ( planetype ) ?= aspect pfcg_auth( ZPLANE, ZPLANETYPE );",""],
["CDS: DCL 상속 조건 (INHERITING CONDITIONS, REPLACING)","abencds_f1_cond_inherit.htm","cds",0,"다른 엔티티나 Role의 접근 조건을 가져와 쓰는 조건이에요. 위 층 뷰가 아래 뷰와 같은 권한 규칙을 쓰게 할 때 써요. REPLACING으로 가져온 조건의 요소 이름·파라미터·권한 값 등을 바꿀 수 있어요.","@MappingRole: true\ndefine role ZI_FlightReport {\n  grant select on ZI_FlightReport\n    where inheriting conditions from entity ZI_Flight\n      replacing {\n        element carrid with airline,\n        pfcg_filter field ACTVT value '03' with '02'\n      };\n}",""],
["CDS: DCL 함수와 IF ... THEN ... ELSE","abencds_f1_dcl_function.htm","cds",0,"DCL 함수와 IF ... THEN ... ELSE는 DB로 보내기 전에 애플리케이션 서버에서 평가돼 TRUE / FALSE로 바뀌어요. 스위치·전환 가능 권한 검사 상태나 선택 요소 존재 여부에 따라 조건 일부를 켜고 끌 때 써요.","grant select on ZI_Flight\n  where if ( switch_runtime_state( name => 'ZSW_NEW_AUTH' ) is not initial )\n        then { ( carrid ) = aspect pfcg_auth( ZNEW_AUTH, CARRID ) }\n        else { ( carrid ) = aspect pfcg_auth( S_CARRID, CARRID, ACTVT = '03' ) };",""],
["CDS: DEFINE ACCESSPOLICY (PFCG_MAPPING, ASPECT)","abencds_f1_define_accesspolicy.htm","cds",0,"CDS Access Policy는 다른 Role에서 쓸 정의를 담는 DCL 객체예요. 권한 값을 다른 필드로 바꿔 주는 PFCG 매핑(DEFINE PFCG_MAPPING)이나 사용자별 값 집합을 고르는 사용자 정의 Aspect(DEFINE ASPECT) 중 하나를 같은 이름으로 정의해요.","// DCL 소스 ZAS_MYAGENCY (Access Policy + Aspect)\ndefine accesspolicy ZAS_MyAgency {\n  define aspect ZAS_MyAgency as select from ZI_AgencyUser\n    with user element username\n  {\n    agencynum\n  }\n}\n\n// Role에서 사용\ngrant select on ZI_Booking\n  where ( agencynum ) = aspect ZAS_MyAgency;",""]
);

Object.assign(DETAIL, {
"CDS: DEFINE ROLE": {
  src: ["abencds_access_control.htm", "abencds_f1_dcl_syntax.htm", "abencds_f1_dcl_role_annotations.htm", "abencds_dcl_role_rules.htm", "abencds_dcl_role_cond_expr.htm", "abencds_dcl_role_conditions.htm", "abencds_f1_dcl_hierarchies.htm"],
  p: [
    "모양: @MappingRole: true [@role_annot ...] [DEFINE] ROLE role_name [SWITCHABLE] { access_rules }. @MappingRole: true가 꼭 있어야 하고, 이것이 클라이언트와 관계없이 모든 사용자에게 Role을 할당해요. 사용자별 차이는 PFCG 조건과 사용자 조건이 만들어요. Role 어노테이션은 EndUserText와 MappingRole만 쓸 수 있어요.",
    "CDS DCL 문장은 DEFINE ROLE과 DEFINE ACCESSPOLICY 두 가지이고, Role과 Access Policy 이름은 같은 네임스페이스예요. Role마다 자기 DCL 소스가 있고 ADT의 전용 편집기에서만 편집해요.",
    "SWITCHABLE: 접근 제어 패키지의 Switch Framework 상태에 반응해요. 스위치가 없거나 On이면 Role 내용이 만들어지고, 다른 상태면 빈 Role이 돼요(모든 규칙이 실행 때 없어요). 스위치 없는 패키지에서는 효과가 없어요.",
    "접근 규칙 종류: 조건부 규칙(conditional_rule), 전체 접근 규칙(grant_rule), 프로젝션 규칙(projection_rule), 옛 상속 규칙(inherited_rule, 쓰지 말 것). 한 Role에 여러 규칙을 둘 수 있고(상속 규칙은 하나만), 규칙들의 조건과 여러 Role의 규칙들은 OR로 합쳐져요. Role 하나에 규칙 하나를 권해요.",
    "접근 조건(cds_cond)은 조건을 NOT, AND, OR와 괄호로 엮은 것이에요(NOT > AND > OR). 조건 종류: 리터럴 조건, PFCG 조건, 사용자 정의 Aspect 조건, 사용자 조건, 상속 조건, DCL 함수, TRUE·FALSE, VOID. VOID는 없는 조건처럼 다뤄요(X AND VOID = X, X OR VOID = X, NOT VOID = VOID). 규칙이 VOID만으로 이루어질 수는 없어요."
  ],
  g: [
    ["@AccessControl.authorizationCheck와 동작", [
      ["#NOT_REQUIRED (기본)", "Role이 없으면 모두 전체 접근, 있으면 평가", ""],
      ["#CHECK", "#NOT_REQUIRED와 같고, Role이 없으면 엔티티에 문법 경고", ""],
      ["#MANDATORY", "Role이 꼭 있어야 하고, 없으면 ABAP SQL 접근 때 실행 오류", ""],
      ["#NOT_ALLOWED", "접근 제어를 하지 않아요. Role을 정의하면 DCL 편집기에서 경고", ""],
      ["ABAP SQL WITH PRIVILEGED ACCESS", "그 읽기에서만 접근 제어를 꺼요", "SELECT ... FROM zi_flight WITH PRIVILEGED ACCESS"]
    ], ["설정", "동작", "예"]],
    ["NOT을 쓸 수 없는 조건", [
      ["요소가 있는 PFCG 조건", "왼쪽 괄호에 요소가 있고 오른쪽에 권한 필드를 매핑한 경우", ""],
      ["사용자 정의 Aspect 조건", "", ""],
      ["상속 조건", "", ""],
      ["선택 요소를 쓴 리터럴 조건", "", ""]
    ], ["조건", "설명", "예"]],
    ["Hierarchy 접근 제어 제한", [
      ["임의 요소 조건", "계층 구성이 깨질 수 있어 안 돼요", ""],
      ["DIRECTORY Association 요소", "DEFINE HIERARCHY ... DIRECTORY ... FILTER BY가 있으면 그 Association 요소는 돼요(계층을 만든 뒤 적용돼 생성 비용은 들어요)", ""],
      ["DB 선택을 만들지 않는 조건", "요소 없는 PFCG 조건, 왼쪽 호스트 식만 쓴 조건, TRUE/FALSE/VOID", ""]
    ], ["대상", "규칙", "예"]]
  ],
  n: [
    "다른 CDS 엔티티의 데이터 소스로 쓰인 엔티티의 접근 제어는 바깥 엔티티를 읽을 때 적용되지 않아요. ABAP SQL이 직접 읽는 엔티티에만 적용되고, 위 층으로 자동 상속되지 않아요.",
    "Role을 정의할 수 있는 엔티티: CDS 뷰, Hierarchy, Transactional Query, Table Function. Abstract Entity와 Custom Entity에는 안 돼요.",
    "앱 시작 권한(start authorization)은 계속 고전적인 권한 검사([[AUTHORITY-CHECK]])로 하고, 앱 안의 데이터별 권한을 CDS 접근 제어로 해요. ABAP 프로그램은 데이터가 없어서 안 읽힌 것인지 권한 때문인지 구분할 수 없어요.",
    "접근 제어는 DB 선택 조건을 바꾸므로 성능에 영향을 줄 수 있어요(조건 복잡도, 엔티티 복잡도, 사용자 PFCG 역할 데이터 양 등). 비상 모드(사용자 SAP*)에서는 모든 CDS 접근 제어가 꺼져요."
  ]
},
"CDS: GRANT SELECT ON (접근 규칙)": {
  src: ["abencds_dcl_role_grant_rule.htm", "abencds_dcl_role_proj_rule.htm", "abencds_dcl_role_inherited_rule.htm", "abencds_f1_dcl_projection_views.htm"],
  g: [
    ["규칙 모양", [
      ["GRANT SELECT ON e [WITH OPTIONAL ELEMENTS (...)] [COMBINATION MODE OR|AND | REDEFINITION] WHERE cds_cond;", "조건부 규칙. 읽을 때 cds_cond가 추가 선택 조건이 돼요", "grant select on ZI_Flight where carrid = 'LH';"],
      ["GRANT SELECT ON e [REDEFINITION];", "전체 접근 규칙(조건 없음). Role이 없거나 #NOT_ALLOWED인 것과 같은 효과", "grant select on ZI_Flight;"],
      ["GRANT SELECT ON proj AS PROJECTION ON base FALLBACK ASSOCIATION _assoc;", "Transactional Query에 base 뷰의 조건을 그대로 적용", ""],
      ["GRANT SELECT ON e INHERIT parent_role [AND|OR cds_cond];", "옛 상속 규칙(쓰지 말 것). 대신 상속 조건을 써요", ""]
    ], ["모양", "뜻", "예"]],
    ["추가", [
      ["WITH OPTIONAL ELEMENTS ( elem DEFAULT TRUE|FALSE, ... )", "상속 대상 엔티티에 이 요소가 없어도 오류 대신 경고로 하고, 실행 때 그 요소를 쓴 조건을 기본값으로 처리해요. 직접 쓴 필드나 경로 식의 첫 Association에만 선언해요", "with optional elements ( agencynum default false )"],
      ["COMBINATION MODE OR", "다른 규칙과 OR(제한이 약해짐). 생략해도 OR지만 일관성을 위해 쓰기를 권해요. SWITCHABLE Role에서는 필수예요.", ""],
      ["COMBINATION MODE AND", "다른 규칙과 AND(제한이 강해짐). 전체 조건 = (OR 규칙들) AND (AND 규칙1) AND ...", ""],
      ["REDEFINITION", "이 규칙만 유효하고 다른 규칙(고객 전체 접근 규칙 포함)은 무시해요. 고객 시스템 전용, 엔티티당 하나(넘으면 활성화·가져오기 오류), SWITCHABLE Role에서는 안 돼요", "redefinition"]
    ], ["추가", "뜻", "예"]],
    ["프로젝션 규칙이 base 조건을 그대로 쓰는 조건", [
      ["요소", "base 조건에 쓰인 요소가 Projection에 모두 있어요(AS 별칭 가능)", ""],
      ["파라미터", "base 조건이 $parameters를 쓰지 않아요", ""],
      ["경로 식", "base 조건의 경로 대상이 REDIRECTED TO로 바뀐 경우 경로 필터를 쓰지 않아요", ""],
      ["그 밖", "모든 조건을 FALLBACK ASSOCIATION(Projection에서 base로 가는 to-one, 키 기반 권장)을 거치도록 다시 써요. 그럴 가능성이 있으면 문법 경고", ""]
    ], ["조건", "규칙", "예"]]
  ],
  p: [
    "한 엔티티가 한 Role의 여러 규칙이나 여러 Role에 나올 수 있어요. 전체 접근 규칙이 하나라도 있으면 COMBINATION MODE AND 규칙이 있어도 결과는 전체 접근이에요.",
    "SAP는 전체 접근 규칙을 배포하지 않아요. 파트너·고객이 SAP Role을 덮어쓸 때 써요. REDEFINITION이 붙은 전체 접근 규칙은 다른 REDEFINITION 규칙을 막아요. REDEFINITION 규칙에서 INHERITING CONDITIONS FROM SUPER로 SAP 조건을 다시 가져올 수 있어요.",
    "프로젝션 규칙이 나오기 전에는 Transactional Projection View에 일반 규칙을 쓰되 제약이 있었어요: REDEFINITION 불가, INHERITING CONDITIONS FROM ENTITY(Projection의 소스 엔티티)만 가능(또는 전체 접근 규칙), 바꾸기 단계는 ELEMENT ... WITH(필드→필드, Association 이름 바꾸기, 필드로 끝나는 경로→필드)만."
  ],
  n: [
    "cds_entity에 Abstract Entity, Custom Entity는 쓸 수 없어요.",
    "옛 상속 규칙의 parent_role은 엔티티 하나에 규칙 하나만 있어야 하고, 전체 접근 규칙은 상속되지 않아요. 바탕 엔티티가 바뀌면 상속한 Role이 깨질 수 있어요."
  ]
},
"CDS: DCL 리터럴·사용자 조건": {
  src: ["abencds_f1_dcl_cond_expression.htm", "abencds_f1_cond_user.htm", "abencds_f1_dcl_cond_data_types.htm", "abencds_dcl_cond_left_side.htm"],
  g: [
    ["리터럴 조건", [
      ["element operator 'value'", "=, <>, <, >, <=, >=, ?=(같거나, NULL이나 초기값이면 참)", "class = 'Y'"],
      ["element [NOT] BETWEEN 'v1' AND 'v2'", "구간", ""],
      ["element [NOT] LIKE 'pattern' [ESCAPE 'esc']", "% 아무 문자열, _ 한 글자", "carrid like 'L%'"],
      ["element IS [NOT] NULL / IS [NOT] INITIAL", "NULL / ABAP 타입 초기값", ""],
      ["BYPASS WHEN bypass_condition", "요소에 붙이는 우회 조건. 맞으면 그 요소는 필터에 쓰지 않아요", ""],
      ["ALL", "집합 값 경로(to-many)일 때 모든 값이 조건을 만족해야 참(기본은 하나라도). DB에 EXISTS가 더해져 성능에 영향", "all _Item.status = 'A'"],
      ["EXISTS", "여러 집합 값 요소 조건을 같은 대상 행에 묶어요", ""]
    ], ["모양", "뜻", "예"]],
    ["사용자 조건", [
      ["element =|<>|?= ASPECT user", "현재 로그온 사용자 이름과 비교($session.user 비교와 같아요)", "createdby = aspect user"],
      ["( element ) = ASPECT user_alias", "사용자 이름 대신 별칭(alias) 값과 비교", ""],
      ["( element ) = ASPECT user_business_partner_number", "사용자의 비즈니스 파트너 번호와 비교", ""]
    ], ["모양", "뜻", "예"]],
    ["왼쪽에 쓸 수 있는 타입", [
      ["숫자", "INT1, INT2, INT4, INT8, DEC, DF16_DEC, DF16_RAW, DECFLOAT16, DF34_DEC, DF34_RAW, DECFLOAT34", ""],
      ["문자", "CHAR, SSTRING, NUMC", ""],
      ["바이트", "RAW: IS [NOT] NULL, IS [NOT] INITIAL, Aspect·PFCG 매핑 왼쪽만(리터럴·권한 필드 비교 불가)", ""],
      ["특수", "DATS, DATN, TIMS, TIMN, UTCLONG. DATN·TIMN은 LIKE 안 돼요.", ""]
    ], ["분류", "타입", "예"]],
    ["왼쪽 호스트 식", [
      ["$parameters.pname", "엔티티 파라미터 실제 값", ""],
      ["$session.vname", "세션 변수 값(지원 범위가 CDS보다 좁을 수 있어요)", ""],
      ["리터럴", "", ""],
      ["CONTEXT_NODE_VALUES", "SAP 전용 DCL 함수", ""]
    ], ["모양", "뜻", "예"]]
  ],
  p: [
    "요소는 직접 쓰거나 경로 식으로 써요. 숫자 리터럴도 따옴표 안에 쓸 수 있어요.",
    "선택 요소(WITH OPTIONAL ELEMENTS)가 실행 때 없으면 조건은 DEFAULT 값(TRUE/FALSE)이 돼요. 안전한 FALSE가 TRUE로 뒤집히지 않도록 선택 요소는 NOT 안에서 쓸 수 없어요.",
    "왼쪽 호스트 식 조건은 DB로 보내기 전에 평가되어 참·거짓이 돼요. LIKE/NOT LIKE는 CP 비교로 바뀌어 대소문자를 구분하지 않아요. PFCG 매핑과 Aspect 왼쪽에는 쓸 수 없어요. 파라미터 바꾸기 상속 때문에 생긴 기능이라 직접 쓰는 것은 권하지 않아요."
  ],
  n: [
    "그 밖의 타입은 Role 정의에서 문법 오류예요. PFCG 조건에서는 실행 때에야 드러나기도 해요.",
    "DCL 조건 오른쪽에는 세션 변수를 쓸 수 없어요. 사용자 비교는 ASPECT user를 써요."
  ]
},
"CDS: DCL PFCG 조건 (ASPECT pfcg_auth)": {
  src: ["abencds_f1_cond_pfcg_mapping.htm", "abencds_f1_dcl_pfcg_mapping.htm"],
  p: [
    "모양: [ALL|EXISTS] ( [element1 [BYPASS WHEN ...], element2 ...] ) =|?= ASPECT pfcg_auth( auth_object [IN SCENARIO scenario], [mapped_field1 | PFCG_MAPPING = mapping, ...] [, auth_field = 'value', ...] ).",
    "왼쪽 요소와 오른쪽 매핑 권한 필드를 순서대로 짝지어요(개수가 같아야 해요). 사용자의 권한 하나라도 그 값들이 행의 값과 맞으면 참이에요. auth_field = 'value'는 그 값을 가진 권한만 평가하게 해요(같은 필드를 다른 값으로 여러 번 쓸 수 있어요).",
    "왼쪽 괄호가 비면 매핑 필드를 쓸 수 없고, 그 권한 객체(또는 지정 값)에 대한 권한이 하나라도 있으면 참, 없으면 거짓이에요. NOT은 이 빈 괄호 형태 앞에만 쓸 수 있어요.",
    "?=는 =와 같지만, 왼쪽 요소가 모두 NULL이나 초기값이면 권한이 없어도 참이에요. 모든 왼쪽 요소에 적용되니 요소별로는 BYPASS WHEN을 쓰는 것이 더 좋아요.",
    "요소 목록 { e1, e2 }를 왼쪽에 쓰면 오른쪽에는 PFCG_MAPPING = mapping(Access Policy에 정의)을 써요. 사용자 권한 값이 매핑 입력이 되고, 매핑 출력이 요소 목록과 비교돼요. IN SCENARIO를 쓰면 매핑도 같은 시나리오여야 해요. 성능에 나쁠 수 있어요."
  ],
  g: [
    ["평가 순서", [
      ["여러 권한", "권한별 조건을 OR로 합쳐요", ""],
      ["한 권한 안", "권한 필드별 조건을 AND로 합쳐요", ""],
      ["한 필드의 여러 값", "OR로 합쳐요", ""],
      ["전체 권한(*)", "그 요소에 조건을 만들지 않아요(NULL도 통과). 막으려면 AND element IS NOT NULL을 더해요", ""],
      ["업데이트 태스크", "전체 권한이 있는 것처럼 동작해요(AUTHORITY-CHECK가 sy-subrc = 0인 것과 같아요)", ""]
    ], ["경우", "규칙", "예"]],
    ["권한 값 변환", [
      ["저장 형태", "권한 필드 값은 길이 40 텍스트예요. 요소 타입으로 손실 없이 바꿀 수 있어야 하고, 못 바꾸면 그 값은 무시해요(로그 없음, 접근이 막힐 수 있어요)", ""],
      ["끝의 *", "LIKE 조건으로 바뀌고 *는 %가 돼요. 요소는 문자형이어야 해요", "'L*' → LIKE 'L%'"],
      ["값 안의 % _", "ESCAPE #가 자동으로 붙어 보통 문자로 다뤄요", ""]
    ], ["대상", "규칙", "예"]]
  ],
  n: [
    "선택 요소(DEFAULT FALSE)가 실행 때 없으면 PFCG 조건 전체가 거짓이에요(권한 평가 전에 정해져서 전체 권한이나 권한 검사 끄기와 상관없어요). DEFAULT TRUE 요소는 짝지은 오른쪽과 함께 빠지고, 모두 빠지면 빈 괄호 조건이 돼요.",
    "엔티티 키 요소가 고유하지 않으면 예상치 못한 결과가 나올 수 있어요. 요소는 직접 지정하고 경로 식은 예외적으로만 쓰기를 권해요. 사용자 역할 데이터가 많으면(예: 모든 원가 센터) DB 문장이 커져요.",
    "권한 객체·필드·시나리오 이름은 식별자 문법이면 따옴표 없이, 아니면 작은따옴표 안에 써요. 고전적 권한 검사는 [[AUTHORITY-CHECK]]를 봐요."
  ]
},
"CDS: DCL 상속 조건 (INHERITING CONDITIONS, REPLACING)": {
  src: ["abencds_f1_cond_inherit_replacing.htm", "abencds_f1_cond_inherit_rpl_step.htm"],
  g: [
    ["상속 조건", [
      ["INHERIT parent_role FOR GRANT SELECT ON cds_entity", "다른 Role의 그 엔티티 조건을 가져와요", ""],
      ["INHERITING CONDITIONS FROM ENTITY cds_entity [DEFAULT TRUE|FALSE]", "다른 엔티티의 접근 조건을 가져와요", "inheriting conditions from entity ZI_Flight"],
      ["INHERITING CONDITIONS FROM SUPER", "현재 Role이 REDEFINITION으로 덮어쓴 Role들의 조건을 가져와요", ""],
      ["[REPLACING { step, ... }]", "가져온 조건을 바꾸는 단계들. 왼쪽부터 차례로 실행하고 앞 결과가 다음 입력이 돼요", ""]
    ], ["모양", "뜻", "예"]],
    ["바꾸기 단계 (replacement_step)", [
      ["PFCG_FILTER [OBJECT auth_object] FIELD auth_field VALUE 'old' WITH 'new'", "PFCG 조건의 권한 필드 리터럴 값을 바꿔요", "pfcg_filter field ACTVT value '03' with '02'"],
      ["PARAMETERS WITH ( p1 : v1, ... )", "가져온 조건 속 $parameters 참조를 새 값으로", ""],
      ["ROOT WITH path_expr [INCLUDING PARAMETERS]", "가져온 조건 요소 앞에 경로를 붙여 다른 엔티티를 거치게 해요", ""],
      ["ELEMENT source_match WITH target", "왼쪽 요소 이름(필드, Association, 경로)을 바꿔요", "element carrid with airline"],
      ["PREFIX WITH prefix", "SAP 내부 전용", ""],
      ["CONDITIONS ON ANY OF ( e1, ... ) WITH TRUE|FALSE|VOID", "그 요소를 왼쪽에 쓴 조건 전체를 바꿔요", ""],
      ["IF ALL CONDITIONS VOID THEN TRUE|FALSE|VOID", "남은 조건이 VOID뿐이면 전체를 바꿔요", ""]
    ], ["단계", "뜻", "예"]]
  ],
  n: [
    "여러 상속 조건을 한 접근 조건에 쓰고 다른 조건과 AND/OR로 엮을 수 있어요. 가져온 조건은 암시적으로 괄호로 묶여요. NOT으로 부정할 수 없어요.",
    "전체 접근 규칙도 상속되고 TRUE로 표현돼요. 상속으로 순환이 생기면 문법 오류예요. 일부 바꾸기 단계를 거치면 선택 요소의 선택성이 사라질 수 있어요.",
    "Transactional Projection View에는 이제 프로젝션 규칙을 써요(→ [[CDS: GRANT SELECT ON (접근 규칙)]])."
  ],
  chk: ["ROOT WITH와 ELEMENT ... WITH의 허용 조합 세부 규칙은 요약만 했어요(abencds_f1_cond_inherit_rpl_step.htm)."]
},
"CDS: DCL 함수와 IF ... THEN ... ELSE": {
  src: ["abencds_f1_dcl_ifthenelse.htm"],
  g: [
    ["DCL 함수 (... IS [NOT] INITIAL)", [
      ["SACF_CHECK_IN_USE( NAME => scenario [, OBJECT => auth_object] )", "전환 가능 권한 검사(SACF) 시나리오 상태", ""],
      ["OPTIONAL_ELEMENT_EXISTS( ... )", "선택 요소가 보호 엔티티에 실제로 있는지", ""],
      ["SWITCH_RUNTIME_STATE( ... )", "Switch Framework 스위치의 실행 상태", ""],
      ["TOGGLE_RUNTIME_STATE( ... )", "SWITCH_RUNTIME_STATE와 비슷하게 동작(토글 상태)", ""],
      ["CONTEXT_NODE_EXISTS( ... )", "SAP 전용", ""]
    ], ["함수", "뜻", "예"]],
    ["IF ( condition ) THEN { condition } ELSE { condition }", [
      ["IF 조건", "왼쪽 호스트 식만 쓸 수 있어요(엔티티 요소 참조 불가). 괄호·논리 연산자 가능해요.", ""],
      ["THEN / ELSE", "아무 조건이나, 중첩 IF도 가능해요.", ""],
      ["평가", "IF가 참이면 THEN 조건으로, 아니면 ELSE 조건으로 바뀌어 DB로 가요", ""]
    ], ["부분", "규칙", "예"]]
  ],
  n: [
    "DCL 함수 결과는 실행 때만 적용돼요. 문법은 항상 맞아야 해서, 예를 들어 dcl_function AND element IS NULL에서 element가 없으면 함수가 FALSE여도 문법 오류예요. IF의 THEN·ELSE 두 쪽 모두 컴파일 때 문법이 맞아야 해요."
  ],
  chk: ["OPTIONAL_ELEMENT_EXISTS, SWITCH_RUNTIME_STATE, TOGGLE_RUNTIME_STATE의 파라미터 이름은 확인하지 않았어요."]
},
"CDS: DEFINE ACCESSPOLICY (PFCG_MAPPING, ASPECT)": {
  src: ["abencds_f1_dcl_ap_annotations.htm", "abencds_f1_define_pfcg_mapping.htm", "abencds_f1_dcl_pm_annotations.htm", "abencds_f1_define_generic_aspect.htm", "abencds_f1_dcl_as_annotations.htm", "abencds_f1_cond_aspect.htm"],
  g: [
    ["정의 문장", [
      ["[@annot] [DEFINE] ACCESSPOLICY name { pfcg_mapping_definition | aspect_definition }", "Access Policy. 안의 정의는 Policy와 같은 이름이어야 하고, DCL 소스 이름도 같아요", ""],
      ["[DEFINE] PFCG_MAPPING name( out1, ... ) BETWEEN mapping_entity AND auth_object [IN SCENARIO s] { in1 = auth_field1 [CONSTRAINT ID], ... }", "PFCG 매핑. 사용자 권한 필드 값을 입력 필드에 넣고 mapping_entity에서 출력 필드 값을 얻어요", ""],
      ["[DEFINE] ASPECT name AS SELECT FROM aspect_entity WITH USER ELEMENT user_elem [WITH FILTER ELEMENTS ( f [AS alias], ... )] { out1 [BYPASS WHEN cond], ... }", "사용자 정의 Aspect. user_elem에 현재 사용자 이름을 넣어 aspect_entity 행을 고르고 출력 필드를 돌려줘요", ""],
      ["( e1, e2 ) = ASPECT aspect [FILTER BY ( 조건 )]", "Role에서 Aspect 사용. 왼쪽 요소는 출력 필드와 순서대로 짝, = 만 가능. FILTER BY에는 필터 요소·리터럴·세션 변수·보호 엔티티 파라미터(보호 엔티티 요소는 불가)", "( agencynum ) = aspect ZAS_MyAgency"]
    ], ["모양", "뜻", "예"]],
    ["세부 규칙", [
      ["CONSTRAINT ID", "그 입력 필드에는 권한마다 값 하나만 와야 해요(여러 값·패턴이면 그 권한은 거짓, 전체 권한 *는 모든 입력 필드에 *일 때만)", ""],
      ["PFCG 매핑 사용처", "같은 권한 객체의 PFCG 조건에서만", ""],
      ["Aspect BYPASS WHEN", "IS [NOT] NULL, IS [NOT] INITIAL, IS INITIAL OR NULL, = literal. 보통 * 이나 빈 값", ""],
      ["Aspect 필터 요소", "추가해도 호환되는 변경이에요(필터링을 강제하지 않아요)", ""],
      ["어노테이션", "Policy·PFCG_MAPPING·ASPECT 모두 EndUserText만. Policy의 label은 안쪽 정의 label로 덮어써지니 안쪽에 써요", ""]
    ], ["대상", "규칙", "예"]]
  ],
  n: [
    "Aspect 조건에는 왼쪽 호스트 식을 쓸 수 없어요. 왼쪽 선택 요소(DEFAULT FALSE)가 없으면 Aspect 조건 전체가 거짓이고, DEFAULT TRUE 요소는 연결 조건에서 빠져요(모두 빠지면 현재 사용자 행이 있는지만 확인).",
    "PFCG 매핑은 상위 구조 특성으로 사용자가 볼 수 있는 행을 정할 때 써요(→ [[CDS: DCL PFCG 조건 (ASPECT pfcg_auth)]])."
  ]
}
});
