// ===== 원본 전체 묶음 10-4: 개선(Enhancement Framework)·권한 개념 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["개선 프레임워크 (Enhancement Framework 개요)","abenenhancement_framework.htm","enh",0,"표준 코드를 직접 고치지(수정, modification) 않고 ABAP 프로그램에 기능을 끼워 넣는 SAP의 개선 체계예요. 소스 코드 플러그인(소스 코드 개선)과 BAdI(객체 플러그인) 두 갈래가 있어요.","\" 소스 코드 개선: 프로그램 안의 개선 옵션에 코드를 끼워 넣어요\nENHANCEMENT 1 zenh_flight_log.\n  \" 개선 구현 코드\nENDENHANCEMENT.\n\n\" BAdI: 호출 위치에서 구현 클래스의 메서드를 불러요\nGET BADI lo_badi.\nCALL BADI lo_badi->check_flight EXPORTING is_flight = gs_flight.","소스 코드 개선은 [[소스 코드 개선 (소스 코드 플러그인, 개선 옵션)]], BAdI는 [[BAdI 개선 (정의·구현·필터)]]를 봐요."],
["소스 코드 개선 (소스 코드 플러그인, 개선 옵션)","abensource_code_enhancement.htm","enh",0,"소스 코드 플러그인으로 프로그램을 개선해요. 개선할 수 있는 자리(개선 옵션)는 명시적인 것과 암시적인 것이 있고, 개선 구현은 특별한 문장 사이에 쓰며 스위치에 묶어 켜고 꺼요.","\" 개선 옵션을 만드는 쪽(원래 프로그램)\nENHANCEMENT-POINT ep_flight_pre SPOTS zspot_flight.\n\nENHANCEMENT-SECTION es_calc SPOTS zspot_flight.\n  gv_total = gv_price.\nEND-ENHANCEMENT-SECTION.\n\n\" 개선 구현 쪽\nENHANCEMENT 1 zenh_calc.\n  gv_total = gv_price * '1.1'.\nENDENHANCEMENT.","원본 프로그램을 건드리지 않고 Enhancement Implementation 객체로 따로 관리돼요."],
["암시적 개선 옵션 (Implicit Enhancement Options)", "abenimplicit_enh_points.htm", "enh", 0,
 "ENHANCEMENT-POINT 같은 문장 없이도 ABAP 프로그램의 정해진 위치에 자동으로 있는 개선 옵션이에요. ABAP 편집기에서 보이게 한 뒤 명시적 개선 옵션과 똑같이 소스 코드 개선으로 끼워 넣어요.",
 "\" 편집기: 편집(Edit) → 개선 작업(Enhancement Operations)\n\"        → 암시적 개선 포인트 표시(Show Implicit Enhancement Points)",
 "명시적 옵션은 [[ENHANCEMENT-POINT]], [[ENHANCEMENT-SECTION]]을 봐요."],
