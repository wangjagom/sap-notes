// ===== 원본 전체 묶음 10: 테스트·검사·동적 프로그램 개발 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["체크포인트 (ASSERT, BREAK-POINT, LOG-POINT, SAAB)", "abencheckpoints.htm", "test", 0, "실행 중 프로그램 상태를 확인하는 지점이에요. 조건이 있는 체크포인트는 ASSERT, 조건 없는 것은 BREAK-POINT와 LOG-POINT예요. ID를 붙여 체크포인트 그룹(SAAB)에 넣으면 시스템·사용자별로 켜고 끌 수 있어요.", "ASSERT ID zflight_check CONDITION lines( lt_flight ) > 0.\nBREAK-POINT ID zflight_check.\nLOG-POINT ID zflight_check FIELDS ls_flight-carrid ls_flight-connid.", ""],
["CL_ABAP_RUNTIME (실행 시간 측정 객체)", "abencl_abap_runtime.htm", "test", 0, "GET RUN TIME과 같은 측정을 객체로 해요. CREATE_HR_TIMER(정밀), CREATE_LR_TIMER(덜 정밀)로 타이머를 만들고 GET_RUNTIME을 불러요. 여러 측정을 동시에, 정밀도를 달리해서 할 수 있어요.", "FINAL(lo_timer) = cl_abap_runtime=>create_hr_timer( ).\nFINAL(lv_t1) = lo_timer->get_runtime( ).\nSELECT * FROM sflight INTO TABLE @DATA(lt_flight).\nFINAL(lv_t2) = lo_timer->get_runtime( ).\nFINAL(lv_microsec) = lv_t2 - lv_t1.", ""],
["ABAP Unit (단위 테스트)", "abenabap_unit.htm", "test", 0, "ABAP에 들어 있는 단위 테스트 프레임워크예요. 지역 테스트 클래스(FOR TESTING)의 테스트 메서드가 운영 코드를 부르고 CL_ABAP_UNIT_ASSERT로 결과를 검사해요. 테스트 코드는 운영 시스템에서 생성되지 않아요.", "CLASS ltc_calc DEFINITION FOR TESTING\n  RISK LEVEL HARMLESS DURATION SHORT.\n  PRIVATE SECTION.\n    DATA mo_cut TYPE REF TO lcl_calc.   \" 테스트 대상(code under test)\n    METHODS setup.\n    METHODS add_two_numbers FOR TESTING.\nENDCLASS.\n\nCLASS ltc_calc IMPLEMENTATION.\n  METHOD setup.\n    mo_cut = NEW #( ).\n  ENDMETHOD.\n  METHOD add_two_numbers.\n    cl_abap_unit_assert=>assert_equals( act = mo_cut->add( iv_a = 2 iv_b = 3 )\n                                        exp = 5 ).\n  ENDMETHOD.\nENDCLASS.", ""],
["CLASS ... FOR TESTING (테스트 클래스)", "abapclass_for_testing.htm", "test", 0, "ABAP Unit용 클래스를 정의해요. 테스트 메서드를 담는 테스트 클래스, 테스트 더블, 테스트 도우미로 써요. 운영 코드에서는 부를 수 없고 운영 시스템에서 생성되지 않으며 코드 커버리지에도 세지 않아요.", "CLASS ltc_flight DEFINITION FOR TESTING\n  RISK LEVEL HARMLESS\n  DURATION SHORT.\n  PRIVATE SECTION.\n    CLASS-METHODS class_setup.\n    METHODS setup.\n    METHODS teardown.\n    METHODS read_lh FOR TESTING.\nENDCLASS.", ""],
["INTERFACES ... PARTIALLY IMPLEMENTED", "abapinterfaces_partially.htm", "test", 0, "테스트 클래스에서만 쓰는 추가어예요. 인터페이스의 필수 메서드를 모두 구현하지 않아도 문법 오류·경고가 나지 않게 해요. 테스트 더블에서 필요한 메서드만 구현할 때 써요.", "CLASS ltd_flight_db DEFINITION FOR TESTING.\n  PUBLIC SECTION.\n    INTERFACES lif_flight_db PARTIALLY IMPLEMENTED.\nENDCLASS.\n\nCLASS ltd_flight_db IMPLEMENTATION.\n  METHOD lif_flight_db~read.        \" 테스트에 필요한 것만\n    rt_flight = VALUE #( ( carrid = 'LH' connid = '0400' ) ).\n  ENDMETHOD.\nENDCLASS.", ""],
["테스트 심 (TEST-SEAM 활용 예)", "abentest_seams.htm", "test", 0, "운영 코드의 일부를 TEST-SEAM으로 표시하고, 테스트 클래스에서 TEST-INJECTION으로 그 부분을 테스트용 코드로 바꿔요. 운영에서는 원래 코드가 그대로 실행돼요. 주로 단위 테스트하기 어려운 옛 코드에 써요.", "\" 운영 코드\nTEST-SEAM auth_seam.\n  AUTHORITY-CHECK OBJECT 'S_CARRID'\n    ID 'CARRID' FIELD iv_carrid\n    ID 'ACTVT'  FIELD '03'.\nEND-TEST-SEAM.\nrv_ok = xsdbool( sy-subrc = 0 ).\n\n\" 테스트 메서드 안\nTEST-INJECTION auth_seam.\n  sy-subrc = 0.\nEND-TEST-INJECTION.", ""],
["테스트 관계 (\"! @testing)", "abentest_relations.htm", "test", 0, "테스트 클래스나 테스트 메서드 선언 앞에 \"! @testing 이름을 달아 다른 저장소 객체와 연결해요. 그러면 ADT에서 그 객체의 테스트로 보여 주고 실행할 수 있어요. 스스로 테스트 클래스를 가질 수 없는 객체(CDS 엔티티 등)에 써요.", "\"! @testing demo_cds_scarr\n\"! @testing FUNC:z_flight_count\nCLASS ltc_cds DEFINITION FOR TESTING\n  RISK LEVEL HARMLESS DURATION SHORT.\n  PRIVATE SECTION.\n    \"! @testing cl_flight_api\n    METHODS read FOR TESTING.\nENDCLASS.", ""],
["내부용 테스트 문장 (TRACE-ENTRY, SYNTAX-TRACE, VERIFICATION-MESSAGE)", "abentests_internal.htm", "test", 0, "SAP 내부용 문장이에요. 애플리케이션 프로그램에서 쓰면 안 돼요. 시스템 트레이스 쓰기, 문법 검사 트레이스, 검증 메시지 보내기를 해요.", "\" 내부용이에요. 애플리케이션에서는 쓰지 않아요\nTRACE-ENTRY lv_text.          \" ST01 시스템 트레이스(General kernel)\nSYNTAX-TRACE ON OPTION CODING.\nSYNTAX-TRACE OFF.", ""],
["동적 프로그램 개발 (소스·텍스트 요소·화면 만들기)", "abenabap_language_dynamic.htm", "test", 0, "실행 중에 ABAP 소스, 텍스트 요소, 화면을 만들고 고치는 기능이에요. 애플리케이션에서 쓸 수 있는 것은 GENERATE SUBROUTINE POOL, READ REPORT, SYNTAX-CHECK, INSERT REPORT, READ TEXTPOOL, INSERT TEXTPOOL뿐이고, 화면용 문장은 모두 내부용이에요.", "DATA lt_src TYPE STANDARD TABLE OF string WITH EMPTY KEY.\nlt_src = VALUE #( ( `PROGRAM.` )\n                  ( `FORM run.` )\n                  ( `  MESSAGE 'generated' TYPE 'I'.` )\n                  ( `ENDFORM.` ) ).\nGENERATE SUBROUTINE POOL lt_src NAME DATA(lv_prog)\n         MESSAGE DATA(lv_msg) LINE DATA(lv_line).\nIF sy-subrc = 0.\n  PERFORM run IN PROGRAM (lv_prog).\nENDIF.", ""],
["GENERATE SUBROUTINE POOL, error_handling", "abapgenerate_subr_error_handling.htm", "test", 0, "GENERATE SUBROUTINE POOL의 문법 오류·생성 오류를 분석하는 추가어예요. 첫 오류의 메시지, 인클루드 이름, 줄, 단어, 위치, TRMSG 키, 실행 오류 ID를 받아요. 성공하면 대상 변수는 바뀌지 않아요.", "GENERATE SUBROUTINE POOL lt_src NAME DATA(lv_prog)\n         MESSAGE      DATA(lv_msg)\n         INCLUDE      DATA(lv_incl)\n         LINE         DATA(lv_line)\n         WORD         DATA(lv_word)\n         OFFSET       DATA(lv_off)\n         MESSAGE-ID   DATA(ls_mid)\n         SHORTDUMP-ID DATA(lv_dump).\nCASE sy-subrc.\n  WHEN 4. \" 문법 오류: lv_msg, lv_line\n  WHEN 8. \" 생성 오류: lv_dump\nENDCASE.", ""],
["내부용 소스 코드 문장 (GENERATE REPORT, LOAD REPORT, DELETE REPORT, SYNTAX-CHECK FOR PROGRAM)", "abengeneric_internal.htm", "test", 0, "SAP 내부 도구용 문장이에요. 애플리케이션 프로그램에서 쓰면 안 돼요. 저장된 프로그램을 검사·생성·삭제하고 생성된 load를 분석해요.", "\" 내부용이에요. 참고로만 보세요\nGENERATE REPORT lv_prog MESSAGE lv_msg LINE lv_line WORD lv_word.\nLOAD REPORT lv_prog PART 'HEAD' INTO lt_head.\nDELETE REPORT lv_prog.", ""],
["SCAN (내부용, ABAP 소스 토큰 분해)", "abapscan.htm", "test", 0, "ABAP 소스를 ABAP 스캐너 규칙대로 토큰과 문장으로 나눠 인터널 테이블에 담는 내부용 문장이에요. 애플리케이션 프로그램에서 쓰면 안 돼요. 도구를 만들 때는 공개 API를 써요.", "\" 내부용이에요. 참고로만 보세요\nSCAN ABAP-SOURCE lt_src\n     TOKENS     INTO lt_tokens       \" 구조 STOKES\n     STATEMENTS INTO lt_statements   \" 구조 SSTMNT\n     WITH ANALYSIS.", ""],
["DELETE TEXTPOOL (내부용)", "abapdelete_textpool.htm", "test", 0, "프로그램 prog의 텍스트 요소를 지정한 언어 lg에서 지우는 내부용 문장이에요. lg에 '*'를 주면 모든 언어를 지워요. 애플리케이션 프로그램에서 쓰면 안 돼요.", "\" 내부용이에요. 참고로만 보세요\nDELETE TEXTPOOL lv_prog LANGUAGE 'E'.\nDELETE TEXTPOOL lv_prog LANGUAGE '*' STATE 'I'.", ""],
["내부용 화면 문장 (EXPORT/IMPORT/DELETE/GENERATE DYNPRO, SYNTAX-CHECK FOR DYNPRO)", "abengeneric_dynpro_internal.htm", "test", 0, "화면(dynpro)을 프로그램으로 만들고 고치는 내부용 문장이에요. 애플리케이션 프로그램에서 쓰면 안 돼요. 화면 정보는 머리(D020S), 필드 목록(D021S), 흐름 로직(D022S), matchcode 정보(D023S) 네 부분으로 다뤄요.", "\" 내부용이에요. 참고로만 보세요\nDATA ls_head  TYPE d020s.\nDATA lt_field TYPE STANDARD TABLE OF d021s.\nDATA lt_flow  TYPE STANDARD TABLE OF d022s.\nDATA lt_mc    TYPE STANDARD TABLE OF d023s.\nDATA: BEGIN OF ls_id,\n        prog TYPE progname VALUE 'ZDEMO',\n        dynr TYPE sydynnr  VALUE '0100',\n      END OF ls_id.\nIMPORT DYNPRO ls_head lt_field lt_flow lt_mc ID ls_id.", ""]
);

