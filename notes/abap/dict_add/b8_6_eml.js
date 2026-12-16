// ===== 원본 전체 묶음 8: RAP 비즈니스 오브젝트 (6) ABAP EML: READ/MODIFY/COMMIT/ROLLBACK ENTITIES, GET PERMISSIONS, SET LOCKS =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["RAP: ABAP EML 개요","abeneml.htm","rap",0,"ABAP EML(Entity Manipulation Language)은 RAP BO와 BO interface에 접근하는 ABAP 문장 묶음이에요. transactional buffer를 읽고(READ ENTITIES) 바꾸고(MODIFY ENTITIES) 저장을 시작해요(COMMIT ENTITIES). 피연산자는 BDEF derived type으로 맞춤 제작된 인터널 테이블이에요.","\" 1) 읽기\nREAD ENTITIES OF zi_travel\n  ENTITY Travel ALL FIELDS WITH VALUE #( ( TravelId = gv_id ) )\n  RESULT DATA(gt_travel) FAILED DATA(gs_rf).\n\n\" 2) 바꾸기(버퍼)\nMODIFY ENTITIES OF zi_travel\n  ENTITY Travel EXECUTE acceptTravel FROM VALUE #( ( TravelId = gv_id ) )\n  FAILED DATA(gs_mf) REPORTED DATA(gs_mr).\n\n\" 3) 저장\nCOMMIT ENTITIES.\nIF sy-subrc <> 0.\n  ROLLBACK ENTITIES.\nENDIF.",""],
["RAP: EML 공통 요소 (PRIVILEGED, fields_tab, RESULT, 응답)","abapeml_response.htm","rap",0,"EML 문장들이 함께 쓰는 피연산자예요. 입력 인스턴스 테이블(fields_tab), 결과 테이블(RESULT), 응답 파라미터(FAILED, MAPPED, REPORTED), 권한 검사를 건너뛰는 PRIVILEGED가 있어요.","MODIFY ENTITIES OF zi_travel PRIVILEGED\n  ENTITY Travel\n  CREATE FIELDS ( CustomerId BeginDate EndDate )\n  WITH VALUE #( ( %cid = 'T1' CustomerId = '000042'\n                  BeginDate = '20270101' EndDate = '20270110' ) )\n  MAPPED   DATA(gs_mapped)     \" %cid → 새 키\n  FAILED   DATA(gs_failed)     \" 실패한 인스턴스 (%fail-cause)\n  REPORTED DATA(gs_reported).  \" 메시지 (%msg)\n\nLOOP AT gs_reported-travel INTO DATA(gs_rep).\n  DATA(gv_text) = gs_rep-%msg->if_message~get_text( ).\nENDLOOP.",""],
["RAP: MODIFY ENTITIES","abapmodify_entity_entities.htm","rap",0,"RAP BO 인스턴스를 바꾸는 EML 문장이에요. CREATE, CREATE BY \\_assoc, UPDATE, DELETE, EXECUTE(액션)를 transactional buffer에 실행해요. 짧은 형태(MODIFY ENTITY), 긴 형태(MODIFY ENTITIES OF), 동적 형태(OPERATIONS)가 있어요. DB에 남기려면 COMMIT ENTITIES가 필요해요.","MODIFY ENTITIES OF zi_travel\n  ENTITY Travel\n    CREATE FIELDS ( CustomerId BeginDate ) WITH VALUE #(\n      ( %cid = 'T1' CustomerId = '000042' BeginDate = '20270101' ) )\n    CREATE BY \\_Booking FIELDS ( CarrierId ConnectionId FlightDate ) WITH VALUE #(\n      ( %cid_ref = 'T1'\n        %target  = VALUE #( ( %cid = 'B1' CarrierId = 'LH'\n                              ConnectionId = '0400' FlightDate = '20270101' ) ) ) )\n  ENTITY Travel\n    UPDATE FIELDS ( Description ) WITH VALUE #( ( TravelId = gv_old Description = 'Changed' ) )\n    DELETE FROM VALUE #( ( TravelId = gv_del ) )\n  MAPPED DATA(gs_mapped) FAILED DATA(gs_failed) REPORTED DATA(gs_reported).\n\nCOMMIT ENTITIES.",""],
["RAP: READ ENTITIES","abapread_entity_entities.htm","rap",0,"RAP BO 인스턴스를 읽는 EML 문장이에요. 직접 읽기, read by association(BY \\_assoc), 함수 실행(EXECUTE)이 있고 결과는 늘 RESULT로 받아요. DB 값에 아직 저장되지 않은 지금 트랜잭션의 변경까지 더한 현재 상태를 돌려줘요.","READ ENTITIES OF zi_travel\n  ENTITY Travel\n    FIELDS ( CustomerId Status ) WITH VALUE #( ( TravelId = gv_id ) )\n    RESULT DATA(gt_travel)\n  ENTITY Travel\n    BY \\_Booking ALL FIELDS WITH VALUE #( ( TravelId = gv_id ) )\n    RESULT DATA(gt_booking) LINK DATA(gt_link)\n  ENTITY Travel\n    EXECUTE getTotalPrice FROM VALUE #( ( TravelId = gv_id ) )\n    RESULT DATA(gt_price)\n  FAILED DATA(gs_failed).",""],
["RAP: COMMIT ENTITIES","abapcommit_entities.htm","rap",0,"RAP 저장 순서를 시작하고 RAP 트랜잭션을 끝내요. 버퍼의 모든 인스턴스를 저장하거나(전부 유효할 때) 하나도 저장하지 않아요. MODIFY가 있었다면 저장 순서 뒤 암묵적 COMMIT WORK가 실행돼요. sy-subrc로 결과를 알려 줘요.","\" 짧은 형태\nCOMMIT ENTITIES.\n\n\" 긴 형태: BO별 LATE 응답\nCOMMIT ENTITIES\n  RESPONSE OF zi_travel\n    FAILED   DATA(gs_failed_late)\n    REPORTED DATA(gs_reported_late).\nCASE sy-subrc.\n  WHEN 4. \" early save 실패: 버퍼는 남아요 → 고치거나 ROLLBACK ENTITIES\n  WHEN 8. \" late save 실패: 버퍼 비움 + ROLLBACK WORK → ROLLBACK ENTITIES 필요\nENDCASE.\n\n\" 시뮬레이션: early save만, COMMIT WORK 없음\nCOMMIT ENTITIES IN SIMULATION MODE.",""],
["RAP: CONVERT KEY","abapconvert_key.htm","rap",0,"late numbering에서 임시 키(%pid 또는 %pre)로부터 최종 키를 얻어요. COMMIT ENTITIES BEGIN과 COMMIT ENTITIES END 사이에서만 쓸 수 있고, 테이블이 아니라 값 하나씩 바꿔요.","MODIFY ENTITIES OF zi_flight_ln\n  ENTITY Flight CREATE FIELDS ( CarrierId ) WITH VALUE #( ( %cid = 'F1' CarrierId = 'LH' ) )\n  MAPPED DATA(gs_mapped).\n\nCOMMIT ENTITIES BEGIN.\n  LOOP AT gs_mapped-flight INTO DATA(gs_map).\n    CONVERT KEY OF zi_flight_ln\n      FROM gs_map-%pid\n      TO DATA(gs_final_key).\n  ENDLOOP.\nCOMMIT ENTITIES END.",""],
["RAP: ROLLBACK ENTITIES","abaprollback_entities.htm","rap",0,"지금 RAP 트랜잭션의 모든 변경(버퍼의 데이터 변경과 enqueue 잠금)을 되돌려요. 세이버 메서드 cleanup이 불려 버퍼가 비워지고, MODIFY가 있었다면 암묵적 ROLLBACK WORK도 실행돼요. 출력 파라미터는 없어요.","MODIFY ENTITIES OF zi_travel\n  ENTITY Travel UPDATE FIELDS ( Status ) WITH VALUE #( ( TravelId = gv_id Status = 'X' ) )\n  FAILED DATA(gs_failed).\nIF gs_failed IS NOT INITIAL.\n  ROLLBACK ENTITIES.   \" 버퍼 비우기\n  RETURN.\nENDIF.\nCOMMIT ENTITIES.",""],
["RAP: GET PERMISSIONS","abapget_permissions.htm","rap",0,"RAP BO의 권한(global·instance authorization)과 feature control(global·instance·static)을 미리 물어봐요. 해당 권한·기능 핸들러가 불리고, 결과에는 동작·필드·액션별로 허용 여부가 돌아와요.","DATA gs_request TYPE STRUCTURE FOR PERMISSIONS REQUEST zi_travel.\ngs_request-%update = if_abap_behv=>mk-on.\ngs_request-%action-acceptTravel = if_abap_behv=>mk-on.\ngs_request-%field-Description = if_abap_behv=>mk-on.\n\nGET PERMISSIONS ONLY INSTANCE ENTITY zi_travel\n  FROM VALUE #( ( TravelId = gv_id ) )\n  REQUEST gs_request\n  RESULT DATA(gs_result)\n  FAILED DATA(gs_failed).\n\" gs_result-instances: 인스턴스별, gs_result-global: 전체",""],
["RAP: SET LOCKS","abapset_locks.htm","rap",0,"RAP BO 인스턴스에 enqueue 잠금을 명시적으로 걸어요. 보통은 modify 때 프레임워크가 암묵적으로 잠그지만 미리 배타 잠금이 필요할 때 써요. 잠금은 RAP 트랜잭션 끝까지 유지되고, 이미 잠겨 있으면 FAILED에 cause locked가 와요.","SET LOCKS ENTITY zi_travel\n  FROM VALUE #( ( TravelId = gv_id ) )\n  FAILED DATA(gs_failed)\n  REPORTED DATA(gs_reported).\nIF gs_failed-travel IS NOT INITIAL.\n  \" 다른 사용자가 잠금 중\nENDIF.",""],
["RAP: CREATE OBJECT ... FOR TESTING","abapcreate_object_for_testing.htm","rap",0,"ABAP Behavior Pool의 단위 테스트에서 핸들러 클래스 인스턴스를 만들어요. 핸들러 클래스는 원래 RAP 런타임만 인스턴스화할 수 있는데, FOR TESTING을 붙이면 테스트 클래스에서 만들 수 있어요.","CLASS ltc_travel DEFINITION FINAL FOR TESTING\n  DURATION SHORT RISK LEVEL HARMLESS.\n  PRIVATE SECTION.\n    CLASS-DATA go_cut TYPE REF TO lhc_travel.\n    CLASS-METHODS class_setup.\n    METHODS validate_dates FOR TESTING.\nENDCLASS.\nCLASS ltc_travel IMPLEMENTATION.\n  METHOD class_setup.\n    CREATE OBJECT go_cut FOR TESTING.\n  ENDMETHOD.\n  METHOD validate_dates.\n    \" 목 데이터로 go_cut->validateDates( ... ) 호출\n  ENDMETHOD.\nENDCLASS.",""]
);

