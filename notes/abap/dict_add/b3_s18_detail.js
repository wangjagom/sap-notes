// ===== 묶음 18: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["테이블 컨트롤 (Table Control), 세부","abendynp_table_controls.htm","dyn",0,"테이블 컨트롤 (Table Control)의 나머지 옵션과 주의를 모아 둬요.","",""],
["컨텍스트 메뉴 (CL_CTMENU), 세부","abendynpro_context_menus.htm","dyn",0,"컨텍스트 메뉴 (CL_CTMENU)의 나머지 옵션과 주의를 모아 둬요.","",""],
["비교 규칙 (참조·구조체·열거형·테이블), 세부","abenlogexp_rules_operands_struc.htm","flow",0,"비교 규칙 (참조·구조체·열거형·테이블)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ABAP 문장 예외 클래스 (CX_SY_...), 세부","abenabap_exception_classes.htm","exc",0,"ABAP 문장 예외 클래스 (CX_SY_...)의 나머지 옵션과 주의를 모아 둬요.","",""],
["세션과 메모리 영역 (사용자 세션, ABAP 세션, 내부 세션), 세부","abenmemory_organization.htm","prog",0,"세션과 메모리 영역 (사용자 세션, ABAP 세션, 내부 세션)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ABAP Doc (\"!), 세부","abendoccomment.htm","prog",0,"ABAP Doc (\"!)의 나머지 옵션과 주의를 모아 둬요.","",""],
["EXPORT, 세부","abapexport_data_cluster.htm","file",0,"EXPORT의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"테이블 컨트롤 (Table Control), 세부": {
  lvl: "심화", pre: ["테이블 컨트롤 (Table Control)"],
  g: [
    ["CXTAB_CONTROL 성분 (이어서)", [
      ["line_selector", "선택 열이 있는지('X'/공백)예요.", ""],
      ["h_grid / v_grid", "가로·세로 구분선이 있는지예요.", ""],
      ["invisible", "컨트롤 전체를 숨길지예요.", ""],
      ["cols", "열마다 속성을 담은 인터널 테이블(CXTAB_COLUMN)이에요.", ""]
    ], ["성분", "뜻", "예"]]
  ]
},
"컨텍스트 메뉴 (CL_CTMENU), 세부": {
  lvl: "심화", pre: ["컨텍스트 메뉴 (CL_CTMENU)"],
  g: [
    ["CL_CTMENU 주요 메서드 (이어서)", [
      ["SET_DEFAULT_FUNCTION", "강조해 보일 기본 기능을 정해요.", ""]
    ], ["메서드", "하는 일", "예"]]
  ]
},
"비교 규칙 (참조·구조체·열거형·테이블), 세부": {
  lvl: "심화", pre: ["비교 규칙 (참조·구조체·열거형·테이블)"],
  g: [
    ["규칙 (이어서)", [
      ["열거형", "같은 열거형 타입끼리만 비교해요. c, string과 바로 비교할 수 없어 CONV가 필요해요.", ""],
      ["인터널 테이블", "줄 타입이 비교 가능해야 해요. 줄이 많은 쪽이 커요. 줄 수가 같으면 줄별로 비교해요.", ""],
      ["메시", "완전히 호환되는 메시끼리만, 구조체처럼 컴포넌트별로 비교해요.", ""]
    ], ["피연산자", "규칙", "비고"]]
  ]
},
"ABAP 문장 예외 클래스 (CX_SY_...), 세부": {
  lvl: "심화", pre: ["ABAP 문장 예외 클래스 (CX_SY_...)"],
  g: [
    ["자주 만나는 묶음 (상위 → 하위) (이어서)", [
      ["CX_SY_OPEN_SQL_ERROR", "CX_SY_OPEN_SQL_DB, CX_SY_DYNAMIC_OSQL_ERROR ...", "ABAP SQL"],
      ["CX_SY_FILE_ACCESS_ERROR", "CX_SY_FILE_OPEN, CX_SY_FILE_IO ...", "파일"],
      ["CX_SY_MOVE_CAST_ERROR", "다운캐스트 실패", "?=, CAST"],
      ["CX_SY_REF_IS_INITIAL", "빈 참조로 메서드 호출", ""],
      ["CX_SY_NO_HANDLER", "인터페이스 위반으로 전파 실패", "CX_NO_CHECK"]
    ], ["상위 클래스", "대표 하위 클래스", "영역"]]
  ]
},
"세션과 메모리 영역 (사용자 세션, ABAP 세션, 내부 세션), 세부": {
  lvl: "심화", pre: ["세션과 메모리 영역 (사용자 세션, ABAP 세션, 내부 세션)"],
  g: [
    ["ABAP 세션 더 열기", [
      ["명령 필드에 /o + 트랜잭션 코드", "새 창(ABAP 세션)을 열어요.", "/oSE38"],
      ["함수 모듈 TH_CREATE_MODE", "프로그램에서 새 ABAP 세션을 열어요.", ""],
      ["비동기 RFC 중 화면 호출", "RFC 클라이언트에서 SAP GUI 통신용 세션이 하나 더 필요해요.", ""]
    ]],
    ["주의 더 보기", [
      ["주의 1", "내부 세션 안에서 프로그램이 어떻게 묶이는지는 [[내부 세션 안의 프로그램 (프로그램 그룹)]]에서 봐요.", ""]
    ]]
  ]
},
"ABAP Doc (\"!), 세부": {
  lvl: "심화", pre: ["ABAP Doc (\"!)"],
  g: [
    ["짧은 글(short text)", [
      ["<p class=\"shorttext\">", "ADT에서 짧은 글 대신 제목처럼 보여 줘요.", ""],
      ["<p class=\"shorttext synchronized\">", "클래스·함수 모듈과 성분의 시스템 짧은 글과 서로 맞춰요. 길이는 시스템 짧은 글 길이로 제한돼요.", ""],
      ["lang=\"..\"", "짧은 글이 원래 언어로 쓰였음을 표시해요(선택).", ""]
    ], ["모양", "하는 일", "예"]],
    ["주의 더 보기", [
      ["주의 1", "동기화된 짧은 글은 번역 대상 짧은 글을 바꾸므로 원래 언어로 써요. 'ABAP Doc은 영어로'라는 규칙의 예외예요.", ""]
    ]]
  ]
},
"EXPORT, 세부": {
  lvl: "심화", pre: ["EXPORT"],
  g: [
    ["더 있는 옵션 (이어서)", [
      ["TO SHARED MEMORY / SHARED BUFFER dbtab(ar) ... ID id", "AS 인스턴스의 공유 메모리. BUFFER는 꽉 차면 오래된 것을 밀어내요", ""]
    ]],
    ["주의 더 보기", [
      ["주의 1", "예외는 [[데이터 클러스터 (Data Cluster)]]의 표를 봐요.", ""]
    ]]
  ]
}
});
