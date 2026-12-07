// ===== 원본 전체 묶음 8: RAP 비즈니스 오브젝트 (7) BDEF Derived Type과 % 성분 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["RAP: BDEF Derived Type 개요","abenrpm_derived_types.htm","rap",0,"BDEF derived type은 ABAP 런타임이 CDS 엔티티와 BDEF에서 자동으로 만들어 주는 RAP 전용 타입이에요. 소비자와 제공자가 주고받는 인터널 테이블·구조의 타입이고, 엔티티 필드 말고도 %로 시작하는 RAP 성분(%cid, %key, %control ...)이 붙어 있어요.","\" 명시적 선언 (전체 엔티티 이름, alias 불가)\nDATA lt_create TYPE TABLE FOR CREATE zi_travel.\nDATA ls_update TYPE STRUCTURE FOR UPDATE zi_travel.\nDATA ls_failed TYPE RESPONSE FOR FAILED zi_travel.\nTYPES tt_book  TYPE TABLE FOR CREATE zi_travel\\_Booking.\n\nlt_create = VALUE #( ( %cid = 'T1' CustomerId = '000042'\n                       %control-CustomerId = if_abap_behv=>mk-on ) ).\n\n\" 동적 생성\nDATA(lr_data) = cl_abap_behvdescr=>create_data(\n  '\\BDEF=ZI_TRAVEL\\ENTITY=ZI_TRAVEL\\TYPE=UPDATE' ).",""],
["RAP: TYPE TABLE FOR, TYPE STRUCTURE FOR","abaptype_table_for.htm","rap",0,"BDEF derived type의 인터널 테이블(TABLE FOR)과 그 줄 구조(STRUCTURE FOR)를 선언해요. 동작·용도마다 변형이 있고(CREATE, UPDATE, READ RESULT, ACTION IMPORT, FAILED ...), BDEF에 정의된 동작에 대해서만 쓸 수 있어요.","DATA lt_cr   TYPE TABLE FOR CREATE zi_travel.\nDATA lt_cba  TYPE TABLE FOR CREATE zi_travel\\_Booking.\nDATA lt_upd  TYPE TABLE FOR UPDATE zi_travel.\nDATA lt_del  TYPE TABLE FOR DELETE zi_travel.\nDATA lt_rd   TYPE TABLE FOR READ IMPORT zi_travel.\nDATA lt_res  TYPE TABLE FOR READ RESULT zi_travel.\nDATA lt_act  TYPE TABLE FOR ACTION IMPORT zi_travel~acceptTravel.\nDATA lt_keys TYPE TABLE FOR KEY OF zi_travel.\nDATA ls_req  TYPE STRUCTURE FOR PERMISSIONS REQUEST zi_travel.",""],
["RAP: TYPE REQUEST FOR, TYPE RESPONSE FOR","abaptype_request_for.htm","rap",0,"REQUEST FOR CHANGE/DELETE는 세이버 메서드 save_modified의 create·update·delete 파라미터 타입이고, RESPONSE FOR FAILED/MAPPED/REPORTED [EARLY|LATE]는 응답 파라미터 타입(엔티티마다 테이블 성분이 있는 deep 구조)이에요.","DATA ls_failed   TYPE RESPONSE FOR FAILED zi_travel.        \" = EARLY\nDATA ls_rep_late TYPE RESPONSE FOR REPORTED LATE zi_travel.\nDATA ls_map_late TYPE RESPONSE FOR MAPPED LATE zi_flight_ln.\n\n\" save_modified 안 (암묵적 파라미터)\n\" create, update: TYPE REQUEST FOR CHANGE zi_travel\n\" delete        : TYPE REQUEST FOR DELETE zi_travel\nLOOP AT create-travel INTO DATA(ls_new).\n  ...\nENDLOOP.",""],
["RAP: %cid, %cid_ref (Content ID)","abapderived_types_cid.htm","rap",0,"%cid는 아직 키가 없는 새 인스턴스를 한 EML 요청 안에서 가리키는 임시 문자열 ID(content ID)예요. 같은 요청의 다른 동작은 %cid_ref에 같은 값을 넣어 그 인스턴스를 참조해요. MAPPED에서 %cid와 실제 키(또는 %pid)가 짝지어져요.","MODIFY ENTITIES OF zi_travel\n  ENTITY Travel\n    CREATE FIELDS ( CustomerId ) WITH VALUE #( ( %cid = 'T1' CustomerId = '000042' ) )\n    EXECUTE acceptTravel FROM VALUE #( ( %cid_ref = 'T1' ) )   \" 키 대신 %cid_ref\n  MAPPED DATA(ls_mapped).\n\nDATA(lv_new_id) = ls_mapped-travel[ %cid = 'T1' ]-TravelId.",""],
["RAP: 키 성분 (%key, %tky, %pky, %pid, %tmp, %is_draft)","abapderived_types_keys_id.htm","rap",0,"인스턴스를 가리키는 키 관련 성분이에요. %key는 PK 필드, %is_draft는 draft 표시, %pid는 late numbering의 임시 ID, %pky = %pid + %key, %tky = %pky + %is_draft(트랜잭션 키)예요. 가능하면 늘 %tky를 쓰는 것을 추천해요.","\" %tky로 쓰면 draft·late numbering이 생겨도 코드를 안 고쳐도 돼요\nREAD ENTITIES OF zi_travel IN LOCAL MODE\n  ENTITY Travel ALL FIELDS WITH CORRESPONDING #( keys )\n  RESULT DATA(lt_travel).\n\nMODIFY ENTITIES OF zi_travel IN LOCAL MODE\n  ENTITY Travel UPDATE FIELDS ( Status )\n  WITH VALUE #( FOR t IN lt_travel ( %tky = t-%tky Status = 'A' ) ).\n\n\" draft 인스턴스 만들기\n\" ... WITH VALUE #( ( %cid = 'D1' %is_draft = if_abap_behv=>mk-on ... ) )",""],
["RAP: 정보 성분 (%fail, %msg, %element, %global, %state_area ...)","abapderived_types_info.htm","rap",0,"응답 파라미터 FAILED·REPORTED에서 실패 원인과 메시지를 담는 성분이에요. %fail-cause(실패 원인), %msg(메시지 객체), %element(메시지가 가리키는 필드), %global, %state_area(state message), %path, %other, %own, %foreign이 있어요.","APPEND VALUE #( %tky        = ls_t-%tky\n                %fail-cause = if_abap_behv=>cause-unspecific ) TO failed-travel.\nAPPEND VALUE #( %tky        = ls_t-%tky\n                %state_area = 'VALIDATE_DATES'\n                %msg        = new_message( id = 'ZTRAVEL' number = '001'\n                                           severity = if_abap_behv_message=>severity-error )\n                %element-EndDate = if_abap_behv=>mk-on ) TO reported-travel.\n\n\" 자식 메시지는 %path로 부모와 연결\nAPPEND VALUE #( %tky = ls_b-%tky %msg = ...\n                %path-travel-%tky = ls_b-%tky ... ) TO reported-booking.",""],
["RAP: 기타 성분 (%control, %data, %target, %param, %action ...)","abapderived_types_misc.htm","rap",0,"데이터와 동작 표시용 성분이에요. %data(키+데이터 필드), %control(어떤 필드를 주거나 요청했는지 01/00 표시), %target(create by association의 대상), %param(액션·함수 파라미터·결과), %action·%assoc·%field·%features·%create·%update·%delete·%op·%perm(동작·권한 표시)이 있어요.","\" FROM을 쓰면 %control을 직접 채워요\nMODIFY ENTITIES OF zi_travel\n  ENTITY Travel UPDATE FROM VALUE #(\n    ( TravelId    = lv_id\n      Description = 'New'\n      %control-Description = if_abap_behv=>mk-on ) )\n  ENTITY Travel CREATE BY \\_Booking FROM VALUE #(\n    ( TravelId = lv_id\n      %target  = VALUE #( ( %cid = 'B1' CarrierId = 'LH'\n                            %control-CarrierId = if_abap_behv=>mk-on ) ) ) )\n  FAILED DATA(ls_failed).",""]
);

