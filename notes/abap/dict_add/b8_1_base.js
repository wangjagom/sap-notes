// ===== 원본 전체 묶음 8: RAP 비즈니스 오브젝트 (1) RAP 개요, Business Service, BDEF 개요, BDL 문법 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["RAP: ABAP RAP 개요 (RAP Business Object)","abenabap_rap.htm","rap",0,"RAP BO는 CDS로 만든 데이터 모델에 트랜잭션 동작(생성·변경·삭제, 액션 등)을 붙인 비즈니스 오브젝트예요. 데이터 모델(CDS 엔티티 트리), 동작(Behavior Definition + Behavior Pool), 서비스(Service Definition + Service Binding)로 이루어져요.","\" 데이터 모델: CDS 루트 엔티티 + 자식 엔티티\ndefine root view entity ZI_Travel as select from ztravel\n  composition [0..*] of ZI_Booking as _Booking\n{ key travel_id as TravelId, ... }\n\n\" 동작: BDEF (같은 이름)\nmanaged implementation in class zbp_i_travel unique;\nstrict(2);\ndefine behavior for ZI_Travel alias Travel ...\n\n\" 소비: ABAP EML\nREAD ENTITIES OF zi_travel\n  ENTITY Travel ALL FIELDS WITH VALUE #( ( TravelId = '00000001' ) )\n  RESULT DATA(lt_travel).",""],
["RAP: Business Service (Service Definition, Service Binding)","abencds_business_services.htm","rap",0,"RAP Business Service는 AS ABAP 밖의 웹 클라이언트(Fiori 앱 등)가 RESTful 프로토콜(OData)로 CDS 엔티티에 접근하게 해 주는 서비스예요. 어떤 엔티티를 내보낼지는 Service Definition이, 어떤 프로토콜로 공개할지는 Service Binding이 정해요.","\" Service Definition (DDLS)\ndefine service ZUI_TRAVEL {\n  expose ZC_Travel  as Travel;\n  expose ZC_Booking as Booking;\n}\n\n\" Service Binding (ADT에서 만드는 Repository 객체)\n\"   이름: ZUI_TRAVEL_O4, 바인딩 종류: OData V4 - UI\n\"   → 게시(Publish)하면 외부에서 호출할 수 있어요",""],
["RAP: Behavior Definition (BDEF) 개요","abencds_bdef.htm","rap",0,"BDEF는 RAP BO의 트랜잭션 동작을 정의하는 Repository 객체예요. 루트 엔티티 하나에 BDEF는 최대 하나이고, 헤더 + 엔티티별 동작 정의(특성 + 본문) + 선택적인 권한 컨텍스트로 이루어져요. BDL(Behavior Definition Language)로 써요.","managed implementation in class zbp_i_travel unique;  \" 헤더\nstrict(2);\nwith draft;\n\ndefine behavior for ZI_Travel alias Travel   \" 엔티티 동작 정의\npersistent table ztravel                     \" ─ 특성\ndraft table ztravel_d\nlock master\ntotal etag LastChangedAt\nauthorization master ( instance )\n{                                            \" ─ 본문\n  create; update; delete;\n  association _Booking { create; with draft; }\n  field ( readonly ) TravelId;\n}",""],
["RAP BDL: 문법 규칙과 Pragma","abenbdl_syntax.htm","rap",0,"BDL 소스의 기본 규칙이에요. 키워드는 반드시 소문자, 이름은 대소문자 구분 없이 1~30자, 주석은 //, 문장 끝은 ;(필요한 곳). 구문 검사 경고는 ##코드 모양의 Pragma로 숨길 수 있어요.","managed implementation in class zbp_i_travel unique;\nstrict(2);\n// 주석은 두 개의 슬래시\ndefine behavior for ZI_Travel alias Travel\npersistent table ztravel\nlock master\nauthorization master ( global )\n{\n  create; update; delete;\n  field ( readonly ) TravelId;\n  mapping for ztravel ##UNMAPPED_FIELD\n  { TravelId = travel_id; }\n}",""]
);

