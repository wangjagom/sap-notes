// ===== 원본 전체 묶음 4: DB 접근(ABAP SQL)·파일 (6) Native SQL(ADBC, EXEC SQL), ABAP과 SAP HANA, Object Services =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["Native SQL 개요","abennative_sql.htm","sql",0,"DB 고유 SQL을 거의 그대로 DB에 넘기는 방법이에요. 클래스 API인 ADBC와, 코드 안에 박아 넣는 EXEC SQL ... ENDEXEC가 있어요. 새 개발에는 ADBC를 써요. 버퍼와 클라이언트 처리가 없어서 꼭 필요할 때만 써요.","\" ADBC (권장)\nDATA(lo_result) = NEW cl_sql_statement( )->execute_query(\n  |SELECT carrid, carrname FROM scarr WHERE mandt = '{ sy-mandt }'| ).",""],
["ADBC: CL_SQL_STATEMENT","abenadbc.htm","sql",0,"Native SQL 문장을 문자열로 만들어 실행하는 ADBC의 핵심 클래스예요. DDL(EXECUTE_DDL), DML(EXECUTE_UPDATE), 조회(EXECUTE_QUERY), 저장 프로시저(EXECUTE_PROCEDURE), 아무 문장(EXECUTE)을 실행해요.","TRY.\n    DATA(lo_stmt) = NEW cl_sql_statement( ).\n    DATA(gv_rows) = lo_stmt->execute_update(\n      |UPDATE zlog SET status = 'X' WHERE mandt = '{ sy-mandt }'| ).\n\n    DATA gt_carr TYPE STANDARD TABLE OF scarr WITH EMPTY KEY.\n    DATA(lo_res) = lo_stmt->execute_query(\n      |SELECT * FROM scarr WHERE mandt = '{ sy-mandt }'| ).\n    lo_res->set_param_table( REF #( gt_carr ) ).\n    lo_res->next_package( ).\n    lo_res->close( ).\n  CATCH cx_sql_exception INTO DATA(gx_sql).\n    MESSAGE gx_sql->get_text( ) TYPE 'I'.\nENDTRY.",""],
["ADBC: CL_SQL_PREPARED_STATEMENT","abencl_sql_prepared_statement.htm","sql",0,"자리표시자 ?가 있는 SQL 문장을 한 번 준비해 두고, 값만 바꿔 여러 번 실행해요. CL_SQL_STATEMENT의 하위 클래스예요.","DATA gv_carr TYPE s_carr_id.\nDATA(lo_prep) = NEW cl_sql_prepared_statement(\n  |DELETE FROM zlog WHERE mandt = '{ sy-mandt }' AND carrid = ?| ).\nlo_prep->set_param( REF #( gv_carr ) ).\n\nLOOP AT gt_carr_ids INTO gv_carr.\n  lo_prep->execute_update( ).\nENDLOOP.\nlo_prep->close( ).",""],
["ADBC: CL_SQL_CONNECTION","abencl_sql_connection.htm","sql",0,"ADBC 문장이 쓸 DB 연결을 열고 관리해요. 표준 연결, 보조 연결(DBCON), 서비스 연결(R/3*)을 고르고, 연결마다 COMMIT, ROLLBACK으로 DB LUW를 끝내요.","DATA(lo_con) = cl_sql_connection=>get_abap_connection( 'ZSEC_DB' ).\nDATA(lo_stmt) = NEW cl_sql_statement( con_ref = lo_con ).\nlo_stmt->execute_update( |INSERT INTO zlog VALUES( ... )| ).\nlo_con->commit( ).",""],
["CX_SQL_EXCEPTION","abencx_sql_exception.htm","sql",0,"ADBC에서 나는 모든 오류의 예외 클래스예요. DB 오류인지, 이미 있는 객체·없는 객체인지, 중복 키인지를 속성으로 알려 줘요.","TRY.\n    NEW cl_sql_statement( )->execute_update( gv_sql ).\n  CATCH cx_sql_exception INTO DATA(lx).\n    IF lx->duplicate_key = abap_true.\n      \" 중복 키\n    ELSEIF lx->db_error = abap_true.\n      DATA(gv_code) = lx->sql_code.\n      DATA(gv_msg)  = lx->sql_message.\n    ENDIF.\nENDTRY.",""],
["EXEC SQL: 호스트 변수, INTO, 커서 (OPEN, FETCH, CLOSE)","abapexec_cursor.htm","sql",0,"EXEC SQL 안에서 쓰는 SAP 전용 문법이에요. ABAP 변수는 앞에 콜론(:)을 붙이고, SELECT ... INTO :변수로 받고, OPEN·FETCH NEXT·CLOSE로 커서를 다뤄요. 새 코드에는 ADBC를 써요.","DATA gv_carr TYPE spfli-carrid VALUE 'LH'.\nDATA gv_conn TYPE spfli-connid.\nDATA gv_cur  TYPE c LENGTH 20 VALUE 'C1'.\n\nEXEC SQL.\n  OPEN :gv_cur FOR SELECT connid FROM spfli\n    WHERE mandt = :sy-mandt AND carrid = :gv_carr\nENDEXEC.\nDO.\n  EXEC SQL.\n    FETCH NEXT :gv_cur INTO :gv_conn\n  ENDEXEC.\n  IF sy-subrc <> 0. EXIT. ENDIF.\nENDDO.\nEXEC SQL.\n  CLOSE :gv_cur\nENDEXEC.","ADBC (CL_SQL_STATEMENT)"],
["EXEC SQL: EXECUTE PROCEDURE, CONNECT","abapexec_procedure.htm","sql",0,"EXEC SQL 안에서 DB 저장 프로시저를 IN/OUT/INOUT 파라미터로 부르고(EXECUTE PROCEDURE), 다른 DB 연결을 열고 고르는(CONNECT TO, SET CONNECTION, DISCONNECT) SAP 전용 문장이에요.","EXEC SQL.\n  CONNECT TO 'ZSEC_DB' AS 'SEC'\nENDEXEC.\nEXEC SQL.\n  EXECUTE PROCEDURE zinc_price ( IN :gv_pct, OUT :gv_cnt )\nENDEXEC.\nEXEC SQL.\n  SET CONNECTION DEFAULT\nENDEXEC.","ADBC (CL_SQL_STATEMENT->execute_procedure, CL_SQL_CONNECTION)"],
["ABAP과 SAP HANA","abenabap_hana.htm","sql",0,"SAP HANA를 AS ABAP의 표준 DB로 쓸 때 알아 둘 것들이에요. 계산을 DB로 내려 보내는(code pushdown) 방법(ABAP SQL 식, CDS, AMDP)과 HANA 전용 기능(세션 변수, Cached View, 논리 스키마, Data Aging, XSA 객체 접근)을 다뤄요.","\" HANA Cached View 사용: 힌트 + 집계 + GROUP BY\nSELECT carrid, SUM( seatsocc ) AS occ\n  FROM demo_cds_cached_view\n  GROUP BY carrid\n  INTO TABLE @DATA(gt_occ)\n  %_HINTS HDB 'RESULT_CACHE'.",""],
["SAP HANA 세션 변수 (CLIENT, CDS_CLIENT ...)","abenhana_session_variables.htm","sql",0,"HANA DB의 전역 변수로, ABAP에서 읽기를 할 때 클라이언트, 사용자, 언어, 날짜 같은 ABAP 값이 채워져요. SQLScript에서 SESSION_CONTEXT( '이름' )으로, CDS에서 $session.이름으로 읽어요.","\" ADBC로 읽기\nDATA(lo_res) = NEW cl_sql_statement( )->execute_query(\n  `SELECT SESSION_CONTEXT( 'APPLICATIONUSER' ) FROM dummy` ).",""],
["SAP HANA 논리 스키마 (Logical Schema)","abenlogical_database_schemas.htm","sql",0,"AMDP 매크로 $ABAP.schema에서 쓰는, HANA DB 스키마의 별명이에요. 논리 DB 스키마는 ADT에서 만드는 저장소 객체이고, 실제 스키마와의 연결은 DB_SCHEMA_MAP 트랜잭션(테이블 AMDP_SCHEMA_MAP)에서 해요. ABAP이 관리하는 HDI 컨테이너(AMHC)의 논리 HDI 컨테이너도 있어요.","METHOD read_ext BY DATABASE PROCEDURE FOR HDB LANGUAGE SQLSCRIPT\n                USING SCHEMA zext_schema OBJECTS ext_table.\n  et_rows = SELECT * FROM \"$ABAP.schema( zext_schema )\".ext_table;\nENDMETHOD.",""],
["Data Aging (SAP HANA)","abenhana_data_aging.htm","sql",0,"HANA 테이블의 데이터를 현재(HOT)와 오래된(COLD) 것으로 나눠, 오래된 데이터는 메모리 밖 파티션에 두는 개념이에요. 온도 컬럼 _DATAAGING으로 구분하고, ABAP DB 인터페이스는 기본으로 현재 데이터만 읽어요.","TRY.\n    \" 1년 전 데이터까지 읽도록 세션 온도 바꾸기\n    cl_abap_session_temperature=>get_session_control(\n      )->set_temperature( im_temperature = CONV d( sy-datlo - 365 ) ).\n  CATCH cx_abap_session_temperature.\nENDTRY.\nSELECT * FROM zaged_table INTO TABLE @DATA(gt_all).",""],
["Object Services (OS)","abenabap_object_services.htm","sql",0,"DB 테이블을 영속 객체(persistent object)로 다루는 옛 객체지향 프레임워크예요. Persistence Service(객체 ↔ 테이블), Transaction Service(객체지향 트랜잭션), Query Service(조건으로 객체 찾기)로 되어 있어요. Mapping Assistant 지원이 끝나서 새로 쓰지 않아요.","\" 클래스 에이전트로 영속 객체 읽고 바꾸기 (OS를 쓰던 옛 코드)\nDATA(lo_agent) = ca_flight=>agent.\nDATA(lo_flight) = lo_agent->get_persistent( i_carrid = 'LH' i_connid = '0400' ).\nlo_flight->set_seatsocc( 100 ).\nCOMMIT WORK.","ABAP SQL, RAP (EML)"],
["OS: Transaction Service","abenabap_object_services_transact.htm","sql",0,"Object Services의 객체지향 트랜잭션이에요. 트랜잭션 관리자에서 트랜잭션 객체를 만들고 START, END(커밋), UNDO(되돌리기)로 다뤄요. 안에서는 여전히 업데이트 함수 모듈과 COMMIT WORK를 써요.","cl_os_system=>init_and_set_modes( i_external_commit = oscon_false\n                                  i_update_mode     = oscon_dmode_default ).\nDATA(lo_tm) = cl_os_system=>get_transaction_manager( ).\nDATA(lo_tx) = lo_tm->create_transaction( ).\nlo_tx->start( ).\n\" 영속 객체 바꾸기\nlo_tx->end( ).          \" 최상위 트랜잭션이면 COMMIT WORK","ABAP SQL + COMMIT WORK, RAP"],
["OS: Query Service","abenabap_object_services_query.htm","sql",0,"조건식(쿼리 조건)과 정렬 조건으로 영속 객체를 찾아 불러와요. 쿼리 관리자로 쿼리 객체를 만들고, 클래스 에이전트의 GET_PERSISTENT_BY_QUERY로 실행해요.","DATA(lo_qm) = cl_os_system=>get_query_manager( ).\nDATA(lo_q)  = lo_qm->create_query(\n  i_filter  = `CARRID = PAR1 AND SEATSOCC > PAR2`\n  i_ordering = `FLDATE DESCENDING` ).\nDATA(gt_obj) = ca_flight=>agent->if_os_ca_persistency~get_persistent_by_query(\n  i_query = lo_q i_par1 = 'LH' i_par2 = 100 ).","ABAP SQL"]
);

