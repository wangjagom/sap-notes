// ===== 원본 전체 묶음 10-8h: ABAP Cloud 규칙, 릴리스 계약, Released API =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["ABAP Cloud: 릴리스 계약 (C0~C4)", "abenabap_strict_rules.htm", "gdl", 0,
 "ABAP Cloud 개발의 제한과, Released API의 안정성을 정하는 릴리스 계약(C0~C4)을 정리한 항목이에요. ABAP for Cloud Development 언어 버전만 쓰고, 그 용도로 Released API가 된 Repository 객체만 쓰거나 확장하고, 개발 도구는 ADT 또는 전용 개선 도구만 써요.",
 "\" Standard ABAP (classic): 제한 없음\n\" ABAP for Cloud Development: Released API(C1)만 접근\nFINAL(lv_user) = cl_abap_context_info=>get_user_technical_name( ).\n\n\" 확장(C0): 안정된 확장 지점에만 필드를 추가해요",
 "버전별 허용 요소는 [[ABAP Cloud: 버전별 언어 요소]], 대상 목록은 [[ABAP Cloud: Released API]]를 봐요."]
);
Object.assign(DETAIL, {
"ABAP Cloud: 릴리스 계약 (C0~C4)": {
 src: ["abenabap_strict_rules.htm", "abenrestricted_apis.htm", "abenc0_contract_rules.htm", "abenc1_contract_rules.htm", "abenc2_contract_rules.htm"],
 p: ["ABAP Cloud는 클래식 ABAP보다 제한이 있어요. (1) 제한 언어 버전 ABAP for Cloud Development만 쓸 수 있고, (2) 그 언어 버전용 Released API인 Repository 객체만 쓰거나 확장할 수 있고, (3) ADT(ABAP development tools for Eclipse)나 특수 개선 도구만 쓸 수 있어요. Released API의 안정성은 릴리스 계약이 정하고, API를 쓰거나 확장하는 쪽은 허용된 변경에도 안정적이게 접근해야 해요.",
     "릴리스 계약은 릴리스마다 어떤 호환 변경과 확장이 허용되는지 정해요. SAP가 공급하는 객체는 계약 준수를 특별한 ATC 검사로 확인해요."],
 g: [["릴리스 계약 종류", [
   ["Extend (C0)", "정해진 확장 지점의 안정성을 보장해서 일정 정도의 확장을 허용해요. ABAP Dictionary나 ABAP CDS처럼 개선 도구로 확장되는 객체에 쓰여요.", "[[ABAP Cloud: C0 계약 규칙 (DDIC, CDS, 서비스 정의)]], [[ABAP Cloud: C0 계약 규칙 (RAP 비헤이비어 정의)]]"],
   ["Use System-Internally (C1)", "같은 시스템 안에서 쓰는 공개 인터페이스를 기술적으로 안정되게 보장해요. 파라미터, 요소, CDS 연관 같은 기존 가시 구성요소는 호환되지 않게 바꾸지 않고, 선택 구성요소는 나중에 추가될 수 있어요. 서로 다른 ABAP 언어 버전에서 접근되는 객체에 관련돼요.", "[[ABAP Cloud: C1 계약 — API 제공자 규칙]], [[ABAP Cloud: C1 계약 — API 소비자 규칙]]"],
   ["Use as Remote API (C2)", "원격 API로 쓰는 공개 인터페이스의 안정을 보장해요. C1과 비슷하지만 업그레이드 후 외부 소비자가 수정할 필요가 없음을 추가로 보장해요. 외부 소비에만 관련돼요.", "[[ABAP Cloud: C2 계약 규칙]]"],
   ["Manage Configuration Content (C3)", "내보내기, 가져오기, 표시, 편집할 수 있는 자체 구성 콘텐츠의 영속 구조를 안정되게 해요. 키나 다른 필드를 바꾸지 않고 키가 아닌 필드는 나중에 추가될 수 있어요. 비즈니스 구성 도구에 관련돼요.", ""],
   ["Use in ABAP-Managed Database Procedures (C4)", "AMDP에서 쓰는 공개 인터페이스를 안정되게 해요. C1과 비슷하지만 선택 구성요소 추가도 허용되지 않아요(변경 불가). AMDP 메서드가 접근하는 객체(예: AMDP 관련 BAdI 메서드)에 관련돼요.", ""]
 ], ["계약", "뜻", "참고"]]],
 n: ["제한 언어 버전의 Repository 객체는 Released API 또는 같은 소프트웨어 컴포넌트의 객체에만 접근할 수 있어요. 자세한 언어 버전은 [[ABAP 언어 버전 (Standard ABAP, ABAP for Cloud Development, Key Users)]]를 봐요.",
     "ADT에서 C0 Released API 폴더를 보이게 하려면 프로젝트에서 오른쪽 클릭 → 새로 만들기 → ABAP Repository Tree를 고르고, 빈 트리를 선택해 이름을 정한 뒤 속성 필터에 api: Extend_in_cloud_development를 넣어요."],
 chk: ["C3, C4 계약은 개요 설명만 있고 세부 규칙 페이지가 이 묶음에 없어요. 정확한 규칙은 SAP Help Portal에서 확인해요."]
},
});

