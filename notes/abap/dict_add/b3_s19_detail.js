// ===== 묶음 19: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["IMPORT, 변환 옵션 (ACCEPTING PADDING ...), 세부","abapimport_conversion.htm","file",0,"IMPORT, 변환 옵션 (ACCEPTING PADDING ...)의 나머지 옵션과 주의를 모아 둬요.","",""],
["OPEN DATASET, 인코딩·줄바꿈·엔디언·코드 페이지, 세부","abapopen_dataset_mode.htm","file",0,"OPEN DATASET, 인코딩·줄바꿈·엔디언·코드 페이지의 나머지 옵션과 주의를 모아 둬요.","",""],
["문자열 함수 공통 파라미터 (val, sub, off, len, occ, case, pcre), 세부","abenstring_functions_common_paras.htm","str",0,"문자열 함수 공통 파라미터 (val, sub, off, len, occ, case, pcre)의 나머지 옵션과 주의를 모아 둬요.","",""],
["정규식 특수 문자 (PCRE), 세부","abenregex_pcre_syntax_specials.htm","str",0,"정규식 특수 문자 (PCRE)의 나머지 옵션과 주의를 모아 둬요.","",""],
["bit-set( ), 세부","abenbit_functions.htm","str",0,"bit-set( )의 나머지 옵션과 주의를 모아 둬요.","",""],
["바이트 순서·정렬 (endian, alignment), 세부","abenalignment.htm","d",0,"바이트 순서·정렬 (endian, alignment)의 나머지 옵션과 주의를 모아 둬요.","",""],
["절대 타입 이름 (\\TYPE=...), 세부","abentype_names.htm","d",0,"절대 타입 이름 (\\TYPE=...)의 나머지 옵션과 주의를 모아 둬요.","",""],
["제네릭 ABAP 타입 (any, data, clike ...), 세부","abenbuilt_in_types_generic.htm","d",0,"제네릭 ABAP 타입 (any, data, clike ...)의 나머지 옵션과 주의를 모아 둬요.","",""],
["타이핑 검사 규칙, 세부","abentyping_check.htm","d",0,"타이핑 검사 규칙의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"IMPORT, 변환 옵션 (ACCEPTING PADDING ...), 세부": {
  lvl: "심화", pre: ["IMPORT, 변환 옵션 (ACCEPTING PADDING ...)"],
  g: [
    ["옵션 (이어서)", [
      ["ENDIAN INTO endian", "저장할 때의 바이트 순서(B 또는 L, 타입 abap_endian)를 받아요", ""]
    ]]
  ]
},
"OPEN DATASET, 인코딩·줄바꿈·엔디언·코드 페이지, 세부": {
  lvl: "심화", pre: ["OPEN DATASET, 인코딩·줄바꿈·엔디언·코드 페이지"],
  g: [
    ["LEGACY 모드 옵션", [
      ["BIG ENDIAN | LITTLE ENDIAN", "숫자 바이트 순서", ""],
      ["CODE PAGE cp", "TCP00의 코드 페이지 번호", "CODE PAGE '1100'"]
    ]]
  ]
},
"문자열 함수 공통 파라미터 (val, sub, off, len, occ, case, pcre), 세부": {
  lvl: "심화", pre: ["문자열 함수 공통 파라미터 (val, sub, off, len, occ, case, pcre)"],
  g: [
    ["파라미터 (이어서)", [
      ["pcre = 정규식 / xpath = 정규식", "sub 대신 정규식으로 찾아요. 빈 정규식은 예외예요.", "count( val = s pcre = `\\w` )"]
    ], ["파라미터", "뜻", "예"]],
    ["주의 더 보기", [
      ["주의 1", "옛 파라미터 regex(POSIX 정규식)는 쓰지 않아요.", ""]
    ]]
  ]
},
"정규식 특수 문자 (PCRE), 세부": {
  lvl: "심화", pre: ["정규식 특수 문자 (PCRE)"],
  g: [
    ["묶기", [
      ["( )", "그룹이에요. 찾은 부분을 SUBMATCHES나 $1로 다시 써요.", "`(\\w+)@(\\w+)`"],
      ["(?: )", "기억하지 않는 그룹이에요.", ""],
      ["a|b", "a 또는 b예요.", "`LH|UA`"],
      ["(?i) / (?-x)", "대소문자 무시 / 확장 모드 끄기예요.", ""]
    ], ["패턴", "뜻", "예"]]
  ]
},
"bit-set( ), 세부": {
  lvl: "심화", pre: ["bit-set( )"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "특정 비트가 켜져 있는지 보려면 값 BIT-AND bit-set( n )이 0이 아닌지 확인해요.", ""],
      ["주의 2", "바이트열의 길이(바이트 수)는 [[strlen( ) 등 길이 함수]]의 xstrlen( )으로 구해요.", ""]
    ]]
  ]
},
"바이트 순서·정렬 (endian, alignment), 세부": {
  lvl: "심화", pre: ["바이트 순서·정렬 (endian, alignment)"],
  g: [
    ["정렬 규칙 (주소가 나누어떨어져야 하는 수) (이어서)", [
      ["구조체", "컴포넌트 중 가장 엄격한 규칙을 따르고, 모든 컴포넌트 오프셋도 맞아야 해요.", ""]
    ], ["타입", "나누는 수", "비고"]]
  ]
},
"절대 타입 이름 (\\TYPE=...), 세부": {
  lvl: "심화", pre: ["절대 타입 이름 (\\TYPE=...)"],
  g: [
    ["모양 (이어서)", [
      ["\\PROGRAM=p\\FORM=f\\TYPE=t 등", "서브루틴·함수 모듈 안의 지역 타입", ""],
      ["...\\LINE", "테이블 타입의 줄 타입", "\\TYPE=TY_TAB\\LINE"],
      ["...-comp", "구조체 타입의 컴포넌트", "\\TYPE=SFLIGHT-CARRID"]
    ]]
  ]
},
"제네릭 ABAP 타입 (any, data, clike ...), 세부": {
  lvl: "심화", pre: ["제네릭 ABAP 타입 (any, data, clike ...)"],
  g: [
    ["제네릭 타입 목록 (이어서)", [
      ["decfloat", "decfloat16, decfloat34", ""],
      ["c / n / x / p", "길이(p는 소수 자리도)가 열려 있는 타입", "TYPE c"],
      ["any table", "모든 테이블 종류", "TYPE ANY TABLE"],
      ["index table", "STANDARD, SORTED", "TYPE INDEX TABLE"],
      ["standard table / table", "STANDARD 테이블", ""],
      ["sorted table / hashed table", "SORTED / HASHED 테이블", ""]
    ], ["타입", "아우르는 범위", "예"]],
    ["제네릭 타입 목록 (이어서)", [
      ["object", "모든 객체 타입(상속 계층의 뿌리). TYPE REF TO object로만 써요.", "TYPE REF TO object"]
    ], ["타입", "아우르는 범위", "예"]]
  ]
},
"타이핑 검사 규칙, 세부": {
  lvl: "심화", pre: ["타이핑 검사 규칙"],
  g: [
    ["특별 규칙 (이어서)", [
      ["비트 함수·비트 식", "바이트형이나 일반 타이핑 입력 파라미터에", ""],
      ["문자열 함수·문자열 식", "글자형이나 일반 타이핑 입력 파라미터에", ""]
    ], ["경우", "규칙", "예"]]
  ]
}
});
