// ===== 원본 전체 묶음 8: RAP 비즈니스 오브젝트 (8) RAP Business Event, Type Mapping, 시스템 클래스, 구현 규칙 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["RAP: 이벤트 핸들러 클래스 (CLASS ... FOR EVENTS OF, FOR ENTITY EVENT)","abenclass_for_events.htm","rap",0,"RAP Business Event를 같은 시스템에서 받아 처리(local consumption)하는 클래스예요. 글로벌 클래스에 FOR EVENTS OF 루트엔티티를 붙이고, CCIMP 인클루드에 CL_ABAP_BEHAVIOR_EVENT_HANDLER를 상속한 로컬 클래스를 만들어 METHODS ... FOR ENTITY EVENT로 핸들러 메서드를 정의해요. 비동기로 불려요.","CLASS zcl_travel_events DEFINITION PUBLIC ABSTRACT FINAL\n  FOR EVENTS OF zi_travel.\nENDCLASS.\nCLASS zcl_travel_events IMPLEMENTATION.\nENDCLASS.\n\n\" CCIMP 인클루드\nCLASS lhe_travel DEFINITION INHERITING FROM cl_abap_behavior_event_handler.\n  PRIVATE SECTION.\n    METHODS on_accepted FOR ENTITY EVENT\n      lt_accepted FOR Travel~travelAccepted.\nENDCLASS.\nCLASS lhe_travel IMPLEMENTATION.\n  METHOD on_accepted.\n    LOOP AT lt_accepted INTO DATA(ls_evt).\n      \" ls_evt-%key, ls_evt-%param\n    ENDLOOP.\n  ENDMETHOD.\nENDCLASS.",""],
["RAP: RAISE ENTITY EVENT","abapraise_entity_event.htm","rap",0,"RAP Business Event를 일으켜요. Behavior Pool에서만 쓸 수 있고, 이벤트는 루트 노드 수준이라 bdef는 RAP BO(확장이면 interface BDEF)의 이름이에요. tab은 TYPE TABLE FOR EVENT로, 루트 키(%key)와 파라미터(%param)를 담아요.","METHOD save_modified.\n  IF create-travel IS NOT INITIAL.\n    RAISE ENTITY EVENT zi_travel~travelCreated\n      FROM VALUE #( FOR c IN create-travel ( %key-TravelId = c-TravelId ) ).\n  ENDIF.\n  IF delete-travel IS NOT INITIAL.\n    RAISE ENTITY EVENT zi_travel~travelDeleted\n      FROM VALUE #( FOR d IN delete-travel\n                    ( %key-TravelId = d-TravelId\n                      %param      = VALUE #( Reason = 'DELETED' ) ) ).\n  ENDIF.\nENDMETHOD.",""],
["RAP: Type Mapping (CORRESPONDING MAPPING FROM ENTITY, SET FLAGS, SET NAMES)","abapeml_corresponding.htm","rap",0,"BDEF의 mapping for를 ABAP에서 쓰는 방법이에요. CORRESPONDING의 MAPPING FROM/TO ENTITY, USING/CHANGING CONTROL 변형, ABAP SQL 쓰기 문장의 MAPPING FROM ENTITY, %control·%element와 필드 이름 목록을 서로 바꾸는 SET FLAGS / SET NAMES가 있어요.","\" BDEF: mapping for zs_travel_legacy { TravelId = id; Description = descr; }\nDATA gs_legacy TYPE zs_travel_legacy.\ngs_legacy = CORRESPONDING #( gs_upd MAPPING FROM ENTITY USING CONTROL ).\n\nDATA gt_result TYPE TABLE FOR READ RESULT zi_travel.\ngt_result = CORRESPONDING #( gt_legacy MAPPING TO ENTITY ).\n\n\" DB 테이블에 바로 (BDEF: mapping for ztravel ...)\nINSERT ztravel FROM TABLE @gt_create MAPPING FROM ENTITY.\nUPDATE ztravel FROM TABLE @gt_update\n  INDICATORS SET STRUCTURE %control MAPPING FROM ENTITY.",""],
["RAP: CL_ABAP_BEHV_AUX, CL_ABAP_BEHVDESCR","abaprap_system_classes.htm","rap",0,"RAP 관련 시스템 클래스예요. CL_ABAP_BEHV_AUX는 지금 트랜잭션 단계, 핸들러·세이버 메서드의 맥락(privileged, projection·interface 경유 등), 메서드 종류를 알려 주고, CL_ABAP_BEHVDESCR는 BDEF derived type의 RTTI·RTTC(타입 정보 조회, 데이터 객체 생성)를 제공해요.","cl_abap_behv_aux=>get_current_context(\n  IMPORTING privileged     = DATA(gv_priv)\n            from_projection = DATA(gv_proj) ).\nDATA(gv_phase) = cl_abap_behv_aux=>get_current_phase( ).\n\nDATA(lr_upd) = cl_abap_behvdescr=>create_data(\n  '\\BDEF=ZI_TRAVEL\\ENTITY=ZI_TRAVEL\\TYPE=UPDATE' ).",""],
["RAP: 구현 규칙 (RAP BO Contract)","abaprap_impl_rules.htm","rap",0,"RAP BO 계약(RAP BO contract)은 제공자와 소비자 구현이 지켜야 하는 규칙이에요. ABAP 계약 검사가 계약 위반과 Controlled SAP LUW의 단계별 금지 문장을 검사하고, 체크포인트 그룹 CC_STMT, CC_RAP_CONTRACT, CC_RAP_INTERNAL로 켜서 로그를 남기거나 런타임 오류를 낼 수 있어요.","\" 규칙을 지킨 소비자 코드 예\nMODIFY ENTITIES OF zi_travel\n  ENTITY Travel\n    CREATE FIELDS ( CustomerId ) WITH VALUE #(\n      ( %cid = 'T1' CustomerId = '000042' ) )   \" %cid 늘 지정\n  MAPPED DATA(gs_mapped)\n  FAILED DATA(gs_failed)                       \" FAILED 받기\n  REPORTED DATA(gs_reported).\n\" readonly 필드는 바꾸지 않고, 같은 인스턴스를 두 번 update하지 않아요",""]
);