D.push(
["ABAP Cloud: 버전별 언어 요소", "abenrestricted_abap_elements.htm", "gdl", 0,
 "ABAP 언어 요소마다 Standard ABAP, ABAP for Cloud Development, ABAP for Key Users에서 쓸 수 있는지를 표로 정리한 원본 목록이에요. Standard ABAP은 모든 요소를 허용하고, 제한 버전은 일부만 허용해요.",
 "\" ABAP for Cloud Development에서는 쓸 수 없는 예: 클래식 리스트, 선택 화면, 직접 파일 접근\n\" WRITE lv_text.\n\" PARAMETERS p_carrid TYPE s_carr_id.\n\" CALL TRANSACTION 'SE38'.\n\n\" 쓸 수 있는 예\nASSERT lv_seats >= 0.\nFINAL(lv_text) = |{ lv_seats } seats|.",
 "릴리스 계약과 접근 규칙은 [[ABAP Cloud: 릴리스 계약 (C0~C4)]]를 봐요."]
);
Object.assign(DETAIL, {
"ABAP Cloud: 버전별 언어 요소": {
 src: ["abenrestricted_abap_elements.htm"],
 p: ["이 원본은 언어 요소(기호, 키워드, 추가, 함수, 어노테이션, RAP 파생 타입 성분까지)를 알파벳·기호 순으로 한 줄씩 나열하고 세 개의 열(Standard ABAP, ABAP for Cloud Development, ABAP for Key Users)에 X로 허용 여부를 표시한 거대한 표예요. 이 사전에서는 표 전체를 옮기지 않고 읽는 방법과 눈에 띄는 경향만 정리해요."],
 g: [["표를 읽는 방법", [
   ["한 줄의 모양", "'요소, 분류' 모양이에요. 예: 'ASSIGN COMPONENT, ABAP Statement', 'ADD, Obsolete ABAP Statement'. 같은 키워드가 문장·추가·함수 등 분류별로 따로 나와요.", ""],
   ["Standard ABAP 열", "모든 요소가 허용돼요.", ""],
   ["ABAP for Cloud Development 열", "X가 있는 요소만 쓸 수 있어요. 비워져 있으면 쓸 수 없어요.", ""],
   ["ABAP for Key Users 열", "더 제한돼서 허용 요소가 가장 적어요(ASSIGN, ASSOCIATION, IMPORT/EXPORT cluster, 인터널 테이블 일부 같은 줄에만 X가 있어요).", ""]
 ], ["항목", "뜻", "참고"]],
 ["눈에 띄는 경향 (원문에서 확인한 일부)", [
   ["클래식 UI와 리스트", "Cloud 열이 비어요: WRITE, ULINE, FORMAT, SELECTION-SCREEN 문장들, PARAMETERS의 일부 추가, SELECT-OPTIONS, AT SELECTION-SCREEN, AT LINE-SELECTION, AT USER-COMMAND, CALL SCREEN, CALL SELECTION-SCREEN, CONTROLS, TABLES, SCROLL LIST", ""],
   ["프로그램 호출·종료", "Cloud 열이 비어요: SUBMIT, CALL TRANSACTION, CALL DIALOG(obsolete), BREAK-POINT, CALL FUNCTION ... STARTING NEW TASK, COMMUNICATION(obsolete)", ""],
   ["파일·클라이언트", "Cloud 열이 비어요: OPEN DATASET의 많은 추가, CLOSE DATASET, CLIENT SPECIFIED와 CLIENT, CONNECTION 추가(ABAP SQL)", ""],
   ["obsolete 문장", "대부분 Cloud 열이 비어요: ADD-CORRESPONDING, COMPUTE, CATCH SYSTEM-EXCEPTIONS, CALL CUSTOMER-FUNCTION, COLLECT 단축형 등", ""],
   ["현대 문법", "Cloud 열도 허용돼요: 생성자 연산자(NEW, VALUE, REDUCE, CONV, CAST, COND, SWITCH 등), 인라인 선언 DATA( ), FINAL( ), 문자열 템플릿, 호스트 변수 @, ABAP SQL의 식·함수·윈도우·집계, ASSERT, CALL BADI, CALL METHOD(일부), RAP의 BDEF 파생 타입(%tky, %cid 등)과 EML 문장", ""]
 ], ["분류", "경향", "참고"]]],
 n: ["표 안의 요소가 한 줄이면 세부 옵션까지 개별 줄로 나뉘어 있어요. 개별 추가에 따라 허용 여부가 문장 전체와 다를 수 있어서, 필요한 요소는 원문 표에서 직접 찾아봐요."],
 chk: ["이 표는 수천 줄이라 요약한 경향은 원문 표의 일부에서 읽은 거예요. 개별 요소의 허용 여부는 반드시 원문 abenrestricted_abap_elements.htm에서 확인해요."]
},
});

D.push(
["ABAP Cloud: Released API", "abenreleased_apis.htm", "gdl", 0,
 "현재 시스템에서 제한 ABAP 언어 버전이 쓸 수 있는 Released API(전송 가능한 Repository 객체)를 객체 유형별로 보여 주는 목록이에요. 릴리스 계약과 ABAP for Cloud Development, ABAP for Key Users 열이 있어요.",
 "\" 시스템의 Released API 목록 확인: 프로그램 ABAP_DOCU_RELEASED_APIS 실행\n\" 클래스 예: Released API로 사용자 정보를 읽어요\nFINAL(lv_user) = cl_abap_context_info=>get_user_technical_name( ).",
 "릴리스 계약은 [[ABAP Cloud: 릴리스 계약 (C0~C4)]]를 봐요."]
);
Object.assign(DETAIL, {
"ABAP Cloud: Released API": {
 src: ["abenreleased_apis.htm"],
 p: ["이 목록은 시스템마다 내용이 달라서 원문 표를 그대로 옮기지 않아요. 표 앞부분의 설명과 유형 구분만 정리해요. 처음 세 열은 Repository 객체나 그 일부(Object, Subobject Type, Subobject), 다음은 릴리스 계약(Release Contract)이고, 그 뒤 열은 ABAP for Cloud Development, ABAP for Key Users, 또는 둘 다에 쓸 수 있는지를 보여 줘요.",
     "제한 언어 버전에서 쓰는 모든 Repository 객체는 알맞은 릴리스 계약(일반적으로 C1)으로 분류돼야 해요. 하지만 릴리스 계약이 있다고 모두 제한 언어 버전에서 쓸 수 있는 것은 아니에요."],
 g: [["목록의 객체 유형 (원문 목차)", [
   ["AUTH", "권한 검사 필드", "SUSO와 함께"],
   ["BDEF", "비헤이비어 정의(RAP)", ""],
   ["CHKC, CHKO, CHKV", "검사 카테고리, 검사, 검사 변형", "ATC 관련"],
   ["CLAS, INTF", "클래스, 인터페이스(ABAP Objects)", ""],
   ["DDLS, DRTY, DSFD, DSFI", "CDS 소스, CDS 타입 정의, CDS 스칼라 함수 정의, CDS 스칼라 함수 구현 참조", ""],
   ["DOMA, DTEL, TABL, TTYP, TYPE, VIEW", "도메인, 데이터 엘리먼트, 테이블, 테이블 타입, 타입 그룹, 뷰", "DDIC 객체"],
   ["ENHS", "Enhancement Spot", ""],
   ["EVTB", "RAP 이벤트 바인딩", ""],
   ["FDT0, FUGR", "FDT/BRFplus 시스템 애플리케이션, 함수 그룹", ""],
   ["G4BA, IWSV, SRVD, SQL1", "SAP Gateway OData V4 백엔드 서비스 그룹, 게이트웨이 서비스, 서비스 정의, SQL 서비스 바인딩", ""],
   ["MSAG, SMTG", "메시지 클래스, 이메일 템플릿(OM)", ""],
   ["NONT, RONT", "RAP 객체(노드) 타입", ""],
   ["SUSO", "권한 객체", ""],
   ["WAPA, WDCA, WDYA, XSLT", "BSP 애플리케이션, Web Dynpro 애플리케이션 구성과 애플리케이션, 변환", ""]
 ], ["유형 코드", "객체", "참고"]]],
 n: ["프로그램 ABAP_DOCU_RELEASED_APIS를 실행하면 결과를 특정 릴리스 계약이나 언어 버전으로 좁히거나 전송 불가능한 객체도 고를 수 있어요."],
 chk: ["표 본문(객체 이름, 계약 구분)은 시스템에 따라 달라서 이 사전에는 옮기지 않았어요. 필요한 API는 ADT나 ABAP_DOCU_RELEASED_APIS로 직접 확인해요."]
},
});

