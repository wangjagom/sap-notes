// ===== 원본 전체 묶음 7: ABAP CDS (2) 어노테이션 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["CDS: 어노테이션 문법 (@Anno)","abencds_annotations_syntax.htm","cds",0,"CDS 소스에 @이름: 값 모양으로 메타데이터를 붙이는 문법이에요. 값, 하위 어노테이션({ }), 배열([ ]), 점으로 이은 이름(Anno.sub)을 쓸 수 있고, 어느 자리(scope)에 붙일 수 있는지는 어노테이션 정의가 정해요.","@AccessControl.authorizationCheck: #CHECK\n@EndUserText.label: '항공편'\n@ObjectModel.usageType: { serviceQuality: #A,\n                          sizeCategory:   #L,\n                          dataClass:      #TRANSACTIONAL }\ndefine view entity ZI_Flight\n  as select from sflight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      @Semantics.amount.currencyCode: 'currency'\n      price,\n      currency\n}",""],
["CDS: DEFINE ANNOTATION (어노테이션 정의)","abencds_f1_define_annotation.htm","cds",0,"어노테이션 자체를 CDS 객체로 정의하는 DDLA 소스 문장이에요. 이름, 값 타입, 열거 기호, 기본값, 하위 어노테이션, 배열 여부를 정해요. 지금은 SAP만 정의할 수 있어서, 읽을 줄만 알면 돼요.","// DDLA 소스 (SAP이 제공하는 모양을 흉내 낸 예)\n@Scope: [#VIEW, #ENTITY]\ndefine annotation ZDemoAnno\n{\n  level    : String(10) enum { LOW; HIGH; } default #LOW;\n  active   : Boolean default true;\n  tags     : array of String(20);\n};",""],
["CDS: ANNOTATE ENTITY (Metadata Extension)","abencds_f1_annotate_view.htm","cds",0,"DDL 소스 밖의 별도 DDLX 소스에서 CDS 엔티티에 어노테이션을 더하거나 덮어써요. UI 어노테이션처럼 화면용 메타데이터를 모델과 떼어 놓을 때 써요. 대상 엔티티에 @Metadata.allowExtensions: true가 있어야 해요.","// DDL 소스 쪽\n@Metadata.allowExtensions: true\ndefine view entity ZC_Flight as projection on ZI_Flight { ... }\n\n// DDLX 소스 ZC_FLIGHT_MDE\n@Metadata.layer: #CUSTOMER\nannotate entity ZC_Flight with\n{\n  @UI.lineItem: [ { position: 10 } ]\n  @EndUserText.label: '항공사'\n  carrid;\n  @UI.lineItem: [ { position: 20 } ]\n  connid;\n}",""],
["CDS: 어노테이션 평가 (CL_DD_DDL_ANNOTATION_SERVICE)","abencds_annotations_analysis.htm","cds",0,"활성화할 때 저장된 어노테이션을 프로그램에서 읽는 방법이에요. CL_DD_DDL_ANNOTATION_SERVICE가 메타데이터 확장 → 직접 지정 → 상속 → 파생 순서로 모아서 돌려줘요.","DATA(lt_annos) = cl_dd_ddl_annotation_service=>get_annos(\n                   entityname = 'ZI_FLIGHT' ).\n\nLOOP AT lt_annos INTO DATA(ls_anno).\n  \" 요소별 어노테이션 이름·값\nENDLOOP.",""],
["CDS: ABAP 어노테이션 목록 (AbapCatalog, AccessControl, Semantics ...)","abencds_annotations_abap_tables.htm","cds",0,"ABAP 런타임이 직접 해석하는 SAP 어노테이션 모음이에요. 권한 검사, 버퍼, 확장성, 금액·수량 참조, 파라미터 기본값 같은 기술 동작을 정해요. UI, OData, Analytics 같은 나머지는 프레임워크용 어노테이션이에요.","@AccessControl.authorizationCheck: #CHECK\n@Metadata.allowExtensions: true\n@AbapCatalog.extensibility.extensible: true\ndefine view entity ZI_Booking\n  with parameters\n    @Environment.systemField: #SYSTEM_DATE\n    p_date : abap.dats\n  as select from sbook\n{\n  key carrid,\n  key connid,\n  key fldate,\n  key bookid,\n      @Semantics.amount.currencyCode: 'forcurkey'\n      forcuram,\n      forcurkey\n}\nwhere fldate >= $parameters.p_date",""]
);

