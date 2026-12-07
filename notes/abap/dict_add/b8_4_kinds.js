// ===== 원본 전체 묶음 8: RAP 비즈니스 오브젝트 (4) Interface·Projection·Abstract BDEF, BDEF 확장 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["RAP BDL: interface (Interface BDEF)","abenbdl_rap_bo_interface.htm","rap",0,"RAP BO interface는 안정적인 소비를 위한 BO 인터페이스예요. CDS transactional interface + interface BDEF로 이루어지고, 보통 C1 계약의 Released API로 내보내요. 런타임 핸들러가 없어서 기반 BO의 동작을 use로 재사용만 하고, ABAP EML로만 소비할 수 있어요(직접 Business Service로 노출 불가).","interface;\nuse draft;\nwith privileged mode;\n\ndefine behavior for ZI_TravelTP alias Travel\nuse etag\n{\n  use create; use update; use delete;\n  use association _Booking { create; with draft; }\n  use action acceptTravel;\n  use action Edit; use action Activate; use action Discard;\n  use action Resume; use action Prepare;\n  field ( suppress ) InternalNote;\n}",""],
["RAP BDL: projection (Projection BDEF)","abenbdl_projection_bo.htm","rap",0,"projection BDEF는 managed·unmanaged BO(또는 BO interface) 위에 CDS projection view와 함께 만드는 서비스별 동작 정의예요. 기반 동작의 부분 집합을 use로 노출하고, 새 액션·함수, 필드 특성, augment, 타입 매핑을 더할 수 있어요.","projection implementation in class zbp_c_travel unique;\nstrict(2);\nuse draft;\nuse side effects;\n\ndefine behavior for ZC_Travel alias Travel\nuse etag\nauthorization ( global )\n{\n  use create ( augment, precheck );\n  use update; use delete;\n  use association _Booking { create; with draft; }\n  use action acceptTravel;\n  use action Edit; use action Activate; use action Discard;\n  use action Resume; use action Prepare;\n  action showPrintPreview result [1] $self;   \" 새 액션\n  field ( readonly ) TotalPrice;\n}",""],
["RAP BDL: use (재사용)","abenbdl_use_projection.htm","rap",0,"projection·interface BDEF에서 기반 BDEF의 동작과 특성(표준 동작, association, action, function, etag, draft, event, side effects)을 재사용해요. 자동 상속이 없어서 쓰지 않은 것은 projection에 없어요. 구현은 기반 BO 것이 쓰여요.","{\n  use create ( augment );\n  use update ( precheck );\n  use association _Booking { create; with draft; }\n  use action acceptTravel as accept external 'AcceptTravel';\n  use function getTotalPrice;\n  use action calcStats deep result ZA_StatsLight;   \" 파라미터 재정의\n}",""],
["RAP BDL: augment (Projection BDEF)","abenbdl_augment_projection.htm","rap",0,"projection 층에서 들어오는 create, update, create by association 요청이 기반 BO에 가기 전에 데이터를 더하거나 바꿔요(operation augmentation). field(modify)로 projection의 virtual element 같은 읽기 전용 필드도 트랜잭션 처리에 넣을 수 있어요. 핸들러 FOR MODIFY에 구현해요.","define behavior for ZC_Travel alias Travel\n{\n  use create ( augment );\n  use update ( augment );\n  field ( modify ) DescriptionLang;   \" LOCALIZED/VIRTUAL 필드\n}\n\n\" projection Behavior Pool\nMETHODS augment_create FOR MODIFY\n  IMPORTING entities FOR CREATE Travel.",""],
["RAP BDL: with managed instance filter","abenbdl_mngd_instance_check_proj.htm","rap",0,"projection·interface BDEF 헤더에 쓰면, EML이나 OData로 접근할 때 아래 CDS transactional query·interface의 WHERE 조건을 검사해요. 조건을 만족하지 않는 인스턴스는 핸들러에 가지 않고 FAILED로 돌아와요. 이 옵션이 없으면 WHERE는 무시돼요.","projection;\nstrict(2);\nwith managed instance filter;\n\ndefine behavior for ZC_OpenTravel alias Travel   \" WHERE Status = 'O'\n{\n  use update; use delete;\n}",""],
["RAP BDL: abstract (Abstract BDEF)","abenbdl_abstract.htm","rap",0,"abstract BDEF는 주로 deep 액션·함수 파라미터(와 이벤트 payload)용 타입을 만드는 BDEF예요. association, 필드 특성, 타입 매핑만 쓸 수 있고 트랜잭션 동작은 없어요. with hierarchy를 쓰면 루트부터 composition마다 성분이 있는 계층 derived type이 만들어져요.","abstract;\nstrict(2);\nwith hierarchy;\n\ndefine behavior for ZA_TravelTree alias Travel with control\n{\n  association _Booking;\n  field ( mandatory : execute ) CustomerId;\n  deep mapping for zs_travel_deep corresponding\n  { sub _Booking = bookings; }\n}\ndefine behavior for ZA_BookingTree alias Booking\n{ field ( suppress ) TravelId; }\nscalar entity ZA_NoteTree field Note;",""],
["RAP BDL: extensible (확장 허용)","abenbdl_extensible.htm","rap",0,"BDEF 확장(BDEF extension)을 허용해요. 헤더와 확장을 허용할 엔티티의 특성 두 곳에 써야 하고, Strict Mode가 필수예요. managed 헤더에서는 with validations on save 등으로 기존 엔티티에 더할 수 있는 요소를 따로 허락해요.","managed implementation in class zbp_i_travel unique;\nstrict(2);\nextensible\n{ with determinations on modify;\n  with determinations on save;\n  with validations on save;\n  with additional save; }\nwith draft;\ndefine behavior for ZI_Travel alias Travel\n...\nextensible\n{\n  mapping for ztravel corresponding extensible;\n  draft determine action Prepare extensible { }\n}",""],
["RAP BDL: extension (Base BDEF Extension)","abenbdl_extension_syntax.htm","rap",0,"managed·unmanaged BDEF를 별도 Repository 객체로 확장해요. 원래 BDEF에 더하기만 하고 바꾸거나 지울 수는 없어요. BDEF 하나에 확장 수 제한이 없고, 확장 자체는 다시 확장할 수 없어요. RAP BO interface를 통해 확장(using interface)하는 것을 강하게 추천해요.","extension using interface zi_traveltp\n  implementation in class zbp_x_travel unique;\n\nforeign entity ZI_ZZCustomer;\n\nextend behavior for Travel\n{\n  validation zz_validateRegion on save { field zz_region; }\n  field ( readonly ) zz_score;\n  action zz_recalcScore result [1] $self;\n}",""],
["RAP BDL: extend behavior for (Entity Behavior Extension)","abenbdl_extend_beh.htm","rap",0,"확장에서 기존 엔티티의 동작을 넓혀요. determination, validation, event, managed event, 필드 특성, action, function, determine action, association, type mapping을 더하고, extensible로 열린 determine action·Prepare·mapping을 넓힐 수 있어요.","extend behavior for Travel\nimplementation in class zbp_x_travel unique\nwith additional save with full data\n{\n  determination zz_setScore on modify { field zz_region; }\n  extend draft determine action Prepare\n  { validation zz_validateRegion; }\n  extend mapping for ztravel { zz_region = zzregion; }\n}",""],
["RAP BDL: define behavior for (Extension Node)","abenbdl_define_beh_extend.htm","rap",0,"RAP 데이터 모델 확장으로 더한 확장 노드에 동작을 정의해요. 기본 문법은 보통 엔티티와 같지만 lock·authorization·etag dependent에 by _assoc를 쓰지 않고, 대신 ancestor association으로 master까지의 경로를 알려 줘요.","define behavior for ZX_TravelNote alias Note\nusing ZX_TravelNoteTP\npersistent table zx_travel_note\n( lock, authorization ) dependent\netag master LastChangedAt\n{\n  update; delete;\n  association _Booking;\n  ancestor association _Travel;\n  field ( readonly ) TravelId, BookingId, NoteId;\n}",""],
["RAP BDL: extension for projection / extension for abstract","abenbdl_extension_for_projection.htm","rap",0,"projection BDEF와 abstract BDEF를 확장하는 문법이에요. projection 확장은 확장 필드의 필드 특성, 확장 동작의 use, 새 액션·함수, 확장 노드 projection을 더하고, abstract 확장은 노드·scalar entity·association·매핑을 더해요.","extension for projection;\nextend behavior for Travel\nauthorization ( global )\n{\n  field ( readonly : update ) zz_region;\n  use action zz_recalcScore;\n}\n\nextension for abstract;\nextend behavior for ZA_TravelTree\n{ association _zzNotes; }",""]
);

