// ===== 묶음 24: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["RAP BDL: define behavior for, 세부","abenbdl_define_beh.htm","rap",0,"RAP BDL: define behavior for의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP BDL: field (필드 특성), 세부","abenbdl_field_char.htm","rap",0,"RAP BDL: field (필드 특성)의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP BDL: association (create by association, read by association), 세부","abenbdl_association.htm","rap",0,"RAP BDL: association (create by association, read by association)의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP BDL: action, 세부","abenbdl_action.htm","rap",0,"RAP BDL: action의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP BDL: factory action, save action, 세부","abenbdl_action_factory.htm","rap",0,"RAP BDL: factory action, save action의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP BDL: determine action, 세부","abenbdl_determine_action.htm","rap",0,"RAP BDL: determine action의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP BDL: 동작 추가 옵션 (internal, features, precheck, authorization), 세부","abenbdl_operations_additions.htm","rap",0,"RAP BDL: 동작 추가 옵션 (internal, features, precheck, authorization)의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP BDL: projection (Projection BDEF), 세부","abenbdl_projection_bo.htm","rap",0,"RAP BDL: projection (Projection BDEF)의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP BDL: use (재사용), 세부","abenbdl_use_projection.htm","rap",0,"RAP BDL: use (재사용)의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP BDL: augment (Projection BDEF), 세부","abenbdl_augment_projection.htm","rap",0,"RAP BDL: augment (Projection BDEF)의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP BDL: with managed instance filter, 세부","abenbdl_mngd_instance_check_proj.htm","rap",0,"RAP BDL: with managed instance filter의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP BDL: extensible (확장 허용), 세부","abenbdl_extensible.htm","rap",0,"RAP BDL: extensible (확장 허용)의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP BDL: extension (Base BDEF Extension), 세부","abenbdl_extension_syntax.htm","rap",0,"RAP BDL: extension (Base BDEF Extension)의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP BDL: extension for projection / extension for abstract, 세부","abenbdl_extension_for_projection.htm","rap",0,"RAP BDL: extension for projection / extension for abstract의 나머지 옵션과 주의를 모아 둬요.","",""],
["RAP: 트랜잭션 모델 (Interaction Phase, Save Sequence), 세부","abenabap_for_rap_bos.htm","rap",0,"RAP: 트랜잭션 모델 (Interaction Phase, Save Sequence)의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"RAP BDL: define behavior for, 세부": {
  lvl: "심화", pre: ["RAP BDL: define behavior for"],
  g: [
    ["엔티티 특성 (이어서)", [
      ["(lock, authorization, etag) dependent by _assoc", "세 dependent를 한 줄로. 하나 이상 지정", "( lock, authorization, etag ) dependent by _Travel"],
      ["early numbering", "키 값 early 채번(핸들러 FOR NUMBERING)", ""],
      ["late numbering", "키 값 late 채번(세이버 adjust_numbers)", ""],
      ["extensible", "이 엔티티의 BDEF 확장 허용", ""]
    ], ["특성", "의미", "예"]]
  ]
},
"RAP BDL: field (필드 특성), 세부": {
  lvl: "심화", pre: ["RAP BDL: field (필드 특성)"],
  g: [
    ["필드 특성 (이어서)", [
      ["notrigger[ : warn]", "determination·validation의 트리거 조건에 쓸 수 없어요(쓰면 구문 오류, warn이면 경고). 확장 시나리오에서 유용. 정적", "field ( notrigger ) Description;"],
      ["numbering : managed", "raw(16) UUID 키 필드를 create 때 자동 채움(managed internal numbering). managed BO만. 구현 불필요. readonly는 선택(안 붙이면 소비자도 값 지정 가능)", "field ( numbering : managed, readonly ) TravelUuid;"]
    ], ["특성", "효과", "예"]]
  ]
},
"RAP BDL: association (create by association, read by association), 세부": {
  lvl: "심화", pre: ["RAP BDL: association (create by association, read by association)"],
  g: [
    ["문법 (이어서)", [
      ["with draft;", "draft-enabled association. active에서 따라가면 active, draft에서 따라가면 draft 데이터", "association _Booking { create; with draft; }"]
    ], ["문법", "의미", "예"]],
    ["주의 더 보기", [
      ["주의 1", "unmanaged는 핸들러 FOR MODIFY에 구현해요.", ""]
    ]]
  ]
},
"RAP BDL: action, 세부": {
  lvl: "심화", pre: ["RAP BDL: action"],
  g: [
    ["non-factory 액션 문법 요소 (이어서)", [
      ["InputParameter / OutputParameter", "parameter ..., result ...", ""]
    ], ["요소", "의미", "비고"]]
  ]
},
"RAP BDL: factory action, save action, 세부": {
  lvl: "심화", pre: ["RAP BDL: factory action, save action"],
  g: [
    ["save action (이어서)", [
      ["같은 세이버 메서드의 다른 save action에서 호출", "short dump", ""],
      ["determine action으로 실행된 determination on save에서 호출", "상호작용 단계라서 short dump", ""]
    ], ["문법·상황", "규칙", "비고"]]
  ]
},
"RAP BDL: determine action, 세부": {
  lvl: "심화", pre: ["RAP BDL: determine action"],
  g: [
    ["규칙 (이어서)", [
      ["쓸 수 있는 BO", "managed, unmanaged+draft", ""]
    ]]
  ]
},
"RAP BDL: 동작 추가 옵션 (internal, features, precheck, authorization), 세부": {
  lvl: "심화", pre: ["RAP BDL: 동작 추가 옵션 (internal, features, precheck, authorization)"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "projection에서 precheck는 기반 것을 자동 재사용하고, 새로 정의할 수도 있어요. 둘 다 있으면 projection 것이 먼저, 기반 것이 나중에 불려요.", ""],
      ["주의 2", "base BDEF 확장에서는 액션마다 권한 옵션을 따로 정해야 해요. 확장 액션의 권한이 원래 BO와 독립이어야 안정적이기 때문이에요.", ""]
    ]]
  ]
},
"RAP BDL: projection (Projection BDEF), 세부": {
  lvl: "심화", pre: ["RAP BDL: projection (Projection BDEF)"],
  g: [
    ["새 액션의 권한 옵션", [
      ["authorization : none", "검사 제외", ""],
      ["authorization : update", "기반 BDEF의 update 권한(기반의 global/instance 설정 그대로). projection 엔티티 특성에 authorization이 있어야", ""],
      ["authorization : global / instance", "엔티티 수준 설정을 대체. 엔티티 수준 설정이 없어도 돼요. 핸들러 FOR GLOBAL/INSTANCE AUTHORIZATION", ""]
    ], ["옵션", "의미", "비고"]],
    ["헤더 (이어서)", [
      ["foreign entity, define [own] authorization context", "기반과 같은 문법", ""]
    ], ["요소", "의미", "비고"]]
  ]
},
"RAP BDL: use (재사용), 세부": {
  lvl: "심화", pre: ["RAP BDL: use (재사용)"],
  g: [
    ["use 대상 (이어서)", [
      ["use etag", "ETag 재사용(엔티티마다)", ""],
      ["use event E [as Alias]", "이벤트 재사용(interface만, projection은 불가)", ""],
      ["use side effects", "side effects 재사용(헤더)", ""]
    ], ["문법", "의미", "예"]]
  ]
},
"RAP BDL: augment (Projection BDEF), 세부": {
  lvl: "심화", pre: ["RAP BDL: augment (Projection BDEF)"],
  g: [
    ["augment 규칙 (이어서)", [
      ["잠금", "원래 인스턴스는 이미 잠겨 있어요. 새 인스턴스는 잠금을 시도하고 실패하면 projection 요청의 FAILED에 들어가고 기반 요청에서 빠져요", ""],
      ["precheck와 함께", "projection precheck → projection augment → 기반 precheck 순서", ""]
    ], ["항목", "규칙", "비고"]]
  ]
},
"RAP BDL: with managed instance filter, 세부": {
  lvl: "심화", pre: ["RAP BDL: with managed instance filter"],
  g: [
    ["검사 (이어서)", [
      ["WHERE 없는 엔티티", "효과 없음(WHERE를 추가하면 바로 검사 시작)", ""]
    ], ["항목", "동작", "비고"]]
  ]
},
"RAP BDL: extensible (확장 허용), 세부": {
  lvl: "심화", pre: ["RAP BDL: extensible (확장 허용)"],
  g: [
    ["BDEF 종류별", [
      ["managed", "헤더 추가 옵션까지 모두", ""],
      ["projection", "extensible만(옵션 없음). 확장 필드 특성, action(권한·feature control·precheck), function, 기반 action·function·association 재사용, type mapping", ""],
      ["abstract", "extensible만. 새 노드·scalar entity, 확장 필드 특성, association, type mapping. CDS abstract entity가 extensible일 필요 없어요.", ""],
      ["interface", "헤더에만 extensible, Strict Mode 없어요.", ""],
      ["unmanaged", "원문 extensible 페이지는 '지금은 managed만'이라고 해요. 확장 허용 페이지는 managed·unmanaged를 함께 다뤄요", ""]
    ], ["BDEF", "규칙", "비고"]]
  ]
},
"RAP BDL: extension (Base BDEF Extension), 세부": {
  lvl: "심화", pre: ["RAP BDL: extension (Base BDEF Extension)"],
  g: [
    ["privileged mode와 확장", [
      ["기반에 있고 확장에 없음", "PRIVILEGED EML 가능해요.", ""],
      ["기반에 없고 확장에 있음", "가능하지만 경고(확장을 지우면 privileged 호출이 구문 오류)", ""]
    ], ["상황", "결과", "비고"]],
    ["구성 (이어서)", [
      ["define authorization context / extend own authorization context { O; }", "disable 컨텍스트 추가 / full 컨텍스트에 권한 객체 추가(원래 BDEF에 full 컨텍스트가 있을 때만, 별도 허락 불필요)", ""],
      ["group ... implementation in class", "확장도 그룹을 더할 수 있어요. 원래 그룹 하나를 확장할 수는 없어요", ""]
    ], ["요소", "의미", "비고"]]
  ]
},
"RAP BDL: extension for projection / extension for abstract, 세부": {
  lvl: "심화", pre: ["RAP BDL: extension for projection / extension for abstract"],
  g: [
    ["projection 확장 (이어서)", [
      ["권한 컨텍스트", "disable 컨텍스트 추가, full 컨텍스트 확장", ""]
    ], ["요소", "규칙", "예"]]
  ]
},
"RAP: 트랜잭션 모델 (Interaction Phase, Save Sequence), 세부": {
  lvl: "심화", pre: ["RAP: 트랜잭션 모델 (Interaction Phase, Save Sequence)"],
  g: [
    ["단계와 메서드 (이어서)", [
      ["late save: cleanup", "버퍼 비우기. ROLLBACK ENTITIES 때도 불려요", ""]
    ], ["단계", "하는 일", "예"]]
  ]
}
});