["BAdI 개선 (정의·구현·필터)","abenbadi_enhancement.htm","enh",0,"Enhancement Framework의 BAdI는 Enhancement Builder에서 만들어요. BAdI 인터페이스(메서드 선언)와 필터로 이루어지고, 호출 위치와 함께 명시적 개선 옵션이 되며 Enhancement Spot에 속해요. 구현 클래스의 인스턴스(객체 플러그인)가 실행 시간에 기능을 보태요.","DATA lo_badi TYPE REF TO zbadi_flight_check.\n\nGET BADI lo_badi\n  FILTERS carrid = 'LH'.\n\nCALL BADI lo_badi->check\n  EXPORTING is_flight = gs_flight.","예전 클래식 BAdI와 달리 GET BADI, CALL BADI 문장을 ABAP 런타임이 직접 처리해요."]
);
Object.assign(DETAIL, {
"개선 프레임워크 (Enhancement Framework 개요)": {
  lvl: "기본", pre: ["GET BADI", "CALL BADI"],
  p: ["Enhancement Framework는 ABAP 소스를 수정 없이 개선하는 방법을 묶어 부르는 이름이에요. 코드를 끼워 넣는 소스 코드 플러그인과, 인터페이스 기반의 BAdI 두 가지를 ABAP 언어 쪽에서 지원해요.", "더 많은 개선 방법(예: 클래스 개선, 함수 모듈 개선)은 ABAP 키워드 문서가 아니라 SAP Help Portal의 Enhancement Framework 문서에서 다뤄요."],
  g: [
    ["개선의 두 갈래", [
      ["소스 코드 플러그인", "개선 옵션(위치)에 ENHANCEMENT ... ENDENHANCEMENT로 코드를 끼워 넣어요.", "[[소스 코드 개선 (소스 코드 플러그인, 개선 옵션)]]"],
      ["BAdI", "인터페이스 기반 객체 플러그인이에요. GET BADI로 핸들을 얻고 CALL BADI로 메서드를 불러요.", "[[BAdI 개선 (정의·구현·필터)]]"]
    ], ["갈래", "하는 일", "참고"]]
  ],
  n: [
    "소스 코드 개선은 [[ENHANCEMENT]]로 구현하고, 개선 옵션은 [[ENHANCEMENT-POINT]], [[ENHANCEMENT-SECTION]]으로 만들어요.",
    "BAdI 문장은 [[GET BADI]], [[CALL BADI]]를 봐요."
  ],
  src: [
    "abensource_code_enhancement.htm",
    "abenenhancement_framework.htm"
  ]
},
"소스 코드 개선 (소스 코드 플러그인, 개선 옵션)": {
  lvl: "심화", pre: ["ENHANCEMENT-POINT", "ENHANCEMENT-SECTION", "ENHANCEMENT"],
  p: ["개선 옵션은 두 종류예요. 명시적 개선 옵션은 프로그래머가 ENHANCEMENT-POINT 또는 ENHANCEMENT-SECTION으로 직접 만들어요. 암시적 개선 옵션은 문장 없이 정해진 위치에 이미 있어요([[암시적 개선 옵션 (Implicit Enhancement Options)]]).", "개선 구현(소스 코드 플러그인)은 ENHANCEMENT 문장으로 시작해서 ENDENHANCEMENT 문장으로 끝나요. 이 구현은 스위치(Switch Framework)에 묶어서 켜고 끌 수 있어요."],
  g: [
    ["명시적 개선 옵션을 만드는 문장", [
      ["ENHANCEMENT-POINT", "그 자리에 소스 코드 플러그인을 하나 이상 끼워 넣을 수 있는 위치를 만들어요.", "[[ENHANCEMENT-POINT]]"],
      ["ENHANCEMENT-SECTION ... END-ENHANCEMENT-SECTION", "코드 구간을 개선 옵션으로 정해요. 구현이 있으면 이 구간을 대신해서 실행돼요.", "[[ENHANCEMENT-SECTION]]"]
    ], ["문장", "하는 일", "참고"]],
    ["개선 구현을 쓰는 문장", [
      ["ENHANCEMENT", "소스 코드 플러그인을 시작해요.", "[[ENHANCEMENT]]"],
      ["ENDENHANCEMENT", "ENHANCEMENT로 시작한 플러그인을 닫아요.", ""]
    ], ["문장", "하는 일", "참고"]]
  ],
  n: [
    "END-ENHANCEMENT-SECTION은 ENHANCEMENT-SECTION으로 연 개선 옵션을 닫는 문장이에요."
  ],
  src: [
    "abenexplicit_enh_points.htm",
    "abapend-enhancement-section.htm",
    "abenenh_implementation.htm",
    "abapendenhancement.htm"
  ]
},
"암시적 개선 옵션 (Implicit Enhancement Options)": {
  lvl: "심화", pre: ["ENHANCEMENT-POINT", "ENHANCEMENT-SECTION"],
  g: [
    ["암시적 개선 옵션이 있는 위치", [
      ["프로그램 끝", "실행 프로그램, 함수 그룹, 모듈 풀, 서브루틴 풀, 인클루드 프로그램의 마지막 줄 뒤예요.", ""],
      ["프로시저", "구현의 첫 줄 앞과 마지막 줄 뒤예요(시작 문장 다음, END 문장 앞).", ""],
      ["소스 코드 플러그인", "ENHANCEMENT 다음과 ENDENHANCEMENT 앞이에요.", ""],
      ["로컬 클래스", "선언부 가시성 영역(visibility section)의 끝이에요.", ""],
      ["로컬 메서드 선언", "같은 종류 형식 파라미터 목록의 끝이에요.", ""],
      ["구조 정의", "BEGIN OF ... END OF에서 END OF 문장 앞이에요.", ""]
    ], ["위치", "자리", "예"]]
  ],
  n: [
    "암시적 개선 구현은 컴파일 단위 하나에만 묶일 수 있어요. 그래서 인클루드 프로그램이 컴파일 단위에 포함되지 않았거나 한 컴파일 단위에 여러 번 포함됐으면 쓸 수 없어요.",
    "여러 프로그램에 포함된 인클루드인데 ABAP Workbench에서 관련 마스터 프로그램으로 고른 프로그램이 없을 때도 쓸 수 없어요. 그 프로그램 중 하나라도 INCLUDE BOUND 추가로 만든 명시적 개선 옵션을 가지고 있어도 마찬가지예요.",
    "편집기에서 보려면 편집(Edit) → 개선 작업(Enhancement Operations) → 암시적 개선 포인트 표시(Show Implicit Enhancement Points)를 골라요.",
    "전역 클래스의 가시성 영역과 함수 모듈, 전역 메서드의 파라미터 인터페이스에도 암시적 옵션이 있어요. Class Builder, Function Builder에서 보고 개선해요. AMDP 메서드에는 암시적 개선 옵션이 없어요."
  ],
  src: [

  ]
},
"BAdI 개선 (정의·구현·필터)": {
  lvl: "기본", pre: ["GET BADI", "CALL BADI"],
  p: ["BAdI는 BAdI 인터페이스(BAdI 메서드 선언)와 필터 묶음으로 이루어져요. 필터는 어떤 BAdI 구현을 쓸지 고르는 조건이에요. 구현은 주로 BAdI 구현 클래스이고, 그 인스턴스가 실행 시간에 프로그램 기능을 보태는 객체 플러그인이에요.", "BAdI 구현은 Enhancement Framework에서 개선 구현 요소(enhancement implementation element)로서 Enhancement Implementation이 관리해요. BAdI와 호출 위치는 명시적 개선 옵션이고 Enhancement Spot에 속해요."],
  g: [
    ["BAdI 정의에서 정하는 설정", [
      ["단일 사용 / 다중 사용", "단일 사용이면 내부 세션에서 구현을 하나만 쓸 수 있고, 쓸 때마다 구현이 하나 있어야 해요.", ""],
      ["대체(fallback) 구현 클래스", "필터 조건에 맞는 구현이 없을 때 쓸 클래스예요.", ""],
      ["컨텍스트 없음 / 컨텍스트 의존", "객체 플러그인을 어떻게 만들지 정해요. 컨텍스트 없는 BAdI는 내부 세션에서 한 번만 만들지 여러 번 만들지 정해요. 컨텍스트 의존 BAdI는 객체 플러그인이 컨텍스트 객체에 묶여요.", ""]
    ]],
    ["ABAP 문장", [
      ["GET BADI", "객체 플러그인의 핸들인 BAdI 객체를 만들어요.", "[[GET BADI]]"],
      ["CALL BADI", "객체 플러그인의 BAdI 메서드를 불러요.", "[[CALL BADI]]"]
    ], ["문장", "하는 일", "참고"]]
  ],
  n: [
    "단일 사용 BAdI는 BAdI와 같은 시스템에 대체 구현 클래스를 항상 지정해 두는 것이 좋아요.",
    "BAdI 메서드 구현을 필수로 하지 않으려면 다른 인터페이스 메서드처럼 DEFAULT 추가를 써요.",
    "Switch Framework의 스위치로 BAdI를 켜고 끌 수 있어요. AMDP 프로시저 구현에는 스위치 효과를 DB 프로시저 구현에 적용하는 AMDP BAdI가 따로 있어요."
  ],
  chk: [
    "BAdI 필터 지정(FILTERS), 컨텍스트(CONTEXT) 옵션의 정확한 문법은 GET BADI 원문(abapget_badi.htm)에서 확인해요."
  ],
  src: [

  ]
}
});

