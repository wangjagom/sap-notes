// ===== 원본 전체 묶음 4: DB 접근(ABAP SQL)·파일 (3) 읽기: SELECT 절, 집합 연산, FROM, 계층, CTE, INTO =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["SELECT 절 구성 (mainquery_clauses)","abapselect_mainquery.htm","sql",0,"단독 SELECT 문장의 메인 쿼리에 쓰는 절과 옵션 전체예요. SINGLE, FROM, FIELDS(또는 SELECT 목록), FOR ALL ENTRIES, WHERE, GROUP BY, HAVING, ORDER BY, INTO, ABAP 옵션 순서로 써요.","SELECT FROM sflight\n  FIELDS carrid, connid, SUM( seatsocc ) AS occ\n  WHERE fldate >= @sy-datum\n  GROUP BY carrid, connid\n  HAVING SUM( seatsocc ) > 100\n  ORDER BY occ DESCENDING\n  INTO TABLE @DATA(gt_sum)\n  UP TO 10 ROWS.",""],
["ENDSELECT (SELECT 반복)","abapendselect.htm","sql",0,"INTO TABLE 없이 여러 줄을 읽는 SELECT는 반복(SELECT 루프)이 되고 ENDSELECT로 닫아요. 줄마다(또는 PACKAGE SIZE 묶음마다) 한 번씩 반복 본문이 실행돼요.","SELECT carrid, connid, fldate\n  FROM sflight\n  WHERE carrid = 'LH'\n  INTO @DATA(gs_flight).\n  \" 줄마다 실행 (sy-dbcnt = 지금까지 읽은 줄 수)\nENDSELECT.\nIF sy-subrc <> 0.\n  \" 한 줄도 없었어요\nENDIF.",""],
["UNION, INTERSECT, EXCEPT","abapunion.htm","sql",0,"여러 쿼리의 결과를 집합처럼 합쳐요. UNION은 합집합, INTERSECT는 교집합, EXCEPT는 차집합이에요. 기본은 중복을 없애고(DISTINCT), UNION ALL은 중복도 남겨요.","SELECT FROM spfli FIELDS carrid, cityfrom AS city\n  WHERE carrid = 'LH'\nUNION\nSELECT FROM spfli FIELDS carrid, cityto AS city\n  WHERE carrid = 'LH'\nORDER BY city\nINTO TABLE @DATA(gt_cities).",""],
["SELECT, FROM (데이터 소스)","abapfrom_clause.htm","sql",0,"어디서 읽을지 정해요. DB 테이블, View, CDS 엔티티, 인터널 테이블(@itab) 등을 하나 쓰거나 JOIN으로 묶어요.","SELECT FROM scarr AS c\n  FIELDS c~carrid, c~carrname\n  INTO TABLE @DATA(gt_carr).\n\nDATA(gv_tab) = `SPFLI`.\nSELECT FROM (gv_tab)\n  FIELDS carrid, connid\n  INTO TABLE @DATA(gt_any).",""],
["SELECT, FROM @itab","abapselect_itab.htm","sql",0,"인터널 테이블을 DB 테이블처럼 SELECT의 데이터 소스로 써요. 별칭(AS)이 꼭 필요해요. ABAP SQL Engine이 처리할 수 있으면 메모리에서, 아니면 DB 임시 테이블로 옮겨서 처리해요.","SELECT FROM @gt_spfli AS s\n  INNER JOIN scarr AS c ON c~carrid = s~carrid\n  FIELDS s~carrid, s~connid, c~carrname\n  INTO TABLE @DATA(gt_join).",""],
["SELECT, 선택 목록 (FIELDS, DISTINCT, *, AS)","abapselect_clause.htm","sql",0,"결과의 컬럼을 정해요. *는 모든 컬럼, 소스~*는 그 소스의 모든 컬럼이에요. 아니면 SQL 식을 쉼표로 나열하고 AS로 별칭을 붙여요.","SELECT DISTINCT carrid, cityfrom\n  FROM spfli\n  INTO TABLE @DATA(gt_a).\n\nSELECT FROM sflight AS f\n  INNER JOIN scarr AS c ON c~carrid = f~carrid\n  FIELDS f~*, c~carrname AS name\n  INTO TABLE @DATA(gt_b).",""],
["SQL 계층 (CDS 계층, HIERARCHY 생성기)","abenselect_hierarchy.htm","sql",0,"부모-자식 관계(계층 연관)로 만든 계층 데이터를 FROM에서 읽어요. CDS 계층, HIERARCHY( ... ) 생성기, CTE 계층 세 가지가 있고, 결과에 HIERARCHY_LEVEL 같은 계층 컬럼이 붙어요.","SELECT FROM HIERARCHY(\n         SOURCE demo_cds_parent_child\n         CHILD TO PARENT ASSOCIATION _parent\n         START WHERE parent IS INITIAL\n         SIBLINGS ORDER BY id )\n  FIELDS id, parent, hierarchy_level, hierarchy_rank\n  INTO TABLE @DATA(gt_tree).",""],
["SQL 계층 탐색기 (HIERARCHY_DESCENDANTS ...)","abenselect_hierarchy_navigators.htm","sql",0,"SQL 계층에서 시작 노드의 자손, 조상, 형제를 고르거나(노드 탐색기), 자손·조상 값을 집계해요(집계 탐색기). FROM 절에 데이터 소스로 써요.","SELECT FROM HIERARCHY_DESCENDANTS(\n         SOURCE demo_cds_simple_tree( p_id = 1 )\n         START WHERE id = 2\n         DISTANCE FROM 1 TO 2 )\n  FIELDS id, parent, hierarchy_distance\n  INTO TABLE @DATA(gt_desc).",""],
["WITH, HIERARCHY (CTE 계층)","abapwith_hierarchy.htm","sql",0,"공통 테이블 식(CTE)을 SQL 계층으로 내보내요. 그 CTE의 서브쿼리는 SQL 계층 하나만 읽어야 하고, 뒤 쿼리에서 계층처럼(탐색기의 SOURCE 등) 쓸 수 있어요.","WITH +tree AS (\n  SELECT FROM demo_cds_simple_tree( p_id = 1 )\n    FIELDS id, parent )\n  WITH HIERARCHY demo_cds_simple_tree\nSELECT FROM HIERARCHY_DESCENDANTS( SOURCE +tree START WHERE id = 1 )\n  FIELDS id, parent\n  INTO TABLE @DATA(gt_rows).",""],
["WITH, ASSOCIATIONS (CTE 연관)","abapwith_associations.htm","sql",0,"공통 테이블 식에 연관(association)을 붙여 내보내요. 기존 CDS 연관을 경로 식으로 다시 내보내거나, JOIN ... AS _이름 ON ...으로 새 CTE 연관을 정의해요. 뒤 쿼리에서 경로 식으로 따라갈 수 있어요.","WITH +carr AS ( SELECT FROM scarr FIELDS carrid, carrname )\n  WITH ASSOCIATIONS (\n    JOIN TO MANY spfli AS _conn ON +carr~carrid = _conn~carrid )\nSELECT FROM +carr\n  FIELDS carrname, \\_conn-connid AS connid\n  INTO TABLE @DATA(gt_conn).",""],
["GROUP BY GROUPING SETS, GROUPING( )","abapgrouping_sets_clause.htm","sql",0,"한 SELECT에서 여러 묶음 기준(grouping set)으로 따로 집계해 한 결과로 합쳐요. UNION으로 여러 번 쓰는 것보다 짧고 빨라요. GROUPING( col )으로 그 컬럼이 집계되었는지(1) 알 수 있어요.","SELECT FROM sflight\n  FIELDS carrid, connid,\n         SUM( seatsocc )   AS occ,\n         GROUPING( connid ) AS is_total\n  GROUP BY GROUPING SETS ( ( carrid, connid ), ( carrid ), ( ) )\n  INTO TABLE @DATA(gt_sum).",""],
["SELECT, INTO 대상 (@DATA, @FINAL, NEW)","abapselect_into_target.htm","sql",0,"INTO 절의 대상을 쓰는 네 가지 방법이에요. 미리 선언한 변수(@dobj), 인라인 선언(@DATA, @FINAL), 새 익명 데이터 객체를 만들고 참조를 받기(NEW @dref, NEW @DATA(dref))예요.","SELECT FROM scarr\n  FIELDS carrid, carrname\n  INTO TABLE @DATA(gt_carr).          \" 인라인\n\nSELECT SINGLE FROM scarr\n  FIELDS carrid, carrname\n  WHERE carrid = 'LH'\n  INTO NEW @DATA(lr_carr).            \" 익명 객체 참조\nWRITE lr_carr->carrname.",""],
["SELECT, INDICATORS (NULL 표시자)","abapselect_indicators.htm","sql",0,"결과의 어느 컬럼이 NULL이었는지 표시자로 받아요. 대상 구조에 표시자용 하위 구조(STRUCTURE)나 바이트 필드(BITFIELD)를 두고 INDICATORS로 지정해요. 7.54부터예요.","SELECT FROM scarr AS c\n  LEFT OUTER JOIN spfli AS p ON p~carrid = c~carrid\n  FIELDS c~carrid, p~connid\n  INTO TABLE @DATA(gt_rows)\n  INDICATORS NULL STRUCTURE null_ind.\n\nLOOP AT gt_rows INTO DATA(gs_row) WHERE null_ind-connid = 'X'.\n  \" 노선이 없는 항공사\nENDLOOP.",""],
["SELECT, 대입 규칙 (결과 → ABAP 타입)","abenselect_into_conversion.htm","sql",0,"SELECT·WITH·FETCH가 결과 컬럼을 ABAP 변수에 넣을 때의 규칙이에요. 어떤 Dictionary 타입을 어떤 ABAP 타입에 넣을 수 있는지와, 길이가 다를 때 자르고 채우는 방법을 정해요.","DATA gv_name TYPE c LENGTH 10.\n\nSELECT SINGLE carrname        \" CHAR 20\n  FROM scarr\n  WHERE carrid = 'LH'\n  INTO @gv_name.              \" 오른쪽이 잘려요",""]
);

