// ===== 원본 전체 묶음 9: 옛 문법 (7) 논리적 데이터베이스 (LDB) =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
{
const H9 = ['옛 형태', '설명', '지금 쓰는 형태'];
D.push(
["논리적 데이터베이스 (LDB) 개요","abenldb.htm","sql",1,"Logical Database Builder에서 만드는 개발 오브젝트로, 외래 키로 이어진 테이블의 계층 구조(트리)에서 다른 프로그램에 데이터를 한 줄씩 넘겨 주는 ABAP 프로그램이에요. 실제 DB 접근을 LDB 안에 감싸고, 선택 화면 통일, 권한 검사 같은 공통 일도 맡아요. 전역 데이터의 프로그램 간 공유, 암묵적 서브루틴 호출, 보고서 이벤트 제어에 의존해서 현대 개념과 맞지 않으니 새로 만들면 안 돼요.","* 실행 프로그램 속성에서 논리적 데이터베이스 F1S를 지정해요.\nNODES: spfli, sflight.\nGET spfli.\n  WRITE / spfli-carrid.\nGET sflight.\n  WRITE / sflight-fldate.","새 코드는 전역 클래스로 서비스를 제공하고 ABAP SQL로 읽어요. 기존 LDB는 함수 모듈 LDB_PROCESS로 메서드에서도 부를 수 있어요."],
["LDB 구성 요소 (구조·선택 화면·데이터베이스 프로그램)","abenldb_oview.htm","sql",1,"LDB는 계층 구조, 독립 표준 선택 화면(selection include), ABAP으로 쓴 데이터베이스 프로그램, 그리고 부가 요소로 이루어져요. 실행 프로그램은 속성의 Logical Database 항목으로 LDB를 정확히 하나만 연결할 수 있고, 연결하면 LDB의 선택 화면과 흐름이 합쳐져요.","* 데이터베이스 프로그램 이름: SAPDBldb\n* 선택 include 이름:        DBldbSEL\nFORM put_spfli.\n  SELECT * FROM spfli WHERE carrid IN @s_carr INTO @spfli.\n    PUT spfli.\n  ENDSELECT.\nENDFORM.","LDB를 만들지 않고 클래스와 ABAP SQL을 써요."],
["LDB 부가 요소 (검색 도움말·동적 선택·필드 선택·선택 뷰)","abenldb_others.htm","sql",1,"LDB가 기본 구조 외에 제공하는 기능이에요. 검색 도움말 연결, 사용자가 추가 조건을 넣는 동적 선택(free selections), 읽을 열을 줄이는 필드 선택, 동적 선택에 쓸 필드 모음인 선택 뷰가 있어요. 선택 텍스트와 프로그램 문서, 데이터베이스 프로그램이 검사하는 권한 오브젝트 목록도 만들 수 있어요.","SELECTION-SCREEN DYNAMIC SELECTIONS FOR NODE spfli.\nSELECTION-SCREEN FIELD SELECTION FOR NODE spfli.\nPARAMETERS pa_sp AS SEARCH PATTERN FOR TABLE spfli.","ABAP SQL의 동적 WHERE, 동적 열 목록, 클래스로 만든 선택 서비스"],
["LDB 사용 (실행 프로그램 연결, LDB_PROCESS)","abenldb_usage.htm","sql",1,"LDB를 쓰는 방법은 두 가지예요. 실행 프로그램에 연결하면 선택 화면에서 선택값을 입력하고 읽은 데이터는 인터페이스 작업 영역으로 받아요. 함수 모듈 LDB_PROCESS로 부르면 선택 화면이 안 뜨고 호출 프로그램이 콜백 루틴을 제공해서 함수 모듈이 거기에 데이터를 채워요.","CALL FUNCTION 'LDB_PROCESS'\n  EXPORTING  ldbname = 'F1S'\n  TABLES     callback = lt_callback\n             selections = lt_selections\n  EXCEPTIONS OTHERS = 1.","ABAP SQL 또는 클래스 메서드로 읽어요."],
["LDB 예제 (구조·선택 include·데이터베이스 프로그램)","abenldb_examples.htm","sql",1,"가상의 LDB TEST_LDB의 구조, 선택 include, 데이터베이스 프로그램 예제를 설명해요. 구조는 LFA1 아래 LFB1, LFC1, BKPF가 있고 노드마다 put_node 서브루틴이 SELECT 후 PUT을 해요.","FORM put_lfa1.\n  SELECT * FROM lfa1 WHERE lifnr IN @slifnr INTO @lfa1.\n    PUT lfa1.\n  ENDSELECT.\nENDFORM.","새 코드에서는 LDB를 만들지 않아요."],
["REPORT, DEFINING DATABASE","abapreport_defining.htm","prog",1,"REPORT 문에 붙여 현재 프로그램이 논리적 데이터베이스 ldb의 데이터베이스 프로그램임을 알려요. ldb 이름은 최대 20글자예요. 마스터 프로그램 SAPDBldb가 Logical Database Builder에서 자동으로 생성될 때 이 문장이 들어가요.","REPORT sapdbf1s DEFINING DATABASE f1s.","LDB를 새로 만들지 않으면 필요 없어요."],
["SELECTION-SCREEN, ldb_options (FOR NODE, ID)","abapselection-screen_ldb.htm","sel",1,"LDB의 선택 include에서만 쓰는 SELECTION-SCREEN 변형이에요. 표준 선택 화면의 버전(BEGIN OF VERSION ... EXCLUDE ... END OF VERSION), 필드 선택을 위한 노드(FIELD SELECTION), 동적 선택을 위한 노드(DYNAMIC SELECTIONS), 그리고 화면 요소를 노드와 ID에 묶는 옵션 FOR {TABLE|NODE}, ID가 있어요.","SELECTION-SCREEN COMMENT /1(30) text FOR NODE spfli ID c01.\nSELECTION-SCREEN SKIP 1 FOR NODE spfli.","LDB를 새로 만들지 않으면 필요 없어요."],
["PARAMETERS, ldb_options","abapparameters_ldb.htm","sel",1,"LDB 선택 include의 PARAMETERS에만 붙는 옵션이에요. FOR {TABLE|NODE} node로 매개변수를 노드에 묶고, HELP-REQUEST와 VALUE-REQUEST로 데이터베이스 프로그램의 서브루틴을 연결해 직접 만든 F1, F4 도움말을 보여 주고, AS SEARCH PATTERN으로 LDB에 연결된 검색 도움말을 쓰는 특수 매개변수를 만들어요.","PARAMETERS pa_date TYPE sy-datum FOR NODE bkpf HELP-REQUEST VALUE-REQUEST.","LDB를 새로 만들지 않으면 필요 없어요."],
["SELECT-OPTIONS, ldb_options","abapselect-options_ldb.htm","sel",1,"LDB 선택 include의 SELECT-OPTIONS에만 붙는 HELP-REQUEST, VALUE-REQUEST 옵션이에요. 데이터베이스 프로그램의 서브루틴을 연결해 직접 만든 F1(필드 도움말), F4(입력 도움말)를 보여 줘요. FOR LOW, FOR HIGH로 첫 번째나 두 번째 입력 필드만 정해요.","SELECT-OPTIONS so_carr FOR spfli-carrid VALUE-REQUEST FOR LOW.","LDB를 새로 만들지 않으면 필요 없어요."],
["SELECT-OPTIONS, NO DATABASE SELECTION","abapselect-options_no_db_sel.htm","sel",1,"LDB와 연결된 실행 프로그램에서만 쓸 수 있는 SELECT-OPTIONS 옵션이에요. 선택 테이블을 선택 화면 처리 뒤 동적 선택으로 LDB에 넘기지 않아요.","SELECT-OPTIONS s_max FOR sflight-seatsmax NO DATABASE SELECTION.","LDB를 쓰지 않으면 필요 없어요."],
["CHECK SELECT-OPTIONS","abapcheck_select-options.htm","flow",1,"LDB와 연결된 실행 프로그램의 GET 이벤트 블록에서 읽은 줄이 현재 노드에 연결된 모든 선택 테이블의 조건을 만족하는지 검사하는 CHECK 변형이에요. 만족하지 않으면 GET 블록을 빠져나가요.","GET sflight.\n  CHECK SELECT-OPTIONS.\n  WRITE / sflight-fldate.","LDB를 쓰지 않으면 필요 없어요. 인터널 테이블이면 WHERE로 거르거나 CHECK 조건식을 써요."]
);

Object.assign(DETAIL, {
"논리적 데이터베이스 (LDB) 개요": {
  lvl: "심화", pre: ["NODES", "PUT", "GET node"],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  p: ["LDB는 외래 키 종속으로 이어진 테이블 가운데 트리 모양으로 계층을 이루는 부분의 데이터를 읽어 줘요. 고전 ABAP에서는 입력, 처리, 출력(IPO) 원칙에 따라 DB 접근을 LDB에 감싸고, LDB가 데이터를 읽어 필요하면 프로그램 안에 보관한 뒤 인터페이스 작업 영역으로 한 줄씩 넘겨요. 선택 화면 통일, 중앙 권한 검사, 중앙 성능 개선 같은 일도 맡아요.", "LDB와 관련된 문장은 LDB를 쓰지 않으면 모두 필요 없어요. 인터페이스 작업 영역은 NODES, 데이터베이스 프로그램은 REPORT DEFINING DATABASE와 PUT, 선택 include는 SELECTION-SCREEN, PARAMETERS, SELECT-OPTIONS의 LDB 전용 옵션이고, 실행 프로그램 쪽은 SELECT-OPTIONS NO DATABASE SELECTION, GET 노드, END-OF-SELECTION, CHECK SELECT-OPTIONS, REJECT, SUBMIT WITH FREE SELECTIONS가 있어요."],
  g: [
    ["LDB 관련 문장 모음", [
      ["NODES", "LDB 전용 인터페이스 작업 영역이에요. 데이터베이스 프로그램에서는 넘길 데이터를, 실행 프로그램에서는 받을 데이터를 정하고 선택 화면 생성에도 영향을 줘요. 평평한 구조면 TABLES도 쓸 수 있어요. LDB를 쓰면 TABLES 대신 NODES가 분명해요.", "[[NODES]]"],
      ["REPORT ... DEFINING DATABASE ldb", "이 프로그램이 LDB의 데이터베이스 프로그램임을 선언해요.", "[[REPORT, DEFINING DATABASE]]"],
      ["PUT node", "데이터베이스 프로그램이 읽은 데이터를 넘기며 실행 프로그램의 GET 이벤트를 일으켜요.", "[[PUT]]"],
      ["GET node [LATE]", "실행 프로그램에서 노드 데이터를 처리하는 이벤트 블록이에요.", "[[GET node]]"],
      ["END-OF-SELECTION", "마지막 보고서 이벤트예요.", "[[END-OF-SELECTION]]"],
      ["REJECT", "현재 GET 처리를 중단해요.", "[[REJECT]]"]
    ], ["문장", "역할", "사전 항목"]]
  ],
  n: [
    "LDB를 새로 만들면 안 돼요. 기존 LDB를 읽는 일이 생기면 LDB_PROCESS를 써요. 수업에서 옛 보고서의 GET, PUT, NODES를 만나면 이 구조를 떠올려요.",
    "나머지 옵션과 주의는 [[논리적 데이터베이스 (LDB) 개요, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenldb_abap_statements.htm",
    "abenldb_interfaces.htm",
    "abenldb_statements.htm",
    "abenldb_reporting_statements.htm"
  ]
},
"LDB 구성 요소 (구조·선택 화면·데이터베이스 프로그램)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["구조 (트리)", [
      ["규칙", "최상위에 노드가 정확히 하나(루트)이고 각 노드는 가지를 여러 개 가질 수 있지만 선행 노드는 정확히 하나예요. 노드 수 상한은 300개예요.", ""],
      ["노드 타입 T", "DDIC에 정의된 DB 테이블이고 노드 이름이 테이블 이름과 같아야 해요.", ""],
      ["노드 타입 S", "ABAP Dictionary의 데이터 타입이에요. 노드 이름이 타입 이름과 달라도 되고 깊은 타입도 노드가 될 수 있어요.", ""],
      ["노드 타입 C", "타입 그룹(type pool)의 데이터 타입이에요. 타입 그룹의 타입은 더 이상 쓰지 않아요.", ""],
      ["실행 시", "프로그램의 GET 문에 대응하는 이벤트 블록이 구조의 계층 순서로 처리돼요. 프로그램에 모든 노드의 GET이 없으면 루트에서 GET으로 지정한 노드까지 경로의 모든 노드가 처리돼요. LDB_PROCESS로 부르면 읽는 깊이를 인터페이스 매개변수로 정해요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]],
    ["선택 include (표준 선택 화면)", [
      ["이름과 내용", "DBldbSEL(ldb는 LDB 이름)이에요. PARAMETERS, SELECT-OPTIONS, SELECTION-SCREEN으로 정의하고 VALUE-REQUEST, HELP-REQUEST 옵션도 쓸 수 있어요. 데이터베이스 프로그램에 INCLUDE로 직접 포함하면 안 되고 생성할 때 자동 포함돼요.", ""],
      ["화면 구성", "프로그램 전용 선택은 LDB 선택 뒤에 표시돼요. 프로그램에서 해당 테이블의 인터페이스 작업 영역을 NODES나 TABLES로 선언한 선택 조건과 매개변수만 나타나요. 실행 프로그램의 표준 선택 화면(dynpro 1000)의 일부이고 표준 배치(선언 순서, 줄마다 하나)를 SELECTION-SCREEN으로 고칠 수 있어요.", ""],
      ["선택 화면 버전", "dynpro 번호가 1000보다 작은 버전을 선택 include에 정의하고 프로그램 속성에 지정해서 일부 입력 필드를 숨겨요. SELECTION-SCREEN BEGIN|END OF VERSION으로 정의하고 입력 도움말 키로 연결된 LDB의 버전 목록을 볼 수 있어요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]],
    ["데이터베이스 프로그램 SAPDBldb의 서브루틴", [
      ["ldb_process_init", "LDB_PROCESS로 여러 번 부를 준비를 하려고 처리 전에 한 번 불러요. LDB를 연달아 두 번 이상 부르려면 있어야 하고 subrc를 0으로 해야 해요. 아니면 LDB_PROCESS가 클래스 기반 아닌 예외 LDB_NOT_REENTRANT를 일으켜요.", ""],
      ["init", "선택 화면 처리 전에 한 번 불려요.", ""],
      ["pbo", "선택 화면을 보내기 전마다 불려요. 실행 프로그램에 연결됐을 때만 불리고 LDB_PROCESS로 부를 때는 안 불려요.", ""],
      ["pai", "선택 화면에서 사용자 동작이 있을 때마다 불려요(연결 시에만). 인터페이스 매개변수 fname에 선택 조건이나 매개변수 이름이, mark에 선택 방식이 들어와요. mark가 공백이면 단일 값이나 구간 입력이고 * 이면 다중 선택 화면에도 입력한 거예요.", ""],
      ["ldb_process_check_selections", "LDB_PROCESS로 선택 화면 처리 없이 부를 때 pai 대신 불려요. 선택 화면 매개변수와 선택 테이블이 인터페이스 매개변수로 채워진 뒤 선택을 검사해요. subrc가 0이 아니면 LDB_PROCESS가 예외 LDB_SELECTIONS_NOT_ACCEPTED를 일으켜요(메시지 정보는 SYMSG 형식).", ""],
      ["put_node, before_event, after_event, 권한 검사", "노드마다 put_node가 데이터를 읽고 PUT해요. before_event는 START-OF-SELECTION 전에, after_event는 END-OF-SELECTION 뒤에 불려요. 권한 검사용 authority_check 서브루틴도 둘 수 있어요(예제 코드의 제안 목록을 바탕으로 한 설명이에요).", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "LDB를 만들 때는 구조, 선택, 데이터베이스 프로그램 순서로 정의해요. 앞에서 정의한 것으로 뒤 요소의 제안 코드가 만들어져요."
  ],
  chk: [
    "put_node, before_event, after_event, authority_check 서브루틴의 정확한 호출 시점은 예제 코드의 주석과 실행 순서 설명을 바탕으로 정리했어요. 서버에서 LDB F1S의 데이터베이스 프로그램을 열어 확인하면 좋아요."
  ],
  src: [
    "abenldb_structure.htm",
    "abenldb_selections.htm",
    "abenldb_program.htm"
  ]
},
"LDB 부가 요소 (검색 도움말·동적 선택·필드 선택·선택 뷰)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["부가 요소", [
      ["검색 도움말 연결", "선택 include에 AS SEARCH PATTERN 매개변수를 선언하면 선택 화면에 Selection by Search Help 상자(검색 도움말 ID, 검색 문자열)가 나타나요. 런타임이 입력을 해석해 값 목록을 읽어 내부 테이블 ldb_sp에 담아 루트 노드의 put_node 대신 서브루틴 put_ldb_sp를 불러요. get_events, sp_fields, sp_tables, sp_events로 읽기 방식을 바꿀 수 있어요.", ""],
      ["동적 선택 (free selections)", "SELECTION-SCREEN DYNAMIC SELECTIONS FOR NODE node로 켜요. 사용자가 노드의 필드에 추가 조건을 넣고, 데이터베이스 프로그램에서는 암묵적으로 선언된 dyn_sel(RSDS 타입 풀의 rsds_type 참조)을 동적 WHERE에 써요. dyn_sel은 깊은 구조로 clauses(노드 이름 tablename과 where_tab), texpr(내부 역폴란드 표기 형식)을 가져요. 실행 프로그램에서는 못 써요.", ""],
      ["필드 선택", "SELECTION-SCREEN FIELD SELECTION FOR NODE|TABLE node로 켜요. put_node의 SELECT 목록에 * 대신 필요한 열만 써서 전달량을 줄여요. 읽을 열은 실행 프로그램의 GET 문 FIELD 옵션이나 LDB_PROCESS의 FIELD_SELECTION 매개변수로 정해요. select_fields(RSFS 타입 풀의 rsfs_fields)는 tablename과 fields를 가진 깊은 테이블로 동적 열 지정에 바로 쓸 수 있어요.", ""],
      ["선택 뷰 (selection views)", "여러 테이블의 필드 모음이에요. 동적 선택을 만들 때 쓰고 Logical Database Builder의 Extras > Selection Views에서 편집해요. 키 세 글자 SAP(제공), CUS(고객 정의)로 구별해요. LDB에 쓸 때는 이름이 STANDARD여야 하고 LDB에 할당해요. 고객 정의 뷰가 있으면 그것을, 아니면 제공 뷰를 써요. STANDARD가 없으면 LDB 모든 테이블의 모든 필드로 동적 선택을 만들어요. 기능 그룹(두 글자 ID와 텍스트)과 테이블·노드 이름으로 구성돼요.", ""]
    ], ["요소", "설명", "비고"]]
  ],
  src: [
    "abenldb_search_help.htm",
    "abenldb_free_selections.htm",
    "abenldb_field_selections.htm",
    "abenldb_selection_views.htm"
  ]
},
"LDB 사용 (실행 프로그램 연결, LDB_PROCESS)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["실행 프로그램에 연결했을 때 호출 순서", [
      ["1. 선택 화면 전 초기화", "서브루틴 init(한 번), 이벤트 INITIALIZATION(한 번)", ""],
      ["2. 선택 화면 PBO", "서브루틴 pbo, 이벤트 AT SELECTION-SCREEN OUTPUT(화면을 보낼 때마다)", ""],
      ["3. F4, F1 도움말 (선택)", "LDB 선택은 서브루틴 ...val, ...hlp, 프로그램 전용 선택은 AT SELECTION-SCREEN ON VALUE-REQUEST|HELP-REQUEST FOR ...", ""],
      ["4. PAI 입력 검사", "서브루틴 pai USING fname mark, 이벤트 AT SELECTION-SCREEN ON ... 와 AT SELECTION-SCREEN. fname이 *이고 mark가 ANY인 조합으로 모든 입력을 한 번에 검사할 수 있어요. 권한 검사도 여기서 해요.", ""],
      ["5. 읽기 전", "서브루틴 before_event(START-OF-SELECTION), 이벤트 START-OF-SELECTION", ""],
      ["6. 읽기와 처리", "서브루틴 put_node가 읽고 PUT, 이벤트 GET table [LATE]에서 인터페이스 작업 영역을 처리", ""]
    ], ["단계", "호출되는 것", "비고"]],
    ["LDB_PROCESS 호출", [
      ["순서", "ldb_process_init → init → ldb_process_check_selections → put_node. 선택 화면 서브루틴은 안 불리고 보고서 이벤트도 일어나지 않아요. LDB의 PUT이 함수 모듈 안에서 콜백 루틴 호출을 일으켜요.", ""],
      ["제약", "수정하지 않은 LDB는 같은 LDB를 연속으로 두 번 부를 수 없고, 서브루틴 pai가 안 불려서 거기 프로그램된 검사가 실행되지 않아요. ldb_process_init과 ldb_process_check_selections를 넣어 피해요.", ""],
      ["입력 매개변수", "LDBNAME(LDB 이름), VARIANT(선택 화면 변형. SUBMIT WITH SELECTION-TABLE과 같은 방식), EXPRESSIONS(동적 선택 노드에 넘길 추가 선택, rsds_texpr 타입), FIELD_SELECTION(필드 선택 노드의 읽을 필드 목록, rsfs_fields)", ""],
      ["테이블 매개변수", "CALLBACK(노드와 이벤트에 콜백 루틴 대응), SELECTIONS(RSPARAMS 구조. 선택 화면 입력값). SELECTIONS와 EXPRESSIONS의 값이 VARIANT 값을 덮어써요.", ""],
      ["CALLBACK 줄(LDBCB)", "LDBNODE(노드), GET, GET_LATE(콜백 호출 시점 플래그 X/공백, 노드마다 둘 중 하나는 X), CB_PROG(루틴이 있는 프로그램), CB_FORM(루틴 이름)", ""],
      ["콜백 루틴", "FORM subr USING node TYPE ldbcb-ldbnode wa [TYPE t] evt check. node는 노드 이름, wa는 읽은 데이터 영역(노드가 하나면 TYPE으로 DDIC 타입을 참조해 컴포넌트를 바로 쓸 수 있고, 여러 개면 필드 심볼로 컴포넌트별 대입), evt는 G(GET) 또는 L(GET LATE), check는 호출 때 X이고 루틴을 나갈 때 비어 있으면 그 아래 서브트리를 처리하지 않아요(evt가 G일 때만). GET은 노드 데이터를 읽은 직후 하위 서브트리 처리 전에, GET LATE는 하위 서브트리 처리 후에 호출돼요.", ""]
    ], ["항목", "설명", "비고"]]
  ],
  n: [
    "연결된 실행 프로그램에서는 LDB 구조와 선택 화면, PUT 문, 프로그램의 GET 문이 읽는 깊이와 호출 순서를 정해요. 실행 프로그램의 NODES, TABLES 문이 선택 화면에 보일 입력 필드를 정하고 데이터를 주고받을 인터페이스 작업 영역이에요. 실제 DB 접근은 보통 put_node 서브루틴의 ABAP SQL이에요. 데이터 선택과 처리가 분리돼요.",
    "권한 검사(AUTHORITY-CHECK)는 pai와 authority_check... 서브루틴이나 AT SELECTION-SCREEN, GET 이벤트 블록에서 하는 것이 좋아요. 위치는 LDB의 구조(예: 회사 코드를 읽을 때만 검사)와 성능(SELECT 루프 안 반복 검사 피하기)에 따라 정해요.",
    "나머지 옵션과 주의는 [[LDB 사용 (실행 프로그램 연결, LDB_PROCESS), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenldb_usage_executable.htm",
    "abenldb_usage_function.htm"
  ]
},
"LDB 예제 (구조·선택 include·데이터베이스 프로그램)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["TEST_LDB 예제 구성", [
      ["구조", "LFA1(루트) 아래에 LFB1, LFC1, BKPF 가지가 있어요(원문 예제의 그림은 LFB1 아래 LFC1도 보여 줘요).", ""],
      ["선택 include DBTEST_LDBSEL", "SELECT-OPTIONS slifnr FOR lfa1-lifnr, sbukrs FOR lfb1-bukrs, sgjahr FOR lfc1-gjahr, sbelnr FOR bkpf-belnr 로 시작해요. 제안 코드는 ? 이름을 바꾸고 별표 주석을 풀어서 완성하고, 동적 선택은 SELECTION-SCREEN DYNAMIC SELECTIONS FOR TABLE|NODE, 필드 선택은 FIELD SELECTION FOR ...를 더하고, 매개변수에 FOR NODE bkpf로 노드를 묶어요.", ""],
      ["데이터베이스 프로그램", "마스터 프로그램 SAPDBTEST_LDB는 TOP include(PROGRAM ... DEFINING DATABASE, TABLES), 시스템 루틴 include, 사용자 include를 포함해요. 노드마다 put_node 서브루틴이 SELECT 결과 한 줄마다 PUT을 하고, authority_check_노드 서브루틴 틀과 before_event, after_event, ldb_process_init 틀도 제안돼요.", ""],
      ["init, pbo, pai", "선택 화면 초기화는 init, pbo에서 하고 pai에서 사용자 입력의 권한과 타당성을 검사해서 잘못되면 오류 대화를 띄우고 필드를 다시 초기화할 수 있어요.", ""]
    ], ["요소", "설명", "비고"]]
  ],
  chk: [
    "원문 예제 구조도의 정확한 모양(LFB1의 하위에 LFC1이 있는지)은 텍스트 변환본에서 확인하기 어려웠어요."
  ],
  src: [
    "abenldb_example.htm",
    "abenldb_selections_example.htm",
    "abenldb_program_example.htm"
  ]
},
"REPORT, DEFINING DATABASE": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["REPORT ... DEFINING DATABASE ldb", [
      ["DEFINING DATABASE ldb", "현재 프로그램이 LDB ldb의 데이터베이스 프로그램임을 알려요. ldb는 최대 20글자예요. 마스터 프로그램의 이름은 SAPDBldb이고 REPORT 문을 포함해 자동 생성돼요.", "LDB를 안 만들면 필요 없어요"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  src: [

  ]
},
"SELECTION-SCREEN, ldb_options (FOR NODE, ID)": {
  lvl: "심화", pre: ["SELECTION-SCREEN, VERSION", "SELECTION-SCREEN FIELD SELECTION", "SELECTION-SCREEN DYNAMIC SELECTIONS"],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["LDB 선택 include 전용 SELECTION-SCREEN 변형", [
      ["BEGIN OF VERSION vers text. ... EXCLUDE ... END OF VERSION vers.", "선택 화면 버전을 정의해요. EXCLUDE로 PARAMETERS, SELECT-OPTIONS, RADIOBUTTON GROUPS, BLOCKS, IDS를 버전에서 빼요.", "[[SELECTION-SCREEN, VERSION]]"],
      ["FIELD SELECTION FOR {NODE|TABLE} node [ID id]", "노드를 필드 선택 대상으로 정해요.", "[[SELECTION-SCREEN FIELD SELECTION]]"],
      ["DYNAMIC SELECTIONS FOR {NODE|TABLE} node [ID id]", "노드를 동적 선택 대상으로 정해요.", "[[SELECTION-SCREEN DYNAMIC SELECTIONS]]"],
      ["... FOR {TABLE|NODE} node", "선택 include에서 SELECTION-SCREEN으로 만든 화면 요소를 구조의 노드에 묶어요. 노드 타입이 T이면 TABLE도 써요. 실행 프로그램의 표준 선택 화면은 그 노드나 그 아래 노드의 인터페이스 작업 영역(NODES, TABLES)이 선언된 요소만 보여요. LDB_PROCESS는 노드가 요청돼야 보여요. POSITION, PUSHBUTTON, SKIP, TAB, ULINE에는 필수이고 COMMENT는 노드를 묶거나 FOR FIELD를 써요. BEGIN|END OF LINE, BEGIN|END OF BLOCK, BEGIN|END OF TABBED BLOCK, INCLUDE로 복사할 때는 쓰면 안 돼요.", ""],
      ["... ID id", "화면 요소에 최대 세 글자 ID를 붙여요(직접 지정). SELECTION-SCREEN EXCLUDE로 버전에서 요소를 뺄 때 써요. COMMENT, DYNAMIC SELECTIONS, FIELD SELECTION, FUNCTION KEY, INCLUDE, PUSHBUTTON, SKIP, TAB, ULINE과 같이 쓸 수 있어요. BEGIN OF BLOCK 등 블록은 이름으로 구별하므로 ID를 못 붙여요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "블록이나 줄 안의 요소가 하나도 화면에 안 만들어지면 블록이나 줄 전체가 만들어지지 않아요."
  ],
  src: [
    "abapselection-screen_ldb_additions.htm"
  ]
},
"PARAMETERS, ldb_options": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["LDB 선택 include의 PARAMETERS 옵션", [
      ["FOR {TABLE|NODE} node", "매개변수를 노드에 묶어요(필수). 노드 타입 T면 TABLE도 써요. 실행 프로그램에서 그 노드나 아래 노드의 인터페이스 작업 영역이 NODES나 TABLES로 선언돼야 입력 필드가 만들어지고, LDB_PROCESS는 노드를 요청해야 해요.", ""],
      ["HELP-REQUEST", "사용자가 F1 필드 도움말을 고르면 데이터베이스 프로그램의 서브루틴 para_hlp(para는 매개변수 이름)가 불려요. 서브루틴이 없으면 무시돼요. DDIC 타입을 참조해도 그 필드 도움말은 안 나와요. 서브루틴에서 HELP_OBJECT_SHOW 같은 함수 모듈로 도움말을 보여 줘요. 이때 다른 선택 화면 이벤트는 일어나지 않고 선택 화면과 프로그램 사이의 자동 값 전달도 없어요.", ""],
      ["VALUE-REQUEST", "사용자가 F4 입력 도움말을 고르면 서브루틴 para_val이 불려요. 입력 필드에 입력 도움말 키가 표시돼요.", ""],
      ["AS SEARCH PATTERN", "LDB에 연결된 검색 도움말을 평가하는 특수 매개변수를 만들어요(Selection by Search Help).", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  chk: [
    "VALUE-REQUEST 설명의 뒷부분(서브루틴이 없을 때 동작 등)은 원문이 중간에 끊겨 SELECT-OPTIONS의 같은 옵션과 같다고 보고 정리했어요."
  ],
  src: [

  ]
},
"SELECT-OPTIONS, ldb_options": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["HELP-REQUEST, VALUE-REQUEST", [
      ["HELP-REQUEST [FOR {LOW|HIGH}]", "F1 필드 도움말을 고르면 데이터베이스 프로그램의 서브루틴 selcrit_hlp가 불려요(selcrit는 선택 조건 이름). FOR LOW, FOR HIGH는 selcrit-low_hlp, selcrit-high_hlp로 첫째, 둘째 입력 필드를 구별하고 다른 필드는 영향받지 않아요. 서브루틴이 없으면 F1이 아무 효과가 없고, DDIC 타입을 참조해도 그 필드 도움말은 안 나와요.", ""],
      ["VALUE-REQUEST [FOR {LOW|HIGH}]", "F4 입력 도움말을 고르면 selcrit-low_val 또는 selcrit-high_val이 불려요. FOR LOW면 첫째 필드에만, FOR HIGH면 둘째 필드에만 적용돼요. 서브루틴이 없으면 F4가 효과가 없고 DDIC의 입력 도움말도 안 나와요. 이때 다른 선택 화면 이벤트는 일어나지 않고 자동 값 전달도 없어요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "서브루틴은 PARAMETERS처럼 도움말을 직접 프로그램하는 데 써요."
  ],
  src: [

  ]
},
"SELECT-OPTIONS, NO DATABASE SELECTION": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["적용 조건과 효과", [
      ["조건", "LDB와 연결된 실행 프로그램에서, FOR 뒤에 LDB 노드의 컴포넌트를 쓰고 그 노드의 인터페이스 작업 영역을 TABLES나 NODES로 선언했고, 그 노드가 동적 선택용이어야 해요.", ""],
      ["효과", "선택 화면 처리 뒤 이 선택 테이블이 동적 선택으로 LDB에 전달되지 않아요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  src: [

  ]
},
"CHECK SELECT-OPTIONS": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["CHECK SELECT-OPTIONS.", [
      ["동작", "LDB가 현재 GET 이벤트에서 채운 인터페이스 작업 영역의 내용이 현재 노드에 연결된 모든 선택 테이블 조건을 만족하는지 검사해요. 노드 이름은 프로그램에서 가장 가까운 위쪽 GET 문에서 정적으로 가져와요. 만족하지 못하면(루프 밖이면) GET 이벤트 블록을 빠져나가고, 루프 안이면 현재 반복만 빠져나가요.", ""],
      ["제한", "현재 노드의 타입이 DDIC DB 테이블일 때만 효과가 있어요. 노드가 동적 선택용이면 NO DATABASE SELECTION으로 선언한 선택 조건만 평가해요. GET 이벤트 블록에서만 쓰고 메서드에서는 못 써요.", ""],
      ["잡을 수 없는 오류", "CHECK_SELOPT_ILLEGAL_OPTION(선택 테이블이나 RANGES 테이블의 OPTION이 잘못됨), CHECK_SELOPT_ILLEGAL_SIGN(SIGN이 잘못됨), CHECK_ADDR_NOT_ALLOC(없는 메모리 영역에 접근)", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "성능 때문에 LDB가 주는 선택만으로 부족할 때만 GET에서 CHECK로 선택을 거르라고 해요. 루프 안에서 쓰면 현재 반복만 끝나므로 쓰지 않는 것이 좋아요."
  ],
  src: [

  ]
}
});
}
