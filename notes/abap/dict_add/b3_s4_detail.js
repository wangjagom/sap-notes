// ===== 묶음 4: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["| | (문자열 템플릿), 세부","abenstring_templates.htm","str",0,"| | (문자열 템플릿)의 나머지 옵션과 주의를 모아 둬요.","",""],
["리터럴 (숫자·문자), 세부","abenliteral.htm","d",0,"리터럴 (숫자·문자)의 나머지 옵션과 주의를 모아 둬요.","",""],
["DATA( ) 인라인 선언, 세부","abendata_inline.htm","d",0,"DATA( ) 인라인 선언의 나머지 옵션과 주의를 모아 둬요.","",""],
["연산자와 식 개요, 세부","abenoperators_expressions.htm","expr",0,"연산자와 식 개요의 나머지 옵션과 주의를 모아 둬요.","",""],
["SE11, 세부","","tcode",0,"SE11의 나머지 옵션과 주의를 모아 둬요.","",""],
["SE38, 세부","","tcode",0,"SE38의 나머지 옵션과 주의를 모아 둬요.","",""],
["DDIC: Data Element, 세부","abenddic_data_elements.htm","ddic",0,"DDIC: Data Element의 나머지 옵션과 주의를 모아 둬요.","",""],
["DDIC: Domain, 세부","abenddic_domains.htm","ddic",0,"DDIC: Domain의 나머지 옵션과 주의를 모아 둬요.","",""],
["DDIC: Database Table, 세부","abenddic_database_tables.htm","ddic",0,"DDIC: Database Table의 나머지 옵션과 주의를 모아 둬요.","",""],
["DDIC: Foreign Key·Check Table, 세부","abenddic_database_tables_forkeyrel.htm","ddic",0,"DDIC: Foreign Key·Check Table의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"| | (문자열 템플릿), 세부": {
  lvl: "심화", pre: ["| | (문자열 템플릿)"],
  g: [
    ["서식 옵션 ({ 변수 옵션 = 값 }) (이어서)", [
      ["WIDTH = n / ALIGN = LEFT | RIGHT | CENTER / PAD = 문자", "칸 너비, 정렬, 빈칸 채울 문자를 정해요.", "{ gv_carrid WIDTH = 5 ALIGN = RIGHT }"],
      ["CASE = UPPER / LOWER", "대문자나 소문자로 바꿔요.", ""]
    ]]
  ]
},
"리터럴 (숫자·문자), 세부": {
  lvl: "심화", pre: ["리터럴 (숫자·문자)"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "리터럴은 여러 줄에 걸쳐 쓸 수 없어요. 문자 리터럴은 [[리터럴 연산자 (&)]]로 이어요.", ""],
      ["주의 2", "가이드라인: 의미가 있는 값은 리터럴 대신 상수로 선언해요.", ""]
    ]]
  ]
},
"DATA( ) 인라인 선언, 세부": {
  lvl: "심화", pre: ["DATA( ) 인라인 선언"],
  g: [
    ["대표 선언 위치 (이어서)", [
      ["CALL TRANSFORMATION ... RESULT XML DATA(x)", "", ""]
    ], ["위치", "설명", "비고"]]
  ]
},
"연산자와 식 개요, 세부": {
  lvl: "심화", pre: ["연산자와 식 개요"],
  g: [
    ["연산자 (이어서)", [
      ["비교 연산자", "= <> < > <= >= BETWEEN IN, CO CA CS CP ... BYTE-CO O Z M ...", ""],
      ["논리 연산자", "AND OR NOT EQUIV", ""]
    ], ["갈래", "연산자", "예"]]
  ]
},
"SE11, 세부": {
  lvl: "심화", pre: ["SE11"],
  g: [
    ["자주 쓰는 메뉴·탭·버튼 (이어서)", [
      ["Utilities → Table Maintenance Generator", "SM30에서 쓸 유지보수 화면을 만들어요.", ""],
      ["Utilities → Table Contents → Display", "테이블 데이터를 SE16 화면으로 봐요.", ""]
    ], ["메뉴·탭·버튼", "하는 일", "단축키"]]
  ]
},
"SE38, 세부": {
  lvl: "심화", pre: ["SE38"],
  g: [
    ["자주 쓰는 메뉴·탭·버튼 (이어서)", [
      ["Pretty Printer", "들여쓰기와 대소문자를 정리해요.", "Shift+F1"],
      ["Where-Used List", "이 객체를 쓰는 곳을 찾아요. 바꾸기 전에 영향 범위를 봐요.", "Ctrl+Shift+F3"]
    ], ["메뉴·탭·버튼", "하는 일", "단축키"]]
  ]
},
"DDIC: Data Element, 세부": {
  lvl: "심화", pre: ["DDIC: Data Element"],
  g: [
    ["의미 속성 (SE11 탭) (이어서)", [
      ["SPA/GPA Parameter", "기본 타입일 때만. 화면 필드를 파라미터 값으로 채워요", "CAR"],
      ["Input History", "SAP GUI 입력 기록 켜기/끄기. 민감한 필드는 꺼요", ""],
      ["Bidirectional (BIDI)", "히브리어·아랍어 같은 양방향 글자 처리. 쓰기 방향, BIDI 필터", ""],
      ["Default Component Name", "이 Data Element로 만든 필드 이름 제안", "CARRID"],
      ["Change Document", "Change Document Object가 있을 때 이 필드 변경을 기록할지. 참조 타입은 안 돼요", ""]
    ], ["속성", "하는 일", "예"]]
  ]
},
"DDIC: Domain, 세부": {
  lvl: "심화", pre: ["DDIC: Domain"],
  g: [
    ["의미 속성 (Definition / Value Range 탭) (이어서)", [
      ["Time Format", "TIMS의 24시간/12시간 표시", ""],
      ["Fixed Values / Intervals", "값 범위. CHAR는 10글자까지, 숫자 타입은 0 이상 정수", "C, F, Y"],
      ["Value Table", "Check Table 기본 제안값. 검사는 안 해요", "SCARR"]
    ], ["속성", "하는 일", "예"]],
    ["주의 더 보기", [
      ["주의 1", "7.58부터 CDS Enumerated Type이 Fixed Value Domain과 비슷한 기능을 해요. CDS 데이터 모델에서는 그쪽을 권해요.", ""]
    ]]
  ]
},
"DDIC: Database Table, 세부": {
  lvl: "심화", pre: ["DDIC: Database Table"],
  g: [
    ["Text Language", [
      ["LANG 필드 하나를 표시", "MDMP ↔ Unicode 시스템 사이 데이터 변환(IMPORT FROM 데이터 클러스터, 바이너리 RFC의 TABLES 파라미터)에 써요", ""],
      ["이송", "CTS 설정에 따라 원래 언어 줄만 이송될 수 있어요", ""]
    ], ["설정", "효과", "예"]],
    ["주의 더 보기", [
      ["주의 1", "알맞은 CDS View를 Replacement Object로 지정하면 ABAP SQL 읽기가 그쪽으로 가요([[DDIC: Replacement Object]]).", ""]
    ]]
  ]
},
"DDIC: Foreign Key·Check Table, 세부": {
  lvl: "심화", pre: ["DDIC: Foreign Key·Check Table"],
  g: [
    ["사용 중지 데이터 표시 (CONFIGDEPRECATIONCODE)", [
      ["공백", "유효한 값", ""],
      ["W", "사용 중지 예정. 입력하면 경고, F4에는 보여요", ""],
      ["E", "무효. 입력하면 오류, F4에 안 보여요", ""],
      ["켜고 끄기", "CL_CONFIGURATION_DEPRECATION=>SET_DEPRECATION_ACTIVE( I_RESPECT_OBSOLETE_VALUES ), DEPRECATION_IS_ACTIVE", ""]
    ], ["값", "뜻", "예"]]
  ]
}
});
