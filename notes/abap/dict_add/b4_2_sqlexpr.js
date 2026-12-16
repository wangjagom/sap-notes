// ===== 원본 전체 묶음 4: DB 접근(ABAP SQL)·파일 (2) SQL 피연산자, SQL 식, 내장 함수, 조건, 경로 식 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["ABAP SQL: 피연산자 (col, 리터럴, @dobj, @( ))","abensql_operands.htm","sql",0,"ABAP SQL 문장에 쓰는 가장 작은 값이에요. DB 컬럼(col), 리터럴, 호스트 변수(@dobj), 호스트 식(@( 식 ))이 있어요. 컬럼과 타입 리터럴은 DB에서 값이 정해지고, 나머지는 ABAP에서 DB로 넘겨요.","SELECT FROM spfli\n  FIELDS carrid, connid, 'X' AS flag          \" 컬럼, 리터럴\n  WHERE carrid = @gv_carrid                   \" 호스트 변수\n    AND distance > @( gv_min * 2 )            \" 호스트 식\n  INTO TABLE @DATA(gt_conn)\n  UP TO @( lines( gt_limit ) ) ROWS.",""],
["ABAP SQL: 타입 리터럴 (INT4`…`, DATS`…`)","abenabap_sql_typed_literals.htm","sql",0,"Dictionary 타입 이름 뒤에 백쿼트로 값을 쓴 리터럴이에요. ABAP 변환 없이 그 타입 그대로 DB에 넘어가서 계산돼요. 7.55부터 쓸 수 있어요.","SELECT FROM sflight\n  FIELDS carrid, connid, fldate\n  WHERE fldate >= DATS`20260101`\n    AND price  >  DEC`500.00`\n  INTO TABLE @DATA(gt_flight).",""],
["ABAP SQL: SQL 식 (sql_exp)","abapsql_expr.htm","sql",0,"DB에서 계산하는 식이에요. 기본 식(컬럼·리터럴·호스트 변수), 내장 함수, 산술식, CAST, 문자열 식 &&, CASE, 집계 식, 윈도 식, NULL 식이 있어요. SELECT 목록, 조건 왼쪽, GROUP BY, ORDER BY 등에 쓸 수 있어요.","SELECT FROM sflight\n  FIELDS carrid, connid,\n         seatsmax - seatsocc                 AS free,\n         CAST( price AS D34N )               AS price_df,\n         CASE WHEN seatsocc >= seatsmax THEN 'FULL' ELSE 'OPEN' END AS status\n  INTO TABLE @DATA(gt_result).",""],
["SQL 산술식 (+ - * /)","abensql_arith.htm","sql",0,"SQL 식끼리 더하기·빼기·곱하기·나누기를 DB에서 해요. 피연산자 타입에 따라 정수식, 소수식(DEC), 10진 부동소수식, 이진 부동소수식으로 나뉘고, / 는 부동소수식에서만 쓸 수 있어요.","SELECT FROM sflight\n  FIELDS carrid, connid, fldate,\n         seatsmax - seatsocc          AS free,          \" 정수식\n         price * 2                    AS double_price,  \" 소수식\n         div( seatsocc, 10 )          AS tens           \" 정수 나눗셈은 함수로\n  INTO TABLE @DATA(gt_calc).",""],
["CAST (SQL 식)","abensql_cast.htm","sql",0,"SQL 식의 값을 다른 Dictionary 타입으로 바꿔요. 바꿀 수 있는 타입 조합은 정해져 있고, 범위를 넘으면 CX_SY_OPEN_SQL_DB 예외가 나요.","SELECT FROM sflight\n  FIELDS carrid,\n         CAST( seatsocc AS CHAR( 10 ) )   AS occ_text,\n         CAST( price AS DEC( 15, 0 ) )    AS price_int,\n         CAST( fldate AS DATN )           AS fldate_n\n  INTO TABLE @DATA(gt_cast).",""],
["&& (SQL 문자열 식)","abensql_string.htm","sql",0,"SQL 안에서 글자를 이어 붙여요. 결과는 CHAR이고 255자를 넘으면 안 돼요. 뒤 공백은 보통 잘려요.","SELECT FROM spfli\n  FIELDS carrid && '-' && connid AS flight_id,\n         cityfrom, cityto\n  INTO TABLE @DATA(gt_id).",""],
["CASE (SQL 식)","abensql_case.htm","sql",0,"SQL 안에서 조건에 따라 다른 값을 내요. 값을 비교하는 단순 CASE와 조건을 검사하는 복합 CASE가 있어요. 맞는 것이 없고 ELSE도 없으면 NULL이에요.","SELECT FROM sflight\n  FIELDS carrid, connid,\n         CASE carrid WHEN 'LH' THEN 'Lufthansa'\n                     WHEN 'AA' THEN 'American'\n                     ELSE 'Other' END AS name,\n         CASE WHEN seatsocc = 0        THEN 'EMPTY'\n              WHEN seatsocc < seatsmax THEN 'OPEN'\n              ELSE 'FULL' END AS status\n  INTO TABLE @DATA(gt_case).",""],
["SQL 숫자 함수 (ABS, CEIL, DIV, MOD, ROUND ...)","abensql_arith_func.htm","sql",0,"DB에서 계산하는 숫자 함수예요. ABS, CEIL, FLOOR, DIV, DIVISION, MOD, ROUND가 있어요. 괄호 안쪽에 공백을 꼭 넣어요.","SELECT FROM sflight\n  FIELDS carrid,\n         div( seatsocc, 10 )             AS tens,\n         mod( seatsocc, 10 )             AS rest,\n         division( price, 3, 2 )         AS third,\n         round( price, 0 )               AS rounded\n  INTO TABLE @DATA(gt_num).",""],
["SQL 문자열 함수 (CONCAT, SUBSTRING, REPLACE_REGEXPR ...)","abensql_string_func.htm","sql",0,"DB에서 글자를 다루는 함수예요. 잇기, 자르기, 찾기, 바꾸기, 대소문자, 채우기·다듬기, 정규식(PCRE) 함수가 있어요.","SELECT FROM scarr\n  FIELDS carrid,\n         upper( carrname )                       AS name_up,\n         concat_with_space( carrid, carrname, 1 ) AS label,\n         substring( url, 1, 10 )                  AS url10,\n         replace_regexpr( pcre = '\\.com$', value = url, with = '' ) AS host\n  INTO TABLE @DATA(gt_txt).",""],
["COALESCE (SQL)","abensql_coalesce.htm","sql",0,"인수 중에서 NULL이 아닌 첫 값을 돌려줘요. 모두 NULL이면 NULL이에요. 외부 조인에서 빈 값을 기본값으로 바꿀 때 써요.","SELECT FROM scarr AS c\n  LEFT OUTER JOIN spfli AS p ON p~carrid = c~carrid\n  FIELDS c~carrid,\n         coalesce( p~connid, '0000' ) AS connid\n  INTO TABLE @DATA(gt_conn).",""],
["UUID( ) (SQL)","abensql_uuid.htm","sql",0,"읽는 줄마다 새 UUID(RAW 길이 16)를 만들어요. 7.54부터 있어요.","SELECT FROM scarr\n  FIELDS uuid( ) AS id, carrid\n  INTO TABLE @DATA(gt_ids).",""],
["SQL 타입 변환 함수 (BINTOHEX, HEXTOBIN, TO_CLOB, TO_BLOB, AS_GEO_JSON)","abensql_type_conv_func.htm","sql",0,"바이트 값과 16진 글자를 서로 바꾸거나(BINTOHEX, HEXTOBIN), 긴 값을 LOB 타입으로 바꾸거나(TO_CLOB, TO_BLOB), 지오메트리 값을 GeoJSON 글자로 바꿔요(AS_GEO_JSON).","SELECT FROM demo_raw\n  FIELDS bintohex( raw16 ) AS hex,\n         hextobin( char32 ) AS raw\n  INTO TABLE @DATA(gt_hex).",""],
["UNIT_CONVERSION, CURRENCY_CONVERSION (SQL)","abensql_curr_unit_conv_func.htm","sql",0,"DB에서 수량 단위와 통화를 바꿔요. 단위는 T006 계열, 통화와 환율은 TCUR 계열 Customizing을 써요. 파라미터는 이름 = 값 모양이에요.","SELECT FROM sflight\n  FIELDS carrid, connid, fldate,\n         currency_conversion( amount             = price,\n                              source_currency    = currency,\n                              target_currency    = 'EUR',\n                              exchange_rate_date = fldate,\n                              on_error = @sql_currency_conversion=>c_on_error-set_to_null )\n           AS price_eur\n  INTO TABLE @DATA(gt_eur).",""],
["SQL 날짜·시각 함수 (DATS_, DATN_, EXTRACT_, ADD_DAYS ...)","abensql_date_func.htm","sql",0,"DB에서 날짜와 시각을 계산해요. 어떤 날짜 타입에도 쓰는 일반 함수(IS_VALID, EXTRACT_YEAR, ADD_DAYS ...)와 DATS·DATN·TIMS 전용 함수가 있어요.","SELECT FROM sflight\n  FIELDS carrid, connid, fldate,\n         dats_add_days( fldate, 7 )                AS next_week,\n         dats_days_between( fldate, @sy-datum )    AS days_ago,\n         extract_month( fldate )                   AS month,\n         dayname( fldate )                         AS day_name\n  INTO TABLE @DATA(gt_date).",""],
["SQL 타임스탬프·시간대 함수 (UTCL_, TSTMP_, ABAP_USER_TIMEZONE)","abensql_timestamp_func.htm","sql",0,"UTCLONG과 TIMESTAMP(DEC 15) 값을 다루는 함수와, 시스템·사용자 시간대를 읽는 함수예요.","SELECT FROM demo_ts\n  FIELDS id,\n         utcl_current( )                           AS now,\n         utcl_seconds_between( utcl1, utcl2 )      AS secs,\n         tstmp_add_seconds( tstmp   = ts,\n                            seconds = CAST( 3600 AS DEC( 15, 0 ) ),\n                            on_error = @sql_tstmp_add_seconds=>fail ) AS ts_plus1h,\n         abap_user_timezone( )                      AS user_tz\n  INTO TABLE @DATA(gt_ts).",""],
["SQL 날짜·시간 변환 함수 (TSTMP_TO_DATS, DATS_TO_DATN ...)","abensql_date_time_conversions.htm","sql",0,"타임스탬프와 날짜·시각 사이, 그리고 옛 타입(DATS, TIMS, TIMESTAMPL)과 새 타입(DATN, TIMN, UTCLONG) 사이를 DB에서 바꿔요.","SELECT FROM demo_ts\n  FIELDS id,\n         tstmp_to_dats( tstmp = ts, tzone = @gv_tz ) AS local_date,\n         tstmp_to_tims( tstmp = ts, tzone = @gv_tz ) AS local_time,\n         dats_to_datn( dats = d )                   AS d_new\n  INTO TABLE @DATA(gt_conv).",""],
["SQL 집계 함수 목록 (MEDIAN, STDDEV, STRING_AGG ...)","abensql_agg_func.htm","sql",0,"집계 식에 쓰는 모든 함수예요. AVG, SUM, MIN, MAX, COUNT 말고도 MEDIAN, STDDEV, VAR, CORR, CORR_SPEARMAN, STRING_AGG, GROUPING, ALLOW_PRECISION_LOSS가 있어요.","SELECT FROM sflight\n  FIELDS carrid,\n         AVG( price AS DEC( 15, 2 ) )             AS avg_price,\n         MEDIAN( seatsocc )                       AS med_occ,\n         STRING_AGG( connid, ',' ORDER BY connid ) AS conns,\n         ALLOW_PRECISION_LOSS( SUM( price ) )     AS sum_price\n  GROUP BY carrid\n  INTO TABLE @DATA(gt_agg).",""],
["SQL 윈도 식 (OVER, ROW_NUMBER, RANK ...)","abapselect_over.htm","sql",0,"결과 줄을 그룹(창, window)으로 나눠 줄마다 계산 값을 붙여요. GROUP BY와 달리 줄 수가 줄지 않아요. 순위(ROW_NUMBER, RANK), 앞뒤 줄 값(LEAD, LAG), 누적 합계 같은 것을 구해요.","SELECT FROM sflight\n  FIELDS carrid, connid, fldate, seatsocc,\n         ROW_NUMBER( ) OVER( PARTITION BY carrid ORDER BY seatsocc DESCENDING ) AS rn,\n         SUM( seatsocc ) OVER( PARTITION BY carrid )                           AS carr_total,\n         LAG( seatsocc ) OVER( PARTITION BY carrid, connid ORDER BY fldate )    AS prev_occ\n  INTO TABLE @DATA(gt_win).",""],
["ABAP SQL: 조건 (sql_cond)","abenasql_cond.htm","sql",0,"ABAP SQL의 논리식이에요. 관계식(=, BETWEEN, LIKE, IN, IS NULL, EXISTS ...)을 AND, OR, NOT, 괄호로 묶어요. WHERE, HAVING, ON과 UPDATE·DELETE의 WHERE에 써요.","SELECT FROM sflight\n  FIELDS carrid, connid, fldate\n  WHERE ( carrid = 'LH' OR carrid = 'UA' )\n    AND fldate BETWEEN @gv_from AND @gv_to\n    AND NOT seatsocc >= seatsmax\n  INTO TABLE @DATA(gt_flight).",""],
["SQL 조건: 비교 연산자, ALL / ANY / SOME","abenwhere_logexp_compare.htm","sql",0,"두 값을 =, <>, <, >, <=, >= 로 비교하거나, 서브쿼리 결과와 비교해요. 서브쿼리가 여러 줄이면 ALL(모두), ANY·SOME(하나라도)를 붙여요.","\" 가장 많이 탄 항공편\nSELECT FROM sflight\n  FIELDS carrid, connid, fldate, seatsocc\n  WHERE seatsocc = ( SELECT MAX( seatsocc ) FROM sflight )\n  INTO TABLE @DATA(gt_max).\n\n\" 모든 LH 편보다 많이 탄 편\nSELECT FROM sflight FIELDS carrid, connid\n  WHERE seatsocc > ALL ( SELECT seatsocc FROM sflight WHERE carrid = 'LH' )\n  INTO TABLE @DATA(gt_more).",""],
["SQL 조건: LIKE ... ESCAPE","abenwhere_logexp_like.htm","sql",0,"글자 패턴으로 비교해요. %는 아무 글자열(빈 것 포함), _는 아무 한 글자예요. 대소문자를 구분해요. %나 _ 자체를 찾으려면 ESCAPE로 이스케이프 문자를 정해요.","SELECT FROM scarr\n  FIELDS carrid, carrname\n  WHERE carrname LIKE 'L%'\n  INTO TABLE @DATA(gt_l).\n\nSELECT FROM zdoc FIELDS name\n  WHERE name LIKE '%#_v2' ESCAPE '#'     \" '_v2'로 끝나는 이름\n  INTO TABLE @DATA(gt_v2).",""],
["SQL 조건: BETWEEN, IS NULL, IS INITIAL, EXISTS","abenwhere_logexp_interval.htm","sql",0,"범위 검사(BETWEEN, 양 끝 포함), NULL 검사(IS NULL), 타입 초깃값 검사(IS INITIAL, 7.53), 서브쿼리에 줄이 있는지 검사(EXISTS)예요.","SELECT FROM spfli AS p\n  FIELDS p~carrid, p~connid\n  WHERE p~distance BETWEEN 500 AND 1000\n    AND p~deptime IS NOT INITIAL\n    AND EXISTS ( SELECT 'X' FROM sflight\n                   WHERE carrid = p~carrid AND connid = p~connid\n                     AND fldate >= @sy-datum )\n  INTO TABLE @DATA(gt_conn).",""],
["SQL 조건: IN (값 목록, 서브쿼리, 튜플)","abenwhere_logexp_in.htm","sql",0,"값이 목록이나 서브쿼리 결과 중 하나와 같은지 검사해요. 7.54부터는 ( a, b ) IN ( ( 1, 2 ), ( 3, 4 ) )처럼 여러 컬럼 묶음(튜플)으로도 검사해요.","SELECT FROM spfli\n  FIELDS carrid, connid\n  WHERE carrid IN ( 'LH', 'UA', @gv_carr )\n  INTO TABLE @DATA(gt_a).\n\nSELECT FROM sflight FIELDS carrid, connid, fldate\n  WHERE ( carrid, connid ) IN ( ( 'LH', '0400' ), ( 'UA', '0941' ) )\n  INTO TABLE @DATA(gt_b).",""],
["SQL 조건: IN @range_tab (셀렉션 테이블)","abenwhere_logexp_seltab.htm","sql",0,"범위 테이블(SELECT-OPTIONS, RANGE OF)의 조건을 그대로 SQL 조건으로 써요. 테이블이 비어 있으면 조건은 항상 참이에요.","SELECT-OPTIONS so_carr FOR scarr-carrid.\n\nSELECT FROM scarr\n  FIELDS carrid, carrname\n  WHERE carrid IN @so_carr\n  INTO TABLE @DATA(gt_carr).",""],
["SQL 조건: 동적 조건 (cond_syntax)","abenwhere_logexp_dynamic.htm","sql",0,"조건을 글자 변수(또는 글자 테이블)에 담아 실행 중에 정해요. 변수가 비어 있으면 참이에요. 문법이 틀리면 CX_SY_DYNAMIC_OSQL_ERROR가 나요.","DATA(gv_where) = |carrid = '{ escape( val = gv_carr format = cl_abap_format=>e_sql_lit ) }'|.\n\nTRY.\n    SELECT FROM spfli FIELDS carrid, connid\n      WHERE (gv_where)\n      INTO TABLE @DATA(gt_conn).\n  CATCH cx_sy_dynamic_osql_error.\nENDTRY.",""],
["SQL 서브쿼리 (subquery_clauses)","abenwhere_logexp_subquery.htm","sql",0,"조건 안에 넣는 SELECT예요. 비교(ALL/ANY/SOME), EXISTS, IN에서 써요. 바깥 컬럼을 참조하면 상관 서브쿼리(correlated)가 돼요. 한 문장에 SELECT는 50개까지예요.","SELECT FROM scarr AS c\n  FIELDS c~carrid, c~carrname\n  WHERE c~carrid IN ( SELECT carrid FROM spfli\n                        WHERE cityfrom = 'FRANKFURT' )\n  INTO TABLE @DATA(gt_carr).",""],
["SQL 경로 식 (\\_assoc)","abenabap_sql_path.htm","sql",0,"CDS 연관(association)이나 CTE 연관을 \\_이름으로 따라가며 다른 엔티티의 필드를 읽어요. 컴파일할 때 조인으로 바뀌어요. [ ]에 카디널리티, 조인 종류, 필터 조건을 줄 수 있어요.","SELECT FROM demo_cds_assoc_scarr AS c\n  FIELDS c~carrid,\n         \\_spfli[ (*) WHERE cityfrom = 'FRANKFURT' ]-connid AS connid\n  INTO TABLE @DATA(gt_conn).",""],
["SQL 파라미터 전달 (CDS 입력 파라미터)","abenabap_sql_parameters.htm","sql",0,"입력 파라미터가 있는 CDS 엔티티를 FROM이나 경로 식에서 쓸 때 ( 이름 = 값, ... )으로 값을 넘겨요.","SELECT FROM demo_cds_param_view( pa_date = @sy-datum, pa_carr = 'LH' )\n  FIELDS *\n  INTO TABLE @DATA(gt_rows).",""]
);