D.push(
["권한 개념 (권한 필드·권한 객체·권한 프로파일)","abenbc_authority_check.htm","auth",0,"AS ABAP에서 기능과 객체를 보호하는 SAP 권한 개념이에요. 프로그래머는 어디서 어떤 권한을 검사할지 정하고, 사용자 관리자는 누가 그 기능을 쓸 수 있는지 정해요.","AUTHORITY-CHECK OBJECT 'S_CARRID'\n  ID 'CARRID' FIELD gv_carrid\n  ID 'ACTVT'  FIELD '03'.\nIF sy-subrc <> 0.\n  \" 권한 없음\nENDIF.","검사 문장은 [[AUTHORITY-CHECK]]를 봐요."]
);
Object.assign(DETAIL, {
"권한 개념 (권한 필드·권한 객체·권한 프로파일)": {
  lvl: "기본", pre: ["AUTHORITY-CHECK"],
  g: [
    ["권한 용어", [
      ["권한 필드 (Authorization Field)", "권한 객체의 가장 작은 단위예요. 테이블 PK 같은 데이터나 읽기·변경 같은 활동(activity)을 나타내요. 활동 ID는 테이블 TACT와 고객용 TACTZ에 저장돼요.", "SU20"],
      ["권한 객체 (Authorization Object)", "권한의 바탕이 되는 Repository 객체예요. 권한 필드를 최대 10개까지 가져요. 권한 객체 클래스로 묶어 관리해요.", "SU21"],
      ["권한 (Authorization)", "권한 프로파일에 들어 있는 사용자 마스터 레코드의 항목이에요. 권한 객체의 필드에 대한 전체 값이나 일부(generic) 값으로 이뤄져요.", "PFCG에서 생성, SU03에서 조회"],
      ["권한 프로파일 (Authorization Profile)", "권한을 여러 개 묶은 것이에요. 사용자 마스터 레코드에 프로파일을 넣어서 권한을 줘요.", "PFCG에서 생성, SU02에서 조회"],
      ["사용자 마스터 레코드", "AS ABAP에 로그온하려면 먼저 있어야 해요. 실행할 수 있는 동작과 권한, 리스트의 소수점 표시 같은 기본 설정이 들어 있어요.", "SU01"],
      ["권한 검사 (Authorization Check)", "현재 사용자에게 어떤 권한이 있는지 보는 검사예요. 값을 사용자 마스터 레코드의 권한 객체 필드 항목과 비교해요. 검사 표시자(check indicator)가 검사 여부를 조절해요.", "AUTHORITY-CHECK"]
    ], ["용어", "뜻", "트랜잭션·참고"]]
  ],
  n: [
    "권한 검사는 [[AUTHORITY-CHECK]] 문장으로 직접 하는 명시적 검사와, 자동으로 하는 암시적 검사가 있어요. 암시적 검사는 SAP GUI 명령 필드에 트랜잭션 코드를 입력해 시작할 때나 LEAVE TO TRANSACTION, SUBMIT 같은 문장에서 일어나요.",
    "업데이트(update) 중에는 SAP 권한 개념의 권한을 검사하지 않아요.",
    "ABAP CDS는 접근 조건의 암시적 평가로 접근 제어를 해요. 이 접근 조건을 PFCG 권한에 기반한 PFCG 조건으로 정의할 수도 있어요.",
    "나머지 옵션과 주의는 [[권한 개념 (권한 필드·권한 객체·권한 프로파일), 세부]]에 모아 뒀어요."
  ],
  src: [

  ]
}
});
