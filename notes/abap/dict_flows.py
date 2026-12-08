# 키워드 사전의 "흐름으로 보기" 내용과 키워드별 그림 연결.
# 기준: SAP S/4HANA 2023, ABAP 7.58. 동작은 ABAP Keyword Documentation 7.58 기준이에요.
# 블록 종류
#   ('p', 'HTML 문단')          [[키워드]]는 사전 항목 링크가 돼요
#   ('h', '소제목')
#   ('fig', '그림 id')          tools/sap_figures.py의 build_dict()가 만든 그림
#   ('code', '코드', '캡션')
#   ('table', [머리], [[칸...], ...])   칸은 HTML
#   ('ol', ['HTML', ...])
#   ('ver', '버전 관련 설명')    "7.58 기준" 상자
#   ('warn', '주의')

FLOWS = [
  {
    'id': 'flow-events',
    'title': '실행 프로그램의 이벤트 순서',
    'lead': '실행 프로그램(REPORT)은 코드에 적은 순서가 아니라 런타임 환경이 정한 이벤트 순서대로 돌아가요.',
    'blocks': [
      ('fig', 'ev'),
      ('h', '순서'),
      ('ol', [
        '[[LOAD-OF-PROGRAM]]: 프로그램을 메모리에 불러올 때 한 번 실행돼요.',
        '[[INITIALIZATION]]: 선택 화면을 처음 띄우기 전에 한 번 실행돼요. 오늘 날짜처럼 매번 바뀌는 기본값을 넣어요.',
        '<code>AT SELECTION-SCREEN OUTPUT</code>: 선택 화면을 띄우기 직전마다 실행돼요. [[LOOP AT SCREEN]]과 [[MODIFY SCREEN]]으로 칸을 숨기거나 잠가요.',
        '선택 화면이 뜨면 사용자가 값을 입력하고 실행(F8)을 눌러요.',
        '[[AT SELECTION-SCREEN]]: 입력값을 검사해요. E 메시지를 내면 선택 화면이 다시 떠서 바로 고칠 수 있어요.',
        '[[START-OF-SELECTION]]: 본 처리예요. 데이터를 읽고 [[WRITE]]로 출력해요.',
        '리스트 화면: WRITE로 출력한 내용이 보여요. 뒤로(F3)를 누르면 선택 화면이 다시 떠요.',
      ]),
      ('p', '리스트 화면에서는 [[TOP-OF-PAGE]](새 페이지 시작), [[AT LINE-SELECTION]](줄 더블클릭) 같은 리스트 이벤트가 이어서 실행될 수 있어요.'),
      ('ver', '7.58 문서는 [[END-OF-SELECTION]]을 논리 DB(옛 기능) 쪽에 분류해요. 논리 DB가 없으면 START-OF-SELECTION 바로 뒤에 실행돼요. 그래서 위 그림에는 따로 그리지 않았어요(아래 EXIT, STOP 그림에는 있어요). 이벤트 키워드 없이 쓴 문장은 START-OF-SELECTION에 속해요.'),
      ('h', '코드 예 (7.58 문법)'),
      ('code', """REPORT zr_event_demo.

PARAMETERS pa_carr TYPE spfli-carrid.

INITIALIZATION.
  pa_carr = 'AA'.                       " 기본값

AT SELECTION-SCREEN.
  SELECT SINGLE carrid
    FROM scarr
    WHERE carrid = @pa_carr
    INTO @DATA(gv_carrid).
  IF sy-subrc <> 0.
    MESSAGE e000(zmc05c) WITH pa_carr.  " 선택 화면이 다시 떠요
  ENDIF.

START-OF-SELECTION.
  SELECT carrid, connid, cityfrom, cityto
    FROM spfli
    WHERE carrid = @pa_carr
    INTO TABLE @DATA(gt_spfli).

  LOOP AT gt_spfli INTO DATA(gs_spfli).
    WRITE: / gs_spfli-carrid, gs_spfli-connid,
             gs_spfli-cityfrom, gs_spfli-cityto.
  ENDLOOP.""", 'ABAP · 7.58'),
      ('p', '수업 정리 노트 <a href="../#appx-e">부록 D의 그림 1</a>(리포트가 실행되는 순서)과 같은 흐름이에요.'),
    ],
  },
  {
    'id': 'flow-leave',
    'title': '처리 블록 빠져나가기: EXIT, STOP, RETURN, CHECK, CONTINUE',
    'lead': '같은 문장이라도 반복문 안인지, 어느 이벤트 블록인지에 따라 다음에 실행되는 곳이 달라요.',
    'blocks': [
      ('h', 'EXIT'),
      ('p', '[[EXIT]]는 반복문(<code>DO</code>, <code>WHILE</code>, <code>LOOP</code>, <code>SELECT</code>) 안에서는 가장 안쪽 반복문만 끝내고, <code>ENDDO</code> 같은 반복문 끝 다음 문장부터 계속 실행해요. 반복문 밖에서는 현재 처리 블록을 끝내요.'),
      ('fig', 'fig3'),
      ('p', '이벤트 블록에서 반복문 밖의 EXIT를 쓰면 이렇게 돼요. 선택 화면을 처리하기 전과 처리하는 동안(INITIALIZATION, AT SELECTION-SCREEN)에는 정해진 순서의 다음 이벤트가 호출돼요. START-OF-SELECTION(과 GET) 이후에는 남은 리포팅 이벤트를 일으키지 않고 바로 리스트를 보여 줘요. 그래서 END-OF-SELECTION은 실행되지 않아요.'),
      ('fig', 'exit_ev'),
      ('h', 'STOP'),
      ('p', '[[STOP]]은 실행 프로그램에서만 쓸 수 있고, AT SELECTION-SCREEN(추가 옵션 없음), START-OF-SELECTION, GET 블록 안에서만 허용돼요. 이벤트 블록을 끝내고 항상 END-OF-SELECTION을 실행한 뒤 리스트를 보여 줘요. AT SELECTION-SCREEN에서 STOP을 쓰면 START-OF-SELECTION도 건너뛰어요.'),
      ('fig', 'stop_ev'),
      ('warn', 'STOP은 메서드에서 쓸 수 없어요. 허용되지 않은 곳에서 쓰면 런타임 오류(STOP_NO_REPORT, STOP_WITHIN_CALLED_DYNPRO)가 나요.'),
      ('h', 'RETURN'),
      ('p', '[[RETURN]]은 어느 제어 구조 안에 있든 현재 처리 블록 전체를 끝내요. 메서드나 함수에서는 출력 파라미터(EXPORTING, CHANGING, RETURNING)를 정상적으로 전달하고, 호출한 문장 바로 다음으로 돌아가요. START-OF-SELECTION에서는 EXIT처럼 바로 리스트를 보여 줘요.'),
      ('fig', 'ret_meth'),
      ('ver', '7.58부터는 RETURNING 값이 있는 메서드에서 <code>RETURN 값.</code> 모양으로 반환값을 넣고 바로 끝낼 수 있어요(abennews-758-assignments.htm).'),
      ('p', 'LOAD-OF-PROGRAM은 EXIT나 RETURN으로 빠져나갈 수 없어요.'),
      ('p', 'START-OF-SELECTION에서 읽은 데이터가 없으면 메시지를 띄우고 RETURN으로 빠져나오는 코드를 수업에서 자주 써요.'),
      ('fig', 'fig2'),
      ('h', 'CHECK와 CONTINUE'),
      ('ul', [
        '[[CONTINUE]]: 반복의 이번 회차만 건너뛰고 다음 회차로 가요.',
        '[[CHECK]] 조건: 조건이 거짓이면 반복문 안에서는 CONTINUE처럼, 반복문 밖에서는 RETURN처럼 동작해요.',
      ]),
      ('h', '위치별 비교'),
      ('table', ['위치', 'EXIT', 'STOP', 'RETURN'], [
        ['반복문 안', '가장 안쪽 반복문만 끝내요', '허용된 이벤트 블록 안이라면 블록을 끝내고 END-OF-SELECTION으로 가요', '반복이 아니라 처리 블록 전체를 끝내요'],
        ['METHOD · FUNCTION · FORM', '블록을 끝내고 호출한 곳으로 돌아가요(RETURN을 권해요)', 'METHOD에서는 쓸 수 없어요', '블록을 끝내고 출력 파라미터를 전달한 뒤, 호출한 문장 바로 다음으로 가요'],
        ['AT SELECTION-SCREEN', '다음 이벤트(START-OF-SELECTION)', 'START-OF-SELECTION을 건너뛰고 END-OF-SELECTION을 실행한 뒤 리스트', 'EXIT와 같아요'],
        ['START-OF-SELECTION', '바로 리스트 (END-OF-SELECTION은 실행 안 됨)', 'END-OF-SELECTION을 실행한 뒤 리스트', '바로 리스트'],
        ['LOAD-OF-PROGRAM', '빠져나갈 수 없어요', '쓸 수 없어요', '빠져나갈 수 없어요'],
      ]),
      ('warn', 'FORM이나 메서드 안의 EXIT, RETURN은 그 블록만 끝내요. 호출한 쪽 LOOP는 계속 돌아요. 바깥 LOOP까지 멈추려면 FORM이나 메서드가 플래그를 돌려주고, 호출한 쪽에서 그 플래그를 확인해 EXIT를 써요.'),
    ],
  },
  {
    'id': 'flow-message',
    'title': '메시지와 화면 흐름',
    'lead': '[[MESSAGE]]는 유형과 쓰는 위치(이벤트)에 따라 메시지가 보이는 곳과 그다음 흐름이 달라져요.',
    'blocks': [
      ('fig', 'fig5'),
      ('table', ['유형', '보여 주는 곳', '그다음'], [
        ['S (상태)', '상태 표시줄', '계속 실행해요'],
        ['I (정보)', '팝업', '확인을 누르면 계속해요'],
        ['W (경고)', '상태 표시줄', '입력 화면에서는 다시 입력받고, Enter로 넘어갈 수 있어요'],
        ['E (오류)', '상태 표시줄', '처리를 멈춰요. 입력 화면(AT SELECTION-SCREEN)에서는 그 화면에 머물러서 고칠 수 있어요'],
        ['A (중단)', '팝업', '현재 트랜잭션을 끝내요'],
        ['X (종료)', '덤프 화면', '런타임 오류로 끝내요'],
      ]),
      ('p', '본 처리(START-OF-SELECTION)에서 E를 쓰면 입력 화면으로 돌아가지 못해요. 오류처럼 보여 주면서 입력 화면으로 돌아가려면 S 메시지에 <code>DISPLAY LIKE \'E\'</code>를 붙이고 [[LEAVE LIST-PROCESSING]]을 써요.'),
      ('code', """START-OF-SELECTION.
  SELECT carrid, connid
    FROM spfli
    WHERE carrid = @pa_carr
    INTO TABLE @DATA(gt_spfli).
  IF sy-subrc <> 0.
    MESSAGE s000(zmc05c) DISPLAY LIKE 'E'.   " 모양만 오류
    LEAVE LIST-PROCESSING.                    " 입력 화면으로
  ENDIF.""", 'ABAP · 7.58'),
      ('p', '메시지 문구는 SE91 메시지 클래스에 번호로 등록해 두고 불러요. 그래야 로그인 언어로 번역돼요.'),
    ],
  },
  {
    'id': 'flow-call',
    'title': '모듈화와 값 전달: FORM과 METHOD',
    'lead': '코드를 나눠서 부를 때는 값을 어떻게 넘기고 돌려받는지가 중요해요.',
    'blocks': [
      ('h', 'FORM (수업 코드, 옛 문법)'),
      ('p', '수업에서는 [[PERFORM]]으로 [[FORM]]을 불러요. 7.58 문서는 서브루틴(FORM)을 옛 문법으로 분류하고, 새 코드는 메서드로 만들라고 해요.'),
      ('fig', 'fig4'),
      ('ver', '그림 속 코드는 수업 코드(옛 문법)예요. 파라미터는 이름이 아니라 위치(순서)로 짝지어져요. PERFORM에는 TABLES → USING → CHANGING 순서로 써요.'),
      ('h', 'METHOD (7.58 권장)'),
      ('p', '[[METHODS]]로 파라미터를 정의하고 [[METHOD]]에 구현해요. 파라미터는 이름으로 짝지어 넘겨요.'),
      ('fig', 'meth'),
      ('code', """CLASS lcl_calc DEFINITION.
  PUBLIC SECTION.
    CLASS-METHODS add
      IMPORTING iv_a          TYPE i
                iv_b          TYPE i
      RETURNING VALUE(rv_sum) TYPE i.
ENDCLASS.

CLASS lcl_calc IMPLEMENTATION.
  METHOD add.
    rv_sum = iv_a + iv_b.
  ENDMETHOD.
ENDCLASS.

DATA gv_sum TYPE i.

START-OF-SELECTION.
  gv_sum = lcl_calc=>add( iv_a = 10 iv_b = 20 ).
  WRITE gv_sum.""", 'ABAP · 7.58'),
      ('h', '파라미터 비교'),
      ('table', ['하는 일', 'FORM (옛 문법)', 'METHOD'], [
        ['값을 받기만 해요', '<code>USING</code>', '<code>IMPORTING</code> (메서드 안에서 바꿀 수 없어요)'],
        ['받아서 바꾼 뒤 돌려줘요', '<code>CHANGING</code>', '<code>CHANGING</code>'],
        ['값을 밖으로 돌려줘요', '<code>CHANGING</code>으로 돌려줘요', '<code>EXPORTING</code>'],
        ['값 하나를 돌려줘요 (식 안에서 바로 써요)', '없어요', '<code>RETURNING</code>'],
      ]),
      ('warn', 'FORM의 <code>USING p</code>(VALUE 없음)는 원본을 받아서, FORM 안에서 바꾸면 밖의 변수도 바로 바뀌어요.'),
    ],
  },
  {
    'id': 'flow-fugr',
    'title': '함수 그룹이 메모리에 올라가는 흐름: CALL FUNCTION과 LOAD-OF-PROGRAM',
    'lead': '함수 그룹은 프로그램이 시작될 때가 아니라, 그 그룹의 함수 모듈을 처음 호출하는 순간 메모리에 올라가요. [[LOAD-OF-PROGRAM]]은 프로그램마다 따로 있어서, 함수 그룹의 LOAD-OF-PROGRAM은 그때 한 번 실행돼요.',
    'blocks': [
      ('fig', 'fugr_load'),
      ('h', '순서'),
      ('ol', [
        '[[SUBMIT]]·실행(F8)·트랜잭션으로 프로그램을 시작하면 새 내부 세션이 열리고 그 프로그램이 로드돼요. 이 프로그램이 메인 프로그램 그룹의 주 프로그램이에요. 리포트의 LOAD-OF-PROGRAM이 [[INITIALIZATION]]보다 먼저 실행돼요.',
        '함수 그룹은 이 시점에 로드되지 않아요. 코드에 [[CALL FUNCTION]]이 있어도 그 줄이 실행되지 않으면(IF 조건이 거짓 등) 끝까지 로드되지 않아요.',
        '아직 로드되지 않은 함수 그룹의 함수를 CALL FUNCTION으로 처음 부르면, 그 함수 그룹(메인 프로그램 SAPL&lt;그룹명&gt;)이 같은 내부 세션에 추가 프로그램 그룹으로 로드돼요. 함수 그룹의 LOAD-OF-PROGRAM이 호출된 함수보다 먼저 실행돼요.',
        '같은 내부 세션에서 같은 그룹의 함수를 다시 부르면 LOAD-OF-PROGRAM은 실행되지 않아요. 그룹 전역 데이터(TOP 인클루드)는 이전 값 그대로 남아 있어요.',
        '내부 세션이 끝나면 로드된 프로그램과 그 전역 데이터가 함께 사라져요. SUBMIT이나 트랜잭션으로 새 내부 세션이 열리면, 그 세션에서 함수 그룹을 쓸 때 다시 로드되고 LOAD-OF-PROGRAM도 다시 실행돼요.',
      ]),
      ('p', '자세한 규칙은 [[내부 세션 안의 프로그램 (프로그램 그룹)]]과 [[세션과 메모리 영역 (사용자 세션, ABAP 세션, 내부 세션)]]에 있어요.'),
      ('h', '프로그램 종류별 로드 시점'),
      ('table', ['프로그램', '로드 시점', 'LOAD-OF-PROGRAM 실행'], [
        ['실행 프로그램(<code>REPORT</code>)', 'F8·SUBMIT으로 시작할 때. 새 내부 세션의 메인 프로그램 그룹이 돼요.', '시작 직후, [[INITIALIZATION]] 전'],
        ['모듈 풀(<code>PROGRAM</code>)', '트랜잭션으로 시작할 때. 새 내부 세션의 메인 프로그램 그룹이 돼요.', '시작 직후'],
        ['함수 그룹([[FUNCTION-POOL]])', '그 그룹을 처음 밖에서 쓸 때(주로 첫 CALL FUNCTION). 추가 프로그램 그룹이 돼요.', '호출된 함수보다 먼저'],
        ['서브루틴 풀(<code>PROGRAM</code>)', '외부 PERFORM으로 처음 부를 때. 새 그룹을 만들지 않고 부른 쪽 프로그램 그룹에 실려요.', '호출된 FORM보다 먼저'],
      ]),
      ('h', '왜 미리 올리지 않나요?'),
      ('p', 'CALL FUNCTION은 함수 이름을 문자열로 받아요. 리터럴뿐 아니라 변수에 담은 이름도 돼요. 실행 중에 그 이름으로 함수 모듈과 소속 함수 그룹을 찾아서 불러요. 그래서 실제로 그 줄이 실행될 때 함수 그룹이 로드돼요. 없는 함수 이름이면 그 줄을 실행할 때 예외가 나고, 처리하지 않으면 런타임 오류가 나요.'),
      ('p', 'CALL FUNCTION 말고도 함수 그룹의 프로시저나 서브스크린을 처음 쓰면 로드돼요. 예를 들어 [[PERFORM subr(prog)]] 같은 외부 PERFORM으로 함수 그룹 안의 FORM을 부를 때, 함수 그룹의 화면을 서브스크린으로 넣을 때예요. 반대로 절대 타입 이름처럼 선언만 쓰려고 로드할 때는 LOAD-OF-PROGRAM이 실행되지 않아요.'),
      ('p', 'RFC([[CALL FUNCTION DESTINATION]])나 업데이트([[CALL FUNCTION ... IN UPDATE TASK]])로 부른 함수는 지금 내부 세션이 아니라 따로 열린 세션에서 실행돼요. 그래서 지금 세션의 그룹 전역 데이터를 같이 쓰지 않아요.'),
      ('h', '함수 그룹의 구성'),
      ('table', ['프로그램', '내용', '참고'], [
        ['<code>SAPL&lt;그룹명&gt;</code>', '함수 그룹의 실체인 메인 프로그램이에요. 인클루드 목록만 있어요.', 'F8로 직접 실행할 수 없어요'],
        ['<code>L&lt;그룹명&gt;TOP</code>', '[[FUNCTION-POOL]] 문과 그룹 전역 데이터', '그룹 안 모든 함수가 같이 써요'],
        ['<code>L&lt;그룹명&gt;UXX</code>', '함수 모듈 인클루드 목록', '시스템이 관리해요'],
        ['<code>L&lt;그룹명&gt;U01</code>, U02 …', '함수 모듈 하나당 인클루드 하나([[FUNCTION]] … ENDFUNCTION)', 'SE37에서 만들면 생겨요'],
      ]),
      ('p', '그룹 안 함수들은 메인 프로그램 SAPL&lt;그룹명&gt; 하나로 묶여 컴파일돼요. 그래서 한 함수를 고치고 활성화할 때 그룹 전체가 함께 검사돼요.'),
      ('h', '코드 예 (7.58 문법)'),
      ('code', """* 함수 그룹 Z_CUST (이름은 예시)
* --- 인클루드 LZ_CUSTTOP: 그룹 전역 데이터
FUNCTION-POOL z_cust.
DATA gt_cust_buffer TYPE SORTED TABLE OF zcust_master   " 예시 테이블
                    WITH UNIQUE KEY kunnr.

* --- TOP 뒤에 넣은 별도 인클루드(관례, 이름은 예시)
LOAD-OF-PROGRAM.
  " 함수 그룹이 이 내부 세션에 처음 로드될 때 한 번만 실행돼요
  SELECT * FROM zcust_master
    INTO TABLE @gt_cust_buffer.

* --- 함수 모듈 Z_GET_CUST (인클루드 LZ_CUSTU01)
FUNCTION z_get_cust.
*"  IMPORTING VALUE(IV_KUNNR) TYPE ZCUST_MASTER-KUNNR
*"  EXPORTING VALUE(ES_CUST)  TYPE ZCUST_MASTER
*"  EXCEPTIONS NOT_FOUND
  READ TABLE gt_cust_buffer INTO es_cust
       WITH TABLE KEY kunnr = iv_kunnr.
  IF sy-subrc <> 0.
    RAISE not_found.
  ENDIF.
ENDFUNCTION.""", '함수 그룹 쪽 · ABAP 7.58'),
      ('code', """REPORT zr_fugr_demo.

PARAMETERS pa_kunnr TYPE zcust_master-kunnr.

DATA gs_cust TYPE zcust_master.

START-OF-SELECTION.
  " 첫 호출: 함수 그룹이 로드되고 LOAD-OF-PROGRAM이 먼저 실행돼요
  CALL FUNCTION 'Z_GET_CUST'
    EXPORTING  iv_kunnr  = pa_kunnr
    IMPORTING  es_cust   = gs_cust
    EXCEPTIONS not_found = 1
               OTHERS    = 2.

  " 두 번째 호출: 이미 로드돼 있어서 함수만 실행돼요(버퍼를 다시 읽지 않아요)
  CALL FUNCTION 'Z_GET_CUST'
    EXPORTING  iv_kunnr  = pa_kunnr
    IMPORTING  es_cust   = gs_cust
    EXCEPTIONS not_found = 1
               OTHERS    = 2.""", '호출 쪽 · ABAP 7.58'),
      ('warn', '버퍼에 읽어 둔 데이터는 그 사이 다른 사용자가 DB를 바꿔도 갱신되지 않아요. 자주 바뀌는 트랜잭션 데이터는 버퍼링하지 말고 거의 안 바뀌는 마스터 데이터에만 써요. 호출마다 새로 시작해야 하는 값은 그룹 전역 변수가 아니라 함수 안의 지역 변수로 선언해요.'),
      ('h', '직접 확인하기'),
      ('ol', [
        '함수 그룹의 LOAD-OF-PROGRAM에 [[BREAK-POINT]]를 넣고 리포트를 실행하면, 첫 CALL FUNCTION 줄이 실행될 때 멈춰요. 두 번째 호출에서는 멈추지 않아요. 실습 뒤에는 꼭 지워요.',
        '디버거에서 로드된 프로그램 목록을 보는 도구로 SAPL&lt;그룹명&gt;이 언제 목록에 나타나는지 확인해요. 도구 이름과 위치는 시스템에서 확인해요.',
      ]),
      ('ver', '7.58에서 함수 모듈은 폐기된 문법이 아니에요. 다만 새로 만드는 재사용 로직은 클래스와 메서드를 권장해요. 클래스 풀도 처음 밖에서 쓰일 때 추가 프로그램 그룹으로 로드돼요. 클래스 풀에는 프로그램 생성자(LOAD-OF-PROGRAM)가 없고, 전역 클래스의 정적 생성자(<code>CLASS-METHODS class_constructor</code>)가 그 역할을 해요.'),
    ],
  },
  {
    'id': 'flow-itab',
    'title': '데이터 읽고 인터널 테이블로 처리하기',
    'lead': 'DB에서 필요한 줄을 한 번에 인터널 테이블로 읽고, 그 안에서 한 줄씩 꺼내 처리해요.',
    'blocks': [
      ('p', '읽고 → 정렬하고 → 한 줄씩 처리하는 순서가 기본이에요. 필요하면 한 줄만 찾거나 줄을 추가해요.'),
      ('ul', [
        '[[SELECT]] … <code>INTO TABLE</code>: 조건에 맞는 줄을 한 번에 읽어요. sy-subrc가 0이면 1줄 이상, 4면 없음이에요. 읽은 줄 수는 sy-dbcnt예요.',
        '[[SORT itab]]: 보여 줄 순서로 정렬해요.',
        '[[LOOP AT itab]] … <code>INTO</code>: 한 줄씩 구조체 변수에 복사해 꺼내요.',
        '[[MODIFY itab]]: 구조체 변수에서 바꾼 값을 그 줄에 다시 반영해요.',
        '[[READ TABLE itab]]: 줄 하나만 찾아 꺼내요.',
        '[[APPEND]]: 맨 끝에 줄을 추가해요.',
      ]),
      ('code', """DATA gt_info TYPE STANDARD TABLE OF spfli WITH EMPTY KEY.

SELECT *
  FROM spfli
  WHERE carrid = @pa_carr
  INTO TABLE @gt_info.
IF sy-subrc <> 0.          " 한 줄도 없음
  RETURN.
ENDIF.
WRITE: / sy-dbcnt.         " 읽은 줄 수

SORT gt_info BY carrid connid.""", 'ABAP · 7.58'),
      ('h', '꺼내고, 바꾸고, 반영하기'),
      ('fig', 'fig7'),
      ('p', '그림의 gt_info는 CARRID, CONNID, CFLAG 필드가 있는 예시 구조예요. CFLAG는 취소 표시(X)를 담는 필드로 가정했어요.'),
      ('h', '찾기와 더하기'),
      ('fig', 'fig8'),
      ('fig', 'fig6'),
      ('ver', '그림에 쓴 문장(LOOP AT … INTO, MODIFY … FROM, READ TABLE … WITH KEY, APPEND … TO)은 7.58에서도 그대로 써요. 7.40부터는 <code>INTO DATA(gs_info)</code> 인라인 선언, 테이블 식 <code>gt_info[ carrid = \'AA\' ]</code>도 쓸 수 있어요.'),
    ],
  },
  {
    'id': 'flow-join',
    'title': 'JOIN 결과 차이',
    'lead': '[[SELECT, JOIN]]은 두 테이블을 이어 한 번에 읽어요. INNER와 LEFT OUTER는 짝이 없는 줄을 다르게 다뤄요.',
    'blocks': [
      ('fig', 'fig9'),
      ('ul', [
        'INNER JOIN: 양쪽에 짝이 있는 줄만 나와요.',
        'LEFT OUTER JOIN: 왼쪽(FROM) 테이블의 줄은 모두 나와요. 오른쪽에 짝이 없으면 오른쪽 필드는 초기값(빈 값)이에요.',
      ]),
      ('code', """SELECT a~carrid, a~carrname, b~connid
  FROM scarr AS a
  LEFT OUTER JOIN spfli AS b
    ON a~carrid = b~carrid
  INTO TABLE @DATA(gt_list).""", 'ABAP · 7.58'),
      ('warn', '텍스트 테이블은 언어마다 줄이 있어요. LEFT OUTER JOIN의 ON 조건에 <code>b~spras = @sy-langu</code>를 같이 적어야 로그인 언어 한 줄만 붙어요. WHERE에 적으면 텍스트가 없는 줄이 빠져서 INNER JOIN처럼 돼요.'),
    ],
  },
  {
    'id': 'flow-f4',
    'title': 'Search Help 값 흐름 (IMP · EXP)',
    'lead': '입력 칸에서 값 목록(F4)을 누르면 Search Help가 화면과 값을 주고받아요. Search Help는 SE11에서 만드는 Dictionary 객체예요.',
    'blocks': [
      ('fig', 'fig10'),
      ('ul', [
        'IMP: 화면에 이미 입력된 값을 받아 검색 조건으로 써요.',
        'EXP: 목록에서 고른 줄의 값을 화면 입력 칸에 돌려줘요.',
      ]),
      ('p', '수업에서는 Structure 필드에 Search Help를 연결하는 방식을 많이 썼어요. Data Element에도 연결할 수 있어요. [[PARAMETERS]]에 <code>MATCHCODE OBJECT</code>로 직접 붙일 수도 있지만, 권하지 않는 방식이라고 했어요.'),
    ],
  },
  {
    'id': 'flow-dynpro',
    'title': '화면 프로그램 흐름: PBO, 화면, PAI, 다음 화면',
    'lead': '화면 프로그램(Module Pool)은 트랜잭션으로 시작해서 [[dynpro: PROCESS (PBO, PAI, POH, POV)]]의 PBO → 화면 → PAI를 되풀이해요. 다음 화면이 0이 되면 끝나요.',
    'blocks': [
      ('fig', 'dynflow'),
      ('h', '순서'),
      ('ol', [
        '[[SE93]]으로 만든 트랜잭션을 실행해요. 프로그램이 새 내부 세션에 올라가고, 트랜잭션에 적힌 첫 화면(예: 100)이 정해져요. Module Pool은 실행(F8)으로 바로 돌릴 수 없어요.',
        'PBO: 흐름 로직의 PROCESS BEFORE OUTPUT에서 [[dynpro: MODULE (흐름 로직에서 부르기)]]로 OUTPUT 모듈을 불러요. 여기서 [[SET PF-STATUS]]와 [[SET TITLEBAR]]로 GUI Status와 제목을 정해요.',
        'PBO가 끝나면 ABAP 변수의 값이 같은 이름의 화면 필드로 옮겨지고 화면이 떠요.',
        '사용자가 기능 코드가 붙은 버튼·메뉴·기능 키를 누르면 PAI가 시작돼요. 기능 코드는 sy-ucomm과 OK Code 필드에 들어가요. [[기능 코드와 OK_CODE (사용자 동작)]]',
        'PAI: 화면 필드 값이 ABAP 변수로 옮겨지고, PROCESS AFTER INPUT에서 INPUT 모듈을 불러요. 보통 <code>CASE sy-ucomm</code>으로 버튼마다 처리해요.',
        'PAI가 끝나면 다음 화면으로 가요. 다음 화면은 화면 속성의 Next Screen 값이고, 기본값은 자기 번호예요. 그래서 바꾸지 않으면 같은 화면의 PBO부터 다시 시작해요. [[화면 순서 (다음 화면과 화면 흐름)]]',
      ]),
      ('h', '끝내거나 다른 화면으로 가는 방법'),
      ('table', ['문장', '하는 일', '언제'], [
        ['[[LEAVE SCREEN]] <code>LEAVE TO SCREEN 0</code>', '다음 화면을 0으로 정하고 지금 화면을 바로 끝내요. 화면 순서가 끝나서, 트랜잭션으로 시작했으면 프로그램이 끝나요.', 'BACK, CANC'],
        ['[[SET SCREEN]] <code>SET SCREEN 200</code>', '다음 화면만 바꿔요. PAI의 나머지 문장은 계속 실행돼요.', '처리를 마치고 다른 화면으로'],
        ['[[LEAVE PROGRAM]]', '프로그램을 바로 끝내요. 화면 순서와 관계없어요.', 'EXIT'],
        ['[[CALL SCREEN]] <code>CALL SCREEN 200</code>', '지금 화면 위에 새 화면 순서를 쌓아요. 그 순서가 0으로 끝나면 CALL SCREEN 다음 문장으로 돌아와요.', '팝업, 하위 화면'],
      ]),
      ('h', '코드 예 (수업 형태)'),
      ('code', """* 흐름 로직 (Screen 0100, SE51 또는 SE80)
PROCESS BEFORE OUTPUT.
  MODULE status_0100.

PROCESS AFTER INPUT.
  MODULE user_command_0100.

* Include MZC30501O01 (PBO 모듈, 이름은 예시)
MODULE status_0100 OUTPUT.
  SET PF-STATUS 'S100'.     " 더블클릭해서 SE41로 만들어요
  SET TITLEBAR 'T100'.
ENDMODULE.

* Include MZC30501I01 (PAI 모듈, 이름은 예시)
MODULE user_command_0100 INPUT.
  CASE sy-ucomm.
    WHEN 'BACK' OR 'CANC'.
      LEAVE TO SCREEN 0.    " 화면 순서 끝 → 프로그램 끝
    WHEN 'EXIT'.
      LEAVE PROGRAM.
  ENDCASE.
ENDMODULE.""", 'ABAP · 화면 프로그램'),
      ('ul', [
        '흐름 로직에는 DATA 같은 선언을 쓸 수 없어요. 변수는 TOP include(예: MZC30501TOP)에 선언해요.',
        'Module Pool에서는 [[START-OF-SELECTION]] 같은 실행 프로그램 이벤트가 일어나지 않아요. [[LOAD-OF-PROGRAM]]은 일어나요.',
        '모듈 이름 끝의 _0100은 관례예요. 같은 모듈을 여러 화면의 흐름 로직에서 불러도 돼요. 화면마다 다르게 하려면 sy-dynnr을 봐요.',
        '화면 번호 1000은 쓰지 않아요. 실행 프로그램의 기본 선택 화면 번호예요. 0번 화면은 만들 수 없어요.',
      ]),
      ('warn', 'BACK 기능 코드를 GUI Status에 만들어도 PAI에서 처리하지 않으면 화면이 닫히지 않아요. 다음 화면이 자기 번호라서 같은 화면이 PBO부터 다시 그려져요.'),
      ('p', '수업 정리 노트 <a href="../#ch-14">14장 화면 프로그램</a>에 만드는 순서와 그림 11이 있어요.'),
    ],
  },
]

