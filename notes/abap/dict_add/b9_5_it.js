// ===== 원본 전체 묶음 9: 옛 문법 (5) 옛 인터널 테이블 처리·추출 데이터셋 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
{
const H9 = ['옛 형태', '설명', '지금 쓰는 형태'];
D.push(
["인터널 테이블 문장의 짧은 형태 (헤더 라인)","abenitab_short_forms.htm","it",1,"헤더 라인이 있는 표준 테이블에서만 쓸 수 있는 짧은 문장이에요. 작업 영역을 안 쓰면 INTO itab, itab INTO, itab TO, FROM itab이 암묵적으로 붙고 여기서 itab은 헤더 라인이에요. 클래스 안에서는 금지예요. 대상은 READ TABLE, LOOP AT, INSERT, COLLECT, APPEND, MODIFY, DELETE예요.","DATA itab TYPE STANDARD TABLE OF scarr WITH HEADER LINE.\nitab-carrid = 'LH'.\nAPPEND itab.                   \" APPEND itab TO itab[]\nREAD TABLE itab INDEX 1.       \" INTO itab 가 암묵적으로 붙어요\nLOOP AT itab.                  \" INTO itab 가 암묵적으로 붙어요\n  MODIFY itab.\nENDLOOP.","DATA gt_scarr TYPE STANDARD TABLE OF scarr WITH EMPTY KEY.\nDATA gs_scarr TYPE scarr.\nAPPEND gs_scarr TO gt_scarr.\nREAD TABLE gt_scarr INTO gs_scarr INDEX 1.\nLOOP AT gt_scarr INTO gs_scarr. ... ENDLOOP."],
["*sys* (옛 의사 컴포넌트)","abensys_table_body.htm","it",1,"헤더 라인이 있는 옛 표준 테이블에서 테이블 본체를 가리키는 옛 표기 itab-*sys*예요. itab[]와 같은 뜻이에요.","DATA itab TYPE TABLE OF scarr WITH HEADER LINE.\nSELECT * FROM scarr INTO TABLE itab-*sys*.","itab[] 처럼 대괄호를 쓰거나, 아예 헤더 라인 없는 테이블을 써요."],
["READ TABLE, 옛 검색 키","abapread_table_obsolet.htm","it",1,"READ TABLE에서 클래스 밖에서만 쓸 수 있는 검색 키 세 가지 옛 형태예요. 키를 안 쓰는 형태(헤더 라인의 표준 키 값으로 검색), WITH KEY dobj(왼쪽 정렬한 앞부분 비교), WITH KEY = dobj(줄 전체 비교)가 있어요.","DATA itab TYPE STANDARD TABLE OF scarr WITH HEADER LINE.\nitab-carrid = 'LH'.\nREAD TABLE itab.                  \" 키 생략\nREAD TABLE itab WITH KEY = gs_x.  \" 줄 전체 비교","READ TABLE gt_scarr INTO gs_scarr WITH KEY carrid = 'LH'.\nREAD TABLE gt_i TRANSPORTING NO FIELDS WITH KEY table_line = 5."],
["LOOP AT itab, WHERE TABLE LINE","abaploop_table_line.htm","it",1,"LOOP의 WHERE 조건에서 의사 컴포넌트 table_line 대신 TABLE LINE이라고 쓰던 옛 표기예요. 클래스 밖에서만 가능하고 컴파일러가 오류로 취급해도 좋을 호환용이에요.","LOOP AT gt_i INTO gv_i WHERE TABLE LINE > 10.\nENDLOOP.","LOOP AT gt_i INTO gv_i WHERE table_line > 10."],
["AT NEW|END OF <fs> (필드 심볼)","abapat_itab_obsolete.htm","it",1,"LOOP에서 INTO wa나 ASSIGNING <fs>를 쓸 때 AT NEW, AT END OF 뒤에 필드 심볼을 쓰면 wa나 <fs>의 해당 컴포넌트가 이 필드 심볼에 연결돼요. 클래스 밖에서만 가능해요.","gv_name = 'WA-COL1'.\nASSIGN (gv_name) TO <comp>.\nLOOP AT gt_itab INTO gs_wa.\n  AT NEW <comp>.\n  ENDAT.\nENDLOOP.","gv_name = 'COL1'.\nLOOP AT gt_itab INTO gs_wa.\n  AT NEW (gv_name).\n  ENDAT.\nENDLOOP."],
["SORT itab BY <fs> (필드 심볼)","abapsort_itab_obsolete.htm","it",1,"헤더 라인이 있는 인터널 테이블에서 SORT ... BY 뒤에 필드 심볼을 정렬 기준으로 쓰던 옛 형태예요. 필드 심볼에 헤더 라인의 컴포넌트나 헤더 라인 전체가 연결돼 있으면 그 기준으로 정렬하고, 연결이 없으면 무시하고, 다른 오브젝트가 연결되면 잡을 수 없는 예외가 나요.","gv_name = 'ITAB-COL1'.\nASSIGN (gv_name) TO <fs>.\nSORT itab BY <fs>.","gv_name = 'COL1'.\nSORT itab BY (gv_name)."],
["SEARCH itab","abapsearch_itab.htm","it",1,"인덱스 테이블의 줄들에서 패턴을 찾는 옛 문장이에요. 해시 테이블과 보조 키가 있는 테이블에는 쓸 수 없어요. 헤더 라인은 찾지 않아요. 처음 찾은 곳에서 멈추고 sy-tabix에 줄 인덱스, sy-fdpos에 줄 안 오프셋이 들어가요.","DATA gt_text TYPE STANDARD TABLE OF string WITH EMPTY KEY.\nSEARCH gt_text FOR 'see' AND MARK.","FIND 'see' IN TABLE gt_text MATCH LINE DATA(gv_line) MATCH OFFSET DATA(gv_off)."],
["PROVIDE, 짧은 형태","abapprovide_obsolete.htm","it",1,"HR 인포타입(INFOTYPES 문으로 선언했거나 같은 구조) 인터널 테이블을 위한 옛 PROVIDE예요. FIELDS 없이 컴포넌트를 나열해서 긴 형태와 구분해요. 전문가용이고 HR 환경은 ABAP 자체가 아니라서 원본에도 설명이 없어요. 클래스 안에서는 금지예요.","PROVIDE col1 col2 FROM itab1\n        col1 col2 FROM itab2\n        BETWEEN gv_low AND gv_high.\nENDPROVIDE.","긴 형태 PROVIDE FIELDS ... FROM ... INTO ... VALID ... BOUNDS ... ENDPROVIDE, 또는 인터널 테이블 LOOP으로 처리해요."],
["추출 데이터셋 (Extract, 옛)","abenabap_extracts_extended.htm","it",1,"프로그램의 내부 세션 안에 프로그램당 하나만 있는 데이터셋이에요. 데이터 오브젝트가 아니라서 타입이 없고, 줄마다 구조가 달라도 돼요. FIELD-GROUPS로 줄 구조를 선언하고 INSERT로 실행 중에 정해요. EXTRACT, SORT, LOOP, AT 문장으로 처리하고 내용을 명시적으로 지울 수 없어요.","FIELD-GROUPS: header, flight.\nINSERT sflight-carrid sflight-connid INTO header.\nINSERT sflight-fldate INTO flight.\nEXTRACT flight.","별도의 인터널 테이블(필요하면 그룹 처리 LOOP AT ... GROUP BY)을 써요."],
["SORT (추출), sort_key","abapsort_key.htm","it",1,"추출 데이터셋을 정렬할 때 필드 그룹 헤더가 아니라 BY 뒤에 쓴 필드 기준으로 정렬하는 옛 형태예요. 필드는 field group header의 컴포넌트(또는 header의 필드만 있는 필드 그룹)만 쓸 수 있고, 최대 50개예요.","SORT BY sflight-carrid DESCENDING sflight-connid AS TEXT.","인터널 테이블의 SORT lt BY carrid DESCENDING connid."],
["AT (추출 데이터셋)","abapat_extract.htm","it",1,"추출 데이터셋을 LOOP로 읽는 동안 그룹이 바뀔 때 실행되는 블록이에요. AT FIRST, AT 필드그룹 [WITH 필드그룹], AT NEW 필드, AT END OF 필드, AT LAST가 있어요. 블록 안에서는 자동으로 생기는 sum(필드)와 cnt(필드)를 쓸 수 있어요.","LOOP.\n  AT FIRST. WRITE / 'start'. ENDAT.\n  AT NEW sflight-carrid. WRITE / sflight-carrid. ENDAT.\n  AT END OF sflight-carrid. WRITE / sum(sflight-seatsocc). ENDAT.\n  AT LAST. WRITE / 'end'. ENDAT.\nENDLOOP.","인터널 테이블 LOOP의 AT NEW, AT END OF, AT LAST 또는 LOOP AT ... GROUP BY"],
["cnt( ), sum( ) (추출)","abapcnt.htm","it",1,"추출 데이터셋의 필드마다 자동으로 만들어지는 데이터 오브젝트예요. cnt(필드)는 i 타입으로, 숫자가 아닌 필드의 서로 다른 값 개수를 세요. sum(필드)는 숫자 필드와 같은 타입으로, 그룹 레벨이나 전체의 합계를 담아요. LOOP 안에서 정렬된 데이터셋에 대해 AT END OF, AT LAST에서만 값이 채워져요.","SORT BY sflight-carrid.\nLOOP.\n  AT END OF sflight-carrid.\n    WRITE: / cnt(sflight-connid), sum(sflight-seatsocc).\n  ENDAT.\nENDLOOP.","인터널 테이블 LOOP AT ... GROUP BY에서 GROUP SIZE나 REDUCE로 개수와 합계를 계산해요."]
);

Object.assign(DETAIL, {
"인터널 테이블 문장의 짧은 형태 (헤더 라인)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["암묵적으로 붙는 헤더 라인", [
      ["READ TABLE itab table_key|free_key|index.", "INTO itab이 암묵적으로 붙어요.", "READ TABLE itab INTO wa ..."],
      ["LOOP AT itab [cond].", "INTO itab이 암묵적으로 붙어요.", "LOOP AT itab INTO wa ... (또는 ASSIGNING <fs>)"],
      ["INSERT itab_position [result]", "INSERT itab INTO ... 처럼 itab(헤더 라인)이 암묵적으로 붙어요.", "INSERT wa INTO itab ..."],
      ["COLLECT itab [result].", "COLLECT itab INTO itab[] 처럼 헤더 라인이 쓰여요.", "COLLECT wa INTO itab"],
      ["APPEND TO itab [SORTED BY comp] [result].", "APPEND itab TO itab[] 처럼 헤더 라인이 쓰여요.", "APPEND wa TO itab"],
      ["MODIFY table_key|index [TRANSPORTING comp1 comp2 ...] [result].  /  MODIFY itab TRANSPORTING comp1 comp2 ... WHERE ...", "FROM itab이 암묵적으로 붙어요.", "MODIFY itab FROM wa ..."]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "헤더 라인이 있는 옛 표준 테이블에서만 가능하고 클래스 안에서는 금지예요.",
    "작업 영역을 명시하는 INTO wa, wa INTO, wa TO, FROM wa로 바꿔요.",
    "수업 코드의 옛 예제에서는 아직도 LOOP AT itab. APPEND itab. 같은 짧은 형태가 자주 보여요. 읽을 줄은 알아 둬요.",
    "나머지 옵션과 주의는 [[인터널 테이블 문장의 짧은 형태 (헤더 라인), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenitab_obsolete.htm"
  ]
},
"*sys* (옛 의사 컴포넌트)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["itab-*sys*", [
      ["... itab-*sys* ...", "헤더 라인이 있는 옛 표준 테이블의 테이블 본체를 가리켜요. itab[]와 같아요.", "itab[]"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "헤더 라인이 있는 테이블에도 접근해야 하면 본체는 itab[]만 쓰고 *sys*는 쓰지 말라고 해요."
  ],
  src: [

  ]
},
"READ TABLE, 옛 검색 키": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["옛 검색 키 3가지", [
      ["READ TABLE itab [BINARY SEARCH] ... (키 생략)", "itab은 헤더 라인이 있는 표준 테이블이어야 해요. 표준 키 컬럼 값이 헤더 라인과 같은 첫 줄을 읽어요. 헤더 라인의 키 필드가 공백뿐이면 모든 값과 일치하는 것으로 보고, 키 필드가 모두 공백이면 첫 줄을 읽어요. 표준 키에 바이트형 컴포넌트가 있으면 안 돼요.", "READ TABLE itab INTO wa WITH KEY ..."],
      ["READ TABLE itab WITH KEY dobj", "itab은 표준 테이블이어야 해요. dobj는 평평한 타입이어야 하고, 줄 앞부분이 dobj와 같은(왼쪽 정렬 비교) 첫 줄을 읽어요. 줄이 dobj보다 길면 앞부분을 dobj와 같은 타입으로 간주해요(casting).", "WITH KEY comp = ... 로 컴포넌트를 지정"],
      ["READ TABLE itab WITH KEY = dobj", "줄 전체 내용이 dobj와 같은 첫 줄을 읽어요. dobj는 줄 타입으로 변환할 수 있어야 하고, 타입이 다르면 변환 규칙에 따라 변환해서 비교해요.", "WITH KEY table_line = dobj"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "키를 생략한 READ TABLE itab ...은 READ TABLE itab FROM wa(wa가 헤더 라인)와 달라요. FROM wa는 테이블 키로 검색하는데, 이때는 공백 키 필드가 모든 값과 일치하지 않아요.",
    "검색 키 생략은 목표 영역을 암묵적으로 정하는 짧은 형태와 별개로 쓸 수 있어요.",
    "t 타입 컬럼(예: deptime)은 공백이 아니라 000000이 초기값이라 표준 키에 있으면 보통 일치하는 줄을 못 찾아요."
  ],
  src: [

  ]
},
"LOOP AT itab, WHERE TABLE LINE": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["TABLE LINE", [
      ["LOOP AT itab ... WHERE TABLE LINE ...", "클래스 밖에서 WHERE 조건의 table_line 자리에 쓰던 옛 표기예요.", "WHERE table_line ..."]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "컴파일러가 오류로 취급해도 좋을 호환용 표기예요."
  ],
  src: [

  ]
},
"AT NEW|END OF <fs> (필드 심볼)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["AT {NEW|END OF} <fsi>", [
      ["AT NEW <fsi>. / AT END OF <fsi>.", "LOOP에서 INTO wa나 ASSIGNING <fs>를 쓸 때만 가능해요(클래스 밖). 필드 심볼에 연결된 wa나 <fs>의 해당 컴포넌트가 그룹 경계 기준이에요.", "AT NEW (name). AT END OF (name). (컴포넌트 이름을 괄호에 담은 문자형 변수)"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "컴포넌트를 동적으로 정하는 방식은 괄호 (name)로 대체됐어요."
  ],
  src: [

  ]
},
"SORT itab BY <fs> (필드 심볼)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["SORT ... BY <fs>", [
      ["SORT itab BY <fs1> <fs2> ...", "헤더 라인이 있는 테이블에서 정렬 기준 comp 자리에 필드 심볼을 쓸 수 있어요. 필드 심볼에 헤더 라인 컴포넌트나 헤더 라인 전체가 연결돼 있으면 해당 기준으로 정렬하고, 아무 것도 연결되지 않았으면 무시해요. 다른 데이터 오브젝트가 연결되면 잡을 수 없는 예외예요.", "SORT itab BY (name) — 컴포넌트 이름이 든 괄호 문자형 변수나 인터널 테이블"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  src: [

  ]
},
"SEARCH itab": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["SEARCH itab FOR pattern", [
      ["IN {CHARACTER|BYTE} MODE", "문자열 처리인지 바이트열 처리인지 정해요. 안 쓰면 문자 단위로 찾아요. 줄 타입이 처리 종류에 맞아야 해요.", "FIND ... IN TABLE ... IN BYTE MODE"],
      ["STARTING AT idx1 / ENDING AT idx2", "검색할 줄 범위를 제한해요. idx는 i 타입이고 하나만 쓰면 처음부터, 또는 끝까지예요. idx가 1보다 작거나, idx1이 줄 수보다 크거나, idx2가 idx1보다 작으면 검색하지 않고 sy-subrc = 4예요.", "FROM LINE, TO LINE"],
      ["ABBREVIATED", "문자 단위 검색에서 줄임 패턴을 써요(SEARCH 문자열 처리와 같아요).", "정규식(PCRE)"],
      ["AND MARK", "문자 단위 검색에서 찾은 문자열이나 단어를 대문자로 바꿔요(SEARCH 문자열 처리와 같아요).", "REPLACE"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]],
    ["sy-subrc", [
      ["0", "itab에서 패턴을 찾았어요. sy-tabix는 줄 인덱스, sy-fdpos는 줄 안 오프셋이에요.", ""],
      ["4", "찾지 못했어요. sy-fdpos와 sy-tabix는 0이에요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "SEARCH는 모든 인덱스 테이블을, FIND IN TABLE은 표준 테이블만 지원해요.",
    "pattern은 처리 종류에 따라 문자형이나 바이트형 데이터 오브젝트이고 SEARCH 문자열 처리와 같은 모양을 쓸 수 있어요.",
    "SEARCH에서 FIND로 옮길 때의 차이는 [[SEARCH]] 항목의 덧붙임을 봐요."
  ],
  src: [

  ]
},
"PROVIDE, 짧은 형태": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["짧은 형태의 특징", [
      ["PROVIDE {*|comp1 comp2 ...} FROM itab1 {*|...} FROM itab2 ... BETWEEN extliml AND extlimu.", "FIELDS를 붙이지 않은 형태예요. 같은 테이블을 두 번 쓸 수 없고 테이블에 헤더 라인이 있어야 해요. 긴 형태의 옵션은 런타임이 대신 채워 줘요. 테이블이 정렬되지 않았거나 간격이 겹쳐도 예외가 나지 않아요.", "긴 형태 PROVIDE FIELDS ..."],
      ["간격 한계 (BOUNDS)", "테이블 선언에서 정해요. DATA ... OCCURS의 DATA END OF ... VALID BETWEEN 컬럼, INFOTYPES로 선언하면 BEGDA와 ENDDA예요. 선언에 없으면 테이블의 첫 두 컬럼이에요.", ""],
      ["작업 영역 INTO", "각 테이블의 헤더 라인을 암묵적으로 써요.", ""],
      ["플래그 VALID", "테이블 itab마다 c 길이 1인 itab_valid 데이터 오브젝트가 만들어져요.", ""],
      ["WHERE, INCLUDING GAPS", "짧은 형태에서는 쓸 수 없어요. 모든 간격마다 반복하도록 강제할 수도 없어요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "짧은 형태에서는 sy-tabix와 sy-subrc가 채워지지 않아요."
  ],
  src: [

  ]
},
"추출 데이터셋 (Extract, 옛)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  p: ["추출 데이터셋은 인터널 테이블처럼 줄 수가 동적이고 이론상 크기 제한이 없어요. 500 KB를 넘으면 운영체제 파일에 저장하고, 실제로는 2 GB(64비트 프로세서는 그 이상)까지 쓸 수 있어요. 인터널 테이블과 달리 줄마다 구조가 달라도 돼요. 줄 구조는 FIELD-GROUPS로 선언하고 실제 구조는 INSERT로 실행 중에 정해요.", "필드 그룹은 클래스 풀과 인터페이스 풀에서는 정의할 수 없지만 다른 프로그램의 로컬 클래스 메서드에서 그 추출 데이터셋을 처리할 수는 있어요."],
  g: [
    ["추출 처리 문장", [
      ["FIELD-GROUPS", "필드 그룹 선언", "별도 구조 타입"],
      ["INSERT ... INTO field_group", "필드 그룹의 구성 필드를 정해요.", ""],
      ["EXTRACT field_group", "필드 그룹의 현재 값을 추출 데이터셋에 줄 하나로 추가해요.", "APPEND wa TO itab"],
      ["SORT", "추출 데이터셋을 정렬해요.", "SORT itab"],
      ["LOOP", "추출 데이터셋을 줄 단위로 읽어요.", "LOOP AT itab"],
      ["AT ... ENDAT", "그룹이 바뀔 때 실행해요.", "AT NEW|END OF 등"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "추출은 옛 방식이라 인터널 테이블을 써야 해요."
  ],
  src: [

  ]
},
"SORT (추출), sort_key": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["sort_key 옵션", [
      ["BY field1 field2 ...", "필드 그룹 헤더 대신 BY 뒤의 필드로 정렬해요. field는 field group header의 컴포넌트나 header 필드만 가진 필드 그룹이에요. 정렬 순서는 쓰는 순서이고 필드는 최대 50개예요. 필드 심볼도 쓸 수 있는데 연결이 없으면 무시하고 다른 오브젝트가 연결되면 잡을 수 없는 예외예요.", "SORT itab BY comp1 comp2"],
      ["ASCENDING | DESCENDING", "그 컴포넌트의 정렬 방향이에요. 안 쓰면 미리 정한 기본 방향이에요.", "SORT ... ASCENDING|DESCENDING"],
      ["AS TEXT", "텍스트형 컴포넌트를 텍스트 순서로 정렬해요. 텍스트형이 아닌 컴포넌트에는 못 써요. 필드 그룹 뒤에 쓰면 그 그룹의 텍스트형 컴포넌트에만 적용돼요.", "SORT ... AS TEXT"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "비어 있는 customizing include는 field로 쓸 수 없어요."
  ],
  src: [

  ]
},
"AT (추출 데이터셋)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["AT 변형", [
      ["AT FIRST. ... ENDAT.", "추출 데이터셋의 첫 줄에서 실행해요.", ""],
      ["AT field_groupi [WITH field_groupj].", "EXTRACT field_groupi로 추가한 줄에서 실행해요. WITH를 쓰면 다음 줄이 field_groupj여야 해요.", ""],
      ["AT NEW fieldi. / AT END OF fieldi.", "fieldi와 그 왼쪽 컴포넌트의 내용이 같은 줄 묶음의 시작과 끝이에요. 그 값들이 그룹 키예요. fieldi는 field group header의 컴포넌트여야 하고 16진수 0인 컴포넌트는 그룹 변경 기준에서 빠져요. 필드 심볼도 쓸 수 있어요.", ""],
      ["AT LAST. ... ENDAT.", "마지막 줄에서 실행해요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "문법상 AT 구조는 어떤 순서나 중첩도 가능하지만 효과가 있는 건 그룹 키 컴포넌트 순서대로 중첩 없이 쓰는 배치예요. 보통 추출 데이터셋을 그룹 키로 정렬해요.",
    "AT-ENDAT 밖의 LOOP 안 문장은 매 반복마다 실행돼요."
  ],
  src: [

  ]
},
"cnt( ), sum( ) (추출)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["자동 생성 필드", [
      ["cnt(field)", "i 타입이에요. 숫자가 아닌 field로 정렬했을 때 그룹 레벨이나 전체에서 서로 다른 값의 개수를 담아요.", "REDUCE나 GROUP SIZE"],
      ["sum(field)", "field와 같은 타입이에요. 숫자 field의 그룹 레벨이나 전체 합계를 담아요.", "REDUCE"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "LOOP 안에서만 접근해요. 정렬된 추출 데이터셋에 대해 AT END OF, AT LAST 블록에서 채워져요. 정렬하지 않고 접근하면 잡을 수 없는 예외가 날 수 있어요.",
    "cnt, sum이라는 이름의 데이터 오브젝트에 오프셋 없이 cnt(len) 부분 접근을 쓰면 컴파일러가 추출 필드로 해석해요.",
    "비어 있는 customizing include는 field로 쓸 수 없어요."
  ],
  src: [
    "abapsum_extract.htm"
  ]
}
});
}