Object.assign(DETAIL, {
"ABAP SQL: 피연산자 (col, 리터럴, @dobj, @( ))": {
  lvl: "기본", pre: [],
  p: ["컬럼은 이름만 쓰거나, 데이터 소스나 별칭과 ~를 붙여 써요(c~carrid). 경로 식 뒤에 -요소로도 써요(\\_spfli-connid).", "호스트 변수는 프로그램의 변수, 상수, 필드 심볼, 역참조한 참조 변수예요. 이름 앞에 @를 붙이고, @를 쓰면 엄격 모드로 검사해요. 읽는 자리의 값은 문장 실행 전에 DB로 넘어가고, 쓰는 자리(INTO)의 값은 실행 뒤에 받아요.", "호스트 식 @( expr )은 ABAP 식(계산, 메서드 호출, 생성자 식)을 넣는 자리예요. SQL 식 자리 말고도 UP TO n, PACKAGE SIZE n, 조건 오른쪽(LIKE·IN 제외), CDS 파라미터, 쓰기 문장의 wa·itab, UPDATE SET 오른쪽에 쓸 수 있어요. 왼쪽부터 차례로 계산해요.", "리터럴은 @ 없이 써요. 타입 없는 리터럴('LH', 100)과 [[ABAP SQL: 타입 리터럴 (INT4`…`, DATS`…`)]]이 있어요. 타입 없는 리터럴은 자리에 따라 SQL 식으로 다루거나 호스트 변수처럼 다뤄요.", "ABAP 값이 SQL 식 자리에 들어가면 Dictionary 타입으로 바뀌어 DB 규칙대로 계산돼요(i → INT4, p → DEC, c → CHAR, string → STRING, d → DATS, t → TIMS ...). SQL 식이 아닌 자리에서는 ABAP 변환 규칙을 따르고 값을 잃지 않아야(lossless) 해요."],
  g: [
    ["피연산자 종류", [
      ["col", "데이터 소스의 컬럼", "carrid, c~carrid"],
      ["타입 없는 리터럴", "'...' 글자, 숫자. @ 없이", "WHERE carrid = 'LH'"],
      ["@dobj", "호스트 변수·상수", "WHERE carrid = @gv_carr"],
      ["@( expr )", "호스트 식", "@( to_upper( gv_carr ) )"]
    ]],
    ["자리별로 쓸 수 있는 것 (요약)", [
      ["SELECT 목록 col_spec", "모든 SQL 식", ""],
      ["WHERE·ON 왼쪽", "집계·윈도 식을 뺀 SQL 식", ""],
      ["WHERE·ON 오른쪽", "기본 피연산자, CAST, 내장 함수 (7.58부터 괄호 안 SQL 식)", ""],
      ["HAVING 오른쪽", "기본 피연산자와 집계 식", ""],
      ["GROUP BY, PARTITION BY", "집계·윈도 식을 뺀 SQL 식", ""],
      ["ORDER BY", "컬럼과 SELECT 목록의 별칭", ""]
    ], ["자리", "피연산자", "비고"]]
  ],
  n: [
    "@는 프로그램 속성 '고정 소수점 산술'이 켜진 프로그램에서만 쓸 수 있어요.",
    "호스트 식은 동적 토큰 안에서 쓸 수 없고, ABAP 열거형 값도 쓸 수 없어요(CDS 열거형은 돼요)."
  ],
  src: [
    "abenabap_sql_operands.htm",
    "abenabap_sql_columns.htm",
    "abenabap_sql_literals.htm",
    "abenabap_sql_untyped_literals.htm",
    "abenabap_sql_host_variables.htm",
    "abenabap_sql_host_expressions.htm",
    "abensql_operand_positions_oview.htm"
  ]
},
"ABAP SQL: 타입 리터럴 (INT4`…`, DATS`…`)": {
  lvl: "심화", pre: [],
  g: [
    ["종류", [
      ["숫자", "INT1`` INT2`` INT4`` INT8``, DEC``, DECFLOAT16/34``, FLTP``", "INT4`-12`, DEC`1.50`"],
      ["글자", "CHAR``, SSTRING``, STRING``", "CHAR`LH`"],
      ["바이트", "RAW``, RAWSTRING``", "RAW`0A1B`"],
      ["특별한 글자형", "NUMC``, CLNT``, LANG``", "NUMC`0400`, LANG`E`"],
      ["날짜·시각", "DATS``, DATN``, TIMS``, TIMN``, UTCLONG``", "DATS`20261204`"],
      ["금액·수량", "CURR``, CUKY``, QUAN``, UNIT``", "CUKY`EUR`"]
    ], ["분류", "타입", "예"]]
  ],
  n: [
    "LCHR, LRAW, GEOM_EWKB, PREC, ACCP, DF16_SCL, DF34_SCL에는 타입 리터럴이 없어요.",
    "그 타입이 받아들이는 값만 쓸 수 있어요. 리터럴 연산자 &로 이을 때 타입 이름은 맨 앞에 한 번만 써요: INT8`123` & `456`.",
    "타입 리터럴은 항상 기본 SQL 식으로 다뤄요. 타입 없는 리터럴과 달리 ABAP 변환을 거치지 않아요."
  ]
},
"ABAP SQL: SQL 식 (sql_exp)": {
  lvl: "기본", pre: [],
  p: ["SQL 식은 DB로 넘어가 계산되고 결과만 돌아와요. 피연산자도 다시 SQL 식일 수 있어요(중첩). 바깥 식의 타입이 결과 타입을 정해요.", "괄호 ( )로 계산 순서를 정해요. 여는 괄호 뒤와 닫는 괄호 앞에 공백이 있어야 해요.", "NULL 식(sql_null, 7.56)은 NULL 값 자체를 써요. 타입은 쓰인 자리로 정해져요(CASE의 ELSE NULL, CAST( NULL AS ... ) 등).", "내장 함수는 ABAP Dictionary가 관리하는 DB 함수예요. 숫자·문자열·COALESCE·UUID 같은 SQL 함수와, 모든 DB에 원래 있지는 않아서 SAP가 제공하는 특수 함수(변환, 날짜·시간)로 나뉘어요.", "[[ABAP SQL Engine]]이 처리할 수 없는 SQL 식을 쓰면 테이블 버퍼를 건너뛰고, FROM @itab는 DB로 옮겨야 해요."],
  g: [
    ["SQL 식 종류", [
      ["sql_elem", "컬럼, 리터럴, 호스트 변수·식", "seatsocc"],
      ["sql_func", "내장 함수", "upper( carrname )"],
      ["sql_arith", "산술식", "seatsmax - seatsocc"],
      ["sql_cast", "타입 바꾸기", "CAST( x AS CHAR( 10 ) )"],
      ["sql_string", "글자 잇기 &&", "carrid && connid"],
      ["sql_case", "CASE", "CASE WHEN ... END"]
    ]],
    ["기본 식에서 ABAP 타입 → Dictionary 타입", [
      ["b, s, i, int8", "INT1, INT2, INT4, INT8", ""],
      ["p", "알맞은 길이·소수 자리의 DEC", ""],
      ["decfloat16/34, f", "DF16_RAW/DF34_RAW, FLTP", ""],
      ["c, n, string", "CHAR, NUMC, STRING", ""],
      ["x, xstring", "RAW, RAWSTRING", ""],
      ["d, t, utclong", "DATS, TIMS, UTCLONG", ""]
    ], ["ABAP 타입", "Dictionary 타입", "비고"]]
  ],
  n: [
    "기본 SQL 식에서 타입 없는 리터럴은 c와 i만 돼요. 문자열 리터럴(`...`)과 빈 글자 리터럴은 안 돼요(빈 CHAR``는 돼요).",
    "나머지 옵션과 주의는 [[ABAP SQL: SQL 식 (sql_exp), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abensql_elem.htm",
    "abensql_exp_parentheses.htm",
    "abensql_null.htm",
    "abensql_builtin_func.htm",
    "abenabap_sql_builtin_functions.htm",
    "abenabap_sql_functions.htm",
    "abenabap_sql_special_functions.htm",
    "abenabap_sql_conversion_functions.htm",
    "abenabap_sql_date_time_functions.htm"
  ]
},
"SQL 산술식 (+ - * /)": {
  lvl: "기본", pre: [],
  g: [
    ["식 종류", [
      ["정수식", "INT1~INT8, 소수 없는 DEC·CURR·QUAN. / 금지. 결과 INT4, INT8 또는 31자리 DEC", "seatsmax - seatsocc"],
      ["소수식", "소수 있는 DEC·CURR·QUAN이 하나라도. / 금지. 결과 DEC 31자리, 소수 최대 14", "price * 2"],
      ["10진 부동소수식", "DECFLOAT16/34가 하나라도. / 가능. 결과 DECFLOAT16/34", "CAST( price AS D34N ) / 3"],
      ["이진 부동소수식", "모두 FLTP. / 가능해요.", "CAST( price AS FLTP ) / 3"]
    ], ["종류", "조건과 결과", "예"]]
  ],
  n: [
    "* 와 / 가 + 와 - 보다 먼저예요. 같은 순위는 왼쪽부터 계산해요.",
    "범위를 넘거나 0으로 나누면 CX_SY_OPEN_SQL_DB 예외가 나요. 동적으로 쓴 소수식이 범위를 넘을 수 있으면 CX_SY_DYNAMIC_OSQL_SEMANTICS예요.",
    "정수 나눗셈은 [[SQL 숫자 함수 (ABS, CEIL, DIV, MOD, ROUND ...)]]의 DIV, 소수 자리를 정한 나눗셈은 DIVISION을 써요."
  ]
},
"CAST (SQL 식)": {
  lvl: "기본", pre: [],
  g: [
    ["대상 타입 (dtype)", [
      ["숫자", "INT1, INT2, INT4, INT8, DEC( len, dec ), D16N, D34N, FLTP", "CAST( x AS DEC( 10, 2 ) )"],
      ["글자", "CHAR( len ), SSTRING( len )", "CAST( seatsocc AS CHAR( 10 ) )"],
      ["바이트", "RAW( len )", ""],
      ["날짜·시각", "DATS, TIMS, DATN, TIMN, UTCL", "CAST( fldate AS DATN )"],
      ["특별한 글자형", "NUMC( len ), CLNT, LANG", ""],
      ["금액·수량", "CURR( len, dec ), CUKY, QUAN( len, dec ), UNIT( 2|3 )", ""]
    ], ["분류", "쓸 수 있는 타입", "예"]],
    ["주요 변환 규칙", [
      ["숫자 → 숫자", "범위를 넘으면 CX_SY_OPEN_SQL_DB. DEC·CURR·QUAN은 남는 소수를 반올림 없이 자르고, DECFLOAT·FLTP는 반올림해요", ""],
      ["숫자 → CHAR, SSTRING", "숫자를 글자로 나타내요. 길이가 모자라면 예외", ""],
      ["CHAR, SSTRING → 숫자·날짜", "글자가 대상 타입 모양이어야 해요", ""],
      ["NUMC → 숫자", "숫자 글자를 숫자로", ""],
      ["DATS ↔ DATN, TIMS ↔ TIMN", "옛 타입과 새 타입 사이", ""]
    ], ["원본 → 대상", "규칙", "예"]]
  ],
  n: [
    "len, dec에는 b, s, i, int8 타입 리터럴이나 상수만 써요. 안 쓰면 원본 식의 길이를 써요.",
    "CAST( NULL AS ... )는 길이가 가변인 타입이면 길이를 꼭 써요.",
    "원본과 대상이 기술적으로 같으면 변환 없이 그대로 옮겨요."
  ],
  chk: [
    "타입 조합 표(x, z, - 표시)의 전체 내용은 원문 표를 확인해요. z 표시 조합의 조건도 원문에서 확인 필요해요."
  ],
  src: [
    "abensql_cast_rules.htm"
  ]
},
"&& (SQL 문자열 식)": {
  lvl: "심화", pre: [],
  g: [
    ["피연산자 규칙", [
      ["리터럴", "비어 있지 않은 c 타입 글자 리터럴", "'-'"],
      ["호스트 변수·식", "ABAP 타입 c", "@gv_sep"],
      ["컬럼", "CHAR, CLNT, CUKY, LANG, UNIT", "carrid"],
      ["결과", "CHAR, 최대 255자. c나 string에 넣을 수 있어요", ""]
    ]]
  ],
  n: [
    "뒤 공백은 잘려요. 다만 CONSTANTS 상수와 공백만으로 된 글자 리터럴은 공백 하나를 남겨요.",
    "피연산자 하나라도 NULL이면 결과도 NULL이에요.",
    "버퍼를 건너뛰어요. 공백을 넣어 잇고 싶으면 CONCAT_WITH_SPACE를 써요."
  ]
},
"CASE (SQL 식)": {
  lvl: "기본", pre: [],
  g: [
    ["두 가지 모양", [
      ["CASE sql_exp WHEN v1 THEN r1 ... [ELSE r] END", "단순 CASE: 값을 차례로 비교해요. 비교 타입이 맞아야 해요", "CASE carrid WHEN 'LH' THEN ..."],
      ["CASE WHEN cond1 THEN r1 ... [ELSE r] END", "복합 CASE: 조건을 차례로 검사해요", "CASE WHEN seatsocc = 0 THEN ..."],
      ["ELSE 생략", "맞는 것이 없으면 NULL", ""],
      ["ELSE NULL", "NULL을 명시해요 (sql_null)", ""]
    ]]
  ],
  n: [
    "결과들(r1, r2 ...)은 공통 타입이 있어야 해요. 결과 타입은 값 범위가 가장 큰 타입이에요. 맞지 않으면 정적으로는 문법 오류, 동적으로는 CX_SY_DYNAMIC_OSQL_SEMANTICS예요.",
    "STRING, RAWSTRING, LCHR, LRAW, GEOM_EWKB 같은 타입은 단순 CASE의 피연산자·결과로 쓸 수 없어요.",
    "복합 CASE를 조건 안에서 쓸 때는 클라이언트 컬럼을 WHEN 조건에 쓸 수 없어요.",
    "DB가 처리할 때 WHEN의 계산 순서가 보장되지 않을 수 있어요. ABAP SQL Engine은 순서를 지켜요."
  ],
  src: [
    "abensql_simple_case.htm",
    "abensql_searched_case.htm"
  ]
},
"SQL 숫자 함수 (ABS, CEIL, DIV, MOD, ROUND ...)": {
  lvl: "심화", pre: [],
  g: [
    ["함수", [
      ["ABS( x )", "절댓값. 결과 타입은 인수 타입", "abs( -5 ) → 5"],
      ["CEIL( x ), FLOOR( x )", "올림, 내림 정수. 인수는 DECFLOAT나 소수 있는 DEC·CURR·QUAN", "ceil( price )"],
      ["DIV( a, b )", "정수 나눗셈(반올림). 부호는 두 인수 부호로 정해요. 정수·소수 없는 DEC만", "div( 7, 2 )"],
      ["DIVISION( a, b, dec )", "나눈 값을 dec 자리로 반올림. 결과 DEC (7.51)", "division( price, 3, 2 )"],
      ["MOD( a, b )", "정수 나머지(양수나 음수)", "mod( 7, 3 ) → 1"],
      ["ROUND( x, pos )", "pos > 0이면 소수 pos 자리, 0 이하면 정수 쪽 자리에서 반올림", "round( price, 0 )"]
    ], ["함수", "뜻", "예"]]
  ],
  n: [
    "ABS, CEIL, DIV, FLOOR, MOD는 ABAP SQL Engine이 처리할 수 있어서 버퍼를 건너뛰지 않아요. DIVISION과 ROUND는 건너뛰어요.",
    "DIV, MOD에서 b가 0이면 예외가 나요."
  ],
  chk: [
    "ROUND의 정확한 반올림 방식과 결과 타입 규칙은 원문 표에서 다시 확인해요."
  ]
},
"SQL 문자열 함수 (CONCAT, SUBSTRING, REPLACE_REGEXPR ...)": {
  lvl: "심화", pre: [],
  g: [
    ["잇기·자르기", [
      ["CONCAT( a, b )", "a와 b를 이어요 (뒤 공백 무시)", "concat( carrid, connid )"],
      ["CONCAT_WITH_SPACE( a, b, n )", "사이에 공백 n개를 넣어 이어요", "concat_with_space( a, b, 1 )"],
      ["LEFT( s, len ), RIGHT( s, len )", "왼쪽·오른쪽 len 글자", "left( carrname, 3 )"],
      ["SUBSTRING( s, pos, len )", "pos부터 len 글자 (pos는 1부터)", "substring( url, 1, 10 )"],
      ["LENGTH( s )", "뒤 공백을 뺀 글자 수", "length( carrname )"]
    ]],
    ["찾기·바꾸기", [
      ["INSTR( s, sub )", "sub가 처음 나오는 위치 (없으면 0)", "instr( url, '.' )"],
      ["LOCATE( s, sub[, start[, occ]] )", "start부터 occ번째로 나오는 위치", ""],
      ["REPLACE( s, old, new )", "old를 모두 new로", "replace( carrname, ' ', '_' )"],
      ["LOWER, UPPER, INITCAP", "소문자, 대문자, 단어 첫 글자만 대문자(7.56)", "initcap( cityfrom )"]
    ]],
    ["채우기·다듬기", [
      ["LPAD( s, len, src ), RPAD( s, len, src )", "길이 len이 되게 왼쪽·오른쪽을 src로 채워요", "lpad( connid, 6, '0' )"],
      ["LTRIM( s, char ), RTRIM( s, char )", "앞·뒤의 char 글자를 지워요", "ltrim( connid, '0' )"]
    ]]
  ],
  n: [
    "CONCAT, CONCAT_WITH_SPACE, LEFT, LENGTH, LOWER, RIGHT, UPPER, SUBSTRING은 ABAP SQL Engine이 처리해요.",
    "인수 타입 제한(CHAR, SSTRING, NUMC ...)과 결과 길이 규칙은 함수마다 달라요.",
    "나머지 옵션과 주의는 [[SQL 문자열 함수 (CONCAT, SUBSTRING, REPLACE_REGEXPR ...), 세부]]에 모아 뒀어요."
  ],
  chk: [
    "정규식 함수의 선택 파라미터(occurrence, case_sensitive, group 등) 전체 목록은 원문에서 확인해요."
  ]
},
"COALESCE (SQL)": {
  lvl: "기본", pre: [],
  g: [
    ["규칙", [
      ["인수 개수", "2개 이상 255개 이하", "coalesce( a, b, c )"],
      ["결과", "왼쪽부터 처음으로 NULL이 아닌 값. 모두 NULL이면 NULL", ""],
      ["타입", "인수 타입이 서로 맞아야 하고, 결과는 값 범위가 가장 큰 타입", ""]
    ]]
  ],
  n: [
    "ABAP SQL Engine은 SELECT 목록의 COALESCE만 처리해요."
  ]
},
"UUID( ) (SQL)": {
  lvl: "심화", pre: [],
  g: [
    ["규칙", [
      ["UUID( )", "인수 없음. 줄마다 다른 RAW(16) 값", "uuid( ) AS id"]
    ]]
  ],
  n: [
    "INSERT ... FROM ( SELECT uuid( ), ... )처럼 서브쿼리로 키를 만들 때 쓸 수 있어요.",
    "UUID를 쓰면 7.54 엄격 모드로 검사해요."
  ]
},
"SQL 타입 변환 함수 (BINTOHEX, HEXTOBIN, TO_CLOB, TO_BLOB, AS_GEO_JSON)": {
  lvl: "심화", pre: [],
  g: [
    ["함수", [
      ["BINTOHEX( raw )", "RAW 값을 16진 글자(CHAR, 길이 2배)로", "bintohex( raw16 )"],
      ["HEXTOBIN( char )", "16진 글자를 RAW로 (짝수 길이)", "hextobin( char32 )"],
      ["TO_CLOB( s )", "SSTRING 등 글자 값을 STRING(CLOB)으로 (7.55)", ""],
      ["TO_BLOB( raw )", "RAW 값을 RAWSTRING(BLOB)으로 (7.55)", ""],
      ["AS_GEO_JSON( geom )", "GEOM_EWKB 지오메트리를 GeoJSON 글자로 (7.55)", ""]
    ]]
  ],
  chk: [
    "각 함수의 인수 타입·길이 제한은 원문 표에서 확인해요."
  ],
  src: [
    "abensql_geo_conv_func.htm"
  ]
},
"UNIT_CONVERSION, CURRENCY_CONVERSION (SQL)": {
  lvl: "심화", pre: [],
  g: [
    ["UNIT_CONVERSION 파라미터", [
      ["quantity", "바꿀 수량 (QUAN, DEC 등)", "quantity = menge"],
      ["source_unit, target_unit", "원래·대상 단위 (UNIT)", "target_unit = 'KG'"],
      ["client", "Customizing 클라이언트 (보통 생략)", ""],
      ["error_handling / on_error", "오류일 때 동작", ""]
    ], ["파라미터", "뜻", "예"]],
    ["CURRENCY_CONVERSION 파라미터", [
      ["amount", "바꿀 금액", "amount = price"],
      ["source_currency, target_currency", "원래·대상 통화 (CUKY)", "target_currency = 'EUR'"],
      ["exchange_rate_date", "환율 날짜", "exchange_rate_date = fldate"],
      ["exchange_rate_type", "환율 유형 (기본 'M')", ""],
      ["round, decimal_shift, decimal_shift_back", "반올림, 통화 소수 자리 맞춤", ""],
      ["client, on_error", "클라이언트, 오류 처리 (실패·NULL·원래 값)", ""]
    ], ["파라미터", "뜻", "예"]]
  ],
  n: [
    "UNIT_CONVERSION은 7.56부터예요.",
    "on_error 값은 클래스 SQL_CURRENCY_CONVERSION, SQL_UNIT_CONVERSION 같은 상수로 줘요."
  ],
  chk: [
    "on_error 상수 클래스 이름과 각 파라미터의 기본값은 서버의 원문 표에서 확인해요."
  ]
},
"SQL 날짜·시각 함수 (DATS_, DATN_, EXTRACT_, ADD_DAYS ...)": {
  lvl: "심화", pre: [],
  g: [
    ["일반 함수 (DATS, DATN, TIMS, TIMN, UTCLONG에 다 써요, 7.56)", [
      ["IS_VALID( x )", "올바른 날짜·시각이면 1", ""],
      ["EXTRACT_YEAR/MONTH/DAY( d )", "연·월·일 숫자", "extract_year( fldate )"],
      ["EXTRACT_HOUR/MINUTE/SECOND( t )", "시·분·초 숫자", ""],
      ["DAYNAME( d ), MONTHNAME( d ), WEEKDAY( d )", "요일 이름, 달 이름(영어), 요일 번호", ""],
      ["DAYS_BETWEEN( d1, d2 )", "d2 - d1 일수", ""],
      ["ADD_DAYS( d, n ), ADD_MONTHS( d, n )", "n일·n달 더하기", ""]
    ]],
    ["타입 전용 함수", [
      ["DATS_IS_VALID( d ), TIMS_IS_VALID( t )", "DATS, TIMS가 올바르면 1", ""],
      ["DATS_DAYS_BETWEEN( d1, d2 )", "DATS 사이 일수", ""],
      ["DATS_ADD_DAYS( d, n ), DATS_ADD_MONTHS( d, n )", "DATS 날짜 더하기", "dats_add_days( fldate, 7 )"],
      ["DATN_DAYS_BETWEEN, DATN_ADD_DAYS, DATN_ADD_MONTHS", "DATN 전용 (7.55)", ""]
    ]]
  ],
  n: [
    "DATS 함수들은 잘못된 날짜를 받으면 DB에 따라 오류가 나거나 NULL이에요. 먼저 IS_VALID로 걸러요."
  ],
  chk: [
    "잘못된 입력일 때의 결과(NULL, 예외, 0)는 함수마다 달라요. 원문 표에서 확인해요."
  ],
  src: [
    "abensql_time_func.htm"
  ]
},
"SQL 타임스탬프·시간대 함수 (UTCL_, TSTMP_, ABAP_USER_TIMEZONE)": {
  lvl: "심화", pre: [],
  g: [
    ["UTCLONG", [
      ["UTCL_CURRENT( )", "지금 UTC 타임스탬프 (UTCLONG)", ""],
      ["UTCL_ADD_SECONDS( u, s )", "초 더하기", ""],
      ["UTCL_SECONDS_BETWEEN( u1, u2 )", "두 시각 사이 초", ""]
    ]],
    ["TIMESTAMP (DEC 15)", [
      ["TSTMP_IS_VALID( ts )", "올바르면 1", ""],
      ["TSTMP_CURRENT_UTCTIMESTAMP( )", "지금 UTC 타임스탬프", ""],
      ["TSTMP_SECONDS_BETWEEN( tstmp1 =, tstmp2 = [, on_error =] )", "두 타임스탬프 사이 초", ""],
      ["TSTMP_ADD_SECONDS( tstmp =, seconds = [, on_error =] )", "초 더하기", ""]
    ]],
    ["시간대", [
      ["ABAP_SYSTEM_TIMEZONE( [client =][, on_error =] )", "시스템 시간대 (TTZCU)", ""],
      ["ABAP_USER_TIMEZONE( [user =][, client =][, on_error =] )", "사용자 시간대 (USR02)", ""]
    ]]
  ],
  n: [
    "on_error는 SQL_TSTMP_ADD_SECONDS 같은 클래스의 상수로 줘요(fail, set_to_null 등)."
  ],
  chk: [
    "on_error 상수 클래스 이름은 함수마다 달라요. 원문에서 확인해요."
  ],
  src: [
    "abensql_timezone_func.htm"
  ]
},
"SQL 날짜·시간 변환 함수 (TSTMP_TO_DATS, DATS_TO_DATN ...)": {
  lvl: "심화", pre: [],
  g: [
    ["함수", [
      ["TSTMP_TO_DATS( tstmp =, tzone = ... )", "타임스탬프 → 그 시간대의 날짜", ""],
      ["TSTMP_TO_TIMS( tstmp =, tzone = ... )", "타임스탬프 → 그 시간대의 시각", ""],
      ["TSTMP_TO_DST( tstmp =, tzone = ... )", "그 시각이 서머타임이면 'X'", ""],
      ["DATS_TIMS_TO_TSTMP( date =, time =, tzone = ... )", "날짜+시각+시간대 → 타임스탬프", ""],
      ["TSTMPL_TO_UTCL / TSTMPL_FROM_UTCL", "긴 타임스탬프(DEC 21,7) ↔ UTCLONG", ""],
      ["DATS_TO_DATN / DATS_FROM_DATN", "DATS ↔ DATN", ""]
    ]]
  ],
  n: [
    "선택 파라미터: client(시간대 Customizing 클라이언트), on_error(오류 처리), on_initial(초깃값 처리), on_null(NULL 처리).",
    "새 타입 쪽 함수(…_TO_DATN, …_TO_UTCL 등)는 7.55부터예요.",
    "나머지 옵션과 주의는 [[SQL 날짜·시간 변환 함수 (TSTMP_TO_DATS, DATS_TO_DATN ...), 세부]]에 모아 뒀어요."
  ]
},
"SQL 집계 함수 목록 (MEDIAN, STDDEV, STRING_AGG ...)": {
  lvl: "심화", pre: ["SELECT, 집계 함수"],
  g: [
    ["함수", [
      ["AVG( [DISTINCT] col [AS dtype] )", "평균. AS로 결과 타입 지정 (DEC( l, d ), CURR, QUAN, D16N, D34N, FLTP)", "AVG( price AS DEC( 15, 2 ) )"],
      ["SUM, MIN, MAX( [DISTINCT] sql_exp )", "합계, 최솟값, 최댓값", ""],
      ["COUNT( * ), COUNT( [DISTINCT] sql_exp )", "줄 수, NULL이 아닌 값 수", ""],
      ["MEDIAN( sql_exp )", "중앙값 (7.55)", ""],
      ["STDDEV, VAR( sql_exp )", "표준편차, 분산 (7.55)", ""],
      ["CORR, CORR_SPEARMAN( e1, e2 )", "상관계수 (7.55)", ""]
    ], ["함수", "뜻", "예"]]
  ],
  n: [
    "AVG AS: col은 INT1~INT8, DEC, CURR, QUAN, FLTP여야 해요. 대상 타입은 원본 값 범위를 모두 담아야 하고(INT4면 정수 10자리 이상), FLTP는 FLTP에만 써요. 정확히 못 나타내면 반올림해요.",
    "집계 식은 SELECT 목록과 HAVING에만 써요. 인수로 AVG와 GROUPING은 컬럼만, 나머지는 SQL 식도 돼요.",
    "결과가 대상 변수보다 크면 예외가 나요. 기본 설명은 [[SELECT, 집계 함수]]를 봐요.",
    "나머지 옵션과 주의는 [[SQL 집계 함수 목록 (MEDIAN, STDDEV, STRING_AGG ...), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abapselect_avg_as.htm",
    "abapselect_allow_precision_loss.htm"
  ]
},
"SQL 윈도 식 (OVER, ROW_NUMBER, RANK ...)": {
  lvl: "심화", pre: ["CL_ABAP_DBFEATURES"],
  order: "win_func OVER( [PARTITION BY 식, ...] [ORDER BY col [ASCENDING|DESCENDING], ... [ROWS BETWEEN 시작 AND 끝]] )",
  g: [
    ["OVER 안의 옵션", [
      ["PARTITION BY 식, ...", "식 값이 같은 줄끼리 한 창. 생략하면 결과 전체가 한 창", "PARTITION BY carrid"],
      ["ORDER BY col [ASC|DESC]", "창 안의 순서와 범위(frame). 순위 함수에 필요", "ORDER BY fldate"],
      ["ROWS BETWEEN a AND b", "창 범위: UNBOUNDED PRECEDING, n PRECEDING, CURRENT ROW, n FOLLOWING, UNBOUNDED FOLLOWING (7.55)", "ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW"]
    ]],
    ["윈도 함수", [
      ["AVG, SUM, MIN, MAX, COUNT, MEDIAN, STDDEV, VAR, CORR ...", "창 안의 집계 (DISTINCT 없음)", "SUM( seatsocc ) OVER( ... )"],
      ["ROW_NUMBER( )", "창 안의 줄 번호 1, 2, 3 ...", ""],
      ["RANK( ), DENSE_RANK( )", "순위. 같은 값이면 같은 순위 (RANK는 다음 번호를 건너뜀)", ""],
      ["NTILE( n )", "창을 n개 묶음으로 나눈 번호 (7.55)", ""],
      ["LEAD / LAG( e[, diff[, default]] )", "diff줄 뒤·앞의 값 (7.54)", "LAG( seatsocc )"],
      ["FIRST_VALUE / LAST_VALUE( col )", "창의 첫·마지막 값 (7.55)", ""]
    ]]
  ],
  n: [
    "윈도 식은 SELECT 목록에서만 써요. 집계 식을 윈도 함수의 인수로 넣을 수 있어요(GROUP BY와 같이).",
    "DB가 지원해야 해요. [[CL_ABAP_DBFEATURES]]의 WINDOWING으로 확인해요."
  ],
  src: [
    "abensql_win_func.htm"
  ]
},
"ABAP SQL: 조건 (sql_cond)": {
  lvl: "기본", pre: [],
  p: ["관계식은 두 종류예요. '문장용' 관계식은 WHERE·HAVING·ON과 UPDATE·DELETE의 WHERE에 쓰고, 가장 많은 연산자(서브쿼리, IN range_tab, 동적 조건 포함)를 지원해요. 오른쪽에는 기본 피연산자, CAST, 내장 함수만 와요.", "'식용' 관계식은 CTE 연관의 ON, 경로 식 필터, 복합 CASE의 WHEN, 계층 함수의 START WHERE 등에 써요. 비교, BETWEEN, LIKE, IS NULL, IS INITIAL만 되지만 오른쪽에도 괄호로 감싼 SQL 식을 쓸 수 있어요.", "AND, OR, NOT은 일반 논리식과 같아요. 단 NOT을 바로 이어 두 번 쓸 수 없어요. AND로 묶은 두 식의 계산 순서는 정해져 있지 않아요.", "NULL이 끼면 결과가 '알 수 없음'일 수 있어요: 알 수 없음 AND 거짓 = 거짓, 알 수 없음 OR 참 = 참, 그 밖의 조합은 알 수 없음, NOT 알 수 없음 = 알 수 없음. WHERE는 참인 줄만 골라요."],
  g: [
    ["문장용 관계식", [
      ["a = | <> | < | > | <= | >= b", "비교 (EQ, NE, LT, GT, LE, GE도 돼요)", "SQL 조건: 비교 연산자, ALL / ANY / SOME"],
      ["a op [ALL|ANY|SOME] ( SELECT ... )", "서브쿼리와 비교", ""],
      ["a [NOT] BETWEEN b AND c", "범위", "SQL 조건: BETWEEN, IS NULL, IS INITIAL, EXISTS"],
      ["a [NOT] LIKE p [ESCAPE e]", "패턴", "SQL 조건: LIKE ... ESCAPE"],
      ["a IS [NOT] NULL / INITIAL", "NULL, 초깃값", ""],
      ["EXISTS ( SELECT ... )", "서브쿼리 결과가 있어요.", ""]
    ], ["모양", "뜻", "자세히"]]
  ],
  n: [
    "비교할 수 있는 타입 조합은 정해져 있어요(숫자끼리, 글자끼리, 같은 날짜 타입끼리 등). 맞지 않으면 7.40 SP08 엄격 모드부터 문법 오류예요. 결과는 DB마다 다를 수 있어요.",
    "NOT col > x 보다 col <= x 처럼 바로 쓰는 편이 읽기 쉬워요.",
    "나머지 옵션과 주의는 [[ABAP SQL: 조건 (sql_cond), 세부]]에 모아 뒀어요."
  ],
  chk: [
    "비교 가능 타입 표(x, y 표시)의 자세한 조건은 원문 표를 확인해요."
  ],
  src: [
    "abenabap_sql_stmt_logexp.htm",
    "abenabap_sql_expr_logexp.htm",
    "abenwhere_logexp_andornot.htm",
    "abenwhere_logexp_compare_types.htm"
  ]
},
"SQL 조건: 비교 연산자, ALL / ANY / SOME": {
  lvl: "기본", pre: [],
  g: [
    ["연산자", [
      ["=, EQ / <>, NE", "같음 / 다름", "carrid = 'LH'"],
      ["<, LT / >, GT", "작음 / 큼", ""],
      ["<=, LE / >=, GE", "작거나 같음 / 크거나 같음", ""],
      ["op ( SELECT ... ) (한 줄)", "스칼라 서브쿼리 결과와 비교. 여러 줄이면 잡을 수 없는 오류", "= ( SELECT MAX( ... ) ... )"],
      ["op ALL ( SELECT ... )", "모든 줄과 비교해 참이어야 참. 결과가 없으면 참", "> ALL ( ... )"],
      ["op ANY | SOME ( SELECT ... )", "하나라도 참이면 참. = ANY는 IN과 같아요", "= ANY ( ... )"]
    ]]
  ],
  n: [
    "왼쪽: 집계·윈도 식을 뺀 SQL 식(HAVING에서는 집계 식도). 오른쪽: 기본 피연산자, 내장 함수, CAST(HAVING에서는 집계 식도). 오른쪽 컬럼은 data_source~col처럼 써요.",
    "ABAP 값(리터럴, 호스트 변수)은 왼쪽 타입으로 값을 잃지 않고 바뀔 수 있어야 해요."
  ],
  src: [
    "abenwhere_logexp_all_any_some.htm"
  ]
},
"SQL 조건: LIKE ... ESCAPE": {
  lvl: "기본", pre: [],
  g: [
    ["규칙", [
      ["%", "아무 글자열 (빈 것 포함)", "'L%'"],
      ["_", "아무 한 글자", "'L_'"],
      ["ESCAPE esc", "esc 뒤의 %, _, esc는 글자 그대로", "LIKE '100#%' ESCAPE '#'"],
      ["왼쪽 타입", "CHAR, NUMC, CLNT, LANG, DATS, TIMS, ACCP, CUKY, UNIT, SSTRING", ""],
      ["오른쪽", "리터럴이나 호스트 변수 (c, string). 왼쪽 길이의 2배, 최대 1333글자", ""]
    ]]
  ],
  n: [
    "대소문자를 구분해요. 무시하려면 upper( col ) LIKE 'ABC%'처럼 써요.",
    "패턴의 뒤 공백은 무시돼요. 패턴이 %하나뿐이면 모든 줄(빈 값 포함)이 맞아요.",
    "ESCAPE 문자는 한 글자여야 해요."
  ]
},
"SQL 조건: BETWEEN, IS NULL, IS INITIAL, EXISTS": {
  lvl: "기본", pre: [],
  g: [
    ["관계식", [
      ["a [NOT] BETWEEN b AND c", "b <= a <= c (양 끝 포함). 오른쪽에 컬럼을 쓰려면 숫자 타입이어야 해요", "fldate BETWEEN @d1 AND @d2"],
      ["a IS [NOT] NULL", "NULL 검사. STRING, RAWSTRING, GEOM_EWKB도 돼요", "p~connid IS NULL"],
      ["a IS [NOT] INITIAL", "Dictionary 타입의 초깃값인지 (7.53, 동적 조건에서도 됨)", "deptime IS INITIAL"],
      ["EXISTS ( SELECT ... )", "서브쿼리 결과가 한 줄 이상이면 참. SELECT 목록은 상관없어서 리터럴 하나를 써요", "EXISTS ( SELECT 'X' FROM ... )"]
    ]]
  ],
  n: [
    "IS INITIAL과 IS NULL은 달라요. NULL은 값이 없는 것, INITIAL은 0이나 공백 같은 초깃값이에요.",
    "외부 조인 뒤 오른쪽 테이블이 없는 줄을 고를 때는 IS NULL을 써요."
  ],
  src: [
    "abenwhere_logexp_null.htm",
    "abenwhere_logexp_initial.htm",
    "abenwhere_logexp_exists.htm"
  ]
},
"SQL 조건: IN (값 목록, 서브쿼리, 튜플)": {
  lvl: "기본", pre: [],
  g: [
    ["모양", [
      ["a [NOT] IN ( v1, v2, ... )", "값 목록(리터럴, 호스트 변수). 하나만 써도 돼요", "carrid IN ( 'LH', 'UA' )"],
      ["a [NOT] IN ( SELECT ... )", "스칼라 서브쿼리 결과 중 하나", "carrid IN ( SELECT carrid FROM ... )"],
      ["( a, b ) IN ( ( v1, v2 ), ( v3, v4 ) )", "튜플 목록 (7.54). 왼쪽 2개 이상, NOT은 아직 안 돼요", ""],
      ["( a, b ) IN ( SELECT x, y ... )", "튜플과 서브쿼리", ""]
    ]]
  ],
  n: [
    "괄호 안쪽에 공백을 넣어요.",
    "버퍼 테이블에서 값 목록 IN은 왼쪽이 컬럼, 오른쪽이 호스트 변수·식일 때만 버퍼를 써요."
  ],
  src: [
    "abenwhere_logexp_operand_in.htm",
    "abenwhere_logexp_list_in.htm"
  ]
},
"SQL 조건: IN @range_tab (셀렉션 테이블)": {
  lvl: "기본", pre: [],
  g: [
    ["규칙", [
      ["range_tab", "SIGN, OPTION, LOW, HIGH 줄 타입의 인터널 테이블 (셀렉션 테이블 포함)", "IN @so_carr"],
      ["빈 테이블", "조건이 항상 참 (모든 줄)", ""],
      ["OPTION CP, NP", "LIKE로 바뀌어요. * → %, + → _, 이스케이프 문자는 #", "CP 'L*' → LIKE 'L%'"],
      ["NOT IN @range_tab", "범위 조건의 반대", ""]
    ]]
  ],
  n: [
    "범위 테이블이 너무 크면 SQL 문장이 길어져 DB 한계를 넘을 수 있어요(런타임 오류). 아주 큰 값 목록은 FOR ALL ENTRIES나 FROM @itab 조인을 생각해요.",
    "범위 테이블이 비면 전체를 읽는다는 점을 꼭 기억해요."
  ]
},
"SQL 조건: 동적 조건 (cond_syntax)": {
  lvl: "기본", pre: [],
  g: [
    ["규칙", [
      ["(cond_syntax)", "글자형 변수나 글자형 줄의 표준 테이블. 대소문자 구분 없어요.", "WHERE (gv_where)"],
      ["빈 값", "참", ""],
      ["조합", "다른 조건과 AND, OR, NOT으로 묶을 수 있어요", "WHERE carrid = 'LH' AND (gv_more)"],
      ["오류", "CX_SY_DYNAMIC_OSQL_ERROR (SYNTAX, SEMANTICS)", ""]
    ]]
  ],
  n: [
    "호스트 식 @( )은 동적 조건 안에서 쓸 수 없어요. 호스트 변수는 @이름으로 쓸 수 있어요.",
    "SELECT 반복 안에서 변수를 바꿔도 이미 시작된 쿼리에는 영향이 없어요(쿼리마다 한 번 계산).",
    "보안: 사용자 입력을 그대로 붙이면 SQL 주입 위험이 있어요. 값은 호스트 변수로 넘기거나 CL_ABAP_DYN_PRG, escape( ... format = cl_abap_format=>e_sql_lit )로 검사해요."
  ]
},
"SQL 서브쿼리 (subquery_clauses)": {
  lvl: "기본", pre: [],
  order: "SELECT 목록 FROM 소스 [WHERE] [GROUP BY] [HAVING] [ORDER BY ... [UP TO n ROWS [OFFSET o]]] [%_HINTS] (또는 FROM 소스 FIELDS 목록 ...)",
  g: [
    ["쓰는 곳", [
      ["a op [ALL|ANY|SOME] ( SELECT ... )", "스칼라 서브쿼리와 비교", ""],
      ["[NOT] EXISTS ( SELECT ... )", "결과가 있는지", ""],
      ["a [NOT] IN ( SELECT ... )", "스칼라 서브쿼리 결과 중 하나", ""],
      ["( a, b ) IN ( SELECT ... )", "튜플 서브쿼리", ""],
      ["INSERT/MODIFY ... FROM ( SELECT ... )", "쓰기 원본 (조건이 아닌 곳)", "INSERT, MODIFY dbtab FROM ( SELECT ... )"]
    ]]
  ],
  n: [
    "서브쿼리의 FROM에 USING(클라이언트 바꾸기)을 쓸 수 없어요. 바깥 문장의 클라이언트 처리를 따라요.",
    "중첩 서브쿼리에서 컬럼 이름은 안쪽부터 찾아요. 안쪽에 같은 이름이 있으면 바깥 것을 가려요.",
    "한 문장의 SELECT는 50개를 넘으면 안 돼요(정적이면 문법 오류).",
    "UNION, INTERSECT, EXCEPT로 여러 서브쿼리를 묶을 수 있어요. ORDER BY·UP TO는 DB가 지원해야 해요(LIMIT_IN_SUBSELECT_OR_CTE)."
  ]
},
"SQL 경로 식 (\\_assoc)": {
  lvl: "심화", pre: [],
  g: [
    ["경로 식의 속성 [ ... ]", [
      ["카디널리티 (낱말)", "ONE TO ONE, ONE TO MANY, MANY TO ONE, EXACT ONE TO ... 등 (7.58, 권장)", "\\_spfli[ MANY TO ONE ]"],
      ["카디널리티 (숫자)", "(1), (*) 처럼 대상 카디널리티만", "\\_spfli[ (*) ]"],
      ["INNER | LEFT OUTER | RIGHT OUTER", "조인 종류. 카디널리티보다 먼저 써요", "\\_spfli[ INNER ]"],
      ["[WHERE] sql_cond", "필터 조건 (식용 관계식)", "\\_spfli[ WHERE cityfrom = 'BERLIN' ]"],
      ["( 파라미터 = 값 )", "대상 엔티티의 입력 파라미터", ""]
    ], ["속성", "뜻", "예"]]
  ],
  n: [
    "루트는 같은 SELECT의 CDS 엔티티가 노출한 연관이거나, WITH ... WITH ASSOCIATIONS로 노출한 CTE 연관이어야 해요.",
    "FROM 절에서 카디널리티가 1보다 큰 경로를 쓰면 SELECT 목록에도 같은 경로를 써야 해요.",
    "INTO CORRESPONDING이나 @DATA( )를 쓰면 경로 식 컬럼에 AS 별칭을 붙여야 해요.",
    "ORDER BY PRIMARY KEY와 같이 쓸 수 없고, 클라이언트 컬럼을 ON 조건에 쓰는 연관, 대체 객체가 있는 대상은 안 돼요."
  ],
  src: [
    "abenabap_sql_path_filter.htm",
    "abenabap_sql_path_restrictions.htm"
  ]
},
"SQL 파라미터 전달 (CDS 입력 파라미터)": {
  lvl: "심화", pre: [],
  g: [
    ["규칙", [
      ["( p1 = a1, p2 = a2 )", "리터럴, 호스트 변수(@), 호스트 식을 넘겨요", "( pa_date = @sy-datum )"],
      ["@Environment.systemField #SYSTEM_...", "생략하면 시스템 값(날짜, 시각, 언어, 사용자)을 자동으로 넘겨요", ""],
      ["@Environment.systemField #CLIENT", "넘기면 안 돼요. 지금 클라이언트(또는 USING CLIENT 값)를 자동으로 넘겨요", ""]
    ]]
  ],
  n: [
    "FROM 절의 CDS 엔티티 뒤와 경로 식의 연관 뒤에 써요.",
    "넘기는 값은 파라미터 타입으로 값을 잃지 않고 바뀔 수 있어야 해요."
  ]
}
});
