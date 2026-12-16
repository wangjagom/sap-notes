// ===== 원본 전체 묶음 4: DB 접근(ABAP SQL)·파일 (1) ABAP SQL 기본, 클라이언트, 버퍼, 엄격 모드, 시스템 클래스 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["ABAP-Managed Database Objects","abenabap_managed_db_objects.htm","sql",0,"ABAP 쪽 도구(ABAP Dictionary, ABAP CDS, AMDP)로 만들고 관리하는 DB 객체예요. Transparent Table, DDIC View, CDS 엔티티, AMDP 프로시저가 여기에 들어가요. ABAP SQL, AMDP, Native SQL 세 가지로 접근할 수 있는데 ABAP SQL이 기본이에요.","\" 기본: ABAP SQL로 접근해요\nSELECT carrid, carrname\n  FROM scarr\n  INTO TABLE @DATA(gt_carr).\n\n\" AMDP 프로시저는 메서드 호출로 불러요\nlcl_amdp=>get_flights( EXPORTING iv_carrid = 'LH'\n                       IMPORTING et_flight = DATA(gt_flight) ).",""],
["ABAP SQL 개요","abenabap_sql.htm","sql",0,"ABAP 문장으로 쓰는 SQL이에요. DB 종류에 맞는 SQL로 바꿔 보내고, 클라이언트 조건이나 CDS 접근 제어 같은 ABAP 전용 부분을 끼워 넣어요.","DATA gv_carrid TYPE s_carr_id VALUE 'LH'.\nDATA gv_connid TYPE s_conn_id VALUE '0400'.\n\nSELECT FROM sflight\n  FIELDS carrid, connid, fldate, seatsocc\n  WHERE carrid = @gv_carrid\n  INTO TABLE @DATA(gt_flight).\n\nUPDATE zflight_copy SET seatsocc = seatsocc + 1   \" zflight_copy는 예시 Z 테이블이에요\n  WHERE carrid = @gv_carrid AND connid = @gv_connid.",""],
["ABAP SQL: 클라이언트 처리 (USING CLIENT, CLIENTS)","abenabap_sql_client_handling.htm","sql",0,"ABAP SQL은 클라이언트 컬럼(MANDT)을 알아서 처리해요(implicit client handling). 읽을 때는 지금 클라이언트 조건을 몰래 붙이고, 쓸 때는 클라이언트 값을 지금 클라이언트로 채워요. 다른 클라이언트를 다뤄야 할 때만 USING CLIENT / USING [ALL] CLIENTS [IN]으로 바꿔요.","\" 클라이언트 100의 데이터 읽기\nSELECT carrid, carrname\n  FROM scarr USING CLIENT '100'\n  INTO TABLE @DATA(gt_carr).\n\n\" 범위 테이블에 든 클라이언트 모두\nSELECT carrid FROM scarr\n  USING CLIENTS IN @lr_client\n  INTO TABLE @DATA(gt_any).",""],
["ABAP SQL: NULL 값","abenabap_sql_null_values.htm","sql",0,"NULL은 DB가 '값이 정해지지 않음'을 나타내는 특별한 값이에요. ABAP 변수에는 NULL이 없어서, 결과를 변수에 넣을 때 타입의 초깃값으로 바뀌어요. 외부 조인, 집계 함수, SQL 식에서 생길 수 있어요.","SELECT c~carrid, p~connid\n  FROM scarr AS c\n  LEFT OUTER JOIN spfli AS p ON p~carrid = c~carrid\n  WHERE p~connid IS NULL          \" 노선이 없는 항공사\n  INTO TABLE @DATA(gt_no_conn).\n\nSELECT carrid, coalesce( currcode, 'EUR' ) AS curr\n  FROM scarr INTO TABLE @DATA(gt_curr).",""],
["ABAP SQL Engine","abenabap_sql_engine.htm","sql",0,"DB가 아니라 애플리케이션 서버 메모리에서 SQL을 처리하는 부분이에요. 테이블 버퍼에 있는 데이터와 SELECT ... FROM @itab로 읽는 인터널 테이블을 처리해요. 지원하지 않는 문법을 쓰면 버퍼를 건너뛰거나 인터널 테이블을 DB로 보내요.","\" 인터널 테이블을 SQL로 읽기 (ABAP SQL Engine이 처리)\nSELECT carrid, connid, upper( cityfrom ) AS city\n  FROM @gt_spfli AS s\n  WHERE carrid = 'LH'\n  INTO TABLE @DATA(gt_lh).",""],
["테이블 버퍼링 (Table Buffering)","abensap_puffering.htm","sql",0,"자주 읽고 거의 안 바뀌는 테이블을 애플리케이션 서버의 공유 메모리(테이블 버퍼)에 담아 두는 기능이에요. ABAP SQL로 읽을 때 버퍼에 있으면 DB에 가지 않아서 50~500배 빨라질 수 있어요. 버퍼링 여부와 종류는 테이블(또는 View)의 기술 설정에서 정해요.","\" scarr처럼 버퍼링된 테이블: 키 전체를 = 로 주면 버퍼에서 읽어요\nSELECT SINGLE carrname\n  FROM scarr\n  WHERE carrid = @gv_carrid\n  INTO @DATA(gv_name).",""],
["SELECT, BYPASSING BUFFER","abapselect_bypassing_buffer.htm","sql",0,"버퍼링된 테이블이라도 버퍼를 보지 않고 DB에서 바로 읽어요. 방금 바뀐 최신 값을 꼭 봐야 할 때 써요.","SELECT carrid, carrname\n  FROM scarr\n  INTO TABLE @DATA(gt_carr)\n  BYPASSING BUFFER.",""],
["SELECT, PRIVILEGED ACCESS","abapselect_privileged_access.htm","sql",0,"이 SELECT에서 읽는 모든 CDS 엔티티의 CDS 접근 제어(CDS role 조건)를 끄는 옵션이에요. 다른 ABAP 옵션보다 앞에 써요. 7.58에서 새로 생겨서 쓰면 엄격 모드로 검사해요.","SELECT FROM demo_cds_view\n  FIELDS *\n  INTO TABLE @DATA(gt_all)\n  PRIVILEGED ACCESS.",""],
["ABAP SQL: CONNECTION (DB 연결 지정)","abapselect_connection.htm","sql",0,"ABAP SQL 문장을 표준 연결 대신 다른 DB 연결(보조 연결이나 서비스 연결)에서 실행해요. SELECT, OPEN CURSOR와 INSERT, UPDATE, MODIFY, DELETE에 쓸 수 있어요.","\" DBCON에 등록된 보조 연결\nSELECT carrid, carrname\n  FROM scarr\n  INTO TABLE @DATA(gt_carr)\n  CONNECTION ('ZSEC_DB').\n\n\" 표준 DB에 대한 서비스 연결 (별도 DB LUW)\nINSERT zlog FROM @gs_log CONNECTION ('R/3*LOG').\nCOMMIT CONNECTION ('R/3*LOG').",""],
["ABAP SQL 엄격 모드 (Strict Mode)","abenabap_sql_strict_modes.htm","sql",0,"새 릴리스의 ABAP SQL 기능을 하나라도 쓰면 그 문장 전체를 더 엄격하게 검사하는 규칙이에요. 예를 들어 @ 호스트 변수를 쓰면 7.40 SP05 엄격 모드가 되어, 모든 호스트 변수에 @를 붙이고 목록을 쉼표로 나눠야 해요. 경고였던 것이 오류가 돼요.","\" @를 하나라도 쓰면 엄격 모드: 모든 변수에 @, 쉼표 목록\nSELECT carrid, connid          \" 쉼표 필수\n  FROM spfli\n  WHERE carrid = @gv_carrid    \" @ 필수\n  INTO TABLE @DATA(gt_conn).   \" INTO는 맨 끝 (7.40 SP08)",""],
["ABAP SQL: 작업 영역 규칙","abenabap_sql_wa.htm","sql",0,"SELECT·FETCH(CORRESPONDING FIELDS 없이)와 INSERT·UPDATE·MODIFY·DELETE에 쓰는 작업 영역(wa)과 인터널 테이블 줄 타입이 지켜야 할 규칙이에요. 깊은(deep) 타입이 아니어야 하고, DB 구조보다 짧으면 안 되며, 조각(fragment) 모양이 맞아야 해요.","\" DB 테이블과 같은 타입으로 선언하면 규칙을 항상 지켜요\nDATA gs_carr TYPE scarr.\ngs_carr = VALUE #( carrid = 'ZZ' carrname = 'Demo Air' currcode = 'EUR' ).\nINSERT scarr FROM @gs_carr.",""],
["ABAP SQL: 예외 (CX_SY_OPEN_SQL_DB 등)","abenabap_sql_exceptions.htm","sql",0,"ABAP SQL 문장에서 날 수 있는 예외 클래스예요. DB 오류는 CX_SY_OPEN_SQL_DB, 동적 SQL 문법·의미 오류는 CX_SY_DYNAMIC_OSQL_ERROR의 하위 클래스, DB가 지원하지 않는 기능은 CX_SY_SQL_UNSUPPORTED_FEATURE로 잡아요.","TRY.\n    INSERT scarr FROM @gs_carr.\n  CATCH cx_sy_open_sql_db INTO DATA(gx_db).\n    MESSAGE gx_db->get_text( ) TYPE 'I'.\nENDTRY.\n\nTRY.\n    SELECT (gv_fields) FROM (gv_table)\n      INTO TABLE @gt_any.\n  CATCH cx_sy_dynamic_osql_error INTO DATA(gx_dyn).\nENDTRY.",""],
["%_HINTS (DB 힌트)","abenabap_sql_db_hints.htm","sql",0,"DB 옵티마이저에 넘기는 힌트를 ABAP SQL 문장 끝에 붙여요. 힌트 앞에 어떤 DB용인지(HDB, ORACLE, MSSQLNT ...)를 써요. 테이블 버퍼에서 읽으면 힌트는 무시돼요.","SELECT carrid, connid\n  FROM spfli\n  WHERE cityfrom = @gv_city\n  INTO TABLE @DATA(gt_conn)\n  %_HINTS HDB 'NO_CS_JOIN'.",""],
["SELECT, EXTENDED RESULT","abapselect_extended_result.htm","sql",0,"INTO 절에 CL_OSQL_EXTENDED_RESULT 객체를 주면 쿼리의 추가 정보(확장 결과)를 받아요. 지금은 SAP HANA Cached View의 캐시에서 읽었는지 확인하는 데 써요.","DATA(lo_ext) = NEW cl_osql_extended_result( iv_cached_view = abap_true ).\n\nSELECT carrid, COUNT( * ) AS cnt\n  FROM sflight\n  GROUP BY carrid\n  INTO TABLE @DATA(gt_cnt)\n  EXTENDED RESULT @lo_ext.",""],
["CL_OSQL_REPLACE","abencl_osql_replace.htm","sql",0,"ABAP Unit 테스트 중에 ABAP SQL이 읽고 쓰는 테이블을 다른 테이블(테스트용 복사본)로 바꿔 주는 시스템 클래스예요. 테스트 클래스 안에서만 쓸 수 있어요.","\" 테스트 클래스 안에서\ncl_osql_replace=>activate_replacement(\n  replacement_table = VALUE #( ( source = 'SCARR' target = 'ZSCARR_TEST' ) ) ).\n\n\" 이제 SELECT ... FROM scarr 는 zscarr_test를 읽어요\n\ncl_osql_replace=>activate_replacement( ).   \" 빈 표 = 바꾸기 끝",""],
["CL_ABAP_DBFEATURES","abencl_abap_dbfeatures.htm","sql",0,"지금 DB(또는 지정한 DB 연결)가 어떤 기능을 지원하는지 USE_FEATURES 메서드로 물어보는 시스템 클래스예요. 그룹핑 셋, 윈도 식, 계층, INDICATORS처럼 DB마다 다른 기능을 쓰기 전에 확인해요.","IF cl_abap_dbfeatures=>use_features(\n     requested_features = VALUE #( ( cl_abap_dbfeatures=>grouping_sets ) ) ).\n  SELECT carrid, connid, SUM( seatsocc ) AS occ\n    FROM sflight\n    GROUP BY GROUPING SETS ( ( carrid ), ( carrid, connid ) )\n    INTO TABLE @DATA(gt_sum).\nENDIF.",""],
["ABAP SQL 성능 규칙","abenabap_sql_perfo.htm","sql",0,"DB 읽기를 빠르게 하는 기본 원칙이에요. 읽는 줄 수와 컬럼을 줄이고, 읽는 횟수를 줄이고(묶음 처리, LOOP 안 SELECT 금지), 버퍼를 쓰고, 인덱스를 타게 써요.","\" 나쁜 예: LOOP 안에서 SELECT\n\" 좋은 예: JOIN 한 번으로\nSELECT f~carrid, f~connid, f~fldate, c~carrname\n  FROM sflight AS f\n  INNER JOIN scarr AS c ON c~carrid = f~carrid\n  WHERE f~fldate >= @sy-datum\n  INTO TABLE @DATA(gt_list).",""]
);