D.push(
["ABAP Cloud: C0 계약 규칙 (DDIC, CDS, 서비스 정의)", "abenc0_contract_rules_ddic.htm", "gdl", 0,
 "C0(Extend) 계약은 개발자 확장(C0 developer extensibility)에 쓰는 계약이에요. DDIC 구조·DB 테이블, CDS 엔티티(view entity, projection view, abstract entity, custom entity), CDS 서비스 정의를 C0로 릴리스할 때의 제공자 규칙(릴리스 조건, 릴리스 후 안정 규칙)과 소비자 규칙(이름, 확장, 제한)을 정해요.",
 "@AbapCatalog.enhancement.category : #EXTENSIBLE_ANY\n@AbapCatalog.enhancement.fieldSuffix : 'ZTA'\n@AbapCatalog.enhancement.quotaMaximumFields : 250\n@AbapCatalog.enhancement.quotaMaximumBytes : 2500\n@AbapCatalog.enhancement.quotaShareCustomer : 50\n@AbapCatalog.enhancement.quotaSharePartner : 50\ndefine structure zs_flight_info {\n  carrid : abap.char(3);\n  connid : abap.numc(4);\n}",
 "계약 전체는 [[ABAP Cloud: 릴리스 계약 (C0~C4)]]를 봐요."]
);
Object.assign(DETAIL, {
"ABAP Cloud: C0 계약 규칙 (DDIC, CDS, 서비스 정의)": {
 src: ["abenc0_contract_rules_ddic.htm", "abenc0_provider_rules_ddic.htm", "abenc0_consumer_rules_ddic.htm", "abenc0_demo_ddic.htm", "abenc0_contract_rules_cds.htm", "abenc0_provider_rules_cds.htm", "abenc0_consumer_rules_cds.htm", "abenc0_demo.htm", "abenc0_demo_1.htm", "abenc0_node_ext_demo.htm", "abenc0_contract_rules_sd.htm"],
 g: [["DDIC 객체: 제공자 규칙 (C0 릴리스)", [
   ["대상", "DDIC 구조와 DDIC DB 테이블만 C0로 릴리스할 수 있어요.", ""],
   ["확장 카테고리", "어노테이션 @AbapCatalog.enhancement.category로 확장 가능하다고 표시해야 해요. C0 릴리스에는 #EXTENSIBLE_CHARACTER_NUMERIC과 #EXTENSIBLE_ANY가 가능해요.", ""],
   ["필드 접미사", "@AbapCatalog.enhancement.fieldSuffix로 3자리 요소 접미사를 정해요. 같은 접미사를 가진 객체 여러 개를 한 객체에 include 구조로 넣을 수 없어요.", ""],
   ["최대 용량(quota)", "@AbapCatalog.enhancement.quotaMaximumFields(100~560 정수)와 quotaMaximumBytes(1000~56.000)가 모두 필수예요.", ""],
   ["quota 분배", "@AbapCatalog.enhancement.quotaShareCustomer와 quotaSharePartner가 모두 필수고 현재 값은 둘 다 50이어야 해요.", ""]
 ], ["항목", "규칙", "참고"]],
 ["DDIC 객체: 릴리스 후 안정 규칙", [
   ["삭제·계약", "객체를 삭제하거나 릴리스 계약을 제거하면 안 돼요.", ""],
   ["객체 종류", "DB 테이블을 구조로(또는 반대로) 바꾸면 안 돼요. 저장 유형을 컬럼 스토어에서 로우 스토어로 바꿀 수도 없어요.", ""],
   ["확장성 어노테이션", "제거하면 안 돼요. category 값은 줄일 수 없어서 #EXTENSIBLE_ANY를 #EXTENSIBLE_CHARACTER_NUMERIC으로 바꾸지 못하고 반대는 가능해요. 최대 필드·바이트 용량은 줄일 수 없고, 필드 접미사와 quota 분배 값은 바꿀 수 없어요.", ""]
 ], ["항목", "규칙", "참고"]],
 ["DDIC 객체: 소비자 규칙", [
   ["이름", "확장 필드 이름은 올바른 네임스페이스 접두사로 시작하고, 릴리스된 API가 fieldSuffix로 정한 요소 접미사를 가져야 해요.", ""],
   ["확장 조건", "C0 릴리스된 DDIC DB 테이블과 구조만 확장할 수 있고, 해당 언어 버전(Cloud Development 또는 Key Users)용으로 릴리스돼 있어야 해요. 확장 필드는 DDIC 데이터 엘리먼트나 내장 타입(abap.type[(n)|(n,m)])으로 타입을 지정해야 하고, 다른 구조나 테이블 타입은 안 돼요. quota 정의와 분배에 맞아야 해요.", ""],
   ["include 구조로 쓸 때", "C0 구조를 다른 DDIC 객체의 include 구조로 쓸 때 WITH SUFFIX를 쓰지 않고, KEY로 키 지정을 하지 않고, 어떤 DDIC 뷰에도 include 구조로 쓰지 않아요. 포함하는 객체의 enhancement.category는 포함되는 구조의 값 이상이어야 해요(#EXTENSIBLE_ANY가 더 커요). 한번 include한 C0 구조의 포함은 제거하면 ATC 오류가 나요.", ""],
   ["제한", "확장에서 키 필드를 정의할 수 없어요. 확장에서 쓸 수 없는 타입: LCHR, LRAW, STRING, PREC, RAWSTRING, GEOM_EWKB, 길이 1333 초과 CHAR, 길이 255 초과 RAW", ""]
 ], ["항목", "규칙", "참고"]],
 ["CDS 엔티티: 제공자 규칙 (C0 릴리스)", [
   ["대상", "CDS view entity, CDS projection view, CDS abstract entity, CDS custom entity를 C0로 릴리스할 수 있어요. ADT에서 Cloud 개발용으로 릴리스하고, key user 앱용은 트랜잭션 SCFD_REGISTRY로 해요(ADT에서는 보이기만 하고 바꿀 수 없어요).", ""],
   ["확장 가능 표시", "@AbapCatalog.extensibility.extensible를 true로 해요. view entity와 projection view는 @AbapCatalog.viewEnhancementCategory로 대신하거나 둘 다 쓸 수 있고 값이 서로 맞아야 해요.", ""],
   ["요소 접미사와 quota", "@AbapCatalog.extensibility.elementSuffix로 3자리 접미사를 정하고, quota.maximumFields(0~1000)와 quota.maximumBytes(0~100.000)가 필수예요.", ""],
   ["안정 데이터 소스", "view entity와 projection view는 확장이 쓸 수 있는 안정된 데이터 소스·연관의 별칭이 필수예요. @AbapCatalog.extensibility.dataSources에 하나 이상을 정하고, 거기에 허용한 데이터 소스와 연관 자체도 C0 또는 C1로 릴리스돼 있어야 해요. 조건은 SELECT 절의 데이터 소스이거나(view entity), DEFINE VIEW ENTITY AS PROJECTION ON 뒤 데이터 소스이거나(projection view), 대상이 FROM에 DDIC DB 테이블 하나만 가진 로컬 연관이고 대상 카디널리티가 최대 1인 것이에요.", ""],
   ["그 밖의 조건", "모든 요소가 올바른 네임스페이스 접두사를 써야 해요(SAP 시스템 개발 객체는 YY, ZZ로 시작하면 안 돼요). view entity와 projection view는 FROM 뒤 데이터 소스가 정확히 하나이고 DDIC DB 테이블이어야 해요. LCHR, LRAW 타입 필드를 가지면 안 돼요.", ""],
   ["선택 어노테이션", "allowNewDatasources는 true/false를 줄 수 있고 true는 projection view에서만 허용돼요. true면 소비자가 새 연관을 경로 식에 써서 새 데이터 소스의 필드를 확장에 넣을 수 있어요. allowNewCompositions는 true면 소비자가 새 자식 노드를 추가할 수 있게 하고 노드 확장성의 전제 조건이에요.", ""]
 ], ["항목", "규칙", "참고"]],
 ["CDS 엔티티: 릴리스 후 안정 규칙", [
   ["삭제·계약·종류", "객체 삭제, 릴리스 계약 제거, 클라이언트 의존 뷰를 클라이언트 독립으로 바꾸기, provider contract 변경, CDS 소스 유형 변경은 안 돼요.", ""],
   ["확장성 어노테이션", "extensible를 제거하거나 값을 바꾸면 안 돼요. 릴리스된 안정 별칭 이름과 그것이 가리키는 대상 객체 이름은 바꿀 수 없고(연관이면 최대 대상 카디널리티도 못 바꿔요) 새 안정 데이터 소스는 추가할 수 있어요. quota는 줄일 수 없어요.", ""]
 ], ["항목", "규칙", "참고"]],
 ["CDS 엔티티: 소비자 규칙", [
   ["이름", "요소·연관의 별칭은 올바른 네임스페이스 접두사(고객·파트너는 ZZ 또는 YY)로 시작해요. 연관은 밑줄(_) 뒤에 접두사를 붙이길 강하게 권해요. 확장에서 정의한 모든 요소와 연관은 elementSuffix를 가져야 하고, view entity·projection view 확장에서는 안정 데이터 소스의 별칭을 접두사로 붙여야 해요.", "예: DatasourceAlias.field as ZZ_customerField_suffix"],
   ["일반 규칙", "view entity, projection view, abstract entity, custom entity를 확장할 수 있고, 확장 대상은 해당 언어 버전용으로 C0 릴리스돼 있어야 하고 quota를 넘지 않아야 해요.", ""],
   ["확장 필드·연관·경로 식", "다른 데이터 소스에서 가져오는 필드는 같은 소프트웨어 컴포넌트이거나 C1 릴리스여야 해요. 새 자식 노드는 allowNewCompositions가 true일 때 CDS 컴포지션으로 추가해요. 안정 별칭으로 릴리스된 연관은 요소 목록에 노출하면 안 돼요. 새 연관의 대상은 C1 릴리스이거나 같은 소프트웨어 컴포넌트여야 하고, 새로 정의한 로컬 연관은 노출할 수 있어요. 경로 식에서 노출·사용되는 연관의 대상 카디널리티는 0 또는 1이어야 해요. 길이 1 경로는 안정 별칭 데이터 소스에만 허용되고 로컬 정의 연관에는 안 돼요. 길이 2 이상은 확장 대상이 projection view이고, allowNewDatasources가 true이고, 경로의 모든 객체가 view entity나 DDIC 기반 뷰일 때만 가능해요.", ""],
   ["제한", "확장에서 쓸 수 없는 타입: LCHR, LRAW, STRING, RAWSTRING, GEOM_EWKB", ""]
 ], ["항목", "규칙", "참고"]],
 ["CDS 서비스 정의", [
   ["제공자: C0 릴리스 조건", "PROVIDER CONTRACT 구문으로 provider contract를 정하고, @AbapCatalog.extensibility.extensible: true를 설정하고, 노출하는 모든 엔티티가 올바른 네임스페이스 접두사를 써요(SAP 시스템 객체는 YY, ZZ 시작 금지).", ""],
   ["제공자: 릴리스 후", "서비스 정의를 삭제하거나 extensible를 제거·false로 바꾸거나 provider contract를 제거·변경하면 안 돼요. 새 엔티티를 추가할 때도 이름 규칙을 지켜요.", ""],
   ["소비자", "확장 대상 서비스 정의는 C0 릴리스돼 있어야 해요. SAP 시스템에서 처음 만든 엔티티를 노출하려면 C1 릴리스여야 해요. provider contract 규칙을 지켜요.", ""]
 ], ["항목", "규칙", "참고"]],
 ["예제 요약 (원문 6쪽)", [
   ["DDIC 구조 예", "extensible 어노테이션과 quota, 접미사를 모두 정의한 C0 릴리스 가능 구조체와 이를 확장하는 append(extend type ... with ...) 구조체로 이름 규칙(접두사, 접미사)을 보여 줘요.", ""],
   ["CDS view entity 예", "안정 데이터 소스 별칭(Persistence)의 필드를 접두사로 써서 확장 필드를 추가하고, 새 연관의 이름에 접미사를 쓰고 대상은 C1 릴리스여야 함을 보여 줘요.", ""],
   ["CDS projection view 예", "allowNewDatasources: true라서 길이 3 경로 식을 확장 필드로 쓸 수 있음을 보여 줘요.", ""],
   ["노드 확장성 예", "allowNewCompositions: true인 엔티티에 extend view entity ... with composition [1..*] of ... 으로 새 자식 노드 엔티티를 붙이는 방법을 보여 줘요.", ""]
 ], ["예", "내용", "참고"]]],
 n: ["DDIC와 CDS의 일반 확장 규칙은 DDIC 확장, CDS 엔티티 확장 관련 항목을 봐요."]
},
});