Object.assign(DETAIL, {
"체크포인트 (ASSERT, BREAK-POINT, LOG-POINT, SAAB)": {
 "src": [
  "abenabap_tests.htm",
  "abenprogram_editing.htm"
 ],
 "g": [
  [
   "체크포인트",
   [
    [
     "ASSERT",
     "조건이 거짓이면 반응해요(그룹 없으면 실행 오류).",
     "ASSERT lv_count >= 0."
    ],
    [
     "BREAK-POINT",
     "디버거를 띄워요.",
     "BREAK-POINT ID zgrp."
    ],
    [
     "LOG-POINT",
     "로그를 남겨요(그룹 필요).",
     "LOG-POINT ID zgrp SUBKEY lv_key."
    ]
   ],
   [
    "문장",
    "하는 일",
    "예"
   ]
  ],
  [
   "운영 프로그램에 남겨도 되는 것",
   [
    [
     "ASSERT",
     "흐름을 막지 않으니 남겨도 돼요.",
     ""
    ],
    [
     "BREAK-POINT ID ...",
     "그룹으로 꺼 둘 수 있어서 남겨도 돼요.",
     ""
    ],
    [
     "BREAK-POINT (ID 없음)",
     "운영에 남기면 안 돼요.",
     ""
    ]
   ],
   [
    "문장",
    "운영 프로그램",
    "참고"
   ]
  ]
 ],
 "n": [
  "체크포인트 그룹은 SAAB에서 만들고 켜요. 바깥에서 건 브레이크포인트도 그룹에 넣어 관리할 수 있어요.",
  "각 문장은 [[ASSERT]], [[BREAK-POINT]], [[LOG-POINT]]를 봐요."
 ]
},
"CL_ABAP_RUNTIME (실행 시간 측정 객체)": {
 "src": [
  "abenabap_runtime_measurements.htm"
 ],
 "g": [
  [
   "메서드",
   [
    [
     "CREATE_HR_TIMER",
     "높은 정밀도 타이머 객체를 만들어요.",
     "cl_abap_runtime=>create_hr_timer( )"
    ],
    [
     "CREATE_LR_TIMER",
     "낮은 정밀도 타이머 객체를 만들어요.",
     ""
    ],
    [
     "GET_RUNTIME",
     "GET RUN TIME처럼 측정값을 돌려줘요. 두 값의 차이가 걸린 시간이에요.",
     "lo->get_runtime( )"
    ]
   ]
  ]
 ],
 "n": [
  "GET_RUNTIME은 GET RUN TIME보다 약 2마이크로초 느려요. 아주 짧은 구간을 잴 때는 문장 쪽이 나아요.",
  "문장 방식은 [[GET RUN TIME]], [[SET RUN TIME CLOCK]], [[SET RUN TIME ANALYZER]]를 봐요."
 ]
},
"ABAP Unit (단위 테스트)": {
 "p": [
  "단일 테스트는 해당 도구(편집기)에서 바로 실행해요: ADT에서 Ctrl+Shift+F10, SE80에서 '테스트 > 단위 테스트(Ctrl+Shift+F10)'. 여러 프로그램을 한꺼번에 돌릴 때는 ABAP Unit Browser나 ABAP Test Cockpit(ATC)을 써요. Coverage Analyzer와 연결돼 테스트 커버리지도 재요.",
  "테스트 클래스는 클래스 풀·함수 그룹에서는 전용 테스트 인클루드(클래스 풀의 Local Test Classes, CCAU)에 두고, 다른 프로그램에서는 맨 끝에 둬요.",
  "실행 순서: class_setup(한 번) → [setup → 테스트 메서드 → teardown]을 테스트 메서드마다 → class_teardown(한 번)이에요."
 ],
 "g": [
  [
   "언어 요소",
   [
    [
     "CLASS ... FOR TESTING",
     "테스트 클래스를 정의해요. RISK LEVEL, DURATION으로 속성을 줘요.",
     "CLASS ltc DEFINITION FOR TESTING."
    ],
    [
     "METHODS ... FOR TESTING",
     "테스트 메서드를 정의해요. 파라미터가 없어요.",
     "METHODS t1 FOR TESTING."
    ],
    [
     "INTERFACES ... PARTIALLY IMPLEMENTED",
     "테스트 더블에서 인터페이스 메서드 일부만 구현해요.",
     ""
    ],
    [
     "TEST-SEAM / TEST-INJECTION",
     "운영 코드 일부를 테스트 때만 다른 코드로 바꿔요.",
     ""
    ],
    [
     "\"! @testing",
     "테스트 클래스를 다른 저장소 객체와 연결해요(테스트 관계).",
     "\"! @testing cl_flight"
    ]
   ],
   [
    "요소",
    "하는 일",
    "예"
   ]
  ],
  [
   "CL_ABAP_UNIT_ASSERT 대표 메서드",
   [
    [
     "assert_equals",
     "act와 exp가 같은지 봐요.",
     "assert_equals( act = lv exp = 5 )"
    ],
    [
     "assert_true / assert_false",
     "abap_bool 값을 확인해요.",
     ""
    ],
    [
     "assert_initial / assert_not_initial",
     "초기값인지 봐요.",
     ""
    ],
    [
     "assert_bound / assert_not_bound",
     "참조가 연결됐는지 봐요.",
     ""
    ],
    [
     "fail",
     "조건 없이 실패로 기록해요.",
     "cl_abap_unit_assert=>fail( msg = 'no exception' )."
    ]
   ],
   [
    "메서드",
    "하는 일",
    "예"
   ]
  ]
 ],
 "n": [
  "테스트에 필요한 것(테스트 더블, 도우미 클래스)은 모두 테스트 클래스로 만들어요. 그래야 운영 시스템에 생성되지 않고 운영 코드가 부를 수 없어요.",
  "테스트 메서드에서 부른 운영 코드가 LEAVE PROGRAM, LEAVE TO TRANSACTION, AND RETURN 없는 SUBMIT으로 빠져나가면 안 돼요.",
  "CL_ABAP_TESTDOUBLE(ABAP Test Double Framework)로 테스트 더블을 쉽게 만들고, 테스트 클래스 안에서는 ABAP SQL 대체 서비스로 DB 접근을 다른 테이블로 돌릴 수 있어요.",
  "CL_ABAP_UNIT_ASSERT의 메서드 목록은 원문 밖(SAP Help의 ABAP Unit)에 있어요.",
  "자세한 문법은 [[CLASS ... FOR TESTING (테스트 클래스)]], [[METHODS, FOR TESTING]], [[테스트 심 (TEST-SEAM 활용 예)]]을 봐요."
 ],
 "chk": [
  "CL_ABAP_UNIT_ASSERT 메서드 이름과 파라미터(msg, level, quit)는 이 묶음 원문에 없어요. 서버의 클래스(SE24)에서 확인해요."
 ]
},
"CLASS ... FOR TESTING (테스트 클래스)": {
 "g": [
  [
   "추가어",
   [
    [
     "RISK LEVEL CRITICAL",
     "시스템 설정이나 Customizing을 바꿔요. 기본값이에요.",
     ""
    ],
    [
     "RISK LEVEL DANGEROUS",
     "영구 데이터(DB)를 바꿔요.",
     ""
    ],
    [
     "RISK LEVEL HARMLESS",
     "시스템 설정도 영구 데이터도 바꾸지 않아요.",
     ""
    ],
    [
     "DURATION SHORT",
     "몇 초 안의 짧은 실행을 예상해요.",
     ""
    ],
    [
     "DURATION MEDIUM",
     "1분 정도를 예상해요.",
     ""
    ],
    [
     "DURATION LONG",
     "1분이 넘는 실행을 예상해요.",
     ""
    ]
   ],
   [
    "추가어",
    "뜻",
    "참고"
   ]
  ],
  [
   "fixture 메서드 (private, 이름 고정)",
   [
    [
     "class_setup (정적)",
     "클래스의 모든 테스트 전에 한 번 실행해요.",
     ""
    ],
    [
     "setup (인스턴스)",
     "테스트 메서드 하나하나 전에 실행해요.",
     ""
    ],
    [
     "teardown (인스턴스)",
     "테스트 메서드 하나하나 뒤에 실행해요.",
     ""
    ],
    [
     "class_teardown (정적)",
     "모든 테스트 뒤에 한 번 실행해요.",
     ""
    ]
   ],
   [
    "메서드",
    "실행 시점",
    "참고"
   ]
  ]
 ],
 "n": [
  "테스트 클래스의 하위 클래스도 FOR TESTING이어야 해요. 유일한 예외는 운영 클래스가 테스트 클래스를 friend로 지정하는 것이에요(private 성분 테스트용).",
  "SAUNIT_CLIENT_SETUP에 정한 위험 수준보다 높은 테스트는 실행되지 않아요. DURATION마다 상한 시간도 거기서 정해요. 상한을 넘을 때의 동작은 실행 모드와 런타임 감시 설정에 따라 달라요.",
  "DURATION은 상한이 아니라 실제 예상 시간으로 정해요.",
  "운영 시스템에서 생성 여부는 프로필 파라미터 abap/test_generation이 정해요.",
  "fixture 메서드에는 FOR TESTING을 붙이지 않아요. 전역 테스트 클래스는 테스트 관계로 대상 코드를 꼭 정해야 해요.",
  "RISK LEVEL, DURATION은 옛 테스트 클래스 의사 주석을 대신해요."
 ]
},
"INTERFACES ... PARTIALLY IMPLEMENTED": {
 "g": [
  [
   "규칙",
   [
    [
     "위치",
     "INTERFACES intf 바로 뒤, 속성·메서드를 나열하는 다른 추가어보다 앞에 써요.",
     "INTERFACES lif PARTIALLY IMPLEMENTED."
    ],
    [
     "구현 안 한 메서드를 부르면",
     "CX_SY_DYN_CALL_ILLEGAL_METHOD 예외가 나요.",
     ""
    ],
    [
     "쓸 수 있는 곳",
     "FOR TESTING 클래스만이에요.",
     ""
    ]
   ]
  ]
 ],
 "n": [
  "이 추가어가 없으면 쓰지 않는 메서드도 빈 구현으로 만들고 확장 검사 경고를 프라그마로 숨겨야 해요."
 ]
},
"테스트 심 (TEST-SEAM 활용 예)": {
 "src": [
  "abapend-test-seam.htm",
  "abapend-test-injection.htm"
 ],
 "g": [
  [
   "대표 쓰임",
   [
    [
     "권한 검사",
     "AUTHORITY-CHECK를 sy-subrc = 0 대입으로 바꿔 사용자 권한과 상관없이 테스트해요.",
     "sy-subrc = 0."
    ],
    [
     "DB 읽기",
     "SELECT를 VALUE #( ... )로 만든 테스트 데이터로 바꿔요.",
     "lt_flight = VALUE #( ( carrid = 'LH' ) )."
    ],
    [
     "DB 쓰기",
     "MODIFY 대신 넘길 값을 기대값과 비교해요. 운영 DB를 바꾸지 않아요.",
     "cl_abap_unit_assert=>assert_equals( ... )."
    ],
    [
     "객체 만들기",
     "NEW #( ) 대신 테스트 더블을 만들어 넣어요.",
     "mo_db = NEW ltd_db( )."
    ]
   ],
   [
    "상황",
    "바꾸는 방법",
    "주입 코드 예"
   ]
  ],
  [
   "성질",
   [
    [
     "운영 실행",
     "주입이 없어 원래 코드가 돌아요.",
     ""
    ],
    [
     "여러 개",
     "프로그램에 테스트 심이 여럿, 한 심에 주입이 여럿 있을 수 있어요. 같은 심에 다시 주입하면 마지막 것이 쓰여요.",
     ""
    ],
    [
     "주입 위치",
     "테스트 인클루드에 정의된 테스트 클래스 안에서만 만들어요. 테스트 메서드나 setup이 실행될 때 주입돼요.",
     ""
    ],
    [
     "심 위치",
     "테스트 인클루드를 가진 마스터 프로그램의 모든 실행 단위(지역 클래스 메서드, 서브루틴 포함)",
     ""
    ]
   ],
   [
    "항목",
    "설명",
    "참고"
   ]
  ]
 ],
 "n": [
  "새 프로그램은 관심사를 나눠(의존성 주입 등) 테스트 심이 필요 없게 만들어요.",
  "문법은 [[TEST-SEAM]], [[TEST-INJECTION]]을 봐요. 예제 클래스 CL_AU_SAMPLE_TEST_SEAMS(패키지 SABP_UNIT_SAMPLE)가 있어요."
 ]
},
"테스트 관계 (\"! @testing)": {
 "g": [
  [
   "kind 지정",
   [
    [
     "FUNC:",
     "함수 그룹 안의 함수 모듈",
     "FUNC:z_flight_count"
    ],
    [
     "FUGR:",
     "함수 그룹",
     "FUGR:zflight"
    ],
    [
     "XSLT:",
     "XSLT 프로그램, Simple Transformation",
     "XSLT:z_flight_st"
    ],
    [
     "(없음)",
     "전역 클래스, CDS 엔티티 등은 이름만 써요. kind를 쓰면 안 돼요.",
     "cl_flight_api"
    ]
   ],
   [
    "kind",
    "대상",
    "예"
   ]
  ]
 ],
 "n": [
  "이름은 대소문자를 가리지 않아요. 한 클래스·메서드에 여러 관계를 달 수 있어요. 테스트 클래스가 있는 자기 프로그램은 지정할 수 없어요.",
  "ABAP Doc 주석보다는 주석 모양의 표시(annotation)로 생각해요.",
  "SAP GUI ABAP Workbench에서 바로 단위 테스트를 돌릴 때는 테스트 관계를 보지 않아요."
 ]
},
"내부용 테스트 문장 (TRACE-ENTRY, SYNTAX-TRACE, VERIFICATION-MESSAGE)": {
 "src": [
  "abaptrace-entry.htm",
  "abapsyntax-trace.htm",
  "abapverification-message.htm"
 ],
 "g": [
  [
   "문장",
   [
    [
     "TRACE-ENTRY text",
     "ST01에서 General kernel 트레이스를 켰을 때 평평한 글자 text를 시스템 트레이스에 써요.",
     ""
    ],
    [
     "SYNTAX-TRACE ON",
     "실행 때는 효과가 없어요. 테스트 환경에서 문법 검사·생성을 할 때 트레이스를 켜요.",
     ""
    ],
    [
     "SYNTAX-TRACE ON OPTION CODING",
     "처리한 프로그램 줄만 트레이스해요.",
     ""
    ],
    [
     "... OPTION CLASS / CLASS-CODING",
     "클래스 로딩 관련 작업도 트레이스해요. CLASS-CODING은 줄로 제한해요.",
     ""
    ],
    [
     "... OPTION EXPAND",
     "지금은 무시돼요.",
     ""
    ],
    [
     "... OPTION SYNCPOINTS",
     "미리 컴파일된 헤더를 쓸 때 늦춰 생성하는 선언 단위(전역 클래스·인터페이스·타입 그룹)와 동기화 지점을 기록해요.",
     ""
    ],
    [
     "SYNTAX-TRACE OFF",
     "트레이스를 꺼요.",
     ""
    ],
    [
     "VERIFICATION-MESSAGE id mess",
     "SVER의 검증 프로그램에서 검증 API로 메시지를 보내요. id는 6자리까지예요.",
     ""
    ]
   ],
   [
    "문장",
    "하는 일",
    "참고"
   ]
  ],
  [
   "VERIFICATION-MESSAGE 추가어",
   [
    [
     "PRIORITY prio",
     "1 심각한 오류, 2 오류, 3 경고, 4 알림, 5 정보예요. CL_VERI_GENERAL 상수도 돼요.",
     ""
    ],
    [
     "RESPONSIBLE user",
     "메일로 받을 사용자예요. 없으면 검증 프로그램 작성자예요.",
     ""
    ],
    [
     "MAIL mail",
     "옛 추가어(메시지 템플릿)예요.",
     ""
    ],
    [
     "OBJECT type name",
     "TADIR 객체를 지정해 로그에서 이동할 수 있게 해요. 그러면 TADIR 담당자에게 보내요.",
     ""
    ]
   ],
   [
    "추가어",
    "뜻",
    "참고"
   ]
  ]
 ]
},
"동적 프로그램 개발 (소스·텍스트 요소·화면 만들기)": {
 "src": [
  "abenabap_generic_program.htm",
  "abentextpool.htm",
  "abenabap_generic_dynpro.htm"
 ],
 "p": [
  "이 방법은 강력하지만 손이 많이 가고 만든 프로그램을 관리하기 어려워요. 먼저 다른 동적 기법을 써요: 제네릭 타입, 크기가 정해지지 않은 데이터(인터널 테이블, 문자열), 필드 심볼과 참조 변수, RTTC로 타입 만들기, CREATE DATA, 괄호 안 동적 토큰.",
  "이 문장들은 권한 검사를 하지 않아요. 직접 AUTHORITY-CHECK로 검사하고, ABAP 편집기와 같은 검사는 함수 모듈 RS_ACCESS_PERMISSION, 저장소 객체를 바꿀 수 있는지는 TR_SYS_PARAMS(함수 그룹 STR9)로 확인해요."
 ],
 "g": [
  [
   "구분",
   [
    [
     "ABAP 소스",
     "GENERATE SUBROUTINE POOL, READ REPORT, SYNTAX-CHECK, INSERT REPORT는 애플리케이션용이에요. 일부 추가어와 GENERATE REPORT, LOAD REPORT, DELETE REPORT, SCAN, SYNTAX-CHECK FOR PROGRAM은 내부용이에요.",
     ""
    ],
    [
     "텍스트 요소",
     "READ TEXTPOOL, INSERT TEXTPOOL은 애플리케이션용, DELETE TEXTPOOL과 STATE 추가어는 내부용이에요.",
     ""
    ],
    [
     "화면 (dynpro)",
     "EXPORT/IMPORT/DELETE/GENERATE DYNPRO, SYNTAX-CHECK FOR DYNPRO는 모두 내부용이에요.",
     ""
    ]
   ],
   [
    "대상",
    "문장",
    "참고"
   ]
  ]
 ],
 "n": [
  "보안: 바깥에서 들어온 내용을 동적 문장에 넣으면 큰 위험이에요. CL_ABAP_DYN_PRG나 [[escape( )]]로 검사·이스케이프해요([[보안: ABAP 명령 인젝션 (프로그램 생성)]]).",
  "SAP GUI에서 소스를 보여 주고 고치게 하려면 CL_GUI_SOURCEEDIT(ABAP Editor 컨트롤)를 써요.",
  "가이드라인은 [[가이드라인: 동적 프로그래밍]]을 봐요."
 ]
},
"GENERATE SUBROUTINE POOL, error_handling": {
 "src": [
  "abapgenerate_subr_pool_internal.htm"
 ],
 "g": [
  [
   "추가어",
   [
    [
     "MESSAGE mess",
     "첫 문법 오류(또는 생성 오류)의 메시지예요. 인라인 선언이면 string이에요.",
     ""
    ],
    [
     "INCLUDE incl",
     "첫 오류가 있는 인클루드 이름이에요. 오류가 itab 소스에 있으면 %_로 시작하는 내부 이름이에요. 인라인 선언이면 PROGNAME이에요.",
     ""
    ],
    [
     "LINE lin",
     "첫 오류의 줄 번호(그 오류가 있는 소스 기준)예요. i 타입이에요.",
     ""
    ],
    [
     "WORD wrd",
     "오류가 난 첫 토큰이에요. string이에요.",
     ""
    ],
    [
     "OFFSET off",
     "줄 안에서 그 토큰의 위치예요. i 타입이에요.",
     ""
    ],
    [
     "MESSAGE-ID mid",
     "TRMSG에 저장된 오류 메시지 키예요. DDIC 타입 TRMSG_KEY(SPRAS 1, KEYWORD 20, MSGNUMBER 3)예요.",
     ""
    ],
    [
     "SHORTDUMP-ID sid",
     "알려진 문법 오류는 없는데 생성 중 예외가 나면 실행 오류 ID를 받아요. string이에요.",
     ""
    ],
    [
     "TRACE-FILE trf (내부용)",
     "트레이스를 파일 trf에 저장하고 트레이스 모드를 켜요.",
     ""
    ]
   ],
   [
    "추가어",
    "받는 값",
    "참고"
   ]
  ]
 ],
 "n": [
  "생성 중 예외는 프로그램을 끝내지 않지만, 내부에서 처리된 실행 오류라도 DB 롤백이 일어나고 덤프가 저장돼요. 실행 오류 ID와 글은 SNAPT(ERRID)에 있어요.",
  "TRMSG의 MSGNUMBER는 길이 4이고 넷째 자리가 여러 줄 메시지의 몇 번째 부분인지 나타내요. 전부 읽으려면 WHERE에 LIKE와 %를 써요.",
  "문장 자체는 [[GENERATE SUBROUTINE POOL]]을 봐요."
 ]
},
"내부용 소스 코드 문장 (GENERATE REPORT, LOAD REPORT, DELETE REPORT, SYNTAX-CHECK FOR PROGRAM)": {
 "src": [
  "abapsyntax-check_for_program.htm",
  "abapgenerate_report.htm",
  "abapload.htm",
  "abapdelete_report.htm"
 ],
 "g": [
  [
   "문장",
   [
    [
     "SYNTAX-CHECK FOR PROGRAM prog MESSAGE mess LINE lin WORD wrd",
     "저장된 프로그램 prog를 그 속성으로 검사해요. 없으면 sy-subrc 8이에요. REPLACING itab(SREPTAB)으로 인클루드를 다른 소스로 바꿔 검사할 수 있어요.",
     ""
    ],
    [
     "GENERATE REPORT prog",
     "prog를 지금 work process에서 생성해요. 실행 프로그램이면 셀렉션 화면도 만들어요. Switch Framework의 현재 스위치 설정을 써요.",
     ""
    ],
    [
     "LOAD REPORT prog PART part INTO itab",
     "생성된 load의 일부(HEAD, DATA, SYMB, CONT, LITL ... 40여 가지)를 분석용으로 인터널 테이블에 읽어요.",
     ""
    ],
    [
     "DELETE REPORT prog",
     "소스, 속성, 텍스트 요소, 생성된 load를 지워요. TADIR 항목, 패키지 연결, 문서, 변형은 남아요.",
     "완전 삭제는 RS_DELETE_PROGRAM"
    ]
   ],
   [
    "문장",
    "하는 일",
    "참고"
   ]
  ],
  [
   "GENERATE REPORT sy-subrc와 추가어",
   [
    [
     "0 / 4 / 8 / 16",
     "성공 / 문법 오류 / 생성 오류 / 셀렉션 화면 생성 오류예요. 8, 16에서 실행 오류가 나면 DB 롤백해요.",
     ""
    ],
    [
     "MESSAGE, INCLUDE, LINE, WORD, OFFSET, MESSAGE-ID, SHORTDUMP-ID",
     "GENERATE SUBROUTINE POOL의 오류 분석과 같아요.",
     ""
    ],
    [
     "TRACE-FILE, DIRECTORY ENTRY (TRDIR)",
     "트레이스 파일, 검사에 쓸 프로그램 속성이에요.",
     ""
    ],
    [
     "WITHOUT SELECTION-SCREEN",
     "셀렉션 화면을 만들지 않아요.",
     ""
    ],
    [
     "WITH PRECOMPILED HEADERS",
     "미리 컴파일된 헤더도 다시 만들어요. 곧바로 COMMIT WORK·ROLLBACK WORK로 DB 잠금을 풀어야 해요.",
     ""
    ],
    [
     "WITH TEST CODE",
     "abap/test_generation과 상관없이 테스트 클래스도 생성해요.",
     ""
    ]
   ],
   [
    "값·추가어",
    "뜻",
    "참고"
   ]
  ],
  [
   "LOAD REPORT / DELETE REPORT sy-subrc",
   [
    [
     "LOAD REPORT 0 / 4 / 8",
     "load가 있고 최신이라 읽었음 / load가 없음 / load가 최신이 아님(드물게 손상)이에요.",
     ""
    ],
    [
     "LOAD REPORT 예외",
     "잘못된 PART: LOAD_REPORT_PART_NOT_FOUND, 표가 작음: LOAD_REPORT_TABLE_TOO_SHORT",
     ""
    ],
    [
     "DELETE REPORT 0 / 4",
     "지움 / 프로그램이 없음이에요. STATE A|I로 활성·비활성 버전을 고를 수 있어요.",
     ""
    ]
   ],
   [
    "대상",
    "뜻",
    "참고"
   ]
  ]
 ],
 "n": [
  "abap/pxa가 develop이면 GENERATE REPORT 뒤에 DB 커밋이 일어나요.",
  "생성 한도(변수 수, 점프 거리 등)는 CL_ABAP_GEN_LIMITS=>GET_VALUES나 Workbench의 '프로그램 > 검사 > 생성 한도'로 봐요.",
  "애플리케이션에서는 [[SYNTAX-CHECK]], [[INSERT REPORT]], [[GENERATE SUBROUTINE POOL]]만 써요."
 ]
},
"SCAN (내부용, ABAP 소스 토큰 분해)": {
 "g": [
  [
   "변형",
   [
    [
     "SCAN ABAP-SOURCE itab1 TOKENS INTO itab2 STATEMENTS INTO itab3",
     "소스를 토큰(줄마다 하나)과 문장으로 나눠요. 소스는 표나 string 같은 글자 필드로 줄 수 있어요.",
     ""
    ],
    [
     "SCAN AND CHECK ABAP-SOURCE itab1 ... RESULT INTO itab2",
     "분해하면서 검사도 해요.",
     ""
    ]
   ],
   [
    "변형",
    "하는 일",
    "참고"
   ]
  ],
  [
   "주요 추가어",
   [
    [
     "FROM n1 / TO n2",
     "분해할 줄 범위예요.",
     ""
    ],
    [
     "KEYWORDS FROM itab",
     "이 키워드로 시작하는 문장만 다뤄요.",
     ""
    ],
    [
     "LEVELS / STRUCTURES INTO itab",
     "소스 단위(인클루드, 매크로)와 구조(블록) 정보를 받아요.",
     ""
    ],
    [
     "WITH ANALYSIS",
     "토큰 표를 확장 구조 STOKESX로 받아 자세한 정보를 담아요.",
     ""
    ],
    [
     "WITH COMMENTS / WITH PRAGMAS",
     "주석과 프라그마도 결과에 넣어요(기본은 주석을 걸러요).",
     ""
    ],
    [
     "WITH INCLUDES / WITH TYPE-POOLS",
     "인클루드와 타입 그룹을 펼쳐서 분해해요.",
     ""
    ],
    [
     "WITH DECLARATIONS / WITH BLOCKS",
     "선언과 블록 정보를 더해요.",
     ""
    ],
    [
     "WITH EXPLICIT|IMPLICIT ENHANCEMENTS, ENHANCEMENT OPTIONS INTO, ENHANCEMENTS INTO",
     "Enhancement 구현과 옵션 정보를 다뤄요.",
     ""
    ],
    [
     "MESSAGE INTO, WORD INTO, LINE INTO, OFFSET INTO, INCLUDE INTO",
     "오류가 났을 때 위치 정보를 받아요.",
     ""
    ],
    [
     "PRESERVING IDENTIFIER ESCAPING, WITHOUT TRMAC, OVERFLOW INTO",
     "이스케이프 문자 유지, TRMAC 매크로 무시, 옛 STOKEN 넘침 영역이에요.",
     ""
    ]
   ],
   [
    "추가어",
    "하는 일",
    "참고"
   ]
  ]
 ],
 "n": [
  "옛 구조 STOKEN, STOKEX는 토큰을 c 30자 + OVERFLOW 영역으로 담아요. 지금은 string으로 담는 STOKES, STOKESX를 써요.",
  "추가어 수가 29개라 여기서는 묶어서 정리했어요. 자세한 것은 원문을 봐요."
 ],
 "chk": [
  "추가어 29개 각각의 정확한 동작과 결과 구조는 원문 abapscan.htm에서 확인해요(내부용이라 요약만 했어요)."
 ]
},
"DELETE TEXTPOOL (내부용)": {
 "src": [
  "abengeneric_text_internal.htm"
 ],
 "g": [
  [
   "추가어",
   [
    [
     "LANGUAGE lg",
     "지울 언어예요. '*'는 모든 언어예요.",
     ""
    ],
    [
     "STATE state",
     "A면 활성 버전, I면 비활성 버전이에요. 없으면 활성 버전이나 사용자 작업 목록의 비활성 버전이에요.",
     ""
    ],
    [
     "예외",
     "state가 A, I가 아니면 INSERT_REPORT_ILLEGAL_STATE 실행 오류예요.",
     ""
    ]
   ]
  ]
 ],
 "n": [
  "텍스트 요소 읽기·쓰기는 [[READ TEXTPOOL]], [[INSERT TEXTPOOL]]을 써요."
 ]
},
"내부용 화면 문장 (EXPORT/IMPORT/DELETE/GENERATE DYNPRO, SYNTAX-CHECK FOR DYNPRO)": {
 "src": [
  "abapexport_dynpro.htm",
  "abapimport_dynpro.htm",
  "abapdelete_dynpro.htm",
  "abapsyntax-check_for_dynpro.htm",
  "abapgenerate_dynpro.htm"
 ],
 "g": [
  [
   "문장",
   [
    [
     "EXPORT DYNPRO h f e m ID id",
     "네 부분의 정보로 화면을 저장해요.",
     ""
    ],
    [
     "IMPORT DYNPRO h f e m ID id",
     "화면 정보를 읽어요. id는 PROGNAME과 SYDYNNR 성분을 순서대로 가진 구조체(또는 둘을 이어 붙인 글자)예요. sy-subrc 0 읽음, 4 없음이에요.",
     ""
    ],
    [
     "DELETE DYNPRO f",
     "화면을 지워요. f는 프로그램 이름 40자 + 화면 번호 4자리예요. sy-subrc 0 지움, 4 없음이에요.",
     ""
    ],
    [
     "SYNTAX-CHECK FOR DYNPRO h f e m MESSAGE f1 LINE f2 WORD f3",
     "화면 정보를 검사해요. OFFSET, TRACE-TABLE, MESSAGE-ID도 받아요.",
     ""
    ],
    [
     "GENERATE DYNPRO h f e m ID g MESSAGE f1 LINE f2 WORD f3",
     "화면을 생성해요. sy-subrc 0 성공, 4 오류 위치가 흐름 로직, 8 오류 위치가 필드 목록이에요. OFFSET, TRACE-FILE도 있어요.",
     ""
    ]
   ],
   [
    "문장",
    "하는 일",
    "참고"
   ]
  ]
 ],
 "n": [
  "f, e, m에는 보조 키 없는 표준 테이블을 써요.",
  "화면을 다루는 공개 방법은 Screen Painter(SE51)예요. 다이나프로 기본은 [[다이나프로 (Dynpro) 기본]]을 봐요."
 ]
}
});
