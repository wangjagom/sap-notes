// ===== 원본 전체 묶음 8: RAP 비즈니스 오브젝트 (3) BDEF 본문: 필드, 동작, 액션·함수, validation, determination, 이벤트 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["RAP BDL: field (필드 특성)","abenbdl_field_char.htm","rap",0,"엔티티 본문에서 필드별 접근 규칙을 정해요. readonly, mandatory, suppress, features:instance, mandatory:create, readonly:update, notrigger, numbering:managed가 있어요. 쉼표로 여러 필드와 여러 특성을 한 번에 쓸 수 있어요.","{\n  create; update; delete;\n  field ( readonly, numbering : managed ) TravelUuid;\n  field ( mandatory : create, readonly : update ) TravelId;\n  field ( mandatory ) CustomerId, BeginDate;\n  field ( readonly ) Status, LastChangedAt;\n  field ( features : instance ) BookingFee;\n  field ( notrigger : warn ) Description;\n}",""],
["RAP BDL: Standard Operation (create, update, delete)","abenbdl_standard_operations.htm","rap",0,"create, update, delete는 표준 동작(CRUD)이에요. read는 BDEF에 있는 모든 엔티티에 늘 암묵적으로 있고 쓰면 안 돼요. 정의하지 않은 동작은 소비자가 호출할 수 없어요. managed는 프레임워크가 처리하고 unmanaged는 핸들러 FOR MODIFY에 구현해요.","define behavior for ZI_Travel alias Travel\n...\n{\n  create ( authorization : global );\n  update ( features : instance, precheck );\n  delete ( features : instance );\n  internal update;    \" (다른 엔티티라면) 내부 전용\n}",""],
["RAP BDL: association (create by association, read by association)","abenbdl_association.htm","rap",0,"association에 대한 동작을 켜요. read by association(대상 읽기)과 create by association(대상 엔티티의 새 인스턴스 만들기)이에요. to-child·to-parent association은 기본으로 켜져 있지만 명시하는 것을 추천하고 Strict Mode에서는 필수예요.","define behavior for ZI_Travel alias Travel\n{\n  association _Booking { create; with draft; }   \" 읽기 + 만들기\n}\ndefine behavior for ZI_Booking alias Booking\n{\n  association _Travel { with draft; }            \" 읽기만\n  internal association _Supplement;              \" 내부 전용\n}",""],
["RAP BDL: action","abenbdl_action.htm","rap",0,"액션은 사용자가 구현하는 비표준 동작으로, 인스턴스 상태를 바꿔요. 핸들러 FOR MODIFY에 구현해요. 인스턴스 액션(기본), static 액션, repeatable 액션이 있고 factory 액션과 save 액션은 따로 봐요.","{\n  action acceptTravel result [1] $self;\n  action ( features : instance ) rejectTravel result [1] $self;\n  static action ( authorization : global ) recalcAll;\n  repeatable action addNote parameter ZA_Note result [1] $self;\n  action ( lock : none ) showSummary external 'ShowTravelSummary'\n    result [1] ZA_TravelSummary;\n}",""],
["RAP BDL: factory action, save action","abenbdl_action_factory.htm","rap",0,"factory action은 새 엔티티 인스턴스를 만드는 액션이에요(복사, 기본값 생성). 카디널리티 [1]이 필수이고 결과는 MAPPED로 돌아와요. save action은 저장 순서의 지정한 세이버 메서드(finalize, adjust_numbers) 중에만 실행할 수 있는 액션이에요.","{\n  factory action copyTravel [1];                 \" 인스턴스 복사\n  static factory action newTravel [1];           \" 기본값으로 생성\n  static default factory action createDefault [1];\n  save ( finalize ) action writeLog;             \" finalize에서만\n}",""],
["RAP BDL: function","abenbdl_function.htm","rap",0,"함수는 부작용 없이 정보를 돌려주는 사용자 구현 동작이에요. 잠금도 데이터 변경도 없이 계산하거나 읽어요. 출력 파라미터(result)가 필수이고 핸들러 FOR READ에 구현해요.","{\n  function getTotalPrice result [1] ZA_TravelPrice;\n  static function countOpen result [1] ZA_Count;\n  repeatable function simulateFee parameter ZA_FeeInput result [1] ZA_FeeResult;\n}\n\n\" 소비\nREAD ENTITIES OF zi_travel\n  ENTITY Travel EXECUTE getTotalPrice\n  FROM VALUE #( ( TravelId = gv_id ) )\n  RESULT DATA(gt_price).",""],
["RAP BDL: parameter, result (액션·함수 파라미터)","abenbdl_action_input_param.htm","rap",0,"액션·함수의 입력 파라미터(parameter)와 출력 파라미터(result)를 정해요. 입력은 CDS abstract entity(평면) 또는 계층이 있는 abstract BDEF(deep), 출력은 $self, entity 다른엔티티, abstract BDEF·DDIC 구조이고 카디널리티가 필수예요.","{\n  action deductDiscount parameter ZA_Discount result [1] $self;\n  action importBookings deep table parameter ZA_BookingTree;\n  function getDetails result selective [0..*] entity ZI_Booking;\n  action calcStats deep result [1] ZA_StatsTree;\n  function getSummary result [1] ZA_Summary external 'TravelSummary';\n}",""],
["RAP BDL: determine action","abenbdl_determine_action.htm","rap",0,"소비자가 원할 때 지정한 determination과 validation을 실행하게 하는 액션이에요. 실행하면 트리거 조건을 만족한 것만 돌고, (always)를 붙이면 조건과 상관없이 돌아요. determination이 먼저, validation이 나중에 실행돼요.","{\n  determination setStatus on save { create; }\n  validation validateDates on save { field BeginDate, EndDate; }\n  determine action checkTravel\n  {\n    determination ( always ) setStatus;\n    validation validateDates;\n    validation Booking~validateCurrency;\n  }\n}",""],
["RAP BDL: draft action (Edit, Activate, Discard, Resume, Prepare)","abenbdl_draft_action.htm","rap",0,"draft BO에서 draft table의 데이터를 다루는 액션이에요. Edit(active → draft 복사), Activate(draft → persistent table 반영), Discard(draft 지우기), Resume(만료된 잠금 다시 걸기), Prepare(저장 전 검사용 determine action)가 있어요. lock master 엔티티에만 쓸 수 있어요.","define behavior for ZI_Travel alias Travel\n...\nlock master\ntotal etag LastChangedAt\n{\n  draft action ( authorization : none ) Edit;\n  draft action Activate optimized;\n  draft action Discard;\n  draft action Resume with additional implementation;\n  draft determine action Prepare\n  {\n    validation validateDates;\n    determination ( always ) setStatus;\n  }\n}",""],
["RAP BDL: 동작 추가 옵션 (internal, features, precheck, authorization)","abenbdl_operations_additions.htm","rap",0,"동작 이름 앞이나 괄호 안에 붙이는 추가 옵션이에요. internal(BO 안에서만 호출), features:instance/global(feature control), precheck(버퍼 도달 전 검사), authorization:none/update/global/instance(권한 검사 방식), static, lock:none 등이 있어요.","{\n  create ( features : global, precheck );\n  update ( features : instance );\n  delete ( authorization : update );\n  internal action recalcPrice;\n  action ( features : instance, authorization : global, authorization : instance )\n    acceptTravel result [1] $self;\n  static action ( features : global ) massUpdate;\n}",""],
["RAP BDL: validation","abenbdl_validations.htm","rap",0,"트리거 조건(create, update, delete, 필드 변경)이 맞으면 저장 순서에서 프레임워크가 자동으로 부르는 일관성 검사예요. on save가 필수이고 핸들러 FOR VALIDATE에 구현해요. 실패하면 트랜잭션 버퍼 전체가 저장되지 않아요.","{\n  validation validateCustomer on save { create; field CustomerId; }\n  validation validateDates    on save { field BeginDate, EndDate; }\n}\n\n\" 핸들러\nMETHODS validateDates FOR VALIDATE ON SAVE\n  IMPORTING keys FOR Travel~validateDates.",""],
["RAP BDL: determination","abenbdl_determinations.htm","rap",0,"트리거 조건이 맞으면 프레임워크가 암묵적으로 부르는 계산·값 결정 로직이에요. on modify는 버퍼가 바뀐 직후, on save는 저장 순서 중에 실행돼요. 둘 다 핸들러 FOR DETERMINE에 구현하고, 인스턴스를 바꾸고 메시지를 돌려줄 수 있어요.","{\n  determination setStatusNew  on modify { create; }\n  determination calcTotal     on modify { field BookingFee; create; }\n  determination setTravelId   on save   { create; }\n}\n\n\" 핸들러\nMETHODS setStatusNew FOR DETERMINE ON MODIFY\n  IMPORTING keys FOR Travel~setStatusNew.",""],
["RAP BDL: event, managed event","abenbdl_event.htm","rap",0,"RAP Business Event는 BO 엔티티 상태의 중요한 변화를 알리는 데이터 기록이에요. 구독한 쪽이 비동기로 받아 처리해요. 지금은 루트 노드에만 정의할 수 있고, Behavior Pool에서 RAISE ENTITY EVENT로 일으켜요. managed event는 기존 이벤트의 payload를 다른 모양으로 다시 정의한 파생 이벤트예요.","define behavior for ZI_Travel alias Travel\n{\n  event travelAccepted parameter ZA_TravelEvent;\n  event travelChanged deep parameter ZA_TravelTree;\n  managed event travelAcceptedLight on travelAccepted\n    parameter ZI_TravelEventView;\n}",""],
["RAP BDL: side effects","abenbdl_side_effects.htm","rap",0,"UI에서 어떤 필드나 액션이 바뀌면 어떤 대상(필드, 권한, 엔티티, 메시지)을 다시 읽어 와야 하는지 정해요. OData 메타데이터의 어노테이션으로 바뀌어 Fiori Elements UI가 쓰고, Behavior Pool 구현은 필요 없어요.","{\n  side effects\n  {\n    field BookingFee affects field TotalPrice;\n    action acceptTravel affects $self, messages;\n    field CustomerId affects permissions ( action acceptTravel );\n    determine action checkTravel executed on field BeginDate, field EndDate\n      affects messages;\n  }\n}",""],
["RAP BDL: mapping for (Type Mapping)","abenbdl_type_mapping.htm","rap",0,"CDS 엔티티 필드 이름과 다른 DDIC 타입(DB 테이블, 기존 구조)의 필드 이름을 연결해요. managed BO에서 CDS 필드에 별칭을 붙였다면 persistent table과의 매핑이 필요해요. EML의 CORRESPONDING ... MAPPING FROM ENTITY 등에서도 써요.","{\n  mapping for ztravel\n  {\n    TravelId      = travel_id;\n    CustomerId    = customer_id;\n    LastChangedAt = last_changed_at;\n  }\n  mapping for zs_travel_legacy control zs_travel_legacy_x corresponding\n  { TravelId = id; }\n}",""],
["RAP BDL: group (Implementation Grouping)","abenbdl_grouping.htm","rap",0,"구현이 필요한 부분(액션, determination, validation, feature control 등)을 여러 그룹으로 나누고 그룹마다 다른 구현 클래스를 지정해요. CCIMP 인클루드 하나를 여러 사람이 동시에 고칠 수 없는 문제를 풀어요.","define behavior for ZI_Travel alias Travel\nlock master\nauthorization master ( global )\n{\n  create; update; delete;\n  group grp_status implementation in class zbp_travel_status unique\n  {\n    action acceptTravel result [1] $self;\n    determination setStatusNew on modify { create; }\n  }\n  group grp_check implementation in class zbp_travel_check unique\n  {\n    validation validateDates on save { field BeginDate, EndDate; }\n  }\n}",""],
["RAP BDL: define authorization context","abenbdl_def_auth_context.htm","rap",0,"BDEF에 권한 객체 목록(권한 컨텍스트)을 정의해요. define own authorization context는 BO 구현이 검사하는 모든 권한 객체의 완전한 목록(full context), define authorization context 이름은 켜면 그 권한 객체 검사를 모두 '허용'으로 건너뛰게 하는 컨텍스트(context for disable)예요.","managed implementation in class zbp_i_travel unique;\nstrict(2);\nwith privileged mode disabling zctx_travel;\n\ndefine own authorization context by privileged mode and\n{ 'S_TCODE'; }\n\ndefine authorization context zctx_travel\n{ 'Z_TRAVEL'; }\n\ndefine authorization context zctx_read for disable ( read )\n{ 'Z_TRAVEL'; }\n\ndefine behavior for ZI_Travel alias Travel ...",""]
);