Object.assign(DETAIL, {
"RAP: ABAP RAP 개요 (RAP Business Object)": {
  src: ["abenrap_glossary.htm"],
  p: [
    "RAP(ABAP RESTful Application Programming Model)에서 비즈니스 오브젝트(BO)는 Repository 객체 하나가 아니라 여러 객체의 묶음이에요. 가운데에서 이 부품들을 하나로 엮는 것이 [[RAP: Behavior Definition (BDEF) 개요]]예요.",
    "데이터 모델은 CDS 엔티티로 만든 composition tree예요. BO마다 루트 엔티티가 정확히 하나 있고(ROOT를 붙인 CDS view entity, custom entity, abstract entity), 루트는 부모가 없어요. 자식 엔티티는 부모의 CDS composition으로 정의되고, 자식 쪽에 to-parent association을 정의하고 노출해야 해요. 자식은 부모가 정확히 하나예요. 자식이 없는 엔티티를 leaf 엔티티라고 해요([[CDS: COMPOSITION, ASSOCIATION TO PARENT]]).",
    "동작(behavior)은 BDEF가 정의해요. managed BO는 동작의 전부 또는 일부를 managed RAP BO provider(프레임워크)가 맡고, unmanaged BO는 동작 전부를 ABAP behavior implementation(Behavior Pool)이 맡아요.",
    "소비자(consumer)와 제공자(provider)는 BDEF에서 파생된 타입(BDEF derived type)의 인터널 테이블로 소통해요. 제공자는 이 타입으로 파라미터를 정의한 핸들러 메서드를 구현하고, 소비자는 [[RAP: ABAP EML 개요]] 문장으로 이 테이블을 주고받아요([[RAP: BDEF Derived Type 개요]]).",
    "외부(웹 클라이언트) 접근은 [[RAP: Business Service (Service Definition, Service Binding)]]가 맡아요. 읽기(query)는 RAP transactional engine이 DB 접근을 감싸서 보통 ABAP 코드가 필요 없고(특별한 경우만 ABAP으로 구현하는 CDS custom entity), 쓰기(transactional request)에는 RAP BO가 있어야 해요.",
    "RAP Glossary 페이지에는 RAP 용어(transactional buffer, interaction phase, save sequence, draft instance, active instance, RAP BO contract 등)의 정의가 모여 있어요. 용어가 헷갈리면 원문 용어집을 함께 봐요."
  ],
  g: [
    ["RAP BO의 구성", [
      ["데이터 모델", "CDS composition tree: 루트 엔티티 1개 + 자식(composition, to-parent association)", "define root view entity ..."],
      ["동작 정의", "BDEF(BDL 소스). 루트 엔티티와 같은 이름", "managed ...; define behavior for ..."],
      ["동작 구현", "ABAP Behavior Pool(글로벌 클래스 + 로컬 핸들러·세이버 클래스)", "CLASS zbp_i_travel ... FOR BEHAVIOR OF zi_travel."],
      ["서비스", "Service Definition + Service Binding으로 OData 공개", "define service ...; expose ..."],
      ["소비", "ABAP EML(ABAP 안), OData 요청(밖)", "READ/MODIFY ENTITIES, COMMIT ENTITIES"]
    ], ["부품", "설명", "예"]],
    ["엔티티 역할", [
      ["root entity", "BO를 대표. 부모 없음, BO마다 정확히 1개", "ZI_Travel"],
      ["child entity", "부모의 composition으로 정의, to-parent association 필수예요.", "ZI_Booking"],
      ["parent entity", "composition으로 자식을 가진 엔티티", ""],
      ["leaf entity", "자식이 없는 엔티티", ""]
    ], ["역할", "규칙", "예"]],
    ["BO 종류", [
      ["managed", "표준 동작과 transactional buffer를 프레임워크가 처리", "새로 만드는 개발(greenfield)"],
      ["unmanaged", "표준 동작과 transactional buffer를 Behavior Pool에서 직접 구현", "기존 로직 재사용(brownfield)"]
    ], ["종류", "설명", "추천 상황"]]
  ],
  n: ["BO의 이름은 루트 엔티티 이름이에요. EML에서 READ ENTITIES OF zi_travel처럼 루트 엔티티(=BDEF) 이름을 써요.", "트랜잭션이 어떻게 진행되는지(상호작용 단계 → 저장 단계)는 [[RAP: 트랜잭션 모델 (Interaction Phase, Save Sequence)]]에서 봐요."]
},
"RAP: Business Service (Service Definition, Service Binding)": {
  g: [["구성", [
    ["Service Definition", "어떤 CDS 엔티티를 서비스로 내보낼지 정의(DEFINE SERVICE ... expose)", "define service ZUI_TRAVEL { expose ZC_Travel; }"],
    ["Service Binding", "Service Definition을 RESTful 프로토콜(OData V2/V4, UI/Web API)에 묶어 외부에 공개하는 Repository 객체", "ZUI_TRAVEL_O4"],
    ["읽기 접근", "query. 엔티티만 노출하면 돼요", ""],
    ["쓰기 접근", "노출된 엔티티가 BDEF와 Behavior Pool을 가진 RAP BO의 루트 엔티티(또는 그 projection)여야 해요", ""]
  ], ["부품", "하는 일", "예"]]],
  n: ["한 Service Definition을 여러 Service Binding으로 다른 프로토콜에 여러 번 공개할 수 있어요.", "Service Definition 문법은 [[CDS: DEFINE SERVICE]]에서 봐요."]
},
"RAP: Behavior Definition (BDEF) 개요": {
  src: ["abenbdl.htm", "abenbdl_rap_bo.htm"],
  p: [
    "BDEF는 RAP BO 소비자가 BO에 어떻게 접근할 수 있는지를 정하고 제한해요. 늘 루트 엔티티가 하나 이상 있는 CDS 데이터 모델 위에 만들고 루트 엔티티를 가리켜요. 루트 엔티티 하나에 BDEF는 많아야 하나예요.",
    "BDEF는 헤더 하나와 엔티티 동작 정의(define behavior for) 하나 이상으로 이루어지고, 엔티티 동작 정의는 특성(characteristics)과 본문(body, { } 안)으로 나뉘어요. 권한 컨텍스트(define authorization context)는 선택이에요.",
    "BDL은 CDS 일반 문법 규칙을 따르지만 키워드는 반드시 모두 소문자로 써야 해요. ADT에 BDL 전용 편집기가 있고, ABAP Workbench의 Repository Browser에서도 볼 수 있어요.",
    "managed와 unmanaged BDEF는 같은 키워드 집합을 써요. 다만 어떤 키워드는 managed에서는 프레임워크가 처리하고 unmanaged에서는 직접 구현해야 해요. projection BDEF는 기반 BDEF의 요소를 재사용하고, abstract BDEF는 트랜잭션 동작 없이 타입 용도로만 써요."
  ],
  g: [
    ["BDEF 종류 (구현 타입)", [
      ["managed", "표준 동작·버퍼를 managed provider가 처리. 비표준 동작, validation, determination 등이 있으면 Behavior Pool 필요", "RAP BDL: managed / unmanaged (Implementation Type)"],
      ["unmanaged", "표준 동작·버퍼를 Behavior Pool에서 구현", ""],
      ["interface", "안정적인 소비를 위한 BO 인터페이스. 보통 Released API", "RAP BDL: interface (Interface BDEF)"],
      ["projection", "managed/unmanaged BO의 부분 집합을 서비스별로 노출", "RAP BDL: projection (Projection BDEF)"],
      ["abstract", "deep 액션·함수 파라미터용 타입. 트랜잭션 동작 없어요.", "RAP BDL: abstract (Abstract BDEF)"]
    ], ["종류", "설명", "자세히"]],
    ["BDEF 구조", [
      ["헤더", "구현 타입, Behavior Pool, strict, extensible, with draft, privileged mode, foreign entity", "managed implementation in class ... unique;"],
      ["엔티티 동작 정의", "define behavior for 엔티티 [alias ...]", "define behavior for ZI_Travel alias Travel"],
      ["엔티티 특성", "persistent table, draft table, 저장 옵션, etag, lock, authorization, numbering", "lock master"],
      ["엔티티 본문 { }", "동작(operation), 필드 특성, validation, determination, 매핑 등", "create; field ( readonly ) TravelId;"],
      ["권한 컨텍스트", "define [own] authorization context", "선택"]
    ], ["부분", "내용", "예"]]
  ],
  n: ["표 칸의 'RAP BDL: ...' 이름은 이 사전의 다른 항목이에요. 본문 해설은 [[RAP BDL: define behavior for]], [[RAP BDL: field (필드 특성)]], [[RAP BDL: Standard Operation (create, update, delete)]]부터 보면 돼요."]
},
"RAP BDL: 문법 규칙과 Pragma": {
  src: ["abenbdl_general_syntax_rules.htm", "abenbdl_pragma.htm", "abenrap_feature_table.htm"],
  g: [
    ["일반 문법 규칙", [
      ["키워드", "반드시 소문자. 대문자나 섞어 쓰면 오류", "managed; define behavior for"],
      ["이름", "대소문자 구분 없음, 1~30자, 글자·숫자·_ 사용, 글자나 _로 시작. BDEF 구성요소 이름은 BO 안에서 유일", "Travel, _Booking"],
      ["주석", "//부터 줄 끝까지", "// 메모"],
      ["구분자", "문장은 ;로 닫을 수 있고 어떤 곳은 필수예요.", "create;"]
    ], ["대상", "규칙", "예"]],
    ["Pragma", [
      ["##code", "구문 검사 경고를 숨겨요. 대소문자 구분 없음, 공백 없어요.", "##UNMAPPED_FIELD"],
      ["적용 범위", "현재 문장(다음 ; 또는 { 또는 }에서 끝나는 문장)", ""],
      ["쓸 수 있는 위치", "줄 처음(앞에 공백 가능), 줄 끝(뒤에 ; { } 만), 괄호 ( ) 앞뒤·안은 안 돼요.", ""],
      ["여러 개", "공백으로 띄워 나란히", "##DRAFT_ASSOC ##TYPE"],
      ["잘못된 위치", "아무 효과 없음", ""]
    ], ["항목", "규칙", "예"]],
    ["Pragma 예", [
      ["##UNMAPPED_FIELD", "엔티티 필드 이름이 derived type 성분 패턴과 맞지 않는다는 경고", ""],
      ["##DRAFT_ASSOC", "association이 draft-enabled가 아니라는 경고", ""],
      ["##TYPE", "액션 파라미터 타입 관련 경고", ""]
    ], ["Pragma", "숨기는 경고", "비고"]],
    ["Feature Table (요소별 도입 릴리스 예)", [
      ["unmanaged / managed / projection", "7.73·7.53 / 7.77·7.54 / 7.77·7.54", ""],
      ["strict / strict(2)", "7.84·7.56 / 7.89·7.57", ""],
      ["with draft", "7.81·7.55", ""],
      ["extensible", "7.89·7.57", ""],
      ["with managed instance filter, use side effects", "7.93·7.58 / 7.91·7.58", ""],
      ["with privileged mode", "7.83·7.56 (7.89·7.57부터 Obsolete, with privileged mode disabling 사용)", ""]
    ], ["요소", "릴리스 (Cloud·온프레미스)", "비고"]]
  ],
  n: ["어떤 Pragma로 어떤 경고를 숨길 수 있는지는 경고 메시지의 롱텍스트에 나와요.", "Feature Table 원문에는 모든 BDL 요소와 도입 릴리스가 표로 정리돼 있어요. 여기에는 대표 몇 개만 옮겼어요."]
}
});
