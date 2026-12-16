// ===== 원본 전체 묶음 2: 흐름·선언·호출 (5) 객체·값 만들기, Shared Objects =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["Shared Objects 개요 (영역·영역 인스턴스)","abenshm_oview.htm","oo",0,"Shared Objects는 클래스 인스턴스나 익명 데이터 객체를 서버의 공유 메모리에 두고 여러 세션·사용자가 함께 읽게 하는 기능이에요. 영역(area)을 SHMA에서 정의하고, 영역 클래스의 영역 핸들로 영역 인스턴스에 잠금을 걸어 접근해요.","\" 쓰기: 영역 인스턴스 만들기\nDATA(lo_hdl) = zcl_flight_area=>attach_for_write( ).\nDATA lo_root TYPE REF TO zcl_flight_root.\nCREATE OBJECT lo_root AREA HANDLE lo_hdl.\nlo_root->load( ).\nlo_hdl->set_root( lo_root ).\nlo_hdl->detach_commit( ).\n\n\" 읽기\nDATA(lo_read) = zcl_flight_area=>attach_for_read( ).\nDATA(gt_carr) = lo_read->root->get_carriers( ).\nlo_read->detach( ).",""],
["Shared Objects: 영역 속성 (SHMA)","abenshm_area_basic_properties.htm","oo",0,"SHMA에서 영역을 만들 때 정하는 속성이에요. 기본 속성(이름, 루트 클래스, 클라이언트 종속, 자동 생성, 트랜잭션 영역), 고정 속성(바인딩 범위, 버전 관리), 동적 속성(영역 생성자 클래스, 밀어내기), 실행 의존 속성(자동 생성 시점, 크기·수명 제한)으로 나뉘어요.","\" SHMA에서 만든 영역 ZCL_FLIGHT_AREA의 속성 읽기\nDATA(lo_hdl) = zcl_flight_area=>attach_for_read( ).\nDATA(gs_prop) = lo_hdl->properties.\nIF gs_prop-has_versions = abap_true.\n  \" 버전 관리 영역\nENDIF.\nlo_hdl->detach( ).",""],
["Shared Objects: 영역 핸들·잠금·버전 상태","abenshm_area_instance_handle.htm","oo",0,"영역 클래스의 정적 메서드 ATTACH_FOR_WRITE·ATTACH_FOR_UPDATE·ATTACH_FOR_READ가 영역 핸들을 만들고 잠금을 걸어요. 쓰기·갱신은 변경 잠금, 읽기는 읽기 잠금이에요. 영역 인스턴스 버전은 만드는 중 → 활성 → 낡음 → 만료 상태를 거쳐요.","TRY.\n    DATA(lo_hdl) = zcl_flight_area=>attach_for_update( inst_name = 'FLIGHTS' ).\n    lo_hdl->root->refresh( ).\n    lo_hdl->detach_commit( ).\n  CATCH cx_shm_attach_error INTO DATA(lx).\n    \" 잠금 충돌, 인스턴스 없음 등\nENDTRY.",""],
["Shared Objects: 루트 객체·객체 만들기","abenshm_objects_root_object.htm","oo",0,"영역 인스턴스 버전에는 영역 루트 클래스의 인스턴스 하나가 루트 객체로 있어요. 다른 공유 객체는 모두 루트 객체에서 참조로 따라가요. 공유 객체는 CREATE OBJECT/CREATE DATA ... AREA HANDLE로 만들고, DETACH_COMMIT 전에 SET_ROOT로 루트를 정해요.","DATA(lo_hdl) = zcl_flight_area=>attach_for_write( ).\nDATA lo_root TYPE REF TO zcl_flight_root.\nCREATE OBJECT lo_root AREA HANDLE lo_hdl.\n\nDATA lr_tab TYPE REF TO ty_carriers.\nCREATE DATA lr_tab AREA HANDLE lo_hdl.\nlo_root->mr_carriers = lr_tab.\n\nlo_hdl->set_root( lo_root ).\nlo_hdl->detach_commit( ).",""],
["CL_SHM_AREA·영역 클래스 (ATTACH_FOR_READ ...)","abenshm_area_class.htm","oo",0,"SHMA에서 영역을 만들면 같은 이름의 영역 클래스가 생성돼요. CL_SHM_AREA의 하위 클래스이고, 영역 인스턴스에 붙는(attach) 정적 메서드와, 붙은 뒤 쓰는 인스턴스 메서드(DETACH, DETACH_COMMIT, SET_ROOT ...)를 가져요.","DATA(lo_hdl) = zcl_flight_area=>attach_for_read( ).\nDATA(gv_lock) = lo_hdl->get_lock_kind( ).\nlo_hdl->detach( ).\n\nzcl_flight_area=>invalidate_instance( inst_name = 'FLIGHTS' ).\nzcl_flight_area=>free_area( ).",""],
["IF_SHM_BUILD_INSTANCE (영역 생성자)","abenshm_if_shm_build_instance.htm","oo",0,"영역 생성자 클래스가 구현하는 인터페이스예요. BUILD 메서드 안에서 영역 인스턴스를 만들어 채워요. 자동 생성이 켜져 있으면 읽기 요청 때 별도 세션에서 자동으로 불리고, 아니면 영역 클래스의 BUILD로 직접 불러요.","CLASS zcl_flight_builder DEFINITION PUBLIC FINAL CREATE PUBLIC.\n  PUBLIC SECTION.\n    INTERFACES if_shm_build_instance.\nENDCLASS.\nCLASS zcl_flight_builder IMPLEMENTATION.\n  METHOD if_shm_build_instance~build.\n    DATA(lo_hdl) = zcl_flight_area=>attach_for_write( inst_name ).\n    DATA lo_root TYPE REF TO zcl_flight_root.\n    CREATE OBJECT lo_root AREA HANDLE lo_hdl.\n    lo_root->load( ).\n    lo_hdl->set_root( lo_root ).\n    lo_hdl->detach_commit( ).\n  ENDMETHOD.\nENDCLASS.",""]
);

