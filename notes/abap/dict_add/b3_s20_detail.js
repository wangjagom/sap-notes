// ===== 묶음 20: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["p 타입 타임스탬프 (TIMESTAMP, TIMESTAMPL), 세부","abentime_stamps_packed.htm","dt",0,"p 타입 타임스탬프 (TIMESTAMP, TIMESTAMPL)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CL_ABAP_TSTMP, 세부","abencl_abap_tstmp.htm","dt",0,"CL_ABAP_TSTMP의 나머지 옵션과 주의를 모아 둬요.","",""],
["메시지 저장 (T100, 메시지 클래스, 자리 표시자), 세부","abenabap_messages_storing.htm","txt",0,"메시지 저장 (T100, 메시지 클래스, 자리 표시자)의 나머지 옵션과 주의를 모아 둬요.","",""],
["메시지 동작 (처리 환경별), 세부","abenabap_messages_types.htm","txt",0,"메시지 동작 (처리 환경별)의 나머지 옵션과 주의를 모아 둬요.","",""],
["메시지 동작 (처리 환경별), 세부 2","abenabap_messages_types.htm","txt",0,"메시지 동작 (처리 환경별)의 나머지 옵션과 주의를 모아 둬요.","",""],
["COND·SWITCH 결과 (THROW), 세부","abenconditional_expression_result.htm","expr",0,"COND·SWITCH 결과 (THROW)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ABAP Cloud: Released API, 세부","abenreleased_apis.htm","gdl",0,"ABAP Cloud: Released API의 나머지 옵션과 주의를 모아 둬요.","",""],
["ABAP Cloud: C0 계약 규칙 (DDIC, CDS, 서비스 정의), 세부","abenc0_contract_rules_ddic.htm","gdl",0,"ABAP Cloud: C0 계약 규칙 (DDIC, CDS, 서비스 정의)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ABAP Cloud: C0 계약 규칙 (DDIC, CDS, 서비스 정의), 세부 2","abenc0_contract_rules_ddic.htm","gdl",0,"ABAP Cloud: C0 계약 규칙 (DDIC, CDS, 서비스 정의)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ABAP Cloud: C1 계약 — API 제공자 규칙, 세부","abenc1_provider_rules.htm","gdl",0,"ABAP Cloud: C1 계약 — API 제공자 규칙의 나머지 옵션과 주의를 모아 둬요.","",""],
["ABAP Cloud: C1 계약 — API 제공자 규칙, 세부 2","abenc1_provider_rules.htm","gdl",0,"ABAP Cloud: C1 계약 — API 제공자 규칙의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"p 타입 타임스탬프 (TIMESTAMP, TIMESTAMPL), 세부": {
  lvl: "심화", pre: ["p 타입 타임스탬프 (TIMESTAMP, TIMESTAMPL)"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "0(초기값)은 올바른 타임스탬프가 아니에요. 잘못된 값은 CL_ABAP_TSTMP=>NORMALIZE로 바로잡을 수 있어요.", ""],
      ["주의 2", "문법 검사는 이런 잘못된 사용을 경고하지 않아요. 새 코드에서는 [[utclong (타임스탬프 타입)]]을 고려해요.", ""]
    ]]
  ]
},
"CL_ABAP_TSTMP, 세부": {
  lvl: "심화", pre: ["CL_ABAP_TSTMP"],
  g: [
    ["메서드 (이어서)", [
      ["NORMALIZE", "잘못된 값을 올바른 타임스탬프로 바로잡아요.", ""],
      ["UTCLONG2TSTMP / UTCLONG2TSTMP_SHORT / TSTMP2UTCLONG", "utclong과 p 타임스탬프를 서로 바꿔요.", ""]
    ], ["메서드", "하는 일", "예"]]
  ]
},
"메시지 저장 (T100, 메시지 클래스, 자리 표시자), 세부": {
  lvl: "심화", pre: ["메시지 저장 (T100, 메시지 클래스, 자리 표시자)"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "보내는 문장은 [[MESSAGE]], 예외 클래스와 연결은 [[예외 텍스트 (IF_T100_MESSAGE, IF_T100_DYN_MSG)]]를 봐요.", ""],
      ["주의 2", "DEMO_MESSAGE_TEXTS 프로그램(CL_DEMO_MESSAGE_TEXTS)이 짧은 글과 긴 글을 읽는 예예요.", ""]
    ]]
  ]
},
"메시지 동작 (처리 환경별), 세부": {
  lvl: "심화", pre: ["메시지 동작 (처리 환경별)"],
  g: [
    ["다른 실행 환경", [
      ["Control Framework 이벤트", "W와 E가 A로 바뀌어요. 나머지는 다이얼로그와 같아요.", ""],
      ["배치 인풋", "보여 주지 않고 배치 인풋 로그에 써요. S·I·W는 계속(Enter 자동), E·A는 지금 프로그램을 끝내고(A는 DB 롤백) 세션을 '오류로 처리됨'으로 표시해요. X는 실행 오류예요.", ""],
      ["백그라운드", "잡 로그에 써요. S·I·W는 계속, E·A는 error_message로 받지 않으면 메시지 00 564를 함께 쓰고 잡을 끝내요(A만 DB 롤백). X는 실행 오류예요.", ""],
      ["업데이트 (업데이트 work process)", "S 말고 모든 메시지가 업데이트를 끝내요(실행 오류 없이). DB 롤백 후 VB... 테이블에 기록하고 SAPmail로 알려요.", ""],
      ["로컬 업데이트", "S, X 말고는 A로 바뀌어 중단과 DB 롤백이에요.", "SET UPDATE TASK LOCAL"],
      ["변환 루틴 ..._INPUT", "E, A, S만 다이얼로그처럼, 나머지는 잡을 수 없는 예외예요.", ""]
    ], ["환경", "동작", "참고"]],
    ["다이얼로그 처리: 블록별 동작 번호 (이어서)", [
      ["INITIALIZATION, MODULE (PBO), AT SELECTION-SCREEN OUTPUT", "A 1, E→A, I→S, S 4, W→S, X 6", ""],
      ["LOAD-OF-PROGRAM", "E 12. 나머지는 프로그램을 올린 곳의 규칙을 따라요.", "SUBMIT으로 올리면 INITIALIZATION처럼"]
    ], ["블록", "유형별 번호", "참고"]],
    ["다이얼로그 처리: 번호의 뜻 (이어서)", [
      ["7 (POH·POV·EXIT-COMMAND의 E, W)", "보낼 수 없어요. 잡을 수 없는 예외가 나요.", ""],
      ["8 (AT SELECTION-SCREEN의 E)", "셀렉션 화면으로 돌아가요(AT SELECTION-SCREEN OUTPUT 없이). 그 이벤트 블록의 필드만 입력 가능하고, 다시 입력하면 지금 이벤트부터 계속해요.", ""],
      ["9 (AT SELECTION-SCREEN의 W)", "8과 같지만 Enter만 누르면 MESSAGE 다음부터 계속해요.", ""],
      ["10 (리스트 이벤트의 E)", "지금 리스트 이벤트 블록을 끝내고 그 리스트 단계를 그대로 보여 줘요.", "AT LINE-SELECTION, AT USER-COMMAND"],
      ["11 (START-OF-SELECTION 등의 E)", "프로그램을 끝내고 빈 화면과 빈 GUI status를 보여 줘요. 사용자가 조작하면 프로그램을 부른 곳으로 돌아가요.", "START-OF-SELECTION, GET, END-OF-SELECTION, TOP-OF-PAGE, END-OF-PAGE"],
      ["12 (LOAD-OF-PROGRAM의 E)", "실행 오류 SYSTEM_LOAD_OF_PROGRAM_FAILED로 끝나요.", ""]
    ], ["번호", "동작", "예"]]
  ],
  n: [
    "이어지는 내용은 [[메시지 동작 (처리 환경별), 세부 2]]에 있어요."
  ]
},
"메시지 동작 (처리 환경별), 세부 2": {
  lvl: "심화", pre: ["메시지 동작 (처리 환경별)"],
  g: [
    ["다른 실행 환경 (이어서)", [
      ["변환 루틴 ..._OUTPUT", "A만 다이얼로그처럼, 나머지는 잡을 수 없는 예외예요.", ""],
      ["프로시저", "부른 곳의 규칙을 따라요. RAISING, error_message, RFC 호출은 예외예요.", ""],
      ["RFC", "I, S, W는 무시해요. A, E, X는 처리를 끝내고 DB 롤백하며 호출 쪽에 SYSTEM_FAILURE가 나요.", ""],
      ["ICF (HTTP 핸들러)", "RFC와 같아요. GUI 연결(SICF의 GUI Link = Yes)이 없으면 다이얼로그가 불가해요.", ""],
      ["APC", "I, S, W는 무시해요. A, E, X는 APC 세션을 끝내요. stateful이면 연결이 닫히고 ON_CLOSE, ON_ERROR도 못 돌아요.", ""],
      ["ABAP 데몬", "I, S, W는 무시해요. A, E, X는 데몬 세션을 끝내고 새 사용자 세션에서 데몬을 다시 시작한 뒤 ON_ERROR 이벤트를 내요.", ""]
    ], ["환경", "동작", "참고"]],
    ["주의 더 보기", [
      ["주의 1", "메시지로 프로시저를 빠져나가면 값 전달 형식 파라미터의 값은 실제 파라미터로 넘어가지 않아요.", ""],
      ["주의 2", "원격 호출 가능한 함수 모듈의 E 메시지는 RFC로 불렀는지에 따라 DB 롤백 여부가 달라요.", ""],
      ["주의 3", "X 메시지 대신 [[ASSERT]]나 RAISE SHORTDUMP를 써요. 메시지는 클래식 화면의 오류 처리와 예외 텍스트에만 써요.", ""],
      ["주의 4", "DEMO_MESSAGES 프로그램으로 블록별 동작을 직접 볼 수 있어요. 문장은 [[MESSAGE]]를 봐요.", ""]
    ]]
  ]
},
"COND·SWITCH 결과 (THROW), 세부": {
  lvl: "심화", pre: ["COND·SWITCH 결과 (THROW)"],
  g: [
    ["# 타입 추론 (제네릭 파라미터에 넘길 때) (이어서)", [
      ["c, n, x (길이 제네릭)", "구체화할 수 없어 문법 오류", ""]
    ], ["경우", "추론 타입", "비고"]]
  ]
},
"ABAP Cloud: Released API, 세부": {
  lvl: "심화", pre: ["ABAP Cloud: Released API"],
  g: [
    ["목록의 객체 유형 (원문 목차) (이어서)", [
      ["ENHS", "Enhancement Spot", ""],
      ["EVTB", "RAP 이벤트 바인딩", ""],
      ["FDT0, FUGR", "FDT/BRFplus 시스템 애플리케이션, 함수 그룹", ""],
      ["G4BA, IWSV, SRVD, SQL1", "SAP Gateway OData V4 백엔드 서비스 그룹, 게이트웨이 서비스, 서비스 정의, SQL 서비스 바인딩", ""],
      ["MSAG, SMTG", "메시지 클래스, 이메일 템플릿(OM)", ""],
      ["NONT, RONT", "RAP 객체(노드) 타입", ""]
    ], ["유형 코드", "객체", "참고"]],
    ["목록의 객체 유형 (원문 목차) (이어서)", [
      ["SUSO", "권한 객체", ""],
      ["WAPA, WDCA, WDYA, XSLT", "BSP 애플리케이션, Web Dynpro 애플리케이션 구성과 애플리케이션, 변환", ""]
    ], ["유형 코드", "객체", "참고"]]
  ]
},
"ABAP Cloud: C0 계약 규칙 (DDIC, CDS, 서비스 정의), 세부": {
  lvl: "심화", pre: ["ABAP Cloud: C0 계약 규칙 (DDIC, CDS, 서비스 정의)"],
  g: [
    ["CDS 엔티티: 제공자 규칙 (C0 릴리스)", [
      ["대상", "CDS view entity, CDS projection view, CDS abstract entity, CDS custom entity를 C0로 릴리스할 수 있어요. ADT에서 Cloud 개발용으로 릴리스하고, key user 앱용은 트랜잭션 SCFD_REGISTRY로 해요(ADT에서는 보이기만 하고 바꿀 수 없어요).", ""],
      ["확장 가능 표시", "@AbapCatalog.extensibility.extensible를 true로 해요. view entity와 projection view는 @AbapCatalog.viewEnhancementCategory로 대신하거나 둘 다 쓸 수 있고 값이 서로 맞아야 해요.", ""],
      ["요소 접미사와 quota", "@AbapCatalog.extensibility.elementSuffix로 3자리 접미사를 정하고, quota.maximumFields(0~1000)와 quota.maximumBytes(0~100.000)가 필수예요.", ""],
      ["안정 데이터 소스", "view entity와 projection view는 확장이 쓸 수 있는 안정된 데이터 소스·연관의 별칭이 필수예요. @AbapCatalog.extensibility.dataSources에 하나 이상을 정하고, 거기에 허용한 데이터 소스와 연관 자체도 C0 또는 C1로 릴리스돼 있어야 해요. 조건은 SELECT 절의 데이터 소스이거나(view entity), DEFINE VIEW ENTITY AS PROJECTION ON 뒤 데이터 소스이거나(projection view), 대상이 FROM에 DDIC DB 테이블 하나만 가진 로컬 연관이고 대상 카디널리티가 최대 1인 것이에요.", ""],
      ["그 밖의 조건", "모든 요소가 올바른 네임스페이스 접두사를 써야 해요(SAP 시스템 개발 객체는 YY, ZZ로 시작하면 안 돼요). view entity와 projection view는 FROM 뒤 데이터 소스가 정확히 하나이고 DDIC DB 테이블이어야 해요. LCHR, LRAW 타입 필드를 가지면 안 돼요.", ""],
      ["선택 어노테이션", "allowNewDatasources는 true/false를 줄 수 있고 true는 projection view에서만 허용돼요. true면 소비자가 새 연관을 경로 식에 써서 새 데이터 소스의 필드를 확장에 넣을 수 있어요. allowNewCompositions는 true면 소비자가 새 자식 노드를 추가할 수 있게 하고 노드 확장성의 전제 조건이에요.", ""]
    ], ["항목", "규칙", "참고"]],
    ["CDS 엔티티: 릴리스 후 안정 규칙", [
      ["삭제·계약·종류", "객체 삭제, 릴리스 계약 제거, 클라이언트 의존 뷰를 클라이언트 독립으로 바꾸기, provider contract 변경, CDS 소스 유형 변경은 안 돼요.", ""],
      ["확장성 어노테이션", "extensible를 제거하거나 값을 바꾸면 안 돼요. 릴리스된 안정 별칭 이름과 그것이 가리키는 대상 객체 이름은 바꿀 수 없고(연관이면 최대 대상 카디널리티도 못 바꿔요) 새 안정 데이터 소스는 추가할 수 있어요. quota는 줄일 수 없어요.", ""]
    ], ["항목", "규칙", "참고"]]
  ],
  n: [
    "이어지는 내용은 [[ABAP Cloud: C0 계약 규칙 (DDIC, CDS, 서비스 정의), 세부 2]]에 있어요."
  ]
},
"ABAP Cloud: C0 계약 규칙 (DDIC, CDS, 서비스 정의), 세부 2": {
  lvl: "심화", pre: ["ABAP Cloud: C0 계약 규칙 (DDIC, CDS, 서비스 정의)"],
  g: [
    ["CDS 엔티티: 소비자 규칙", [
      ["이름", "요소·연관의 별칭은 올바른 네임스페이스 접두사(고객·파트너는 ZZ 또는 YY)로 시작해요. 연관은 밑줄(_) 뒤에 접두사를 붙이길 강하게 권해요. 확장에서 정의한 모든 요소와 연관은 elementSuffix를 가져야 하고, view entity·projection view 확장에서는 안정 데이터 소스의 별칭을 접두사로 붙여야 해요.", "예: DatasourceAlias.field as ZZ_customerField_suffix"],
      ["일반 규칙", "view entity, projection view, abstract entity, custom entity를 확장할 수 있고, 확장 대상은 해당 언어 버전용으로 C0 릴리스돼 있어야 하고 quota를 넘지 않아야 해요.", ""],
      ["확장 필드·연관·경로 식", "다른 데이터 소스에서 가져오는 필드는 같은 소프트웨어 컴포넌트이거나 C1 릴리스여야 해요. 새 자식 노드는 allowNewCompositions가 true일 때 CDS 컴포지션으로 추가해요. 안정 별칭으로 릴리스된 연관은 요소 목록에 노출하면 안 돼요. 새 연관의 대상은 C1 릴리스이거나 같은 소프트웨어 컴포넌트여야 하고, 새로 정의한 로컬 연관은 노출할 수 있어요. 경로 식에서 노출·사용되는 연관의 대상 카디널리티는 0 또는 1이어야 해요. 길이 1 경로는 안정 별칭 데이터 소스에만 허용되고 로컬 정의 연관에는 안 돼요. 길이 2 이상은 확장 대상이 projection view이고, allowNewDatasources가 true이고, 경로의 모든 객체가 view entity나 DDIC 기반 뷰일 때만 가능해요.", ""],
      ["제한", "확장에서 쓸 수 없는 타입: LCHR, LRAW, STRING, RAWSTRING, GEOM_EWKB", ""]
    ], ["항목", "규칙", "참고"]],
    ["CDS 서비스 정의", [
      ["제공자: C0 릴리스 조건", "PROVIDER CONTRACT 구문으로 provider contract를 정하고, @AbapCatalog.extensibility.extensible: true를 설정하고, 노출하는 모든 엔티티가 올바른 네임스페이스 접두사를 써요(SAP 시스템 객체는 YY, ZZ 시작 금지).", ""],
      ["제공자: 릴리스 후", "서비스 정의를 삭제하거나 extensible를 제거·false로 바꾸거나 provider contract를 제거·변경하면 안 돼요. 새 엔티티를 추가할 때도 이름 규칙을 지켜요.", ""],
      ["소비자", "확장 대상 서비스 정의는 C0 릴리스돼 있어야 해요. SAP 시스템에서 처음 만든 엔티티를 노출하려면 C1 릴리스여야 해요. provider contract 규칙을 지켜요.", ""]
    ], ["항목", "규칙", "참고"]],
    ["예제 요약 (원문 6쪽)", [
      ["DDIC 구조 예", "extensible 어노테이션과 quota, 접미사를 모두 정의한 C0 릴리스 가능 구조체와 이를 확장하는 append(extend type ... with ...) 구조체로 이름 규칙(접두사, 접미사)을 보여 줘요.", ""],
      ["CDS view entity 예", "안정 데이터 소스 별칭(Persistence)의 필드를 접두사로 써서 확장 필드를 추가하고, 새 연관의 이름에 접미사를 쓰고 대상은 C1 릴리스여야 함을 보여 줘요.", ""],
      ["CDS projection view 예", "allowNewDatasources: true라서 길이 3 경로 식을 확장 필드로 쓸 수 있음을 보여 줘요.", ""],
      ["노드 확장성 예", "allowNewCompositions: true인 엔티티에 extend view entity ... with composition [1..*] of ... 으로 새 자식 노드 엔티티를 붙이는 방법을 보여 줘요.", ""]
    ], ["예", "내용", "참고"]]
  ]
},
"ABAP Cloud: C1 계약 — API 제공자 규칙, 세부": {
  lvl: "심화", pre: ["ABAP Cloud: C1 계약 — API 제공자 규칙"],
  g: [
    ["CDS 스칼라 함수", [
      ["정의: 릴리스 전", "파라미터를 DDIC 데이터 엘리먼트나 CDS simple 타입으로 타입 지정하면 그것들도 C1 계약이어야 해요.", ""],
      ["정의: 릴리스 후", "이름을 바꾸지 않고, 파라미터 인터페이스를 유지해요(추가·제거, 이름·순서 변경 금지, 비호환 타입 변경 금지). 같은 데이터 타입이면 타입 지정을 바꿀 수 있고(예: 내장 DDIC 타입을 같은 타입의 CDS simple 타입으로), 입력 파라미터는 내장 타입에서 범위가 원래 타입을 포함하는 제네릭 타입으로 바꿀 수 있지만 그 반대는 안 돼요.", ""],
      ["구현 참조", "릴리스 전에는 참조하는 스칼라 함수 정의가 C1이고 그것을 구현하는 AMDP 함수 구현이 있어야 해요. 릴리스 후에는 이름과 구현 유형(바인딩된 런타임 환경)을 바꾸지 않아요.", ""]
    ], ["항목", "규칙", "참고"]],
    ["CDS 엔티티", [
      ["대상", "CDS DDIC 기반 뷰(obsolete), view entity, projection view, abstract entity를 C1으로 릴리스할 수 있어요.", ""],
      ["바꾸지 않을 것", "엔티티·연관·요소·파라미터 이름의 대소문자, 클라이언트 처리, RAP BO 루트 엔티티라는 사실(되돌릴 수 없어요), 파라미터 인터페이스(추가·제거 금지)", ""],
      ["연관과 SELECT 목록", "릴리스된 대상 데이터 소스로의 연관을 제거하거나 대상을 바꾸지 않아요. 암묵적 SELECT 목록 *은 허용되지 않아요.", ""],
      ["요소", "키가 아닌 요소만 위치를 바꾸거나(데이터 카테고리가 허용할 때) 추가할 수 있어요. 요소와 파라미터의 기본 타입 변경은 기본 타입 규칙을 따라요.", ""],
      ["어노테이션", "정의에 @CompatibilityContract.rc.usageAllowed로 허용된 어노테이션만 쓸 수 있고 변경도 그 정의를 따라요.", ""]
    ], ["항목", "규칙", "참고"]],
    ["RAP 비헤이비어 정의", [
      ["조건", "strict mode여야 하고 BOPF로 관리되면 안 되고 언어 버전 ABAP for Cloud Development로만 릴리스할 수 있어요. 릴리스는 인터페이스와 abstract 엔티티로 제한돼요.", ""],
      ["기반과 파라미터", "기반 CDS 엔티티가 릴리스돼 있고 CREATE는 루트 노드에만 허용돼요. 액션과 함수의 파라미터와 결과는 DDIC 데이터 엘리먼트나 CDS 엔티티여야 해요.", ""]
    ], ["항목", "규칙", "참고"]]
  ],
  n: [
    "이어지는 내용은 [[ABAP Cloud: C1 계약 — API 제공자 규칙, 세부 2]]에 있어요."
  ]
},
"ABAP Cloud: C1 계약 — API 제공자 규칙, 세부 2": {
  lvl: "심화", pre: ["ABAP Cloud: C1 계약 — API 제공자 규칙"],
  g: [
    ["클래스와 인터페이스", [
      ["클래스 정의", "final 또는 abstract여야 하고 인스턴스 생성은 private이어야 해요.", ""],
      ["타입", "public 기본 타입 변경은 기본 타입 규칙을 따라요. public 구조 타입에서 성분을 제거할 수 없고, public 테이블 타입은 제네릭이면 안 되고 줄 타입과 테이블 키를 바꿀 수 없어요.", ""],
      ["속성·메서드", "속성과 메서드 파라미터는 바꾸지 않고 그 데이터 타입은 릴리스돼 있어야 해요. 메서드는 삭제하지 않고, 종류(static/instance)를 바꾸지 않고, 가시성을 줄이지 않아요. 클래스 기반 예외만 발생시켜요. 인터페이스 메서드는 기본 동작(default) 없이 추가할 수 없어요. 메서드와 이벤트에 선택 파라미터는 추가할 수 있는데 선호 파라미터는 안정되게 유지하고 선택 파라미터를 필수로 바꿀 수 없어요.", ""]
    ], ["항목", "규칙", "참고"]],
    ["AMDP 클래스 (IF_AMDP_MARKER_HDB 구현)", [
      ["일반", "일반 클래스 규칙을 따르면서 추가 규칙이 있어요. 메서드에 선택 파라미터를 추가할 수 없고 파라미터 순서를 바꿀 수 없어요.", ""],
      ["옵션", "READ-ONLY 속성은 완전히 제거할 수 없지만 선언의 AMDP OPTIONS READ-ONLY와 구현의 OPTIONS READ-ONLY 사이를 옮길 수 있어요. CDS SESSION CLIENT 옵션을 추가·제거할 수 없고 CURRENT를 clnt로 바꿀 수 없어요. CLIENT INDEPENDENT 옵션을 제거할 수 없고 FOR DDL OBJECT를 추가·제거할 수 없어요.", ""],
      ["구현", "AMDP 메서드를 ABAP 메서드로 바꿀 수 없고 LANGUAGE로 정한 구현 언어를 바꿀 수 없어요. AMDP 프로시저, 함수, 그래프 워크스페이스 중 메서드 종류도 바꿀 수 없어요.", ""]
    ], ["항목", "규칙", "참고"]],
    ["함수 모듈", [
      ["규칙", "언어 버전 ABAP for Cloud Development로만 릴리스할 수 있어요. 원격 호출 가능(RFC)이나 업데이트 함수 모듈을 일반 함수 모듈로 바꿀 수 없고 그 속성도 안정되게 유지해요. 파라미터는 바꾸지 않아요. 선택 파라미터는 추가할 수 있지만 필수로 바꿀 수 없고, 예외는 추가할 수 없고 클래스 기반이 아닌 예외는 삭제할 수 없어요.", ""]
    ], ["항목", "규칙", "참고"]]
  ]
}
});
