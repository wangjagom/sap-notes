// ===== 원본 전체 묶음 8: RAP 비즈니스 오브젝트 (2) BDEF 헤더와 엔티티 특성 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["RAP BDL: managed / unmanaged (Implementation Type)","abenbdl_impl_type.htm","rap",0,"BDEF 헤더 첫 줄에 쓰는 구현 타입이에요. managed, unmanaged, projection, abstract, interface 중 하나이고 반드시 써야 해요. 헤더에는 이 밖에 Behavior Pool, strict, extensible, with draft, privileged mode, foreign entity를 쓸 수 있어요.","managed implementation in class zbp_i_travel unique;\nstrict(2);\nwith draft;\n\n\" unmanaged는 표준 동작까지 직접 구현해요\nunmanaged implementation in class zbp_i_flight unique;\nstrict(2);","옛 표기 implementation managed 대신 managed만 써요"],
["RAP BDL: implementation in class ... unique","abenbdl_in_class_unique.htm","rap",0,"BO의 동작을 구현할 ABAP Behavior Pool(글로벌 클래스)을 지정해요. 헤더, 엔티티, 구현 그룹 단위로 지정할 수 있고, unique는 각 동작이 정확히 한 번만 구현되도록 해요.","\" 헤더: 모든 엔티티 공통\nmanaged implementation in class zbp_i_travel unique;\n\n\" 엔티티별\ndefine behavior for ZI_Booking alias Booking\nimplementation in class zbp_i_booking unique\n...",""],
["RAP BDL: strict, strict(2)","abenbdl_strict.htm","rap",0,"BDEF Strict Mode를 켜요. 옛 문법 금지, 암묵적으로 있던 동작의 명시, 모범 사례 준수 같은 추가 구문 검사를 해요. 반드시 BDEF의 둘째 줄에 써요. strict(2)는 버전 1의 검사 전부에 RAP BO 계약 검사를 더해요.","managed implementation in class zbp_i_travel unique;\nstrict(2);              \" 둘째 줄\ndefine behavior for ZI_Travel alias Travel\npersistent table ztravel\nlock master\nauthorization master ( global )\n{\n  create; update; delete;\n  field ( readonly : update ) TravelId;\n}",""],
["RAP BDL: with draft","abenbdl_with_draft.htm","rap",0,"BO 전체에 Draft 처리를 켜요. 사용자가 변경을 임시 저장(draft)해 두고 나중에 이어서 편집할 수 있어요. draft 데이터 쓰기는 RAP transactional engine이 모두 처리하고, draft table과 total etag가 필요해요.","managed implementation in class zbp_i_travel unique;\nstrict(2);\nwith draft;\n\ndefine behavior for ZI_Travel alias Travel\npersistent table ztravel\ndraft table ztravel_d query ZI_TravelDraftQuery\nlock master\ntotal etag LastChangedAt\nauthorization master ( instance )\n{\n  create; update; delete;\n  association _Booking { create; with draft; }\n  draft action Edit;\n  draft action Activate optimized;\n  draft action Discard;\n  draft action Resume;\n  draft determine action Prepare;\n}",""],
["RAP BDL: with privileged mode","abenbdl_privileged_mode.htm","rap",0,"BDEF Privileged Mode를 켜요. 이것이 있어야 소비자가 EML에 PRIVILEGED를 붙여 권한 검사를 건너뛰는 호출을 할 수 있어요. BDEF 종류마다 문법이 달라요.","\" managed / unmanaged\nmanaged implementation in class zbp_i_travel unique;\nstrict(2);\nwith privileged mode disabling zctx_travel;\n\ndefine authorization context zctx_travel\n{ 'Z_TRAVEL'; }\n\n\" 소비 쪽\nREAD ENTITIES OF zi_travel PRIVILEGED\n  ENTITY Travel ALL FIELDS WITH VALUE #( ( TravelId = gv_id ) )\n  RESULT DATA(gt_travel).","with privileged mode;만 쓰는 형태는 managed·unmanaged에서 Obsolete예요. with privileged mode disabling을 써요"],
["RAP BDL: foreign entity","abenbdl_foreign.htm","rap",0,"이 BO의 composition tree에 속하지 않은 다른 BO의 엔티티를 응답 구조(failed, reported 등)에 넣어요. 다른 BO를 호출해서 돌아온 메시지를 이 BO에서 받아 매핑할 수 있어요.","managed implementation in class zbp_i_travel unique;\nstrict(2);\nforeign entity ZI_Customer alias Customer;\n\ndefine behavior for ZI_Travel alias Travel\n...",""],
["RAP BDL: define behavior for","abenbdl_define_beh.htm","rap",0,"엔티티 하나의 동작 정의를 시작해요. 루트 엔티티의 정의는 반드시 있어야 하고, 자식은 선택이에요. 정의가 없는 엔티티는 트랜잭션 성격이 없어서 RAP에서 바꿀 수 없어요. 뒤에 특성들이 오고 { } 안에 본문이 와요.","define behavior for ZI_Travel alias Travel\nimplementation in class zbp_i_travel unique\npersistent table ztravel\nlock master\netag master LastChangedAt\nauthorization master ( instance )\n{\n  create; update; delete;\n  association _Booking { create; }\n}\n\ndefine behavior for ZI_Booking alias Booking\npersistent table zbooking\n( lock, authorization, etag ) dependent by _Travel\n{\n  update; delete;\n  association _Travel;\n  field ( readonly ) TravelId, BookingId;\n}",""],
["RAP BDL: with additional save / with unmanaged save","abenbdl_saving.htm","rap",0,"managed BO의 기본 저장 순서를 넓히거나(additional save) 끄고 직접 저장(unmanaged save)하게 하는 저장 옵션이에요. 둘 다 Behavior Pool의 세이버 클래스에서 save_modified를 다시 구현해야 해요.","\" 헤더에: BO 전체\nmanaged with additional save with full data\n  implementation in class zbp_i_travel unique;\n\n\" 엔티티 특성으로: 엔티티별\ndefine behavior for ZI_Travel alias Travel\nwith unmanaged save and cleanup\nlock master\n...",""],
["RAP BDL: etag (etag master, total etag)","abenbdl_etag.htm","rap",0,"Optimistic concurrency control용 ETag 필드를 정해요. 변경 요청 때 소비자가 보낸 ETag 값과 지금 값이 같을 때만 변경을 받아들여서, 여러 사용자가 같은 데이터를 고칠 때 덮어쓰기를 막아요. total etag는 draft BO에서 active ↔ draft 전환을 관리해요.","define behavior for ZI_Travel alias Travel\npersistent table ztravel\ndraft table ztravel_d\nlock master\ntotal etag LastChangedAt         \" lock master 바로 뒤\netag master LocalLastChangedAt\n...\ndefine behavior for ZI_Booking alias Booking\netag dependent by _Travel\n...",""],
["RAP BDL: lock master / lock dependent","abenbdl_locking.htm","rap",0,"Pessimistic concurrency control(잠금)을 정해요. 한 인스턴스에 잠금을 걸면 그 lock master와 딸린 lock dependent 인스턴스가 모두, 즉 BO 인스턴스 전체가 다른 사용자에게 잠겨요. 지금은 루트 엔티티만 lock master가 될 수 있어요.","define behavior for ZI_Travel alias Travel\nlock master                 \" managed: 프레임워크가 잠금\n...\n{\n  action ( lock : none ) showSummary result [1] $self;\n}\n\ndefine behavior for ZI_Booking alias Booking\nlock dependent by _Travel\n{\n  association _Travel;\n}",""],
["RAP BDL: authorization master / dependent","abenbdl_authorization.htm","rap",0,"권한 검사 방식을 엔티티 특성으로 정해요. global(인스턴스와 상관없는 검사, 예: 사용자 역할), instance(인스턴스 상태에 따른 검사), 둘 다를 고를 수 있고 Behavior Pool의 권한 핸들러 메서드에 구현해요. 지금은 루트 엔티티만 authorization master가 될 수 있어요.","define behavior for ZI_Travel alias Travel\nauthorization master ( global, instance )\n{\n  create; update; delete;\n  action ( authorization : update ) acceptTravel result [1] $self;\n}\ndefine behavior for ZI_Booking alias Booking\nauthorization dependent by _Travel\n{ update; delete; association _Travel; }",""],
["RAP BDL: early numbering / late numbering","abenbdl_early_numb.htm","rap",0,"PK 필드 값을 Behavior Pool 코드로 채우는 방법이에요. early numbering은 CREATE 요청 직후 FOR NUMBERING 핸들러 메서드에서, late numbering은 DB에 저장하기 직전 세이버 메서드 adjust_numbers에서 최종 키를 매겨요(빈 번호 없이).","define behavior for ZI_Travel alias Travel\npersistent table ztravel\nlock master\nearly numbering\nauthorization master ( global )\n{\n  create;\n  field ( readonly ) TravelId;   \" 키는 readonly\n}\n\n\" Behavior Pool (핸들러 클래스)\nMETHOD earlynumbering_create.\n  SELECT SINGLE FROM ztravel FIELDS MAX( travel_id ) INTO @DATA(lv_max).\n  LOOP AT entities INTO DATA(ls_ent).\n    lv_max += 1.\n    APPEND VALUE #( %cid = ls_ent-%cid TravelId = lv_max ) TO mapped-travel.\n  ENDLOOP.\nENDMETHOD.",""]
);

