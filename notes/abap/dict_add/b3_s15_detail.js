// ===== 묶음 15: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["ABAP SQL 엄격 모드 (Strict Mode), 세부","abenabap_sql_strict_modes.htm","sql",0,"ABAP SQL 엄격 모드 (Strict Mode)의 나머지 옵션과 주의를 모아 둬요.","",""],
["ABAP SQL: 작업 영역 규칙, 세부","abenabap_sql_wa.htm","sql",0,"ABAP SQL: 작업 영역 규칙의 나머지 옵션과 주의를 모아 둬요.","",""],
["CL_ABAP_DBFEATURES, 세부","abencl_abap_dbfeatures.htm","sql",0,"CL_ABAP_DBFEATURES의 나머지 옵션과 주의를 모아 둬요.","",""],
["SQL 문자열 함수 (CONCAT, SUBSTRING, REPLACE_REGEXPR ...), 세부","abensql_string_func.htm","sql",0,"SQL 문자열 함수 (CONCAT, SUBSTRING, REPLACE_REGEXPR ...)의 나머지 옵션과 주의를 모아 둬요.","",""],
["SQL 날짜·시간 변환 함수 (TSTMP_TO_DATS, DATS_TO_DATN ...), 세부","abensql_date_time_conversions.htm","sql",0,"SQL 날짜·시간 변환 함수 (TSTMP_TO_DATS, DATS_TO_DATN ...)의 나머지 옵션과 주의를 모아 둬요.","",""],
["SQL 집계 함수 목록 (MEDIAN, STDDEV, STRING_AGG ...), 세부","abensql_agg_func.htm","sql",0,"SQL 집계 함수 목록 (MEDIAN, STDDEV, STRING_AGG ...)의 나머지 옵션과 주의를 모아 둬요.","",""],
["UNION, INTERSECT, EXCEPT, 세부","abapunion.htm","sql",0,"UNION, INTERSECT, EXCEPT의 나머지 옵션과 주의를 모아 둬요.","",""],
["SQL 계층 (CDS 계층, HIERARCHY 생성기), 세부","abenselect_hierarchy.htm","sql",0,"SQL 계층 (CDS 계층, HIERARCHY 생성기)의 나머지 옵션과 주의를 모아 둬요.","",""],
["SELECT, 대입 규칙 (결과 → ABAP 타입), 세부","abenselect_into_conversion.htm","sql",0,"SELECT, 대입 규칙 (결과 → ABAP 타입)의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"ABAP SQL 엄격 모드 (Strict Mode), 세부": {
  lvl: "심화", pre: ["ABAP SQL 엄격 모드 (Strict Mode)"],
  g: [
    ["릴리스별 엄격 모드를 켜는 기능 (대표) (이어서)", [
      ["7.54", "윈도 식, STRING_AGG, INDICATORS, NEW, USING CLIENTS, UUID, LEAD·LAG, 집계 식을 SQL 식 피연산자로", ""],
      ["7.55", "ALLOW_PRECISION_LOSS, NULLS FIRST/LAST, MEDIAN·STDDEV 등, TO_CLOB·TO_BLOB, 타입 리터럴, 정규식 함수, UPDATE FROM의 set indicators", ""],
      ["7.56", "INITCAP, EXTRACT_YEAR 등 새 날짜 함수, 새 CAST, INTERSECT·EXCEPT, UNIT_CONVERSION, sql_null", ""],
      ["7.57", "새 조건 없음 (7.56 규칙 그대로)", ""],
      ["7.58", "조건 오른쪽 SQL 식, 낱말로 쓴 카디널리티, 조인 카디널리티, PRIVILEGED ACCESS", ""]
    ], ["릴리스", "이 기능을 쓰면 엄격 모드", "더해지는 규칙"]]
  ]
},
"ABAP SQL: 작업 영역 규칙, 세부": {
  lvl: "심화", pre: ["ABAP SQL: 작업 영역 규칙"],
  g: [
    ["일반 작업 영역 규칙 (이어서)", [
      ["쓰기 값 범위", "숫자 범위, 문자열 최대 길이(dbmaxlen로 확인), 올바른 DATN·TIMN·UTCLONG 값이어야 해요", ""]
    ]]
  ]
},
"CL_ABAP_DBFEATURES, 세부": {
  lvl: "심화", pre: ["CL_ABAP_DBFEATURES"],
  g: [
    ["ABAP SQL 기능 상수 (대표) (이어서)", [
      ["ITABS_IN_FROM_CLAUSE", "FROM @itab을 DB에서 처리", ""],
      ["LIMIT_IN_SUBSELECT_OR_CTE", "서브쿼리의 ORDER BY, UP TO, OFFSET", ""],
      ["MODIFY_FROM_SELECT", "MODIFY의 서브쿼리 원본", ""],
      ["ORDER_BY_NULLS_FIRST_LAST", "ORDER BY ... NULLS FIRST/LAST", ""],
      ["WINDOWING", "윈도 식(OVER)", ""]
    ], ["상수", "기능", "예"]]
  ]
},
"SQL 문자열 함수 (CONCAT, SUBSTRING, REPLACE_REGEXPR ...), 세부": {
  lvl: "심화", pre: ["SQL 문자열 함수 (CONCAT, SUBSTRING, REPLACE_REGEXPR ...)"],
  g: [
    ["정규식 (PCRE, 7.55~)", [
      ["LIKE_REGEXPR( pcre = p, value = s )", "맞으면 1, 아니면 0", ""],
      ["OCCURRENCES_REGEXPR( pcre = p, value = s )", "맞는 횟수", ""],
      ["LOCATE_REGEXPR, LOCATE_REGEXPR_AFTER", "맞는 부분의 시작·끝 다음 위치", ""],
      ["REPLACE_REGEXPR( pcre = p, value = s, with = w )", "맞는 부분 바꾸기 (start 파라미터는 7.56)", ""],
      ["SUBSTRING_REGEXPR( pcre = p, value = s )", "맞는 부분 꺼내기 (7.56)", ""]
    ]]
  ]
},
"SQL 날짜·시간 변환 함수 (TSTMP_TO_DATS, DATS_TO_DATN ...), 세부": {
  lvl: "심화", pre: ["SQL 날짜·시간 변환 함수 (TSTMP_TO_DATS, DATS_TO_DATN ...)"],
  g: [
    ["함수 (이어서)", [
      ["TIMS_TO_TIMN / TIMS_FROM_TIMN", "TIMS ↔ TIMN", ""]
    ]]
  ]
},
"SQL 집계 함수 목록 (MEDIAN, STDDEV, STRING_AGG ...), 세부": {
  lvl: "심화", pre: ["SQL 집계 함수 목록 (MEDIAN, STDDEV, STRING_AGG ...)"],
  g: [
    ["함수 (이어서)", [
      ["STRING_AGG( e[, sep] [ORDER BY ...] )", "글자를 구분자로 이어요 (7.54)", "STRING_AGG( connid, ',' )"],
      ["PRODUCT( col )", "곱. 집계 식으로는 못 쓰고 다른 곳(CDS 등)용", ""],
      ["GROUPING( col )", "GROUPING SETS에서 그 컬럼이 묶음에 안 들어갔으면 1", ""],
      ["ALLOW_PRECISION_LOSS( SUM( ... ) )", "정확도를 조금 버리고 빠르게 (지금은 SUM만, 7.55)", ""]
    ], ["함수", "뜻", "예"]]
  ]
},
"UNION, INTERSECT, EXCEPT, 세부": {
  lvl: "심화", pre: ["UNION, INTERSECT, EXCEPT"],
  g: [
    ["주의 더 보기", [
      ["주의 1", "OPEN CURSOR, WITH의 CTE 정의, 서브쿼리, INSERT ... FROM ( SELECT ... )에서도 쓸 수 있어요.", ""],
      ["주의 2", "ABAP SQL Engine이 처리하지 못해서 버퍼를 건너뛰어요. 묶을 수 있는 SELECT 개수는 DB마다 한계가 있어요.", ""]
    ]]
  ]
},
"SQL 계층 (CDS 계층, HIERARCHY 생성기), 세부": {
  lvl: "심화", pre: ["SQL 계층 (CDS 계층, HIERARCHY 생성기)"],
  g: [
    ["HIERARCHY 생성기 옵션 (이어서)", [
      ["MULTIPLE PARENTS NOT ALLOWED | LEAVES ONLY | ALLOWED", "부모가 여럿인 노드 처리", ""],
      ["ORPHANS IGNORE | ERROR | ROOT", "부모가 없는 노드(고아) 처리", ""],
      ["CYCLES ERROR | BREAKUP", "순환 처리", ""],
      ["LOAD BULK | INCREMENTAL", "계층 만드는 방식", ""],
      ["GENERATE SPANTREE", "노드마다 경로 하나만 남긴 신장 트리", ""]
    ]]
  ]
},
"SELECT, 대입 규칙 (결과 → ABAP 타입), 세부": {
  lvl: "심화", pre: ["SELECT, 대입 규칙 (결과 → ABAP 타입)"],
  g: [
    ["넣을 수 있는 타입 (이어서)", [
      ["DATS, DATN / TIMS, TIMN / UTCLONG", "d / t / utclong", ""]
    ], ["결과 컬럼 타입", "ABAP 타입", "비고"]]
  ]
}
});