Object.assign(DETAIL, {
"RAP BDL: interface (Interface BDEF)": {
  src: ["abenbdl_bo_interface_header.htm", "abenbdl_define_beh_interface.htm", "abenbdl_body_interface.htm", "abenbdl_field_interface.htm"],
  p: [
    "RAP BO 하나에 interface가 여러 개 있을 수 있어요. interface BDEF는 늘 CDS transactional interface 위에 만들고([[CDS: Transactional Interface (PROVIDER CONTRACT TRANSACTIONAL_INTERFACE)]]), 그 위에 다시 projection 층(transactional query + projection BDEF)을 올릴 수 있어요. C0 계약으로 확장용 릴리스할 수도 있어요.",
    "헤더는 기반 BO의 요소를 투영만 하고 새로 정의할 수는 없어요. Behavior Pool(implementation in class)을 지정할 수 없고, Strict Mode는 명시할 수 없지만 strict 검사가 자동으로 적용돼요."
  ],
  g: [
    ["헤더", [
      ["interface;", "구현 타입(필수)", ""],
      ["extensible;", "확장 허용. 기반 BDEF에 extensible 엔티티가 하나 이상 있어야 해요. 헤더에만, 추가 옵션 없이", ""],
      ["with managed instance filter;", "transactional interface의 WHERE 검사", ""],
      ["use draft; / use side effects;", "기반 BO의 draft·side effects 재사용", ""],
      ["with privileged mode;", "기반 BO에 privileged mode가 있어야 해요", ""],
      ["foreign entity Name;", "응답 구조에 다른 BO 엔티티", ""]
    ], ["요소", "의미", "비고"]],
    ["엔티티 정의와 본문", [
      ["define behavior for Entity alias A", "alias를 안 쓰면 경고. 엔티티는 CDS transactional interface", ""],
      ["external Name", "위 projection 층에서 쓸 수 있는 긴 별칭", ""],
      ["use etag", "엔티티 특성은 이것 하나만", ""],
      ["use create, use action ...", "재사용할 동작·이벤트는 모두 use로 명시. precheck와 augment는 쓸 수 없어요", ""],
      ["필드 특성", "readonly, mandatory:create, readonly:update, suppress. 기반과 모순 금지. 조합은 mandatory:create, readonly:update만", "field ( suppress ) InternalNote;"]
    ], ["요소", "규칙", "예"]],
    ["자동으로 재사용(다시 정의 금지)", [
      ["권한 제어, persistent table, draft table, 저장 옵션", "기반 것", ""],
      ["잠금", "lock master/dependent 관계 상속. interface 인스턴스를 modify할 때마다 FOR LOCK 호출", ""],
      ["early numbering, late numbering", "기반 것", ""]
    ], ["항목", "동작", "비고"]]
  ],
  n: ["필드 특성 예: 기반이 mandatory:create면 interface가 readonly:update를 더할 수 있어요. 기반이 mandatory인데 interface가 readonly면 구문 오류예요.", "RAP BO 확장은 interface를 통해 하는 것을 추천해요([[RAP BDL: extension (Base BDEF Extension)]])."]
},
"RAP BDL: projection (Projection BDEF)": {
  src: ["abenbdl_bdef_projection_header.htm", "abenbdl_define_beh_projection.htm", "abenbdl_character_projection.htm", "abenbdl_body_projection.htm", "abenbdl_field_projection.htm", "abenbdl_nonstandard_projection.htm", "abenbdl_authorization_projection.htm"],
  p: [
    "projection BO를 만들려면 CDS 모델의 일부 또는 전체 노드에 projection view 층을 만들고, 루트 projection view에 projection BDEF를 만들어요([[CDS: DEFINE VIEW ENTITY AS PROJECTION ON (Transactional Query)]]). Business Service는 보통 이 projection을 노출해요.",
    "Behavior Pool은 필수가 아니에요. 재사용한 기능은 기반 BO 구현이 쓰이고, 새 액션·함수, augment, precheck가 있을 때만 필요해요."
  ],
  g: [
    ["헤더", [
      ["projection;", "구현 타입(필수). CDS projection view 위에", ""],
      ["implementation in class ... unique", "선택(새 액션·함수 등이 있으면 필요)", ""],
      ["strict[(version)];", "기반 BO에도 같은 버전이 있어야", ""],
      ["extensible;", "Strict Mode 필수, 추가 옵션 없이", ""],
      ["with managed instance filter; use draft; use side effects;", "WHERE 검사, draft·side effects 재사용", ""],
      ["with privileged mode disabling base context [and Ctx];", "privileged mode", ""],
      ["foreign entity, define [own] authorization context", "기반과 같은 문법", ""]
    ], ["요소", "의미", "비고"]],
    ["엔티티 특성", [
      ["use etag", "기반 ETag 재사용. 엔티티마다 명시해야 하고, 없으면 낙관적 동시성 제어가 사라져요", ""],
      ["extensible", "엔티티별 확장 허용", ""],
      ["authorization ( global | instance | global, instance )", "새 액션·함수용 권한. Strict Mode 필수. master/dependent 관계 없이 엔티티마다 선언", ""],
      ["자동 재사용", "persistent table, draft table, 저장 옵션, 잠금(FOR LOCK 호출), early·late numbering, 기반 권한", ""]
    ], ["특성", "규칙", "비고"]],
    ["본문", [
      ["필드 특성", "기반 것 자동 상속. 기반이 특성을 안 정한 필드에만 readonly, mandatory:create, readonly:update, suppress 추가. 조합은 mandatory:create, readonly:update만. numbering:managed는 새로 못 정해요", ""],
      ["field ( modify [, 특성] ) VirtualField", "virtual element, 경로 식 필드, LOCALIZED 필드(자동 readonly)를 augment로 트랜잭션 처리. mandatory, readonly, mandatory:create, features:instance 등 가능해요.", ""],
      ["use ...", "재사용할 동작은 모두 명시", "RAP BDL: use (재사용) 참고"],
      ["새 action / function", "기반과 같은 문법. 권한 옵션은 none, update(, global, instance). Behavior Pool 필요", ""],
      ["augment", "들어오는 요청 보강", ""],
      ["mapping for", "기반과 같음", ""]
    ], ["요소", "규칙", "비고"]],
    ["새 액션의 권한 옵션", [
      ["authorization : none", "검사 제외", ""],
      ["authorization : update", "기반 BDEF의 update 권한(기반의 global/instance 설정 그대로). projection 엔티티 특성에 authorization이 있어야", ""],
      ["authorization : global / instance", "엔티티 수준 설정을 대체. 엔티티 수준 설정이 없어도 돼요. 핸들러 FOR GLOBAL/INSTANCE AUTHORIZATION", ""]
    ], ["옵션", "의미", "비고"]]
  ],
  n: ["기반 동작의 권한 제어와 feature control은 use로 재사용할 때 자동으로 넘어와요."]
},
"RAP BDL: use (재사용)": {
  src: ["abenbdl_redefine_param.htm"],
  g: [
    ["use 대상", [
      ["use create | update [( augment, precheck )]", "표준 동작. augment·precheck는 projection만, Behavior Pool 필요", ""],
      ["use delete [( precheck )]", "삭제", ""],
      ["use association _A { create [( augment, precheck )]; with draft; }", "association 동작", ""],
      ["use action [( precheck )] A", "action, draft action, determine action. 권한·feature control 자동 전달", "use action Edit;"],
      ["use function F", "함수", ""],
      ["use draft", "draft 재사용(헤더). draft table, query, total etag는 자동. draft action은 projection에서 명시 추천(Strict Mode 필수), interface에서는 필수. association에 with draft", ""],
      ["use etag", "ETag 재사용(엔티티마다)", ""],
      ["use event E [as Alias]", "이벤트 재사용(interface만, projection은 불가)", ""],
      ["use side effects", "side effects 재사용(헤더)", ""]
    ], ["문법", "의미", "예"]],
    ["action·function 재사용 옵션", [
      ["as ProjName", "projection에서 새 별칭", ""],
      ["external 'Name'", "OData용 새 외부 이름(UI 어노테이션에서 이 이름 사용)", ""],
      ["result entity ProjResultEntity", "기반이 result entity를 쓰면 그 projection을 지정해야 해요(아니면 서비스에서 빠질 수 있어요)", ""],
      ["result external 'Name'", "결과 엔티티의 새 외부 이름", ""],
      ["RedefinedParameter", "deep parameter / deep result 재정의", ""]
    ], ["옵션", "의미", "비고"]],
    ["파라미터 재정의 규칙", [
      ["전제", "기반의 파라미터가 abstract BDEF를 쓴 deep 파라미터여야", ""],
      ["재정의 타입", "계층이 있는 abstract BDEF. 기반 타입의 부분 집합(성분이 적어도 되고 각 성분은 호환·변환 가능)", ""],
      ["type mapping", "기반 파라미터의 abstract BDEF로 매핑 정의 필수(성분 이름이 달라도 돼요)", ""],
      ["mandatory:execute 필드", "재정의 타입과 매핑에 반드시 포함", ""],
      ["대상", "action·function의 입력/출력, business event의 payload", ""]
    ], ["항목", "규칙", "비고"]]
  ],
  n: ["재정의하지 않으면 기반 파라미터를 그대로 써요.", "projection BDEF에서도 ETag 필드 값은 modify 때마다 갱신되지만, use etag가 없으면 소비자의 ETag 비교가 이루어지지 않아요."],
  chk: ["use etag가 없을 때의 정확한 동작은 원문 힌트 끝부분을 다 읽지 못했어요. 확인이 필요해요."]
},
"RAP BDL: augment (Projection BDEF)": {
  g: [["augment 규칙", [
    ["대상 동작", "create, update, create by association", ""],
    ["원래 update 보강", "같은 인스턴스에 augmenting update", ""],
    ["원래 create 보강", "같은 인스턴스에 augmenting create(update로 하면 기반 BO가 보강 안 된 create를 보고 거부할 수 있어요)", ""],
    ["원래 create by association 보강", "같은 인스턴스에 augmenting create by association", ""],
    ["이미 설정된 필드", "원래 요청에서 값을 준 필드는 바꿀 수 없고 런타임이 버려요. 비어 있던 필드만 더해요", ""],
    ["readonly 필드", "augment는 외부 접근처럼 처리돼서 런타임 오류", ""],
    ["잠금", "원래 인스턴스는 이미 잠겨 있어요. 새 인스턴스는 잠금을 시도하고 실패하면 projection 요청의 FAILED에 들어가고 기반 요청에서 빠져요", ""],
    ["precheck와 함께", "projection precheck → projection augment → 기반 precheck 순서", ""]
  ], ["항목", "규칙", "비고"]]],
  n: ["augment는 projection BDEF에서만 쓸 수 있어요(interface BDEF, BDEF 확장에서는 불가)."]
},
"RAP BDL: with managed instance filter": {
  g: [["검사", [
    ["검사하는 동작", "read, update, delete, 인스턴스 동작 실행, read by association, GET PERMISSIONS", ""],
    ["불만족 인스턴스", "FAILED로 돌려주고 핸들러에 넘기지 않아요", ""],
    ["검사 시점", "핸들러 호출 전, augment 뒤. augment로 요청을 WHERE에 맞게 고칠 수 있어요", ""],
    ["update로 조건을 벗어난 인스턴스", "그 뒤 이 projection/interface로는 더 다룰 수 없어요", ""],
    ["create, create by association", "managed provider가 WHERE를 평가하지 않아요. 제공자가 핸들러와 augment로 유효한 인스턴스만 만들게 보장해야 해요", ""],
    ["active, draft", "둘 다 검사", ""],
    ["WHERE 없는 엔티티", "효과 없음(WHERE를 추가하면 바로 검사 시작)", ""]
  ], ["항목", "동작", "비고"]]],
  n: ["이 옵션이 없으면 projection의 결과 집합에 없는 인스턴스도 읽고 바꿀 수 있어요. 7.58(7.93)에서 들어왔어요."]
},
"RAP BDL: abstract (Abstract BDEF)": {
  src: ["abenbdl_bdef_abstract_header.htm", "abenbdl_define_beh_abstract.htm", "abenbdl_body_abstract.htm", "abenbdl_field_abstract.htm", "abenbdl_association_abstract.htm", "abenbdl_type_mapping_abstract.htm"],
  g: [
    ["헤더", [
      ["abstract;", "구현 타입(필수)", ""],
      ["strict[(version)];", "강하게 추천", ""],
      ["extensible;", "Strict Mode 필수, 추가 옵션 없이", ""],
      ["with hierarchy;", "강하게 추천. 루트부터 엔티티 필드 + composition마다 성분이 있는 계층 derived type. 없으면 abstract entity 하나와 같은 타입이라 이점 없음. with control, deep mapping, scalar entity, association ... with hierarchy의 전제", ""]
    ], ["요소", "의미", "비고"]],
    ["엔티티", [
      ["define behavior for E [alias A] [extensible] [with control] { }", "노드를 구조 타입으로. 본문 필수. 엔티티 특성은 못 써요", ""],
      ["with control", "계층 타입의 각 수준에 성분마다 x(1) 성분을 가진 %control을 끝에 붙여요(값 제공 여부 표시)", ""],
      ["scalar entity E field F;", "노드를 구조가 아닌 스칼라 타입(정수, 문자 등)으로. 주로 leaf 엔티티", ""]
    ], ["문법", "의미", "비고"]],
    ["본문", [
      ["field ( suppress ) F", "모든 derived type에서 필드 제거(키, BDEF가 쓰는 필드 제외). 예전에는 to-parent ON 조건용 FK 중복 제거에 썼어요(7.56부터 ON 조건 생략 가능)", ""],
      ["field ( mandatory : execute ) F", "계층 타입을 액션·함수 입력으로 쓸 때 값 필수(없으면 런타임 오류). with hierarchy 필요", ""],
      ["association _A [with hierarchy];", "association과 composition을 계층 타입에 포함. 자식을 포함하면 composition을 써야 하고, 동작이 없는 하위 노드면 쓰면 안 돼요. with hierarchy는 to-parent·cross-BO association을 composition처럼 넣어(트리 → DAG)", ""],
      ["mapping for PartnerType", "평면 DDIC 구조로 매핑(일반 type mapping과 같음)", ""],
      ["deep mapping for DeepType [corresponding [extensible]]", "중첩·deep DDIC 타입으로. sub _Compos = PartnerSub;로 하위 성분 지정", ""]
    ], ["요소", "의미", "비고"]]
  ],
  n: ["abstract BDEF를 파라미터로 쓰는 방법은 [[RAP BDL: parameter, result (액션·함수 파라미터)]]에서 봐요. C0 계약으로 확장용 릴리스할 수 있어요.", "계층 타입은 TYPE STRUCTURE FOR HIERARCHY, TYPE TABLE FOR HIERARCHY로 선언해요([[RAP: TYPE TABLE FOR, TYPE STRUCTURE FOR]])."]
},
"RAP BDL: extensible (확장 허용)": {
  src: ["abenbdl_extensibility_enabling.htm", "abenbdl_extensibility_enabling_m_u.htm", "abenbdl_ext_enabling_projection.htm", "abenbdl_ext_enabling_abstract.htm"],
  g: [
    ["헤더의 extensible", [
      ["extensible", "확장의 전제. 쓰면 엔티티 하나 이상이 extensible이어야 해요. foreign entity, disable 권한 컨텍스트 추가·full 컨텍스트 확장, 확장 노드 동작 정의를 허용", ""],
      ["with validations on save", "기존 엔티티 확장에 validation 허용", ""],
      ["with determinations on save / on modify", "기존 엔티티 확장에 determination 허용", ""],
      ["with additional save", "기존 엔티티 확장에 additional save 허용", ""],
      ["(확장 노드)", "확장 노드에는 validation, determination, additional save가 늘 허용", ""]
    ], ["문법", "의미", "비고"]],
    ["엔티티 특성의 extensible (base BO)", [
      ["허용되는 것", "determination·validation(헤더 허락 시), 확장 필드의 필드 특성, action(feature control 포함), function, determine action, 확장 노드로 가는 association, type mapping, foreign entity, additional save", ""]
    ], ["항목", "내용", "비고"]],
    ["본문의 extensible", [
      ["mapping for P corresponding extensible", "확장 필드로 매핑 확장(corresponding과 함께만)", ""],
      ["determine action D extensible { }", "draft BO만. validation·determination 추가. internal이면 안 돼요.", ""],
      ["draft determine action Prepare extensible { }", "draft BO만. internal이면 안 돼요.", ""]
    ], ["문법", "의미", "비고"]],
    ["BDEF 종류별", [
      ["managed", "헤더 추가 옵션까지 모두", ""],
      ["projection", "extensible만(옵션 없음). 확장 필드 특성, action(권한·feature control·precheck), function, 기반 action·function·association 재사용, type mapping", ""],
      ["abstract", "extensible만. 새 노드·scalar entity, 확장 필드 특성, association, type mapping. CDS abstract entity가 extensible일 필요 없어요.", ""],
      ["interface", "헤더에만 extensible, Strict Mode 없어요.", ""],
      ["unmanaged", "원문 extensible 페이지는 '지금은 managed만'이라고 해요. 확장 허용 페이지는 managed·unmanaged를 함께 다뤄요", ""]
    ], ["BDEF", "규칙", "비고"]]
  ],
  n: ["Strict Mode가 필수예요. 필드·노드 확장에는 데이터 모델(DDIC, CDS 엔티티)도 확장 가능해야 해요([[CDS: EXTEND VIEW ENTITY]])."],
  chk: ["unmanaged BO에서 extensible 지원 범위가 원문 페이지마다 다르게 적혀 있어요(extensible: managed만 / Extensibility Enabling for Base BOs: managed | unmanaged). 실제 릴리스에서 확인이 필요해요."]
},
"RAP BDL: extension (Base BDEF Extension)": {
  src: ["abenbdl_extension.htm", "abenbdl_extensibility_managed_unm.htm", "abenbdl_using_interface.htm", "abenbdl_extension_header.htm", "abenbdl_in_class_unique_ext.htm", "abenbdl_privileged_mode_extension.htm", "abenbdl_group_extension.htm", "abenbdl_extend_own_auth_context.htm"],
  p: [
    "BDEF 확장은 managed, unmanaged, projection, abstract BDEF에 붙일 수 있는 전송 가능한 객체예요. 필드 확장, 동작 확장, 노드 확장이 가능해요. 용어: base BDEF는 managed·unmanaged BDEF, original은 확장되는 쪽의 요소를 말해요.",
    "확장과 그 요소 이름은 원래 BDEF와 충돌하지 않도록 따로 네임스페이스를 써요. 고객 시스템에서는 Z나 ZZ 접두사를 써요."
  ],
  g: [
    ["구성", [
      ["extension [using interface I][;]", "헤더(필수). 구성에 따라 ;가 필수이거나 금지예요.", ""],
      ["implementation in class C unique", "확장 Behavior Pool(확장 ABP). 구현 필요 요소가 있을 때만. 헤더, 엔티티 확장, 확장 노드, 그룹에 지정 가능해요.", ""],
      ["with privileged mode disabling Ctx;", "같은 확장 안의 disable 컨텍스트 하나", ""],
      ["foreign entity", "앞·뒤·사이 어디든. 같은 소프트웨어 컴포넌트의 엔티티만", ""],
      ["extend behavior for", "기존 엔티티 확장", "RAP BDL: extend behavior for (Entity Behavior Extension)"],
      ["define behavior for", "확장 노드 동작", ""],
      ["define authorization context / extend own authorization context { O; }", "disable 컨텍스트 추가 / full 컨텍스트에 권한 객체 추가(원래 BDEF에 full 컨텍스트가 있을 때만, 별도 허락 불필요)", ""],
      ["group ... implementation in class", "확장도 그룹을 더할 수 있어요. 원래 그룹 하나를 확장할 수는 없어요", ""]
    ], ["요소", "의미", "비고"]],
    ["using interface", [
      ["using interface InterfaceBdef;", "헤더에. interface에 있는 엔티티만 확장 가능해요.", ""],
      ["using CDSInterface", "확장 노드(interface에 없음)에 엔티티 수준으로 CDS transactional interface 지정", ""],
      ["필수인 경우", "C0 developer extensibility 등(어떤 경우는 구문 오류로 강제)", ""]
    ], ["문법", "의미", "비고"]],
    ["원래 ABP와 확장 ABP", [
      ["관계", "서로 독립이고 서로를 외부 소비자로 봐요", ""],
      ["internal 동작", "구현한 ABP 안에서만. 원래 BDEF의 internal 동작은 확장할 수 없고, 확장의 internal 액션도 원래 BO에 안 보여요", ""],
      ["IN LOCAL MODE", "그 BO 자신에게만 권한. 원래 BO와 확장 BO는 서로 local mode를 쓸 수 없어요", ""]
    ], ["항목", "규칙", "비고"]],
    ["privileged mode와 확장", [
      ["기반에 있고 확장에 없음", "PRIVILEGED EML 가능해요.", ""],
      ["기반에 없고 확장에 있음", "가능하지만 경고(확장을 지우면 privileged 호출이 구문 오류)", ""]
    ], ["상황", "결과", "비고"]]
  ],
  n: ["full 컨텍스트는 계약 검사가 평가해서 불완전하면 런타임 오류예요. 확장 구현이 새 권한 객체를 쓰면 extend own authorization context로 넣어요.", "BDEF 확장 자체는 다시 확장할 수 없어요."],
  chk: ["확장 ABP의 필드 사용 규칙(원래 필드·확장 필드 접근)은 원문 끝부분을 다 확인하지 못했어요."]
},
"RAP BDL: extend behavior for (Entity Behavior Extension)": {
  src: ["abenbdl_entity_beh_extension.htm", "abenbdl_new_elem_ext.htm", "abenbdl_ext_elem_ext.htm", "abenbdl_determine_action_ext.htm", "abenbdl_draft_action_ext.htm", "abenbdl_type_mapping_ext.htm"],
  g: [
    ["엔티티 확장 옵션", [
      ["implementation in class C unique", "이 엔티티 확장의 Behavior Pool", ""],
      ["with additional save [with full data]", "managed만, 원래 BDEF가 with additional save를 허락해야. 엔티티 특성으로만(헤더 불가). 원래 저장 옵션과 독립(원래 동작은 원래 옵션, 확장 동작은 이 additional save). 확장 ABP의 save_modified에 구현(파라미터는 이 확장 BDEF 기준)", ""]
    ], ["옵션", "의미", "비고"]],
    ["더할 수 있는 요소", [
      ["determination, validation", "헤더 허락이 있을 때", ""],
      ["event, managed event", "이벤트", ""],
      ["필드 특성", "확장 필드에", ""],
      ["action, function, determine action", "action은 권한 옵션을 액션마다 정해야 해요", ""],
      ["association", "확장 노드로 가는 association", ""],
      ["type mapping", "새 매핑", ""]
    ], ["요소", "규칙", "비고"]],
    ["넓힐 수 있는 요소 (extensible로 열린 것)", [
      ["extend determine action D { ... }", "draft BO만. 확장 determination·validation을 하나 이상. (always), Child~ 가능. 원래 권한 재사용. internal은 안 돼요.", ""],
      ["extend draft determine action Prepare { ... }", "확장 determination·validation 하나 이상. internal Prepare는 안 돼요.", ""],
      ["extend mapping for P [control C] { ... }", "확장 필드로 매핑 확장", ""]
    ], ["문법", "규칙", "비고"]]
  ],
  n: ["요소는 using interface가 있든 없든 더할 수 있어요.", "default factory action은 확장에서 정의할 수 없어요."]
},
"RAP BDL: define behavior for (Extension Node)": {
  src: ["abenbdl_ancestor_ext.htm"],
  g: [
    ["보통 엔티티와 다른 점", [
      ["using CDSInterface", "확장 노드용 CDS transactional interface (using interface 아님)", ""],
      ["authorization dependent", "by _Assoc 없이", ""],
      ["lock dependent", "by _Assoc 없이", ""],
      ["etag dependent", "by _Assoc 없이. 하지만 엔티티마다 etag master를 두는 것을 추천(etag dependent 쓰지 말 것)", ""],
      ["( lock, authorization, etag ) dependent", "짧은 형태(하나 이상)", ""],
      ["ancestor association", "master까지의 경로를 알려 줘요", ""]
    ], ["요소", "규칙", "비고"]],
    ["ancestor association 규칙", [
      ["표시할 것", "현재 노드와 루트 사이 엔티티로 가는 association(직접 부모 제외). 여러 개 가능해요.", ""],
      ["표시하면 안 되는 것", "같은 수준의 형제 엔티티, 직접 부모(CDS 정의로 알 수 있음)", ""]
    ], ["항목", "규칙", "비고"]]
  ],
  n: ["확장 노드는 먼저 RAP 데이터 모델 확장으로 모델에 추가돼 있어야 해요. Behavior Pool을 지정하면 확장 ABP 규칙이 적용돼요."]
},
"RAP BDL: extension for projection / extension for abstract": {
  src: ["abenbdl_extensibility_projection.htm", "abenbdl_extend_beh_proj.htm", "abenbdl_proj_ext_body.htm", "abenbdl_proj_ext_entity.htm", "abenbdl_extensibility_abstract.htm", "abenbdl_extension_for_abstract.htm"],
  g: [
    ["projection 확장", [
      ["extension for projection [implementation in class C unique];", "헤더. 새 액션·함수가 있으면 ABP 필요(확장 ABP 규칙)", ""],
      ["with privileged mode disabling base context [and Ctx]", "기반 managed/unmanaged BO에 privileged mode가 있어야(projection 쪽은 상관없음)", ""],
      ["extend behavior for E [implementation ...] [authorization (...)]", "기존 projection 엔티티 확장. authorization은 새 액션용", ""],
      ["필드 특성", "확장 필드에만 readonly, suppress, readonly:update. mandatory, modify, features:instance 안 돼요.", "field ( suppress ) zz_internal;"],
      ["use", "action, function, association 재사용. 같은 소프트웨어 컴포넌트의 확장 동작만(원래 base BDEF, projection 층 동작은 불가). augment 안 돼요.", ""],
      ["define behavior for E", "확장 노드의 projection(augment 불가)", ""],
      ["권한 컨텍스트", "disable 컨텍스트 추가, full 컨텍스트 확장", ""]
    ], ["요소", "규칙", "예"]],
    ["abstract 확장", [
      ["extension for abstract;", "헤더", ""],
      ["extend behavior for AbstractEntity", "기존 노드 확장(필드 특성, association, mapping)", ""],
      ["define behavior for AbstractEntity", "계층 타입에 새 노드", ""],
      ["scalar entity AbstractEntity field F;", "새 scalar entity", ""]
    ], ["요소", "의미", "비고"]]
  ],
  n: ["projection·abstract BDEF도 먼저 extensible로 확장을 허락해야 해요([[RAP BDL: extensible (확장 허용)]]). 확장 수는 제한이 없고 확장은 다시 확장할 수 없어요."]
}
});