# 키워드 페이지에 바로 보여 줄 그림
KWFIG = {
  'LOAD-OF-PROGRAM': ['ev', 'fugr_load'], 'INITIALIZATION': ['ev'], 'AT SELECTION-SCREEN': ['ev'], 'START-OF-SELECTION': ['ev'],
  'EXIT': ['fig3', 'exit_ev'], 'STOP': ['stop_ev'], 'RETURN': ['ret_meth'],
  'MESSAGE': ['fig5'], 'LEAVE LIST-PROCESSING': ['fig5'],
  'PERFORM': ['fig4'], 'METHOD': ['meth'], 'METHODS': ['meth'],
  'APPEND': ['fig6'], 'MODIFY itab': ['fig7'], 'LOOP AT itab': ['fig7'], 'READ TABLE itab': ['fig8'],
  'SELECT, JOIN': ['fig9'],
  '화면 순서 (다음 화면과 화면 흐름)': ['dynflow'],
  'CALL FUNCTION': ['fugr_load'],
  'FUNCTION-POOL': ['fugr_load'],
}

# 원본 전체 묶음 1 (내부 데이터 처리)
KWFIG.update({
  '업캐스트·다운캐스트 (=, ?=)': ['cast'], 'CAST #( )': ['cast'],
  '문자열 함수 공통 파라미터 (val, sub, off, len, occ, case, pcre)': ['offlen'], 'substring( )': ['offlen'],
  '메시 (Mesh)': ['mesh'], '메시 경로 처리 (LOOP, FOR, INSERT, MODIFY, DELETE mesh_path)': ['mesh'],
  'RTTS (CL_ABAP_TYPEDESCR, 실행 중 타입 정보)': ['rtts'],
})

# 묶음별 그림 연결 (notes/abap/dict_add/b*_kwfig.json: {"키워드": ["그림id", ...]})
import glob as _g, json as _j, os as _o
for _f in sorted(_g.glob(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)), 'dict_add', '*_kwfig.json'))):
    for _k, _v in _j.load(open(_f, encoding='utf-8')).items():
        KWFIG[_k] = list(dict.fromkeys(KWFIG.get(_k, []) + _v))
