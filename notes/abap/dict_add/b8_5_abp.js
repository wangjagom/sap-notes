// ===== 원본 전체 묶음 8: RAP 비즈니스 오브젝트 (5) ABAP Behavior Pool: 핸들러·세이버 클래스, 제공자 전용 EML =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["RAP: 트랜잭션 모델 (Interaction Phase, Save Sequence)","abenabap_for_rap_bos.htm","rap",0,"RAP BO의 데이터는 transactional buffer에 있고, 한 RAP 트랜잭션은 상호작용 단계(interaction phase: READ·MODIFY가 버퍼를 바꿈)와 저장 순서(save sequence: COMMIT ENTITIES로 시작해 버퍼를 DB에 저장)로 나뉘어요. 상호작용은 핸들러 클래스, 저장은 세이버 클래스가 맡아요.","\" 상호작용 단계: 버퍼만 바뀌어요\nMODIFY ENTITIES OF zi_travel\n  ENTITY Travel UPDATE FIELDS ( Status )\n  WITH VALUE #( ( TravelId = gv_id Status = 'A' ) )\n  FAILED DATA(gs_failed) REPORTED DATA(gs_reported).\n\n\" 저장 순서: finalize → check_before_save → adjust_numbers → save → cleanup\nCOMMIT ENTITIES RESPONSE OF zi_travel\n  FAILED DATA(gs_cfailed) REPORTED DATA(gs_creported).\nIF sy-subrc <> 0.\n  ROLLBACK ENTITIES.\nENDIF.",""],
["RAP: ABAP Behavior Pool (CLASS ... FOR BEHAVIOR OF)","abapclass_for_behavior_of.htm","rap",0,"FOR BEHAVIOR OF bdef를 붙인 글로벌 클래스가 BDEF의 ABAP Behavior Pool(ABP)이에요. 글로벌 클래스 자체는 동작을 구현하지 않고, CCIMP 인클루드(Local Types)의 로컬 핸들러 클래스(상호작용 단계)와 세이버 클래스(저장 순서)가 구현해요.","\" 글로벌 클래스\nCLASS zbp_i_travel DEFINITION PUBLIC ABSTRACT FINAL\n  FOR BEHAVIOR OF zi_travel.\nENDCLASS.\nCLASS zbp_i_travel IMPLEMENTATION.\nENDCLASS.\n\n\" CCIMP 인클루드\nCLASS lhc_travel DEFINITION INHERITING FROM cl_abap_behavior_handler.\n  PRIVATE SECTION.\n    METHODS get_global_authorizations FOR GLOBAL AUTHORIZATION\n      IMPORTING REQUEST requested_authorizations FOR Travel RESULT result.\n    METHODS acceptTravel FOR MODIFY\n      IMPORTING keys FOR ACTION Travel~acceptTravel RESULT result.\nENDCLASS.\nCLASS lsc_zi_travel DEFINITION INHERITING FROM cl_abap_behavior_saver.\n  PROTECTED SECTION.\n    METHODS save_modified REDEFINITION.\nENDCLASS.",""],
["RAP: 핸들러 클래스 (CL_ABAP_BEHAVIOR_HANDLER, METHODS ... FOR)","abapmethods_for_rap_behv.htm","rap",0,"핸들러 클래스는 ABP의 CCIMP 인클루드에서 CL_ABAP_BEHAVIOR_HANDLER를 상속하는 로컬 클래스예요. METHODS meth FOR MODIFY|READ|LOCK|... 모양으로 RAP 전용 핸들러 메서드를 선언하고, 파라미터는 BDEF derived type으로 자동 타입이 정해져요.","CLASS lhc_travel DEFINITION INHERITING FROM cl_abap_behavior_handler.\n  PRIVATE SECTION.\n    METHODS create FOR MODIFY\n      IMPORTING entities FOR CREATE Travel.\n    METHODS read FOR READ\n      IMPORTING keys FOR READ Travel RESULT result.\n    METHODS lock FOR LOCK\n      IMPORTING keys FOR LOCK Travel.\n    METHODS setStatusNew FOR DETERMINE ON MODIFY\n      IMPORTING keys FOR Travel~setStatusNew.\nENDCLASS.",""],
["RAP: 핸들러 메서드 FOR MODIFY, FOR READ","abaphandler_meth_modify.htm","rap",0,"FOR MODIFY는 create, create by association, update, delete, action(draft action 포함)과 projection의 augment를 처리하고, FOR READ는 read, read by association, function을 처리해요. 한 메서드에 여러 동작을 묶을 수도 있어요.","METHODS acceptTravel FOR MODIFY\n  IMPORTING keys FOR ACTION Travel~acceptTravel RESULT result.\n\nMETHOD acceptTravel.\n  MODIFY ENTITIES OF zi_travel IN LOCAL MODE\n    ENTITY Travel UPDATE FIELDS ( Status )\n    WITH VALUE #( FOR k IN keys ( %tky = k-%tky Status = 'A' ) ).\n  READ ENTITIES OF zi_travel IN LOCAL MODE\n    ENTITY Travel ALL FIELDS WITH CORRESPONDING #( keys )\n    RESULT DATA(lt_travel).\n  result = VALUE #( FOR t IN lt_travel ( %tky = t-%tky %param = t ) ).\nENDMETHOD.",""],
["RAP: 핸들러 메서드 FOR DETERMINE, FOR VALIDATE","abaphandler_meth_det.htm","rap",0,"determination(FOR DETERMINE ON MODIFY|SAVE)과 validation(FOR VALIDATE ON SAVE)을 구현하는 핸들러 메서드예요. 입력은 대상 인스턴스의 키 테이블이고, validation은 failed와 reported를, determination은 reported를 채워요.","METHODS validateDates FOR VALIDATE ON SAVE\n  IMPORTING keys FOR Travel~validateDates.\n\nMETHOD validateDates.\n  READ ENTITIES OF zi_travel IN LOCAL MODE\n    ENTITY Travel FIELDS ( BeginDate EndDate ) WITH CORRESPONDING #( keys )\n    RESULT DATA(lt_travel).\n  LOOP AT lt_travel INTO DATA(ls_t) WHERE EndDate < BeginDate.\n    APPEND VALUE #( %tky = ls_t-%tky ) TO failed-travel.\n    APPEND VALUE #( %tky = ls_t-%tky\n                    %msg = new_message_with_text(\n                             severity = if_abap_behv_message=>severity-error\n                             text     = 'End date before begin date' )\n                    %element-EndDate = if_abap_behv=>mk-on ) TO reported-travel.\n  ENDLOOP.\nENDMETHOD.",""],
["RAP: 권한·기능 핸들러 (FOR AUTHORIZATION, FOR FEATURES)","abaphandler_meth_auth.htm","rap",0,"권한 검사(FOR INSTANCE AUTHORIZATION, FOR GLOBAL AUTHORIZATION)와 feature control(FOR INSTANCE FEATURES, FOR GLOBAL FEATURES)을 구현하는 핸들러 메서드예요. REQUEST로 무엇이 요청됐는지 받고 RESULT에 허용·금지를 돌려줘요.","METHODS get_instance_features FOR INSTANCE FEATURES\n  IMPORTING keys REQUEST requested_features FOR Travel RESULT result.\n\nMETHOD get_instance_features.\n  READ ENTITIES OF zi_travel IN LOCAL MODE\n    ENTITY Travel FIELDS ( Status ) WITH CORRESPONDING #( keys )\n    RESULT DATA(lt_travel).\n  result = VALUE #( FOR t IN lt_travel\n    ( %tky = t-%tky\n      %action-acceptTravel = COND #( WHEN t-Status = 'A'\n                                     THEN if_abap_behv=>fc-o-disabled\n                                     ELSE if_abap_behv=>fc-o-enabled ) ) ).\nENDMETHOD.",""],
["RAP: 핸들러 메서드 FOR LOCK, FOR NUMBERING, FOR PRECHECK","abaphandler_meth_lock.htm","rap",0,"FOR LOCK은 modify 동작 전에 자동으로 불려 lock master 인스턴스를 잠그고(unmanaged, lock master unmanaged), FOR NUMBERING은 early numbering에서 create 때 키를 매기고, FOR PRECHECK은 요청이 버퍼에 가기 전에 검사해요.","METHODS lock FOR LOCK\n  IMPORTING keys FOR LOCK Travel.\n\nMETHOD lock.\n  LOOP AT keys INTO DATA(ls_key).\n    CALL FUNCTION 'ENQUEUE_EZ_TRAVEL'\n      EXPORTING travel_id = ls_key-TravelId\n      EXCEPTIONS foreign_lock = 1 OTHERS = 2.\n    IF sy-subrc <> 0.\n      APPEND VALUE #( TravelId = ls_key-TravelId\n                      %fail-cause = if_abap_behv=>cause-locked ) TO failed-travel.\n    ENDIF.\n  ENDLOOP.\nENDMETHOD.",""],
["RAP: 세이버 클래스 (CL_ABAP_BEHAVIOR_SAVER, CL_ABAP_BEHAVIOR_SAVER_FAILED)","abenabp_cl_abap_beh_saver.htm","rap",0,"세이버 클래스는 CCIMP 인클루드에서 CL_ABAP_BEHAVIOR_SAVER를 상속해 세이버 메서드(finalize, check_before_save, adjust_numbers, save 등)를 REDEFINITION하는 로컬 클래스예요. RAP BO마다 하나만 있어요. 예외적으로 late save에서 오류를 돌려줘야 하면 CL_ABAP_BEHAVIOR_SAVER_FAILED를 상속해요.","\" unmanaged BO\nCLASS lsc_zi_flight DEFINITION INHERITING FROM cl_abap_behavior_saver.\n  PROTECTED SECTION.\n    METHODS finalize          REDEFINITION.\n    METHODS check_before_save REDEFINITION.\n    METHODS save              REDEFINITION.\n    METHODS cleanup           REDEFINITION.\n    METHODS cleanup_finalize  REDEFINITION.\nENDCLASS.\n\n\" managed BO + with additional save\nCLASS lsc_zi_travel DEFINITION INHERITING FROM cl_abap_behavior_saver.\n  PROTECTED SECTION.\n    METHODS save_modified REDEFINITION.\nENDCLASS.",""],
["RAP: 세이버 메서드 (finalize, check_before_save, adjust_numbers, save, cleanup)","abenabp_saver_methods.htm","rap",0,"저장 순서에서 RAP 런타임이 부르는 메서드들이에요. early save 단계(finalize → check_before_save, 실패하면 cleanup_finalize)를 통과하면 되돌릴 수 없는 지점이 되고, late save 단계(adjust_numbers → save/save_modified → cleanup)에서 DB에 저장해요.","METHOD save_modified.\n  \" create-travel, update-travel, delete-travel: 이번 트랜잭션의 변경\n  LOOP AT update-travel INTO DATA(ls_upd).\n    IF ls_upd-%control-Status = if_abap_behv=>mk-on.\n      INSERT zlog_travel FROM @( VALUE #( travel_id = ls_upd-TravelId\n                                          status    = ls_upd-Status ) ).\n    ENDIF.\n  ENDLOOP.\n  RAISE ENTITY EVENT zi_travel~travelChanged\n    FROM VALUE #( FOR u IN update-travel ( TravelId = u-TravelId ) ).\nENDMETHOD.",""],
["RAP: 핸들러·세이버 메서드 안의 제한","abapinvalid_stmts_in_rap_methods.htm","rap",0,"핸들러 메서드와 세이버 메서드마다 쓸 수 있는 문장이 정해져 있어요. 예를 들어 어떤 핸들러에서도 COMMIT/ROLLBACK WORK·ENTITIES, 표준 연결 DB 변경, 업데이트 함수 모듈 호출을 할 수 없고, DB 쓰기는 세이버 메서드 adjust_numbers와 save(save_modified)에서만 해요.","METHOD acceptTravel.          \" 핸들러: 상호작용 단계\n  \" UPDATE ztravel SET ...    → 금지 (DB 변경)\n  \" COMMIT WORK.              → 금지\n  MODIFY ENTITIES OF zi_travel IN LOCAL MODE ...   \" 허용(버퍼 변경)\nENDMETHOD.\n\nMETHOD save.                  \" 세이버: late save\n  MODIFY ztravel FROM TABLE @lt_buffer.           \" 여기서 DB 변경\nENDMETHOD.",""],
["RAP: IN LOCAL MODE","abapin_local_mode.htm","rap",0,"READ·MODIFY ENTITIES에 붙여 feature control과 권한 검사를 건너뛰어요. 그 RAP BO 자기 구현(Behavior Pool과 거기서 부르는 클래스) 안에서만 쓸 수 있어요. 예: UI에서 readonly인 Status를 액션 구현이 바꿀 때.","METHOD acceptTravel.\n  MODIFY ENTITIES OF zi_travel IN LOCAL MODE\n    ENTITY Travel\n    UPDATE FIELDS ( Status )        \" readonly 필드지만 바꿀 수 있어요\n    WITH VALUE #( FOR k IN keys ( %tky = k-%tky Status = 'A' ) ).\nENDMETHOD.",""],
["RAP: MODIFY AUGMENTING ENTITY, ENTITIES","abapmodify_aug_entity_entities.htm","rap",0,"projection BO의 augment 핸들러 안에서만 쓰는 MODIFY 변형이에요. 기반 BO로 가는 요청을 보강해요. 기반 BO의 엔티티만 바꿀 수 있고, FAILED·MAPPED·REPORTED를 쓸 수 없어요.","METHOD augment_create.\n  MODIFY AUGMENTING ENTITY zi_travel\n    UPDATE FIELDS ( Description )\n    WITH VALUE #( FOR e IN entities\n                  ( %cid_ref = e-%cid Description = 'Created via app' ) ).\nENDMETHOD.",""],
["RAP: AUTHORITY-CHECK DISABLE BEGIN CONTEXT","abapauthority-check_disable.htm","rap",0,"BDEF에 정의한 권한 컨텍스트(context for disable)를 켜고 꺼요. BEGIN과 END 사이에서 불리는 모든 메서드·함수에서 그 컨텍스트의 권한 객체 AUTHORITY-CHECK가 늘 성공해요. Behavior Pool에서만 쓸 수 있어요.","METHOD save.\n  AUTHORITY-CHECK DISABLE BEGIN CONTEXT zi_travel~zctx_travel.\n    CALL FUNCTION 'Z_LEGACY_SAVE_TRAVEL'   \" 안의 권한 검사를 건너뛰어요\n      EXPORTING it_travel = lt_travel.\n  AUTHORITY-CHECK DISABLE END.\nENDMETHOD.",""],
["RAP: SET ENTITIES ... BLOCKED / UNBLOCKED","abapset_entities.htm","rap",0,"Behavior Pool에서 지정한 루트 엔티티에 대한 EML 접근(MODIFY, READ, GET PERMISSIONS, SET LOCKS)을 RAP 트랜잭션 끝까지 막거나 풀어요. 막힌 상태에서 EML을 실행하면 CX_ABAP_BEHV_RUNTIME_ERROR로 short dump가 나요.","SET ENTITIES OF zi_travel BLOCKED.\nIF sy-subrc = 0.\n  \" 이제 zi_travel에 대한 EML은 short dump\nENDIF.\n...\nSET ENTITIES OF zi_travel UNBLOCKED.",""]
);