D.push(
["ABAP Cloud: C0 계약 규칙 (RAP 비헤이비어 정의)", "abenc0_contract_rules_bdef.htm", "gdl", 0,
 "RAP 비헤이비어 정의(BDEF)를 C0(extend) 계약으로 릴리스할 때의 규칙이에요. managed, unmanaged, projection, interface, abstract 구현 유형을 릴리스할 수 있고, BDEF strict(2)와 RAP 확장성 활성화가 필요해요. 소비자는 확장에 이름 규칙(ZZ/YY 접두사 등)을 지켜요.",
 "managed implementation in class bp_zr_flight unique;\nstrict(2);\nextensible\n{ with determinations on modify;\n  with validations on save; }\ndefine behavior for ZR_Flight alias Flight\nextensible\n{\n  create;\n  update;\n  delete;\n}",
 "BDEF 일반 문법은 RAP 묶음 항목을 봐요."]
);
Object.assign(DETAIL, {
"ABAP Cloud: C0 계약 규칙 (RAP 비헤이비어 정의)": {
 src: ["abenc0_contract_rules_bdef.htm", "abenc0_provider_rules_bdef.htm", "abenc0_consumer_rules_bdef.htm", "abenc0_demo_rap_bo.htm", "abenc0_demo_service_proj.htm"],
 g: [["제공자: C0 릴리스 조건", [
   ["모든 구현 유형", "언어 버전 ABAP for Cloud Development로만 C0 릴리스가 가능해요(ADT에서 ABAP for Key Users는 불가). 구문 오류가 없어야 해요. BDEF strict mode 버전 2(strict(2))를 써야 해요. RAP 확장성이 활성화돼 있어야 해요(extensible).", ""],
   ["managed, unmanaged", "각 RAP BO에는 C0(extend)로 릴리스된 RAP BO 인터페이스가 하나 이상 있어야 해요(없어도 릴리스는 되지만 경고). with draft로 draft 활성이어야 해요. 확장 가능한 각 RAP BO 엔티티에 draft query view(query 추가)를 지정하고 그것도 C0 릴리스해요(없으면 경고). unmanaged는 기반 CDS 데이터 모델에 allowNewCompositions: true를 쓸 수 없어요. managed는 allowNewCompositions: true인 모든 RAP BO 엔티티를 확장 가능으로 표시해요.", ""],
   ["projection", "이미 C1(use system-internally)로 릴리스된 projection BDEF는 C0 릴리스가 안 되고, use draft as dependent인 projection BDEF도 안 돼요.", ""],
   ["interface", "기반 BDEF가 C0(extend)로 릴리스돼 있어야 하고, interface BDEF는 먼저 C1로 릴리스해야 해요. 기반 BDEF가 draft 활성이면 use draft가 필수예요.", ""],
   ["abstract", "BDEF 헤더에 with hierarchy를 쓰고, abstract BDEF의 각 엔티티 비헤이비어 정의에 with control 추가를 지정해요.", ""],
   ["일반", "C0(extend)로 릴리스된 BDEF는 삭제할 수 없고 deprecated로 바꿀 수 있어요. BDEF 확장 자체는 C0 릴리스할 수 없어요.", ""]
 ], ["항목", "규칙", "참고"]],
 ["소비자: 이름 규칙 (ABAP for Cloud Development 확장)", [
   ["네임스페이스 접두사", "확장 이름에 /PREFIX/ 같은 네임스페이스 접두사가 있으면 요소 이름도 같은 접두사를 가져요.", ""],
   ["Z/Y 시작", "확장 이름이 Z 또는 Y로 시작하면 요소 이름은 각각 ZZ 또는 YY로 시작해야 해요. YY 뒤에는 A, M, S, 숫자 1~9가 올 수 없어요.", ""],
   ["그 외", "확장 이름이 Z, Y로 시작하지 않으면 요소 이름은 네임스페이스 접두사나 ZZ, YY로 시작하면 안 돼요.", ""],
   ["확장 노드", "확장 엔티티 비헤이비어 정의 안의 요소 이름은 접두사가 없거나 확장 이름 기준으로 위 규칙을 따라요. Standard ABAP의 확장은 접두사가 없거나 위 규칙 1~3에 맞춰 검사돼요.", ""],
   ["검사 대상", "RAP BO 엔티티 별칭, external 이름, 연관 별칭(abbreviation), RAP 외부(foreign) 엔티티 별칭, RAP 액션·함수 이름과 external 이름, 액션·함수 결과의 external 이름, determination과 validation 이름, determine action 이름, RAP 비즈니스 이벤트 이름", ""]
 ], ["항목", "규칙", "참고"]],
 ["예제 요약", [
   ["managed BDEF", "strict(2)와 extensible 선언, 확장 가능한 엔티티를 가진 managed BDEF와, 이를 interface BDEF에서 extension using interface로 확장하고 determination을 붙이는 예예요.", ""],
   ["projection BDEF", "projection; strict(2); extensible;로 선언하고, extension for projection으로 확장해서 association·action을 use 하고 mapping을 추가하는 예예요.", ""]
 ], ["예", "내용", "참고"]]],
 n: ["일반 BDEF 확장 규칙은 RAP의 BDEF 확장 항목을 봐요."]
},
});