Object.assign(DETAIL, {
"RAP: 이벤트 핸들러 클래스 (CLASS ... FOR EVENTS OF, FOR ENTITY EVENT)": {
  lvl: "심화", pre: ["RAP BDL: event, managed event"],
  g: [
    ["구성", [
      ["CLASS ... DEFINITION PUBLIC [ABSTRACT] [FINAL] FOR EVENTS OF bdef", "글로벌 이벤트 핸들러 클래스. bdef는 이벤트를 정의한 루트 엔티티나 이벤트를 노출한 interface BDEF. 암묵적 ABSTRACT, FINAL", ""],
      ["CLASS lhe ... INHERITING FROM cl_abap_behavior_event_handler", "CCIMP 인클루드의 로컬 클래스. 암묵적 ABSTRACT, FINAL", ""],
      ["METHODS meth [FINAL] FOR ENTITY EVENT [IMPORTING] par FOR bdef~evt", "PRIVATE SECTION의 인스턴스 메서드. 이름 자유. 한 메서드가 여러 이벤트 처리 가능(FOR bdef~evt1 bdef~evt2 ...)", ""]
    ], ["문법", "의미", "비고"]],
    ["파라미터", [
      ["par", "TYPE TABLE FOR EVENT. 파라미터 있는 이벤트면 %key + %param, 없으면 %key만. interface면 interface BDEF 기준", ""],
      ["전달", "참조 전달(REFERENCE(par) 가능). IMPORTING만, FINAL·IMPORTING은 생략 가능(암묵적)", ""],
      ["응답 파라미터", "없음(핸들러·세이버 메서드와 달라요)", ""]
    ], ["항목", "규칙", "비고"]]
  ],
  n: [
    "이벤트 처리는 이벤트를 정의한 BO나 다른 BO의 구현이 아니에요. BO 하나에 이벤트 핸들러 클래스가 여러 개 있을 수 있어요.",
    "한 이벤트 핸들러 클래스 안에서 같은 이벤트를 두 번 처리할 수 없어요.",
    "핸들러 메서드는 RAISE ENTITY EVENT 뒤 같은 시스템에서 비동기로 처리돼요. BDEF 쪽은 [[RAP BDL: event, managed event]]에서 봐요."
  ],
  src: [
    "abenrap_events.htm",
    "abencl_abap_behavior_event_handler.htm",
    "abenmethod_for_entity_event.htm"
  ]
},
"RAP: RAISE ENTITY EVENT": {
  lvl: "심화", pre: ["RAP: 핸들러·세이버 메서드 안의 제한"],
  g: [
    ["규칙", [
      ["bdef~evt", "bdef는 RAP BO 이름(interface를 쓰는 확장이면 interface BDEF 이름). evt는 BDEF나 BDEF 확장에 정의된 이벤트", ""],
      ["FROM tab", "TYPE TABLE FOR EVENT. 늘 루트 키 %key, 파라미터가 있으면 %param", ""],
      ["쓸 수 있는 곳", "Behavior Pool만. 세이버 메서드(save, save_modified)에서 일으키는 것을 추천. managed는 with additional save의 구현에서", ""],
      ["Behavior Pool 밖에서 필요할 때", "Behavior Pool 글로벌 클래스에 로컬 클래스를 만들고 static 메서드로 감싸요", ""],
      ["효과", "이벤트 핸들러 메서드 호출", ""]
    ]]
  ],
  n: [
    "핸들러·세이버 제한 표에서 이벤트 일으키기는 adjust_numbers와 save/save_modified에서만 허용돼요([[RAP: 핸들러·세이버 메서드 안의 제한]])."
  ]
},
"RAP: Type Mapping (CORRESPONDING MAPPING FROM ENTITY, SET FLAGS, SET NAMES)": {
  lvl: "심화", pre: ["CORRESPONDING #( )", "RAP BDL: mapping for (Type Mapping)"],
  p: ["unmanaged BO처럼 기존(비 RAP) 타입과 함수를 RAP에 끌어올 때, BDEF derived type과 기존 타입의 필드 이름이 다르거나 control 정보가 따로 있으면 type mapping이 필요해요. 매핑은 먼저 BDEF에 정의돼 있어야 해요([[RAP BDL: mapping for (Type Mapping)]])."],
  g: [
    ["CORRESPONDING 변형", [
      ["ntype = CORRESPONDING dtype|#( in_d MAPPING FROM ENTITY )", "입력 derived type(TABLE FOR UPDATE 등) → 기존 타입", ""],
      ["out_d = CORRESPONDING dtype|#( ntype MAPPING TO ENTITY )", "기존 타입 → 출력 derived type(TABLE FOR READ RESULT 등)", ""],
      ["ntype = CORRESPONDING #( in_d USING CONTROL )", "%control이 켜진 필드만 옮겨요", ""],
      ["ntype = CORRESPONDING #( in_d MAPPING FROM ENTITY USING CONTROL )", "매핑 + %control 존중", ""],
      ["in_d = CORRESPONDING #( ntype CHANGING CONTROL )", "기존 타입의 값이 있는 필드에 %control 01, 초기값이면 00", ""]
    ], ["문법", "의미", "비고"]],
    ["ABAP SQL ... MAPPING FROM ENTITY", [
      ["INSERT dbtab FROM @wa|TABLE @itab MAPPING FROM ENTITY", "TYPE STRUCTURE/TABLE FOR CREATE, UPDATE, DELETE, CHANGE 가능해요.", ""],
      ["MODIFY ... MAPPING FROM ENTITY", "같음", ""],
      ["UPDATE ... [INDICATORS SET STRUCTURE %control] MAPPING FROM ENTITY", "%control로 바꿀 열만 지정 가능해요.", ""],
      ["DELETE ... MAPPING FROM ENTITY", "삭제", ""],
      ["형 변환 문제", "INT4 → NUMC 같은 경우 CORRESPONDING ... MAPPING FROM ENTITY가 자동 실행. 변환 오류는 CX_SY_CONVERSION_ERROR(잡을 수 있음)", ""]
    ], ["문법", "의미", "비고"]],
    ["SET FLAGS / SET NAMES", [
      ["SET FLAGS src FROM NAMES fields MAPPING TYPE p_type | LIKE var.", "필드 이름 목록(ABP_FIELD_NAME_TAB) → src의 %control·%element 플래그(목록에 있으면 01, 없으면 00)", ""],
      ["SET NAMES fields FROM FLAGS src MAPPING TYPE p_type | LIKE var.", "%control·%element에서 초기값이 아닌 필드 이름을 목록으로", ""],
      ["MAPPING TYPE p_type / LIKE var", "필드 이름이 기존 DDIC 구조(legacy) 이름일 때 그 타입·변수 지정. BDEF에 그 타입 매핑이 있어야", ""],
      ["short dump", "TCHK_TYPE_LOAD(이름 타입 부적합), BEHAVIOR_FLAGS_NAMES_ERROR(derived type 쪽 타입 부적합, 매핑 없음)", ""]
    ], ["문법", "의미", "비고"]]
  ],
  n: [
    "일반 CORRESPONDING 문법은 [[CORRESPONDING #( )]]에서 봐요."
  ],
  src: [
    "abapeml_type_mapping.htm",
    "abapmapping_from_entity.htm",
    "abapset_flags.htm",
    "abapset_names.htm"
  ]
},
"RAP: CL_ABAP_BEHV_AUX, CL_ABAP_BEHVDESCR": {
  lvl: "심화", pre: [],
  g: [
    ["CL_ABAP_BEHV_AUX", [
      ["GET_CURRENT_PHASE", "지금 단계: 상호작용 단계, early save, late save", ""],
      ["GET_CURRENT_CONTEXT", "지금 핸들러·세이버 메서드의 맥락(privileged, from_projection, for_permissions, interface 경유 여부 등)", ""],
      ["GET_CURRENT_HANDLER_KIND", "메서드 종류(도메인 ABP_BEHV_KIND 값)", ""]
    ], ["메서드", "알려 주는 것", "비고"]],
    ["CL_ABAP_BEHVDESCR (일부)", [
      ["GET_ROOT, GET_ROOTS_OF_ENTITIES", "엔티티의 루트 엔티티", ""],
      ["GET_TYPE", "엔티티·동작의 런타임 타입 정보", ""],
      ["CREATE_DATA", "derived type 데이터 객체 생성(CRUD, action)", ""],
      ["GET_ABS_TYPENAME", "엔티티·동작의 절대 타입 이름", ""],
      ["SET_CONTROL_FLAG, GET_CONTROL_FLAG, GET_CONTROL_FIELDS", "%control 채우기·읽기", ""],
      ["GET_FOREIGN_ENTITIES", "foreign entity와 alias", ""]
    ], ["메서드", "하는 일", "비고"]]
  ],
  n: [
    "early·late save 단계에서는 GET_CURRENT_CONTEXT의 from_projection 말고 다른 성분은 의미가 없어요.",
    "for_permissions로 modify 요청 처리 중 권한·feature control을 두 번 검사하지 않게 할 수 있어요.",
    "쓰임 예: interface BDEF로 접근하면 요청이 기반 BO로 바로 넘어가는데, 기반 BO 구현이 어떤 interface(또는 projection 확장 엔티티)를 통해 불렸는지 알고 싶을 때.",
    "나머지 옵션과 주의는 [[RAP: CL_ABAP_BEHV_AUX, CL_ABAP_BEHVDESCR, 세부]]에 모아 뒀어요."
  ],
  chk: [
    "GET_CURRENT_CONTEXT의 출력 파라미터 전체 목록은 원문 표를 다 확인하지 못했어요. 클래스 문서에서 확인해요."
  ],
  src: [
    "abaprap_cl_abap_behv_aux.htm",
    "abapcl_abap_behvdescr.htm"
  ]
},
"RAP: 구현 규칙 (RAP BO Contract)": {
  lvl: "심화", pre: ["RAP: 핸들러·세이버 메서드 안의 제한", "Controlled SAP LUW (CL_ABAP_TX)"],
  g: [
    ["체크포인트 그룹", [
      ["CC_STMT", "Controlled SAP LUW 검사: 트랜잭션 단계별 금지 문장·동작", "BEHAVIOR_ILLEGAL_STATEMENT, BEHAVIOR_ILLEGAL_STMT_IN_CALL"],
      ["CC_RAP_CONTRACT, CC_RAP_INTERNAL", "RAP BO 계약 검사(소비자·제공자 구현)", "BEHAVIOR_CONTRACT_VIOLATION"],
      ["활성화가 필요 없는 경우", "strict(2), 제한된 ABAP 언어 버전 범위 구현 등에서는 늘 검사", ""]
    ], ["그룹", "검사", "런타임 오류"]],
    ["계약 위반 예", [
      ["%cid 없음", "create, create by association(%target 안에도), factory action에 늘 %cid. 관심 없으면 AUTO FILL CID", ""],
      ["저장 순서 중 EML MODIFY", "제공자는 상호작용 단계와 finalize에서만 MODIFY", ""],
      ["with additional implementation draft action의 잘못된 구현", "edit, discard, activate는 failed를 돌려주면 안 되고, edit, discard, activate, resume은 state message(%state_area)를 돌려주면 안 돼요", ""],
      ["잘못된 권한 검사", "권한 컨텍스트를 정의했다면 own 컨텍스트에 없거나 다른 컨텍스트로 꺼지지 않은 권한 객체 검사는 안 돼요", "BEHAVIOR_UNEXPECTED_AUTH_CHECK"],
      ["잘못된 임시 키 매핑", "소비자는 최종 키가 없는 임시 키의 매핑을 요청하면 안 돼요(세션 중 지운 인스턴스 등). 제공자는 실패하지 않은 모든 임시 키를 매핑해야 해요", ""],
      ["static feature control 무시", "readonly 필드를 update하거나 mandatory 필드 없이 create하면 안 돼요", ""]
    ], ["위반", "규칙", "비고"]]
  ],
  n: [
    "체크포인트 그룹을 켜면 위반을 로그로 남기거나 런타임 오류로 만들 수 있어요(SAAB).",
    "단계별 금지 문장은 [[RAP: 핸들러·세이버 메서드 안의 제한]], 개념은 [[Controlled SAP LUW (CL_ABAP_TX)]]에서 봐요. 전체 계약은 RAP 개발 가이드의 RAP Business Object Contract 절에 있어요.",
    "나머지 옵션과 주의는 [[RAP: 구현 규칙 (RAP BO Contract), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenabap_rap_other.htm"
  ]
}
});