Object.assign(DETAIL, {
"SELECT 절 구성 (mainquery_clauses)": {
  lvl: "기본", pre: [],
  order: "SELECT [SINGLE [FOR UPDATE]] { 목록 FROM 소스 | FROM 소스 FIELDS 목록 } [[FOR ALL ENTRIES IN @itab] WHERE 조건] [GROUP BY ...] [HAVING ...] [ORDER BY ...] [%_HINTS ...] [UNION|INTERSECT|EXCEPT ...] INTO|APPENDING 대상 [UP TO n ROWS] [OFFSET o] [abap_options]",
  p: ["SINGLE을 안 쓰고 SELECT 목록이 집계 식만으로 되어 있지 않으면 결과는 여러 줄이에요. ORDER BY가 없으면 줄 순서는 정해져 있지 않고, 실행할 때마다 달라질 수 있어요.", "여러 줄 결과를 인터널 테이블이 아닌 대상에 넣으면 [[ENDSELECT (SELECT 반복)]]으로 닫는 반복이 돼요.", "FROM 절을 SELECT 목록보다 먼저 쓰면(FROM ... FIELDS ...) 코드 완성(Ctrl+Space)이 컬럼 이름을 알려 줄 수 있어서 편해요."],
  g: [
    ["절 (자세한 항목)", [
      ["SINGLE [FOR UPDATE [NOWAIT]]", "한 줄만 읽기, 쓰기 잠금", "SELECT SINGLE"],
      ["FROM 소스 [AS 별칭]", "데이터 소스, 조인, USING CLIENT", "SELECT, FROM (데이터 소스)"],
      ["FIELDS 목록 / 목록", "결과 컬럼, DISTINCT", "SELECT, 선택 목록 (FIELDS, DISTINCT, *, AS)"],
      ["FOR ALL ENTRIES IN @itab", "인터널 테이블 값으로 조건", "SELECT, FOR ALL ENTRIES"],
      ["WHERE 조건", "줄 고르기", "SELECT, WHERE"],
      ["GROUP BY, HAVING", "묶기와 묶음 조건", "SELECT, GROUP BY"]
    ], ["절", "하는 일", "자세한 항목"]],
    ["sy-subrc, sy-dbcnt", [
      ["sy-subrc = 0", "값을 하나라도 넘겼어요. 반복은 한 줄 이상 넘겼으면 ENDSELECT 뒤 0", ""],
      ["sy-subrc = 4", "결과가 비었어요 (집계 식만 있으면 특별 규칙)", ""],
      ["sy-subrc = 6", "FOR UPDATE NOWAIT에서 잠금을 못 걸었어요", ""],
      ["sy-subrc = 8", "FOR UPDATE인데 WHERE에 PK 전체가 없어요", ""],
      ["sy-dbcnt", "지금까지 넘긴 줄 수. 2,147,483,647을 넘으면 -1, 비면 0", ""]
    ], ["값", "뜻", "비고"]]
  ],
  n: [
    "OPEN CURSOR의 메인 쿼리에는 SINGLE을 뺀 같은 절을 쓸 수 있어요. WITH의 메인 쿼리에는 FOR ALL ENTRIES를 뺀 같은 절을 써요.",
    "SELECT 반복 안에서 DB 커밋·롤백을 일으키는 문장을 쓰면 커서가 닫혀 오류가 나요. 반복 중인 테이블에 쓰기를 하면 결과는 DB마다 달라요.",
    "열 수 있는 DB 커서 수에는 한계가 있어요(넘으면 DBSQL_TOO_MANY_OPEN_CURSOR).",
    "나머지 옵션과 주의는 [[SELECT 절 구성 (mainquery_clauses), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenselect_clauses.htm",
    "abenabap_sql_reading.htm"
  ]
},
"ENDSELECT (SELECT 반복)": {
  lvl: "기본", pre: [],
  g: [
    ["반복이 되는 경우와 안 되는 경우", [
      ["INTO wa / INTO ( a, b ) + 여러 줄", "반복이 돼요. ENDSELECT 필요", "SELECT ... INTO @ls. ... ENDSELECT."],
      ["SINGLE", "반복 아님", "SELECT SINGLE ..."],
      ["SELECT 목록이 집계 식만 + GROUP BY·UNION 없음", "한 줄이라 반복 아님", "SELECT COUNT( * ) ... INTO @lv"],
      ["INTO TABLE", "반복 아님 (한 번에 모두)", ""],
      ["INTO TABLE ... PACKAGE SIZE n", "묶음마다 반복. ENDSELECT 필요", "INTO TABLE @lt PACKAGE SIZE 500"],
      ["UNION 등 + 비테이블 대상", "항상 반복", ""]
    ]]
  ],
  n: [
    "반복은 DB 커서를 몰래 열고 줄을 묶음 단위로 가져와요. 반복 본문의 처리 시간 동안 커서가 열려 있어요.",
    "반복을 중첩할 수 있지만 보통 JOIN이나 서브쿼리가 더 빨라요.",
    "ENDSELECT는 그 반복에 연결된 리더 스트림을 모두 닫아요. WITH로 연 반복은 ENDWITH로 닫아요.",
    "반복 안에서 EXIT로 빠져나올 수 있어요."
  ]
},
"UNION, INTERSECT, EXCEPT": {
  lvl: "심화", pre: [],
  g: [
    ["연산자", [
      ["UNION [DISTINCT]", "합집합. 중복 줄은 하나만", ""],
      ["UNION ALL", "합집합. 중복 줄도 모두", ""],
      ["INTERSECT [DISTINCT]", "양쪽 결과에 모두 있는 줄 (7.56)", ""],
      ["EXCEPT [DISTINCT]", "왼쪽 결과에서 오른쪽에도 있는 줄을 뺀 것 (7.56)", ""],
      ["( SELECT ... )", "괄호로 계산 순서를 정해요. 기본은 왼쪽부터", ""]
    ]],
    ["각 SELECT의 규칙 (query_clauses)", [
      ["SELECT 목록", "컬럼을 하나씩 SQL 식으로. *, 소스~* 금지. 개수가 같아야 해요", ""],
      ["컬럼 타입", "같은 위치끼리 타입·길이·소수가 같아야 해요. 예외: INT1~INT8끼리, 소수 자리가 같은 DEC·CURR·QUAN끼리, 길이가 다른 CHAR·CLNT·LANG·CUKY·UNIT끼리", ""],
      ["FOR ALL ENTRIES", "쓸 수 없어요", ""],
      ["ORDER BY", "각 SELECT에는 안 되고(서브쿼리 UP TO용 제외) 전체 결과 끝에 한 번", ""]
    ]]
  ],
  n: [
    "단독 문장에서 ORDER BY, INTO, abap_options는 마지막 쿼리 뒤에 써요. ORDER BY PRIMARY KEY는 안 되고, ORDER BY 컬럼은 모든 SELECT에 같은 이름으로 있어야 해요(~ 없이).",
    "INTO CORRESPONDING이나 @DATA( )를 쓰면 모든 SELECT의 컬럼 이름이 맞아야 해요. 이름은 첫 SELECT 것을 써요.",
    "결과는 항상 여러 줄이라 SINGLE을 못 쓰고, 지금은 UP TO, OFFSET도 쓸 수 없어요.",
    "나머지 옵션과 주의는 [[UNION, INTERSECT, EXCEPT, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abapunion_clause.htm"
  ]
},
"SELECT, FROM (데이터 소스)": {
  lvl: "기본", pre: ["SELECT"],
  g: [
    ["FROM에 쓸 수 있는 것", [
      ["dbtab | view [WITH PRIVILEGED ACCESS]", "DB 테이블, DDIC DB View, Projection View, External View", "FROM scarr"],
      ["cds_entity[( 파라미터 )][경로 식]", "CDS 엔티티. 파라미터, 경로 식 가능해요.", "FROM demo_cds_view( p = 1 )"],
      ["+cte[경로 식]", "WITH에서 정의한 공통 테이블 식", "FROM +carr"],
      ["@itab", "인터널 테이블 (AS 필수)", "FROM @gt AS t"],
      ["join", "INNER, LEFT/RIGHT OUTER, CROSS JOIN", "SELECT, JOIN"],
      ["(source_syntax) [AS 별칭]", "동적 소스(글자 변수·테이블). 오류는 CX_SY_DYNAMIC_OSQL_ERROR", "FROM (gv_tab)"]
    ], ["모양", "뜻", "예"]],
    ["심화", [
      ["계층 데이터", "CDS 계층, HIERARCHY( ), 계층 탐색기", "SQL 계층 (CDS 계층, HIERARCHY 생성기)"],
      ["CDS가 관리하는 DDIC View", "CDS가 관리하는 DDIC View(CDS DDIC-based View의 SQL View)를 직접 읽는 것은 Obsolete이고 7.50 엄격 모드에서 금지예요. CDS 엔티티 이름으로 읽어요.", ""]
    ], ["모양", "뜻", "예"]]
  ],
  n: [
    "AS 별칭을 붙이면 다른 절에서는 별칭~컬럼으로 써요. 동적 소스에 AS를 붙이려면 소스가 하나여야 해요.",
    "View는 PK 필드가 앞쪽에 모여 있는 것만 읽을 수 있어요.",
    "보조 연결에서도 테이블은 지금 시스템의 ABAP Dictionary에 같은 이름으로 있어야 해요.",
    "동적 소스는 보안 위험이 있어요. 외부 입력은 CL_ABAP_DYN_PRG로 검사해요."
  ],
  src: [
    "abapselect_data_source.htm"
  ]
},
"SELECT, FROM @itab": {
  lvl: "기본", pre: [],
  g: [
    ["규칙", [
      ["AS 별칭", "인터널 테이블마다 꼭 필요해요", "FROM @lt AS t"],
      ["줄 타입", "기본 타입(컬럼 이름은 table_line) 또는 하위 구조 없는 평평한 구조", ""],
      ["깊은 타입 금지", "string, 참조, 테이블 성분 금지. 단 SSTRING으로 선언한 string은 돼요", ""],
      ["여러 인터널 테이블", "ABAP SQL Engine이 처리할 수 있을 때만. DB로 보낼 수 있는 것은 한 문장에 하나", ""],
      ["DB로 옮길 때", "필요한 컬럼만 DB 임시 테이블로. 지원하지 않는 DB도 있어요 (ITABS_IN_FROM_CLAUSE)", "프라그마 ##itab_db_select"]
    ]]
  ],
  n: [
    "컬럼 타입은 ABAP 타입을 알맞은 Dictionary 타입으로 바꿔서 정해요. Dictionary 타입을 참조해 선언했으면 그 타입을 그대로 써요.",
    "ORDER BY PRIMARY KEY는 인터널 테이블의 기본 키로 정렬해요.",
    "7.52부터 쓸 수 있어요."
  ]
},
"SELECT, 선택 목록 (FIELDS, DISTINCT, *, AS)": {
  lvl: "기본", pre: ["SELECT", "SELECT, FROM (데이터 소스)"],
  g: [
    ["SELECT 목록 모양", [
      ["*", "모든 소스의 모든 컬럼을 FROM 순서대로. INTO에는 대상 하나만", "SELECT *"],
      ["소스~*", "그 소스의 모든 컬럼. 집계 식과 같이 못 써요", "f~*"],
      ["col_spec [AS 별칭]", "SQL 식 하나로 컬럼 하나", "seatsmax - seatsocc AS free"],
      ["DISTINCT", "같은 줄 중복 제거. STRING 등 LOB 컬럼이 있거나 SINGLE이면 못 써요", "SELECT DISTINCT carrid"],
      ["FIELDS", "FROM 뒤에 선택 목록을 쓸 때 앞에 붙여요. FROM 앞이면 쓰지 않아요", "FROM scarr FIELDS carrid"]
    ], ["모양", "뜻", "예"]],
    ["심화: 동적 목록과 col_spec", [
      ["(column_syntax)", "동적 목록", "SELECT (gv_cols)"],
      ["col", "컬럼. 결과 타입은 Dictionary 타입", "carrid"],
      ["literal, @dobj, @( expr )", "값 그대로", "'X' AS flag"],
      ["sql_func, sql_arith, sql_cast, sql_string, sql_case", "계산 식", "upper( carrname ) AS up"],
      ["sql_agg", "집계 식", "COUNT( * ) AS cnt"],
      ["sql_win", "윈도 식", "RANK( ) OVER( ... ) AS rk"]
    ], ["모양", "뜻", "예"]]
  ],
  n: [
    "컬럼이 아닌 식은 INTO CORRESPONDING, @DATA( ), ORDER BY에서 쓰려면 AS 별칭이 꼭 있어야 해요.",
    "INTO CORRESPONDING FIELDS를 쓰면 이름이 맞는 컬럼만 DB로 보내는 SELECT 목록에 남아요.",
    "LCHR, LRAW 컬럼을 읽으면 그 길이 필드도 같이, 바로 앞에 읽어야 해요.",
    "DISTINCT는 UP TO, OFFSET보다 먼저 적용돼요. DB 부하가 커서 버퍼도 건너뛰어요."
  ],
  src: [
    "abapfields_clause.htm",
    "abapselect_list.htm",
    "abapselect_clause_col_spec.htm"
  ]
},
"SQL 계층 (CDS 계층, HIERARCHY 생성기)": {
  lvl: "심화", pre: [],
  g: [
    ["SQL 계층 종류", [
      ["cds_hierarchy[( 파라미터 )]", "DEFINE HIERARCHY로 정의한 CDS 계층", "FROM demo_cds_simple_tree( p_id = 1 )"],
      ["HIERARCHY( SOURCE ... CHILD TO PARENT ASSOCIATION ... START WHERE ... )", "SELECT 안에서 바로 계층을 만드는 생성기", ""],
      ["+cte_hierarchy", "WITH HIERARCHY로 내보낸 CTE", "FROM +tree"]
    ]],
    ["HIERARCHY 생성기 옵션", [
      ["SOURCE src [WITH PRIVILEGED ACCESS]", "계층의 원본 (계층 연관을 노출하는 소스)", ""],
      ["CHILD TO PARENT ASSOCIATION _assoc", "자식 → 부모 연관 (원본과 대상이 같은 소스)", ""],
      ["PERIOD FROM f1 TO f2 VALID FROM a TO b", "기간이 있는 계층에서 유효 기간 노드만", ""],
      ["START WHERE cond", "루트 노드 조건 (필수)", "START WHERE parent IS INITIAL"],
      ["SIBLINGS ORDER BY f [ASC|DESC]", "형제 노드 순서", ""],
      ["DEPTH n", "루트부터 몇 단계까지", ""]
    ]],
    ["계층 컬럼", [
      ["HIERARCHY_RANK (INT8)", "노드 고유 번호", ""],
      ["HIERARCHY_TREE_SIZE (INT8)", "자기 포함 자손 노드 수", ""],
      ["HIERARCHY_PARENT_RANK (INT8)", "부모의 RANK. 루트는 0", ""],
      ["HIERARCHY_LEVEL (INT4)", "깊이. 루트는 1", ""],
      ["HIERARCHY_IS_CYCLE, HIERARCHY_IS_ORPHAN (INT1)", "순환·고아 노드면 1", ""],
      ["NODE_ID, PARENT_ID (SSTRING 1333)", "연관 대상 필드를 이은 내부 키", ""]
    ], ["컬럼", "뜻", "비고"]]
  ],
  n: [
    "계층 데이터는 DB가 지원해야 해요(HIERARCHIES). 7.53 엄격 모드가 되고, 버퍼를 건너뛰어요.",
    "계층 컬럼은 * 나 ~* 로는 읽히지 않아요. 필요하면 이름으로 적어요.",
    "나머지 옵션과 주의는 [[SQL 계층 (CDS 계층, HIERARCHY 생성기), 세부]]에 모아 뒀어요."
  ],
  chk: [
    "PARENT_ID, VALID_FROM 같은 나머지 계층 컬럼과 LOAD 옵션 세부 내용은 원문 표에서 확인해요."
  ],
  src: [
    "abenselect_hierarchy_data.htm",
    "abenselect_cds_hierarchy.htm",
    "abenselect_hierarchy_generator.htm",
    "abenselect_cte_hierarchy.htm",
    "abenddddl_hierarchy.htm"
  ]
},
"SQL 계층 탐색기 (HIERARCHY_DESCENDANTS ...)": {
  lvl: "심화", pre: [],
  g: [
    ["노드 탐색기", [
      ["HIERARCHY_DESCENDANTS( SOURCE h START WHERE c [DISTANCE [FROM n1] [TO n2]] )", "시작 노드의 자손(자기 포함). 컬럼 HIERARCHY_DISTANCE", ""],
      ["HIERARCHY_ANCESTORS( ... )", "시작 노드의 조상(자기 포함). 거리는 음수", ""],
      ["HIERARCHY_SIBLINGS( ... )", "시작 노드의 형제(자기 포함)", ""],
      ["START_RANK, START_ID", "결과 줄마다 그 시작 노드의 RANK와 NODE_ID", ""]
    ]],
    ["집계 탐색기", [
      ["HIERARCHY_DESCENDANTS_AGGREGATE( SOURCE h [JOIN src ON c] MEASURES agg AS a ... )", "노드마다 자기와 자손 값을 집계 (7.54)", ""],
      ["... [WHERE c] [WITH SUBTOTAL] [WITH BALANCE] [WITH NOT MATCHED] [WITH TOTAL]", "결과 노드 조건, 소계·잔액·매칭 안 된 줄·총계 줄 추가", ""],
      ["HIERARCHY_ANCESTORS_AGGREGATE( SOURCE h [START WHERE c] MEASURES ... [WHERE c] )", "시작 노드부터 그 노드까지 조상 경로 값을 집계", ""]
    ]]
  ],
  n: [
    "탐색기는 SQL 계층의 연관을 그대로 노출해요.",
    "MEASURES에 쓸 수 있는 집계 함수는 정해져 있어요(COUNT, SUM, MIN, MAX, STRING_AGG 등)."
  ],
  chk: [
    "MEASURES에 쓸 수 있는 집계 함수 목록과 WITH SUBTOTAL 등 추가 줄의 정확한 모양은 원문에서 확인해요."
  ],
  src: [
    "abenselect_hierarchy_node_navis.htm",
    "abenselect_hierarchy_agg_navis.htm",
    "abenselect_hierarchy_desc_agg.htm",
    "abenselect_hierarchy_ancs_agg.htm"
  ]
},
"WITH, HIERARCHY (CTE 계층)": {
  lvl: "심화", pre: [],
  g: [
    ["규칙", [
      ["WITH HIERARCHY 이름", "서브쿼리가 읽는 SQL 계층의 이름이나 별칭. HIERARCHY( ) 생성기는 별칭 필수예요.", ""],
      ["WITH HIERARCHY (hierarchy_syntax)", "동적. 비어 있으면 계층으로 내보내지 않아요", ""],
      ["서브쿼리", "데이터 소스는 SQL 계층 하나만", ""],
      ["결과 컬럼", "계층 컬럼이 붙어요. SELECT 목록에 계층 컬럼과 같은 이름 금지예요.", ""]
    ]]
  ]
},
"WITH, ASSOCIATIONS (CTE 연관)": {
  lvl: "심화", pre: [],
  g: [
    ["모양", [
      ["WITH ASSOCIATIONS ( 경로 [AS 별칭] [REDIRECTED TO +cte VIA 대상] )", "기존 CDS·CTE 연관을 경로 끝에서 다시 내보내요. REDIRECTED로 대상을 다른 CTE로 돌려요", ""],
      ["WITH ASSOCIATIONS ( JOIN [TO ONE|MANY] 대상 AS _이름 ON 조건 )", "새 CTE 연관을 정의해요 (7.54)", "JOIN TO MANY spfli AS _conn ON ..."],
      ["WITH ASSOCIATIONS (assoc_syntax)", "동적 지정", ""]
    ]]
  ],
  n: [
    "CTE 연관을 경로 식으로 쓰면 FROM 뒤에서는 INNER JOIN, 컬럼 지정에서는 LEFT OUTER JOIN으로 바뀌어요.",
    "ON 조건에서 연관 대상 필드는 _이름~필드, 원본 필드는 +cte~필드로 써요(이름이 겹칠 때 필수).",
    "연관의 ON 조건에 쓰인 원본 필드는 모두 CTE의 SELECT 목록에 있어야 해요.",
    "내보낸 연관은 뒤의 CTE에서 다시 내보내거나, HIERARCHY 생성기의 계층 연관으로 쓸 수 있어요."
  ],
  src: [
    "abapwith_associations_using.htm",
    "abapwith_associations_defining.htm"
  ]
},
"GROUP BY GROUPING SETS, GROUPING( )": {
  lvl: "심화", pre: [],
  g: [
    ["모양", [
      ["GROUPING SETS ( ( a, b ), ( a ), ( ) )", "묶음 기준 세 개를 따로 집계해 합쳐요. ( )는 전체 합계", ""],
      ["GROUP BY a, GROUPING SETS ( ... )", "일반 묶음 기준과 같이 쓸 수 있어요", ""],
      ["GROUPING( col )", "INT1. 1이면 그 컬럼이 이 줄에서 집계됨(묶음 기준이 아님), 0이면 묶음 기준", "GROUPING( connid ) AS is_total"]
    ]]
  ],
  n: [
    "GROUPING SETS에 쓴 컬럼은 모두 SELECT 목록에 있어야 해요. LCHR, LRAW, STRING, RAWSTRING, GEOM_EWKB는 못 써요.",
    "집계된 컬럼 자리에는 NULL이 들어가요. 원래 NULL이었는지 집계 때문인지 GROUPING( )으로 구별해요.",
    "GROUPING( )은 SELECT 목록과 HAVING에서, GROUPING SETS가 있을 때만 써요. 인수 컬럼은 GROUP BY에 있어야 해요.",
    "정렬이 필요하면 ORDER BY를 써요(PRIMARY KEY도 돼요). DB가 지원해야 해요(GROUPING_SETS). 7.53 엄격 모드."
  ],
  src: [
    "abengrouping_function.htm"
  ]
},
"SELECT, INTO 대상 (@DATA, @FINAL, NEW)": {
  lvl: "심화", pre: [],
  g: [
    ["모양", [
      ["@dobj", "미리 선언한 변수, 구조, 인터널 테이블", "INTO @gs_carr"],
      ["@DATA(dobj) | @FINAL(dobj)", "인라인 선언. 결과 컬럼으로 타입이 정해져요", "INTO TABLE @DATA(lt)"],
      ["NEW @dref", "익명 데이터 객체를 만들고 참조 변수 dref가 가리켜요", "INTO NEW @lr"],
      ["NEW @DATA(dref) | @FINAL(dref)", "참조 변수도 인라인 선언", "INTO TABLE NEW @DATA(lr_tab)"]
    ]]
  ],
  n: [
    "@DATA로 만든 인터널 테이블은 빈 키(empty key)의 표준 테이블이에요. 컬럼 이름은 컬럼 이름이나 별칭이에요.",
    "목록 ( a, b )에는 네 모양을 섞어 쓸 수 있어요. 구조·테이블 하나에는 하나만 골라요.",
    "SELECT 목록, FROM, 표시자를 동적으로 정해도 NEW와 인라인 선언을 같이 쓸 수 있어요. FETCH에서 인라인 선언은 NEW와 함께일 때만 돼요."
  ]
},
"SELECT, INDICATORS (NULL 표시자)": {
  lvl: "심화", pre: ["CL_ABAP_DBFEATURES"],
  g: [
    ["모양", [
      ["INDICATORS [NOT] NULL STRUCTURE null_ind", "대상 구조의 하위 구조 null_ind에 컬럼마다 표시. 성분은 c(1) 또는 x(1)", ""],
      ["INDICATORS [NOT] NULL BITFIELD null_ind", "바이트 필드 하나에 컬럼마다 1비트", ""],
      ["INDICATORS (indicator_syntax)", "동적 지정", ""],
      ["NULL / NOT NULL", "NULL이면 표시 / NULL이 아니면 표시", ""]
    ]]
  ],
  n: [
    "대상은 구조나 구조 줄의 인터널 테이블이어야 해요.",
    "CORRESPONDING이 없으면 표시자 하위 구조는 대상의 마지막 성분이어야 해요. CORRESPONDING이 있으면 어디든 되지만 결과 컬럼 이름과 겹치면 안 돼요.",
    "@DATA( )와 같이 쓰면 null_ind 하위 구조(컬럼마다 x(1))를 끝에 자동으로 붙여요.",
    "DB가 지원해야 해요([[CL_ABAP_DBFEATURES]]의 INDICATORS). UPDATE의 SET INDICATORS는 [[UPDATE dbtab, SET INDICATORS]]를 봐요."
  ]
},
"SELECT, 대입 규칙 (결과 → ABAP 타입)": {
  lvl: "심화", pre: ["ABAP SQL: 작업 영역 규칙"],
  g: [
    ["넣을 수 있는 타입", [
      ["CHAR, CLNT, CUKY, LANG, SSTRING, STRING, UNIT", "c, string", ""],
      ["ACCP, NUMC", "c, n", ""],
      ["RAW, RAWSTRING, GEOM_EWKB", "x, xstring", ""],
      ["INT1~INT8, DEC, CURR, QUAN, PREC", "(b, s,) i, int8, p, f", ""],
      ["FLTP", "f", ""],
      ["DECFLOAT16 / DECFLOAT34 계열", "decfloat16 / decfloat34", ""]
    ], ["결과 컬럼 타입", "ABAP 타입", "비고"]],
    ["넣는 방법", [
      ["c, x 대상", "왼쪽부터. 짧으면 오른쪽이 잘리고, 길면 공백·0x00으로 채워요", ""],
      ["string, xstring 대상", "결과 길이 그대로. STRING의 뒤 공백도 옮겨요", ""],
      ["n 대상", "오른쪽 맞춤, 앞을 0으로. 짧으면 왼쪽이 잘려요", ""],
      ["숫자 대상", "값을 바꿔 넣어요. 범위가 충분해야 해요. DEC의 남는 소수는 잘려요", ""],
      ["NULL", "타입 초깃값", ""]
    ]]
  ],
  n: [
    "이 규칙은 * 로 모든 컬럼을 CORRESPONDING 없이 wa에 넣을 때는 쓰지 않아요(그때는 [[ABAP SQL: 작업 영역 규칙]]).",
    "열거형 변수에는 넣을 수 없어요. LOB를 참조 변수에 넣는 규칙은 [[ABAP SQL: LOB 핸들 (스트리밍·로케이터)]]를 봐요.",
    "나머지 옵션과 주의는 [[SELECT, 대입 규칙 (결과 → ABAP 타입), 세부]]에 모아 뒀어요."
  ]
}
});