Object.assign(DETAIL, {
"CDS: 어노테이션 문법 (@Anno)": {
  src: ["abencds_annotations.htm", "abencds_anno_usage.htm", "abencds_annotations_syntax_value.htm", "abencds_annotations_syntax_subanno.htm", "abencds_annotations_syntax_array.htm", "abencds_annotations_syntax_name.htm", "abencds_annotations_scopes.htm", "abencds_annotations_sap.htm", "abencds_annotations_frmwrk.htm", "abencds_annotations_frmwrk_ddla.htm", "abencds_annotations_frmwrk_tables.htm"],
  p: [
    "어노테이션은 CDS 객체(엔티티, 역할, 서비스, 타입 등)에 메타데이터를 붙여요. CDS 소스나 메타데이터 확장에 쓰고, 활성화할 때 내부 시스템 테이블에 저장돼요. 문법 검사는 어노테이션 문법이 맞는지만 보고, 이름이 정의에 있는지는 (DDL 소스에서는) 아직 검사하지 않아요. 그래도 정의가 있는 SAP 어노테이션만 써야 해요.",
    "SAP 어노테이션은 두 가지예요. ABAP 어노테이션은 활성화나 ABAP 런타임에서 해석돼요([[CDS: ABAP 어노테이션 목록 (AbapCatalog, AccessControl, Semantics ...)]]). 프레임워크용 어노테이션은 UI, OData, Analytics, Consumption, ObjectModel, Search, VDM 같은 다른 소프트웨어 구성 요소가 해석해요. 해석하는 곳이 없는 어노테이션은 무시돼요.",
    "이름은 글자로 시작하고 글자·숫자·_로 이뤄요. 같은 자리(scope)에서 같은 이름을 두 번 쓸 수 없어요. 하위 어노테이션은 { a: 1, b: 2 }처럼 묶어 쓰거나 Anno.a: 1, Anno.b: 2처럼 점으로 이어 써도 같아요.",
    "@< 는 쉼표·세미콜론 목록의 요소 뒤에 어노테이션을 붙일 때 써요. View Entity에서는 쓸 수 없어요.",
    "어떤 자리에 쓸 수 있는지는 정의의 @Scope가 정해요. 원본에 모든 SAP 어노테이션을 보여 주는 프로그램 ABAP_DOCU_CDS_ANNOS_OVERVIEW가 소개돼 있어요."
  ],
  g: [
    ["값 (value)", [
      ["리터럴", "작은따옴표 글자, 숫자(소수점·지수 표기 가능). 작은따옴표는 '' 또는 \\' 로 이스케이프해요.", "@EndUserText.label: 'Customer''s name'"],
      ["#SYMBOL", "열거 기호. 따옴표 없이 # 뒤에 써요.", "@AccessControl.authorizationCheck: #CHECK"],
      ["true / false", "참거짓. 따옴표는 있어도 없어도 돼요.", "@Metadata.allowExtensions: true"],
      ["null", "요소 어노테이션에서만. 평가할 때 그 어노테이션을 무시하게 해요. 배열 요소로는 못 써요.", "@UI.hidden: null"],
      ["값 생략", "정의에 기본값이 있으면 그 값으로 쓰는 뜻이에요. 저장된 값을 평가할 때 기본값이 자동으로 채워지지는 않아요.", "@Metadata.allowExtensions"]
    ], ["모양", "뜻", "예"]],
    ["구조", [
      ["Anno: { sub1: v1, sub2: v2 }", "하위 어노테이션을 쉼표로 묶어요.", "@ObjectModel.usageType: { sizeCategory: #S, dataClass: #MASTER }"],
      ["Anno.sub: v", "점으로 이은 구조화된 이름", "@ObjectModel.usageType.sizeCategory: #S"],
      ["Anno: [ e1, e2 ]", "어노테이션 배열. 요소는 값이나 { 하위 어노테이션 }이에요.", "@UI.lineItem: [ { position: 10 }, { position: 20, label: '편명' } ]"]
    ], ["모양", "뜻", "예"]],
    ["주요 자리 (scope)", [
      ["엔티티·뷰 어노테이션", "DEFINE VIEW ENTITY, DEFINE TABLE FUNCTION 등 문장 앞", "@EndUserText.label"],
      ["요소 어노테이션", "SELECT 목록·요소 목록의 요소 앞 (DDIC-based는 뒤에도)", "@Semantics.amount.currencyCode"],
      ["파라미터 어노테이션", "파라미터 앞(일부는 뒤에도)", "@Environment.systemField"],
      ["확장·메타데이터 확장 어노테이션", "EXTEND, ANNOTATE 문장 앞", "@Metadata.layer"],
      ["서비스·역할·Access Policy 어노테이션", "DEFINE SERVICE, DEFINE ROLE, DEFINE ACCESSPOLICY, DEFINE PFCG_MAPPING 앞", "@MappingRole"],
      ["타입 어노테이션", "DEFINE TYPE 앞", "@EndUserText.label"]
    ], ["자리", "위치", "예"]]
  ],
  n: [
    "프레임워크용 어노테이션은 그 프레임워크의 규칙을 지켜야 해요. 아니면 그 프레임워크 검사에서 오류가 날 수 있어요.",
    "배열을 대괄호 안에 바로 중첩하는 것은 DDL 문법상 되지만, 정의에서는 지원하지 않고 평가할 때 돌려주지 않아요."
  ]
},
"CDS: DEFINE ANNOTATION (어노테이션 정의)": {
  src: ["abencds_anno_definition.htm", "abencds_f1_ddla_syntax.htm", "abencds_f1_define_anno_annos.htm", "abencds_f1_define_annotation_type.htm", "abencds_f1_define_annotation_sub.htm", "abencds_f1_define_annotation_arr.htm"],
  p: [
    "DDLA 소스 하나에 주 어노테이션(main annotation) 하나를 정의하고, 이름은 소스 이름과 같아야 해요. 이 이름은 대소문자를 구분해요. ADT는 이 정의를 보고 어노테이션에 색을 칠하고 코드 완성을 보여 줘요.",
    "이름 뒤에는 셋 중 하나가 와요. ① : 타입; (값 어노테이션), ② { 하위 어노테이션 } (구조), ③ : array of 요소 (배열). 하위 어노테이션도 같은 문법을 써서 다시 구조나 배열이 될 수 있어요. 배열 바로 안에 배열은 못 만들지만, 배열 요소의 하위 어노테이션이 배열일 수는 있어요.",
    "정의 앞의 어노테이션(annotation_annot)은 @Scope: [#ANNOTATION]이 붙은 것만 쓸 수 있고, 아래 하위 어노테이션으로 물려줘요. 하위에서 같은 이름을 다시 쓰면 덮어써요.",
    "DDLA 소스의 주석은 // 만 되고 -- 는 안 돼요. 고객·파트너는 아직 자기 어노테이션을 정의할 수 없어요."
  ],
  g: [
    ["값 타입 (dtype)", [
      ["Boolean", "true / false", ""],
      ["Integer", "i 범위의 정수 리터럴", ""],
      ["Decimal(len,dec)", "소수 리터럴. len 1~31, dec 0~14, dec ≤ len", "Decimal(5,2)"],
      ["DecimalFloat", "decfloat34로 바꿀 수 있는 숫자", ""],
      ["String(len)", "글자 리터럴, len 0~1298", "String(60)"],
      ["AssociationRef / ElementRef / ParameterRef / EntityRef 등", "참조 타입. 같은 엔티티의 연관·요소·파라미터 이름 등을 값으로 받아요.", "@Semantics.amount.currencyCode: 'currency'"]
    ], ["타입", "어노테이션 값", "예"]],
    ["타입 뒤 추가", [
      ["enum { A; B; }", "허용 열거 기호 목록. 쓸 때는 #A처럼 써요.", "enum { LOW; HIGH; }"],
      ["default val | #SYMBOL", "값 없이 썼을 때의 기본값. 배열 요소에는 못 써요.", "default true"]
    ], ["추가", "뜻", "예"]],
    ["정의용 어노테이션 (annotation_annot)", [
      ["@Scope: [ ... ]", "쓸 수 있는 자리 목록 (#VIEW, #ENTITY, #ELEMENT, #PARAMETER, #ANNOTATE, #SERVICE, #ROLE, #SIMPLE_TYPE ...)", "@Scope: [#ELEMENT]"],
      ["@MetadataExtension.usageAllowed", "메타데이터 확장에서 쓸 수 있는지", "true"],
      ["@LanguageDependency.maxLength", "번역할 텍스트인지, 최대 길이", ""],
      ["@CompatibilityContract.c1/c2...", "릴리스 계약별 사용 허용 범위", ""],
      ["@API.state", "어노테이션 자체의 릴리스 상태", ""],
      ["@AbapAnnotation.definitionHidden", "테스트·데모용으로 숨김", ""]
    ], ["어노테이션", "뜻", "예"]]
  ]
},
"CDS: ANNOTATE ENTITY (Metadata Extension)": {
  src: ["abencds_meta_data_extensions.htm", "abencds_f1_ddlx_syntax.htm", "abencds_f1_metadata_ext_annos.htm", "abencds_f1_annotate_view_para_list.htm", "abencds_f1_annotate_view_sele_list.htm", "abencds_meta_data_extension_eval.htm"],
  p: [
    "메타데이터 확장(MDE)은 DDLX 소스에 따로 정의하고 따로 전송돼요. View Entity, Projection View, Abstract Entity, DDIC-based View에 만들 수 있어요. ANNOTATE ENTITY는 Table Function을 뺀 모든 엔티티에, ANNOTATE VIEW는 CDS 뷰에 써요.",
    "@Metadata.layer는 꼭 써야 하고, 엔티티 하나에 MDE 여러 개가 있으면 이 층으로 우선순위를 정해요. 높은 순서: #CUSTOMER > #PARTNER > #INDUSTRY > #LOCALIZATION > #CORE. 높은 층에서 찾은 어노테이션은 낮은 층에서 다시 찾지 않아요. 그 뒤에 엔티티 자신의 어노테이션(직접·상속)이 더해져요. 같은 층에 MDE가 여럿이면 처음 찾은 것을 써요(순서는 정해지지 않았지만 일정해요).",
    "중괄호 안에는 '어노테이션들 + 요소 이름;'을 세미콜론으로 이어요. 마지막 요소 뒤에도 세미콜론을 써요. 요소마다 어노테이션이 하나 이상 있어야 하고, 각 요소는 한 번만 써요. 요소 이름은 밖에서 보이는 이름(AS 별칭 포함)을 그대로 쓰고, 점 이름은 못 써요.",
    "PARAMETERS 뒤에는 '어노테이션 + 파라미터 이름'을 쉼표로 이어요. 마지막 뒤에는 쉼표를 쓰지 않아요. :pname이나 $parameters.pname 모양은 쓰지 않아요. @< 뒤붙이기도 안 돼요."
  ],
  g: [
    ["구성", [
      ["@Metadata.layer", "#CORE | #LOCALIZATION | #INDUSTRY | #PARTNER | #CUSTOMER (오른쪽이 높아요)", "@Metadata.layer: #CUSTOMER"],
      ["@entity_annot / @view_annot", "엔티티에 더할 어노테이션", "@UI.headerInfo.typeName: '항공편'"],
      ["ANNOTATE ENTITY cds_entity WITH", "확장할 엔티티", ""],
      ["PARAMETERS @anno pname, ...", "파라미터 어노테이션", "parameters @EndUserText.label: '날짜' p_date"],
      ["{ @anno element; ... }", "요소 어노테이션. 중괄호는 비워도 돼요.", "@UI.lineItem: [{position: 10}] carrid;"]
    ], ["부분", "뜻", "예"]]
  ],
  n: [
    "MDE에 쓸 수 없는 어노테이션(정의에서 @MetadataExtension.usageAllowed: false)은 쓰면 안 돼요. @EndUserText.heading도 DDLX에서는 못 써요.",
    "없는 요소나 파라미터 이름을 쓰면 오류가 아니라 경고가 나요.",
    "Simple Type, Enumerated Type에는 MDE를 붙일 수 없어요.",
    "평가 순서는 [[CDS: 어노테이션 평가 (CL_DD_DDL_ANNOTATION_SERVICE)]]를 봐요."
  ]
},
"CDS: 어노테이션 평가 (CL_DD_DDL_ANNOTATION_SERVICE)": {
  p: [
    "문법이 맞는 어노테이션은 이름·값과 상관없이 활성화할 때 모두 저장돼요. CL_DD_DDL_ANNOTATION_SERVICE의 메서드는 기본으로 메타데이터 확장의 어노테이션을 먼저, 그다음 엔티티 자신의 어노테이션을 돌려줘요.",
    "엔티티 자신의 어노테이션은 세 가지예요. 직접 어노테이션은 DDL 소스에 쓴 것이에요(GET_DIRECT_ANNOS_ 메서드는 이것만 읽어요). 상속 어노테이션은 데이터 소스인 다른 CDS 엔티티의 어노테이션(그쪽 MDE 포함)과 DDIC 테이블 필드의 Data Element에서 온 것이에요. 파생 어노테이션은 지정도 상속도 안 됐을 때 연결된 Data Element의 필드 라벨에서 만든 EndUserText.label/quickInfo/heading 등이에요.",
    "@Metadata.ignorePropagatedAnnotations: true를 쓰면 상속 어노테이션을 무시하게 할 수 있어요.",
    "값 없이 쓴 어노테이션은 정의의 기본값이 아니라 초기값으로 돌려줘요.",
    "CL_DD_DDL_ANALYZE의 GET_ANNOTATIONS도 어노테이션을 주지만 DDL 소스만 봐요. MDE, 상속·파생 어노테이션, 텍스트 번역은 빠져요."
  ],
  g: [
    ["평가 순서", [
      ["1. 메타데이터 확장", "층 우선순위대로 (#CUSTOMER가 가장 높아요)", ""],
      ["2. 직접 어노테이션", "엔티티 DDL 소스에 쓴 것", "@EndUserText.label"],
      ["3. 상속 어노테이션", "데이터 소스 엔티티의 어노테이션 (MDE 먼저)", "경로 식으로 가져온 필드도 앞 엔티티 요소 어노테이션을 물려받아요."],
      ["4. 파생 어노테이션", "Data Element 필드 라벨에서 만든 텍스트 등", "EndUserText.heading"]
    ], ["순서", "내용", "비고"]]
  ],
  n: [
    "DB 테이블에서 읽는 View Entity가 통화·단위 키 필드에 별칭을 붙이면, 테이블에서 파생되는 Semantics.amount.currencyCode 등을 이 API가 평가하지 못해요.",
    "번역할 텍스트(EndUserText 등)는 로그온 언어로 돌려줘요."
  ],
  chk: ["CL_DD_DDL_ANNOTATION_SERVICE의 메서드 이름·파라미터(GET_ANNOS 등)는 원문에서 클래스 문서로 넘겨서 확인하지 못했어요. 예제의 호출 모양은 서버의 클래스 정의로 확인해요."]
},
"CDS: ABAP 어노테이션 목록 (AbapCatalog, AccessControl, Semantics ...)": {
  src: ["abencds_annotations_abap.htm", "abencds_annotations_abap_ddla.htm", "abencds_ddl_common_elements.htm", "abencds_f1_entity_annotations.htm", "abencds_f1_element_annotation.htm", "abencds_f1_parameter_annotations.htm"],
  p: [
    "ABAP 어노테이션의 자세한 뜻은 쓰는 자리(엔티티, 요소, 파라미터 ...)의 문서에 있어요. 여기서는 자주 쓰는 것을 묶어 보여요. 엔티티 종류별 어노테이션은 [[CDS: DEFINE VIEW ENTITY]] 등 각 항목도 봐요."
  ],
  g: [
    ["엔티티·뷰 어노테이션", [
      ["AccessControl.authorizationCheck", "ABAP SQL로 읽을 때 CDS 접근 제어를 할지: #CHECK(역할이 있으면 검사, 없으면 문법 경고), #NOT_REQUIRED(#CHECK와 같지만 경고 없음, 안 쓰면 이 값), #MANDATORY(역할이 꼭 있어야 하고 없으면 실행 오류), #NOT_ALLOWED(검사 안 함, 역할이 있으면 경고), #PRIVILEGED_ONLY(특권 연관용, SADL이 평가)", "#CHECK"],
      ["EndUserText.label", "엔티티의 번역 가능한 짧은 텍스트(최대 60자)", "'항공편'"],
      ["Metadata.allowExtensions", "메타데이터 확장 허용", "true"],
      ["Metadata.ignorePropagatedAnnotations", "상속 어노테이션 무시", "true"],
      ["AbapCatalog.extensibility.extensible", "CDS 엔티티 확장(EXTEND) 허용", "true"],
      ["AbapCatalog.extensibility.dataSources / allowNewDatasources / elementSuffix / quota.maximumFields / quota.maximumBytes", "확장에서 쓸 수 있는 데이터 소스 별칭, 새 데이터 소스 허용, 확장 필드 접미사(3자), 추가 필드 수(0~1000)·바이트(0~100000) 한도", ""],
      ["AbapCatalog.extensibility.allowNewCompositions", "Composition으로 새 자식 노드를 붙이는 확장 허용", "true"],
      ["AbapCatalog.entityBuffer.definitionAllowed", "View Entity 버퍼(엔티티 버퍼) 정의 허용", "true"],
      ["AbapCatalog.dataMaintenance", "데이터 유지보수 방식", "#RESTRICTED"],
      ["ObjectModel.usageType.serviceQuality / sizeCategory / dataClass", "성능 기대치(#A~#D, #X, #P), 데이터 양(#S~#XXL), 데이터 종류(#MASTER, #TRANSACTIONAL, #CUSTOMIZING ...)", ""],
      ["ObjectModel.query.implementedBy", "Custom Entity를 구현하는 ABAP 클래스", "'ABAP:ZCL_FLIGHT_QUERY'"],
      ["Environment.sql.passValueForClient", "클라이언트 필드 비교에 ? 대신 리터럴 값을 넘길지", "true"],
      ["ClientHandling.type / algorithm", "Table Function 등의 클라이언트 처리", "#CLIENT_DEPENDENT / #SESSION_VARIABLE"],
      ["DataAging.noAgingRestriction", "SAP HANA Data Aging에서 옛 데이터 처리", "true"]
    ], ["어노테이션", "뜻", "값 예"]],
    ["요소 어노테이션", [
      ["EndUserText.label / quickInfo", "요소의 짧은 텍스트, 툴팁", ""],
      ["Semantics.amount.currencyCode", "금액 필드 → 통화 키 요소 이름", "'currency'"],
      ["Semantics.quantity.unitOfMeasure", "수량 필드 → 단위 키 요소 이름 (계산된 단위도)", "'unit'"],
      ["Semantics.currencyCode / Semantics.unitOfMeasure", "이 요소가 통화 키 / 단위 키임", "true"],
      ["Environment.sql.passValue", "ABAP SQL 비교에서 이 요소에 ? 대신 리터럴을 넘길지", "true"],
      ["API.element.releaseState / successor", "릴리스된 엔티티에서 요소별 릴리스 상태(#DEPRECATED 등)와 후속 요소", ""],
      ["ObjectModel.virtualElementCalculatedBy", "Projection View 가상 요소를 계산하는 ABAP 클래스", "'ABAP:ZCL_VIRT'"],
      ["Aggregation.default", "분석용 측정값(measure)의 기본 집계 (#SUM, #MAX ...)", "#SUM"]
    ], ["어노테이션", "뜻", "값 예"]],
    ["파라미터 어노테이션", [
      ["Environment.systemField", "ABAP SQL에서 파라미터에 값을 안 주면 시스템 필드 값을 넘겨요: #CLIENT, #SYSTEM_DATE, #SYSTEM_TIME, #SYSTEM_LANGUAGE, #USER, #USER_DATE, #USER_TIMEZONE", "#SYSTEM_DATE"],
      ["EndUserText.label / quickInfo", "파라미터 텍스트", ""],
      ["Environment.sql.passValue", "파라미터 비교 값 전달 방식", "true"]
    ], ["어노테이션", "뜻", "값 예"]]
  ],
  n: [
    "AbapCatalog.sqlViewName, AbapCatalog.compiler.compareFilter, AbapCatalog.preserveKey, AbapCatalog.buffering.* 는 DDIC-based View(쓰지 말 것)용이에요.",
    "어노테이션의 API 릴리스 여부(ABAP Cloud에서 쓸 수 있는지)는 원본 표의 API 열에 나와요."
  ],
  chk: ["ObjectModel.usageType 열거 값 전체는 원문 표를 확인하지 않았어요."]
}
});