D.push(
["ABAP Cloud: C1 계약 — API 제공자 규칙", "abenc1_provider_rules.htm", "gdl", 0,
 "C1(system-internal 사용) 계약으로 릴리스한 API를 제공할 때 지켜야 하는 규칙이에요. 기본 데이터 타입, DDIC 객체, CDS 타입·스칼라 함수·엔티티, RAP 비헤이비어 정의, ABAP로 구현된 객체(클래스, 인터페이스, 함수 모듈)별로 허용되는 변경을 정해요.",
 "CLASS zcl_flight_api DEFINITION PUBLIC FINAL CREATE PRIVATE.   \" C1 클래스는 final 또는 abstract, 생성은 private\n  PUBLIC SECTION.\n    CLASS-METHODS get_free_seats\n      IMPORTING iv_carrid TYPE s_carr_id\n      RETURNING VALUE(rv_free) TYPE i\n      RAISING   zcx_flight_api.           \" 클래스 기반 예외만\nENDCLASS.",
 "소비하는 쪽은 [[ABAP Cloud: C1 계약 — API 소비자 규칙]]을 봐요."]
);
Object.assign(DETAIL, {
"ABAP Cloud: C1 계약 — API 제공자 규칙": {
 src: ["abenc1_provider_rules.htm", "abenc1_provider_rules_elem.htm", "abenc1_provider_rules_ddic.htm", "abenc1_provider_rules_cds_type.htm", "abenc1_provider_rules_cds_func.htm", "abenc1_provider_rules_cds.htm", "abenc1_provider_rules_rap.htm", "abenc1_provider_rules_abap.htm"],
 p: ["C1 계약으로 분류된 Repository 객체는 API로 릴리스한 뒤에 삭제할 수 없고 deprecated로 바꿀 수 있어요. 아래 표는 객체 종류별로 제공자가 지켜야 할 규칙이에요."],
 g: [["기본 데이터 타입 (Elementary Types)", [
   ["릴리스할 수 있는 타입", "DDIC·CDS의 DDIC 내장 타입 기반 타입, 독립 도메인·데이터 엘리먼트, DDIC 구조·DB 테이블 성분 타입, CDS 엔티티 요소 타입, ABAP 내장 타입 기반의 전역 클래스·인터페이스 public 타입, 메서드·이벤트·함수 모듈 인터페이스 파라미터 타입", ""],
   ["데이터 타입 변경", "내장 데이터 타입은 바꾸지 않아요. 예외로 INT1, INT2, INT4와 b, s, i는 값 범위가 더 큰 정수 타입으로 바꿀 수 있어요.", ""],
   ["길이 변경", "바꾸지 않아요. 예외로 CHAR, SSTRING, DEC, CURR, QUAN, DF16_DEC, DF34_DEC와 c, p는 길이를 줄이지만 않으면 돼요.", ""],
   ["소수 자릿수", "바꾸지 않아요. 예외로 DEC, CURR, QUAN, DF16_DEC, DF34_DEC와 p는 줄이지만 않으면 돼요.", ""]
 ], ["항목", "규칙", "참고"]],
 ["DDIC 객체", [
   ["도메인", "기본 타입 규칙을 따르고, 출력 길이를 줄이지 않고, 변환 exit와 소문자 설정을 바꾸지 않아요.", ""],
   ["데이터 엘리먼트", "기본 타입 규칙을 따라요.", ""],
   ["테이블 타입", "어떤 변경도 허용되지 않아요.", ""],
   ["구조체, DB 테이블", "기존 성분을 제거하지 않아요. 성분의 타입 변경은 기본 성분만 가능하고 기본 타입 규칙을 따라요. 기본 성분을 참조 타입, 하위 구조체, 테이블 타입 같은 비기본 타입으로(또는 반대로) 바꿀 수 없어요. 키가 아닌 필드의 위치만 바꿀 수 있고, 키가 아닌 필드는 추가할 수 있어요.", ""],
   ["DDIC 뷰", "C1 계약으로 릴리스할 수 없어요.", ""]
 ], ["항목", "규칙", "참고"]],
 ["CDS 타입", [
   ["사용자 정의 타입", "데이터 타입, 길이, 소수 자릿수, 변환 exit, 소문자 설정, 타입 종류(simple을 enumerated로 또는 반대)를 바꾸지 않아요.", ""],
   ["열거형(enumerated)", "열거 상수를 삭제하거나 이름을 바꾸지 않고 값도 바꾸지 않아요. 다른 열거형을 기반으로 정의했다면 기반 타입의 상수·값도 안정되게 유지해요(예: DEFINE TYPE EnumTypeStack : EnumTypeBase).", ""],
   ["허용되는 변경", "simple 타입을 정의한 데이터 엘리먼트를 데이터 타입·길이·소수 자릿수를 그대로 유지하는 조건에서 교체할 수 있어요. 안정성에 영향이 없으면 어노테이션을 추가·제거할 수 있어요. 열거 상수를 추가하거나 순서를 바꿀 수 있어요.", ""]
 ], ["항목", "규칙", "참고"]],
 ["CDS 스칼라 함수", [
   ["정의: 릴리스 전", "파라미터를 DDIC 데이터 엘리먼트나 CDS simple 타입으로 타입 지정하면 그것들도 C1 계약이어야 해요.", ""],
   ["정의: 릴리스 후", "이름을 바꾸지 않고, 파라미터 인터페이스를 유지해요(추가·제거, 이름·순서 변경 금지, 비호환 타입 변경 금지). 같은 데이터 타입이면 타입 지정을 바꿀 수 있고(예: 내장 DDIC 타입을 같은 타입의 CDS simple 타입으로), 입력 파라미터는 내장 타입에서 범위가 원래 타입을 포함하는 제네릭 타입으로 바꿀 수 있지만 그 반대는 안 돼요.", ""],
   ["구현 참조", "릴리스 전에는 참조하는 스칼라 함수 정의가 C1이고 그것을 구현하는 AMDP 함수 구현이 있어야 해요. 릴리스 후에는 이름과 구현 유형(바인딩된 런타임 환경)을 바꾸지 않아요.", ""]
 ], ["항목", "규칙", "참고"]],
 ["CDS 엔티티", [
   ["대상", "CDS DDIC 기반 뷰(obsolete), view entity, projection view, abstract entity를 C1으로 릴리스할 수 있어요.", ""],
   ["바꾸지 않을 것", "엔티티·연관·요소·파라미터 이름의 대소문자, 클라이언트 처리, RAP BO 루트 엔티티라는 사실(되돌릴 수 없어요), 파라미터 인터페이스(추가·제거 금지)", ""],
   ["연관과 SELECT 목록", "릴리스된 대상 데이터 소스로의 연관을 제거하거나 대상을 바꾸지 않아요. 암묵적 SELECT 목록 *은 허용되지 않아요.", ""],
   ["요소", "키가 아닌 요소만 위치를 바꾸거나(데이터 카테고리가 허용할 때) 추가할 수 있어요. 요소와 파라미터의 기본 타입 변경은 기본 타입 규칙을 따라요.", ""],
   ["어노테이션", "정의에 @CompatibilityContract.rc.usageAllowed로 허용된 어노테이션만 쓸 수 있고 변경도 그 정의를 따라요.", ""]
 ], ["항목", "규칙", "참고"]],
 ["RAP 비헤이비어 정의", [
   ["조건", "strict mode여야 하고 BOPF로 관리되면 안 되고 언어 버전 ABAP for Cloud Development로만 릴리스할 수 있어요. 릴리스는 인터페이스와 abstract 엔티티로 제한돼요.", ""],
   ["기반과 파라미터", "기반 CDS 엔티티가 릴리스돼 있고 CREATE는 루트 노드에만 허용돼요. 액션과 함수의 파라미터와 결과는 DDIC 데이터 엘리먼트나 CDS 엔티티여야 해요.", ""]
 ], ["항목", "규칙", "참고"]],
 ["클래스와 인터페이스", [
   ["클래스 정의", "final 또는 abstract여야 하고 인스턴스 생성은 private이어야 해요.", ""],
   ["타입", "public 기본 타입 변경은 기본 타입 규칙을 따라요. public 구조 타입에서 성분을 제거할 수 없고, public 테이블 타입은 제네릭이면 안 되고 줄 타입과 테이블 키를 바꿀 수 없어요.", ""],
   ["속성·메서드", "속성과 메서드 파라미터는 바꾸지 않고 그 데이터 타입은 릴리스돼 있어야 해요. 메서드는 삭제하지 않고, 종류(static/instance)를 바꾸지 않고, 가시성을 줄이지 않아요. 클래스 기반 예외만 발생시켜요. 인터페이스 메서드는 기본 동작(default) 없이 추가할 수 없어요. 메서드와 이벤트에 선택 파라미터는 추가할 수 있는데 선호 파라미터는 안정되게 유지하고 선택 파라미터를 필수로 바꿀 수 없어요.", ""]
 ], ["항목", "규칙", "참고"]],
 ["AMDP 클래스 (IF_AMDP_MARKER_HDB 구현)", [
   ["일반", "일반 클래스 규칙을 따르면서 추가 규칙이 있어요. 메서드에 선택 파라미터를 추가할 수 없고 파라미터 순서를 바꿀 수 없어요.", ""],
   ["옵션", "READ-ONLY 속성은 완전히 제거할 수 없지만 선언의 AMDP OPTIONS READ-ONLY와 구현의 OPTIONS READ-ONLY 사이를 옮길 수 있어요. CDS SESSION CLIENT 옵션을 추가·제거할 수 없고 CURRENT를 clnt로 바꿀 수 없어요. CLIENT INDEPENDENT 옵션을 제거할 수 없고 FOR DDL OBJECT를 추가·제거할 수 없어요.", ""],
   ["구현", "AMDP 메서드를 ABAP 메서드로 바꿀 수 없고 LANGUAGE로 정한 구현 언어를 바꿀 수 없어요. AMDP 프로시저, 함수, 그래프 워크스페이스 중 메서드 종류도 바꿀 수 없어요.", ""]
 ], ["항목", "규칙", "참고"]],
 ["함수 모듈", [
   ["규칙", "언어 버전 ABAP for Cloud Development로만 릴리스할 수 있어요. 원격 호출 가능(RFC)이나 업데이트 함수 모듈을 일반 함수 모듈로 바꿀 수 없고 그 속성도 안정되게 유지해요. 파라미터는 바꾸지 않아요. 선택 파라미터는 추가할 수 있지만 필수로 바꿀 수 없고, 예외는 추가할 수 없고 클래스 기반이 아닌 예외는 삭제할 수 없어요.", ""]
 ], ["항목", "규칙", "참고"]]]
},
});

