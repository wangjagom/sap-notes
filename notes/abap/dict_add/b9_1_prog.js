// ===== 원본 전체 묶음 9: 옛 문법 (1) 프로그램 속성·문장 구조·내장 데이터 오브젝트·모듈화 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
{
const H9 = ['옛 형태', '설명', '지금 쓰는 형태'];
D.push(
["옛 문법 개요 (Obsolete)","abenabap_obsolete.htm","prog",1,"호환성 때문에만 남아 있는 옛 언어 요소를 모아 둔 곳이에요. 옛 프로그램에서는 아직 자주 보이지만 새 프로그램에는 쓰지 않아요. 대부분 클래스 안에서는 문법 오류예요. 모든 옛 요소에는 더 효율적이고 읽기 쉬운 대체 문법이 있어요.","* 옛 프로그램에서 자주 보이는 것\nDATA itab TYPE t OCCURS 0 WITH HEADER LINE.\nMOVE a TO b.\nFORM calc TABLES it_x USING iv_y.\nSELECT * FROM scarr INTO TABLE itab.","각 항목의 '지금 쓰는 형태' 칸을 봐요. 이 묶음의 항목은 모두 쓰지 말 것 표시가 붙어 있어요."],
["옛 프로그램 속성 (Unicode 검사 해제 등)","abenprogram_properties_obsolete.htm","prog",1,"프로그램 속성 중 이제 쓰면 안 되는 설정이에요. Non-Unicode ABAP 언어 버전, 고정 소수점 연산 끄기, 제한된 오브젝트 사용 언어 버전(3, 4)이 여기에 속해요. 현재 릴리스는 Unicode 시스템만 지원해요.","* 프로그램 속성 화면(SE38 > 속성)에서 고르는 값이에요.\n* 언어 버전: Standard ABAP / ABAP for Cloud Development","프로그램 속성은 ABAP 언어 버전을 Standard ABAP 이상으로 두고, 고정 소수점 연산(Fixed point arithmetic)을 켠 채로 둬요."],
["옛 문장 구조 (구분 기호·오프셋 연산자 생략)","abentokenization_obsolete.htm","prog",1,"리터럴이나 오프셋/길이 뒤의 구분 기호를 생략하거나, 오프셋·길이의 + 와 ( ) 연산자를 생략하던 옛 문장 모양이에요. 클래스 안에서는 금지이고, 클래스 밖에서는 문법 검사 경고가 나요. 문장 안에서 일부 내장 함수를 쓸 수 있던 '확장 함수형 오퍼랜드 위치'도 옛 방식이에요.","* 옛 형태(경고): 오프셋/길이 연산자를 빼먹은 표기\n* 지금 형태: 연산자를 모두 써요\nDATA gv_text TYPE c LENGTH 10 VALUE 'ABCDEFGHIJ'.\nDATA gv_part TYPE c LENGTH 3.\ngv_part = gv_text+2(3).   \" 3번째 글자부터 3글자","오프셋·길이는 gv_text+2(3)처럼 + 와 ( )를 모두 쓰고, 문장 요소 사이는 공백이나 쉼표, 마침표로 분명히 나눠요. 문자열 일부는 substring( )으로 읽어요."],
["의사 주석 (\"#EC, \"#AU)","abenpseudo_comments_obsolete.htm","prog",1,"주석처럼 보이지만 도구가 읽는 특수 표시예요. \"#EC ...는 확장 프로그램 검사(SLIN)의 경고를 문장 단위로 숨기고, \"#AU ...는 테스트 클래스의 위험 수준·실행 시간을 정해요. 둘 다 지금은 프라그마(##...)와 CLASS ... FOR TESTING의 정식 옵션으로 바뀌었어요.","DATA: a TYPE string, \"#EC NEEDED\n      b TYPE string.\n\nCLASS ltc_t DEFINITION FOR TESTING. \"#AU Risk_Level Harmless\n  \"#AU Duration Short\nENDCLASS.","경고 숨기기는 프라그마(예: ##NEEDED, ##NO_TEXT)를 쓰고, 테스트 속성은 CLASS ... FOR TESTING RISK LEVEL HARMLESS DURATION SHORT 로 써요."],
["옛 시스템 필드 (sy-appli, sy-ttabc 등)","abenbuilt_in_obsolete.htm","d",1,"R/2 시절에서 넘어와서 지금은 값이 채워지지 않거나 쓸 필요가 없는 시스템 필드 모음이에요. 스풀 정보를 담던 sy-pdest, sy-prcop 같은 필드도 PRI_PARAMS 구조가 생기면서 중복 정보가 되었어요.","* 옛 코드에서 가끔 보이는 것\nWRITE: / sy-winsl.        \" 상세 목록 선택 줄 (R/2)\nIF sy-lstat IS INITIAL. ENDIF.","sy-willi는 sy-lilli, sy-winco는 sy-cucol, sy-windi는 sy-lsind, sy-winro는 sy-curow, sy-winsl은 sy-lisel로 바꿔요. 스풀 값은 PRI_PARAMS 구조를 써요."],
["내장 구조 screen (옛)","abenscreen_structure_obsolete.htm","dyn",1,"다이나프로 모듈 안에서 따로 선언하지 않아도 쓸 수 있는 내장 데이터 오브젝트 screen(DDIC 타입 SCREEN)이에요. LOOP AT SCREEN, MODIFY SCREEN의 옛 짧은 형태가 이 구조를 암묵적으로 써요.","LOOP AT SCREEN.\n  IF screen-name = 'P_CARR'.\n    screen-input = 0.\n    MODIFY SCREEN.\n  ENDIF.\nENDLOOP.","직접 선언한 작업 영역을 써요: DATA gs_screen TYPE screen. LOOP AT SCREEN INTO gs_screen. ... MODIFY SCREEN FROM gs_screen. (긴 형태에서도 내장 screen 구조를 쓰지 않아요)"],
["FUNCTION, TABLES 매개변수","abaptables_parameters_obsolete.htm","call",1,"함수 모듈 인터페이스의 TABLES 매개변수예요. 헤더 라인이 있는 표준 테이블을 받는 옛 CHANGING 매개변수예요. 값으로 전달(pass by value)은 안 되고 참조 전달만 돼요. 헤더 라인이 없는 테이블을 넘기면 빈 지역 헤더 라인이 만들어지고, 헤더 라인이 있는 테이블을 넘기면 본체와 헤더 라인이 둘 다 넘어가요.","FUNCTION z_get_flights.\n*\"  TABLES\n*\"      ET_FLIGHT STRUCTURE SFLIGHT\n  SELECT * FROM sflight INTO TABLE et_flight.\nENDFUNCTION.","CHANGING 매개변수와 테이블 타입으로 바꿔요: CHANGING ct_flight TYPE flight_tab. 줄 하나를 다룰 작업 영역은 DATA ls_flight LIKE LINE OF ct_flight. 로 만들어요."],
["FUNCTION, LIKE, STRUCTURE (옛 타이핑)","abapfunction_typing_obsolete.htm","call",1,"Function Builder에서 매개변수 타입을 LIKE로 지정하면 소스에 LIKE struc-comp 또는 STRUCTURE struc 모양으로 나타나는 옛 타이핑이에요. 지금은 Function Builder가 경고를 내요. STRUCTURE는 구조체를 매개변수에 씌우는(casting) 방식이라 구조체 앞부분과 길이가 맞아야 해요.","FUNCTION z_show_carr.\n*\"  IMPORTING\n*\"      VALUE(IS_CARR) LIKE SCARR STRUCTURE SCARR\n  WRITE: / is_carr-carrid.\nENDFUNCTION.","Function Builder에서 TYPE을 써서 DDIC 타입을 지정해요(소스에는 항상 TYPE으로 나와요). 구조체 casting이 필요하면 일반(generic) 매개변수로 받고 ASSIGN ... CASTING을 써요."],
["함수 모듈 전역 매개변수 (Globalize)","abenglobal_parameters_obsolete.htm","call",1,"Function Builder에서 Edit > Interface > Globalize Parameters를 고르면 함수 모듈 인터페이스의 매개변수가 함수 그룹 전체에서 보이는 전역 변수처럼 동작해요. 완전히 타입이 정해진 값 전달 매개변수는 함수가 끝나도 값이 남고, 나머지는 함수가 실행되는 동안에만 쓸 수 있어요.","* 함수 모듈 속성의 'Global' 체크 상태에서만 일어나는 일이에요.\nFUNCTION z_a.\n  \" gv_count는 인터페이스 매개변수인데 다른 함수 모듈에서도 보여요\nENDFUNCTION.","새 함수 모듈은 인터페이스를 전역으로 만들지 않고, 함수 그룹 안에서 공유할 값은 top include의 전역 데이터나 클래스 속성으로 따로 선언해요."]
);

Object.assign(DETAIL, {
"옛 문법 개요 (Obsolete)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  p: ["옛 언어 요소는 오래된 릴리스와의 호환성 때문에만 남아 있어요. 대부분 ABAP Objects 클래스 안에서는 금지돼요. 수업에서 보는 옛 프로그램(헤더 라인, OCCURS, TABLES 매개변수, FORM, MOVE, SELECT ... ENDSELECT의 옛 모양 등)은 읽을 줄은 알아야 하지만, 새로 쓸 때는 대체 문법을 써요.", "이 묶음의 항목은 원본 목차의 '옛 요소' 장 순서를 따라요. 프로그램 속성·문장 구조·시스템 필드, 모듈화(서브루틴·함수 모듈), 선언(헤더 라인 포함), 호출, 프로그램 흐름, 내부 데이터 처리, 외부 데이터 처리(옛 SQL·데이터 클러스터·LDB), RAP, 화면·리스트, 텍스트 환경, 프로그램 편집, 통신 순이에요."],
  g: [
    ["옛 요소 영역과 대체 방향", [
      ["옛 프로그램 속성", "Non-Unicode ABAP, 고정 소수점 끄기, 옛 언어 버전 3·4", "Standard ABAP 이상, 고정 소수점 켜기"],
      ["서브루틴·TABLES 매개변수", "FORM/PERFORM, 함수 모듈 TABLES", "메서드와 CHANGING 매개변수"],
      ["헤더 라인·OCCURS", "DATA ... OCCURS, HEADER LINE, TABLES 문", "STANDARD TABLE OF ... WITH EMPTY KEY와 별도 작업 영역"],
      ["MOVE, ADD, COMPUTE 등", "계산·대입 문장", "= 와 += 와 계산식"],
      ["옛 SQL", "짧은 형태 SELECT, 공백 구분 목록, 옛 호스트 변수", "필드 목록 쉼표, @ 호스트 변수, INTO 뒤쪽 배치"],
      ["LDB·컨텍스트·Extract", "논리적 데이터베이스, CONTEXTS, FIELD-GROUPS", "ABAP SQL과 인터널 테이블"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "원본은 옛 요소에 모두 대체 방법이 있다고 설명해요."
  ],
  src: [
    "abenobsolete_modularization.htm",
    "abenevent_block_obsolete.htm",
    "abensyntax_obsolete.htm",
    "abenoperand_positions_obsolete.htm",
    "abenfunction_modules_obsolete.htm"
  ]
},
"옛 프로그램 속성 (Unicode 검사 해제 등)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["옛 프로그램 속성", [
      ["Non-Unicode ABAP (언어 버전 ID 없음)", "Unicode 검사를 끄는 옛 언어 버전이에요. 현재 AS ABAP는 Unicode 시스템만 지원해서 이 버전 프로그램은 더 실행되지 않아요. 되돌려 설정하면 안 돼요.", "Standard ABAP (Unicode 검사 켬)"],
      ["고정 소수점 연산(Fixed point arithmetic) 끄기", "프로그램을 만들면 기본으로 켜져 있고 되돌릴 수 없는 속성이에요. 끄면 packed(p) 숫자의 소수점 위치가 계산에서 무시되고, 클래식 다이나프로 출력, c·string으로 대입, WRITE [TO] 서식에서만 반영돼요.", "항상 켜 둬요"],
      ["Static ABAP with restricted object use (버전 ID 3)", "Standard ABAP 규칙에 외부 오브젝트 접근 제한을 더하고, 동적 지정과 동적 프로그램 생성 문장을 금지한 버전이에요. 허용 오브젝트 목록은 동결되었어요.", "Standard ABAP 이상 (ABAP for Cloud Development 포함)"],
      ["Standard ABAP with restricted object use (버전 ID 4)", "ID 3과 같은데 동적 언어 요소는 금지하지 않는 버전이에요. 이것도 목록이 동결되었어요.", "Standard ABAP 이상"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "현재 릴리스에서는 위 옛 버전이 모두 지원되지 않아요.",
    "ABAP SQL의 엄격 모드(strict mode) 문법 검사는 Unicode 검사와 고정 소수점 속성이 꺼져 있지 않을 것을 요구해요."
  ],
  src: [
    "abennon_unicode_obsolete.htm",
    "abennon_fixed_point_obsolete.htm",
    "abenabap_versions_obsolete.htm"
  ]
},
"옛 문장 구조 (구분 기호·오프셋 연산자 생략)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["옛 문장 구조", [
      ["리터럴·오프셋/길이 뒤 구분 기호 생략", "클래스 밖에서 리터럴이나 오프셋/길이 뒤에 공백, 쉼표, 콜론, 마침표, 줄 끝을 안 써도 되던 옛 방식이에요. 클래스 안에서는 금지, 밖에서는 경고예요.", "구분 기호를 분명히 써요"],
      ["오프셋·길이 연산자(+, ( )) 생략", "필드 이름 바로 뒤의 + 하나, ( ) 앞의 +, 빈 괄호 등은 없는 것으로 해석되던 옛 규칙이에요.", "lv+2(3) 처럼 연산자를 모두 써요"],
      ["확장 함수형 오퍼랜드 위치", "IS [NOT] INITIAL의 operand, WHEN의 operand, MOVE의 source 자리에 인수가 하나의 데이터 오브젝트인 내장 함수(숫자 일반·부동소수점·문자열 길이·바이트 문자열 길이·줄 수 함수)를 쓸 수 있던 방식이에요. 인수가 식, 함수형 메서드, 다른 내장 함수이면 안 돼요.", "WHEN에는 상수 값을 쓰고, MOVE는 = 로 바꿔요"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "확장 함수형 오퍼랜드 위치는 역사적인 이유로만 남았어요. 다른 문장의 오퍼랜드 위치는 이미 함수·식이 쓸 수 있는 일반 위치로 바뀌었어요.",
    "IS INITIAL 자리는 계산식이 안 되고, WHEN 뒤에서는 원래 연산을 하면 안 되고 상수만 쓰는 것이 좋아요. 반면 CASE 뒤의 오퍼랜드는 일반 식 위치로 바뀌었어요."
  ],
  src: [
    "abensyntax_obsolete.htm",
    "abenoperand_positions_obsolete.htm",
    "abenextended_functional_positions.htm"
  ]
},
"의사 주석 (\"#EC, \"#AU)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["의사 주석 두 종류", [
      ["... \"#EC ID", "확장 프로그램 검사(SLIN)에서 해당 문장의 경고를 숨겨요. 줄 나머지가 의사 주석이에요. 문장을 여러 줄로 나눠야 한 문장에서 경고를 여러 개 숨길 수 있어요.", "프라그마 ##ID (대응표는 프로그램 ABAP_SLIN_PRAGMAS)"],
      ["... \"#EC CI_...", "접두어 CI_는 Code Inspector용 의사 주석이에요. 아직 프라그마로 바뀌지 않았어요.", "그대로 사용 (대체 없음)"],
      ["... \"#AU Risk_Level Critical|Dangerous|Harmless", "CLASS ... FOR TESTING 문장에서 테스트 클래스의 위험 수준을 정해요.", "CLASS ... FOR TESTING RISK LEVEL ..."],
      ["... \"#AU Duration Short|Medium|Long", "테스트 클래스의 실행 시간 등급을 정해요.", "CLASS ... FOR TESTING DURATION ..."]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "의사 주석은 대소문자를 구분해요. 문법이 다르면 테스트를 실행할 때 경고가 나요.",
    "\"#EC *는 프라그마로 경고를 끄는 프로그램에서 쓰면 안 돼요. 끌 수 없는 확장 검사 경고가 생겨요. SET EXTENDED CHECK도 마찬가지예요.",
    "테스트 속성 둘을 모두 정하려면 CLASS 문장이 두 줄 이상이어야 해요. 기존 의사 주석은 무시되지 않지만 쓰지 않는 것이 좋아요."
  ],
  src: [
    "abenpseudo_comment_slin.htm",
    "abenpseudo_comment_test_class.htm"
  ]
},
"옛 시스템 필드 (sy-appli, sy-ttabc 등)": {
  src: ["abensystem_fields_obsolete.htm"],
  h: H9,
  g: [["R/2 시절에서 남은 값 없는 필드", [
    ["sy-appli, sy-dcsys, sy-fmkey", "R/2의 설치 애플리케이션 ID, R/2 다이얼로그 시스템, 예전 기능 코드 메뉴예요. 값이 채워지지 않아요.", "쓰지 않아요"],
    ["sy-batzd, sy-batzm, sy-batzo, sy-batzs, sy-batzw", "백그라운드 일정의 매일, 매월, 한 번, 즉시, 매주 ID예요. 값이 안 채워져요.", "백그라운드 잡 API(예: 잡 함수·클래스)"],
    ["sy-brep4, sy-bspld, sy-prefx", "백그라운드 처리의 즉시 스풀 출력 ID와 잡 접두어예요. 값이 안 채워져요.", "쓰지 않아요"],
    ["sy-ccurs, sy-ccurt, sy-cdate, sy-ctabl, sy-ctype, sy-waers", "R/2의 CURRENCY CONVERSION 환율·결과·날짜·테이블·유형, 전표 읽을 때 회사 코드 통화예요. 값이 안 채워져요.", "통화 환산 함수 모듈이나 클래스를 써요"],
    ["sy-locdb, sy-locop, sy-macdb", "로컬 데이터베이스(미구현), 매치코드 파일 이름이에요.", "쓰지 않아요"],
    ["sy-lstat", "프로그램이 정하는 리스트 단계 이름이에요. 더 이상 관리되지 않아요.", "쓰지 않아요"],
    ["sy-marky", "R/2 옛 문장 MARK의 현재 줄 글자예요.", "쓰지 않아요"],
    ["sy-msgli, sy-sfnam", "문서화되지 않은 필드예요.", "쓰지 않아요"],
    ["sy-pagct", "R/2의 리스트당 최대 페이지 수예요.", "쓰지 않아요"],
    ["sy-sponr, sy-tfdsn", "R/2에서 TRANSFER로 스풀 파일을 처리할 때 쓰던 번호, 익스트랙트 외부 파일 이름이에요.", "쓰지 않아요"],
    ["sy-tmaxl, sy-tname, sy-toccu, sy-tpagi, sy-ttabc, sy-ttabi", "인터널 테이블의 최대 항목 수, 읽고 쓴 테이블 이름, 처음 메모리 요구량, 페이징 영역 저장 여부, 마지막 읽은 줄 인덱스, 프로그램 메모리 내 오프셋이에요. 안 채워져요.", "sy-tabix, DESCRIBE TABLE ... LINES, lines( )"],
    ["sy-willi, sy-winco, sy-windi, sy-winro, sy-winsl", "상세 목록(GUI 창)의 선택 줄 번호, 커서 위치(열·행), 리스트 인덱스, 선택 줄 내용이에요.", "각각 sy-lilli, sy-cucol, sy-lsind, sy-curow, sy-lisel"],
    ["sy-winx1, sy-winx2, sy-winy1, sy-winy2", "상세 목록 창 좌표예요. 더 쓰지 않아요.", "쓰지 않아요"]
  ], H9], ["스풀 파라미터 필드 (중복 정보)", [
    ["sy-paart, sy-pdest, sy-plist", "포맷, 출력 장치, 스풀 요청 이름", "구조 PRI_PARAMS의 같은 이름 필드"],
    ["sy-pexpi, sy-prabt, sy-prbig, sy-prcop", "보관 기간, 부서, 표지, 복사 수", "PRI_PARAMS"],
    ["sy-prdsn, sy-primm, sy-prnew, sy-prrec, sy-prrel, sy-prtxt, sy-rtitl", "스풀 파일 이름, 즉시 출력, 새 스풀 요청, 수신자, 즉시 삭제, 설명 텍스트, 스풀러 프로그램 제목", "PRI_PARAMS"]
  ], H9]],
  n: ["스풀을 켜면 PRI_PARAMS의 일부가 같은 이름의 시스템 필드에도 써지지만, 이 정보는 중복이라 쓰지 않아요.", "표의 필드 타입과 길이는 원문 표에 있어요(예: sy-appli x 2, sy-lstat c 16, sy-winsl c 79). 필드가 많아서 같은 의미끼리 묶었어요.", "sy-subrc, sy-tabix, sy-index 같은 지금 쓰는 시스템 필드와는 달리 이 필드들은 값이 채워지지 않는다고 생각하면 돼요."]
},
"내장 구조 screen (옛)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["screen 구조를 쓰는 옛 형태", [
      ["LOOP AT SCREEN.", "내장 구조 screen을 암묵적으로 작업 영역으로 써서 화면 필드를 하나씩 읽어요.", "LOOP AT SCREEN INTO gs_screen."],
      ["MODIFY SCREEN.", "내장 screen 구조의 값으로 화면 필드를 바꿔요.", "MODIFY SCREEN FROM gs_screen."],
      ["screen-name, screen-input, screen-active ...", "내장 구조의 컴포넌트를 직접 읽고 써요.", "DATA gs_screen TYPE screen. 로 선언한 구조의 컴포넌트"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "같은 이름 screen을 현재 문맥에서 직접 선언하면 내장 구조는 가려져요.",
    "긴 형태인 LOOP AT SCREEN INTO screen, MODIFY SCREEN FROM screen에서도 내장 screen 구조를 가리키는 이름을 쓰지 말라고 해요."
  ],
  src: [
    "abenscreen_structure_obsolete.htm"
  ]
},
"FUNCTION, TABLES 매개변수": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["TABLES 매개변수 규칙", [
      ["TABLES p TYPE itab_type", "DDIC의 표준 테이블(평평한 줄 타입)만 가능해요. 완전한 타입도, generic 타입도 돼요. TYPE REF TO는 안 돼요. 타입을 안 쓰면 STANDARD TABLE이에요.", "CHANGING cp TYPE itab_type"],
      ["TABLES p STRUCTURE struc", "줄 타입에 구조 struc를 씌워요. 테이블 키는 generic이에요.", "CHANGING + 테이블 타입"],
      ["TABLES p ... OPTIONAL", "넘기지 않아도 되는 매개변수예요.", "CHANGING p ... OPTIONAL"],
      ["전달 방식", "참조 전달(pass by reference)만 돼요. 값 전달은 안 돼요.", "CHANGING은 값 전달 선택 가능해요."],
      ["헤더 라인", "TABLES 매개변수는 늘 헤더 라인이 있어요. 헤더 라인 없는 테이블을 넘기면 빈 지역 헤더 라인을 만들고, 헤더 라인 있는 테이블을 넘기면 본체와 헤더 라인을 둘 다 넘겨요.", "DATA ls_row LIKE LINE OF ct_tab."]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]],
    ["접근 제한 (ITAB_STRUC_ACCESS_VIOLATION)", [
      ["READ TABLE ... INTO wa ... COMPARING|TRANSPORTING ... (name)", "wa 뒤 메모리 영역을 name으로 접근하면 런타임 오류가 나요.", "실제 줄 타입의 작업 영역을 써요"],
      ["MODIFY itab FROM wa TRANSPORTING ... (name)", "같은 이유로 중단돼요.", "같은 해결"],
      ["APPEND wa TO itab SORTED BY ... (name)", "같은 이유로 중단돼요.", "같은 해결"],
      ["READ TABLE ... COMPARING ALL FIELDS, COLLECT wa INTO itab", "wa가 줄 타입보다 짧으면 중단돼요.", "같은 해결"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "TABLES 매개변수에 STRUCTURE로 타입을 정하면 줄이 더 긴 실제 테이블도 연결할 수 있어요. 컴파일 때는 맞아 보여도 실행할 때 실제 타입이 평가되어서 위의 오류가 나요. 헤더 라인을 암묵적 작업 영역으로 쓸 때 특히 잘 생겨요.",
    "예외: basXML이 RFC 로그로 설정되지 않았다면, RFC 가능 함수 모듈에서 TABLES 매개변수가 CHANGING보다 훨씬 빠를 수 있어요.",
    "수업 코드나 옛 함수 모듈에서 TABLES 매개변수를 아직 자주 만나요. 읽을 줄은 알아 둬요."
  ],
  src: [
    "abentables_parameters_restrictions.htm",
    "abenfunction_modules_obsolete.htm"
  ]
},
"FUNCTION, LIKE, STRUCTURE (옛 타이핑)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["옛 타이핑 두 가지", [
      ["LIKE struc-comp", "DDIC의 평평한 구조·DB 테이블·뷰의 기본 컴포넌트 하나를 따라가는 타이핑이에요. 타입 검사는 TYPE과 같지만 packed 숫자의 소수 자리는 무시돼요. 타입 그룹 타입은 못 써요.", "TYPE struc-comp"],
      ["LIKE struc STRUCTURE struc", "평평한 DDIC 구조를 매개변수에 씌워서(casting) 컴포넌트에 접근해요. 구조체 실제 인수는 앞부분의 조각(fragment) 모양이 맞고 길이가 같거나 길어야 하고, 기본 실제 인수는 문자형 평평한 타입이어야 해요.", "TYPE struc, 또는 generic 매개변수 + ASSIGN ... CASTING"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "함수 그룹의 전역 구조에 같은 이름(구조 이름·컴포넌트 이름)이 있으면 LIKE는 DDIC가 아니라 함수 그룹의 구조를 가리켜서 문법 검사 경고가 나요.",
    "Function Builder에서 TYPE을 쓰면 소스에도 TYPE으로 표시되고, 항상 DDIC 타입을 가리켜요(함수 그룹 지역 타입이 아니에요)."
  ],
  src: [

  ]
},
"함수 모듈 전역 매개변수 (Globalize)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["전역 인터페이스의 동작", [
      ["완전히 타입이 정해진 값 전달 매개변수", "top include에 같은 이름의 전역 데이터 오브젝트를 선언한 것처럼 취급해요. 함수 그룹 전체에서 보이고 함수가 끝나도 값이 남아요.", "함수 그룹 전역 데이터 또는 클래스 속성"],
      ["그 밖의 매개변수", "같은 이름의 데이터 오브젝트가 있는 것처럼 보이지만(TABLES는 본체와 헤더 라인 둘) 내부적으로 필드 심볼이라 함수 실행 중에만 접근해요. 실행 중이 아닐 때 접근하면 GETWA_NOT_ASSIGNED 런타임 오류예요.", "접근 시점을 신경 쓰지 않도록 쓰지 않아요"],
      ["이름 충돌", "함수 그룹에 같은 이름의 전역 데이터를 만들면 안 되고, 여러 함수 모듈이 전역 인터페이스이면 같은 이름 매개변수는 정의가 같아야 해요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "새 함수 모듈에서는 인터페이스를 전역으로 만들지 않아요."
  ],
  src: [

  ]
}
});
}