Object.assign(DETAIL, {
"Shared Objects 개요 (영역·영역 인스턴스)": {
  lvl: "심화", pre: [],
  p: ["공유 객체 메모리 크기는 프로필 파라미터 abap/shared_objects_size_MB가 정해요. 공유 메모리에 둘 수 있는 객체의 클래스는 SHARED MEMORY ENABLED(Class Builder의 Shared-memory-enabled)로 정의해야 해요.", "영역은 영역 인스턴스의 틀이에요. 한 영역에서 이름이 다른 영역 인스턴스를 여러 개 만들 수 있고, 한 영역 인스턴스는 버전 ID로 구별되는 여러 영역 인스턴스 버전을 가질 수 있어요. 버전 관리가 없으면 버전은 하나뿐이에요.", "SHMA에서 영역을 정의하면 같은 이름의 전역 영역 클래스가 생성돼요. 그 인스턴스가 영역 핸들이고, 핸들의 ROOT 속성이 루트 객체를 가리켜요.", "같은 서버의 여러 프로그램이 자주 읽고 드물게 바꾸는 큰 데이터(예: 카탈로그, 설정)를 메모리에 한 번만 두고 싶을 때 써요."],
  g: [
    ["주요 용어", [
      ["영역 (area)", "SHMA에서 정의하는 틀. 이름이 곧 영역 클래스 이름이에요.", "ZCL_FLIGHT_AREA"],
      ["영역 루트 클래스", "루트 객체의 클래스. SHARED MEMORY ENABLED여야 해요.", "ZCL_FLIGHT_ROOT"],
      ["영역 인스턴스 / 버전", "공유 메모리에 실제로 만든 데이터 묶음과 그 버전", "inst_name = 'FLIGHTS'"],
      ["영역 핸들", "영역 클래스 인스턴스. 잠금을 걸고 영역 인스턴스 버전에 붙어요.", "lo_hdl->root"],
      ["영역 생성자 클래스", "IF_SHM_BUILD_INSTANCE를 구현해 영역을 자동으로 채워요.", ""]
    ], ["용어", "설명", "예"]],
    ["제약", [
      ["데이터 참조의 동적 타입", "실행 중에 만든 타입(RTTC)이면 저장할 수 없어요. DDIC 데이터 요소·테이블 타입 직접 참조는 돼요.", ""],
      ["메모리 부족", "CX_SHM_OUT_OF_MEMORY로 잡을 수 있어요.", ""],
      ["메모리 제한", "개별 영역 인스턴스에만 있고, 여러 인스턴스로 된 논리 영역 전체에는 없어요.", ""]
    ], ["항목", "내용", "비고"]]
  ],
  chk: [
    "abenshm_restrictions.htm에 '영역 인스턴스 수명을 사용자 세션 등에 묶을 수 없다'는 문장이 있는데, 고정 속성의 영역 바인딩(사용자 세션, 최상위 트랜잭션) 설명과 어긋나 보여요. 원문 맥락을 다시 확인해요."
  ],
  src: [
    "abenabap_shared_objects.htm",
    "abenshm_areas.htm",
    "abenshm_restrictions.htm"
  ]
},
"Shared Objects: 영역 속성 (SHMA)": {
  lvl: "심화", pre: [],
  g: [
    ["기본 속성 (개발자만, 바꾸면 영역 클래스 재생성)", [
      ["영역 이름", "영역 클래스 이름이기도 해서 시스템 전체에서 유일해요. CL_ 접두사를 권해요.", ""],
      ["영역 루트 클래스", "루트 객체의 전역 클래스. 핸들의 ROOT 속성 타입이 돼요.", ""],
      ["클라이언트 종속", "영역 인스턴스를 클라이언트별로 구별해요. 메서드에 CLIENT 파라미터가 생기고, CL_SHM_AREA=>ALL_CLIENTS로 전체를 지정할 수 있어요.", ""],
      ["자동 영역 생성", "읽을 때 인스턴스가 없으면 영역 생성자로 자동으로 만들어요.", ""],
      ["트랜잭션 영역", "DETACH_COMMIT 뒤 DB 커밋이 있어야 버전이 활성이 돼요.", ""]
    ], ["속성", "내용", "비고"]],
    ["고정 속성 (바꾸면 인스턴스가 모두 만료)", [
      ["영역 바인딩 - Application Server", "AS 인스턴스가 끝날 때까지 살아요. FREE_*/INVALIDATE_*에 AFFECT_SERVER 파라미터가 있어요.", ""],
      ["영역 바인딩 - User Session", "현재 사용자 세션의 마지막 ABAP 세션이 끝날 때까지", ""],
      ["영역 바인딩 - Top Level Transaction", "호출 순서의 첫 프로그램(ABAP 메모리)이 살아 있는 동안", ""],
      ["영역 인스턴스 버전 관리", "버전을 여러 개 둘지 정해요. 있으면 읽는 중에도 새 버전을 만들 수 있어요.", ""]
    ], ["속성", "내용", "비고"]],
    ["동적 속성 · 실행 의존 속성", [
      ["영역 생성자 클래스", "IF_SHM_BUILD_INSTANCE~BUILD를 구현한 클래스. 자동 생성이면 꼭 필요해요.", "동적"],
      ["밀어내기 종류 (displacement)", "메모리가 부족할 때 인스턴스를 밀어낼지와 방식", "동적"],
      ["영역 생성 종류 (build type)", "자동 생성 안 함 / 읽기 요청 때 / 읽기 요청과 무효화 때 / 서버 시작 관련", "실행 의존"],
      ["크기 제한", "영역 인스턴스 버전 최대 크기, 최대 버전 수", "실행 의존"],
      ["수명", "마지막 접근 뒤 유휴 시간, 갱신 시간, 만료 시간", "실행 의존"]
    ], ["속성", "내용", "구분"]]
  ],
  n: [
    "동적 속성을 바꿔도 지금 있는 버전은 영향을 받지 않고, 다음 변경 잠금부터 적용돼요.",
    "실행 의존 속성은 개발자 키 없이 관리자가 바꿀 수 있고, 클라이언트 종속 영역에서는 클라이언트별로 다르게 정할 수 있어요."
  ],
  src: [
    "abenshm_area_fixed_properties.htm",
    "abenshm_area_dynamic_properties.htm",
    "abenshm_area_runtime_properties.htm"
  ]
},
"Shared Objects: 영역 핸들·잠금·버전 상태": {
  lvl: "심화", pre: [],
  g: [
    ["붙기(attach) 메서드", [
      ["ATTACH_FOR_WRITE", "새 영역 인스턴스 버전을 만들고 쓰기 잠금을 걸어요. 이름을 안 주면 CL_SHM_AREA=>DEFAULT_INSTANCE예요.", "변경 잠금"],
      ["ATTACH_FOR_UPDATE", "활성 버전을 바꿔요. 버전 관리 영역이면 활성 버전을 복사한 새 버전을 만들어요.", "변경 잠금"],
      ["ATTACH_FOR_READ", "활성 버전에 읽기 잠금을 걸어요.", "읽기 잠금"],
      ["MULTI_ATTACH", "여러 영역 핸들을 한 번에 만들어요.", ""],
      ["DETACH", "읽기 잠금을 풀어요.", ""],
      ["DETACH_COMMIT / DETACH_ROLLBACK", "변경 잠금을 풀면서 변경을 확정 / 버려요.", ""]
    ], ["메서드", "하는 일", "잠금"]],
    ["잠금 규칙", [
      ["읽기 잠금", "한 내부 세션에서 한 영역 인스턴스에 최대 1개. 여러 세션이면 여러 개가 돼요.", ""],
      ["변경 잠금 (쓰기·갱신)", "AS 인스턴스에서 한 영역 인스턴스에 최대 1개. 배타적이에요.", ""],
      ["버전 없는 영역", "변경 잠금과 읽기 잠금이 동시에 걸릴 수 없어요.", ""],
      ["버전 있는 영역", "읽는 중에도 새 버전을 만들 수 있어요.", ""]
    ], ["항목", "규칙", "비고"]],
    ["버전 상태", [
      ["만드는 중 (under construction)", "변경 잠금이 걸린 버전", ""],
      ["활성 (active)", "마지막으로 DETACH_COMMIT된 버전. 새 읽기 잠금은 항상 여기에 걸려요.", ""],
      ["낡음 (obsolete)", "새 버전이 활성화될 때 읽는 중이던 이전 활성 버전. 기존 읽기만 계속돼요.", ""],
      ["만료 (expired)", "낡은 버전의 마지막 읽기 잠금이 풀리면 만료돼 가비지 컬렉터가 지워요.", ""]
    ], ["상태", "설명", "비고"]]
  ],
  n: [
    "읽기 잠금을 접근할 때마다 걸었다 풀면, 다음 접근 때는 다른 버전을 읽을 수 있어요.",
    "잠금을 걸 수 없으면 CX_SHM_ATTACH_ERROR의 하위 예외(CX_SHM_NO_ACTIVE_VERSION, CX_SHM_EXCLUSIVE_LOCK_ACTIVE 등)가 나요."
  ],
  chk: [
    "ATTACH 실패 시 하위 예외 클래스 이름 목록은 abenshm_area_class.htm 원문에서 다시 확인해요."
  ],
  src: [
    "abenshm_area_instance_access.htm",
    "abenshm_area_instance_locks.htm",
    "abenshm_area_instance_state.htm"
  ]
},
"Shared Objects: 루트 객체·객체 만들기": {
  lvl: "심화", pre: [],
  p: ["공유 객체는 클래스 인스턴스나 익명 데이터 객체라서 힙 참조로만 접근해요. 내부 세션에 그 버전에 붙은 영역 핸들이 있어야만 공유 객체를 쓸 수 있고, 잠금 종류가 쓰기 가능 여부를 정해요.", "DETACH_COMMIT으로 만들기를 끝낼 때는 영역 인스턴스 버전 안에서 바깥(내부 세션) 객체를 가리키는 참조가 없어야 해요.", "붙은 뒤에는 핸들의 ROOT 속성(또는 GET_ROOT 메서드)으로 루트 객체를 얻고, 거기서 다른 공유 객체를 따라가요."],
  g: [
    ["만들기와 메모리", [
      ["CREATE OBJECT oref AREA HANDLE hdl", "변경 잠금 핸들의 버전에 인스턴스를 만들어요. 클래스가 SHARED MEMORY ENABLED여야 해요.", ""],
      ["CREATE DATA dref AREA HANDLE hdl", "익명 데이터 객체를 버전 안에 만들어요.", ""],
      ["hdl->set_root( obj )", "루트 객체를 정해요. DETACH_COMMIT 전에 꼭 해요.", ""],
      ["CX_SHM_OUT_OF_MEMORY", "공유 객체 메모리가 abap/shared_objects_size_MB를 넘으면 나요. 만들기·바꾸기, DETACH_COMMIT, ATTACH_* 때 생길 수 있어요.", ""],
      ["ST02", "공유 메모리 사용량과 관련 프로필 파라미터를 보여줘요.", ""]
    ], ["모양", "설명", "비고"]]
  ],
  src: [
    "abenshm_objects.htm",
    "abenshm_objects_references.htm",
    "abenshm_objects_create_object.htm",
    "abenshm_objects_out_of_memory.htm"
  ]
},
"CL_SHM_AREA·영역 클래스 (ATTACH_FOR_READ ...)": {
  lvl: "심화", pre: [],
  p: ["클래스 계층: CL_ABAP_MEMORY_AREA가 맨 위이고, 그 아래에 공유 메모리용 CL_SHM_AREA와 현재 내부 세션용 CL_IMODE_AREA가 있어요. 생성된 영역 클래스는 CL_SHM_AREA의 하위 클래스예요.", "CL_IMODE_AREA는 현재 내부 세션을 하나의 영역 인스턴스 버전처럼 다루는 미리 정의된 영역 클래스예요. 내부 세션마다 하나뿐(싱글턴)이고 GET_IMODE_HANDLE로 얻어요."],
  g: [
    ["영역 클래스의 정적 메서드", [
      ["ATTACH_FOR_READ / WRITE / UPDATE", "영역 핸들 만들기와 잠금", ""],
      ["DETACH_AREA", "현재 내부 세션의 그 영역 핸들을 모두 떼어내요.", ""],
      ["INVALIDATE_INSTANCE / INVALIDATE_AREA", "활성 버전을 낡음 상태로 만들어요.", ""],
      ["FREE_INSTANCE / FREE_AREA", "버전을 지워요(잠금이 있으면 풀어요).", ""],
      ["GET_INSTANCE_INFOS", "영역 인스턴스 정보", ""],
      ["BUILD", "영역 생성자를 직접 불러요.", ""]
    ], ["메서드", "하는 일", "비고"]],
    ["CL_SHM_AREA 인스턴스 성분", [
      ["PROPERTIES", "영역 속성 구조(HAS_VERSIONS, CLIENT_DEPENDENT, LIFE_CONTEXT, MAX_VERSIONS ...)", ""],
      ["INST_NAME, CLIENT", "붙은 영역 인스턴스 이름과 클라이언트", ""],
      ["DETACH, DETACH_COMMIT, DETACH_ROLLBACK", "잠금 풀기", ""],
      ["GET_LOCK_KIND", "현재 잠금 종류", ""],
      ["GET_ROOT, SET_ROOT, ROOT", "루트 객체", ""],
      ["MULTI_ATTACH, DETACH_ALL_AREAS (정적)", "여러 영역 한꺼번에", ""]
    ], ["성분", "내용", "비고"]]
  ],
  n: [
    "나머지 옵션과 주의는 [[CL_SHM_AREA·영역 클래스 (ATTACH_FOR_READ ...), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenshm_classes.htm",
    "abenshm_cl_abap_memory_area.htm",
    "abenshm_cl_shm_area.htm",
    "abenshm_cl_imode_area.htm"
  ]
},
"IF_SHM_BUILD_INSTANCE (영역 생성자)": {
  lvl: "심화", pre: [],
  g: [
    ["BUILD 파라미터", [
      ["INST_NAME", "영역 인스턴스 이름. 기본값 CL_SHM_AREA=>DEFAULT_INSTANCE", ""],
      ["INVOCATION_MODE", "직접 호출은 INVOCATION_MODE_EXPLICIT, 자동 생성은 INVOCATION_MODE_AUTO_BUILD", ""],
      ["CX_SHM_BUILD_FAILED", "영역 생성자 실행 중 오류", ""]
    ], ["파라미터·예외", "설명", "비고"]]
  ],
  n: [
    "BUILD에는 클라이언트 파라미터가 없어요. 호출한 현재 클라이언트에 만들어요.",
    "자동 생성일 때는 별도 ABAP 세션에서 실행되므로, 호출한 프로그램의 데이터를 쓸 수 없어요."
  ],
  src: [
    "abenshm_area_constructor_class.htm"
  ]
}
});