Object.assign(DETAIL, {
"Native SQL 개요": {
  lvl: "심화", pre: ["EXEC SQL"],
  p: ["Native SQL은 DB 인터페이스의 Native SQL 인터페이스로 넘어가요. 기본으로 표준 연결과 ABAP DB 스키마를 써요. 새 기능(새 SQL 문장, 인터널 테이블 묶음 처리 등)은 ADBC에만 추가돼요.", "Native SQL은 DB 종류에 따라 달라요. Dictionary 필드 순서를 지켜 주지 않아서 DB의 실제 컬럼 순서를 직접 맞춰야 하고, 클라이언트 컬럼도 직접 조건에 넣어야 해요. 테이블 버퍼도 쓰지 않아요.", "ABAP 변수와 DB 컬럼 사이에는 타입 매핑이 일어나요. 타입이 맞으면 그대로 넘어가고, 다르면 Native SQL 인터페이스가 DB마다 다른 방식으로 바꿔요(예외가 날 수 있어요)."],
  g: [
    ["ABAP 타입 → HANA 타입 (Native SQL)", [
      ["b, s / i / int8", "SMALLINT / INTEGER / BIGINT", ""],
      ["p( len ) DECIMALS dec", "DECIMAL( 2len-1, dec )", ""],
      ["decfloat16 / decfloat34", "SMALLDECIMAL / DECIMAL( 34 )", ""],
      ["f", "DOUBLE", ""],
      ["c( len ), n( len ) / string", "NVARCHAR( len ) / NCLOB", ""],
      ["x( len ) / xstring", "VARBINARY( len ) / BLOB", ""]
    ], ["ABAP", "HANA", "비고"]]
  ],
  n: [
    "가능하면 ABAP SQL을 써요(프로그래밍 가이드라인). Native SQL은 DDL이나 ABAP SQL에 없는 DB 기능이 꼭 필요할 때만 써요.",
    "EXEC SQL은 아직 지원되지만 새 프로그램에서는 쓰지 말아요. 기본 형태는 [[EXEC SQL]]을 봐요.",
    "나머지 옵션과 주의는 [[Native SQL 개요, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abennative_sql_type_mapping.htm",
    "abennativesql.htm"
  ]
},
"ADBC: CL_SQL_STATEMENT": {
  lvl: "심화", pre: [],
  g: [
    ["실행 메서드", [
      ["EXECUTE_DDL( statement )", "CREATE, DROP, ALTER 같은 DDL", ""],
      ["EXECUTE_UPDATE( statement )", "INSERT, UPDATE, DELETE. 반환값 ROWS_PROCESSED", "DATA(n) = lo->execute_update( gv_sql )"],
      ["EXECUTE_QUERY( statement [hold_cursor] )", "SELECT. CL_SQL_RESULT_SET 반환. HOLD_CURSOR = X면 DB LUW 뒤에도 유지", ""],
      ["EXECUTE_PROCEDURE( proc_name )", "저장 프로시저 호출 (반환값 있는 함수는 안 돼요)", ""],
      ["EXECUTE( statement )", "위 문장 모두", ""]
    ]],
    ["자리표시자 ? 바인딩 (실행 전)", [
      ["SET_PARAM( REF #( v ) [inout] )", "? 하나에 변수 하나. 왼쪽부터 차례로. 프로시저는 INOUT에 C_PARAM_IN/OUT/INOUT", ""],
      ["SET_PARAM_STRUCT( REF #( s ) )", "구조 성분을 ?에 왼쪽부터", ""],
      ["SET_PARAM_TABLE( REF #( t ) )", "INSERT·UPDATE·DELETE를 인터널 테이블 줄마다 한 번에 (묶음)", ""]
    ]],
    ["결과 읽기 (CL_SQL_RESULT_SET)", [
      ["SET_PARAM + NEXT + CLOSE", "컬럼마다 변수 바인딩, NEXT로 한 줄씩 (반환 1 = 줄 있음)", ""],
      ["SET_PARAM_STRUCT + NEXT", "한 줄을 구조로", ""],
      ["SET_PARAM_TABLE + NEXT_PACKAGE", "여러 줄을 인터널 테이블로 (묶음 크기 지정 가능)", ""],
      ["CLEAR_PARAMETERS", "NEXT 사이에 바인딩을 바꿀 때 먼저 호출", ""]
    ]]
  ],
  n: [
    "객체를 만들 때 CL_SQL_CONNECTION 참조를 넘기지 않으면 표준 연결을 써요.",
    "값은 문자열에 이어 붙이지 말고 ?와 SET_PARAM으로 넘겨요(SQL 주입 방지, 타입 매핑).",
    "클라이언트 컬럼을 꼭 조건에 넣어요. HANA에서 SESSION_VARIABLE 방식 CDS View를 읽으면 세션 변수 CDS_CLIENT가 쓰여요.",
    "COMMIT, ROLLBACK을 SQL 문장으로 보내지 말고 CL_SQL_CONNECTION의 메서드를 써요."
  ],
  src: [
    "abencl_sql_statement.htm",
    "abenadbc_ddl_dml.htm",
    "abenadbc_query.htm",
    "abenadbc_procedure.htm",
    "abenadbc_execute.htm"
  ]
},
"ADBC: CL_SQL_PREPARED_STATEMENT": {
  lvl: "심화", pre: [],
  g: [
    ["사용 순서", [
      ["NEW cl_sql_prepared_statement( statement [con_ref] )", "?가 있는 문장을 준비해요", ""],
      ["SET_PARAM / SET_PARAM_STRUCT / SET_PARAM_TABLE", "?에 변수 바인딩", ""],
      ["EXECUTE_UPDATE( ) / EXECUTE_QUERY( ) ...", "문장 없이 실행. 변수 값을 바꿔 다시 실행", ""],
      ["CLOSE( )", "DB 자원 해제", ""]
    ]]
  ],
  n: [
    "work process가 바뀌면(암묵적 DB 커밋) 준비한 문장을 더 쓸 수 없어요."
  ]
},
"ADBC: CL_SQL_CONNECTION": {
  lvl: "심화", pre: [],
  g: [
    ["연결 얻기", [
      ["GET_ABAP_CONNECTION( con_name )", "DEFAULT, DBCON의 보조 연결 이름, R/3*서비스 연결을 공유 ABAP 연결로 (대소문자 구분)", ""],
      ["GET_CONNECTION( con_name [sharable] )", "sharable = abap_false(기본)면 이 객체만 쓰는 전용 연결, abap_true면 GET_ABAP_CONNECTION과 같아요", ""],
      ["NEW cl_sql_statement( con_ref = lo_con )", "그 연결로 문장 실행", ""]
    ]],
    ["DB LUW·설정", [
      ["COMMIT( ) / ROLLBACK( )", "그 연결의 DB LUW를 커밋·롤백. 연결은 비활성이 되고 다시 쓰면 새 LUW", ""],
      ["CLOSE_NO_DISCONNECT( )", "롤백하고 이 연결 객체로는 못 쓰게 닫아요", ""],
      ["SET_ISOLATION_LEVEL, SET_LOCK_WAIT_TIMEOUT, AUTOCOMMIT_DDL", "HANA의 SET TRANSACTION 대신 써요. DB LUW 끝에 기본값으로 돌아가요", ""]
    ]]
  ],
  n: [
    "연결마다 DB LUW가 따로예요. work process가 바뀌면 열린 모든 연결에 암묵적 커밋이 일어나고 표준 연결이 마지막이에요.",
    "자세한 연결 종류는 [[DB 연결 (Database Connections)]]을 봐요."
  ],
  src: [
    "abenadbc_transaction.htm"
  ]
},
"CX_SQL_EXCEPTION": {
  lvl: "심화", pre: [],
  g: [
    ["속성", [
      ["DB_ERROR", "DB가 문장을 실행하지 못했으면 X. SQL_CODE, SQL_MESSAGE에 자세한 정보", ""],
      ["DBOBJECT_EXISTS / DBOBJECT_NOT_EXISTS", "이미 있는 객체를 만들려 함 / 없는 객체에 접근", ""],
      ["DUPLICATE_KEY", "DML이 고유 키를 어겼어요", ""],
      ["INTERNAL_ERROR", "DBMS 내부 오류 코드", ""],
      ["INVALID_CURSOR", "잘못되거나 닫힌 커서 사용", ""],
      ["SQL_CODE / SQL_MESSAGE", "DB 고유 오류 코드 / 메시지", ""]
    ], ["속성", "뜻", "예"]]
  ]
},
"EXEC SQL: 호스트 변수, INTO, 커서 (OPEN, FETCH, CLOSE)": {
  lvl: "심화", pre: [],
  g: [
    ["SAP 전용 요소", [
      ["리터럴", "ABAP 문법의 숫자·글자 리터럴. 리터럴 연산자 & 는 못 써요", "'LH'"],
      [":dobj", "호스트 변수 (평평한 기본 필드, 평평한 구조). 필드 심볼 가능, 역참조 안 돼요.", ":gv_carr"],
      ["INTO [STRUCTURE] :h1 [, :h2]", "SELECT·FETCH 결과를 받기. 구조는 성분을 쉼표로 쓴 것처럼 다뤄요. 여러 줄이면 아무 한 줄", ""],
      ["OPEN dbcur FOR SELECT ...", "커서 열기 (dbcur는 평평한 글자형 호스트 변수)", ""],
      ["FETCH NEXT dbcur INTO ...", "한 줄 읽기. 없으면 sy-subrc = 4, sy-dbcnt는 지금까지 읽은 수", ""],
      ["CLOSE dbcur", "커서 닫기", ""]
    ]]
  ],
  n: [
    "ENDEXEC가 sy-subrc(0 성공, 4 실패)와 sy-dbcnt(마지막 문장이 처리한 줄 수)를 정해요. INSERT·UPDATE가 중복 키를 만들면 예외 없이 sy-subrc = 4예요.",
    "글자 호스트 변수의 뒤 공백은 잘려요. 열거형 변수는 못 써요.",
    "WITH로 시작하는 문장처럼 INTO를 못 쓰는 곳에서는 OPEN 커서나 ADBC를 써요.",
    "옛 PERFORMING 옵션(줄마다 서브루틴 호출)은 Obsolete예요."
  ],
  src: [
    "abapexec_literal.htm",
    "abapexec_host.htm",
    "abapexec_into.htm",
    "abapendexec.htm"
  ]
},
"EXEC SQL: EXECUTE PROCEDURE, CONNECT": {
  lvl: "심화", pre: [],
  g: [
    ["문장", [
      ["EXECUTE PROCEDURE proc ( IN a, OUT b, INOUT c )", "저장 프로시저 호출. 모든 파라미터에 IN/OUT/INOUT를 붙여요 (함수는 안 돼요)", ""],
      ["CONNECT TO conn [AS name]", "연결을 열거나 다시 쓰고 지금 연결로 정해요. conn은 DBCON 이름이나 R/3*이름", "CONNECT TO 'ZSEC_DB'"],
      ["SET CONNECTION { conn | DEFAULT }", "지금 연결을 바꿔요", ""],
      ["GET CONNECTION :conn", "지금 연결 이름을 읽어요", ""],
      ["DISCONNECT conn", "그 연결을 닫아요. 커밋하지 않은 변경은 버려져요", ""]
    ]]
  ],
  n: [
    "CONNECT TO ... AS로 붙인 이름은 ABAP SQL의 CONNECTION 옵션에서도 쓸 수 있어요.",
    "HANA의 SQLScript 프로시저는 AMDP나 CALL DATABASE PROCEDURE로 부르는 게 좋아요."
  ],
  src: [
    "abapexec_connection.htm"
  ]
},
"ABAP과 SAP HANA": {
  lvl: "심화", pre: ["SELECT, EXTENDED RESULT"],
  p: ["AS ABAP은 HANA를 두 가지로 써요. ① 독립 HANA 장비에 보조 연결(ADBC 등)로 접근, ② HANA를 표준 DB로 쓰기. ②에서는 HANA도 일반 관계형 DB처럼 보이고 ABAP SQL, Native SQL, AMDP로 접근해요.", "HANA의 인메모리 성능을 살리려면 계산을 DB로 내려 보내요: ABAP SQL의 조인·SQL 식·집계, ABAP CDS, 그래도 안 되면 AMDP.", "Cached View: View 결과를 캐시해서 반복 집계를 줄여요. 조건은 ① View에 캐시가 정의돼 있고(ALTER ... ADD CACHE, Dictionary의 동적 캐시), ② %_HINTS HDB 'RESULT_CACHE'를 쓰고, ③ 쿼리에 집계 식과 GROUP BY가 있는 것이에요. 캐시 사용 여부는 [[SELECT, EXTENDED RESULT]]로 확인해요(CVIEW_ 메서드).", "트랜잭션 동작(SET TRANSACTION ...)은 Native SQL로 바꾸지 말고 CL_SQL_CONNECTION의 SET_ISOLATION_LEVEL, SET_LOCK_WAIT_TIMEOUT, AUTOCOMMIT_DDL을 써요. 설정이 DB LUW를 넘어 남아 다른 ABAP 접근에 영향을 줄 수 있어서예요.", "HANA XS 객체: XSA(현재)의 HDI 객체는 ABAP이 관리하는 HDI 컨테이너(AMHC)를 만들어 논리 HDI 컨테이너로 AMDP에서 읽거나 ADBC로 읽어요. 옛 XSC 전용 방법은 Obsolete이고 HANA Cloud에서는 지원하지 않아요."],
  g: [
    ["관련 항목", [
      ["세션 변수", "CLIENT, CDS_CLIENT, APPLICATIONUSER, LOCALE_SAP, SAP_SYSTEM_DATE ...", "SAP HANA 세션 변수"],
      ["논리 스키마", "$ABAP.schema로 쓰는 스키마 별명", "SAP HANA 논리 스키마"],
      ["Data Aging", "HOT/COLD 데이터 분리", "Data Aging (SAP HANA)"],
      ["AMDP", "SQLScript로 DB 프로시저·함수", "AMDP"],
      ["Cached View", "%_HINTS HDB 'RESULT_CACHE' + 집계 + GROUP BY", ""]
    ], ["주제", "내용", "항목"]]
  ],
  src: [
    "abenhana_cached_views.htm",
    "abenhana_set_transaction.htm",
    "abensap_hana_access.htm",
    "abensap_hana_access_xsa.htm"
  ]
},
"SAP HANA 세션 변수 (CLIENT, CDS_CLIENT ...)": {
  lvl: "심화", pre: [],
  g: [
    ["ABAP 값이 채워지는 세션 변수", [
      ["CLIENT", "sy-mandt (지금 클라이언트)", ""],
      ["CDS_CLIENT", "보통 CLIENT와 같고, USING CLIENT나 AMDP OPTIONS CDS SESSION CLIENT로 바뀌어요. CDS의 $session.client", ""],
      ["APPLICATIONUSER", "sy-uname", ""],
      ["LOCALE_SAP", "sy-langu (SET LOCALE LANGUAGE로 바꾼 값 포함)", ""],
      ["SAP_SYSTEM_DATE", "sy-datum", ""]
    ], ["변수", "값", "비고"]]
  ],
  n: [
    "AMDP 메서드에서 읽으면 파라미터가 필요 없어지지만 ABAP에서 부를 때만 값이 맞아요. AMDP에서 SET으로 세션 변수를 쓰는 것은 금지예요.",
    "CDS의 $session 변수는 ABAP SQL로 읽을 때 모든 DB에서 돼요(HANA만이 아니에요)."
  ]
},
"SAP HANA 논리 스키마 (Logical Schema)": {
  lvl: "심화", pre: ["AMDP 매크로 ($ABAP.type, $ABAP.schema)"],
  g: [
    ["종류와 매핑", [
      ["논리 DB 스키마", "ADT에서 만드는 운반 가능한 저장소 객체. 이름과 'ABAP DB 스키마 매핑 허용' 플래그", ""],
      ["매핑 (논리 DB 스키마)", "트랜잭션 DB_SCHEMA_MAP, 테이블 AMDP_SCHEMA_MAP (클라이언트 무관). SAP가 만든 매핑은 고객에게 운반되지 않아요", ""],
      [":abap_db_schema", "지금 ABAP DB 스키마에 매핑하는 예약 이름", ""],
      ["논리 HDI 컨테이너", "AMHC 정의의 일부 (저장소 객체 없음). 매핑은 SCTS_AMHC", ""]
    ]]
  ],
  n: [
    "사용은 AMDP 매크로 \"$ABAP.schema( ... )\"와 METHOD의 USING SCHEMA ... OBJECTS ...로 해요. [[AMDP 매크로 ($ABAP.type, $ABAP.schema)]]를 봐요."
  ]
},
"Data Aging (SAP HANA)": {
  lvl: "심화", pre: [],
  g: [
    ["오래된 데이터 다루기", [
      ["프로필 파라미터 abap/data_aging", "Data Aging 켜기·끄기", ""],
      ["@DataAging.noAgingRestriction:true", "그 CDS View·테이블 함수를 ABAP SQL로 읽으면 모든 데이터를 읽어요", ""],
      ["CL_ABAP_SESSION_TEMPERATURE, CL_ABAP_STACK_TEMPERATURE", "지금 문맥의 온도(읽을 범위)를 바꿔요", ""],
      ["의존 규칙 (Dependency Rule)", "온도 컬럼과 날짜 컬럼의 관계를 HANA에 알려 오래된 데이터 접근을 최적화 (필터·조인 규칙)", ""]
    ]]
  ],
  n: [
    "온도 컬럼 이름은 _DATAAGING으로 정해져 있어요. 파티션 나누기는 data aging run이 해요.",
    "AMDP 접근도 기본으로 현재 데이터만 읽어요."
  ],
  src: [
    "abenhana_data_aging_druls.htm"
  ]
},
"Object Services (OS)": {
  lvl: "심화", pre: [],
  p: ["영속 클래스(CL_persistent)는 Class Builder에서 DB 테이블과 객체-관계 매핑으로 만들어요. 클래스마다 클래스 에이전트(CA_persistent, 그 상위 CB_persistent)가 생성되고, 정적 속성 AGENT로 그 유일한 인스턴스를 얻어요.", "매핑 방식: 업무 키(business key)로 매핑하면 테이블 PK 필드가 키 속성이 돼요. GUID(OS_GUID)로 매핑하면 클래스 GUID + 인스턴스 GUID로 된 OID로 객체를 구별하고, 이 OID로 영속 객체 참조를 DB에 저장할 수 있어요.", "상속: 하위 영속 클래스는 상위의 매핑을 물려받아요. 추가 속성을 따로 테이블에 매핑하는 수직 매핑과, 같은 테이블에 넣는 수평 매핑이 있어요.", "저장: 영속 객체의 변경은 COMMIT WORK 때 DB에 반영돼요. COMMIT WORK가 Persistence Service 메서드를 불러 변경을 모은 뒤 특별한 업데이트 함수 모듈을 IN UPDATE TASK로 등록하고 업데이트를 시작해요."],
  g: [
    ["클래스 에이전트 주요 메서드", [
      ["CREATE_PERSISTENT( 키 )", "새 영속 객체 만들기 (COMMIT WORK 때 INSERT)", ""],
      ["GET_PERSISTENT( 키 )", "DB의 객체를 불러오기", ""],
      ["DELETE_PERSISTENT( 키 )", "지우기 (COMMIT WORK 때 DELETE)", ""],
      ["CREATE_TRANSIENT / GET_TRANSIENT", "DB와 연결 없는 임시 객체", ""],
      ["IF_OS_FACTORY~REFRESH_PERSISTENT, ~RELEASE", "다시 읽기 표시, 관리에서 빼기", ""],
      ["IF_OS_CA_PERSISTENCY~GET_PERSISTENT_BY_OID / _BY_KEY / _BY_QUERY", "OID, 키, 쿼리로 불러오기", ""]
    ]],
    ["관리 상태 (OSCON_OSTATUS_...)", [
      ["0 NOT_LOADED", "대표 객체만 있고 데이터는 아직 안 읽어요", ""],
      ["1 NEW / 2 LOADED", "새 영속 객체 / 다 읽은 객체", ""],
      ["3 CHANGED / 4 DELETED", "바뀐 객체 / 지운 객체", ""],
      ["10 TRANSIENT / 12 LOADING", "임시 객체 / 읽는 중", ""]
    ], ["값", "상태", "비고"]],
    ["예외 (CX_OS_... , CX_DYNAMIC_CHECK)", [
      ["CX_OS_OBJECT_NOT_FOUND / _EXISTING / _NOT_EXISTING", "객체 없음 / 이미 있음 / 없는 객체 사용", ""],
      ["CX_OS_CHECK_AGENT_FAILED", "검사 에이전트가 거부", ""],
      ["CX_OS_QUERY_ERROR", "쿼리 오류", ""],
      ["CX_OS_TRANSACTION", "트랜잭션 오류", ""]
    ]]
  ],
  n: [
    "Mapping Assistant 지원이 끝나서 새 매핑은 만들지 않아요. 지금은 ABAP SQL이나 RAP을 써요."
  ],
  chk: [
    "CX_OS_TRANSACTION 등 하위 예외 클래스 이름 전체는 원문 계층도에서 확인해요."
  ],
  src: [
    "abenabap_object_services_persist.htm",
    "abenos_persistence_terms.htm",
    "abenos_persistence_comps.htm",
    "abenos_persistence_state.htm",
    "abenos_persistence_mapping.htm",
    "abenos_persistence_inheritance.htm",
    "abenos_persistence_refs.htm",
    "abenos_persistence_commit.htm",
    "abenos_exceptions.htm"
  ]
},
"OS: Transaction Service": {
  lvl: "심화", pre: [],
  g: [
    ["주요 메서드", [
      ["CL_OS_SYSTEM=>INIT_AND_SET_MODES", "트랜잭션 모드 설정 (프로그램당 한 번, OS 사용 전)", ""],
      ["CL_OS_SYSTEM=>GET_TRANSACTION_MANAGER", "트랜잭션 관리자 (IF_OS_TRANSACTION_MANAGER)", ""],
      ["CREATE_TRANSACTION, GET_CURRENT_TRANSACTION, GET_TOP_TRANSACTION", "트랜잭션 만들기·얻기", ""],
      ["START / END / UNDO", "시작 / 끝내기(최상위면 COMMIT WORK) / 되돌리기", ""],
      ["END_AND_CHAIN / UNDO_AND_CHAIN", "끝내거나 되돌리고 바로 새 트랜잭션 시작", ""],
      ["REGISTER_CHECK_AGENT", "저장 전에 IF_OS_CHECK~IS_CONSISTENT를 부를 검사 에이전트 등록", ""]
    ]],
    ["트랜잭션 모드", [
      ["호환 모드 (E_EXTERNAL_COMMIT = OSCON_TRUE)", "옛 SAP LUW 안에서 써요. COMMIT WORK를 직접 써야 반영돼요. 최상위 트랜잭션은 자동으로 생겨요", ""],
      ["객체지향 모드 (OSCON_FALSE)", "최상위 트랜잭션의 END가 COMMIT WORK를 일으켜요. 트랜잭션 안에서 COMMIT WORK 금지예요.", ""]
    ]]
  ],
  n: [
    "하위 트랜잭션은 감싼 트랜잭션 안에서 끝내야 하고, 끝나도 COMMIT WORK가 일어나지 않아요.",
    "옛 프로그램에서 OS를 처음 쓰면 호환 모드의 최상위 트랜잭션이 자동으로 시작돼요.",
    "검사 에이전트가 OSCON_FALSE를 돌려주면 예외가 나요.",
    "나머지 옵션과 주의는 [[OS: Transaction Service, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenos_transaction_terms.htm",
    "abenos_transaction_comps.htm",
    "abenos_transaction_mode.htm",
    "abenos_transaction_nesting.htm",
    "abenos_transaction_luw.htm",
    "abenos_transaction_check.htm"
  ]
},
"OS: Query Service": {
  lvl: "심화", pre: [],
  g: [
    ["주요 메서드", [
      ["CL_OS_SYSTEM=>GET_QUERY_MANAGER", "쿼리 관리자 (IF_OS_QUERY_MANAGER)", ""],
      ["CREATE_QUERY( i_filter, i_parameters, i_ordering )", "쿼리 조건·파라미터·정렬 조건을 글자로 넘겨 쿼리 만들기", ""],
      ["IF_OS_QUERY~SET_FILTER_EXPR, SET_ORDERING_EXPR, PARSE", "쿼리 조건을 바꾸거나 검사", ""],
      ["IF_OS_QUERY_EXPR_FACTORY~CREATE_OPERATOR_EXPR, CREATE_LIKE_EXPR, CREATE_AND_EXPR ...", "조건식을 객체로 조립", ""],
      ["GET_PERSISTENT_BY_QUERY( i_query [i_par1 ...] )", "클래스 에이전트에서 실행. 결과는 객체 참조 테이블", ""]
    ]],
    ["쿼리 조건", [
      ["비교 (=, <>, <, > ...)", "공개 영속 속성과 값·파라미터(PAR1 ...)", "SEATSOCC > PAR1"],
      ["LIKE, IS NULL", "WHERE 조건과 같은 의미", ""],
      ["EQUALSREF", "영속 객체 참조 속성 비교", ""],
      ["AND, OR, NOT, ( )", "조합", ""],
      ["정렬 조건", "속성 ASCENDING | DESCENDING ...", "FLDATE DESCENDING"]
    ]]
  ],
  n: [
    "실행할 때 안에서 WHERE 조건이 있는 SELECT가 만들어져요. 조건의 속성은 그 영속 클래스의 공개 영속 속성이어야 해요(아니면 예외)."
  ],
  src: [
    "abenos_query_terms.htm",
    "abenos_query_comps.htm",
    "abenos_query_filter_cond.htm",
    "abenos_query_sort_cond.htm"
  ]
}
});
