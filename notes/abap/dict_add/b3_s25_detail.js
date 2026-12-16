// ===== 묶음 25: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["RAP: 세이버 메서드 (finalize, check_before_save, adjust_numbers, save, cleanup), 세부","abenabp_saver_methods.htm","rap",0,"RAP: 세이버 메서드 (finalize, check_before_save, adjust_numbers, save, cleanup)의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP: 핸들러·세이버 메서드 안의 제한, 세부","abapinvalid_stmts_in_rap_methods.htm","rap",0,"RAP: 핸들러·세이버 메서드 안의 제한의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP: EML 공통 요소 (PRIVILEGED, fields_tab, RESULT, 응답), 세부","abapeml_response.htm","rap",0,"RAP: EML 공통 요소 (PRIVILEGED, fields_tab, RESULT, 응답)의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP: MODIFY ENTITIES, 세부","abapmodify_entity_entities.htm","rap",0,"RAP: MODIFY ENTITIES의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP: TYPE TABLE FOR, TYPE STRUCTURE FOR, 세부","abaptype_table_for.htm","rap",0,"RAP: TYPE TABLE FOR, TYPE STRUCTURE FOR의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP: 키 성분 (%key, %tky, %pky, %pid, %tmp, %is_draft), 세부","abapderived_types_keys_id.htm","rap",0,"RAP: 키 성분 (%key, %tky, %pky, %pid, %tmp, %is_draft)의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP: 정보 성분 (%fail, %msg, %element, %global, %state_area ...), 세부","abapderived_types_info.htm","rap",0,"RAP: 정보 성분 (%fail, %msg, %element, %global, %state_area ...)의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP: 기타 성분 (%control, %data, %target, %param, %action ...), 세부","abapderived_types_misc.htm","rap",0,"RAP: 기타 성분 (%control, %data, %target, %param, %action ...)의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP: CL_ABAP_BEHV_AUX, CL_ABAP_BEHVDESCR, 세부","abaprap_system_classes.htm","rap",0,"RAP: CL_ABAP_BEHV_AUX, CL_ABAP_BEHVDESCR의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP: 구현 규칙 (RAP BO Contract), 세부","abaprap_impl_rules.htm","rap",0,"RAP: 구현 규칙 (RAP BO Contract)의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"RAP: 세이버 메서드 (finalize, check_before_save, adjust_numbers, save, cleanup), 세부": {
  lvl: "심화", pre: ["RAP: 세이버 메서드 (finalize, check_before_save, adjust_numbers, save, cleanup)"],
  g: [
    ["세이버 메서드 (이어서)", [
      ["cleanup", "선택. late save 마지막. 버퍼 비우기. DB 저장 뒤나 ROLLBACK ENTITIES 때. 파라미터 없음. 읽기만 하고 COMMIT ENTITIES를 하면 cleanup만 불려요", ""],
      ["map_messages", "선택. foreign entity가 메시지를 돌려줄 때 그 메시지를 이 BO 맥락으로 매핑하거나 지워요. reported(LATE)", ""]
    ], ["메서드", "설명", "비고"]]
  ]
},
"RAP: 핸들러·세이버 메서드 안의 제한, 세부": {
  lvl: "심화", pre: ["RAP: 핸들러·세이버 메서드 안의 제한"],
  g: [
    ["핸들러 메서드 (이어서)", [
      ["업데이트·백그라운드 함수 모듈, 표준 연결 DB 변경, PERFORM ON COMMIT/ROLLBACK, COMMIT/ROLLBACK WORK·ENTITIES, 명시적 DB 커밋", "모든 핸들러에서 금지예요.", ""],
      ["IF_ABAP_TX_MODIFY API", "CUD, determination on modify·on save, action만", ""],
      ["IF_ABAP_TX_FUNCTIONAL, IF_ABAP_TX_READ API", "모두 허용", ""],
      ["IF_ABAP_TX_SURFACE, IF_ABAP_TX_SAVE API", "모두 금지", ""]
    ], ["문장·동작", "허용 범위", "비고"]],
    ["세이버 메서드 (이어서)", [
      ["키 변환(CONVERT KEY)", "save/save_modified만", ""],
      ["암묵적 DB 커밋", "finalize, check_before_save, cleanup, cleanup_finalize만", ""],
      ["권한 검사, COMMIT/ROLLBACK WORK·ENTITIES, 명시적 DB 커밋, IF_ABAP_TX_SURFACE API", "모두 금지", ""]
    ], ["문장·동작", "허용 범위", "비고"]]
  ]
},
"RAP: EML 공통 요소 (PRIVILEGED, fields_tab, RESULT, 응답), 세부": {
  lvl: "심화", pre: ["RAP: EML 공통 요소 (PRIVILEGED, fields_tab, RESULT, 응답)"],
  g: [
    ["PRIVILEGED", [
      ["MODIFY ENTITY PRIVILEGED bdef / READ ENTITY PRIVILEGED bdef", "짧은 형태", ""],
      ["MODIFY|READ ENTITIES OF bdef PRIVILEGED ENTITY ...", "긴 형태", ""],
      ["MODIFY|READ ENTITIES PRIVILEGED OPERATIONS ...", "동적 형태", ""],
      ["GET PERMISSIONS PRIVILEGED ...", "세 형태 모두", ""],
      ["전제", "BDEF에 with privileged mode ...", ""]
    ], ["문법", "설명", "비고"]],
    ["주의 더 보기", [
      ["주의 1", "핸들러가 privileged 모드로 도는지는 cl_abap_behv_aux=>get_current_context( IMPORTING privileged = DATA(gv_priv) )로 알 수 있어요([[RAP: CL_ABAP_BEHV_AUX, CL_ABAP_BEHVDESCR]]).", ""]
    ]]
  ]
},
"RAP: MODIFY ENTITIES, 세부": {
  lvl: "심화", pre: ["RAP: MODIFY ENTITIES"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "association을 통한 update·delete는 안 돼요. draft에서는 %is_draft = if_abap_behv=>mk-on이면 draft 인스턴스가 만들어져요.", ""],
      ["주의 2", "%cid_ref로 인스턴스를 확실히 가리키면 키를 생략할 수 있어요. create에는 관심이 없어도 %cid를 지정하는 것이 좋아요(early·late numbering에서는 사실상 필수).", ""],
      ["주의 3", "권한, feature control, 잠금, ETag, precheck 때문에 변경이 거부될 수 있어요.", ""]
    ]]
  ]
},
"RAP: TYPE TABLE FOR, TYPE STRUCTURE FOR, 세부": {
  lvl: "심화", pre: ["RAP: TYPE TABLE FOR, TYPE STRUCTURE FOR"],
  g: [
    ["TABLE FOR / STRUCTURE FOR 변형 (이어서)", [
      ["FUNCTION IMPORT / FUNCTION RESULT bdef~function", "함수 입력·결과", ""],
      ["KEY OF bdef", "키만(잠금, delete 등)", ""],
      ["DETERMINATION bdef~det / VALIDATION bdef~val", "determination·validation 핸들러 입력", ""],
      ["[INSTANCE] AUTHORIZATION KEY|RESULT, [INSTANCE] FEATURES KEY|RESULT bdef[~group]", "권한·feature 핸들러", ""],
      ["PERMISSIONS KEY bdef", "GET PERMISSIONS 키", ""],
      ["CHANGE bdef", "save_modified의 create·update 안 테이블", ""]
    ], ["변형", "용도", "비고"]],
    ["TABLE FOR / STRUCTURE FOR 변형 (이어서)", [
      ["EVENT bdef~evt", "이벤트 payload", ""],
      ["FAILED | MAPPED | REPORTED [EARLY|LATE] bdef", "응답 안의 엔티티별 테이블", ""],
      ["HIERARCHY bdef", "abstract BDEF with hierarchy의 계층 타입", ""]
    ], ["변형", "용도", "비고"]]
  ]
},
"RAP: 키 성분 (%key, %tky, %pky, %pid, %tmp, %is_draft), 세부": {
  lvl: "심화", pre: ["RAP: 키 성분 (%key, %tky, %pky, %pid, %tmp, %is_draft)"],
  g: [
    ["키 성분 (이어서)", [
      ["%pre", "%tmp + %pid. MAPPED LATE에서 임시 → 최종 키 매핑", ""]
    ], ["성분", "의미", "예"]]
  ]
},
"RAP: 정보 성분 (%fail, %msg, %element, %global, %state_area ...), 세부": {
  lvl: "심화", pre: ["RAP: 정보 성분 (%fail, %msg, %element, %global, %state_area ...)"],
  g: [
    ["성분 (이어서)", [
      ["%other", "REPORTED. 특정 엔티티와 무관한 static transition message. STANDARD TABLE OF REF TO IF_ABAP_BEHV_MESSAGE", ""],
      ["%own", "RESPONSE FOR REPORTED LATE. BDEF의 모든 자기 엔티티(TYPE TABLE FOR REPORTED LATE)", ""],
      ["%foreign", "RESPONSE FOR REPORTED LATE. map_messages에서 foreign entity 메시지 모음", ""]
    ], ["성분", "의미", "예"]]
  ]
},
"RAP: 기타 성분 (%control, %data, %target, %param, %action ...), 세부": {
  lvl: "심화", pre: ["RAP: 기타 성분 (%control, %data, %target, %param, %action ...)"],
  g: [
    ["성분 (이어서)", [
      ["%field", "필드 특성이 있는 필드마다 ABP_BEHV_FEATURE 값", ""],
      ["%features", "feature control 정보를 돌려줄 때(예: %features-%update)", ""],
      ["%op", "표준·비표준 동작·association 성분 묶음. 메시지·권한에서 어떤 동작 관련인지(예: %op-%create)", ""],
      ["%perm", "PERMISSIONS RESULT의 권한 묶음", ""]
    ], ["성분", "의미", "예"]]
  ]
},
"RAP: CL_ABAP_BEHV_AUX, CL_ABAP_BEHVDESCR, 세부": {
  lvl: "심화", pre: ["RAP: CL_ABAP_BEHV_AUX, CL_ABAP_BEHVDESCR"],
  g: [
    ["CL_ABAP_BEHVDESCR (일부) (이어서)", [
      ["GET_CONTRACTS", "API 분류", ""]
    ], ["메서드", "하는 일", "비고"]]
  ]
},
"RAP: 구현 규칙 (RAP BO Contract), 세부": {
  lvl: "심화", pre: ["RAP: 구현 규칙 (RAP BO Contract)"],
  g: [
    ["계약 위반 예 (이어서)", [
      ["불필요·모호한 요청", "바뀌는 필드 없는 update, 같은 인스턴스의 중복 update·delete, 액션·함수 중복 실행", ""],
      ["augment 잘못 사용", "원래 요청의 필드를 덮어쓰지 않기(%control 중복 금지). 새 인스턴스는 RELATING으로 원래 인스턴스와 연결", ""]
    ], ["위반", "규칙", "비고"]]
  ]
}
});