Object.assign(DETAIL, {
"RAP: ABAP EML 개요": {
  lvl: "심화", pre: ["RAP: IN LOCAL MODE", "RAP: MODIFY AUGMENTING ENTITY, ENTITIES"],
  p: ["EML은 모든 ABAP 프로그램에서 RAP BO를 소비할 때 쓰고, Behavior Pool 안에서 자기 BO를 구현할 때도 써요(제공자 전용 변형도 있어요: [[RAP: IN LOCAL MODE]], [[RAP: MODIFY AUGMENTING ENTITY, ENTITIES]]).", "EML 문장을 실행하면 RAP 런타임 프레임워크가 BO 구현을 불러요. unmanaged BO나 managed BO의 unmanaged 부분은 Behavior Pool이, 나머지는 RAP provider 프레임워크가 구현이에요.", "피연산자는 RAP BO와 데이터·결과·메시지를 주고받는 '메신저 테이블'이에요. 줄 타입이 BDEF에서 파생된 맞춤 타입이에요([[RAP: BDEF Derived Type 개요]])."],
  g: [
    ["EML 문장", [
      ["READ ENTITY / READ ENTITIES", "읽기, read by association, 함수", "핸들러 FOR READ"],
      ["MODIFY ENTITY / MODIFY ENTITIES", "create, create by association, update, delete, action", "핸들러 FOR MODIFY"],
      ["COMMIT ENTITIES", "저장 순서 시작", "세이버 메서드"],
      ["ROLLBACK ENTITIES", "변경 되돌리기", "cleanup"],
      ["GET PERMISSIONS", "권한·feature control 조회", "권한·기능 핸들러"],
      ["SET LOCKS", "명시적 잠금", "FOR LOCK"]
    ], ["문장", "하는 일", "불리는 구현"]]
  ],
  n: [
    "EML 문장을 반복문 안에서 쓰지 말아요. DB 단건 접근이 많아져 느려져요. 필요한 데이터를 한 번에 읽고 한 번에 바꿔요.",
    "형태는 대부분 짧은 형태(ENTITY 하나), 긴 형태(ENTITIES OF 루트 + ENTITY 여러 개), 동적 형태(OPERATIONS 테이블) 세 가지예요."
  ],
  src: [
    "abenabap_consume_rap_bos.htm",
    "abapcommon_eml_elements.htm"
  ]
},
"RAP: EML 공통 요소 (PRIVILEGED, fields_tab, RESULT, 응답)": {
  lvl: "심화", pre: [],
  g: [
    ["응답 파라미터", [
      ["FAILED failed_resp", "처리되지 못한 동작(인스턴스, %fail-cause). MODIFY, READ, COMMIT, GET PERMISSIONS, SET LOCKS", ""],
      ["MAPPED mapped_resp", "create된 인스턴스의 %cid ↔ 키(또는 %pid) 매핑. MODIFY만. UUID create·early internal numbering이면 필요, external numbering이면 지정 안 돼요.", ""],
      ["REPORTED reported_resp", "메시지(%msg: REF TO if_abap_behv_message). MODIFY, READ, COMMIT, GET PERMISSIONS, SET LOCKS", ""],
      ["타입(짧은·긴 형태)", "TYPE RESPONSE FOR FAILED|MAPPED|REPORTED [EARLY|LATE]. 엔티티마다 인터널 테이블 성분이 있는 deep 구조. EARLY가 기본, LATE는 late numbering이나 COMMIT ENTITIES RESPONSE OF에서", "DATA ls TYPE RESPONSE FOR FAILED zi_travel."],
      ["타입(동적 형태)", "ABP_BEHV_RESPONSE_TAB(줄: root_name, entity_name, entries REF TO DATA)", ""],
      ["인라인 선언", "DATA( ), FINAL( ) 가능해요.", "FAILED FINAL(gs_failed)"]
    ], ["파라미터", "내용", "예"]],
    ["응답 테이블 성분", [
      ["FAILED", "%cid(LATE 제외), %key, %pky, %tky, %fail, %op, %create, %update, %delete, %action, %assoc (+ %pid, %is_draft)", ""],
      ["MAPPED EARLY", "%cid, %key, %pky, %tky (+ %pid, %is_draft)", ""],
      ["MAPPED LATE", "%key, %pre, %tmp (+ %pid). 저장 때 %pid → 실제 키", ""],
      ["REPORTED", "%cid(LATE 제외), %key, %pky, %tky, %msg, %element, %global, %state_area (+ %pid, %is_draft)", ""]
    ], ["응답", "성분", "비고"]],
    ["RESULT result_tab", [
      ["READ (함수 제외)", "TYPE TABLE FOR READ RESULT bdef[\\_assoc]. %data, %key, %pky, %tky", ""],
      ["READ ... EXECUTE 함수", "TYPE TABLE FOR FUNCTION RESULT bdef~function. %key, %param, %pky, %tky", ""],
      ["MODIFY ... EXECUTE 액션", "TYPE TABLE FOR ACTION RESULT bdef~action. %cid_ref, %key, %param, %pky, %tky. 액션에서는 선택, 나머지는 필수예요.", ""]
    ], ["맥락", "타입과 성분", "비고"]]
  ],
  n: [
    "fields_tab은 BDEF derived type(TYPE TABLE FOR ...)의 인터널 테이블이고, 보통 VALUE #( ) 같은 생성 식으로 피연산자 위치에서 바로 만들어요.",
    "IN LOCAL MODE 없이 FAILED 없는 MODIFY는 경고예요(##EML_FAILED_MISSING_OK로 숨김). FAILED를 받아 오류 처리를 하세요.",
    "MODIFY AUGMENTING에는 응답 파라미터를 쓸 수 없어요.",
    "나머지 옵션과 주의는 [[RAP: EML 공통 요소 (PRIVILEGED, fields_tab, RESULT, 응답), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abapeml_fields_tab.htm",
    "abapeml_privileged.htm",
    "abapeml_responses.htm",
    "abapeml_responses_dyn.htm",
    "abapeml_result.htm"
  ]
},
"RAP: MODIFY ENTITIES": {
  lvl: "심화", pre: [],
  g: [
    ["형태", [
      ["MODIFY ENTITY [IN LOCAL MODE|PRIVILEGED] entity operations [응답]", "짧은 형태. 엔티티 하나. 구현 클래스 밖에서는 루트 엔티티만(전체 이름, alias 불가). root\\\\node로 다른 노드 지정 가능", ""],
      ["MODIFY ENTITIES OF bdef [...] ENTITY e1 operations [ENTITY e2 ...] [응답]", "긴 형태. bdef는 루트, e1은 composition tree 엔티티(alias 추천)", ""],
      ["MODIFY ENTITIES [...] OPERATIONS op_tab [응답]", "동적 형태. op_tab은 ABP_BEHV_CHANGES_TAB(op, entity_name(대문자), sub_name, instances, request, results). 응답은 ABP_BEHV_RESPONSE_TAB", ""]
    ], ["문법", "설명", "비고"]],
    ["동작 (operations)", [
      ["CREATE field_spec", "새 인스턴스(루트·자식). 입력 TABLE FOR CREATE: %cid, %control, %data, %key", ""],
      ["CREATE BY \\_assoc field_spec", "연결 엔티티 생성(BDEF에서 create 켜야. composition에 한정 안 됨). %cid_ref 또는 키 + %target", ""],
      ["UPDATE field_spec", "변경. TABLE FOR UPDATE", ""],
      ["DELETE FROM tab", "삭제. composition 하위 인스턴스도 함께 삭제", ""],
      ["EXECUTE action FROM tab [REQUEST req] [RESULT res]", "액션. REQUEST는 result selective 액션에서 결과 일부만(TYPE STRUCTURE FOR ACTION REQUEST, ABP_BEHV_FLAG 성분)", ""]
    ], ["동작", "설명", "비고"]],
    ["field_spec", [
      ["FROM fields_tab", "모든 동작. DELETE·EXECUTE는 사실상 이것만. %control을 직접 채워야 해요. 초기값 설정 가능, 정적 readonly 검사 안 돼요.", ""],
      ["FIELDS ( f1 f2 ... ) WITH fields_tab", "CREATE, CREATE BY, UPDATE. 목록의 필드만 %control = 01, 나머지 00. 정적 readonly 검사 가능, 초기값 설정 가능. 목록에 키가 없으면 키도 초기값으로 처리", ""],
      ["SET FIELDS WITH fields_tab", "값이 있는 필드를 %control 01로. 큰 입력에서 아주 느려 경고(##SETFIELDS_OK, VALUE면 경고 없음). 초기값 설정 불가. 비추천", ""],
      ["AUTO FILL CID", "CREATE, CREATE BY(그리고 factory·static 액션). 비어 있는 %cid를 %abap_eml_cid__1 ...로 자동. %cid_ref로 참조할 것은 직접 지정. 쓰지 않을 때 이 접두사 값을 쓰면 런타임 오류 BEHAVIOR_RESERVED_PREFIX", "CREATE AUTO FILL CID FIELDS ( ... ) WITH ..."]
    ], ["문법", "규칙", "예"]]
  ],
  n: [
    "MODIFY는 핸들러 FOR MODIFY를 불러요. 표준 동작은 결과를 돌려주지 않으니 바뀐 값은 READ로 다시 읽어요.",
    "제공자는 세이버 메서드 check_before_save, adjust_numbers, save, save_modified, cleanup과 읽기 전용 핸들러에서 MODIFY를 쓰면 안 돼요(상호작용 단계와 finalize에서만).",
    "%cid·%cid_ref로 서로 의존하는 요청은 순서가 중요해요. 독립 요청 사이에는 정해진 처리 순서가 없으니 순서가 필요하면 문장을 나눠요. 성능에는 묶어서 보내는 편이 좋아요.",
    "나머지 옵션과 주의는 [[RAP: MODIFY ENTITIES, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abapmodify_entity_short.htm",
    "abapmodify_entities_long.htm",
    "abapmodify_entities_operations_dyn.htm",
    "abapmodify_entity_entities_op.htm",
    "abapmodify_entity_entities_fields.htm"
  ]
},
"RAP: READ ENTITIES": {
  lvl: "심화", pre: [],
  g: [
    ["형태", [
      ["READ ENTITY [IN LOCAL MODE|PRIVILEGED] entity operations [응답]", "짧은 형태. 자식도 직접 지정 가능(전체 이름, alias 불가). 읽기·association 읽기·함수 실행을 종류마다 하나씩", ""],
      ["READ ENTITIES OF bdef [...] ENTITY e1 operations ...", "긴 형태. 여러 엔티티", ""],
      ["READ ENTITIES [...] OPERATIONS op_tab [응답]", "동적 형태(짧은 동적 형태는 없음). op_tab은 ABP_BEHV_RETRIEVALS_TAB(op: 'R' 읽기, 'N' association 읽기 등, full 플래그 ...)", ""]
    ], ["문법", "설명", "비고"]],
    ["동작", [
      ["field_spec RESULT res", "키로 직접 읽기(루트·자식). RESULT 필수예요.", ""],
      ["BY \\_assoc field_spec RESULT res | LINK link | RESULT res LINK link", "read by association. 결과나 연결 키(LINK) 중 하나 이상. 자식→부모 읽기는 구현 클래스 안에서만", ""],
      ["EXECUTE function field_spec [REQUEST req] RESULT res", "함수 실행. 보통 FROM만", ""]
    ], ["동작", "설명", "비고"]],
    ["field_spec", [
      ["FROM fields_tab", "모든 동작. %control을 직접 채워 읽을 필드 지정", ""],
      ["FIELDS ( f1 f2 ... ) WITH fields_tab", "목록 필드만 읽기", ""],
      ["ALL FIELDS WITH fields_tab", "모든 필드", ""]
    ], ["문법", "설명", "비고"]]
  ],
  n: [
    "fields_tab에는 모든 키 필드를 넣어야 해요(아니면 실패). association 읽기는 대상의 모든 키 필드를 기본으로 돌려줘요.",
    "READ는 핸들러 FOR READ를 부르고 abstract BDEF 말고 define behavior for가 있는 엔티티에서 늘 가능해요.",
    "FULL 파라미터(대상 전체 필요 여부)는 동적 형태에서만 명시할 수 있어요. 짧은·긴 형태에서는 LINK·RESULT 요청으로 정해져요.",
    "REPORTED를 지정하면 state message까지 모아 느려지니 보통은 생략해요."
  ],
  src: [
    "abapread_entity_short.htm",
    "abapread_entities_long.htm",
    "abapread_entities_operations.htm",
    "abapread_entity_entities_op.htm",
    "abapread_entity_entities_fields.htm"
  ]
},
"RAP: COMMIT ENTITIES": {
  lvl: "심화", pre: ["COMMIT WORK", "SAP LUW"],
  p: ["IN SIMULATION MODE 쓰임새: RAP가 아닌 애플리케이션이 SAP LUW를 COMMIT WORK로 끝내는 주인인데 그 안에 RAP BO가 끼어 있을 때, 먼저 RAP 쪽 저장이 문제없는지 시뮬레이션(sy-subrc = 0 확인)하고 나서 COMMIT WORK로 전체를 저장해요. 문제가 있으면 COMMIT WORK를 하지 않아요."],
  g: [
    ["형태", [
      ["COMMIT ENTITIES [IN SIMULATION MODE] [RESPONSES 응답]", "짧은 형태. 응답은 ABP_BEHV_RESPONSE_TAB", "COMMIT ENTITIES."],
      ["COMMIT ENTITIES ... RESPONSE OF bdef1 응답 [RESPONSE OF bdef2 ...]", "긴 형태. 루트 엔티티별 FAILED·REPORTED(TYPE RESPONSE FOR FAILED|REPORTED LATE)", ""],
      ["COMMIT ENTITIES ... RESPONSES OF dyn_tab 응답", "동적 형태. dyn_tab은 ABP_ENTITY_NAME_TAB(ABP_ROOT_ENTITY_NAME)", ""],
      ["COMMIT ENTITIES BEGIN ... COMMIT ENTITIES END.", "late numbering. 사이에서 CONVERT KEY로 최종 키. END에서 키 정보가 사라져요. sy-subrc는 BEGIN 뒤에 확인", ""],
      ["IN SIMULATION MODE", "early save 단계만 실행하고 저장·COMMIT WORK는 하지 않아 일관성만 검사", ""]
    ], ["문법", "설명", "비고"]],
    ["sy-subrc (MODIFY가 있었을 때)", [
      ["0", "암묵적 COMMIT WORK 성공", ""],
      ["4", "early save(finalize, check_before_save)에서 문제. FAILED에 항목. 상호작용 단계의 변경은 버퍼에 남아요", ""],
      ["8", "late save(save, save_modified)에서 문제. 버퍼를 비우고 내부 ROLLBACK WORK. 계속하려면 ROLLBACK ENTITIES 필요(아니면 다음 modify에서 런타임 오류)", ""]
    ], ["값", "의미", "비고"]]
  ],
  n: [
    "COMMIT ENTITIES는 소비자용이에요. Behavior Pool(제공자) 안에서는 쓸 수 없어요. OData 같은 기본 시나리오에서는 RAP transactional engine이 자동으로 해요.",
    "COMMIT WORK도 저장 순서를 시작하지만 응답·키 변환 같은 기능 때문에 RAP에서는 COMMIT ENTITIES가 좋아요([[COMMIT WORK]]).",
    "RAP가 트랜잭션 주인이면 COMMIT ENTITIES는 로컬 업데이트(실패하면 COMMIT WORK AND WAIT)를 강제해요. 비동기 업데이트는 없어요. RAP가 주인이 아닐 때(예: 단위 테스트)는 소비자가 고를 수 있어요([[SAP LUW]]).",
    "읽기만 하고 COMMIT ENTITIES를 하면 세이버 메서드 cleanup만 불려요. sy-subrc를 확인하지 않으면 경고가 나요."
  ],
  src: [
    "abapemlcommit_entities_short.htm",
    "abapemlcommit_entities_long.htm",
    "abapemlcommit_entities_dyn.htm",
    "abapemlcommit_entities_late.htm",
    "abapcommit_entities_simulation.htm"
  ]
},
"RAP: CONVERT KEY": {
  lvl: "심화", pre: ["RAP: COMMIT ENTITIES", "RAP: 핸들러·세이버 메서드 안의 제한"],
  g: [
    ["문법 요소", [
      ["CONVERT KEY OF bdef", "키를 바꿀 엔티티. 대량 데이터(테이블)가 아니라 값 하나씩", ""],
      ["FROM pre_key", "임시 키. %pid와 호환", ""],
      ["FROM TEMPORARY pre_key", "상호작용 단계에서 %pid 대신 %pre에 임시 키를 둔 경우. %pre와 호환", ""],
      ["TO final_key", "최종 키. PK 타입과 호환. 인라인 선언 가능해요.", "TO DATA(gs_key)"]
    ]]
  ],
  n: [
    "COMMIT ENTITIES BEGIN ... END 사이에서만 쓸 수 있어요([[RAP: COMMIT ENTITIES]]). 임시 키와 최종 키의 관계는 [[RAP: 키 성분 (%key, %tky, %pky, %pid, %tmp, %is_draft)]]에서 봐요.",
    "핸들러에서는 쓸 수 없고 세이버 메서드 중에는 save/save_modified에서만 키 변환이 허용돼요([[RAP: 핸들러·세이버 메서드 안의 제한]])."
  ]
},
"RAP: ROLLBACK ENTITIES": {
  lvl: "심화", pre: ["ROLLBACK WORK"],
  g: [
    ["규칙", [
      ["되돌리는 것", "버퍼의 데이터 변경(cleanup 호출)과 enqueue 잠금", ""],
      ["ROLLBACK WORK", "MODIFY가 있었다면 암묵적으로", ""],
      ["unmanaged, managed + unmanaged/additional save", "제공자가 이 일을 할 수 있게 구현해야 해요", ""],
      ["파라미터", "응답·결과 없음", ""],
      ["Behavior Pool 안", "쓸 수 없어요", ""],
      ["OData 기본 시나리오", "RAP가 자동으로. 직접 만든 서비스·애플리케이션은 명시적으로", ""]
    ]]
  ],
  n: [
    "validation 실패나 COMMIT ENTITIES의 sy-subrc = 8 뒤에 계속 EML을 쓰려면 ROLLBACK ENTITIES로 정리해요([[ROLLBACK WORK]])."
  ]
},
"RAP: GET PERMISSIONS": {
  lvl: "심화", pre: [],
  g: [
    ["형태", [
      ["GET PERMISSIONS [PRIVILEGED] [only] ENTITY e [FROM keys] REQUEST req RESULT res [응답]", "짧은 형태. e는 전체 이름. req: TYPE STRUCTURE FOR PERMISSIONS REQUEST(mk-on 01 / mk-off 00), res: TYPE STRUCTURE FOR PERMISSIONS RESULT(instances, global)", ""],
      ["GET PERMISSIONS [...] OF bdef ENTITY e1 ... RESULT r1 [ENTITY e2 ...]", "긴 형태. alias 추천(전체 이름은 경고)", ""],
      ["GET PERMISSIONS [only] OPERATIONS perm_tab [응답]", "동적 형태. perm_tab은 ABP_BEHV_PERMISSIONS_TAB", ""]
    ], ["문법", "설명", "비고"]],
    ["only_clause", [
      ["ONLY GLOBAL | GLOBAL FEATURES | GLOBAL AUTHORIZATION", "global만. FROM keys 쓰면 안 돼요.", ""],
      ["ONLY INSTANCE | INSTANCE FEATURES | INSTANCE AUTHORIZATION", "instance만. FROM keys 필요", ""],
      ["ONLY FEATURES | AUTHORIZATION", "feature control만 / 권한만. FROM keys 필요", ""],
      ["ONLY (dyn_spec)", "IF_ABAP_BEHV의 T_PERMISSIONS_ONLY 값", ""],
      ["(생략)", "global·instance 권한과 feature control 전부", ""]
    ], ["only", "의미", "비고"]],
    ["결과 합치기 규칙", [
      ["핸들러 호출 순서", "global 권한 → instance 권한 → global features → instance features. global에서 실패·비활성인 요소는 다음 호출에서 빠지고, instance 권한이 실패한 인스턴스는 더 부르지 않아요", ""],
      ["병합", "동적 feature control은 권한과, static은 global features와 병합. 인스턴스 결과에 static readonly·readonly:update → readonly, mandatory·mandatory:create는 무시", ""],
      ["projection", "static feature는 기반에서 상속하고, projection의 static이 기반의 dynamic을 덮어써요", ""],
      ["결과 인스턴스", "제한이 있는 인스턴스만. failed가 된 인스턴스는 결과에 없음. 인스턴스당 많아야 한 줄. 순서는 keys와 다를 수 있어요", ""],
      ["돌려주지 않는 것", "권한과 관계없는 static 제어(virtual element, numbering:managed), internal 요소", ""]
    ], ["항목", "규칙", "비고"]]
  ],
  n: [
    "대상: create, update, delete, create by association, 필드, 액션. projection의 virtual element는 static feature만 있어요.",
    "제공자 가이드라인: 권한·기능 핸들러는 받은 키가 실제 있는 인스턴스라고 가정하면 안 되고, 결과에 중복을 넣지 말아요."
  ],
  src: [
    "abapget_permissions_short.htm",
    "abapget_permissions_long.htm",
    "abapget_permissions_dyn.htm",
    "abapget_permissions_only_clause.htm",
    "abapget_permissions_rules.htm"
  ]
},
"RAP: SET LOCKS": {
  lvl: "심화", pre: ["RAP BDL: lock master / lock dependent"],
  g: [
    ["형태", [
      ["SET LOCKS ENTITY entity FROM inst [응답]", "짧은 형태. entity는 전체 이름. inst는 TYPE TABLE FOR KEY OF(또는 TYPE TABLE FOR LOCK)", ""],
      ["SET LOCKS OF bdef ENTITY e1 FROM inst1 [ENTITY e2 FROM inst2 ...] [응답]", "긴 형태. bdef는 루트 전체 이름, e1은 alias 추천", ""],
      ["SET LOCKS lock_tab [응답]", "동적 형태. ABP_BEHV_LOCKS_TAB, 응답은 ABP_BEHV_RESPONSE_TAB", ""]
    ], ["문법", "설명", "비고"]]
  ],
  n: [
    "BDEF에서 루트는 lock master, 자식은 lock dependent예요. 자식을 잠그면 그 루트 인스턴스가 잠겨요([[RAP BDL: lock master / lock dependent]]).",
    "원문 힌트는 SET LOCKS를 핸들러 FOR LOCK과 FOR MODIFY에서만 쓸 수 있다고 해요. 제한 표에서는 잠금, CUD, determination, action 핸들러와 finalize에서 허용돼요."
  ],
  chk: [
    "원문 개요는 '소비자가 배타 잠금이 필요할 때 쓴다'고 하면서 힌트에서는 'FOR LOCK, FOR MODIFY 핸들러에서만 허용'이라고 해요. 일반 ABAP 프로그램(소비자)에서 SET LOCKS를 쓸 수 있는지 시스템에서 확인이 필요해요."
  ],
  src: [
    "abapset_locks_entity.htm",
    "abapset_locks_of.htm",
    "abapset_locks_dyn.htm"
  ]
},
"RAP: CREATE OBJECT ... FOR TESTING": {
  lvl: "심화", pre: [],
  g: [
    ["규칙", [
      ["CREATE OBJECT oref FOR TESTING.", "RAP 전용 CREATE OBJECT 변형. 미리 선언한 참조 변수로 핸들러 클래스 객체 생성", ""],
      ["용도", "ABAP behavior implementation 단위 테스트(목 데이터로 validation 등 호출)", ""],
      ["위치", "Behavior Pool의 테스트 인클루드", ""]
    ]]
  ],
  n: [
    "ABP 전체 테스트에는 CL_ABAP_BEHV_TEST도 쓸 수 있어요. 자세한 테스트 방법은 RAP 개발 가이드의 Test 절에 있어요."
  ],
  src: [
    "abenrpm_testing.htm"
  ]
}
});
