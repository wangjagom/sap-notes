// ===== 원본 전체 묶음 9: 옛 문법 (3) 옛 호출·프로그램 흐름·잡을 수 있는 런타임 오류 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
{
const H9 = ['옛 형태', '설명', '지금 쓰는 형태'];
D.push(
["CALL TRANSACTION (옛 변형)","abapcall_transaction_auth_obs.htm","call",1,"WITH AUTHORITY-CHECK도 WITHOUT AUTHORITY-CHECK도 쓰지 않은 CALL TRANSACTION이에요. 권한 검사를 할지 말지가 DDIC 테이블 TCDCOUPLES의 내용으로 정해져서 오류가 나기 쉬워요.","CALL TRANSACTION 'SE38' AND SKIP FIRST SCREEN.\nCALL TRANSACTION 'SE38' USING lt_bdc MODE 'N'.","CALL TRANSACTION 'SE38' WITH AUTHORITY-CHECK ... 또는 WITHOUT AUTHORITY-CHECK ... 로 권한 검사를 직접 정해요."],
["CALL METHOD, 정적 호출 (옛)","abapcall_method_static.htm","call",1,"메서드 이름을 코드에 직접 쓰는 정적 호출 앞에 CALL METHOD를 붙이던 옛 모양이에요. 괄호 없이 매개변수 목록을 쓰는 형태도 있어요. 지금 CALL METHOD는 동적 호출용으로만 써요.","CALL METHOD lo_flight->get_price\n  EXPORTING iv_carrid = 'LH'\n  RECEIVING rv_price = lv_price.\nCALL METHOD cl_demo=>show( ).","lv_price = lo_flight->get_price( iv_carrid = 'LH' ).\ncl_demo=>show( )."],
["CALL FUNCTION EXCEPTIONS (짧은 형태)","abapcall_function_exc_short_form.htm","call",1,"CALL FUNCTION의 EXCEPTIONS 뒤에 예외 이름만 쓰고 = 번호를 생략하면 모든 예외에 반환 코드 1이 붙어요. 오류가 나기 쉬워서 쓰면 안 돼요.","CALL FUNCTION 'Z_FM' EXCEPTIONS not_found.   \" not_found = 1 로 처리돼요","CALL FUNCTION 'Z_FM' EXCEPTIONS not_found = 1 OTHERS = 2. 또는 클래스 기반 예외를 쓰는 함수 모듈은 TRY ... CATCH."],
["PERFORM subr(prog)","abapperform_obsolete.htm","call",1,"정적으로 지정한 다른 프로그램의 서브루틴을 호출하는 옛 형태예요. 프로그램 이름을 괄호 안에 쓰는데, 괄호는 보통 동적 지정을 뜻해서 혼동돼요. 클래스 안에서는 금지예요.","PERFORM show_list(zprog_list) IF FOUND USING lv_carrid.","PERFORM show_list IN PROGRAM zprog_list IF FOUND USING lv_carrid. 더 나아가 메서드나 함수 모듈로 바꿔요."],
["옛 비교 연산자 (><, =<, =>)","abenobsolete_logexp_op.htm","flow",1,"지금 연산자와 글자 순서가 뒤집힌 옛 비교 연산자예요. 클래스 밖의 ABAP 비교식과 ABAP SQL 비교식에서만 쓸 수 있어요.","IF lv_a >< lv_b. ENDIF.\nIF lv_a =< lv_b. ENDIF.\nIF lv_a => lv_b. ENDIF.","<> 또는 NE, <= 또는 LE, >= 또는 GE"],
["IN 짧은 형태 (selcrit)","abenlogexp_in_short_form.htm","flow",1,"선택 테이블 이름만 쓴 비교식이에요. operand IN selcrit와 똑같이 동작해요. SELECT-OPTIONS로 선언한 선택 테이블이고 데이터 오브젝트가 정적으로 지정된 경우에만 가능해요. 범위 테이블에는 안 돼요.","SELECT-OPTIONS s_number FOR lv_number NO-DISPLAY.\nIF s_number.     \" lv_number IN s_number 와 같아요\n  WRITE / 'ok'.\nENDIF.","IF lv_number IN s_number."],
["IS REQUESTED","abenlogexp_requested.htm","flow",1,"함수 모듈이나 메서드 안에서 출력 매개변수에 실제 매개변수가 연결되어 호출됐는지 검사하는 술어예요. 출력 매개변수와 선택 입출력 매개변수에만 쓸 수 있어요. NOT을 붙이면 연결되지 않았을 때 참이에요.","IF ev_result IS REQUESTED.\n  ev_result = 10.\nENDIF.","IF ev_result IS SUPPLIED. (IS REQUESTED의 모든 기능을 포함해요)"],
["DO ... VARYING, WHILE ... VARY","abapdo_varying.htm","flow",1,"반복할 때마다 변수에 메모리에서 같은 간격으로 떨어진 다음 데이터 오브젝트의 값을 넣던 옛 옵션이에요. 한 문장에 여러 번 쓸 수 있고 RANGE로 허용 메모리 영역을 정해요. 메모리 배치와 정렬 간격에 의존해서 쓰지 않아요.","DATA: BEGIN OF ls_text,\n        c1 TYPE c LENGTH 1, c2 TYPE c LENGTH 1, c3 TYPE c LENGTH 1,\n      END OF ls_text.\nDATA lv_c TYPE c LENGTH 1.\nDO 3 TIMES VARYING lv_c FROM ls_text-c1 NEXT ls_text-c2.\n  WRITE lv_c.\nENDDO.","루프 안에서 ASSIGN ... INCREMENT를 써요: ASSIGN ls_text-c1 TO <fs>. ... ASSIGN COMPONENT sy-index OF STRUCTURE ls_text TO <fs>. 도 가능해요."],
["옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors)","abensystem-exceptions.htm","exc",1,"클래스 기반 예외가 생기기 전에 프로그램에서 처리할 수 있는 런타임 오류를 정의하던 방식이에요. 시스템이 미리 정의했고 문장에 연결되어 있으며, 예외 그룹으로 묶어 CATCH SYSTEM-EXCEPTIONS로 잡았어요. 지금은 오류마다 예외 클래스가 대응돼요. 이 오류들은 시스템만 일으키고 직접 발생시킬 수 없어요.","CATCH SYSTEM-EXCEPTIONS arithmetic_errors = 4.\n  lv_r = lv_a / lv_b.\nENDCATCH.\nIF sy-subrc = 4. ... ENDIF.","TRY.\n    lv_r = lv_a / lv_b.\n  CATCH cx_sy_zerodivide INTO DATA(lx_div).\n    ...\nENDTRY."]
);

Object.assign(DETAIL, {
"CALL TRANSACTION (옛 변형)": {
  src: ["abenprogram_call_obsolete.htm"],
  h: H9,
  g: [["권한 검사 결정 방식", [
    ["TCDCOUPLES 조회", "현재 트랜잭션 코드(TCODE)와 호출할 트랜잭션 코드(CALLED)가 TCDCOUPLES에 쌍으로 있고 OKFLAG가 X이면 WITH AUTHORITY-CHECK와 같은 권한 검사를 해요. 그렇지 않으면 검사하지 않아요.", "WITH AUTHORITY-CHECK / WITHOUT AUTHORITY-CHECK"],
    ["TCDCOUPLES 유지 보수", "트랜잭션 SE97에서 관리해요. MAINTFLAG 열은 권한이 없을 때 동작을 정해요(데이터 요소 TCDCOUPMSG 문서 참고).", ""],
    ["숨은 프로파일 파라미터 auth/check/calltransaction", "기본으로 제공되지 않지만 수동으로 만들어졌을 수 있어요. 있으면 TCDCOUPLES 설정보다 우선할 수 있어요. 값 2가 표준 동작이에요.", ""]
  ], H9], ["OKFLAG와 파라미터 값에 따른 권한 검사 여부 (x = 검사, - = 안 함)", [
    ["OKFLAG = X (파라미터 0, 1, 2, 3)", "- , x , x , x", "표준(값 2)이면 검사해요"],
    ["OKFLAG = N (파라미터 0, 1, 2, 3)", "- , x , - , -", "표준(값 2)이면 검사 안 해요"],
    ["OKFLAG = 공백 (파라미터 0, 1, 2, 3)", "- , x , - , x", "TCDCOUPLES에 해당 행이 없을 때도 같아요. 표준(값 2)이면 검사 안 해요"]
  ], ["OKFLAG 값", "파라미터 0, 1, 2, 3일 때", "표준 동작"]]],
  n: ["확장 프로그램 검사의 보안 점검은 TCDCOUPLES와 숨은 프로파일 파라미터를 무시해요. WITH|WITHOUT AUTHORITY-CHECK를 안 썼고 앞에서 함수 모듈 AUTHORITY_CHECK_TCODE나 AUTHORITY-CHECK 문장으로 권한을 검사하지 않았다면 항상 오류로 알려요.", "AUTHORITY_CHECK_TCODE도 TCDCOUPLES에 영향받아요. OKFLAG가 X거나 공백일 때만 권한 오브젝트를 검사하고 N이면 검사하지 않아요. 표 내용과 상관없이 검사하려면 AUTHORITY-CHECK 문장을 써야 해요.", "옵션이 없던 릴리스에서는 호출 전에 AUTHORITY_CHECK_TCODE나 AUTHORITY-CHECK로 검사하라고 권했어요. 지금은 옵션을 써요.", "표의 x 표시는 원문 표의 칸 값을 그대로 옮긴 것이고, 열 해석(OKFLAG가 첫 열, 프로파일 값이 첫 행)은 원문 설명에 따랐어요."],
  chk: ["표 칸의 의미(첫 열 = OKFLAG, 첫 행 = 프로파일 파라미터 값)는 원문 표 머리글이 비어 있어서 설명 문장으로 추정했어요. 서버에서 SE97과 프로파일로 확인하면 좋아요."]
},
"CALL METHOD, 정적 호출 (옛)": {
  src: [],
  h: H9,
  g: [["정적 호출의 옛 모양", [
    ["CALL METHOD meth( ).  /  meth( a )  /  meth( p1 = a1 ... )", "독립 메서드 호출 앞에 CALL METHOD를 붙인 형태예요.", "meth( ). 처럼 CALL METHOD 없이"],
    ["CALL METHOD meth [parameter_list].", "괄호 없이 EXPORTING, IMPORTING, CHANGING, RECEIVING, EXCEPTIONS를 쓰는 함수 모듈 같은 형태예요. 메서드 체인 호출이 안 되고 NEW, CAST 연산자도 메서드 지정에 쓸 수 없어요.", "괄호 호출. 반환값은 함수형 호출로 받아요"]
  ], H9]],
  n: ["'정적 호출'은 메서드 이름을 코드에 직접 쓰는 것이고, 정적 메서드(CLASS-METHODS)를 부르는 것과 다른 말이에요. 인스턴스 메서드도 정적으로 지정해서 부를 수 있어요.", "CALL METHOD는 이제 동적 호출용(메서드 이름이 실행 때 정해지는 경우)이에요. 정적 호출에 CALL METHOD를 앞에 붙일 필요가 없고 붙이면 읽기 어려워요. 괄호 없는 형태는 함수 모듈 호출을 따라 만든 옛 문법이에요.", "수업 코드의 옛 예제에서 CALL METHOD ... EXPORTING ... 은 아직 자주 보여요. 읽을 줄은 알아 둬요."]
},
"CALL FUNCTION EXCEPTIONS (짧은 형태)": {
  src: [],
  h: H9,
  g: [["EXCEPTIONS 짧은 형태", [
    ["EXCEPTIONS exc1 exc2 ...", "= 번호가 없는 예외는 모두 반환 코드 1이 암묵적으로 붙어요. exc1 = 1 exc2 = 1 ... 과 같아요.", "EXCEPTIONS exc1 = 1 exc2 = 2 OTHERS = 3"],
    ["EXCEPTIONS = 4", "문법은 맞지만 'OTHERS = 4'를 의도했을 때 결과가 달라요. = 4가 이름 자리에 쓰인 모양이라 예상 밖 동작이 돼요.", "EXCEPTIONS OTHERS = 4"]
  ], H9]],
  n: ["짧은 형태와 완전한 형태를 한 CALL FUNCTION 문장에 함께 쓸 수도 있어요.", "오류가 나기 쉬워서 쓰지 말라고 해요."]
},
"PERFORM subr(prog)": {
  src: [],
  h: H9,
  g: [["외부 서브루틴 호출", [
    ["PERFORM subr(prog) [IF FOUND] [parameter_list].", "정적으로 지정한 프로그램 prog의 서브루틴 subr을 호출해요. 클래스 안에서는 금지예요.", "PERFORM subr IN PROGRAM prog [IF FOUND] ..."],
    ["문법 검사", "프로그램과 서브루틴이 있는지 문법 검사는 보지 않아요. 확장 프로그램 검사만 없으면 오류로 알려요. IF FOUND가 있으면 그것도 검사하지 않아요.", ""],
    ["실행 시 없을 때", "잡을 수 있는 예외 CX_SY_DYN_CALL_ILLEGAL_FORM 또는 CX_SY_PROGRAM_NOT_FOUND가 발생해요. IF FOUND가 있으면 PERFORM을 건너뛰어요.", ""]
  ], H9]],
  n: ["괄호 안 이름은 다른 모든 곳에서 동적 지정을 뜻해서 헷갈리므로 옛 형태예요. IN PROGRAM 형태를 쓰라고 해요.", "외부 서브루틴 호출 자체가 옛 방식이에요. 프로그램의 명시적 인터페이스는 메서드와 함수 모듈이에요. 또 어떤 프로그램 그룹에 컴파일 단위가 들어가는지 정적으로 알 수 없어서 위험해요."]
},
"옛 비교 연산자 (><, =<, =>)": {
  src: ["abenobsolete_logexp.htm", "abenobsolete_program_flow.htm"],
  h: H9,
  g: [["연산자 대응", [
    ["><", "같지 않음의 옛 표기예요.", "<> 또는 NE"],
    ["=<", "작거나 같음의 옛 표기예요.", "<= 또는 LE"],
    ["=>", "크거나 같음의 옛 표기예요.", ">= 또는 GE"]
  ], H9]],
  n: ["ABAP 비교식과 ABAP SQL 비교식 모두 클래스 밖에서만 쓸 수 있어요."]
},
"IN 짧은 형태 (selcrit)": {
  src: [],
  h: H9,
  g: [["IN 짧은 형태", [
    ["... selcrit ... (비교식 자리에 선택 테이블 이름만)", "operand IN selcrit와 같아요. operand는 SELECT-OPTIONS selcrit FOR operand에서 쓴 데이터 오브젝트예요.", "operand IN selcrit"],
    ["사용 조건", "SELECT-OPTIONS로 선언한 선택 테이블이고 데이터 오브젝트를 정적으로 지정해야 해요. 범위 테이블(RANGES, TYPE RANGE OF)에는 못 써요.", ""]
  ], H9]],
  n: ["프로그램이 알아보기 어려워져요. 선택 테이블 선언과 멀리 떨어진 처리 블록에서 쓰면 더 헷갈려요.", "술어 메서드 호출과 헷갈리지 않아요: 술어 호출은 결과가 초기값이면 거짓이지만, 이 짧은 형태는 선택 테이블이 비어 있으면 늘 참이에요."]
},
"IS REQUESTED": {
  src: [],
  h: H9,
  g: [["IS [NOT] REQUESTED", [
    ["para IS REQUESTED", "호출에서 형식 매개변수 para에 실제 매개변수가 연결됐으면 참이에요. 함수 모듈과 메서드 안에서만 되고, 출력 매개변수와 선택 입출력 매개변수에만 써요.", "para IS SUPPLIED"],
    ["para IS NOT REQUESTED", "실제 매개변수가 연결되지 않았으면 참이에요.", "para IS NOT SUPPLIED"]
  ], H9]],
  n: ["IS SUPPLIED가 IS REQUESTED의 모든 기능을 포함해요.", "업데이트 함수 모듈에서 테이블 매개변수에 IS REQUESTED를 쓰면 문법 검사 경고가 나요. 이 경우 늘 실제 매개변수가 연결되기 때문이에요."]
},
"DO ... VARYING, WHILE ... VARY": {
  src: ["abapwhile_vary.htm", "abenobsolete_control_structures.htm"],
  h: H9,
  g: [["VARYING / VARY 규칙", [
    ["DO ... VARYING dobj FROM dobj1 NEXT dobj2 [RANGE range] [VARYING ...].", "반복마다 dobj에 값을 넣어요. 첫 반복은 dobj1의 값, 두 번째는 dobj2의 값, 이후는 dobj2와 dobj1 사이 간격만큼 떨어진 다음 오브젝트의 값이에요. 타입 변환은 없어요. VARYING은 여러 번 쓸 수 있어요.", "루프 안의 ASSIGN ... INCREMENT"],
    ["WHILE ... VARY dobj FROM dobj1 NEXT dobj2 [RANGE range] [VARY ...].", "DO의 VARYING과 RANGE와 똑같이 동작해요.", "ASSIGN ... INCREMENT"],
    ["오브젝트 조건", "dobj, dobj1, dobj2는 평평하고 서로 호환되는 타입이어야 해요. dobj1, dobj2는 같은 평평한 오브젝트의 일부(같은 구조체의 컴포넌트, 또는 같은 오브젝트의 오프셋/길이 부분 문자열)예요.", ""],
    ["루프를 끝낼 때 값 되돌리기", "ENDDO, CHECK, EXIT 등으로 정상 종료하면 그 시점의 dobj 값이 마지막으로 연결된 dobj1 또는 dobj2에 변환 없이 되돌아 써져요. RETURN이나 RAISE EXCEPTION으로 나가면 쓰지 않아요.", ""],
    ["RANGE range", "VARYING으로 처리할 수 있는 메모리 영역이에요. c, n, x 타입의 기본 오브젝트나 구조체를 써요. dobj1, dobj2의 영역을 포함해야 하고 깊은 구조체의 깊은 컴포넌트는 제외돼요. 같은 구조체 컴포넌트라는 것을 정적으로 알면 생략할 수 있고, 그때 허용 영역은 둘을 포함하는 가장 작은 부분 구조예요.", ""]
  ], H9], ["잡을 수 없는 오류", [
    ["DO_WHILE_VARY_ILLEGAL_ACCESS", "RANGE 영역 안에서 깊은 컴포넌트(테이블, 문자열, 필드·오브젝트 참조 등)에 잘못 접근했어요.", ""],
    ["DO_WHILE_VARY_NOT_IN_RANGE", "RANGE 밖의 데이터에 접근했어요.", ""]
  ], H9]],
  n: ["작업 메모리의 내부 배치에 의존하고 정렬 빈틈(alignment gap)이 영향을 줄 수 있어요."]
},
"옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors)": {
  src: ["abenueb-abfb-sysexc.htm", "abensysexc-errkl.htm", "abapendcatch.htm"],
  h: H9,
  p: ["잡을 수 있는 런타임 오류는 CATCH SYSTEM-EXCEPTIONS로 처리하던 시스템 예외예요. 예외 그룹 이름을 쓰면 그 그룹의 오류를 한꺼번에 잡았고, 그룹에 연결된 ABAP 키워드의 문장에서 일어난 오류만 잡혀요. 아래 표에는 오류 이름을 예외 클래스별로 모았어요. 지금은 해당 예외 클래스를 TRY ... CATCH로 잡아요. 같은 클래스에 오류가 여러 개 있으면 클래스 빌더 텍스트 탭의 메시지로 구별해요."],
  g: [["예외 그룹과 연결된 키워드", [
    ["ARITHMETIC_ERRORS (상위 클래스 CX_SY_ARITHMETIC_ERROR)", "0으로 나누기, 오버플로, 언더플로, 산술·삼각 함수 오류. 혼합 산술식의 타입 변환 오류는 잡지 않아요.", "ADD, ADD-CORRESPONDING, COMPUTE, DIVIDE, DIVIDE-CORRESPONDING, MULTIPLY, MULTIPLY-CORRESPONDING, SUBTRACT, SUBTRACT-CORRESPONDING"],
    ["CONVERSION_ERRORS (CX_SY_CONVERSION_ERROR)", "데이터 타입 변환 오류예요. 명시적 변환(대입 등)이 대상이고 암묵적 변환은 산술식 안에서만 잡혀요. 구성: BCD_FIELD_OVERFLOW, CONVT_OVERFLOW, CONVT_CODEPAGE, CONVT_NO_NUMBER, BCD_OVERFLOW.", "ADD, ADD-CORRESPONDING, COMPUTE, DIVIDE, DIVIDE-CORRESPONDING, MOVE, MOVE-CORRESPONDING, MULTIPLY, MULTIPLY-CORRESPONDING, PACK, SUBTRACT, SUBTRACT-CORRESPONDING, UNPACK"],
    ["CREATE_DATA_ERRORS (CX_SY_CREATE_ERROR)", "데이터 오브젝트를 만들 때의 오류예요(CX_SY_CREATE_DATA_ERROR).", "CREATE DATA"],
    ["CREATE_OBJECT_ERRORS (CX_SY_CREATE_ERROR)", "오브젝트를 만들 때의 오류예요(CX_SY_CREATE_OBJECT_ERROR).", "CREATE OBJECT"],
    ["DATA_ACCESS_ERRORS (CX_SY_DATA_ACCESS_ERROR)", "오프셋/길이를 쓴 부분 접근 오류예요. 거의 모든 문장에서 일어날 수 있어서 연결된 키워드가 없어요.", "(없음)"],
    ["DYNAMIC_CALL_METHOD_ERRORS (CX_SY_DYN_CALL_ERROR)", "동적 메서드 호출 오류예요. 정적 호출이었다면 문법 오류가 될 것들이에요.", "CALL METHOD"],
    ["FILE_ACCESS_ERRORS (CX_SY_FILE_ACCESS_ERROR)", "파일 접근 오류예요.", "CLOSE DATASET, DELETE DATASET, EXPORT ... TO DATASET, OPEN DATASET, READ DATASET, TRANSFER"],
    ["IMPORT_MISMATCH_ERRORS", "IMPORT할 때 데이터 클러스터와 대상 타입이 안 맞는 오류예요(CX_SY_IMPORT_MISMATCH_ERROR).", "IMPORT"],
    ["LOCALIZATION_ERRORS", "텍스트 환경 설정 오류예요(CX_SY_LOCALIZATION_ERROR).", "SET LOCALE"],
    ["REMOTE_CALL_ERRORS (CX_SY_REMOTE_CALL_ERROR)", "원격 메서드 호출 오류예요(CX_SY_RMC_*).", "CALL METHOD"],
    ["그룹에 속하지 않는 오류", "ASSIGN_CASTING_ILLEGAL_CAST, ASSIGN_CASTING_UNKNOWN_TYPE, ASSIGN_FIELD_NOT_IN_RANGE, DATASET_OFFSET_TOO_LARGE, DYN_CALL_METH_NOT_IMPLEMENTED, EXPORT_BUFFER_NO_MEMORY, GENERATE_SUBPOOL_DIR_FULL, MOVE_CAST_ERROR, PERFORM_PROGRAM_NAME_TOO_LONG, REPLACE_INFINITE_LOOP", "그룹 이름으로 잡을 수 없고 오류 이름이나 예외 클래스로 잡아요"]
  ], ["예외 그룹", "설명", "연결된 키워드"]], ["오류 이름 → 대응 예외 클래스", [["CX_SY_ARITHMETIC_OVERFLOW", "ADDF_INT_OVERFLOW, BCD_OVERFLOW, COMPUTE_BCD_OVERFLOW, COMPUTE_COSH_OVERFLOW, COMPUTE_EXP_RANGE, COMPUTE_FLOAT_DIV_OVERFLOW, COMPUTE_FLOAT_MINUS_OVERFLOW, COMPUTE_FLOAT_PLUS_OVERFLOW, COMPUTE_FLOAT_TIMES_OVERFLOW, COMPUTE_INT_ABS_OVERFLOW, COMPUTE_INT_DIV_OVERFLOW, COMPUTE_INT_MINUS_OVERFLOW, COMPUTE_INT_PLUS_OVERFLOW, COMPUTE_INT_TIMES_OVERFLOW, COMPUTE_MATH_OVERFLOW, COMPUTE_LOG10_ERROR, COMPUTE_LOG_ERROR, COMPUTE_POW_RANGE, COMPUTE_SINH_OVERFLOW", "COMPUTE_LOG_ERROR, COMPUTE_LOG10_ERROR는 CX_SY_ARG_OUT_OF_DOMAIN으로도 잡혀요"], ["CX_SY_ASSIGN_CAST_ILLEGAL_CAST", "ASSIGN_CASTING_ILLEGAL_CAST", ""], ["CX_SY_ASSIGN_CAST_UNKNOWN_TYPE", "ASSIGN_CASTING_UNKNOWN_TYPE", ""], ["CX_SY_ASSIGN_OUT_OF_RANGE", "ASSIGN_FIELD_NOT_IN_RANGE", ""], ["CX_SY_CONVERSION_OVERFLOW", "BCD_FIELD_OVERFLOW, CONVT_OVERFLOW", ""], ["CX_SY_ZERODIVIDE", "BCD_ZERODIVIDE, COMPUTE_FLOAT_ZERODIVIDE, COMPUTE_INT_ZERODIVIDE", ""], ["CX_SY_ARG_OUT_OF_DOMAIN", "COMPUTE_ACOS_DOMAIN, COMPUTE_ASIN_DOMAIN, COMPUTE_ATAN_DOMAIN, COMPUTE_COS_DOMAIN, COMPUTE_COSH_DOMAIN, COMPUTE_EXP_DOMAIN, COMPUTE_MATH_DOMAIN, COMPUTE_LOG10_ERROR, COMPUTE_LOG_ERROR, COMPUTE_POW_DOMAIN, COMPUTE_SIN_DOMAIN, COMPUTE_SINH_DOMAIN, COMPUTE_SQRT_DOMAIN, COMPUTE_TAN_DOMAIN, COMPUTE_TANH_DOMAIN", "LOG_ERROR, LOG10_ERROR 포함(CX_SY_ARITHMETIC_OVERFLOW와 둘 다)"], ["CX_SY_PRECISION_LOSS", "COMPUTE_COS_LOSS, COMPUTE_MATH_LOSS, COMPUTE_SIN_LOSS, COMPUTE_TAN_LOSS", ""], ["CX_SY_IMPORT_MISMATCH_ERROR", "CONNE_IMPORT_WRONG_COMP_DECS, CONNE_IMPORT_WRONG_COMP_LENG, CONNE_IMPORT_WRONG_COMP_TYPE, CONNE_IMPORT_WRONG_FIELD_DECS, CONNE_IMPORT_WRONG_FIELD_LENG, CONNE_IMPORT_WRONG_FIELD_TYPE, CONNE_IMPORT_WRONG_OBJECT_TYPE, CONNE_IMPORT_WRONG_STRUCTURE, IMPORT_ALIGNMENT_MISMATCH, IMPORT_WRONG_END_POS", ""], ["CX_SY_CONVERSION_CODEPAGE", "CONVT_CODEPAGE", ""], ["CX_SY_CODEPAGE_CONVERTER_INIT", "CONVT_CODEPAGE_INIT", ""], ["CX_SY_CONVERSION_NO_NUMBER", "CONVT_NO_NUMBER", ""], ["CX_SY_CREATE_DATA_ERROR", "CREATE_DATA_ILLEGAL_DECIMALS, CREATE_DATA_ILLEGAL_INIT_SIZE, CREATE_DATA_ILLEGAL_LENGTH, CREATE_DATA_LEN_NOT_ALLOWED, CREATE_DATA_NOT_ALLOWED_TYPE, CREATE_DATA_UNKNOWN_TYPE", ""], ["CX_SY_CREATE_OBJECT_ERROR", "CREATE_OBJECT_CLASS_ABSTRACT, CREATE_OBJECT_CLASS_NOT_FOUND, CREATE_OBJECT_CREATE_PRIVATE, CREATE_OBJECT_CREATE_PROTECTED", ""], ["CX_SY_RANGE_OUT_OF_BOUNDS", "DATA_LENGTH_NEGATIVE, DATA_LENGTH_0, DATA_LENGTH_TOO_LARGE, DATA_OFFSET_NEGATIVE, DATA_OFFSET_LENGTH_TOO_LARGE, DATA_OFFSET_TOO_LARGE, REFI_WRONG_SECTION, STRING_LENGTH_NEGATIVE, STRING_LENGTH_TOO_LARGE, STRING_OFFSET_NEGATIVE, STRING_OFFSET_TOO_LARGE, STRING_OFFSET_LENGTH_TOO_LARGE", "부분 문자열 접근(오프셋/길이)과 문자열 접근 오류"], ["CX_SY_OFFSET_NOT_ALLOWED", "DATA_OFFSET_LENGTH_NOT_ALLOWED", "부분 접근을 쓸 수 없는 타입"], ["CX_SY_FILE_CLOSE", "DATASET_CANT_CLOSE", ""], ["CX_SY_FILE_OPEN", "DATASET_CANT_OPEN, EXPORT_DATASET_CANNOT_OPEN", ""], ["CX_SY_PIPES_NOT_SUPPORTED", "DATASET_NO_PIPE", ""], ["CX_SY_FILE_POSITION", "DATASET_NO_POSITION, DATASET_OFFSET_TOO_LARGE, DATASET_SEEK_ERROR", ""], ["CX_SY_FILE_OPEN_MODE", "DATASET_NOT_OPEN, DATASET_READ_ONLY", ""], ["CX_SY_PIPE_REOPEN", "DATASET_PIPE_CLOSED", ""], ["CX_SY_FILE_IO", "DATASET_READ_ERROR, DATASET_WRITE_ERROR, EXPORT_DATASET_WRITE_ERROR", ""], ["CX_SY_TOO_MANY_FILES", "DATASET_TOO_MANY_FILES", ""], ["CX_SY_DYN_CALL_ILLEGAL_METHOD", "DYN_CALL_METH_CLASSCONSTRUCTOR, DYN_CALL_METH_CONSTRUCTOR, DYN_CALL_METH_NOT_FOUND, DYN_CALL_METH_NOT_IMPLEMENTED, DYN_CALL_METH_NO_CLASS_METHOD, DYN_CALL_METH_PRIVATE, DYN_CALL_METH_PROTECTED", ""], ["CX_SY_DYN_CALL_ILLEGAL_CLASS", "DYN_CALL_METH_CLASS_ABSTRACT, DYN_CALL_METH_CLASS_NOT_FOUND", ""], ["CX_SY_DYN_CALL_EXCP_NOT_FOUND", "DYN_CALL_METH_EXCP_NOT_FOUND", ""], ["CX_SY_DYN_CALL_ILLEGAL_TYPE", "DYN_CALL_METH_PARAM_KIND, DYN_CALL_METH_PARAM_LITL_MOVE, DYN_CALL_METH_PARAM_TAB_TYPE, DYN_CALL_METH_PARAM_TYPE", ""], ["CX_SY_DYN_CALL_PARAM_MISSING", "DYN_CALL_METH_PARAM_MISSING, DYN_CALL_METH_PARREF_INITIAL", ""], ["CX_SY_DYN_CALL_PARAM_NOT_FOUND", "DYN_CALL_METH_PARAM_NOT_FOUND", ""], ["CX_SY_REF_IS_INITIAL", "DYN_CALL_METH_REF_IS_INITIAL", ""], ["CX_SY_EXPORT_BUFFER_NO_MEMORY", "EXPORT_BUFFER_NO_MEMORY", ""], ["CX_SY_GENERATE_SUBPOOL_FULL", "GENERATE_SUBPOOL_DIR_FULL", ""], ["CX_SY_MOVE_CAST_ERROR", "MOVE_CAST_ERROR", ""], ["CX_SY_FILE_AUTHORITY", "OPEN_DATASET_NO_AUTHORITY, OPEN_PIPE_NO_AUTHORITY", ""], ["CX_SY_PROGRAM_NOT_FOUND", "PERFORM_PROGRAM_NAME_TOO_LONG", ""], ["CX_SY_REPLACE_INFINITE_LOOP", "REPLACE_INFINITE_LOOP", ""], ["CX_SY_RMC_COMM_FAILURE", "RMC_COMMUNICATION_FAILURE", ""], ["CX_SY_RMC_INVALID_STATUS", "RMC_INVALID_STATUS", ""], ["CX_SY_RMC_SYSTEM_FAILURE", "RMC_SYSTEM_FAILURE", ""], ["CX_SY_LOCALIZATION_ERROR", "TEXTENV_CODEPAGE_NOT_ALLOWED, TEXTENV_INVALID, TEXTENV_KEY_INVALID", ""]], ["예외 클래스", "잡을 수 있는 런타임 오류 이름", "비고"]]],
  n: ["COMPUTE는 생략할 수 있는 키워드지만 n1 = 산술식 문장은 여전히 COMPUTE 키워드에 속해요. n1 = n2 같은 순수 대입은 MOVE 키워드에 속하니 혼동을 피하려면 n1 = n2로 써요.", "새 프로그램에서는 CATCH SYSTEM-EXCEPTIONS 대신 [[TRY]] 블록과 예외 클래스를 써요.", "ENDCATCH는 CATCH SYSTEM-EXCEPTIONS가 연 제어 구조를 닫아요."]
}
});
}