Object.assign(DETAIL, {
"ABAP-Managed Database Objects": {
  lvl: "기본", pre: ["ABAP SQL 개요"],
  p: ["외부 데이터(external data)는 내부 세션 밖에 저장된 데이터예요. 원문은 이것을 세 갈래로 나눠요: DB 접근, 데이터 클러스터([[EXPORT]], [[IMPORT]]), 파일 인터페이스([[OPEN DATASET]]).", "AS ABAP의 모든 데이터는 표준 DB의 ABAP DB 스키마에 있어요. 그 안의 테이블, View, 프로시저는 DB 도구가 아니라 ABAP 도구로 만들어요. Transparent Table은 DB에서도 이름과 PK가 같고, 인덱스도 만들어지지만 필드 순서는 DB와 다를 수 있어요. DDIC View와 CDS View는 DB에서 SQL View(CREATE VIEW)로, AMDP 메서드는 DB 프로시저나 함수로 만들어져요.", "접근 방법은 세 가지예요. ① [[ABAP SQL 개요]]: DB 종류와 거의 상관없고, 클라이언트 처리·버퍼·CDS 접근 제어·테이블 로그를 모두 지원해요. ② AMDP: SAP HANA 전용 SQLScript로 짜요. ③ Native SQL(ADBC, EXEC SQL): DB 고유 SQL을 그대로 보내요. ABAP 쪽 기능(클라이언트 처리, 버퍼 등)은 거의 쓸 수 없어요.", "기본 규칙: ABAP-managed 객체는 ABAP 프로그램이 DB 인터페이스를 통해서만 써야 해요. DB 안에서 직접(SAP HANA View 등에서) 쓰면 릴리스를 올릴 때 이름이나 구조가 바뀌어 깨질 수 있어요. ABAP SQL을 먼저 쓰고, ABAP SQL로 안 되는 HANA 기능이 필요할 때 AMDP를, 그것도 안 될 때만 Native SQL을 써요."],
  g: [
    ["접근 방법 비교 (원문 표 요약)", [
      ["ABAP SQL", "DB 독립, ABAP 타입 변환, 클라이언트 처리, 버퍼, 테이블 로그, CDS 엔티티 모두 지원", "SELECT ... FROM scarr"],
      ["AMDP", "의존 규칙·Data Aging 지원, ABAP 타입 매핑 지원. DB 연결은 제한적, 클라이언트 처리·버퍼 없어요.", "METHOD ... BY DATABASE PROCEDURE"],
      ["ABAP-managed Native SQL", "ADBC, EXEC SQL. 타입 매핑 제한적, 필드 순서·DDL 보호 없어요.", "cl_sql_statement"],
      ["Non-ABAP-managed Native SQL", "DB 도구로 직접 접근. ABAP 쪽 보장 없어요.", "쓰지 말 것"]
    ], ["방법", "특징", "예"]]
  ],
  n: [
    "Native SQL과 AMDP는 클라이언트 컬럼을 자동으로 처리하지 않아요. 클라이언트 조건을 직접 넣어야 해요.",
    "AMDP는 지금 SAP HANA DB에서만 돼요."
  ],
  src: [
    "abenabap_language_external_data.htm",
    "abendb_access.htm",
    "abenabap_managed_db_objects_oview.htm",
    "abenabap_managed_db_objects_access.htm",
    "abenabap_managed_db_objects_asql.htm",
    "abenabap_managed_db_objects_amdp.htm",
    "abenabap_managed_db_objects_nsql.htm",
    "abendatabase_access_recomm.htm"
  ]
},
"ABAP SQL 개요": {
  lvl: "기본", pre: ["SELECT"],
  p: ["ABAP SQL은 SQL의 DML(읽기·쓰기) 부분을 ABAP 문장으로 만든 거예요. DB 종류마다 다른 SQL로 바뀌어 실행돼요. 접근할 수 있는 것은 ABAP Dictionary의 DB 테이블, DDIC View, 추상이 아닌 CDS 엔티티뿐이고, DB 스키마 이름은 쓰지 않아요.", "필드 순서는 ABAP Dictionary 정의 순서를 따라요. DB의 실제 컬럼 순서와 달라도 DB 인터페이스가 맞춰 줘요. 실제로 DB에 넘어간 SQL은 SQL Trace(ST05)로 볼 수 있어요.", "버퍼를 쓰지 않는 ABAP SQL 문장은 하나하나가 DB 접근이에요. 데이터는 DB 서버와 애플리케이션 서버 사이에 묶음(패키지) 단위로 오가요.", "읽기 문장은 [[SELECT]], [[WITH (공통 테이블 식)]], [[OPEN CURSOR]]·[[FETCH]]·[[CLOSE CURSOR]]예요. 쓰기 문장은 [[INSERT dbtab]], [[UPDATE]], [[MODIFY dbtab]], [[DELETE dbtab]]예요. [[COMMIT WORK]]와 [[ROLLBACK WORK]]도 ABAP SQL에 속하지만 LUW에서 다뤄요."],
  g: [
    ["ABAP SQL 문장", [
      ["SELECT, WITH", "읽기. 결과를 변수·인터널 테이블에 넣거나 SELECT 반복을 열어요", "SELECT ... INTO TABLE @lt"],
      ["OPEN CURSOR, FETCH, CLOSE CURSOR", "커서로 나눠 읽기", "FETCH NEXT CURSOR @gv_c INTO TABLE @lt PACKAGE SIZE 1000"],
      ["INSERT, UPDATE, MODIFY, DELETE", "쓰기. 한 줄(wa), 여러 줄(TABLE itab), 조건(SET/WHERE), 서브쿼리", "UPDATE zflight_copy SET ... WHERE ..."],
      ["COMMIT WORK, ROLLBACK WORK", "SAP LUW 끝내기", "COMMIT WORK AND WAIT."]
    ]],
    ["심화", [
      ["표준 연결", "기본으로 표준 연결(standard connection)로 ABAP DB 스키마에 접근해요.", ""]
    ], ["항목", "설명", "예"]]
  ],
  n: [
    "테이블 작업 영역(TABLES)에 기대는 옛 짧은 형태의 ABAP SQL 문장은 Obsolete예요. 늘 @ 호스트 변수와 INTO를 명시해요."
  ],
  src: [
    "abenabap_sql_oview.htm",
    "abenabap_sql_reading.htm",
    "abenabap_sql_writing.htm"
  ]
},
"ABAP SQL: 클라이언트 처리 (USING CLIENT, CLIENTS)": {
  lvl: "심화", pre: [],
  p: ["ABAP 사용자는 로그온한 클라이언트의 데이터만 봐야 해요. 그래서 ABAP SQL은 클라이언트 종속 테이블에 접근할 때 클라이언트 컬럼을 특별하게 다뤄요. ① SELECT, UPDATE SET, DELETE FROM의 WHERE에 클라이언트 컬럼을 쓸 수 없고, 대신 '클라이언트 = sy-mandt' 조건이 몰래 붙어요. ② 클라이언트 종속 테이블끼리 조인하면 클라이언트 컬럼끼리 같다는 ON 조건이 붙어요. ③ wa, itab, 서브쿼리로 쓰는 INSERT·UPDATE·MODIFY·DELETE는 원본의 클라이언트 값을 무시하고 지금 클라이언트 값을 넣어요.", "USING CLIENT clnt는 '그 클라이언트로 로그온한 것처럼' 바꿔요. USING CLIENTS IN @range_tab / CLIENTS IN T000 / ALL CLIENTS는 여러 클라이언트를 한꺼번에 다뤄요(조건이 '같다'에서 범위로 바뀌어요). 어느 경우든 조인의 클라이언트 ON 조건은 그대로 남아요.", "SELECT에서 USING은 FROM 절의 데이터 소스 바로 뒤(조인이면 마지막 ON 뒤)에 한 번만 써요. 조인 전체와 WHERE의 서브쿼리에 같이 적용돼요. WITH의 서브쿼리나 UNION 등으로 묶인 쿼리에서는 따로 바꿀 수 있어요.", "쓰기 문장에서는 두 경우를 나눠요. FROM 뒤에 원본(wa, itab, 서브쿼리)을 줄 때는 USING CLIENT 또는 CLIENT SPECIFIED(원본의 클라이언트 값을 그대로 씀)를, UPDATE SET·DELETE FROM처럼 WHERE를 쓰는 형태에서는 USING CLIENT 또는 USING [ALL] CLIENTS [IN]을 써요."],
  g: [
    ["SELECT의 클라이언트 옵션", [
      ["USING CLIENT clnt", "지금 클라이언트 대신 clnt의 데이터를 읽어요", "FROM scarr USING CLIENT '100'"],
      ["USING CLIENTS IN @range_tab", "범위 테이블(sign, option, low, high)에 맞는 클라이언트들", "USING CLIENTS IN @lr_mandt"],
      ["USING CLIENTS IN T000", "T000에 등록된 모든 클라이언트", ""],
      ["USING ALL CLIENTS", "클라이언트 조건 없이 모두", ""],
      ["CLIENT SPECIFIED", "클라이언트 처리를 완전히 끄는 옛 옵션. 쿼리에서는 Obsolete", "USING을 써요"]
    ]],
    ["쓰기 문장의 클라이언트 옵션", [
      ["USING CLIENT clnt (FROM 원본)", "원본의 클라이언트 값 대신 clnt를 넣어요", "INSERT scarr USING CLIENT '200' FROM @ls"],
      ["CLIENT SPECIFIED (FROM 원본)", "원본 wa·itab의 클라이언트 값을 그대로 써요", "MODIFY scarr CLIENT SPECIFIED FROM TABLE @lt"],
      ["USING CLIENT / [ALL] CLIENTS [IN] (SET·WHERE 형태)", "UPDATE SET, DELETE FROM의 암묵 조건을 바꿔요", "DELETE FROM zlog USING ALL CLIENTS."]
    ]]
  ],
  n: [
    "CDS View 엔티티에는 USING을 쓸 수 없어요. 클라이언트 처리가 엔티티 안에서 정해져요. CDS 접근 제어가 켜진 엔티티에도 안 돼요(문법 오류나 예외).",
    "응용 프로그램에서는 클라이언트를 넘나드는 접근을 하지 않는 것이 원칙이에요. sy-mandt를 직접 쓸 일도 거의 없어요.",
    "가능한 클라이언트 ID는 T000에 있지만 ABAP SQL이 이를 검사하지는 않아요.",
    "Native SQL과 AMDP는 클라이언트 처리를 하지 않아요. 클라이언트 조건을 직접 써야 해요."
  ],
  src: [
    "abapselect_client.htm",
    "abapiumd_client.htm"
  ]
},
"ABAP SQL: NULL 값": {
  lvl: "기본", pre: [],
  p: ["NULL은 타입의 초깃값과 달라요. ABAP SQL에서 NULL은 IS NULL 조건, sql_null 식, null 표시자(INDICATORS), coalesce 함수, 날짜·시간 변환 함수의 on_null 파라미터로 다뤄요.", "DB에 NULL이 생기는 경우: DB에 따라 빈 문자열을 NULL로 저장할 때, 이미 데이터가 있는 테이블에 컬럼을 추가할 때(초깃값 플래그를 켜면 막을 수 있어요). SELECT 결과에서는 집계 함수, 외부 조인, SQL 식에서 생겨요.", "결과를 ABAP 변수에 넣을 때 NULL은 초깃값으로 바뀌어요. 하지만 GROUP BY, ORDER BY 안에서와 ABAP SQL Engine(버퍼, FROM @itab)에서는 NULL 그대로 다뤄요.", "ABAP SQL의 쓰기 문장은 보통 NULL을 만들지 않아요(일부 컬럼만 가진 View에 쓸 때는 예외). PK 필드에는 NULL을 넣을 수 없어요. Native SQL과 AMDP에서도 ABAP으로 넘어오는 NULL은 초깃값이 돼요."],
  g: [
    ["NULL 다루는 방법", [
      ["IS [NOT] NULL", "컬럼이나 식이 NULL인지 검사", "WHERE p~connid IS NULL"],
      ["coalesce( a, b )", "a가 NULL이면 b", "coalesce( p~connid, '0000' )"],
      ["INDICATORS NULL STRUCTURE", "결과 컬럼이 NULL이었는지 표시자로 받기", "INTO @ls INDICATORS NULL STRUCTURE null_ind"],
      ["sql_null", "NULL 값을 직접 쓰는 특수 식 (7.56)", "CASE WHEN ... THEN NULL END"],
      ["on_null 파라미터", "날짜·시간 변환 함수에서 NULL일 때 동작", "dats_to_datn( dats = fldate on_null = ... )"]
    ]]
  ],
  n: [
    "비교식(=, <> ...)의 한쪽이 NULL이면 결과는 참도 거짓도 아닌 '알 수 없음'이에요. 그래서 WHERE col <> 'X'는 col이 NULL인 줄을 고르지 않아요."
  ]
},
"ABAP SQL Engine": {
  lvl: "심화", pre: [],
  p: ["ABAP SQL Engine은 ABAP SQL 인터페이스의 한 부분이에요. 테이블 버퍼의 데이터와 SELECT ... FROM @itab의 인터널 테이블을 메모리에서 처리하고, DB에서 처리한 것과 같은 결과를 내요(버퍼의 NULL도 NULL로 다뤄요).", "처리하지 못하는 문장이면: 버퍼 접근은 버퍼를 건너뛰고 DB에서 읽어요. FROM @itab은 인터널 테이블이 하나뿐이면 필요한 컬럼만 DB의 임시 테이블로 보내 DB에서 처리해요(일부 DB만 지원, 문법 경고는 프라그마 ##itab_db_select로 숨겨요). 인터널 테이블이 둘 이상이면 실행할 수 없어서 문법 오류나 예외가 나요.", "ABAP SQL Engine에서 SQL 식 처리 중 예외가 나면 CX_SY_OPEN_SQL_DB로 감싸고, 원래 예외 클래스 이름은 PREVIOUS에 들어가요."],
  g: [
    ["처리하지 못하는 것 (DB로 가거나 버퍼를 건너뜀)", [
      ["서브쿼리, UNION/INTERSECT/EXCEPT, GROUPING SETS", "WITH의 공통 테이블 식은 인터널 테이블만 쓸 때는 돼요", ""],
      ["JOIN, 집계 식, GROUP BY·HAVING, DISTINCT, FOR UPDATE", "DB 테이블이 끼면 안 돼요. 단독 COUNT( * )는 돼요", ""],
      ["계층 데이터, CDS 테이블 함수·스칼라 함수", "", ""],
      ["CONNECTION으로 지정한 보조 연결", "표준 연결·서비스 연결은 돼요", ""],
      ["대체 객체가 있는 테이블, 단위 테스트 중 CL_OSQL_REPLACE", "", ""],
      ["WHERE의 다른 타입끼리 비교", "숫자끼리, 글자끼리, 같은 길이 RAW끼리만 돼요", ""]
    ]],
    ["처리할 수 있는 SQL 식", [
      ["기본 SQL 식(컬럼, 리터럴, 호스트 변수), 산술식", "", "seatsmax - seatsocc"],
      ["숫자 함수", "ABS, CEIL, DIV, FLOOR, MOD", "div( seatsocc, 10 )"],
      ["문자열 함수", "CONCAT, CONCAT_WITH_SPACE, LEFT, LENGTH, LOWER, RIGHT, UPPER, SUBSTRING", "upper( cityfrom )"],
      ["COALESCE, CASE", "SELECT 목록에서만", ""],
      ["COUNT( * ) 단독", "SELECT 목록에서", ""]
    ]]
  ],
  n: [
    "DB와 결과가 다를 수 있는 점: SSTRING 뒤 공백, DECFLOAT16 계산(Engine은 16자리, ABAP 계산 타입은 34자리), DF16_DEC·DF34_DEC(Engine은 10진 부동소수, DB는 팩 숫자 계산).",
    "버퍼 효과를 보려면 [[테이블 버퍼링 (Table Buffering)]]의 제한도 같이 지켜야 해요."
  ],
  src: [
    "abensql_engine_restr.htm",
    "abensql_engine_expr.htm"
  ]
},
"테이블 버퍼링 (Table Buffering)": {
  lvl: "심화", pre: ["ABAP SQL Engine"],
  p: ["버퍼링할 수 있는 것: DDIC DB 테이블(Transparent Table만), DDIC DB View, CDS View 엔티티, CDS DDIC-based View(Obsolete). 버퍼링 종류는 DDIC 객체는 기술 설정에서, CDS View 엔티티는 'CDS entity buffer' 튜닝 객체에서 정해요.", "읽을 때: 지금 AS 인스턴스의 버퍼에 데이터가 있으면 버퍼에서 읽고, 없으면 DB에서 읽어 버퍼에 올려요. 버퍼 데이터 처리는 [[ABAP SQL Engine]]이 해요. 쓸 때: DB를 바로 바꾸고 버퍼 동기화를 시작해요.", "동기화: 쓰기를 한 인스턴스의 버퍼는 바로 무효화돼요(로그 테이블 DDLOG에 기록). 커밋 전까지 그 인스턴스의 읽기는 DB로 가요. 다른 인스턴스는 정해진 간격(기본 2분, 프로필 파라미터 rdisp/bufreftime)마다 DDLOG를 읽어 자기 버퍼를 무효화해요. 그 사이에는 옛 데이터를 읽을 수 있어요.", "버퍼는 각 인스턴스의 공유 메모리에 있어요. 관리 구조, 테이블 이름 목록, 데이터 영역(인터널 테이블 모양)으로 되어 있고, 테이블 이름을 찾은 뒤 이진 검색으로 데이터를 찾아요. 단일 레코드·일반 버퍼링은 '없는 줄'이라는 정보도 기억해서 같은 키로 다시 DB에 가지 않아요. 버퍼 상태는 버퍼 모니터(ST02)로 봐요."],
  g: [
    ["버퍼링 종류", [
      ["단일 레코드 버퍼링 (Single Record)", "실제로 읽은 줄만 올려요. 공간은 적게 들지만 DB 접근이 많아요. PK 전체를 AND로 묶은 = 조건이어야 버퍼를 써요", "SELECT SINGLE ... WHERE 키 전체"],
      ["일반 버퍼링 (Generic)", "PK 앞부분(일반 키)이 같은 줄을 한꺼번에 올려요. 각 영역은 따로 전체 버퍼링된 테이블처럼 다뤄요", "WHERE carrid = @lv (일반 키 1개)"],
      ["전체 버퍼링 (Full)", "한 줄을 읽으면 테이블 전체를 올려요. 작고 거의 안 바뀌는 Customizing 테이블에 알맞아요", "SELECT ... FROM t005"]
    ], ["종류", "동작", "버퍼를 타는 읽기"]],
    ["무효화 범위", [
      ["wa로 바꿀 때", "단일: 그 줄 / 일반: 그 일반 영역 / 전체: 테이블 전체", ""],
      ["UPDATE SET ... WHERE, DELETE ... WHERE", "단일·전체: 테이블 전체 / 일반: 해당 일반 영역들", ""],
      ["버퍼링된 View", "버퍼링 종류와 상관없이 전체 (클라이언트 종속이면 그 클라이언트만)", ""],
      ["무효화 뒤 읽기", "기본 5번은 버퍼를 건너뛰고 DB에서 읽은 뒤 다시 올려요 (zcsa/sync_reload_c, zcsa/inval_reload_c)", ""]
    ], ["상황", "무효화되는 범위", "예"]],
    ["버퍼를 건너뛰는 경우", [
      ["ABAP SQL Engine이 처리 못 하는 문장", "JOIN, 집계, GROUP BY, 서브쿼리, DISTINCT, FOR UPDATE 등", ""],
      ["단일 레코드: PK 일부만 조건", "PK 전체를 = 와 AND로", ""],
      ["일반: 일반 영역을 완전히 정하지 않아요", "일반 키를 = 와 AND로 모두", ""],
      ["조건 오른쪽이 호스트 변수·식이 아님", "단일 줄·일반 영역을 정하는 조건은 @변수로", ""],
      ["BYPASSING BUFFER, Native SQL, AMDP", "버퍼를 쓰지 않아요", ""]
    ]]
  ],
  n: [
    "버퍼 효과가 큰 테이블: 자주 읽고, 거의 안 바뀌고, 작은 테이블이에요. 자주 바뀌는 테이블을 버퍼링하면 동기화 비용만 커져요.",
    "다른 인스턴스의 버퍼는 최대 동기화 간격만큼 옛 값일 수 있어요. 최신 값이 꼭 필요하면 [[SELECT, BYPASSING BUFFER]]를 써요.",
    "Global Temporary Table은 버퍼링할 수 없어요. 키 길이는 900바이트까지 돼요.",
    "클라이언트 종속 테이블에 전체 버퍼링을 켜면 안에서는 클라이언트 컬럼을 일반 키로 한 일반 버퍼링이 돼요."
  ],
  src: [
    "abenbuffer_type.htm",
    "abenbuffer_single_buffering.htm",
    "abenbuffer_generic_buffering.htm",
    "abenbuffer_complete_buffering.htm",
    "abenbuffer_synchro.htm",
    "abenbuffer_memory.htm",
    "abenbuffer_restrictions.htm"
  ]
},
"SELECT, BYPASSING BUFFER": {
  lvl: "심화", pre: [],
  g: [
    ["SELECT의 ABAP 전용 옵션 (abap_options)", [
      ["PRIVILEGED ACCESS", "CDS 접근 제어를 꺼요. 다른 옵션보다 앞에 써요", "... INTO TABLE @lt PRIVILEGED ACCESS"],
      ["UP TO n ROWS, OFFSET o", "결과 줄 수 제한, 앞부분 건너뛰기", "UP TO 10 ROWS OFFSET 20"],
      ["BYPASSING BUFFER", "테이블 버퍼를 건너뛰고 DB에서 읽어요", "BYPASSING BUFFER"],
      ["CONNECTION con|(con_syntax)", "다른 DB 연결에서 실행", "CONNECTION ('ZSEC')"]
    ]]
  ],
  n: [
    "INTO 절을 맨 끝에 두는 형태(7.50 엄격 모드부터 필수)에서는 이 옵션들을 INTO 뒤에 써요."
  ],
  src: [
    "abapselect_additions.htm"
  ]
},
"SELECT, PRIVILEGED ACCESS": {
  lvl: "심화", pre: [],
  g: [
    ["옵션", [
      ["PRIVILEGED ACCESS", "SELECT 전체의 CDS 접근 제어를 꺼요. 경로 식으로 닿는 엔티티도 포함해요", "... INTO TABLE @lt PRIVILEGED ACCESS."],
      ["FROM cds WITH PRIVILEGED ACCESS", "FROM 절의 엔티티 하나만 꺼요. PRIVILEGED ACCESS와 같이 쓸 수 없어요", "FROM demo_cds WITH PRIVILEGED ACCESS"]
    ]]
  ],
  n: [
    "CLIENT SPECIFIED와 같이 쓸 수 없어요. USING CLIENT, CLIENTS와는 같이 쓸 수 있어요.",
    "업데이트 함수 모듈 안에서는 접근 제어가 꺼지지 않은 CDS 엔티티마다 PRIVILEGED ACCESS나 WITH PRIVILEGED ACCESS를 꼭 써야 해요."
  ]
},
"ABAP SQL: CONNECTION (DB 연결 지정)": {
  lvl: "심화", pre: ["COMMIT CONNECTION", "ROLLBACK CONNECTION"],
  p: ["con은 정적으로 쓰고, (con_syntax)는 c나 string 변수·리터럴로 실행 중에 정해요. 이름은 안에서 대문자로 바뀌어요.", "보조 연결은 이미 지금 내부 세션에서 열려 있으면 그 DB LUW에서 쓰고, 아니면 work process의 공유 연결로 열거나 다시 써요. 같은 내부 세션 안에서 같은 연결 이름을 쓰는 ABAP SQL은 모두 같은 연결을 써요."],
  g: [
    ["지정할 수 있는 연결", [
      ["default / DEFAULT", "지금 work process의 표준 연결", "CONNECTION default"],
      ["보조 연결 이름", "DBCON 테이블의 CON_NAME에 있는 이름. 그 연결의 DB 사용자 스키마에 접근해요", "CONNECTION ('ZSEC_DB')"],
      ["서비스 연결 R/3*이름", "표준 DB에 대한 별도 연결. 이름은 R/3* + 대문자·숫자 26자 이내", "CONNECTION ('R/3*LOG')"],
      ["EXEC SQL CONNECT TO ... AS 이름", "Native SQL에서 붙인 별명(대문자)", ""]
    ]]
  ],
  n: [
    "보조 연결·서비스 연결은 표준 연결과 DB LUW가 따로예요. [[COMMIT CONNECTION]]이나 [[ROLLBACK CONNECTION]]으로 따로 확정·취소해요.",
    "보조 연결의 테이블은 ABAP Dictionary에 같은 이름으로 정의돼 있어야 ABAP SQL로 쓸 수 있어요. 자세한 내용은 [[DB 연결 (Database Connections)]]을 봐요."
  ],
  src: [
    "abapiumd_conn.htm"
  ]
},
"ABAP SQL 엄격 모드 (Strict Mode)": {
  lvl: "심화", pre: [],
  p: ["7.40 SP02부터 새 SQL 파서가 쓰여요(SP05부터 모든 ABAP SQL 문장). 이와 별도로 7.40 SP05부터 '엄격 모드'가 생겼어요. 어떤 릴리스의 새 기능을 하나라도 쓰면 그 문장에 그 릴리스의 엄격 모드가 적용되고, 높은 릴리스의 엄격 모드는 낮은 릴리스의 규칙을 모두 포함해요.", "공통 규칙: 문법 경고가 오류로 바뀌어요. 목록은 쉼표로 나누고, 모든 호스트 변수에 @를 붙여요(SP05). INTO 절은 맨 끝에 써요(SP08 기능, 7.50 규칙). 그 밖에 릴리스마다 몇 가지 규칙이 더해져요."],
  g: [
    ["릴리스별 엄격 모드를 켜는 기능 (대표)", [
      ["7.40 SP05", "쉼표 목록, @ 호스트 변수, SQL 식, USING CLIENT, RIGHT OUTER JOIN, CDS 엔티티 SELECT", "규칙: 쉼표·@ 필수, 경고 → 오류"],
      ["7.40 SP08", "dbtab~*, @DATA( ) 인라인 선언, CASE, GROUP BY의 SQL 식, INTO를 맨 끝에", ""],
      ["7.50", "UNION, 호스트 식 @( ), 왼쪽 SQL 식, FIELDS 절, CDS 테이블 함수", "규칙: INTO 맨 끝 등"],
      ["7.51", "WITH, OFFSET, CROSS JOIN, LEFT·CONCAT_WITH_SPACE·INSTR·RPAD·LOWER·UPPER, DIVISION, DATS_ 함수, AVG AS, EXTENDED RESULT", "규칙: UP TO·PACKAGE SIZE는 b, s, i, int8만, 0 리터럴 금지예요."],
      ["7.52", "FROM @itab, BINTOHEX·HEXTOBIN, 경로 식 파라미터·필터, WITH PRIVILEGED ACCESS", ""],
      ["7.53", "IS INITIAL, 계층 데이터, GROUPING SETS, MODIFY 서브쿼리, TSTMP_·시간대 함수", ""]
    ], ["릴리스", "이 기능을 쓰면 엄격 모드", "더해지는 규칙"]]
  ],
  n: [
    "새 코드는 늘 7.58 모양(쉼표, @, INTO 맨 끝)으로 쓰면 엄격 모드를 신경 쓸 일이 거의 없어요.",
    "나머지 옵션과 주의는 [[ABAP SQL 엄격 모드 (Strict Mode), 세부]]에 모아 뒀어요."
  ],
  chk: [
    "릴리스별 '추가 규칙' 목록은 원문이 길어서 대표만 적었어요. 오류가 나면 원문 각 페이지의 Rules 부분을 확인해요."
  ],
  src: [
    "abenabap_sql_strictmode_740_sp05.htm",
    "abenabap_sql_strictmode_740_sp08.htm",
    "abenabap_sql_strictmode_750.htm",
    "abenabap_sql_strictmode_751.htm",
    "abenabap_sql_strictmode_752.htm",
    "abenabap_sql_strictmode_753.htm",
    "abenabap_sql_strictmode_754.htm",
    "abenabap_sql_strictmode_755.htm",
    "abenabap_sql_strictmode_756.htm",
    "abenabap_sql_strictmode_757.htm",
    "abenabap_sql_strictmode_758.htm"
  ]
},
"ABAP SQL: 작업 영역 규칙": {
  lvl: "심화", pre: [],
  g: [
    ["일반 작업 영역 규칙", [
      ["깊은 타입 금지", "string, 참조 같은 깊은 성분이 없어야 해요 (LOB 핸들 구조는 따로)", ""],
      ["열거형 금지", "열거형 성분이 없어야 해요", ""],
      ["길이·정렬", "DB 구조보다 짧으면 안 되고 정렬(alignment)이 맞아야 해요. DELETE는 PK 길이만 맞으면 돼요", ""],
      ["구조체", "조각(fragment) 모양이 DB 구조와 같아야 해요", ""],
      ["기본 타입(비구조체)", "글자형·평평해야 하고 DB 컬럼도 모두 글자형·평평해야 해요", ""],
      ["string 성분이나 STRING·RAWSTRING·SSTRING·GEOM_EWKB 컬럼", "작업 영역이 DB 구조와 호환돼야 해요", ""]
    ]]
  ],
  n: [
    "CDS 엔티티를 SELECT *로 읽을 때는 작업 영역에 string이 있다고 보고 검사해요.",
    "LOB 핸들 구조(리더 스트림·로케이터 참조를 성분으로 가진 구조)의 규칙은 [[ABAP SQL: LOB 핸들 (스트리밍·로케이터)]]를 봐요.",
    "나머지 옵션과 주의는 [[ABAP SQL: 작업 영역 규칙, 세부]]에 모아 뒀어요."
  ]
},
"ABAP SQL: 예외 (CX_SY_OPEN_SQL_DB 등)": {
  lvl: "기본", pre: [],
  g: [
    ["잡을 수 있는 예외", [
      ["CX_SY_OPEN_SQL_DB", "DB 오류 전반 (DBIF_RSQL_SQL_ERROR), 커서 오류, 대상 길이 불일치 등", "INSERT 중복 키를 FROM TABLE로 넣을 때"],
      ["CX_SY_DYNAMIC_OSQL_SEMANTICS", "동적 SQL의 의미 오류: 없는 테이블·컬럼 이름, 모호한 이름, 숫자가 아닌 컬럼의 SUM/AVG, LOB 컬럼 정렬·집계·DISTINCT 등", "FROM (gv_tab)에 없는 이름"],
      ["CX_SY_DYNAMIC_OSQL_SYNTAX", "동적 SQL 문법 오류: 파싱 오류, BETWEEN 뒤 AND 없음, 괄호 오류, 모르는 집계 함수 등", "WHERE (gv_cond)의 문법 오류"],
      ["CX_SY_SQL_UNSUPPORTED_FEATURE", "지금 DB가 지원하지 않는 기능을 썼어요", "보조 연결의 비 HANA DB에 HANA 전용 기능"]
    ], ["예외 클래스", "원인", "예"]],
    ["잡을 수 없는 오류 (대표)", [
      ["DBIF_RSQL_NO_MEMORY", "메모리 부족", ""],
      ["DBIF_RSQL_DDIC_INCONSISTENT", "테이블 구조가 Dictionary와 맞지 않아요", ""],
      ["DBIF_RSQL_TABLE_UNKNOWN", "테이블이 없어요", ""],
      ["DBIF_RSQL_BUFFER_ERROR", "테이블 버퍼 접근 오류", ""]
    ]]
  ],
  n: [
    "CX_SY_DYNAMIC_OSQL_SEMANTICS와 CX_SY_DYNAMIC_OSQL_SYNTAX는 둘 다 CX_SY_DYNAMIC_OSQL_ERROR의 하위 클래스라서 한 번에 잡을 수 있어요."
  ]
},
"%_HINTS (DB 힌트)": {
  lvl: "심화", pre: [],
  g: [
    ["DB 지정어", [
      ["HDB", "SAP HANA DB", "%_HINTS HDB 'hint'"],
      ["ORACLE", "Oracle DB", ""],
      ["MSSQLNT", "Microsoft SQL Server", ""],
      ["DB6 / DB2 / AS400", "IBM DB2 UDB / IBM DB2 / IBM System i", ""],
      ["ADABAS / SYBASE", "SAP MaxDB / Sybase ASE", ""]
    ], ["지정어", "DB", "예"]]
  ],
  n: [
    "쓸 수 있는 곳: SELECT의 절 뒤(메인 쿼리·서브쿼리), UPDATE·DELETE의 WHERE 뒤.",
    "힌트는 글자형 리터럴이나 호스트 변수로 줘요. 같은 DB를 여러 번 써도 되고 빈 힌트는 무시돼요. 어떤 힌트가 있는지는 각 DB 문서를 봐야 해요."
  ]
},
"SELECT, EXTENDED RESULT": {
  lvl: "심화", pre: [],
  g: [
    ["사용 규칙", [
      ["EXTENDED RESULT @oref", "INTO 절에 써요. oref는 CL_OSQL_EXTENDED_RESULT 타입 참조이고 미리 객체를 만들어 둬야 해요", "NEW cl_osql_extended_result( iv_cached_view = abap_true )"],
      ["채워지는 때", "처음 DB에 접근할 때. SELECT 반복은 반복에 들어갈 때 한 번, 커서는 첫 FETCH에서 한 번", ""],
      ["값 읽기", "문장이 끝난 뒤 인스턴스 메서드로 읽어요. 결과가 없거나 잘못되면 CX_OSQL_EXTENDED_RESULT", ""]
    ]]
  ],
  n: [
    "SELECT, WITH, FETCH의 INTO 절에서 쓸 수 있어요. 자세한 HANA 설명은 [[ABAP과 SAP HANA]]를 봐요."
  ],
  src: [
    "abencl_osql_extended_result.htm"
  ]
},
"CL_OSQL_REPLACE": {
  lvl: "심화", pre: ["SELECT, EXTENDED RESULT"],
  g: [
    ["ACTIVATE_REPLACEMENT 파라미터", [
      ["REPLACEMENT_TABLE", "3칸 표: SOURCE(원래 데이터 소스), TARGET(바꿀 DB 객체), SCHEMA(비우면 ABAP DB 스키마)", "( source = 'SCARR' target = 'ZSCARR_T' )"],
      ["FLG_DML", "abap_false: 읽기(쿼리)만 바꿔요 / abap_true: 쓰기 대상도 바꿔요", "flg_dml = abap_true"],
      ["FLG_SURVIVE_SUBMIT", "abap_true면 SUBMIT, CALL TRANSACTION, CALL DIALOG로 부른 프로그램에도 적용", ""]
    ], ["파라미터", "뜻", "예"]]
  ],
  n: [
    "바꿀 대상은 원래 객체와 구조가 같아야 해요. 다르면 DB마다 결과가 다르고 예외가 날 수 있어요.",
    "바꾸기는 내부 세션이 끝나거나 다시 호출할 때까지 유지돼요. 빈 표를 넘기면 끝나요.",
    "ABAP SQL 시스템 클래스는 셋이에요: CL_OSQL_EXTENDED_RESULT([[SELECT, EXTENDED RESULT]]), CL_OSQL_REPLACE, [[CL_ABAP_DBFEATURES]]."
  ],
  chk: [
    "바꾸기를 지원하지 않는 데이터 소스·문장 목록(원문 Restrictions)은 서버에서 확인해요."
  ],
  src: [
    "abencl_osql.htm"
  ]
},
"CL_ABAP_DBFEATURES": {
  lvl: "심화", pre: [],
  g: [
    ["ABAP SQL 기능 상수 (대표)", [
      ["AMDP_TABLE_FUNCTION", "CDS 테이블 함수 접근", ""],
      ["CTE_IN_CORRELATED_SUBQUERIES", "상관 서브쿼리 안의 공통 테이블 식", ""],
      ["EXTERNAL_VIEWS", "DDIC External View(SAP HANA View) 접근", ""],
      ["GROUPING_SETS", "GROUP BY GROUPING SETS", ""],
      ["HIERARCHIES", "계층 데이터를 데이터 소스로", ""],
      ["INDICATORS", "SELECT의 INDICATORS", ""]
    ], ["상수", "기능", "예"]]
  ],
  n: [
    "표에 없는 값을 넘기면 CX_ABAP_INVALID_PARAM_VALUE 예외가 나요.",
    "HANA 전용 기능 대부분은 이제 이 클래스로 관리하지 않고 문법 경고도 없어요. 보조 연결로 비 HANA DB에 보내면 예외가 나요.",
    "DDIC용 상수(키 필드 120개, 긴 키 등)도 있어요.",
    "나머지 옵션과 주의는 [[CL_ABAP_DBFEATURES, 세부]]에 모아 뒀어요."
  ]
},
"ABAP SQL 성능 규칙": {
  lvl: "심화", pre: [],
  g: [
    ["다섯 가지 규칙", [
      ["읽는 줄 수 줄이기", "WHERE 조건으로 꼭 필요한 줄만 가져와요", "WHERE fldate >= @sy-datum"],
      ["데이터 양 줄이기", "필요한 컬럼만, 집계·SQL 식으로 DB에서 미리 줄여요", "SELECT carrid, SUM( seatsocc )"],
      ["읽는 횟수 줄이기", "묶음 처리. LOOP 안 SELECT 대신 JOIN, View, 서브쿼리, FOR ALL ENTRIES", "INNER JOIN"],
      ["로컬 버퍼 쓰기", "같은 데이터를 두 번 읽지 않아요. 테이블 버퍼, Shared Objects", "버퍼링된 Customizing 테이블"],
      ["인덱스로 찾기", "선택에 도움이 되는 보조 인덱스를 만들고 그 필드로 조건을 걸어요", ""]
    ], ["규칙", "방법", "예"]]
  ],
  n: [
    "같은 데이터를 여러 순서로 정렬해야 하면 DB에서 여러 번 읽지 말고 ABAP에서 SORT해요."
  ]
}
});