Object.assign(DETAIL, {
"RAP BDL: managed / unmanaged (Implementation Type)": {
  lvl: "심화", pre: [],
  p: ["BDEF 헤더는 BO 전체에 대한 속성을 정해요. 구현 타입만 필수이고 나머지는 선택이에요. 헤더 뒤에는 define behavior for로 시작하는 엔티티 동작 정의나 define [own] authorization context로 시작하는 권한 컨텍스트가 와요."],
  g: [
    ["구현 타입", [
      ["managed", "transactional buffer와 표준 동작을 managed RAP BO provider가 처리. 처음부터 새로 만드는 개발(greenfield)에 추천", "managed;"],
      ["unmanaged", "transactional buffer와 표준 동작을 Behavior Pool에서 직접 구현. 기존 로직을 재사용하는 개발(brownfield)에 추천", "unmanaged implementation in class ... unique;"],
      ["projection", "managed/unmanaged BO의 직접 projection. 동작·특성의 부분 집합을 서비스별로 노출", "projection;"],
      ["abstract", "deep 액션·함수 파라미터 타입용. association, 타입 매핑 등 일부만. 트랜잭션 동작 없어요.", "abstract;"],
      ["interface", "안정적인 소비용 BO 인터페이스. 보통 Released API", "interface;"]
    ], ["타입", "설명", "예"]],
    ["헤더에 쓸 수 있는 것", [
      ["implementation_type [saving options]", "구현 타입(필수)과 저장 옵션(managed만)", "managed with additional save"],
      ["implementation in class ClassName unique", "Behavior Pool. managed에서는 비관리 부분이 있을 때만", ""],
      ["strict[(version)];", "BDEF Strict Mode", "strict(2);"],
      ["extensible;", "BDEF 확장 허용", ""],
      ["with draft;", "Draft 처리", ""],
      ["with privileged mode disabling ContextName;", "Privileged Mode", ""]
    ], ["요소", "의미", "예"]]
  ],
  n: [
    "implementation managed처럼 implementation을 앞에 붙이는 표기는 Obsolete예요. Strict Mode에서는 구문 오류예요.",
    "나머지 옵션과 주의는 [[RAP BDL: managed / unmanaged (Implementation Type), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenbdl_bdef_header.htm"
  ]
},
"RAP BDL: implementation in class ... unique": {
  lvl: "심화", pre: [],
  g: [
    ["BO 종류별 Behavior Pool 필요 여부", [
      ["managed", "필요 없을 수도 있어요. 표준 동작과 association 동작은 구현 없이 동작해요. 비표준 동작, validation 등 provider가 처리 못 하는 요소가 있으면 필요", ""],
      ["unmanaged", "늘 필요", ""],
      ["projection", "재사용한 기능은 구현 불필요(기반 BO 구현 재사용). 새 액션·함수를 정의하면 필요", ""]
    ], ["BO 종류", "규칙", "비고"]],
    ["지정 위치", [
      ["헤더", "자기 구현 클래스가 없는 모든 엔티티의 구현을 한 클래스에", "managed implementation in class zbp_i_travel unique;"],
      ["엔티티 동작 정의", "엔티티(노드)마다 따로. 헤더 클래스는 나머지 엔티티에 적용", "define behavior for ZI_Booking implementation in class zbp_i_booking unique"],
      ["구현 그룹", "본문의 group마다 클래스. 이때 엔티티에는 클래스를 쓰면 안 되고 헤더 클래스는 가능해요.", "group g1 implementation in class zbp_travel_g1 unique { ... }"]
    ], ["위치", "효과", "예"]]
  ],
  n: [
    "엔티티나 그룹의 동작은 지정한 Behavior Pool에서만 구현할 수 있어요. 다른 클래스에서 구현하면 오류예요.",
    "Strict Mode에서는 구현이 필요한 동작이 하나라도 있으면 Behavior Pool 지정이 필수이고(표준 CRUD만 있는 managed는 예외) unique도 빠지면 구문 오류예요.",
    "Behavior Pool 자체는 [[RAP: ABAP Behavior Pool (CLASS ... FOR BEHAVIOR OF)]]에서 봐요."
  ]
},
"RAP BDL: strict, strict(2)": {
  lvl: "심화", pre: [],
  g: [
    ["버전", [
      ["strict", "Strict Mode 버전 1", "strict;"],
      ["strict(2)", "버전 1 검사 전부 + 추가 검사(주로 RAP BO 계약). 평소 경고였던 옛 문법이 오류가 되고, 계약 위반은 실패한 assertion 대신 런타임 오류가 돼요. C0 계약(extend)으로 릴리스하려면 필수예요.", "strict(2);"]
    ], ["문법", "의미", "예"]],
    ["Strict Mode가 강제하는 것 (예)", [
      ["lock master / lock dependent", "unmanaged에서도 모든 엔티티에 필수예요.", ""],
      ["authorization master / dependent", "모든 엔티티에 필수예요.", ""],
      ["to-parent association", "자식 엔티티는 association _parent;를 명시", ""],
      ["ON 조건에 쓰인 키 필드", "readonly로 지정", "field ( readonly ) TravelId;"],
      ["composition tree의 동작 정의", "빈틈 금지(루트와 손자만 정의하고 자식 생략 금지)", ""],
      ["implementation in class", "구현 필요 요소가 있으면 필수, unique 필수예요.", ""]
    ], ["규칙", "내용", "예"]],
    ["쓸 수 있는 BDEF", [
      ["managed, unmanaged, projection, abstract", "가능. projection은 기반 BDEF도 같은 버전의 Strict Mode여야 해요", ""],
      ["interface", "Strict Mode 없어요.", ""]
    ], ["종류", "규칙", "비고"]]
  ],
  n: [
    "가장 최신 버전을 쓰는 것을 추천해요. extensible을 쓰거나 BDEF를 Released API로 내보낼 때는 Strict Mode가 필수예요.",
    "Strict Mode 구현은 RAP 프레임워크가 해요. Behavior Pool 구현은 필요 없어요.",
    "추가 요구사항 전체 목록은 원문이 RAP 개발 가이드로 넘겨요."
  ],
  chk: [
    "Strict Mode 버전별 전체 규칙 목록은 키워드 문서에 없고 RAP 개발 가이드(Strict Mode - Implementation Requirements)에 있어요. 위 표는 원문 예제에 나온 규칙만 모은 것이에요."
  ],
  src: [
    "abenbdl_strict_1.htm",
    "abenbdl_strict_2.htm"
  ]
},
"RAP BDL: with draft": {
  lvl: "심화", pre: [],
  p: ["with draft는 헤더에 써서 BO 전체를 draft 가능하게 해요. 엔티티 하나만 draft로 만들 수는 없어요. draft 데이터를 draft table에 쓰는 일은 모든 경우에 RAP transactional engine이 맡고, 개발자는 필요한 곳에서만 구현 출구(예: draft determine action Prepare)를 구현해요.", "draft table은 CDS 엔티티에서 만든 DDIC DB 테이블에 기술 정보용 draft admin include(\"%admin\" : include sych_bdl_draft_admin_inc)를 붙인 것이에요. draft가 켜지면 BDEF 편집기의 quick fix로 자동 생성할 수 있어요.", "query DraftQueryView를 붙이면 draft 데이터에 DCL(CDS 접근 제어)로 읽기 제한을 걸 수 있어요. 활성 테이블용 CDS view의 DCL은 draft 데이터에 적용되지 않기 때문이에요. draft query view는 draft table을 FROM에 쓰고 관리 필드까지 draft table의 모든 필드를 담은 CDS view entity(또는 Obsolete DDIC-based view)여야 해요(아니면 경고)."],
  g: [
    ["함께 필요한 요소", [
      ["draft table DraftTableName", "draft 인스턴스를 저장할 DB 테이블. draft BO에서 필수예요.", "draft table ztravel_d"],
      ["query DraftQueryView", "draft 데이터 읽기 제한(DCL). 선택. C0 계약으로 확장용 릴리스할 때만 필수예요.", "draft table ztravel_d query ZI_TravelD_Q"],
      ["total etag Field", "active와 draft 버전 사이의 변경 표시. draft BO에서 필수예요.", "total etag LastChangedAt"],
      ["draft action", "Edit, Activate, Discard, Resume, Prepare. 암묵적으로 있지만 명시 가능해요.", "draft action Edit;"],
      ["draft-enabled association", "active 인스턴스에서 따라가면 active, draft에서 따라가면 draft 데이터. 필수예요.", "association _Booking { create; with draft; }"]
    ], ["요소", "역할", "예"]],
    ["unmanaged BO의 제한", [
      ["late numbering", "Draft와 함께 지원 안 돼요.", ""],
      ["binding 조건에 NOT이 있는 association", "draft-enabled로 만들 수 없어요.", ""],
      ["draft 인스턴스에 instance factory action", "실행 불가", ""],
      ["draft 인스턴스에 자식 직접 create", "BDL 구문 오류는 없지만 런타임에 short dump", ""]
    ], ["대상", "제한", "비고"]],
    ["draft table 주의", [
      ["late numbering + draft", "draft table에 raw(16) 키 필드 DRAFTUUID가 더 필요", ""],
      ["ABAP SQL·AMDP 접근", "기술적으로 되지만 추천하지 않아요. draft 메타데이터가 갱신되지 않아요. EML로 접근", ""],
      ["Native SQL", "추천하지 않아요", ""],
      ["projection, interface BDEF", "draft table과 query는 기반 BDEF에서 자동 상속(use draft). query 문법은 쓸 수 없어요", ""]
    ], ["상황", "규칙", "비고"]]
  ],
  n: [
    "Edit을 암묵적으로 켜면 instance feature control이 자동으로 붙어 Behavior Pool 구현이 필요해요. 명시적으로 draft action Edit;을 쓰면 feature control 없이 쓸 수 있어요.",
    "draft 액션 자세히는 [[RAP BDL: draft action (Edit, Activate, Discard, Resume, Prepare)]]에서 봐요."
  ],
  src: [
    "abenbdl_draft_table.htm",
    "abenbdl_draft_query_view.htm"
  ]
},
"RAP BDL: with privileged mode": {
  lvl: "심화", pre: [],
  g: [
    ["문법 (BDEF 종류별)", [
      ["with privileged mode disabling ContextName", "managed, unmanaged. PRIVILEGED EML 호출 때 같은 BDEF에 정의한 권한 컨텍스트(for disable) ContextName을 자동으로 끄기. 컨텍스트는 하나만", "with privileged mode disabling zctx_travel;"],
      ["with privileged mode disabling base context [and ContextName]", "projection. 기반 BO의 컨텍스트(와 자기 컨텍스트)를 끄기", ""],
      ["with privileged mode", "interface BDEF", "with privileged mode;"]
    ], ["문법", "의미", "예"]],
    ["동작", [
      ["효과", "EML 문장 둘레에 AUTHORITY-CHECK DISABLE BEGIN CONTEXT ...~privileged ... END를 쓴 것처럼 동작. 권한 객체 검사를 건너뛰어요", ""],
      ["빈 컨텍스트", "권한 객체 대신 CDS 접근 제어 등으로 보호할 때 define authorization context Empty { }를 지정", ""],
      ["빈 컨텍스트 + managed", "프레임워크가 CDS 접근 제어 같은 다른 권한은 암묵적으로 계속 검사", ""],
      ["빈 컨텍스트 + unmanaged", "핸들러 메서드에서 privileged 접근 처리 규칙을 직접 정의", ""]
    ], ["항목", "내용", "비고"]]
  ],
  n: [
    "Behavior Pool 구현은 필요 없어요.",
    "for disable ( read | modify )로 핸들러 메서드 종류에 직접 등록한 컨텍스트는 그 핸들러 안에서만 켜지고, privileged mode disabling의 컨텍스트는 EML 문장 둘레 전체(프레임워크가 먼저 부르는 다른 핸들러 포함)에서 켜져요([[RAP BDL: define authorization context]]).",
    "EML 쪽 문법은 [[RAP: EML 공통 요소 (PRIVILEGED, fields_tab, RESULT, 응답)]]에서 봐요."
  ]
},
"RAP BDL: foreign entity": {
  lvl: "심화", pre: [],
  g: [
    ["규칙", [
      ["foreign entity Name [alias Alias];", "헤더에 써요. 이 BO의 모든 노드 응답 구조에 들어가요. alias는 30자까지", ""],
      ["여러 개", "가능", ""],
      ["포함 범위", "지정한 엔티티만(다른 BO 전체가 아님)", ""],
      ["메시지 매핑", "저장 순서(save sequence) 중에 매핑. 세이버 메서드 map_messages 재구현은 선택", ""],
      ["cross-BO association의 대상", "자동으로 foreign entity가 돼요. without response로 끌 수 있어요", ""],
      ["쓸 수 있는 BDEF", "managed, unmanaged, projection, interface", ""]
    ]]
  ],
  n: [
    "예: 이 BO의 determination이 다른 BO의 동작을 부르고 그 BO가 메시지를 돌려줄 때, 다른 BO 엔티티를 foreign entity로 등록해 두면 메시지를 받아 바꿀 수 있어요."
  ]
},
"RAP BDL: define behavior for": {
  lvl: "심화", pre: [],
  p: ["엔티티 동작 정의는 define behavior for 엔티티 [alias 별칭] [external 외부이름] [implementation in class ... unique] + 특성 + { 본문 }으로 이루어져요.", "managed BO의 루트 엔티티는 CDS view entity(또는 Obsolete DDIC-based view)이고, unmanaged BO는 custom entity도 될 수 있어요(custom entity는 RAP unmanaged query의 데이터 모델).", "특성(characteristics)은 엔티티마다 따로 정해요. 어떤 것은 필수이고 어떤 것은 선택이며, 순서가 중요한 것도 있어요(예: total etag는 lock master 바로 뒤). 각 특성은 한 번만 쓸 수 있어요."],
  g: [
    ["이름 관련 옵션", [
      ["alias AliasName", "30자까지. ABAP Dictionary에서 전역 유일할 필요가 없어 읽기 쉬운 이름. Behavior Pool 메서드 문법과 derived type에 보여요", "alias Travel"],
      ["external ExternalName", "OData 메타데이터에 노출되는 이름. ABAP은 몰라요. alias보다 길어도 돼요", "external TravelHeader"],
      ["implementation in class ... unique", "이 엔티티 전용 Behavior Pool", ""]
    ], ["옵션", "의미", "예"]],
    ["엔티티 특성", [
      ["persistent table TableName", "managed만, 필수. 변경을 저장할 DDIC DB 테이블. unmanaged save면 쓰면 안 돼요.", "persistent table ztravel"],
      ["draft table ... [query ...]", "with draft일 때 필수예요.", "RAP BDL: with draft 참고"],
      ["with additional|unmanaged save ...", "저장 옵션(managed만)", ""],
      ["etag master|dependent, total etag", "낙관적 동시성 제어", ""],
      ["lock master|dependent", "비관적 동시성 제어(잠금)", ""],
      ["authorization master|dependent", "권한 검사", ""]
    ], ["특성", "의미", "예"]],
    ["persistent table 요구 사항", [
      ["ETag 필드", "테이블에 상태를 나타내는 필드(타임스탬프 등) 필요. CDS에 @Semantics.systemDateTime.localInstanceLastChangedAt: true면 프레임워크가 자동 갱신", ""],
      ["total ETag 필드", "draft BO의 lock master에 필요. ETag master와 다른 필드. @Semantics.systemDateTime.lastChangedAt이면 자동 갱신", ""],
      ["raw(16) UUID 키", "numbering : managed로 프레임워크가 채울 수 있어요", ""],
      ["UUID 키를 쓸 때", "모든 엔티티에 UUID 키 필드, 자식에 부모 UUID 필드, lock master와 직접 부모-자식이 아닌 엔티티에 lock master UUID 필드", ""],
      ["필드 이름이 다를 때", "CDS 필드와 테이블 필드 이름이 다르면 본문에 mapping for 필요", ""]
    ], ["항목", "규칙", "비고"]]
  ],
  n: [
    "Strict Mode에서는 composition tree의 동작 정의에 빈틈이 있으면 안 돼요.",
    "managed BO에서는 DB 쓰기(DB LUW, COMMIT ENTITIES, ABAP SQL)를 프레임워크가 처리해요. projection BO는 persistent table을 자동으로 물려받아요.",
    "본문은 [[RAP BDL: Standard Operation (create, update, delete)]], [[RAP BDL: field (필드 특성)]]에서 봐요.",
    "나머지 옵션과 주의는 [[RAP BDL: define behavior for, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenbdl_character.htm",
    "abenbdl_persistent_table.htm",
    "abenbdl_short_syntax.htm"
  ]
},
"RAP BDL: with additional save / with unmanaged save": {
  lvl: "심화", pre: [],
  g: [
    ["문법", [
      ["with additional save", "기본(managed) 저장에 단계를 더해요(변경 문서, 애플리케이션 로그 등). 세이버 클래스 구현 필요", "managed with additional save"],
      ["with unmanaged save", "managed 저장을 막고 직접 저장 전략 구현. persistent table을 쓸 수 없어요", "with unmanaged save"],
      ["... and cleanup", "세이버 메서드 cleanup도 재정의해야 해요", "with additional save and cleanup"],
      ["... with full data", "save_modified에 바뀐 필드만이 아니라 %data의 모든 필드 값을 넘겨요", "with additional save with full data"]
    ], ["문법", "의미", "예"]],
    ["지정 위치", [
      ["헤더(managed 바로 뒤)", "모든 엔티티에 적용", "managed with additional save implementation in class ...;"],
      ["엔티티 특성", "엔티티마다 따로", ""]
    ], ["위치", "효과", "예"]]
  ],
  n: [
    "managed BO에서만 쓸 수 있어요. 두 옵션 모두 세이버 메서드 [[RAP: 세이버 메서드 (finalize, check_before_save, adjust_numbers, save, cleanup)]]의 save_modified 재구현이 필요해요.",
    "기본으로는 save_modified에 키 필드와 바뀐 필드 값만 넘어가요. with full data를 써도 %control은 여전히 바뀐 필드만 표시돼요. 모든 필드가 필요할 때 따로 READ를 하지 않아도 돼서 편해요."
  ]
},
"RAP BDL: etag (etag master, total etag)": {
  lvl: "심화", pre: [],
  g: [
    ["문법", [
      ["etag master MasterField", "이 엔티티가 자기 ETag 필드를 가져요(active 데이터용)", "etag master LocalLastChangedAt"],
      ["etag dependent by _Assoc", "다른 엔티티(association 대상)의 ETag 필드를 써요", "etag dependent by _Travel"],
      ["total etag TotalEtagField", "draft BO 전용(추천). active ↔ draft 전환 관리. lock master 바로 뒤에", "total etag LastChangedAt"],
      ["use etag", "projection·interface BDEF에서 재사용", ""]
    ], ["문법", "의미", "예"]],
    ["managed provider가 ETag를 처리하는 조건", [
      ["ETag 필드 갱신", "엔티티 인스턴스가 바뀔 때마다 ETag 필드가 확실히 갱신돼야 해요", ""],
      ["ETag master 필드 읽기", "ETag를 쓰는 모든 엔티티에서 master 필드를 읽을 수 있어야 해요", ""]
    ], ["조건", "내용", "비고"]]
  ],
  n: [
    "ETag 필드로는 타임스탬프, 해시 값 같이 데이터 버전을 정확히 나타내는 값을 써요.",
    "draft BO에서는 total etag와 etag master/dependent를 같이 쓰는 것을 추천하고, 목적이 달라서 서로 다른 필드를 써야 해요.",
    "RAP 프레임워크는 ETag·total ETag용 재사용 Data Element를 제공해요."
  ]
},
"RAP BDL: lock master / lock dependent": {
  lvl: "심화", pre: ["SAP 잠금 (ENQUEUE / DEQUEUE)"],
  g: [
    ["문법", [
      ["lock master", "이 엔티티가 잠금 주인. 지금은 루트만. managed는 프레임워크가 구현", "lock master"],
      ["lock master unmanaged", "managed BO에서도 잠금을 핸들러 FOR LOCK에 직접 구현", "lock master unmanaged"],
      ["lock dependent by _Assoc", "잠금 요청을 lock master에 넘겨요. 본문에 association _Assoc { }를 명시하고 CDS에도 있어야 해요", "lock dependent by _Travel"],
      ["lock : none", "액션에 붙여 그 액션 실행 때 잠금을 걸지 않아요", "action ( lock : none ) calc;"]
    ], ["문법", "의미", "예"]],
    ["잠금이 암묵적으로 걸리는 동작", [
      ["update, delete, create by association, action", "실행하는 동안 잠금", ""],
      ["create (managed)", "새 키 값을 전역 잠금 테이블에 써서 유일성 검사(프레임워크가 자동)", ""],
      ["create (unmanaged)", "자동 유일성 검사 없음, 잠금 테이블에 쓰지 않아요.", ""]
    ], ["동작", "잠금", "비고"]],
    ["BO 종류별", [
      ["managed", "모든 엔티티가 lock master나 lock dependent여야 해요. 프레임워크가 처리", ""],
      ["unmanaged", "추천(Strict Mode에서는 필수). lock master의 FOR LOCK을 직접 구현(예: DDIC 잠금 객체)", ""],
      ["draft", "active 인스턴스에 draft가 생기면 배타 잠금. 세션이 끝나도 설정한 시간 동안 유지되고, 지나면 optimistic lock 단계(active가 안 바뀌면 draft 재개 가능)", ""],
      ["projection", "기반 BO의 잠금을 자동 재사용", ""]
    ], ["BO", "규칙", "비고"]]
  ],
  n: [
    "draft action Resume은 잠금 시간이 지난 draft를 재개할 때 persistent table 쪽 잠금을 다시 걸어요.",
    "EML [[RAP: SET LOCKS]]로 직접 잠글 수 있어요. 잠금은 전역 잠금 테이블에 있고 SM12로 관리해요([[SAP 잠금 (ENQUEUE / DEQUEUE)]])."
  ]
},
"RAP BDL: authorization master / dependent": {
  lvl: "심화", pre: ["AUTHORITY-CHECK"],
  p: ["authorization dependent 엔티티라도 그 엔티티의 액션, create가 가능한 cross-BO association, to-child가 아닌 create 가능 association은 그 엔티티의 Behavior Pool에 권한 메서드를 따로 구현해야 해요.", "authorization master가 부모가 아니면 본문에 association _AssocToAuthMaster { }를 명시해야 해요. 루트가 master면 동작이 있는 자식은 모두 dependent로 두는 것을 추천해요."],
  g: [
    ["엔티티 특성", [
      ["authorization master ( global )", "인스턴스와 무관한 검사(예: 사용자 역할). create, create by association, update, delete, static·instance action에 적용. 핸들러 FOR GLOBAL AUTHORIZATION", ""],
      ["authorization master ( instance )", "인스턴스 상태에 따른 검사. create by association, update, delete, instance action. 핸들러 FOR INSTANCE AUTHORIZATION", ""],
      ["authorization master ( global, instance )", "둘 다. 인스턴스 기반 동작은 두 검사를 다 거쳐요(실행 시점이 달라요). 두 핸들러 모두 구현", ""],
      ["authorization dependent by _Assoc", "변경 요청을 master에 넘겨요. update, delete, create by association은 master의 update 권한으로 검사", "authorization dependent by _Travel"]
    ], ["문법", "의미", "비고"]],
    ["동작에 붙이는 추가 옵션", [
      ["authorization : none", "그 동작은 권한 검사 제외", "action ( authorization : none ) ..."],
      ["authorization : update", "update와 같은 권한 검사를 써요", ""],
      ["authorization : global", "master 설정 대신 global 검사", ""],
      ["authorization : instance", "master 설정 대신 instance 검사", ""]
    ], ["옵션", "의미", "예"]],
    ["BO 종류별", [
      ["managed", "루트가 authorization master면 프레임워크가 모든 동작을 검사", ""],
      ["unmanaged", "global이면 프레임워크가 검사. instance는 non-draft에서 프레임워크가 instance 권한 메서드를 부르지 않아요. 각 modify 메서드에서 직접 검사(UI에서는 consumer hint에만 영향)", ""],
      ["draft", "draft 인스턴스의 표준 동작마다 검사. Resume과 Edit은 create 권한으로 검사. Activate, Discard, Prepare는 권한 메서드 호출 안 함 → 활성화를 막으려면 validation에 구현", ""],
      ["projection", "기반 BO 권한 자동 상속. 새 액션·함수에는 새 권한 정의 가능해요.", ""]
    ], ["BO", "규칙", "비고"]]
  ],
  n: [
    "권한 검사 구현은 보통 권한 객체와 [[AUTHORITY-CHECK]]로 해요. 핸들러는 [[RAP: 권한·기능 핸들러 (FOR AUTHORIZATION, FOR FEATURES)]]에서 봐요."
  ]
},
"RAP BDL: early numbering / late numbering": {
  lvl: "심화", pre: [],
  g: [
    ["채번 방법 비교", [
      ["early numbering", "unmanaged early numbering. CREATE 직후 transactional buffer에 키가 있어요. 핸들러 FOR NUMBERING에 구현. 키 필드는 readonly", "managed BO, unmanaged+draft BO"],
      ["late numbering", "internal late numbering. DB 저장 직전 세이버 adjust_numbers에서 최종 키. 빈 번호 없는 유일 키", "managed, unmanaged, 둘 다 draft 포함"],
      ["field ( numbering : managed )", "UUID 키를 프레임워크가 자동으로 채움(managed early numbering)", "RAP BDL: field (필드 특성) 참고"]
    ], ["방법", "동작", "쓸 수 있는 곳"]],
    ["규칙", [
      ["엔티티별", "엔티티 특성으로 엔티티마다 따로 정해요. 엔티티마다 다른 방법 가능해요.", ""],
      ["late numbering 상속", "부모가 late numbering이면 바로 아래 자식도 late numbering", ""],
      ["late numbering + draft", "draft table에 raw(16) 키 필드 DRAFTUUID 필요", ""],
      ["projection, interface", "기반 BDEF에서 자동 재사용", ""]
    ], ["항목", "규칙", "비고"]]
  ],
  n: [
    "late numbering에서 저장 전까지는 임시 키(%pid 또는 %tmp)로 인스턴스를 가리키고, adjust_numbers가 mapped에 최종 키를 돌려줘요([[RAP: 키 성분 (%key, %tky, %pky, %pid, %tmp, %is_draft)]]).",
    "unmanaged BO에서는 late numbering과 draft를 함께 쓸 수 없다고 with draft 원문에 적혀 있지만, late numbering 원문의 사용 가능 목록에는 'unmanaged and draft-enabled'가 있어요."
  ],
  chk: [
    "unmanaged + draft + late numbering 지원 여부가 원문 두 페이지에서 서로 달라 보여요(with draft: 지원 안 함, late numbering: 사용 가능 목록에 있음). 실제 시스템 릴리스에서 확인이 필요해요."
  ],
  src: [
    "abenbdl_late_numbering.htm"
  ]
}
});