D.push(
["ABAP Cloud: C1 계약 — API 소비자 규칙", "abenc1_consumer_rules.htm", "gdl", 0,
 "제공자가 C1 계약 안에서 허용된 변경(더 큰 정수 타입, 더 긴 길이, 구조체의 키가 아닌 요소 추가·위치 변경)을 해도 업그레이드 뒤 구문 오류나 런타임 오류가 안 나게 API를 쓰는 규칙이에요. Released 타입을 직접 참조하고, 구조체를 다른 타입과 섞어 쓰지 않아요.",
 "\" 안전: 릴리스된 타입을 직접 참조해서 선언해요\nDATA lv_count TYPE i.                       \" 아니라 사용자 정의 타입을 거치지 않아요\nDATA ls_info   TYPE zs_released_info.       \" 릴리스된 구조체 그대로\n\n\" 위험: 릴리스된 구조체와 다르게 정의한 구조체끼리 대입·비교\n\" ls_local = ls_info.",
 "제공자 규칙은 [[ABAP Cloud: C1 계약 — API 제공자 규칙]]을 봐요."]
);
Object.assign(DETAIL, {
"ABAP Cloud: C1 계약 — API 소비자 규칙": {
 src: ["abenc1_consumer_rules.htm", "abenc1_consumer_rules_elem.htm", "abenc1_consumer_rules_struct.htm", "abenc1_demo_1.htm"],
 p: ["제공자 규칙은 완전한 하위 호환을 요구하지는 않고 필요한 확장 여지를 남겨요. 그래서 소비자는 업그레이드 문제, 업그레이드 후 구문 오류, 런타임 오류, 잘못된 동작이 생기지 않게 허용된 변경을 고려해서 접근해야 해요."],
 g: [["기본 타입을 쓸 때", [
   ["허용되는 변경", "제공자는 INT1/INT2/INT4(또는 b, s, i)를 더 큰 값 범위 정수로, CHAR/SSTRING/DEC/CURR/QUAN/DF16_DEC/DF34_DEC(또는 c, p)의 길이를, DEC/CURR/QUAN/DF16_DEC/DF34_DEC(또는 p)의 소수 자릿수를 늘릴 수 있어요. 모두 더 큰 값 범위를 만들어서 소비자가 더 큰 값을 다룰 수 있어야 해요.", ""],
   ["생길 수 있는 문제", "타입이 바뀐 데이터 객체를 안 바뀐 객체에 대입하면 값이 잘리거나 오버플로 예외가 날 수 있어요. 호환 타입이 필요한 문장은 구문 오류가 날 수 있어요(데이터 참조 변수끼리 대입, 기본 줄 타입 인터널 테이블의 테이블 키 접근, IMPORT로 데이터 클러스터 읽기). 손실 없는 대입이 필요한 문장은 예외가 날 수 있어요(EXACT 연산자, ABAP SQL 읽기 위치의 호스트 변수).", ""],
   ["대처", "데이터 객체를 선언할 때 사용자 정의 타입 말고 릴리스된 데이터 타입 자체를 참조해요. 타입이 바뀌어도 오류가 없는 오퍼랜드 위치에서만 쓰세요.", ""]
 ], ["항목", "내용", "참고"]],
 ["구조체를 쓸 때", [
   ["include", "릴리스된 구조체를 다른 구조체에 포함할 때 이미 있는 이름의 성분이 추가되면 오류가 나요. 성분 이름에 접미사를 붙여 이름을 바꿔서만 포함해요.", ""],
   ["대입과 비교", "릴리스된 타입과 다르게 정의한 타입 사이의 대입, 비교, 인터널 테이블, ABAP SQL, 데이터 클러스터 처리에서 오류가 날 수 있어요(숫자 성분 추가, 평평한 구조체에 deep 성분 추가, 숫자·deep 성분의 위치를 문자형 구간으로 이동). 릴리스된 구조체와 다르게 타입 지정한 데이터 객체 사이의 대입·비교를 하지 않고, 다른 방식으로 정의한 구조체를 ABAP SQL에 쓰지 않아요. CORRESPONDING으로 완화할 수 있지만 모든 경우에 안전하지는 않아요.", ""],
   ["구조 없는 접근", "오프셋/길이 지정이나 구조체 전체에 대한 문자열 처리처럼 개별 성분을 거치지 않는 처리는 하지 않아요.", ""],
   ["필드 심볼", "ASSIGN이나 인터널 테이블의 ASSIGNING으로 다룰 때 CASTING을 쓰면 deep 성분의 타입과 위치가 정확히 같아야 해요. 릴리스된 구조체를 CASTING으로 필드 심볼에 대입하지 않아요.", ""],
   ["RFC", "deep 성분은 RFC에서 지원되지 않아서 릴리스된 구조체를 원격 RFM에 넘기지 않아요.", ""]
 ], ["항목", "내용", "참고"]]],
 n: ["원문 예제는 DDIC 타입을 프로그램 안의 타입으로 흉내 내고, 이를 로컬 타입과 섞어 쓰면 int가 int8로 바뀌거나 길이가 늘거나 성분이 추가될 때 구문 오류와 예외가 나는 곳을 주석으로 보여 줘요. DO int TIMES, REF #( int ), 정렬 인터널 테이블 INSERT, SELECT ... WHERE carrid = @char, 구조체 대입·비교, ASSIGN ... CASTING, SELECT ... INTO @struc2 같은 곳이 문제가 돼요."]
},
});