Object.assign(DETAIL, {
"RAP: 트랜잭션 모델 (Interaction Phase, Save Sequence)": {
  lvl: "심화", pre: ["Controlled SAP LUW (CL_ABAP_TX)"],
  order: "상호작용 단계(READ/MODIFY: 핸들러) → COMMIT ENTITIES → finalize → check_before_save → (실패: cleanup_finalize → 상호작용 단계로) → adjust_numbers → save/save_modified → cleanup",
  p: ["RAP BO 동작은 transactional buffer를 대상으로 동작하고 REST 원칙을 따라야 해요. managed BO는 provider가 버퍼를 제공·관리하고(managed transactional buffer, 비표준 동작에서는 EML로 접근), unmanaged BO는 Behavior Pool이 버퍼와 동작을 직접 제공해요(unmanaged transactional buffer, 구현 방법에 문법 제한은 없지만 소비자의 기대를 지켜야 해요).", "RAP BO 소비자는 AS ABAP 밖의 요청을 처리하는 RAP 런타임 프레임워크(OData)이거나 ABAP EML을 쓰는 ABAP 프로그램이에요.", "상호작용 단계에서는 READ·MODIFY 요청마다 핸들러 메서드가 불리고 결과가 버퍼에 쌓여요. COMMIT ENTITIES(또는 OData 요청의 끝)가 저장 순서를 시작해요. 저장 순서는 early save(finalize, check_before_save)와 late save(adjust_numbers, save/save_modified, cleanup)로 나뉘고, early save가 오류 없이 끝나면 되돌릴 수 없는 지점(point of no return)이에요.", "RAP 트랜잭션은 [[Controlled SAP LUW (CL_ABAP_TX)]]의 modify 단계(상호작용·early save)와 save 단계(late save)에 대응해요. 그래서 각 메서드에서 쓸 수 있는 문장이 제한돼요([[RAP: 핸들러·세이버 메서드 안의 제한]])."],
  g: [
    ["단계와 메서드", [
      ["상호작용 단계", "핸들러 메서드(FOR MODIFY, FOR READ, FOR LOCK, determination on modify ...)가 버퍼를 바꿔요", "MODIFY ENTITIES ..."],
      ["early save: finalize", "마지막 계산·변경. managed는 determination on save가 여기서", ""],
      ["early save: check_before_save", "버퍼 일관성 검사. managed는 validation이 여기서", ""],
      ["early save 실패", "cleanup_finalize가 변경을 버리고 상호작용 단계로 돌아가요", ""],
      ["late save: adjust_numbers", "late numbering의 임시 키 → 최종 키", ""],
      ["late save: save / save_modified", "버퍼를 DB에 저장", ""]
    ], ["단계", "하는 일", "예"]],
    ["버퍼 종류", [
      ["managed transactional buffer", "managed provider가 제공·관리. Behavior Pool에서는 EML로 접근", ""],
      ["unmanaged transactional buffer", "Behavior Pool이 직접 구현(보통 로컬 클래스의 static 인터널 테이블)", ""]
    ], ["종류", "설명", "비고"]]
  ],
  n: [
    "validation이 실패하면 저장 순서가 중단되고 버퍼는 남아요. 고치거나 [[RAP: ROLLBACK ENTITIES]]로 비워야 해요.",
    "EML 쪽 흐름은 [[RAP: ABAP EML 개요]], 세이버 메서드는 [[RAP: 세이버 메서드 (finalize, check_before_save, adjust_numbers, save, cleanup)]]에서 봐요.",
    "나머지 옵션과 주의는 [[RAP: 트랜잭션 모델 (Interaction Phase, Save Sequence), 세부]]에 모아 뒀어요."
  ]
},
"RAP: ABAP Behavior Pool (CLASS ... FOR BEHAVIOR OF)": {
  lvl: "심화", pre: ["RAP BDL: implementation in class ... unique"],
  g: [
    ["규칙", [
      ["CLASS ... DEFINITION PUBLIC [ABSTRACT] [FINAL] FOR BEHAVIOR OF bdef", "글로벌 클래스를 bdef의 ABP로. 이름은 보통 BP_(고객은 ZBP_)로 시작", ""],
      ["ABSTRACT, FINAL", "암묵적. 써도 되고 안 써도 돼요. 지금은 인스턴스화·상속 안 돼요.", ""],
      ["글로벌 클래스 내용", "static 메서드, CLASS-DATA, CONSTANTS, TYPES 가능해요.", ""],
      ["CCIMP 인클루드", "핸들러 클래스(하나 이상, 상호작용 단계)와 세이버 클래스(하나, 저장 순서)", ""],
      ["ABP 개수", "BDEF 하나에 여러 ABP 가능(구현 그룹 등)", ""],
      ["단위 테스트", "CL_ABAP_BEHV_TEST", ""]
    ], ["항목", "규칙", "비고"]]
  ],
  n: [
    "BDEF에 사용자 로직이 필요한 동작(비표준 동작, determination, validation 등)이 있으면 ABP가 필요해요([[RAP BDL: implementation in class ... unique]]).",
    "RAP BO 계약(RAP BO contract)을 지키도록 구현해야 해요. 자세한 가이드라인은 RAP 개발 가이드에 있어요([[RAP: 구현 규칙 (RAP BO Contract)]])."
  ],
  src: [
    "abenabap_provide_rap_bos.htm",
    "abenabap_behavior_pools.htm"
  ]
},
"RAP: 핸들러 클래스 (CL_ABAP_BEHAVIOR_HANDLER, METHODS ... FOR)": {
  lvl: "심화", pre: [],
  g: [
    ["핸들러 클래스", [
      ["INHERITING FROM cl_abap_behavior_handler", "CCIMP 인클루드의 로컬 클래스", ""],
      ["여러 개", "엔티티별, 읽기·쓰기별로 나눌 수 있어요", "lhc_travel, lhc_booking"],
      ["ABSTRACT, FINAL", "암묵적(RAP 런타임만 인스턴스화·호출)", ""],
      ["필수 메서드", "클래스마다 MODIFY, READ, LOCK 종류 중 최소 하나. 나머지는 보조 메서드 가능해요.", ""]
    ], ["항목", "규칙", "비고"]],
    ["METHODS meth FOR ...", [
      ["FOR MODIFY", "create, update, delete, association create, action, augment", "RAP: 핸들러 메서드 FOR MODIFY, FOR READ"],
      ["FOR READ", "read, read by association, function", ""],
      ["FOR LOCK / FOR NUMBERING / FOR PRECHECK", "잠금 / early numbering / precheck", ""],
      ["FOR DETERMINE ON SAVE|MODIFY / FOR VALIDATE ON SAVE", "determination / validation", ""],
      ["FOR [INSTANCE] AUTHORIZATION / FOR GLOBAL AUTHORIZATION", "권한", ""],
      ["FOR [INSTANCE] FEATURES / FOR GLOBAL FEATURES", "feature control", ""]
    ], ["문법", "용도", "자세히"]],
    ["파라미터 규칙", [
      ["IMPORTING", "최소 하나. IMPORTING 단어는 생략 가능. 이름은 자유. BDEF derived type", "IMPORTING keys FOR READ Travel"],
      ["CHANGING failed, reported, mapped", "이름이 정해진 응답 파라미터. 암묵적으로 있어서 생략 가능. 명시하면 TYPE data(런타임 타입은 TYPE RESPONSE FOR ...)", ""],
      ["RESULT result", "RAP 전용 단어로 명시(CHANGING으로는 못 써요)", "RESULT result"],
      ["REQUEST requested_...", "요청 정보. REQUEST 단어와 함께", ""],
      ["전달 방식", "참조 전달(REFERENCE)은 대부분 가능, 값 전달(VALUE)은 불가 → IMPORTING은 바꿀 수 없어요", ""],
      ["메서드 이름", "자유. 단 draft action(with additional implementation)과 augment 맥락의 이름은 정해져 있어요", ""]
    ], ["항목", "규칙", "예"]]
  ],
  n: [
    "failed(%fail-cause), reported(%msg)를 채워 소비자에게 실패와 메시지를 알려 주는 것을 추천해요. 예: APPEND VALUE #( %tky = k-%tky %fail-cause = if_abap_behv=>cause-not_found ) TO failed-travel.",
    "ADT의 F2 도움말에 failed, reported, mapped 외의 CHANGING 파라미터가 보이는 경우도 있어요.",
    "FOR MODIFY 하나로 여러 엔티티·동작을 처리할 수 있지만, 읽기 쉽게 메서드를 나누는 것이 좋아요."
  ],
  src: [
    "abenabp_handler_class.htm",
    "abenabp_cl_abap_beh_handler.htm"
  ]
},
"RAP: 핸들러 메서드 FOR MODIFY, FOR READ": {
  lvl: "심화", pre: [],
  g: [
    ["FOR MODIFY 변형", [
      ["FOR CREATE bdef", "생성. 입력 TYPE TABLE FOR CREATE. failed, reported, mapped", "IMPORTING entities FOR CREATE Travel"],
      ["FOR CREATE bdef\\_assoc", "create by association. TYPE TABLE FOR CREATE bdef\\_assoc", "IMPORTING entities FOR CREATE Travel\\_Booking"],
      ["FOR UPDATE bdef", "변경. TYPE TABLE FOR UPDATE", ""],
      ["FOR DELETE bdef", "삭제. TYPE TABLE FOR DELETE", ""],
      ["FOR ACTION bdef~action [REQUEST req] [RESULT res]", "액션. 입력 TYPE TABLE FOR ACTION IMPORT. REQUEST는 파라미터 있는 non-draft 액션, RESULT(TYPE TABLE FOR ACTION RESULT)는 result 있는 non-draft 액션만", "IMPORTING keys FOR ACTION Travel~accept RESULT result"],
      ["FOR ACTION bdef~activate|edit|discard|resume", "with additional implementation인 draft action", ""]
    ], ["변형", "설명", "예"]],
    ["FOR READ 변형", [
      ["FOR READ bdef RESULT res", "읽기. 입력 TYPE TABLE FOR READ IMPORT, 결과 TYPE TABLE FOR READ RESULT(필수)", "IMPORTING keys FOR READ Travel RESULT result"],
      ["FOR READ bdef\\_assoc FULL full RESULT res LINK link", "read by association. FULL은 결과 전체가 필요한지 표시, LINK는 원본-대상 키 짝", ""],
      ["FOR FUNCTION bdef~function [REQUEST req] RESULT res", "함수 실행", ""],
      ["CHANGING", "failed, reported (mapped 없음). failed·reported는 참조 전달 안 돼요.", ""]
    ], ["변형", "설명", "예"]]
  ],
  n: [
    "unmanaged BO는 표준 동작과 association 동작도 FOR MODIFY에 구현해요. managed BO는 액션과 augment만 구현해요.",
    "변경 메서드에서 결과를 버퍼에 쓰고, 새 인스턴스의 %cid와 키를 mapped에 돌려줘요."
  ],
  chk: [
    "원문은 FOR ACTION의 REQUEST 파라미터 타입을 TYPE STRUCTURE FOR GLOBAL FEATURES REQUEST bdef~action으로 적고 있어요. 문서 오기일 수 있어 시스템에서 확인이 필요해요."
  ],
  src: [
    "abaphandler_meth_read.htm"
  ]
},
"RAP: 핸들러 메서드 FOR DETERMINE, FOR VALIDATE": {
  lvl: "심화", pre: ["RAP BDL: determination", "RAP BDL: validation"],
  g: [
    ["문법", [
      ["FOR DETERMINE ON MODIFY IMPORTING keys FOR bdef~det", "determination on modify. keys는 TYPE TABLE FOR DETERMINATION. CHANGING reported(TYPE RESPONSE FOR REPORTED)", ""],
      ["FOR DETERMINE ON SAVE ...", "determination on save(저장 순서의 finalize 중)", ""],
      ["FOR VALIDATE ON SAVE IMPORTING keys FOR bdef~val", "validation. keys는 TYPE TABLE FOR VALIDATION. CHANGING failed, reported", ""]
    ], ["문법", "설명", "비고"]]
  ],
  n: [
    "validation 구현에서 EML MODIFY는 금지예요. determination은 MODIFY ENTITIES ... IN LOCAL MODE로 버퍼를 바꿔요.",
    "BDEF 쪽은 [[RAP BDL: determination]], [[RAP BDL: validation]]에서 봐요."
  ],
  src: [
    "abaphandler_meth_validate.htm"
  ]
},
"RAP: 권한·기능 핸들러 (FOR AUTHORIZATION, FOR FEATURES)": {
  lvl: "심화", pre: ["RAP BDL: authorization master / dependent", "RAP BDL: 동작 추가 옵션 (internal, features, precheck, authorization)"],
  g: [
    ["문법", [
      ["FOR [INSTANCE] AUTHORIZATION IMPORTING keys REQUEST req FOR bdef RESULT res", "인스턴스 권한. keys: TYPE TABLE FOR AUTHORIZATION KEY, req: TYPE STRUCTURE FOR AUTHORIZATION REQUEST, res: TYPE TABLE FOR AUTHORIZATION RESULT. CHANGING failed, reported", ""],
      ["FOR GLOBAL AUTHORIZATION IMPORTING REQUEST req FOR bdef RESULT res", "global 권한. req: TYPE STRUCTURE FOR GLOBAL AUTHORIZATION REQUEST, res: TYPE STRUCTURE FOR GLOBAL AUTHORIZATION RESULT. CHANGING reported만", ""],
      ["FOR [INSTANCE] FEATURES IMPORTING keys REQUEST req FOR bdef RESULT res", "인스턴스 feature control. keys: TYPE TABLE FOR INSTANCE FEATURES KEY, req: TYPE STRUCTURE FOR INSTANCE FEATURES REQUEST, res: TYPE TABLE FOR INSTANCE FEATURES RESULT. CHANGING failed, reported", ""],
      ["FOR GLOBAL FEATURES IMPORTING REQUEST req FOR bdef RESULT res", "global feature control. req·res: TYPE STRUCTURE FOR GLOBAL FEATURES REQUEST/RESULT. CHANGING reported만", ""]
    ], ["문법", "파라미터", "비고"]]
  ],
  n: [
    "INSTANCE는 생략할 수 있어요. 결과에는 %update, %delete, %action-이름, %field-이름, %assoc-이름 같은 성분에 if_abap_behv=>auth-allowed/unauthorized, if_abap_behv=>fc-o-enabled/disabled, fc-f-read_only 같은 값을 넣어요([[RAP: 정보 성분 (%fail, %msg, %element, %global, %state_area ...)]]).",
    "BDEF 쪽은 [[RAP BDL: authorization master / dependent]], [[RAP BDL: 동작 추가 옵션 (internal, features, precheck, authorization)]]에서 봐요."
  ],
  chk: [
    "결과 성분 값의 상수 이름(if_abap_behv=>auth-..., fc-o-..., fc-f-...)은 키워드 문서의 핸들러 페이지에 나오지 않아요. 인터페이스 IF_ABAP_BEHV에서 확인이 필요해요."
  ],
  src: [
    "abaphandler_meth_global_auth.htm",
    "abaphandler_meth_features.htm",
    "abaphandler_meth_global_features.htm"
  ]
},
"RAP: 핸들러 메서드 FOR LOCK, FOR NUMBERING, FOR PRECHECK": {
  lvl: "심화", pre: ["RAP BDL: lock master / lock dependent"],
  g: [
    ["문법", [
      ["FOR LOCK IMPORTING keys FOR LOCK bdef", "modify 전에 자동 호출. keys: TYPE TABLE FOR KEY OF. CHANGING failed, reported", ""],
      ["FOR NUMBERING IMPORTING entities FOR CREATE bdef", "early numbering. EML create 때 암묵적 호출. entities: TYPE TABLE FOR CREATE. CHANGING failed, reported, mapped(새 키를 %cid와 함께)", ""],
      ["FOR PRECHECK IMPORTING entities FOR CREATE|UPDATE|DELETE bdef", "precheck. 실패한 인스턴스를 failed·reported에 넣으면 버퍼에 가지 않아요", ""],
      ["FOR PRECHECK ... FOR CREATE bdef\\_assoc", "create by association precheck", ""],
      ["FOR PRECHECK ... FOR ACTION bdef~action [REQUEST req]", "액션 precheck", ""]
    ], ["문법", "설명", "비고"]]
  ],
  n: [
    "FOR LOCK에서는 보통 DDIC 잠금 객체(ENQUEUE_...)를 써요. lock dependent 엔티티의 잠금 요청은 lock master로 넘어가요([[RAP BDL: lock master / lock dependent]])."
  ],
  src: [
    "abaphandler_meth_numbering.htm",
    "abaphandler_meth_precheck.htm"
  ]
},
"RAP: 세이버 클래스 (CL_ABAP_BEHAVIOR_SAVER, CL_ABAP_BEHAVIOR_SAVER_FAILED)": {
  lvl: "심화", pre: [],
  g: [
    ["시나리오별 메서드", [
      ["unmanaged", "save(필수), adjust_numbers(late numbering일 때 필수), finalize, check_before_save, map_messages, cleanup, cleanup_finalize(선택)", ""],
      ["managed + additional/unmanaged save", "save_modified(필수), adjust_numbers(late numbering), cleanup(선택, and cleanup)", ""]
    ], ["시나리오", "메서드", "비고"]],
    ["규칙", [
      ["상속", "CL_ABAP_BEHAVIOR_SAVER(기본) 또는 CL_ABAP_BEHAVIOR_SAVER_FAILED", ""],
      ["위치", "ABP의 CCIMP 인클루드. RAP BO마다 하나", ""],
      ["ABSTRACT, FINAL", "암묵적", ""],
      ["호출 시점", "현재 RAP 트랜잭션에서 성공한 변경이 최소 하나 있고 저장 순서가 시작될 때(COMMIT ENTITIES 등)", ""],
      ["입력 데이터", "save_modified 말고는 인스턴스 데이터 입력이 없어요. 버퍼에서 직접 가져와요", ""]
    ], ["항목", "규칙", "비고"]],
    ["CL_ABAP_BEHAVIOR_SAVER_FAILED", [
      ["차이", "adjust_numbers, save, save_modified에 failed와 reported가 생겨요(기본은 failed 없음)", ""],
      ["쓰는 때", "late save에서 오류를 피할 수 없는 예외 상황. 예: 검증과 저장을 한 번에 하는 BAPI를 late save에서 부를 때", ""],
      ["오류가 나면", "RAP 트랜잭션이 불일치 상태. 소비자는 COMMIT ENTITIES 긴 형태로 응답을 받고, 계속 EML을 쓰려면 ROLLBACK ENTITIES 필요(아니면 CX_SADL_DUMP_APPL_MODEL_ERROR)", ""]
    ], ["항목", "내용", "비고"]]
  ],
  n: [
    "기본 원칙: 실패는 late save가 아니라 early save에서 찾아야 해요. CL_ABAP_BEHAVIOR_SAVER_FAILED는 여러 BO가 관련될 때 데이터 불일치 위험이 있어서 예외적으로만 써요."
  ],
  src: [
    "abenabp_saver_class.htm",
    "abenabp_cl_abap_beh_saver_failed.htm"
  ]
},
"RAP: 세이버 메서드 (finalize, check_before_save, adjust_numbers, save, cleanup)": {
  lvl: "심화", pre: ["RAP: 세이버 클래스 (CL_ABAP_BEHAVIOR_SAVER, CL_ABAP_BEHAVIOR_SAVER_FAILED)"],
  order: "finalize → check_before_save → (오류: cleanup_finalize) → adjust_numbers → save / save_modified → cleanup",
  g: [
    ["세이버 메서드", [
      ["finalize", "선택. early save 첫 메서드. 트랜잭션의 모든 BO에 대한 마지막 계산·변경. managed는 determination on save가 여기서. failed·reported(LATE). failed면 중단 → cleanup_finalize → 상호작용 단계로", ""],
      ["check_before_save", "선택. early save. 버퍼 일관성 검사. managed는 validation이 여기서. failed면 중단 → cleanup_finalize. 오류 없으면(기본 클래스) 되돌릴 수 없는 지점", ""],
      ["cleanup_finalize", "선택. early save. 파라미터 없음. finalize·check_before_save에 문제가 있을 때만 불려 버퍼를 비우고 다른 BO 변경도 되돌려요", ""],
      ["adjust_numbers", "late numbering이면 필수. late save. 임시 키·식별자(%pid 등)를 유일한 최종 키로 바꿔 mapped(TYPE RESPONSE FOR MAPPED LATE)에. reported", ""],
      ["save", "unmanaged에서 필수. late save. 버퍼 전체(cross-BO 인스턴스 포함)를 DB에. 앞 메서드가 모두 성공했을 때만. reported", ""],
      ["save_modified", "managed + additional/unmanaged save에서 필수(save는 못 씀). IMPORTING create·update(TYPE REQUEST FOR CHANGE), delete(TYPE REQUEST FOR DELETE). reported", ""]
    ], ["메서드", "설명", "비고"]]
  ],
  n: [
    "late save 메서드(adjust_numbers, save, save_modified)에는 기본으로 failed가 없어요. 트랜잭션을 멈춰야 하면 런타임 오류가 나요. 예외 상황에는 [[RAP: 세이버 클래스 (CL_ABAP_BEHAVIOR_SAVER, CL_ABAP_BEHAVIOR_SAVER_FAILED)]]의 SAVER_FAILED를 써요.",
    "같은 ABAP 세션에서 여러 RAP 트랜잭션이 돌 수 있으니 저장 뒤에는 버퍼를 비워요(cleanup). managed에서는 provider가 하고, unmanaged와 and cleanup을 쓴 경우는 직접 구현해요.",
    "business event는 save나 save_modified에서 [[RAP: RAISE ENTITY EVENT]]로 일으키는 것을 추천해요.",
    "나머지 옵션과 주의는 [[RAP: 세이버 메서드 (finalize, check_before_save, adjust_numbers, save, cleanup), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abensaver_finalize.htm",
    "abensaver_check_before_save.htm",
    "abensaver_adjust_numbers.htm",
    "abensaver_method_save.htm",
    "abaprap_saver_meth_save_modified.htm",
    "abensaver_method_cleanup.htm",
    "abapsaver_class_cleanup_finalize.htm",
    "abensaver_map_messages.htm"
  ]
},
"RAP: 핸들러·세이버 메서드 안의 제한": {
  lvl: "심화", pre: ["Controlled SAP LUW (CL_ABAP_TX)"],
  p: ["원문 표를 요약했어요. 핸들러 열: augment, feature control, precheck, 권한, 잠금, 읽기, CUD, determination on modify, determination on save, validation, function, action. 세이버 열: finalize, check_before_save, cleanup, cleanup_finalize, adjust_numbers, save/save_modified, map_messages."],
  g: [
    ["핸들러 메서드", [
      ["EML READ, GET PERMISSIONS, ABAP SQL SELECT, 암묵적 DB 커밋", "모든 핸들러에서 허용", ""],
      ["EML MODIFY", "CUD, determination on modify·on save, action에서 허용. augment에서는 AUGMENTING만. 나머지 금지예요.", ""],
      ["EML SET LOCKS", "잠금, CUD, determination on modify·on save, action에서 허용", ""],
      ["enqueue 잠금", "augment 말고 모두 허용", ""],
      ["권한 검사", "determination on save, validation 말고 모두 허용", ""],
      ["이벤트 일으키기, 키 변환(CONVERT KEY)", "모든 핸들러에서 금지예요.", ""]
    ], ["문장·동작", "허용 범위", "비고"]],
    ["세이버 메서드", [
      ["EML READ, ABAP SQL SELECT, IF_ABAP_TX_FUNCTIONAL·READ API", "모두 허용", ""],
      ["GET PERMISSIONS", "cleanup, save/save_modified 말고 허용", ""],
      ["EML MODIFY, IF_ABAP_TX_MODIFY API", "finalize, cleanup_finalize만", ""],
      ["SET LOCKS", "finalize만", ""],
      ["enqueue 잠금", "finalize, check_before_save, adjust_numbers, save만", ""],
      ["이벤트 일으키기, 업데이트·백그라운드 함수 모듈, 표준 연결 DB 변경, PERFORM ON COMMIT/ROLLBACK, IF_ABAP_TX_SAVE API", "adjust_numbers, save/save_modified만", ""]
    ], ["문장·동작", "허용 범위", "비고"]]
  ],
  n: [
    "API 분류 IF_ABAP_TX_*와 단계별 제한은 [[Controlled SAP LUW (CL_ABAP_TX)]]와 같은 개념이에요.",
    "나머지 옵션과 주의는 [[RAP: 핸들러·세이버 메서드 안의 제한, 세부]]에 모아 뒀어요."
  ]
},
"RAP: IN LOCAL MODE": {
  lvl: "심화", pre: [],
  g: [
    ["규칙", [
      ["쓸 수 있는 문장", "READ ENTITY/ENTITIES, MODIFY ENTITY/ENTITIES", ""],
      ["건너뛰는 것", "feature control, 권한 검사", ""],
      ["쓸 수 있는 곳", "그 BO의 구현 클래스(Behavior Pool)와 거기서 부르는 클래스(기존 코드 등). 정적으로 참조 못 하는 재사용 코드는 ADT 경고가 나지만 구현 클래스를 거쳐 불리면 런타임에 문제없어요", ""],
      ["short dump", "재사용 코드를 BO 구현 밖(예: 리포트)에서 부르거나 그 사이 다른 BO가 끼어들 때", ""],
      ["BAdI", "IN LOCAL MODE 금지. Behavior Pool에서만 쓰세요", ""],
      ["확장", "원래 BO와 확장 BO는 서로 local mode를 쓸 수 없어요", ""]
    ], ["항목", "규칙", "비고"]]
  ],
  n: [
    "제공자 전용 EML은 IN LOCAL MODE, MODIFY AUGMENTING, AUTHORITY-CHECK DISABLE, RAISE ENTITY EVENT예요.",
    "READ에 REPORTED를 지정하면 지정한 키의 인스턴스와 composition 자식의 state message까지 돌아와 느려져요. 소비자 요청에서는 %state_area에 %STATE 표시가 오고, IN LOCAL MODE로 읽으면 원래 %state_area 값을 볼 수 있어요."
  ],
  src: [
    "abeneml_in_abp.htm"
  ]
},
"RAP: MODIFY AUGMENTING ENTITY, ENTITIES": {
  lvl: "심화", pre: ["RAP BDL: augment (Projection BDEF)"],
  g: [
    ["문법", [
      ["MODIFY AUGMENTING ENTITY bdef operations", "짧은 형태. bdef는 projection된 루트 BO의 전체 이름(alias 불가)", ""],
      ["MODIFY AUGMENTING ENTITIES OF bdef ENTITY e1 operations ...", "긴 형태. e1, e2는 루트의 composition tree 엔티티", ""],
      ["RELATING TO orig BY rela", "원래 요청에 없는 새 인스턴스를 원래 인스턴스와 연결해 응답을 맞춰요", ""],
      ["operations", "모든 표준 동작과 action", ""]
    ]]
  ],
  n: [
    "FAILED, MAPPED, REPORTED를 쓸 수 없어요.",
    "원래 요청의 필드를 덮어쓰면 안 돼요. 같은 인스턴스·필드의 %control이 원래 요청과 보강 요청 둘 다에 켜져 있으면 안 돼요.",
    "BDEF 쪽은 [[RAP BDL: augment (Projection BDEF)]]에서 봐요."
  ]
},
"RAP: AUTHORITY-CHECK DISABLE BEGIN CONTEXT": {
  lvl: "심화", pre: ["RAP BDL: define authorization context", "AUTHORITY-CHECK"],
  g: [
    ["규칙", [
      ["BEGIN CONTEXT bdef~ctx", "BDEF bdef의 컨텍스트 ctx를 켜요", ""],
      ["켜져 있는 범위", "END까지 또는 문장 블록을 벗어날 때(RETURN, RAISE 등)까지. 그 사이 불린 모든 메서드·함수에 적용", ""],
      ["중첩", "가능. 켜진 모든 컨텍스트의 권한 객체 합집합이 꺼져요", ""],
      ["쓸 수 있는 곳", "Behavior Pool. 그 BDEF가 스택에 있어야 하고, 7.57부터는 컨텍스트를 정의한 BDEF의 구현 클래스에서만", ""],
      ["암묵적 활성화", "BDEF의 for disable ( ... )로 등록하면 해당 핸들러에 이 블록이 자동 생성돼요", ""]
    ]]
  ],
  n: [
    "BDEF 쪽은 [[RAP BDL: define authorization context]]에서 봐요. 일반 권한 검사 문법은 [[AUTHORITY-CHECK]]예요."
  ]
},
"RAP: SET ENTITIES ... BLOCKED / UNBLOCKED": {
  lvl: "심화", pre: [],
  g: [
    ["규칙", [
      ["root_ent", "RAP BO 루트 엔티티 전체 이름. 그 BO의 Behavior Pool에서만. 자식, abstract·interface·projection 루트, 확장은 안 돼요.", ""],
      ["막히는 문장", "MODIFY, READ, GET PERMISSIONS, SET LOCKS (IN LOCAL MODE 포함)", ""],
      ["범위", "RAP 트랜잭션 끝까지", ""],
      ["카운터", "BLOCKED마다 +1, UNBLOCKED마다 -1(음수 불가). 0이면 풀림, 1 이상이면 막힘. 값은 short dump에서만 보여요", ""],
      ["short dump", "CX_ABAP_BEHV_RUNTIME_ERROR. 루트 엔티티, 카운터 값, 마지막 BLOCKED 위치가 나와요", ""]
    ], ["항목", "규칙", "비고"]],
    ["sy-subrc", [
      ["0", "막힘/풀림 상태가 바뀌었어요", ""],
      ["4", "상태가 바뀌지 않았어요", ""]
    ], ["값", "의미", "비고"]]
  ],
  chk: [
    "create/read by association과 관련된 힌트(원문 끝부분)는 다 확인하지 못했어요."
  ]
}
});