Object.assign(DETAIL, {
"RAP: BDEF Derived Type 개요": {
  src: ["abapderived_types_declaration.htm", "abapderived_types_comp.htm", "abapderived_types_secondary_keys.htm"],
  p: [
    "BDEF derived type은 RAP BO에 타입 안전하게 접근하고, 여러 인스턴스를 한 번에 처리(mass processing)하게 해 줘요. 제공자 메서드의 입력용(… FOR CREATE, FOR UPDATE)과 출력용(… FOR READ RESULT, FOR ACTION RESULT, FOR FAILED)으로 나눌 수 있어요.",
    "엔티티 필드는 원래 줄 타입을 그대로 가지고, % 성분은 RAP용 맞춤 타입(ABAP Dictionary 타입이나 다른 % 성분)을 가져요. % 접두사는 CDS 엔티티 필드와 이름이 겹치지 않게 하려는 것이에요. %key, %data처럼 여러 열을 한 이름으로 묶는 component group도 있어요.",
    "이 타입은 ABAP 컴파일러만 알아요. ADT에서 변수에 F2(요소 정보)를 누르면 성분을 볼 수 있고, 코드 완성이 % 성분을 제안해요."
  ],
  g: [
    ["선언 방법", [
      ["TYPE TABLE FOR ...", "인터널 테이블", "RAP: TYPE TABLE FOR, TYPE STRUCTURE FOR 참고"],
      ["TYPE STRUCTURE FOR ...", "구조(테이블의 줄)", ""],
      ["TYPE REQUEST FOR ...", "save_modified 파라미터", ""],
      ["TYPE RESPONSE FOR ...", "응답 파라미터", ""],
      ["TYPES, DATA, CREATE DATA", "모두 가능. 핸들러 밖에서는 엔티티 전체 이름(alias 불가)", "DATA lt TYPE TABLE FOR CREATE zi_travel."],
      ["cl_abap_behvdescr=>create_data( )", "절대 타입 문자열로 동적 생성", "'\\BDEF=ZI_TRAVEL\\ENTITY=ZI_TRAVEL\\TYPE=CREATE'"]
    ], ["방법", "설명", "예"]],
    ["절대 타입 문자열 \\BDEF=...\\ENTITY=...\\TYPE=...", [
      ["\\TYPE=CREATE / UPDATE / DELETE ...", "동작 타입. 대문자로, 엔티티는 alias 안 돼요.", ""],
      ["\\TYPE=FAILED / MAPPED / REPORTED", "EARLY 응답(LATE는 _LATE: REPORTED_LATE 등)", ""],
      ["association, action", "문자열에 추가 부분이 필요해요", ""]
    ], ["문자열", "의미", "비고"]],
    ["보조 키 (TYPE TABLE FOR ...)", [
      ["기본 키", "모든 테이블은 빈 기본 키의 standard table", ""],
      ["entity", "%key 포함. %key가 있는 모든 타입", "lt[ KEY entity COMPONENTS %key = ... ]"],
      ["cid", "%cid 또는 %cid_ref (+ %key, %pid)", ""],
      ["draft", "%is_draft (+ %pid, %key). draft에서만", ""],
      ["pid", "%pid (+ %tmp, %key). late numbering에서만", ""],
      ["종류", "보조 키는 늘 sorted 키", ""]
    ], ["보조 키", "성분", "예"]]
  ],
  n: ["성분 목록: 키 관련([[RAP: 키 성분 (%key, %tky, %pky, %pid, %tmp, %is_draft)]], [[RAP: %cid, %cid_ref (Content ID)]]), 정보 처리([[RAP: 정보 성분 (%fail, %msg, %element, %global, %state_area ...)]]), 기타([[RAP: 기타 성분 (%control, %data, %target, %param, %action ...)]]).", "%pid는 late numbering에서만, %is_draft는 draft에서만 있는 것처럼 성분은 상황에 따라 달라요."],
  chk: ["create_data( )의 파라미터 표와 절대 타입 문자열 전체 목록은 원문 표를 다 옮기지 않았어요."]
},
"RAP: TYPE TABLE FOR, TYPE STRUCTURE FOR": {
  src: ["abaptype_structure_for.htm"],
  g: [
    ["TABLE FOR / STRUCTURE FOR 변형", [
      ["CREATE bdef [\\_assoc]", "create, create by association 입력. %cid, %control, %data, %key (+ %cid_ref, %target)", ""],
      ["UPDATE bdef / DELETE bdef", "변경·삭제 입력", ""],
      ["READ IMPORT bdef [\\_assoc]", "읽기 입력(키, %control)", ""],
      ["READ RESULT bdef [\\_assoc]", "읽기 결과(%data, %key, %pky, %tky)", ""],
      ["READ LINK bdef\\_assoc", "association 읽기의 원본-대상 키 짝", ""],
      ["ACTION IMPORT / ACTION RESULT bdef~action", "액션 입력(%cid, %cid_ref, %key, %param ...) / 결과(%param ...)", ""],
      ["FUNCTION IMPORT / FUNCTION RESULT bdef~function", "함수 입력·결과", ""],
      ["KEY OF bdef", "키만(잠금, delete 등)", ""],
      ["DETERMINATION bdef~det / VALIDATION bdef~val", "determination·validation 핸들러 입력", ""],
      ["[INSTANCE] AUTHORIZATION KEY|RESULT, [INSTANCE] FEATURES KEY|RESULT bdef[~group]", "권한·feature 핸들러", ""],
      ["PERMISSIONS KEY bdef", "GET PERMISSIONS 키", ""],
      ["CHANGE bdef", "save_modified의 create·update 안 테이블", ""],
      ["EVENT bdef~evt", "이벤트 payload", ""],
      ["FAILED | MAPPED | REPORTED [EARLY|LATE] bdef", "응답 안의 엔티티별 테이블", ""],
      ["HIERARCHY bdef", "abstract BDEF with hierarchy의 계층 타입", ""]
    ], ["변형", "용도", "비고"]],
    ["STRUCTURE FOR에만 있는 변형", [
      ["ACTION REQUEST / FUNCTION REQUEST", "selective 결과에서 요청 필드 표시", ""],
      ["[INSTANCE] AUTHORIZATION REQUEST, [INSTANCE] FEATURES REQUEST", "인스턴스 권한·feature 요청", ""],
      ["GLOBAL AUTHORIZATION REQUEST|RESULT, GLOBAL FEATURES REQUEST|RESULT", "global 권한·feature", ""],
      ["PERMISSIONS REQUEST | RESULT", "GET PERMISSIONS 요청·결과", ""]
    ], ["변형", "용도", "비고"]],
    ["이름 쓰는 법", [
      ["bdef", "루트·자식 엔티티 전체 이름 또는 alias(alias는 핸들러 안에서만). root\\\\child로 자식 지정 가능(자식 alias가 있으면 alias)", ""],
      ["bdef\\_assoc", "association(백슬래시 하나)", ""],
      ["bdef~action / ~function / ~group / ~det / ~valid / ~evt", "액션, 함수, 그룹, determination, validation, 이벤트(틸드)", ""]
    ], ["표기", "의미", "비고"]]
  ],
  n: ["BDEF에 정의한 동작에 대해서만 타입이 생겨요. 예: create가 없으면 TYPE TABLE FOR CREATE를 쓸 수 없어요.", "테이블은 빈 기본 키의 standard table이고 대부분 보조 키가 있어요([[RAP: BDEF Derived Type 개요]])."],
  chk: ["원문 표의 변형별 성분 목록 전체는 옮기지 않았어요. 각 변형의 정확한 성분은 ADT F2나 원문 표에서 확인해요."]
},
"RAP: TYPE REQUEST FOR, TYPE RESPONSE FOR": {
  src: ["abaptype_response_for.htm"],
  g: [
    ["REQUEST FOR", [
      ["REQUEST FOR CHANGE bdef", "save_modified의 create·update. with additional/unmanaged save이고 create/update가 허용된 엔티티마다 TYPE TABLE FOR CHANGE 성분", ""],
      ["REQUEST FOR DELETE bdef", "save_modified의 delete. 엔티티마다 TYPE TABLE FOR KEY OF 성분", ""]
    ], ["문법", "의미", "비고"]],
    ["RESPONSE FOR", [
      ["RESPONSE FOR FAILED [EARLY|LATE] bdef", "실패 정보. 성분은 TABLE FOR FAILED ...", ""],
      ["RESPONSE FOR MAPPED [EARLY|LATE] bdef", "키 매핑", ""],
      ["RESPONSE FOR REPORTED [EARLY|LATE] bdef", "메시지(+ %other, LATE에서 %own, %foreign)", ""],
      ["EARLY", "기본값. 상호작용 단계", ""],
      ["LATE", "저장 순서(세이버 메서드, COMMIT ENTITIES RESPONSE OF). late numbering의 MAPPED LATE", ""]
    ], ["문법", "의미", "비고"]]
  ],
  n: ["핸들러·세이버 메서드의 failed, mapped, reported는 TYPE data로 선언해도 런타임에는 이 타입을 가져요([[RAP: 핸들러 클래스 (CL_ABAP_BEHAVIOR_HANDLER, METHODS ... FOR)]])."]
},
"RAP: %cid, %cid_ref (Content ID)": {
  src: ["abapderived_types_cid_ref.htm"],
  g: [["규칙", [
    ["%cid", "타입 ABP_BEHV_CID 문자열. 한 EML 요청 안에서 유일, 그 요청에서만 유효. strict(2)에서는 사용 강제", ""],
    ["지정", "관심이 없어도 지정 추천. early·late numbering에서는 필수. AUTO FILL CID로 자동 생성 가능해요.", ""],
    ["%cid_ref", "같은 MODIFY 요청 안의 %cid를 같은 값으로 참조. 다른 요청의 %cid는 못 가리켜요. CREATE BY, UPDATE, DELETE, EXECUTE에서", ""],
    ["%cid_ref가 있으면", "%key는 무시되고 생략 가능해요.", ""],
    ["자동 생성 %cid", "%cid_ref로 참조할 수 없어요. 참조할 것은 직접 지정", ""],
    ["MAPPED", "%cid → 실제 키(또는 %pid). 다음 요청부터는 매핑된 키를 써요", ""]
  ], ["항목", "규칙", "비고"]]],
  n: ["%cid는 보조 키 cid로 빠르게 찾을 수 있어요."]
},
"RAP: 키 성분 (%key, %tky, %pky, %pid, %tmp, %is_draft)": {
  src: ["abapderived_types_keys_identifiers.htm", "abapderived_types_is_draft.htm", "abapderived_types_key.htm", "abapderived_types_pid.htm", "abapderived_types_pky.htm", "abapderived_types_pre.htm", "abapderived_types_tky.htm", "abapderived_types_tmp.htm"],
  p: [
    "PK는 CDS view entity에서 key로 지정한 필드로 이루어지고, 인스턴스를 유일하게 가리키며, create 뒤에는 바꿀 수 없어요. 같은 PK가 이미 DB에 있으면 저장이 거부돼요.",
    "인스턴스는 instance identifier(PK 필드 + 관련 % 성분)나 content identifier(%cid), 또는 둘 다로 가리켜요. late numbering에서는 저장 직전에야 최종 키가 정해져서 그때까지 임시 키를 써요.",
    "기본 원칙: 상호작용 단계에서 인스턴스는 늘 트랜잭션 키(%tky)로 유일하게 구별돼야 해요. %tky에는 그 시나리오에 필요한 성분이 모두 들어 있어요."
  ],
  g: [
    ["키 성분", [
      ["%key", "PK 필드 묶음. 저장된 인스턴스 식별자. %control 안에서는 ABP_BEHV_FLAG", "ls-%key"],
      ["%is_draft", "draft(01)·active(00) 표시. 타입 ABP_BEHV_FLAG. draft를 만들려면 명시. %tky 안에 있어요", "%is_draft = if_abap_behv=>mk-on"],
      ["%pid", "late numbering의 임시 ID(ABP_BEHV_PID). create 핸들러에서 매기고 %cid ↔ %pid를 mapped에. adjust_numbers에서 최종 키로", ""],
      ["%pky", "%pid + %key. 생성부터 다음 저장까지 바뀌지 않는 식별자. late numbering이 아니면 %key와 같아요. %tky가 없는 맥락(일부 액션)에서 유용", ""],
      ["%tky", "%pky + %is_draft. 트랜잭션 키. draft·late numbering이 아니면 빈 성분은 비어 있을 뿐이라 늘 써도 돼요", "%tky = k-%tky"],
      ["%tmp", "late numbering의 임시 키 값. adjust_numbers의 MAPPED LATE에서", ""],
      ["%pre", "%tmp + %pid. MAPPED LATE에서 임시 → 최종 키 매핑", ""]
    ], ["성분", "의미", "예"]],
    ["시나리오별 관계", [
      ["보통(early numbering, draft 없음)", "%key = %pky = %tky", ""],
      ["draft", "%tky = %key + %is_draft", ""],
      ["late numbering", "%pky = %pid + %key. adjust_numbers에서 %pre(%pid, %tmp) → %key", ""]
    ], ["시나리오", "관계", "비고"]]
  ],
  n: ["%key 대신 %tky를 쓰면 나중에 draft로 바꿔도 코드를 많이 고치지 않아도 돼요.", "키 component group을 섞어 대입(wa-%tky = wa-%key)하거나 서로 다른 엔티티의 같은 group끼리 대입하면 타입 호환이 보장되지 않아 경고가 나요.", "COMMIT ENTITIES BEGIN … END 안의 [[RAP: CONVERT KEY]]로 %pid(또는 %pre)에서 최종 키를 얻어요."]
},
"RAP: 정보 성분 (%fail, %msg, %element, %global, %state_area ...)": {
  src: ["abapderived_types_element.htm", "abapderived_types_fail.htm", "abapderived_types_foreign.htm", "abapderived_types_global.htm", "abapderived_types_msg.htm", "abapderived_types_other.htm", "abapderived_types_own.htm", "abapderived_types_path.htm", "abapderived_types_state_area.htm"],
  g: [["성분", [
    ["%fail", "FAILED [EARLY|LATE]. 구조. %fail-cause에 실패 원인(IF_ABAP_BEHV의 T_FAILINFO, 예: NOT_FOUND)", "%fail-cause = if_abap_behv=>cause-not_found"],
    ["%msg", "REPORTED. TYPE REF TO IF_ABAP_BEHV_MESSAGE(IF_T100_DYN_MSG 포함). 직접 구현이 필요 없으면 상속된 new_message( ), new_message_with_text( )", ""],
    ["%element", "REPORTED. 메시지가 가리키는 키·데이터 필드·association 표시(ABP_BEHV_FLAG). association을 표시하면 하위 인스턴스 전체", "%element-EndDate = if_abap_behv=>mk-on"],
    ["%global", "REPORTED. global feature control·global 권한 메시지(인스턴스와 무관) 표시. ABP_BEHV_FLAG", ""],
    ["%state_area", "REPORTED. string. 채우면 state message, 비우면 transition message. EML에서는 READ로만 state message를 받고 이때 %STATE가 와요", ""],
    ["%path", "REPORTED. 자식 엔티티 메시지를 부모(와 루트)에 연결. 자식마다 채워야 해요", ""],
    ["%other", "REPORTED. 특정 엔티티와 무관한 static transition message. STANDARD TABLE OF REF TO IF_ABAP_BEHV_MESSAGE", ""],
    ["%own", "RESPONSE FOR REPORTED LATE. BDEF의 모든 자기 엔티티(TYPE TABLE FOR REPORTED LATE)", ""],
    ["%foreign", "RESPONSE FOR REPORTED LATE. map_messages에서 foreign entity 메시지 모음", ""]
  ], ["성분", "의미", "예"]]],
  n: ["메시지 처리 자세한 규칙은 RAP 개발 가이드의 Messages 절에 있어요.", "state message는 인스턴스 상태에 묶여 남는 메시지(예: validation 오류), transition message는 요청 한 번에만 의미가 있는 메시지예요."]
},
"RAP: 기타 성분 (%control, %data, %target, %param, %action ...)": {
  src: ["abapderived_types_action.htm", "abapderived_types_assoc.htm", "abapderived_types_control.htm", "abapderived_types_create.htm", "abapderived_types_data.htm", "abapderived_types_delete.htm", "abapderived_types_features.htm", "abapderived_types_field.htm", "abapderived_types_op.htm", "abapderived_types_param.htm", "abapderived_types_perm.htm", "abapderived_types_target.htm", "abapderived_types_update.htm"],
  g: [["성분", [
    ["%data", "모든 키(%key 포함)와 데이터 필드. 필드는 %data- 없이 바로 써도 돼요", "ls-CustomerId"],
    ["%control", "키·데이터 필드마다 플래그(ABP_BEHV_FLAG): 제공한 필드(CREATE/UPDATE) 또는 요청한 필드(READ). FIELDS ( ) WITH 등은 자동, FROM은 직접 채워야", "%control-Status = if_abap_behv=>mk-on"],
    ["%target", "create by association의 대상 인스턴스 표준 테이블(%cid, %key, %data, %control)", ""],
    ["%param", "액션·함수의 파라미터/결과. result가 있으면 구현이 채워야(selective면 요청 필드만). Edit에서는 preserve_changes(abap_true면 draft가 이미 있을 때 거부, 기본 abap_false면 active로 덮어써 draft 변경을 잃어요)", ""],
    ["%action, %assoc", "BDEF의 액션·association마다 플래그. feature control, 권한, 실패 응답에서", "%action-acceptTravel"],
    ["%create, %update, %delete", "표준 동작 플래그. 권한·feature·실패 응답에서", ""],
    ["%field", "필드 특성이 있는 필드마다 ABP_BEHV_FEATURE 값", ""],
    ["%features", "feature control 정보를 돌려줄 때(예: %features-%update)", ""],
    ["%op", "표준·비표준 동작·association 성분 묶음. 메시지·권한에서 어떤 동작 관련인지(예: %op-%create)", ""],
    ["%perm", "PERMISSIONS RESULT의 권한 묶음", ""]
  ], ["성분", "의미", "예"]]],
  n: ["플래그 값은 if_abap_behv=>mk-on(01)과 mk-off(00)를 써요. [[RAP: MODIFY ENTITIES]]의 field_spec이 %control을 어떻게 채우는지도 함께 봐요."]
}
});
