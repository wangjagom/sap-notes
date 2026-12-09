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
    'id': 'flow-map',
    'title': 'ABAP 프로그램이 실행되는 전체 흐름 (지도)',
    'lead': '트랜잭션이나 F8로 프로그램을 실행하면 무엇이 어디에 올라가고, 어떤 순서로 돌고, 언제 DB에 저장되는지를 한 장으로 보여 주는 지도예요. 각 단계는 자세한 흐름으로 이어져요.',
    'blocks': [
      ('fig', 'flow_map'),
      ('p', '로그온하면 사용자 세션이 열리고, 창(ABAP 세션)마다 ABAP Memory가 하나씩 있어요. 프로그램을 부를 때마다 내부 세션이 새로 생기고, 그 프로그램과 데이터·객체는 그 내부 세션 안에만 있어요. 자세한 내용은 [[세션과 메모리 영역 (사용자 세션, ABAP 세션, 내부 세션)]]과 [[내부 세션 안의 프로그램 (프로그램 그룹)]]에 있어요.'),
      ('table', ['문서 용어', '수업·화면에서 부르는 이름', '뜻'], [
        ['<span>AS 인스턴스</span>', '<span>SAP 인스턴스, 애플리케이션 서버</span>', '<span>한 SAP 시스템은 DB 하나에 AS 인스턴스를 여러 개 둘 수 있어요. 인스턴스가 하나뿐이면 그 인스턴스가 멈출 때 아무도 접속하지 못해요. 그래서 운영 시스템은 보통 2개 이상 둬요.</span>'],
        ['<span>사용자 세션 (User Session)</span>', '<span>유저 세션</span>', '<span>로그온 한 번에 하나 생겨요. [[SM04]]에서 로그온한 사용자와 세션을 봐요.</span>'],
        ['<span>ABAP 세션</span>', '<span>익스터널 세션(External Session), 창(윈도우)</span>', '<span>SAP GUI 창 하나예요. 사용자 세션 하나에 여러 개 열 수 있어요(문서상 최대 16개, 실제 수는 시스템 설정이라 시스템에서 확인해요).</span>'],
        ['<span>내부 세션 (Internal Session)</span>', '<span>인터널 세션</span>', '<span>프로그램을 실행할 때마다 생기고, 한 창에 최대 9개까지 쌓여요.</span>'],
        ['<span>추가 프로그램 그룹 (Additional Program Group)</span>', '<span>오디셔널 프로그램</span>', '<span>같은 내부 세션 안에 나중에 올라온 함수 그룹·클래스 풀이에요. 처음 쓸 때 올라와요. 문서 용어는 "추가 프로그램 그룹"이에요.</span>'],
      ]),
      ('p', '화면 단계(dialog step) 하나는 비어 있는 Dialog Work Process 하나가 맡아 처리해요. 화면 단계는 버튼을 누른 뒤 PAI부터 다음 화면 PBO까지예요. 다음 화면 단계는 다른 Work Process가 맡을 수 있어요. 그래서 화면 단계가 끝날 때마다 암묵적 DB 커밋이 일어나요({{flow-save}}). 지금 일하는 Work Process는 [[SM50]]에서 봐요.'),
      ('h', '단계별로 이어지는 흐름'),
      ('table', ['단계', '일어나는 일', '자세히 보기', '배우는 시점'], [
        ['① 실행 시작', '트랜잭션·실행(F8)·[[SUBMIT]]으로 프로그램을 시작하면 새 내부 세션이 열리고 그 프로그램이 로드돼요. 이 프로그램이 주 프로그램 그룹의 주 프로그램이에요.', '[[세션과 메모리 영역 (사용자 세션, ABAP 세션, 내부 세션)]], [[실행 프로그램 흐름 (SUBMIT 뒤)]]', '기초'],
        ['② 리포트 이벤트', '[[LOAD-OF-PROGRAM]] → [[INITIALIZATION]] → 선택 화면 → [[START-OF-SELECTION]] 순서로 런타임 환경이 이벤트 블록을 불러요.', '{{flow-events}}, {{flow-leave}}, {{flow-message}}', '기초'],
        ['③ 화면 프로그램', '트랜잭션으로 시작한 Module Pool은 PBO → 화면 → PAI → 다음 화면을 되풀이해요. 다음 화면이 0이면 끝나요.', '{{flow-dynpro}}, {{flow-screen}}', '화면 단원'],
        ['④ 데이터 읽기', '[[SELECT]]로 읽은 줄을 인터널 테이블에 담고, [[LOOP AT itab]]으로 한 줄씩 꺼내 출력해요.', '{{flow-itab}}, {{flow-join}}, {{flow-f4}}', '기초~SE11'],
        ['⑤ 모듈 호출', 'FORM, 함수 모듈, 메서드를 불러요. 다른 프로그램(함수 그룹, 전역 클래스)은 처음 쓸 때 지금 내부 세션에 추가 프로그램 그룹으로 올라와요.', '{{flow-call}}, {{flow-fugr}}, [[프로시저 호출 (내부·외부, 프로그램 그룹)]]', '모듈화 단원'],
        ['⑥ 저장', '잠금 → 쓰기 → [[COMMIT WORK]] 순서예요. 화면이 바뀔 때마다 암묵적 DB 커밋이 일어나요.', '{{flow-save}}', '저장·LUW 단원'],
        ['⑦ 다른 프로그램 호출', '[[SUBMIT]] … AND RETURN, [[CALL TRANSACTION]]은 내부 세션을 위에 쌓아요. AND RETURN 없는 SUBMIT은 지금 내부 세션을 바꾸고, [[LEAVE TO TRANSACTION]]은 모두 지우고 새로 시작해요.', '{{flow-callprog}}', '프로그램 호출 단원'],
        ['⑧ 종료', '주 프로그램이 끝나면 내부 세션이 닫히고, 그 안에 로드된 프로그램과 데이터·객체가 함께 사라져요. 쌓인 내부 세션이었으면 부른 프로그램으로 돌아가요.', '{{flow-callprog}}, [[LEAVE PROGRAM]]', '프로그램 호출 단원'],
      ]),
      ('h', '처음 읽는 순서'),
      ('ol', [
        '{{flow-map}}: 프로그램은 내부 세션 안에서 돌고, 내부 세션은 ABAP 세션, ABAP 세션은 사용자 세션 안에 있어요.',
        '{{flow-events}}: 실행 프로그램은 코드에 적은 순서가 아니라 런타임 환경이 정한 이벤트 순서로 돌아가요.',
        '{{flow-leave}}: EXIT는 가장 안쪽 반복문만, RETURN은 처리 블록 전체를 끝내요.',
        '{{flow-message}}: E 메시지는 AT SELECTION-SCREEN에서 내야 입력 화면에 머물러 고칠 수 있어요.',
        '{{flow-itab}}: LOOP에서 꺼낸 구조체는 복사본이라 MODIFY를 해야 테이블 줄이 바뀌어요.',
        '{{flow-join}}: INNER JOIN은 짝이 있는 줄만, LEFT OUTER JOIN은 왼쪽 테이블 줄을 모두 남겨요.',
        '{{flow-f4}}: IMP는 화면 값을 검색 조건으로 받고, EXP는 고른 값을 화면으로 돌려줘요.',
        '{{flow-call}}: FORM은 위치(순서)로, 메서드는 이름으로 파라미터를 짝지어요.',
        '{{flow-fugr}}: 함수 그룹은 첫 CALL FUNCTION 때 로드되고, 그룹 전역 데이터는 내부 세션이 끝날 때까지 남아요.',
        '{{flow-dynpro}}: PAI에서 끝내지 않으면 다음 화면이 자기 번호라서 PBO부터 다시 돌아요.',
        '{{flow-screen}}: 버튼이나 Enter를 누를 때마다 PAI → 다음 화면 PBO → 화면 다시 보내기가 한 바퀴 돌아요.',
        '{{flow-save}}: DB 변경은 COMMIT WORK로 확정되고, 화면이 바뀌면 암묵적 DB 커밋이 일어나요.',
        '{{flow-callprog}}: SUBMIT … AND RETURN과 CALL TRANSACTION은 내부 세션을 쌓고, LEAVE TO TRANSACTION은 모두 지워요.',
      ]),
      ('h', '흐름을 익히는 방법'),
      ('p', '먼저 각 흐름의 그림과 순서 목록만 읽고 전체 순서를 잡아요. 그다음 링크된 키워드 페이지는 그 흐름에서 쓰이는 부분만 읽어요. 마지막으로 흐름의 코드 예를 디버거에서 한 단계씩 실행(F5)하면서 정말 그 순서로 도는지 확인해요.'),
    ],
  },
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
      ('h', '화면 프로그램에서: S와 I가 보이는 때'),
      ('fig', 'msg_s'),
      ('p', 'S는 처리를 멈추지 않아요. 메시지를 담아 두었다가 <b>다음에 SAP GUI로 보내지는 화면</b>의 상태 표시줄에 보여 줘요. 이미 떠 있는 화면에는 새로 쓸 수 없어서예요. I는 그 자리에서 대화 상자로 보여 주고, 사용자가 닫을 때까지 MESSAGE 줄에서 기다렸다가 다음 줄부터 계속해요.'),
      ('code', """* 100번 PAI (수업 형태, 메시지 클래스는 예시)
WHEN 'SEARCH'.
  MESSAGE s001(zmc05c) WITH 'Call Screen - Bef'.
  CALL SCREEN 200.      " S 메시지는 200번 화면 상태 표시줄에 보여요
* s 대신 i로 쓰면 CALL SCREEN 전에 대화 상자가 먼저 떠요""", 'ABAP · 화면 프로그램'),
      ('table', ['보낸 곳', 'S', 'I', 'E'], [
        ['<span>PAI 모듈</span>', '<span>다음 화면 상태 표시줄</span>', '<span>바로 대화 상자, 닫으면 계속</span>', '<span>PAI를 멈추고 PBO 없이 지금 화면으로 돌아가요</span>'],
        ['<span>PBO 모듈, INITIALIZATION</span>', '<span>곧 보내지는 이 화면 상태 표시줄</span>', '<span>S로 바뀌어 처리돼요</span>', '<span>A로 바뀌어 프로그램이 끝나요</span>'],
        ['<span>AT SELECTION-SCREEN</span>', '<span>다음 화면 상태 표시줄</span>', '<span>바로 대화 상자</span>', '<span>입력 화면으로 돌아가 다시 입력받아요</span>'],
        ['<span>START-OF-SELECTION</span>', '<span>다음 화면(리스트) 상태 표시줄</span>', '<span>바로 대화 상자</span>', '<span>프로그램이 끝나요(입력 화면으로 못 돌아가요)</span>'],
      ]),
      ('p', '전체 표(A, W, X와 POH·POV, 리스트 이벤트, 배치·백그라운드·RFC)는 [[메시지 동작 (처리 환경별)]]에 있어요. 원문 제목은 Behavior of Messages(Messages in Dialog Processing)예요. 시스템의 DEMO_MESSAGES 프로그램으로 직접 확인할 수 있어요. 화면이 보내지는 한 바퀴는 {{flow-screen}}을 봐요.'),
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
      ('fig', 'b11_call_proc'),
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
      ('p', '수업에서는 이렇게 나중에 올라온 함수 그룹을 "오디셔널 프로그램(Additional Program)"이라고도 불러요. 문서 용어로는 추가 프로그램 그룹(Additional Program Group)이에요. 처음 실행한 프로그램이 있는 쪽은 메인 프로그램 그룹(Main Program Group)이에요.'),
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
      ('fig', 'b11_prog_group'),
      ('table', ['프로그램', '내용', '참고'], [
        ['<code>SAPL&lt;그룹명&gt;</code>', '함수 그룹의 실체인 메인 프로그램이에요. 인클루드 목록만 있어요.', 'F8로 직접 실행할 수 없어요'],
        ['<code>L&lt;그룹명&gt;TOP</code>', '[[FUNCTION-POOL]] 문과 그룹 전역 데이터', '그룹 안 모든 함수가 같이 써요'],
        ['<code>L&lt;그룹명&gt;UXX</code>', '함수 모듈 인클루드 목록', '시스템이 관리해요'],
        ['<code>L&lt;그룹명&gt;U01</code>, U02 …', '함수 모듈 하나당 인클루드 하나([[FUNCTION]] … ENDFUNCTION)', 'SE37에서 만들면 생겨요'],
      ]),
      ('p', '그룹 안 함수들은 메인 프로그램 SAPL&lt;그룹명&gt; 하나로 묶여 컴파일돼요. 그래서 한 함수를 고치고 활성화할 때 그룹 전체가 함께 검사돼요.'),
      ('h', '함수 모듈을 만들 때 알아 둘 것 (SE37)'),
      ('table', ['항목', '내용', '참고'], [
        ['<span>프로그램 Type</span>', '<span>함수 그룹 메인 프로그램은 Type F예요. 실행 프로그램은 1, 모듈 풀은 M, 클래스 풀은 K, Include는 I, 서브루틴 풀은 S예요.</span>', '<span>[[ABAP 프로그램 유형]]</span>'],
        ['<span>이름</span>', '<span>함수 그룹 ZFGC05의 메인 프로그램은 SAPLZFGC05예요. SAPL로 시작하면 함수 그룹이에요.</span>', '<span>이름은 예시예요</span>'],
        ['<span>활성화 순서</span>', '<span>새로 만든 객체는 처음에 inactive예요. 함수 그룹을 먼저 활성화해야 그 안의 함수 모듈을 활성화하고 쓸 수 있어요.</span>', '<span>활성화(Ctrl+F3)</span>'],
        ['<span>변수 범위</span>', '<span>FUNCTION … ENDFUNCTION 안의 DATA는 지역 변수라서 호출마다 새로 시작해요. TOP Include의 DATA는 그룹 전역 변수라서 같은 내부 세션 동안 남아요.</span>', '<span>[[FUNCTION]]</span>'],
        ['<span>Attributes의 Processing Type</span>', '<span>Normal(일반), Remote-Enabled(RFC로 다른 시스템에서 호출), Update Module(업데이트 작업)이에요. Update Module은 V1(먼저, 중요한 변경)과 V2(V1 뒤, 통계처럼 덜 중요한 변경)로 나뉘어요.</span>', '<span>[[CALL FUNCTION ... IN UPDATE TASK]]</span>'],
        ['<span>그룹 크기</span>', '<span>함수 하나를 불러도 그룹 전체가 메모리에 올라가고 전역 데이터를 같이 써요. 그래서 관련된 함수만 작게 묶어요(수업 기준: 5개 안팎).</span>', '<span>설계 조언</span>'],
        ['<span>파라미터 이름</span>', '<span>iv_(Importing 값), ev_(Exporting), cv_(Changing), it_·et_(테이블)처럼 앞글자로 방향을 나타내요.</span>', '<span>이름 관례</span>'],
      ]),
      ('p', '수업에서는 함수 모듈 안에 기본 조건만 두고 처리는 서브루틴(FORM)으로 나눠요. 7.58 문서에서 서브루틴은 폐기된 문법이라, 새 코드에서는 메서드로 나누는 것을 권장해요.'),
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
    'id': 'flow-callprog',
    'title': '다른 프로그램 부르기: SUBMIT, CALL TRANSACTION과 내부 세션',
    'lead': '다른 프로그램을 부르는 문장마다 내부 세션을 쌓을지, 바꿀지, 새로 시작할지가 달라요. 그래서 돌아올 수 있는지와 값을 넘기는 방법도 달라요.',
    'blocks': [
      ('fig', 'callprog_stack'),
      ('p', '한 ABAP 세션(창) 안에서 서로 불러 이어진 프로그램들을 호출 순서(call sequence)라고 해요. 호출 순서의 내부 세션은 스택처럼 쌓여요. 메모리 층은 [[세션과 메모리 영역 (사용자 세션, ABAP 세션, 내부 세션)]]에 있어요.'),
      ('fig', 'b10_session'),
      ('h', '문장별 비교'),
      ('table', ['문장', '내부 세션', '돌아오나요', '값 넘기기'], [
        ['[[CALL FUNCTION]], 외부 [[PERFORM]]', '새 내부 세션을 만들지 않아요. 같은 내부 세션에서 실행되고, 함수 그룹은 처음 부를 때 추가 프로그램 그룹으로 올라와요. {{flow-fugr}}', '네. 호출한 문장 다음으로 돌아와요.', '파라미터(EXPORTING, IMPORTING, CHANGING, TABLES)'],
        ['[[SUBMIT]] … AND RETURN', '지금 호출 순서에 새 내부 세션을 쌓아요. 부른 쪽 내부 세션과 지금 SAP LUW는 그대로 남아요.', '네. 불린 프로그램이 끝나면 SUBMIT 다음 문장부터 계속해요.', 'WITH(선택 화면 값), ABAP Memory'],
        ['[[CALL TRANSACTION]]', '지금 호출 순서에 새 내부 세션을 쌓아요. 부른 쪽 내부 세션과 지금 SAP LUW는 그대로 남아요.', '네. 트랜잭션이 끝나거나 [[LEAVE PROGRAM]]으로 나가면 CALL TRANSACTION 다음 문장부터 계속해요.', 'SPA/GPA(<code>AND SKIP FIRST SCREEN</code>과 함께), ABAP Memory'],
        ['[[SUBMIT]] (AND RETURN 없음)', '불린 프로그램의 내부 세션이 지금 내부 세션을 대신해요.', '아니요. 불린 프로그램이 끝나면 지금 프로그램을 시작한 곳으로 가요.', 'WITH(선택 화면 값)'],
        ['[[LEAVE TO TRANSACTION]]', '지금 호출 순서를 모두 끝내요. 쌓인 내부 세션을 모두 지우고, 새 내부 세션에서 트랜잭션을 시작해요.', '아니요. 트랜잭션이 끝나면 호출 순서의 첫 프로그램을 부른 곳으로 가요.', 'SPA/GPA. ABAP Memory는 지워져요.'],
        ['[[LEAVE PROGRAM]]', '지금 주 프로그램을 끝내고 그 내부 세션을 지워요.', 'CALL TRANSACTION이나 SUBMIT … AND RETURN으로 불렸으면 부른 곳 다음으로 돌아가요. LEAVE TO TRANSACTION이나 트랜잭션 코드로 시작했으면 호출 순서의 첫 프로그램을 부른 곳으로, AND RETURN 없는 SUBMIT으로 시작했으면 부른 프로그램을 시작한 곳으로 가요.', '—'],
      ]),
      ('warn', '한 호출 순서의 내부 세션은 최대 9개예요. SUBMIT … AND RETURN이나 CALL TRANSACTION으로 이 수를 넘기면 프로그램이 끝나고 호출 순서 전체가 지워져요.'),
      ('h', 'SAP LUW와 DB 커밋'),
      ('ul', [
        'SUBMIT … AND RETURN과 CALL TRANSACTION은 새 [[SAP LUW]]를 열지만 DB LUW는 새로 열지 않아요. 그래서 불린 프로그램의 DB 롤백이 부른 쪽에서 등록한 업데이트까지 지울 수 있어요. 문서는 이를 막으려면 부르기 전에 DB 커밋을 하라고 해요.',
        'AND RETURN 없는 SUBMIT, LEAVE TO TRANSACTION, LEAVE PROGRAM은 지금 SAP LUW를 끝내지만 등록한 업데이트를 실행하지 않아요. 그래서 그 전에 [[COMMIT WORK]]나 [[ROLLBACK WORK]]를 직접 써요. {{flow-save}}',
      ]),
      ('h', '값 넘기는 방법'),
      ('table', ['방법', '저장되는 곳', '어디까지 보이나요', '문장'], [
        ['선택 화면 값', '불린 프로그램의 선택 화면', 'SUBMIT으로 부르는 그 프로그램', '<code>SUBMIT … WITH</code> [[SUBMIT, 셀렉션 화면 값 넘기기 (WITH, USING SELECTION-SET)]]'],
        ['ABAP Memory', 'ABAP 세션', '같은 호출 순서의 프로그램끼리 함께 써요. 최상위 트랜잭션이 살아 있는 동안 남고, LEAVE TO TRANSACTION이면 지워져요.', '[[EXPORT]] … TO MEMORY ID, [[IMPORT]] … FROM MEMORY ID'],
        ['SPA/GPA 파라미터', '사용자 세션의 User Memory', '같은 로그온의 다른 창(ABAP 세션)과도 함께 써요. 다만 문서는 한 ABAP 세션 안에서 값을 넘길 때만 쓰라고 해요. 동시에 도는 창이 값을 바꿀 수 있어서예요.', '[[SET PARAMETER]], [[GET PARAMETER]]'],
      ]),
      ('ver', 'ABAP Memory에는 참조(객체 참조 등)를 넣을 수 없어요. 객체는 내부 세션 안에서만 살아서, 불린 프로그램에 객체를 넘기는 방법으로 쓸 수 없어요. 같은 MEMORY ID로 다시 EXPORT하면 이전 내용을 통째로 덮어써요.'),
      ('h', '코드 예 (7.58 문법)'),
      ('code', """REPORT zr_called.

PARAMETERS pa_carr TYPE spfli-carrid.

START-OF-SELECTION.
  SELECT *
    FROM spfli
    WHERE carrid = @pa_carr
    INTO TABLE @DATA(gt_spfli).

  " 부른 프로그램에 돌려줄 값을 ABAP Memory에 넣어요
  EXPORT spfli_tab = gt_spfli TO MEMORY ID 'ZR_CALLED_SPFLI'.""", '불리는 쪽 · 프로그램 이름은 예시'),
      ('code', """REPORT zr_caller.

PARAMETERS pa_carr TYPE spfli-carrid DEFAULT 'AA'.

DATA gt_spfli TYPE STANDARD TABLE OF spfli WITH EMPTY KEY.

START-OF-SELECTION.
  " 선택 화면 값은 WITH로 넘겨요. 선택 화면 없이 바로 실행돼요
  SUBMIT zr_called
    WITH pa_carr = pa_carr
    AND RETURN.

  " 여기부터는 zr_called가 끝난 뒤에 실행돼요
  IMPORT spfli_tab = gt_spfli FROM MEMORY ID 'ZR_CALLED_SPFLI'.
  IF sy-subrc <> 0.                       " 4: 찾지 못함
    MESSAGE s000(zmc05c) DISPLAY LIKE 'E'.
    RETURN.
  ENDIF.
  DELETE FROM MEMORY ID 'ZR_CALLED_SPFLI'.

  LOOP AT gt_spfli INTO DATA(gs_spfli).
    WRITE: / gs_spfli-carrid, gs_spfli-connid.
  ENDLOOP.""", '부르는 쪽 · ABAP 7.58'),
      ('ul', [
        'WITH 왼쪽 <code>pa_carr</code>는 불리는 프로그램의 파라미터 이름이고, 오른쪽은 지금 프로그램의 값이에요.',
        '불리는 프로그램이 WRITE로 리스트를 만들면 그 리스트가 먼저 보이고, 사용자가 리스트를 닫은 뒤에 돌아와요. 리스트가 비어 있으면 바로 돌아와요. [[실행 프로그램 흐름 (SUBMIT 뒤)]]',
        '선택 화면을 보여 주려면 <code>VIA SELECTION-SCREEN</code>을 붙여요.',
      ]),
      ('code', """SET PARAMETER ID 'CAR' FIELD pa_carr.   " User Memory에 넣어요
CALL TRANSACTION 'ZT02' WITH AUTHORITY-CHECK
                        AND SKIP FIRST SCREEN.""", 'CALL TRANSACTION · 트랜잭션 ZT02는 예시'),
      ('p', 'SET PARAMETER로 User Memory에 값을 넣어 두고, AND SKIP FIRST SCREEN으로 불린 트랜잭션의 첫 화면을 건너뛰어요. 첫 화면의 어느 입력 칸이 파라미터 ID CAR와 연결되는지는 시스템에서 확인해요.'),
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
    'id': 'flow-save',
    'title': '데이터 저장 흐름: 잠금, 쓰기, COMMIT WORK',
    'lead': 'DB에 쓰는 문장은 바로 확정되지 않아요. 잠금으로 다른 사람과 겹치지 않게 막고, [[COMMIT WORK]]로 확정하거나 [[ROLLBACK WORK]]로 취소해요.',
    'blocks': [
      ('fig', 'save_flow'),
      ('h', '순서'),
      ('ol', [
        'SE11에서 잠금 객체(Lock Object)를 만들고 활성화해요. 활성화하면 <code>ENQUEUE_</code>와 <code>DEQUEUE_</code> 뒤에 잠금 객체 이름이 붙은 함수 모듈 두 개가 생겨요(예: 잠금 객체 EZ_FL → ENQUEUE_EZ_FL, 이름은 예시). [[SAP 잠금 (ENQUEUE / DEQUEUE)]]',
        'ENQUEUE_ 함수 모듈을 [[CALL FUNCTION]]으로 불러 쓰려는 줄을 잠가요. 다른 사용자가 이미 잠갔으면 예외 FOREIGN_LOCK으로 끝나요. sy-subrc가 0이 아니면 쓰지 않고 메시지를 내요.',
        '[[INSERT dbtab]], [[UPDATE]], [[MODIFY dbtab]], [[DELETE dbtab]]로 써요. 문장마다 sy-subrc를 확인해요. INSERT는 같은 키가 있으면 4, UPDATE와 DELETE는 바뀐 줄이 없으면 4예요. 처리한 줄 수는 sy-dbcnt에 들어가요.',
        '모두 성공했으면 [[COMMIT WORK]]로 확정하고, 하나라도 실패했으면 [[ROLLBACK WORK]]로 지금 LUW의 변경을 모두 취소해요. 이미 COMMIT WORK한 변경은 ROLLBACK WORK로 되돌릴 수 없어요.',
        'DEQUEUE_ 함수 모듈로 잠금을 풀어요. 잠금이 언제 풀리는지는 ENQUEUE를 부를 때 넘긴 _SCOPE에 따라 달라요(아래 표).',
      ]),
      ('table', ['_SCOPE', '잠금이 풀리는 때'], [
        ['1', 'SAP LUW와 묶이지 않아요. DEQUEUE 함수 모듈을 부르거나 프로그램이 끝날 때 풀려요.'],
        ['2', '잠금을 업데이트에 넘겨요. 업데이트 함수 모듈을 등록한 뒤 COMMIT WORK나 ROLLBACK WORK로 SAP LUW가 끝나면 풀려요. 프로그램이 끝나도 업데이트가 끝날 때까지 남을 수 있어요.'],
        ['3', '프로그램과 업데이트 둘 다 풀어야 해요. 둘 중 마지막 쪽이 풀 때 완전히 풀려요.'],
      ]),
      ('p', '업데이트 함수 모듈 없이 직접 UPDATE를 하는 수업 코드는 COMMIT WORK 뒤에 DEQUEUE 함수 모듈을 불러 직접 풀어요. 지금 걸린 잠금은 [[SM12]]에서 봐요.'),
      ('p', '[[DB 잠금 (Database Lock)]]은 따로 있어요. INSERT, UPDATE 같은 문장을 실행하면 DB가 그 줄에 스스로 배타 잠금을 걸지만, 늦어도 다음 DB 커밋·롤백에서 풀려요. 그래서 여러 화면에 걸쳐 데이터를 지키려면 SAP 잠금을 써요. SAP 잠금은 ENQUEUE를 부르지 않는 프로그램은 막지 못해요.'),
      ('h', 'DB LUW와 SAP LUW'),
      ('fig', 'b11_sap_luw'),
      ('table', ['구분', 'DB LUW', 'SAP LUW'], [
        ['무엇', 'DB가 "전부 되거나 전부 안 되게" 처리하는 작업 묶음이에요. [[Database LUW (DB 커밋·롤백)]]', '여러 화면에 걸친 변경을 등록해 두었다가 한 번에 반영하는 ABAP의 방법이에요.'],
        ['끝나는 때', 'DB 커밋이나 DB 롤백. COMMIT WORK, ROLLBACK WORK도 열린 모든 DB 연결에 커밋·롤백을 일으켜요.', '[[COMMIT WORK]]나 [[ROLLBACK WORK]]'],
        ['화면이 바뀔 때', '화면 단계(dialog step)가 끝날 때마다 암묵적 DB 커밋이 일어나서 DB LUW가 끝나요. 다음 화면 단계는 다른 work process에서 돌 수 있기 때문이에요.', '끝나지 않아요. 등록해 둔 변경은 COMMIT WORK 때까지 기다려요.'],
        ['새 내부 세션', '[[SUBMIT]] … AND RETURN, [[CALL TRANSACTION]]은 DB LUW를 끝내지 않아요.', '새 내부 세션이 열리면 새 SAP LUW가 시작돼요.'],
        ['업데이트 함수 모듈', '—', '[[CALL FUNCTION ... IN UPDATE TASK]]로 등록하면 COMMIT WORK 때 업데이트 work process에서 실행돼요. ROLLBACK WORK는 등록을 지워요.'],
        ['서브루틴 등록', '—', '[[PERFORM ... ON COMMIT / ON ROLLBACK]]으로 등록한 FORM은 COMMIT WORK(또는 ROLLBACK WORK) 때 지금 work process에서 실행돼요.'],
      ]),
      ('p', '암묵적 DB 커밋은 화면 단계 끝 말고도 일어나요. 오류(E)·정보(I)·경고(W) 메시지를 보낼 때, sRFC·aRFC로 함수 모듈을 부를 때, <code>WAIT UP TO</code> 같은 문장에서도 일어나요. 그래서 화면 0100에서 UPDATE하고 화면 0200에서 ROLLBACK WORK를 해도 앞의 UPDATE는 되돌아가지 않아요. 여러 화면에 걸친 변경을 한 번에 확정하거나 취소하려면 SAP LUW(업데이트 함수 모듈)를 써요.'),
      ('h', '코드 예 (수업 형태)'),
      ('code', """REPORT zr_save_demo.

* zflight_copy 테이블, 잠금 객체 EZ_FL, 메시지 클래스는 예시예요
PARAMETERS: pa_carr  TYPE zflight_copy-carrid,
            pa_conn  TYPE zflight_copy-connid,
            pa_price TYPE zflight_copy-price.

START-OF-SELECTION.
  " ① 잠금
  CALL FUNCTION 'ENQUEUE_EZ_FL'
    EXPORTING
      mode_zflight_copy = 'E'
      carrid            = pa_carr
      connid            = pa_conn
    EXCEPTIONS
      foreign_lock      = 1
      system_failure    = 2
      OTHERS            = 3.
  IF sy-subrc <> 0.
    MESSAGE s000(zmc05c) DISPLAY LIKE 'E'.   " 다른 사람이 쓰는 중
    RETURN.
  ENDIF.

  " ② 쓰기
  UPDATE zflight_copy SET price = @pa_price
    WHERE carrid = @pa_carr
      AND connid = @pa_conn.

  " ③ 확정 또는 취소
  IF sy-subrc = 0.
    COMMIT WORK.
    MESSAGE s000(zmc05c).
  ELSE.
    ROLLBACK WORK.
    MESSAGE s000(zmc05c) DISPLAY LIKE 'E'.
  ENDIF.

  " ④ 잠금 해제
  CALL FUNCTION 'DEQUEUE_EZ_FL'
    EXPORTING
      mode_zflight_copy = 'E'
      carrid            = pa_carr
      connid            = pa_conn.""", 'ABAP · 7.58'),
      ('p', 'ENQUEUE_·DEQUEUE_ 함수 모듈의 파라미터 이름(MODE_테이블, 키 필드)은 잠금 객체에 따라 달라요. SE37에서 만들어진 함수 모듈의 파라미터를 확인해요. 키 필드를 비우면 그 필드의 모든 값이 잠겨요. 위 예는 FLDATE를 비워서 그 노선의 모든 날짜를 잠가요.'),
      ('h', '쓰기 문장을 쓸 때 주의'),
      ('ul', [
        '[[DELETE dbtab]]에서 WHERE 없이 <code>DELETE FROM ztc0501.</code>처럼 쓰면 현재 클라이언트의 모든 행이 지워져요. 쓰지 않아요.',
        '[[INSERT dbtab]], [[UPDATE]], [[MODIFY dbtab]], [[DELETE dbtab]]은 DB 데이터를 바로 바꿔요. 수업 단계에서는 연습용 Z 테이블에만 쓰고, SAP 표준 테이블은 이 문장으로 바꾸지 않아요.',
        '[[TABLES]]로 테이블 이름과 같은 작업 영역을 만들면 <code>MODIFY ztc0501.</code>처럼 FROM을, <code>SELECT ... FROM ztc0501.</code>처럼 INTO를 생략할 수 있어요. 7.58 문서에서 이 짧은 형태와 TABLES 작업 영역은 폐기된 문법이에요. FROM과 INTO를 직접 써요.',
        'DB 관리 화면(DBACOCKPIT)은 보기만 하고 설정을 바꾸지 않아요.',
      ]),
      ('warn', 'SE11의 외래 키와 카디널리티는 INSERT를 막지 않아요. ABAP SQL은 외래 키를 검사하지 않아요. 규칙은 쓰기 전에 프로그램에서 검사해요. [[DDIC: Foreign Key·Check Table]]'),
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
      ('fig', 'b11_gui'),
      ('h', '끝내거나 다른 화면으로 가는 방법'),
      ('table', ['문장', '하는 일', '언제'], [
        ['<span>[[LEAVE SCREEN]] <code>LEAVE TO SCREEN 0</code></span>', '다음 화면을 0으로 정하고 지금 화면을 바로 끝내요. 화면 순서가 끝나서, 트랜잭션으로 시작했으면 프로그램이 끝나요.', 'BACK, CANC'],
        ['<span>[[SET SCREEN]] <code>SET SCREEN 200</code></span>', '다음 화면만 바꿔요. PAI의 나머지 문장은 계속 실행돼요.', '처리를 마치고 다른 화면으로'],
        ['[[LEAVE PROGRAM]]', '프로그램을 바로 끝내요. 화면 순서와 관계없어요.', 'EXIT'],
        ['<span>[[CALL SCREEN]] <code>CALL SCREEN 200</code></span>', '지금 화면 위에 새 화면 순서를 쌓아요. 그 순서가 0으로 끝나면 CALL SCREEN 다음 문장으로 돌아와요.', '팝업, 하위 화면'],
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
      ('p', '버튼을 누를 때마다 서버와 SAP GUI 사이에서 무슨 일이 일어나는지는 {{flow-screen}}에 있어요.'),
      ('p', '수업 정리 노트 <a href="../#ch-14">14장 화면 프로그램</a>에 만드는 순서와 그림 11이 있어요.'),
    ],
  },
  {
    'id': 'flow-screen',
    'title': '화면이 다시 그려지는 흐름: 대화 단계(dialog step)',
    'lead': '버튼이나 Enter를 누를 때마다 SAP GUI와 서버 사이에 한 바퀴가 돌아요. 서버는 PAI와 다음 화면의 PBO를 실행한 뒤 화면을 다시 보내고, SAP GUI는 받은 화면을 그려요. 같은 화면 번호여도 새로 받은 화면이에요.',
    'blocks': [
      ('fig', 'dialog_step'),
      ('h', '순서'),
      ('ol', [
        'SAP GUI에서 기능 코드가 붙은 버튼, 메뉴, 기능 키나 Enter를 누르면 기능 코드와 화면에 입력한 값이 서버로 가요. [[기능 코드와 OK_CODE (사용자 동작)]]',
        '서버는 비어 있는 Dialog Work Process에 이 일을 맡겨요. 지금 일하는 Work Process는 [[SM50]]에서 봐요.',
        'PAI: 화면 필드 값이 같은 이름의 변수로 옮겨지고, PROCESS AFTER INPUT의 모듈이 실행돼요. [[다이나프로 필드와 데이터 전달]]',
        '다음 화면이 정해져요. 화면 속성의 Next Screen이 기본이고, PAI에서 SET SCREEN이나 LEAVE TO SCREEN으로 바꿀 수 있어요. 0이면 화면 순서가 끝나요. [[화면 순서 (다음 화면과 화면 흐름)]]',
        '다음 화면의 PBO가 실행돼요. 다음 화면이 같은 번호(예: 100)여도 PBO부터 다시 실행돼요. 여기서 GUI Status와 제목을 정해요.',
        'PBO가 모두 끝나면 변수 값이 화면 필드로 옮겨지고, 화면이 SAP GUI로 보내져요. 담아 둔 S 메시지도 이때 상태 표시줄에 함께 실려 가요. 서버는 사용자가 다시 누를 때까지 Work Process를 놓아요.',
        'SAP GUI가 받은 화면을 그리고 다음 입력을 기다려요. 다시 누르면 1번부터 반복해요.',
      ]),
      ('p', 'PAI부터 다음 화면 PBO까지가 대화 단계(dialog step) 하나예요. 이 동안 화면은 보이지만 입력할 수 없어요. [[dynpro: PROCESS (PBO, PAI, POH, POV)]]'),
      ('h', '이 한 바퀴로 설명되는 것'),
      ('table', ['현상', '이유'], [
        ['<span>BACK을 눌러도 같은 화면이 다시 떠요</span>', '<span>다음 화면이 자기 번호라서 4번에서 같은 화면이 정해지고, 5번 PBO부터 다시 그려져요. {{flow-dynpro}}</span>'],
        ['<span>Enter만 눌러도 조회가 다시 실행돼요</span>', '<span>Enter도 1번을 일으켜서 PAI가 실행돼요.</span>'],
        ['<span>S 메시지가 다음 화면에서야 보여요</span>', '<span>상태 표시줄은 6번에서 화면과 함께 보내질 때만 바뀌어요. 아래 그림을 봐요. {{flow-message}}</span>'],
        ['<span>I 메시지는 바로 떠요</span>', '<span>I는 6번을 기다리지 않고 그 자리에서 대화 상자를 띄우고, 닫을 때까지 기다려요.</span>'],
        ['<span>화면이 바뀔 때마다 DB 커밋이 일어나요</span>', '<span>6번에서 Work Process를 놓기 때문에 대화 단계가 끝날 때 암묵적 DB 커밋이 일어나요. [[Database LUW (DB 커밋·롤백)]], {{flow-save}}</span>'],
      ]),
      ('h', '예: S 메시지가 실려 가는 때'),
      ('fig', 'msg_s'),
      ('p', '메시지 종류별 전체 동작은 [[메시지 동작 (처리 환경별)]]에 있어요.'),
    ],
  },
]


# 흐름끼리 잇는 링크: 글 안의 {{flow-id}}를 그 흐름 제목 링크로 바꿔요
import re as _re
_FT = {_f['id']: _f['title'] for _f in FLOWS}
def _fl(t):
    if isinstance(t, str):
        return _re.sub(r'\{\{(flow-[a-z0-9-]+)\}\}', lambda m: '<a href="#' + m.group(1) + '">' + _FT[m.group(1)] + '</a>', t)
    if isinstance(t, (list, tuple)):
        return type(t)(_fl(x) for x in t)
    return t
for _f in FLOWS:
    _f['blocks'] = [_fl(_b) for _b in _f['blocks']]

# 좁은 화면에서 표 칸은 grid라서 글과 링크가 섞이면 칸이 갈라져요. 새 흐름의 표 칸은 <span> 하나로 감싸요.
for _f in FLOWS:
    if _f['id'] in ('flow-map', 'flow-save', 'flow-callprog'):
        _f['blocks'] = [('table', _b[1], [['<span>' + _c + '</span>' for _c in _r] for _r in _b[2]]) if _b[0] == 'table' else _b for _b in _f['blocks']]

# 키워드 페이지에 바로 보여 줄 그림
KWFIG = {
  'LOAD-OF-PROGRAM': ['ev', 'fugr_load'], 'INITIALIZATION': ['ev'], 'AT SELECTION-SCREEN': ['ev'], 'START-OF-SELECTION': ['ev'],
  'EXIT': ['fig3', 'exit_ev'], 'STOP': ['stop_ev'], 'RETURN': ['ret_meth'],
  'MESSAGE': ['fig5'], 'LEAVE LIST-PROCESSING': ['fig5'],
  'PERFORM': ['fig4'], 'METHOD': ['meth'], 'METHODS': ['meth'],
  'APPEND': ['fig6'], 'MODIFY itab': ['fig7'], 'LOOP AT itab': ['fig7'], 'READ TABLE itab': ['fig8'],
  'SELECT, JOIN': ['fig9'],
  '화면 순서 (다음 화면과 화면 흐름)': ['dynflow', 'dialog_step'],
  '메시지 동작 (처리 환경별)': ['msg_s'],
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

# 전체 지도·저장·프로그램 호출 흐름 그림 (tools/figs_b13.py)
for _k, _v in {
    'COMMIT WORK': ['save_flow'], 'ROLLBACK WORK': ['save_flow'], 'SAP 잠금 (ENQUEUE / DEQUEUE)': ['save_flow'], 'SAP LUW': ['save_flow'],
    'SUBMIT': ['callprog_stack'], 'CALL TRANSACTION': ['callprog_stack'], 'LEAVE TO TRANSACTION': ['callprog_stack'],
    '세션과 메모리 영역 (사용자 세션, ABAP 세션, 내부 세션)': ['flow_map', 'callprog_stack'],
}.items():
    KWFIG[_k] = list(dict.fromkeys(KWFIG.get(_k, []) + _v))