Object.assign(DETAIL, {
"RAP BDL: field (필드 특성)": {
  lvl: "심화", pre: ["RAP BDL: early numbering / late numbering"],
  p: ["엔티티 본문({ })에는 필드 특성, 필드 채번, 동작, validation, determination, 타입 매핑을 쓰거나, 구현 그룹(group)으로 나눠 쓸 수 있어요.", "필드 특성은 OData UI에서 RAP consumer hint(입력 필수 표시, 읽기 전용 표시 등)로 보여요. 정적 특성은 Behavior Pool 구현이 필요 없고, features:instance만 구현이 필요해요."],
  g: [
    ["필드 특성", [
      ["readonly", "소비자가 create·update로 값을 넣을 수 없어요. EML CREATE/UPDATE에서 바꾸려고 하면 구문 오류. 정적", "field ( readonly ) Status;"],
      ["mandatory", "저장 전에 값이 있어야 한다는 표시(UI). 런타임 검사는 없어서 필요하면 validation on save로 구현. 정적", "field ( mandatory ) CustomerId;"],
      ["suppress", "derived type, OData, 모든 RAP API에서 필드를 없애요. 키, FK, BDEF가 쓰는 필드(ETag 등)는 불가. CUKY는 참조하는 금액 필드도 모두 suppress일 때만. 바꾸려 하면 '그런 필드 없음' 오류. 정적", "field ( suppress ) Dummy;"],
      ["features : instance", "인스턴스 상태에 따라 필드를 mandatory, readonly, 제한 없음, mandatory+readonly로. 핸들러 FOR INSTANCE FEATURES 구현. 어기면 오류·경고 없이 무시(managed는 응답에도 없음, unmanaged는 reported를 채울 수 있음)", "field ( features : instance ) BookingFee;"],
      ["mandatory : create", "create 때 값이 필수. 없으면 런타임 오류. 구현 불필요", ""],
      ["readonly : update", "create 뒤에는 바꿀 수 없어요. update로 바꾸려 하면 구문 오류. 구현 불필요", "field ( mandatory : create, readonly : update ) TravelId;"]
    ], ["특성", "효과", "예"]],
    ["쓸 수 있는 곳", [
      ["managed, unmanaged", "모두 가능", ""],
      ["projection", "기반에서 자동 상속. 새로 정의할 때는 따로 규칙", "RAP BDL: projection (Projection BDEF) 참고"],
      ["interface", "자동 상속. 기반과 모순되지 않는 특성만 더할 수 있어요", ""],
      ["abstract", "따로 규칙", ""]
    ], ["BDEF", "규칙", "비고"]]
  ],
  n: [
    "모든 PK 필드는 readonly나 readonly:update여야 해요(아니면 경고). 소비자가 키를 직접 정하는 external numbering이면 mandatory:create + readonly:update 조합이 흔해요.",
    "특성 조합에는 제한이 있고 경고로 알려 줘요.",
    "사용자 정의 채번은 [[RAP BDL: early numbering / late numbering]]을 써요.",
    "나머지 옵션과 주의는 [[RAP BDL: field (필드 특성), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenbdl_body.htm",
    "abenbdl_field_numbering.htm"
  ]
},
"RAP BDL: Standard Operation (create, update, delete)": {
  lvl: "심화", pre: [],
  g: [
    ["RAP BO 동작 종류", [
      ["표준 동작", "create, read, update, delete. managed는 provider가, unmanaged는 핸들러에서", ""],
      ["association 동작", "create by association, read by association", "RAP BDL: association (create by association, read by association) 참고"],
      ["비표준 동작", "action, function. 사용자가 구현", ""],
      ["determine action", "validation·determination을 요청 때 실행", ""],
      ["draft action", "draft table 데이터 조작. managed·unmanaged 모두 프레임워크가 처리", ""]
    ], ["종류", "설명", "비고"]],
    ["표준 동작별 규칙", [
      ["create", "새 인스턴스 생성. managed에서는 루트에만 선언 가능, 자식은 내부용으로 암묵적 create(외부는 부모의 create by association으로만). unmanaged는 자식 직접 create 가능하지만 비추천", "create;"],
      ["update", "인스턴스 변경", "update;"],
      ["delete", "인스턴스 삭제", "delete;"],
      ["read", "늘 암묵적으로 있음. 선언하면 안 돼요", ""]
    ], ["동작", "규칙", "예"]],
    ["쓸 수 있는 추가 옵션", [
      ["internal", "create, update, delete", "internal create;"],
      ["features : instance", "update, delete (create는 불가)", ""],
      ["features : global", "create, update, delete", ""],
      ["precheck", "create, update, delete", ""],
      ["authorization : none", "create(global 권한일 때만), delete. authorization master 엔티티에서만", ""],
      ["authorization : update", "delete만", ""]
    ], ["옵션", "가능한 동작", "예"]]
  ],
  n: [
    "managed에서는 CRUD에 Behavior Pool이 필요 없어요(일부 추가 옵션은 구현 필요). unmanaged에서는 핸들러 FOR MODIFY에 구현해요.",
    "projection BDEF에서는 use create; 같이 재사용해요."
  ],
  src: [
    "abenbdl_operations.htm"
  ]
},
"RAP BDL: association (create by association, read by association)": {
  lvl: "심화", pre: [],
  g: [
    ["문법", [
      ["association _Assoc { create; }", "읽기 + create by association. to-child에서만 허용(to-parent는 불가: 부모를 자식으로 만들 수 없어요)", ""],
      ["association _Assoc { } / association _Assoc;", "읽기만. 부모→자식, 자식→부모 모두 가능해요.", ""],
      ["internal association _Assoc", "association 전체(읽기·만들기)를 BO 구현 안에서만", ""],
      ["association _Assoc { internal create; }", "읽기는 외부 허용, 만들기는 내부만", ""],
      ["abbreviation _newName", "16자 이하 별칭. association 이름(30자까지)이 RAP에서 너무 길 때", ""],
      ["without response", "cross-BO association 대상이 자동으로 foreign entity가 되는 것을 막아요", "association _Customer without response { create; }"]
    ], ["문법", "의미", "예"]],
    ["create { } 안에 쓸 수 있는 옵션", [
      ["features : instance | features : global", "feature control", ""],
      ["precheck", "precheck", ""],
      ["authorization : none, authorization : update", "권한 옵션(부모 엔티티에서만)", ""]
    ], ["옵션", "의미", "비고"]]
  ],
  n: [
    "managed BO에서 create by association은 바로 아래 자식에게만 돼요. 루트에서 두 단계 이상 아래 엔티티는 읽기만 켤 수 있어요. unmanaged에는 이 제한이 없어요.",
    "composition tree 밖의 cross-BO association은 기본으로 꺼져 있고 명시해야 해요. 대상 엔티티도 자기 BDEF와 해당 동작이 있어야 해요.",
    "draft BO에서는 모든 association을 draft-enabled로 두어야 같은 상태(draft/active)의 대상으로 이어져요. with draft를 붙이면 BO 내부 association은 자동으로 draft-enabled가 되지만 to-child에 with draft를 명시하라고 안내해요.",
    "나머지 옵션과 주의는 [[RAP BDL: association (create by association, read by association), 세부]]에 모아 뒀어요."
  ]
},
"RAP BDL: action": {
  lvl: "심화", pre: [],
  p: ["비표준 동작에는 액션(인스턴스 데이터를 바꿈)과 함수(부작용 없이 정보만 돌려줌) 두 가지가 있어요.", "액션은 기본으로 인스턴스에 묶여 상태를 바꿔요. static을 붙이면 인스턴스가 아니라 엔티티 전체에 대한 액션이 돼요. repeatable이 없는 액션을 같은 요청(EML, OData)에서 같은 인스턴스에 두 번 실행하면 런타임 오류예요."],
  g: [
    ["액션 종류", [
      ["non-factory action", "기존 인스턴스를 바꾸는 로직", "action acceptTravel result [1] $self;"],
      ["static action", "인스턴스와 무관. 늘 repeatable처럼 %cid로 구별", "static action recalcAll;"],
      ["repeatable action", "같은 요청에서 같은 인스턴스에 여러 번 실행 가능. derived type에 %cid가 생기고 응답도 실행마다 채워요. 실행할 때 %cid 필수. 인스턴스 non-factory 액션만(static과 같이 못 씀)", "repeatable action addNote ...;"],
      ["factory action", "새 인스턴스 생성", "RAP BDL: factory action, save action 참고"],
      ["save action", "저장 순서 중에만 실행", "save ( finalize ) action ...;"]
    ], ["종류", "설명", "예"]],
    ["non-factory 액션 문법 요소", [
      ["internal", "BO 구현 안에서만", ""],
      ["features : instance / global", "인스턴스 상태 / BO 밖 조건에 따라 켜고 끄기", ""],
      ["precheck", "원치 않는 변경이 버퍼에 가지 않게", ""],
      ["authorization : none | update | global | instance", "권한 검사 방식. static 액션은 authorization:none을 global 권한일 때만", ""],
      ["lock : none", "액션 대상 인스턴스를 잠그지 않아요. static은 원래 잠금 없음. 액션 구현 안의 modify 호출에는 영향 없어요.", ""],
      ["external 'ExternalName'", "OData 메타데이터용 별칭. ABAP은 몰라요. 더 길어도 돼요", ""]
    ], ["요소", "의미", "비고"]],
    ["repeatable이 필요 없는 것", [
      ["factory action", "늘 repeatable(%cid 있음). 명시 안 돼요.", ""],
      ["static action, static function", "늘 repeatable. 명시 안 돼요.", ""],
      ["draft action", "같은 draft에 여러 번 실행 지원 안 해요.", ""]
    ], ["대상", "규칙", "비고"]]
  ],
  n: [
    "액션 로직은 핸들러 FOR MODIFY에 구현해요([[RAP: 핸들러 메서드 FOR MODIFY, FOR READ]]).",
    "projection BDEF에서는 use action으로 재사용하거나 새 액션을 정의할 수 있어요. repeatable 함수도 같은 규칙이에요([[RAP BDL: function]]).",
    "나머지 옵션과 주의는 [[RAP BDL: action, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenbdl_nonstandard.htm",
    "abenbdl_action_nonfactory.htm",
    "abenbdl_action_repeatable.htm"
  ]
},
"RAP BDL: factory action, save action": {
  lvl: "심화", pre: [],
  g: [
    ["factory action", [
      ["factory action Name [1]", "인스턴스 factory: 인스턴스 값을 복사해 새 인스턴스", "factory action copyTravel [1];"],
      ["static factory action Name [1]", "미리 채운 기본값으로 새 인스턴스", "static factory action newTravel [1];"],
      ["카디널리티", "필수이고 늘 [1]", ""],
      ["OutputParameter", "쓸 수 없어요. 결과는 MAPPED에 %cid ↔ 새 키로 돌아와요", ""],
      ["자식 인스턴스", "factory 액션이 자식 인스턴스도 만들 수 있어요", ""]
    ], ["문법", "의미", "예"]],
    ["default factory action", [
      ["static default factory action Name [1]", "엔티티당 static factory 하나만 default로. OData 같은 소비 프레임워크가 기본 생성 액션으로 써요", ""],
      ["쓸 수 있는 옵션", "internal, features:global, precheck, authorization:none, authorization:global, external, InputParameter", ""],
      ["projection", "기반 default 재사용 가능. projection에서 새 default를 정의하면 그것이 우선", ""],
      ["BDEF 확장", "default factory 정의 안 돼요.", ""]
    ], ["항목", "규칙", "비고"]],
    ["save action", [
      ["save ( finalize ) action", "세이버 메서드 finalize 중에만. determination on save 구현에서도 호출 가능해요.", ""],
      ["save ( adjustnumbers ) action", "adjust_numbers 중에만. determination on save에서 부르면 short dump", ""],
      ["save ( finalize, adjustnumbers ) action", "둘 다", ""],
      ["상호작용 단계에서 호출", "short dump", ""],
      ["다른 세이버 메서드에서 호출", "구문 오류", ""],
      ["determination on modify, 다른 핸들러에서 호출", "short dump", ""]
    ], ["문법·상황", "규칙", "비고"]]
  ],
  n: [
    "save action은 non-factory, 인스턴스·static factory 모두 될 수 있지만 default factory는 안 돼요. 옵션은 internal, features:global, precheck, authorization:none/global/instance만 돼요.",
    "save action은 managed, unmanaged, base BDEF 확장에서만 쓸 수 있어요. 외부 소비자도 부를 수 있어요(실행은 저장 순서 중).",
    "괄호 없이 save action Name만 쓰는 형태는 Obsolete이고 save(finalize)로 해석돼요.",
    "나머지 옵션과 주의는 [[RAP BDL: factory action, save action, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenbdl_action_default_factory.htm",
    "abenbdl_action_onsave.htm"
  ]
},
"RAP BDL: function": {
  lvl: "심화", pre: [],
  g: [
    ["문법", [
      ["function Name result ...", "인스턴스 함수. 출력 파라미터 필수예요.", ""],
      ["static function", "엔티티 전체에 대한 함수. 늘 repeatable(%cid)", ""],
      ["repeatable function", "같은 요청에서 같은 인스턴스에 여러 번. 인스턴스 함수만", ""],
      ["internal function", "BO 구현 안에서만", ""],
      ["external 'ExternalName'", "OData용 별칭", ""],
      ["InputParameter", "선택", "parameter ZA_Input"]
    ]]
  ],
  n: [
    "함수 구현에서 데이터를 바꾸면 그 자리에서는 오류가 안 나지만, 소비자가 함수를 호출할 때 런타임 오류가 나요.",
    "repeatable이 아닌 함수를 같은 인스턴스에 여러 번 실행하면 계약 검사가 켜져 있을 때 위반이에요.",
    "EML에서는 READ ENTITIES ... EXECUTE로 실행해요([[RAP: READ ENTITIES]])."
  ]
},
"RAP BDL: parameter, result (액션·함수 파라미터)": {
  lvl: "심화", pre: ["CDS: DEFINE ABSTRACT ENTITY"],
  g: [
    ["입력 파라미터", [
      ["parameter ParameterEntity", "CDS abstract entity 또는 기존 DDIC 타입(평면)", "parameter ZA_Discount"],
      ["parameter $self", "액션이 속한 abstract entity와 같을 때. static 액션·함수만(인스턴스에 쓰면 경고 없이 런타임 오류). Strict Mode에서는 안 돼요.", ""],
      ["deep parameter AbstractBDEF", "계층이 있는 abstract BDEF를 구조로", ""],
      ["deep table parameter AbstractBDEF", "계층이 있는 abstract BDEF를 테이블로", ""],
      ["parameter AbstractBDEF (deep 없이)", "평면으로 해석. abstract entity 하나와 같아 이점 없어요.", ""]
    ], ["문법", "의미", "예"]],
    ["출력 파라미터 result", [
      ["result [card] $self", "액션·함수가 속한 엔티티와 같은 타입", "result [1] $self"],
      ["result [card] entity Name", "같은/다른 BO의 다른 엔티티. Strict Mode에서는 CDS view entity", "result [0..*] entity ZI_Booking"],
      ["result [card] Structure [external 'name']", "abstract BDEF나 DDIC 구조. abstract entity는 entity 없이(구조로 취급). Strict Mode에서는 CDS abstract entity", "result [1] ZA_Summary"],
      ["deep result [card] AbstractBDEF", "계층이 있는 abstract BDEF", ""],
      ["selective", "결과 일부만(예: 키만) 돌려줘 성능 향상. 메서드에 REQUEST requested_fields가 생기고 요청 필드가 01로 표시", "result selective [1] $self"],
      ["카디널리티(필수)", "[0..1], [1], [0..*], [1..*]. 대괄호가 문법", ""]
    ], ["문법", "의미", "예"]]
  ],
  n: [
    "result를 선언하면 Behavior Pool 구현에서 반드시 채워야 해요. result는 결과를 인터널 테이블로 받는 것일 뿐 DB에 커밋되는 결과에는 영향이 없어요.",
    "abstract entity를 입력 파라미터로 쓰면 @EndUserText.label로 UI 라벨을 정할 수 있어요. abstract entity는 [[CDS: DEFINE ABSTRACT ENTITY]]에서 봐요."
  ],
  src: [
    "abenbdl_action_output_para.htm"
  ]
},
"RAP BDL: determine action": {
  lvl: "심화", pre: [],
  g: [
    ["규칙", [
      ["포함할 수 있는 것", "determination on save, validation. determination on modify는 안 돼요.", ""],
      ["( always )", "트리거 조건과 상관없이 실행. 실행 뒤 같은 determine action의 다른 determination이 다시 트리거할 수 있어요", "determination ( always ) setStatus;"],
      ["Child~Name", "자식 엔티티의 determination·validation(트리거에 delete가 없어야)", "validation Booking~validateCurrency;"],
      ["실행 순서", "determination 먼저, validation 나중. 각각 안의 순서는 프레임워크가 정하고 적은 순서와 무관", ""],
      ["internal, authorization:none|update|global|instance", "추가 옵션", ""],
      ["extensible", "draft BO만. BDEF 확장으로 validation·determination 추가 허용", ""]
    ]]
  ],
  n: [
    "draft 버전은 [[RAP BDL: draft action (Edit, Activate, Discard, Resume, Prepare)]]의 Prepare예요.",
    "determine action으로 실행된 determination on save는 상호작용 단계에서 실행돼요.",
    "나머지 옵션과 주의는 [[RAP BDL: determine action, 세부]]에 모아 뒀어요."
  ]
},
"RAP BDL: draft action (Edit, Activate, Discard, Resume, Prepare)": {
  lvl: "심화", pre: [],
  g: [
    ["draft action", [
      ["Edit", "active 인스턴스를 draft table로 복사. feature·authorization control 가능해요.", "draft action Edit;"],
      ["Activate [optimized]", "draft 내용을 persistent table로 옮기고 draft를 지워요. optimized를 추천(determination·validation 실행 횟수를 줄여 빠름. 모델링 가이드라인을 지켜야 함)", "draft action Activate optimized;"],
      ["Discard", "draft table 항목을 지워요", "draft action Discard;"],
      ["Resume", "persistent table 쪽 잠금을 다시 걸어요. 배타 잠금이 만료된 draft를 바꿀 때 자동 실행. 새 draft면 create, 이미 저장된 것이면 Edit의 feature·권한 검사", "draft action Resume;"],
      ["draft determine action Prepare", "draft용 determine action. on save determination·validation만, (always), 자식 포함, extensible 가능해요.", ""],
      ["with additional implementation", "Edit, Activate, Discard, Resume에 추가 구현(핸들러 FOR MODIFY)", "draft action Edit with additional implementation;"]
    ], ["액션", "하는 일", "예"]],
    ["추가 옵션", [
      ["internal", "모든 draft action", ""],
      ["features : instance", "Edit만. Edit은 기본으로 암묵적 feature control이 켜져서 구현이 필요해요. 피하려면 Edit을 feature control 없이 명시", ""],
      ["authorization : none", "Edit만", "draft action ( authorization : none ) Edit;"]
    ], ["옵션", "가능한 대상", "예"]]
  ],
  n: [
    "draft action은 draft BO에서 암묵적으로 있지만 명시를 추천하고 Strict Mode에서는 모두 명시가 필수예요(draft projection BDEF도).",
    "draft가 켜지면 Edit, Activate 같은 이름은 일반 액션 이름으로 쓸 수 없어요.",
    "draft action은 lock master 엔티티에만 쓸 수 있어요(잠글 수 있는 하위 트리 전체에 적용)."
  ]
},
"RAP BDL: 동작 추가 옵션 (internal, features, precheck, authorization)": {
  lvl: "심화", pre: [],
  g: [
    ["권한 옵션", [
      ["authorization : none", "권한 검사 제외(권한 제어가 정의·구현돼 있어야). create(global일 때만)·delete·association 동작·Edit은 master 엔티티에서만, action·determine action은 master·dependent 모두", ""],
      ["authorization : update", "update와 같은 권한 검사로 위임(update가 켜져 있지 않아도 됨). delete, create by association, action, determine action. dependent 엔티티면 결국 master의 update로", ""],
      ["authorization : global", "master 설정 대신 global 검사. action, determine action", ""],
      ["authorization : instance", "master 설정 대신 instance 검사. global과 함께 쓰면 두 핸들러 모두 검사", "action ( authorization : global, authorization : instance ) a;"],
      ["(지정 없음)", "master의 권한 방식(global, instance, 둘 다)을 따라요", ""]
    ], ["옵션", "의미", "예"]],
    ["feature control", [
      ["features : instance", "인스턴스 상태(필드 값 등)로 켜고 끄기. update, delete, association 동작, action, Edit. 핸들러 FOR INSTANCE FEATURES", "update ( features : instance );"],
      ["features : global", "인스턴스와 무관하게(예: feature toggle). create, update, delete, association 동작, action. 핸들러 FOR GLOBAL FEATURES", "create ( features : global );"],
      ["꺼진 동작 실행", "UI에서는 회색. EML로 실행하면 실패하고 failed에 항목", ""]
    ], ["옵션", "의미", "예"]],
    ["기타 옵션", [
      ["internal", "Behavior Pool 안(action, validation, determination 등)에서만. 외부 호출은 런타임 오류. 표준, association, action, function, determine action, draft action", "internal action recalc;"],
      ["static", "인스턴스에 묶이지 않은 비표준 동작(non-factory, factory, save action, function). features:global, authorization:global만", "static action massUpdate;"],
      ["precheck", "modify 요청이 transactional buffer에 가기 전에 부르는 메서드. 표준, association, action. 핸들러 FOR PRECHECK", "create ( precheck );"]
    ], ["옵션", "의미", "예"]]
  ],
  n: [
    "internal 동작에는 feature control, precheck, authorization:update/global/instance를 쓸 수 없어요. internal 액션은 권한 검사 자체가 없어요.",
    "static 동작은 repeatable, features:instance, authorization:instance를 쓸 수 없어요.",
    "EML IN LOCAL MODE에서는 feature control 런타임 검사가 평가되지 않아요. 꺼진 동작은 [[RAP: GET PERMISSIONS]]로 알 수 있어요.",
    "나머지 옵션과 주의는 [[RAP BDL: 동작 추가 옵션 (internal, features, precheck, authorization), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenbdl_actions_auth.htm",
    "abenbdl_actions_auth_update.htm",
    "abenbdl_actions_auth_global.htm",
    "abenbdl_actions_auth_instance.htm",
    "abenbdl_actions_fc.htm",
    "abenbdl_internal.htm",
    "abenbdl_static.htm",
    "abenbdl_precheck.htm"
  ]
},
"RAP BDL: validation": {
  lvl: "심화", pre: [],
  g: [
    ["트리거 조건", [
      ["create", "인스턴스 생성 때", "on save { create; }"],
      ["update", "인스턴스 변경 때. create와 함께여야 동작", "on save { create; update; }"],
      ["delete", "인스턴스 삭제 때", ""],
      ["field F1, F2", "create·update로 지정 필드가 바뀔 때. 같은 엔티티 필드만, notrigger 필드 안 돼요.", "on save { field BeginDate; }"]
    ], ["조건", "의미", "예"]],
    ["실패할 때", [
      ["MODIFY ENTITIES의 reported", "오류 메시지를 쓸 수 있어요", ""],
      ["COMMIT ENTITIES의 failed, reported", "항목이 돌아와요", ""],
      ["트랜잭션 버퍼", "전체 내용이 거부돼요. 하나라도 불일치면 아무것도 커밋 안 돼요.", ""],
      ["이후 변경", "잘못된 인스턴스를 update로 고치거나 ROLLBACK ENTITIES로 버퍼를 비울 때까지 더 진행 못 해요(저장 순서가 중단되고 버퍼는 남아요)", ""]
    ], ["대상", "반응", "비고"]]
  ],
  n: [
    "managed BO와 unmanaged+draft BO에서만 쓸 수 있어요(unmanaged non-draft 불가).",
    "같은 조건의 validation이 여러 개면 실행 순서는 정해져 있지 않아요. validation 구현 안에서 EML MODIFY는 금지예요.",
    "핸들러는 [[RAP: 핸들러 메서드 FOR DETERMINE, FOR VALIDATE]]에서 봐요."
  ]
},
"RAP BDL: determination": {
  lvl: "심화", pre: [],
  g: [
    ["시점", [
      ["on modify", "transactional buffer가 바뀐 직후. 결과를 트랜잭션 중에 바로 쓸 수 있어요", "determination calc on modify { create; }"],
      ["on save", "저장 순서 중(버퍼 내용을 DB에 저장할 때)", "determination setId on save { create; }"]
    ], ["시점", "실행", "예"]],
    ["트리거 조건", [
      ["create / update / delete", "해당 동작 때. on save의 update는 create와 함께여야 동작", ""],
      ["field F1, F2", "create·update로 필드가 바뀔 때. 같은 엔티티 필드만, notrigger 필드 안 돼요.", ""]
    ], ["조건", "의미", "비고"]]
  ],
  n: [
    "쓸 수 있는 곳: managed, unmanaged+draft(unmanaged는 draft 인스턴스에만, active 인스턴스는 불가), projection.",
    "같은 조건으로 여러 번 실행해도 결과가 같아야 해요(idempotence). 실행 순서는 정해져 있지 않고, 서로 독립적으로 동작해야 해요.",
    "같은 요청에서 만들고 지운 인스턴스는 on modify determination의 EML READ가 키를 못 찾아 실패할 수 있어요."
  ]
},
"RAP BDL: event, managed event": {
  lvl: "심화", pre: [],
  g: [
    ["문법", [
      ["event Name;", "payload 없는 이벤트", "event travelCreated;"],
      ["event Name parameter AbstractEntity;", "평면 payload. CDS abstract entity 필드마다 derived type 성분", ""],
      ["event Name deep parameter AbstractBDEF;", "deep payload. 계층이 있는 abstract BDEF", ""],
      ["managed event Derived on RefEvent parameter ViewEntity;", "파생 이벤트. RefEvent가 일어날 때 함께 일어나고 payload만 달라요. Behavior Pool 구현 불필요", ""]
    ], ["문법", "의미", "예"]],
    ["managed event 규칙", [
      ["RefEvent", "같은 BDEF의 이벤트(확장이면 원래 BDEF의 이벤트)", ""],
      ["parameter ViewEntity", "필수. association 없는 CDS view entity. 키 필드가 RefEvent 엔티티의 키와 같아야. 늘 평면", ""],
      ["위치", "루트 노드 또는 루트 노드 확장", ""]
    ], ["항목", "규칙", "비고"]],
    ["쓸 수 있는 곳", [
      ["managed, unmanaged", "루트 노드", ""],
      ["BDEF 확장", "managed·unmanaged 확장에서 추가 가능해요.", ""],
      ["interface BDEF", "use event로 재사용", ""],
      ["projection BDEF", "재사용 불가", ""]
    ], ["BDEF", "규칙", "비고"]]
  ],
  n: [
    "이벤트는 세이버 메서드 save나 save_modified에서 [[RAP: RAISE ENTITY EVENT]]로 일으키는 것을 추천해요. managed BO는 with additional save를 정의하고 그 구현에서 일으켜요.",
    "이벤트를 만든 뒤 이벤트 타입에 매핑하는 event binding을 정의해야 해요."
  ],
  src: [
    "abenbdl_event_overview.htm",
    "abenbdl_managed_event.htm"
  ]
},
"RAP BDL: side effects": {
  lvl: "심화", pre: [],
  g: [
    ["트리거", [
      ["field F affects Targets", "UI에서 필드가 바뀌면 대상 다시 읽기", ""],
      ["action A affects Targets", "UI에서 액션을 실행하면 대상 다시 읽기", ""],
      ["determine action D executed on Sources affects Targets", "소스가 바뀌면 determine action을 실행하고 대상 다시 읽기", ""]
    ], ["문법", "의미", "비고"]],
    ["determine action의 소스", [
      ["field F (여러 개)", "여러 필드면 필드 그룹으로 취급해 커서가 그룹 밖으로 나갈 때 트리거. _assoc.F로 다른 인스턴스 필드도", ""],
      ["$self", "자기 인스턴스의 어떤 변경(필드, 자식 생성·삭제)이든", ""],
      ["entity _Assoc", "연결된 엔티티의 어떤 변경이든", ""]
    ], ["소스", "의미", "비고"]],
    ["대상 (Targets)", [
      ["field F | * | _assoc.F", "필드(별표는 같은 인스턴스 모든 필드, 경로로 다른 인스턴스 필드)", "affects field *"],
      ["permissions ( ... )", "feature·권한 제어 다시 읽기: field, action, update|delete, _assoc.field|action, create|update|delete _assoc", "affects permissions ( update )"],
      ["$self", "현재 엔티티", ""],
      ["entity _Assoc", "연결된 엔티티", "affects entity _Booking"],
      ["messages", "reported에 저장된 메시지 전부", ""]
    ], ["대상", "다시 읽는 것", "예"]]
  ],
  n: [
    "side effects는 엔티티마다 한 번만 쓰고, 여러 개는 { } 안에 ;로 나눠요. static 액션은 트리거나 대상이 될 수 없어요.",
    "managed, unmanaged, projection, 이들의 BDEF 확장에서 쓸 수 있어요. projection은 재사용과 새 정의, interface는 재사용만(use side effects) 돼요.",
    "주로 draft BO의 Fiori Elements UI가 백엔드 변경을 알아채게 할 때 써요."
  ],
  src: [
    "abenbdl_side_effects_target.htm"
  ]
},
"RAP BDL: mapping for (Type Mapping)": {
  lvl: "심화", pre: [],
  g: [
    ["문법", [
      ["mapping for PartnerType { E1 = P1; ... }", "이름이 다른 성분끼리 매핑. PartnerType은 DDIC 구조(테이블)", ""],
      ["E1 = P1 control C1", "control 구조 성분도 매핑", ""],
      ["parameter Param = P;", "액션·함수 입력 파라미터를 기존 타입에 매핑", ""],
      ["control ControlType", "control 구조(모든 성분이 c(1)·x(1))와 매핑. %control처럼 어떤 필드에 접근했는지 표시. control에 없는 성분은 허용되고 매핑이 따로 실행돼요", ""],
      ["corresponding [except C1, C2]", "같은 이름 성분 자동 매핑, except로 제외", "mapping for ztravel corresponding;"],
      ["corresponding extensible", "확장이 이 매핑에 필드를 더할 수 있게. corresponding과 함께만", ""]
    ]]
  ],
  n: [
    "DDIC 구조와 데이터 모델의 필드 이름이 정확히 같으면 매핑이 필요 없고, 다르면 필수예요(경고). 성분 매핑에는 기본 대입·변환 규칙이 적용돼요.",
    "Behavior Pool 구현은 필요 없어요. managed, unmanaged, projection, abstract BDEF에서 쓸 수 있어요.",
    "ABAP에서 이 매핑을 쓰는 방법은 [[RAP: Type Mapping (CORRESPONDING MAPPING FROM ENTITY, SET FLAGS, SET NAMES)]]에서 봐요."
  ]
},
"RAP BDL: group (Implementation Grouping)": {
  lvl: "심화", pre: [],
  g: [
    ["그룹 규칙", [
      ["반드시 그룹 안", "action, determination, validation, feature control(필드·동작). unmanaged는 CRUD, association 동작, lock master의 잠금도", ""],
      ["그룹 안 금지", "type mapping(구현 불필요)", ""],
      ["안팎 모두 가능", "managed의 create, update, delete와 association 동작", ""],
      ["구현 클래스", "그룹마다 따로. 그룹을 쓰면 엔티티에는 클래스 지정 불가, 헤더 클래스는 가능해요.", "group g1 implementation in class ... unique"]
    ], ["항목", "규칙", "비고"]]
  ],
  n: [
    "그룹을 쓰지 않으면 BO 구현을 한 사람만 한 번에 고칠 수 있어요(CCIMP 인클루드 동시 작업 불가)."
  ]
},
"RAP BDL: define authorization context": {
  lvl: "심화", pre: [],
  g: [
    ["full authorization context (define own)", [
      ["define own authorization context by privileged mode;", "privileged mode가 끄는 컨텍스트를 그대로 full context로", ""],
      ["... by privileged mode and { O1; ... }", "위 + 권한 객체 추가", ""],
      ["define own authorization context { O1; ... }", "Behavior Pool(과 그것이 부르는 기존 코드)이 검사하는 권한 객체를 모두 나열. privileged mode가 없을 때", ""],
      ["규칙", "완전해야 해요(아니면 경고). BDEF당 하나, 비어 있어도 됨, 엔티티 정의 앞·사이·뒤 어디든", ""]
    ], ["문법", "의미", "비고"]],
    ["context for disable (define authorization context)", [
      ["define authorization context Name { O1; ... }", "켜지면 목록의 권한 객체 AUTHORITY-CHECK가 늘 '허용'(검사 건너뜀). BDEF당 여러 개, 비어 있어도 돼요.", ""],
      ["for disable ( read | modify | read, modify )", "해당 핸들러 메서드(read, modify) 안에서 자동으로 켜져요. 핸들러마다 한 번만 지정", "define authorization context Rd for disable ( read ) { ... }"],
      ["빈 컨텍스트", "privileged mode에는 disable 컨텍스트가 최소 하나 필요. 권한 객체를 쓰지 않는 BO는 빈 것을 지정", ""]
    ], ["문법", "의미", "예"]],
    ["컨텍스트를 켜는 방법", [
      ["AUTHORITY-CHECK DISABLE BEGIN CONTEXT bdef~ctx ... END", "핸들러·세이버 메서드에서 직접", ""],
      ["with privileged mode disabling ctx", "PRIVILEGED EML 호출 때 암묵적으로", ""],
      ["for disable ( ... )", "핸들러 메서드 종류에 등록해 암묵적으로", ""]
    ], ["방법", "설명", "비고"]]
  ],
  n: [
    "SAP은 권한 객체마다 full context나 disable context에 넣어도 되는지 설정해 두었어요. 어기면 경고, strict(2)에서는 오류예요.",
    "privileged mode에 쓰는 disable 컨텍스트는 full context와 모순되면 안 돼요: full context가 그 권한 객체를 모두 포함해야 하고, full context의 권한 객체는 disable이 금지된 것 말고는 모두 그 disable 컨텍스트에 있어야 해요.",
    "ABAP 쪽은 [[RAP: AUTHORITY-CHECK DISABLE BEGIN CONTEXT]]에서 봐요."
  ],
  chk: [
    "projection·interface BDEF에서 full authorization context의 규칙은 원문에서 끝까지 확인하지 못했어요."
  ],
  src: [
    "abenbdl_authorization_context.htm",
    "abenbdl_def_own_auth_context.htm"
  ]
}
});