D.push(
["ABAP Cloud: C2 계약 규칙", "abenc2_contract_rules.htm", "gdl", 0,
 "C2(Use as Remote API) 계약은 외부 소비자가 API를 원격으로 쓰는 경우를 위한 릴리스 계약이에요. 현재 문서에는 CDS 타입을 C2로 제공하는 규칙만 있고, 그 규칙은 C1의 CDS 타입 제공자 규칙과 같아요.",
 "\" C2로 릴리스하는 CDS 사용자 정의 타입은 C1 규칙을 그대로 따라요\n\" 타입, 길이, 소수 자릿수, 변환 exit, 소문자 설정, 타입 종류를 바꾸지 않아요",
 "C1 규칙은 [[ABAP Cloud: C1 계약 — API 제공자 규칙]]을 봐요."]
);
Object.assign(DETAIL, {
"ABAP Cloud: C2 계약 규칙": {
 src: ["abenc2_contract_rules.htm", "abenc2_provider_rules.htm", "abenc2_provider_rules_cds_type.htm"],
 g: [["C2 계약", [
   ["대상", "ABAP Cloud(언어 버전 ABAP for Cloud Development)에서 외부 소비자가 API를 원격으로 접근할 때 중요한 릴리스 계약이에요.", ""],
   ["일반 규칙", "C2로 분류된 Repository 객체는 API로 릴리스한 뒤 삭제할 수 없고 deprecated로 바꿀 수 있어요.", ""],
   ["CDS 타입", "CDS 사용자 정의 타입을 C2로 릴리스하는 규칙은 C1 계약의 CDS 타입 제공자 규칙과 같아요.", "[[ABAP Cloud: C1 계약 — API 제공자 규칙]]"]
 ], ["항목", "규칙", "참고"]]]
},
});
