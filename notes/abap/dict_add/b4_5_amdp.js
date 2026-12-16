// ===== 원본 전체 묶음 4: DB 접근(ABAP SQL)·파일 (5) AMDP =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["AMDP (ABAP Managed Database Procedures)","abenamdp.htm","sql",0,"DB 프로시저와 DB 함수를 ABAP 클래스의 메서드로 만들고 관리하는 프레임워크예요. 메서드 본문을 SAP HANA의 SQLScript로 쓰고, ABAP에서는 일반 메서드처럼 불러요. 지금은 SAP HANA DB만 지원해요.","CLASS zcl_flight_amdp DEFINITION PUBLIC FINAL CREATE PUBLIC.\n  PUBLIC SECTION.\n    INTERFACES if_amdp_marker_hdb.\n    TYPES tt_carr TYPE STANDARD TABLE OF scarr WITH EMPTY KEY.\n    METHODS get_carr\n      IMPORTING VALUE(iv_client) TYPE mandt\n      EXPORTING VALUE(et_carr)   TYPE tt_carr.\nENDCLASS.\n\nCLASS zcl_flight_amdp IMPLEMENTATION.\n  METHOD get_carr BY DATABASE PROCEDURE FOR HDB LANGUAGE SQLSCRIPT\n                  OPTIONS READ-ONLY USING scarr.\n    et_carr = SELECT * FROM scarr WHERE mandt = :iv_client;\n  ENDMETHOD.\nENDCLASS.",""],
["METHOD ... BY DATABASE PROCEDURE / FUNCTION","abapmethod_by_db_proc.htm","sql",0,"메서드 구현에 이 옵션을 붙이면 AMDP 메서드가 돼요. 어느 DB(FOR HDB)용인지, 어떤 언어(LANGUAGE SQLSCRIPT)로 썼는지, 어떤 DB 객체를 쓰는지(USING)를 적어요.","METHOD get_flights BY DATABASE PROCEDURE\n                   FOR HDB\n                   LANGUAGE SQLSCRIPT\n                   OPTIONS READ-ONLY\n                   USING sflight.\n  et_flight = SELECT carrid, connid, fldate, seatsocc\n                FROM sflight\n                WHERE mandt = :iv_client AND carrid = :iv_carrid;\nENDMETHOD.",""],
["AMDP 프로시저 구현 (procedure)","abenamdp_procedure_methods.htm","sql",0,"RETURNING 없는 AMDP 메서드예요. DB 프로시저가 되고, IMPORTING·EXPORTING·CHANGING 파라미터를 모두 값 전달(VALUE)로 써요.","CLASS-METHODS calc_occ\n  IMPORTING VALUE(iv_client) TYPE mandt\n            VALUE(iv_carrid) TYPE s_carr_id\n  EXPORTING VALUE(ev_occ)    TYPE i\n  RAISING   cx_amdp_execution_error.",""],
["AMDP 함수 구현 (테이블 함수, 스칼라 함수)","abenamdp_function_methods.htm","sql",0,"RETURNING이 있는 AMDP 메서드로 DB 함수를 만들어요. 테이블을 돌려주는 테이블 함수와 값 하나를 돌려주는 스칼라 함수가 있어요. CDS 테이블 함수·스칼라 함수를 구현할 때는 FOR TABLE FUNCTION / FOR SCALAR FUNCTION으로 선언해요.","CLASS-METHODS get_conn FOR TABLE FUNCTION demo_cds_tabfunc.\n\nMETHOD get_conn BY DATABASE FUNCTION FOR HDB LANGUAGE SQLSCRIPT\n                OPTIONS READ-ONLY USING spfli.\n  RETURN SELECT mandt AS client, carrid, connid\n           FROM spfli WHERE mandt = :p_client;\nENDMETHOD.\n\n\" ABAP에서는 CDS 테이블 함수를 SELECT로 읽어요\nSELECT * FROM demo_cds_tabfunc( p_client = @sy-mandt ) INTO TABLE @DATA(lt).",""],
["AMDP OPTIONS (READ-ONLY, CDS SESSION CLIENT)","abapmethods_amdp_options.htm","sql",0,"전역 클래스·인터페이스의 METHODS 선언에 AMDP 메서드 성질을 적어요. READ-ONLY(읽기만), CDS SESSION CLIENT(세션 변수 CDS_CLIENT 설정), CLIENT INDEPENDENT(클라이언트 무관)가 있어요.","CLASS-METHODS read_flights\n  AMDP OPTIONS READ-ONLY CDS SESSION CLIENT iv_client\n  IMPORTING VALUE(iv_client) TYPE mandt\n  EXPORTING VALUE(et_flight) TYPE tt_flight.",""],
["AMDP 매크로 ($ABAP.type, $ABAP.schema)","abenamdp_macros.htm","sql",0,"SQLScript 본문에서 ABAP 쪽 정보를 쓰는 미리 정의된 매크로예요. \"$ABAP.type( 타입 )\"은 ABAP 타입을 HANA 타입으로, \"$ABAP.schema( 이름 )\"은 논리 스키마를 실제 스키마 이름으로 바꿔요.","METHOD calc BY DATABASE PROCEDURE FOR HDB LANGUAGE SQLSCRIPT\n            USING SCHEMA zlog_schema OBJECTS zlog_tab.\n  DECLARE lv_cnt \"$ABAP.type( i )\";\n  SELECT COUNT(*) INTO lv_cnt\n    FROM \"$ABAP.schema( zlog_schema )\".zlog_tab;\nENDMETHOD.",""],
["AMDP: 클라이언트 처리와 DB 연결","abenamdp_client_handling.htm","sql",0,"AMDP는 클라이언트를 자동으로 처리하지 않아요. 보통 클라이언트를 입력 파라미터로 받아 WHERE에 직접 써요. DB 연결은 기본으로 표준 연결이고, connection 파라미터(DBCON_NAME)로 서비스 연결 R/3*이름을 줄 수 있어요.","METHODS get_carr\n  IMPORTING VALUE(iv_client)  TYPE mandt\n            VALUE(connection) TYPE dbcon_name DEFAULT ''\n  EXPORTING VALUE(et_carr)    TYPE tt_carr.\n\nlo_amdp->get_carr( EXPORTING iv_client = sy-mandt\n                             connection = 'R/3*AMDP_LOG'\n                   IMPORTING et_carr = DATA(lt_carr) ).",""],
["AMDP 예외 클래스 (CX_AMDP_...)","abenamdp_exceptions.htm","sql",0,"AMDP 프로시저를 부를 때 잡을 수 있는 예외는 CX_AMDP_로 시작해요. 모두 CX_DYNAMIC_CHECK 하위라서, 메서드 선언에 RAISING으로 적어야 잡을 수 있어요.","METHODS run\n  IMPORTING VALUE(iv_client) TYPE mandt\n  RAISING   cx_amdp_error.\n\nTRY.\n    lo_amdp->run( sy-mandt ).\n  CATCH cx_amdp_execution_error INTO DATA(lx_exec).\n  CATCH cx_amdp_error INTO DATA(lx_amdp).\nENDTRY.",""]
);

Object.assign(DETAIL, {
"AMDP (ABAP Managed Database Procedures)": {
  lvl: "심화", pre: ["METHOD ... BY DATABASE PROCEDURE / FUNCTION"],
  p: ["AMDP 클래스는 태그 인터페이스 IF_AMDP_MARKER_HDB를 구현한 전역 클래스예요. 일반 메서드와 AMDP 메서드를 같이 가질 수 있어요. 편집은 ADT(Eclipse)에서만 돼요.", "AMDP 메서드는 두 종류예요. RETURNING이 없으면 [[AMDP 프로시저 구현 (procedure)]], 있으면 [[AMDP 함수 구현 (테이블 함수, 스칼라 함수)]]이에요. 구현할 때 [[METHOD ... BY DATABASE PROCEDURE / FUNCTION]]으로 표시해요. 생성자는 AMDP 메서드가 될 수 없어요.", "처음 호출할 때 ABAP 런타임이 DB에 프로시저·함수를 만들거나 고쳐요. 실행은 DB에서 하고, 파라미터는 Native SQL 인터페이스로 넘어가요. 지금 시스템의 표준 DB가 그 DB 종류가 아니면 런타임 오류예요.", "상속: 인터페이스 메서드나 재정의한 메서드도 AMDP 메서드로 구현할 수 있어요. 상위 클래스나 인터페이스에 태그 인터페이스가 있으면 하위 클래스에도 적용돼요.", "AMDP BAdI: 필터가 없고 대체(fallback) 구현 클래스가 꼭 있는 BAdI예요. 모든 메서드가 AMDP 프로시저이고 GET BADI, CALL BADI로 불러요. 다른 AMDP 메서드에서는 BAdI 구현 클래스 이름으로 USING에 적고 불러요."],
  g: [
    ["호출 방법", [
      ["AMDP 프로시저", "일반 메서드처럼 호출", "lo->get_carr( ... )"],
      ["AMDP 스칼라 함수", "함수형 메서드처럼 호출", "DATA(v) = lcl=>f( ... )"],
      ["AMDP 테이블 함수 (CDS 테이블 함수)", "CDS 테이블 함수를 ABAP SQL로 SELECT", "SELECT * FROM demo_cds_tabfunc( ... )"],
      ["다른 AMDP 메서드에서", "USING에 적고 SQLScript로 호출", "CALL \"ZCL_FLIGHT_AMDP=>GET_CARR\"( ... );"]
    ]]
  ],
  n: [
    "AMDP는 ABAP SQL로 할 수 없는 HANA 기능이 필요할 때 써요. 먼저 ABAP SQL과 CDS로 해결할 수 있는지 봐요.",
    "지금 DB가 AMDP를 지원하는지는 CL_ABAP_DBFEATURES의 CALL_AMDP_METHOD로 확인해요.",
    "옛 DB 프로시저 프록시와 CALL DATABASE PROCEDURE를 대신하는 기술이에요."
  ],
  src: [
    "abenamdp_classes.htm",
    "abenamdp_methods.htm",
    "abenamdp_inheritance.htm",
    "abenamdp_calls.htm",
    "abenamdp_badis.htm"
  ]
},
"METHOD ... BY DATABASE PROCEDURE / FUNCTION": {
  lvl: "기본", pre: [],
  order: "METHOD meth BY DATABASE PROCEDURE|FUNCTION|GRAPH WORKSPACE FOR db LANGUAGE db_lang [OPTIONS ...] [USING ...] [USING SCHEMA s OBJECTS ...].",
  g: [
    ["옵션", [
      ["BY DATABASE PROCEDURE", "AMDP 프로시저 구현", ""],
      ["BY DATABASE FUNCTION", "AMDP 함수 구현 (테이블·스칼라)", ""],
      ["BY DATABASE GRAPH WORKSPACE", "그래프 워크스페이스 (FOR DDL OBJECT 메서드)", ""],
      ["FOR HDB", "SAP HANA. 클래스에 IF_AMDP_MARKER_HDB 필요", ""],
      ["LANGUAGE SQLSCRIPT | SQL | GRAPH", "SQLScript / DDL / GraphScript", ""],
      ["OPTIONS READ-ONLY", "읽기만. 함수와 L 프로시저는 꼭 필요", ""]
    ]],
    ["ABAP 타입 → HANA 타입 (일부)", [
      ["i / int8 / b, s", "INTEGER / BIGINT / SMALLINT", ""],
      ["p( len ) DECIMALS dec", "DECIMAL( 2len-1, dec )", ""],
      ["f", "DOUBLE", ""],
      ["c( len ), n( len )", "NVARCHAR( len )", "n은 계산 전에 숫자로 CAST"],
      ["string / xstring", "NCLOB / BLOB", ""],
      ["decfloat16/34", "VARBINARY( 8/16 ) (계산 불가)", ""]
    ], ["ABAP", "HANA", "비고"]]
  ],
  n: [
    "본문 제한: 비어 있으면 안 돼요. DDL(CREATE, DROP ...), TRUNCATE TABLE, LOCK TABLE, 로컬 임시 객체, COMMIT·ROLLBACK을 쓸 수 없어요. 트랜잭션은 ABAP 쪽에서 처리해요.",
    "테이블 버퍼링이 켜진 테이블에 쓰기를 하면 안 돼요. SQLScript 쓰기는 버퍼 동기화에 잡히지 않아요.",
    "SQLScript 본문은 DB에 CLASS=>METH 이름의 프로시저로 저장돼요. 정적 접근이면 Dictionary 필드 순서를 지켜 줘요.",
    "나머지 옵션과 주의는 [[METHOD ... BY DATABASE PROCEDURE / FUNCTION, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenamdp_hdb_sqlscript.htm",
    "abenamdp_hdb_sqlscript_mapping.htm",
    "abenamdp_hdb_graph.htm"
  ]
},
"AMDP 프로시저 구현 (procedure)": {
  lvl: "심화", pre: [],
  g: [
    ["파라미터 규칙", [
      ["타입", "제네릭 금지. 기본 타입이나 구조 줄(평평한)의 테이블 타입만", ""],
      ["열거형, DF16_SCL·DF34_SCL", "쓸 수 없어요", ""],
      ["전달 방식", "모두 VALUE( ) 값 전달. 참조 전달 금지예요.", "IMPORTING VALUE(iv_x)"],
      ["RETURNING", "없어야 해요 (있으면 함수 구현)", ""],
      ["예약 이름", "connection(DBCON_NAME 입력만), client(예약), endmethod(금지)", ""],
      ["RAISING", "CX_AMDP_... 예외만 선언해서 잡을 수 있어요. EXCEPTIONS 금지예요.", ""]
    ]]
  ],
  n: [
    "AMDP 프로시저 구현은 선언부에서는 일반 메서드와 같아요(정적·인스턴스, 아무 가시성). 구현의 BY DATABASE PROCEDURE로만 구별돼요.",
    "힌트 파라미터 이름이 틀리면 AMDP_CALL_HINT_ILL_PARAM 예외예요.",
    "나머지 옵션과 주의는 [[AMDP 프로시저 구현 (procedure), 세부]]에 모아 뒀어요."
  ]
},
"AMDP 함수 구현 (테이블 함수, 스칼라 함수)": {
  lvl: "심화", pre: [],
  g: [
    ["종류", [
      ["AMDP 테이블 함수 (AMDP 메서드용)", "RETURNING이 평평한 구조 줄의 테이블. 입력 파라미터만, connection 금지, RAISING 금지. 다른 AMDP 메서드에서만 써요", ""],
      ["AMDP 테이블 함수 (CDS 테이블 함수용)", "CLASS-METHODS meth FOR TABLE FUNCTION cds. PUBLIC에서만, 인터페이스 금지예요.", ""],
      ["AMDP 스칼라 함수 (AMDP 메서드용)", "RETURNING이 기본 타입. ABAP에서 함수형 메서드로 호출", ""],
      ["AMDP 스칼라 함수 (CDS 스칼라 함수용)", "CLASS-METHODS meth FOR SCALAR FUNCTION cds. 결과 변수 이름은 result", ""],
      ["FOR DDL OBJECT [OPTIONS CDS CLIENT REQUIRED]", "View, L 라이브러리, 그래프 워크스페이스 같은 DDL 객체용 정적 메서드. 파라미터 없음, ABAP에서 호출 안 돼요.", ""]
    ]]
  ],
  n: [
    "FOR TABLE FUNCTION: CDS 테이블 함수의 입력 파라미터가 메서드의 필수 입력 파라미터가 되고, 요소들이 result라는 표준 테이블(빈 키) 반환값이 돼요. CDS 쪽에는 IMPLEMENTED BY METHOD로 이 메서드를 적어요.",
    "FOR SCALAR FUNCTION: CDS 스칼라 함수 구현 참조(타입 SQL)의 AMDP Reference에 클래스와 메서드를 적어요. 지금은 클라이언트 처리가 없어서 클라이언트 무관 객체만 읽을 수 있어요.",
    "함수 구현은 OPTIONS READ-ONLY가 꼭 있어야 해요."
  ],
  src: [
    "abapclass-methods_for_tabfunc.htm",
    "abapclass-methods_for_scalfunc.htm",
    "abapclass-methods_for_ddl_object.htm"
  ]
},
"AMDP OPTIONS (READ-ONLY, CDS SESSION CLIENT)": {
  lvl: "심화", pre: [],
  g: [
    ["옵션", [
      ["READ-ONLY", "본문에서 읽기만 돼요. READ-ONLY인 다른 AMDP 메서드만 부를 수 있어요", ""],
      ["CDS SESSION CLIENT clnt", "ABAP에서 부를 때 세션 변수 CDS_CLIENT($session.client)를 입력 파라미터 clnt 값으로 설정", "CDS SESSION CLIENT iv_client"],
      ["CDS SESSION CLIENT CURRENT", "CDS_CLIENT를 sy-mandt(로그온 클라이언트)로", ""],
      ["CLIENT INDEPENDENT", "클라이언트 무관 구현. USING에 클라이언트 무관 객체만", ""]
    ]]
  ],
  n: [
    "태그 인터페이스가 있는 전역 클래스·인터페이스에서만 써요. 로컬 클래스, 생성자, 이벤트 핸들러, REDEFINITION, FOR TABLE/SCALAR FUNCTION 메서드에는 못 써요.",
    "AMDP OPTIONS를 썼는데 일반 ABAP으로 구현하면 옵션은 무시되지만 파라미터 제한은 그대로예요.",
    "세션 변수는 ABAP에서 부를 때만 설정돼요. 다른 AMDP 메서드에서 부르면 바뀌지 않아요."
  ]
},
"AMDP 매크로 ($ABAP.type, $ABAP.schema)": {
  lvl: "심화", pre: [],
  g: [
    ["매크로", [
      ["\"$ABAP.type( [name =] abap_type )\"", "ABAP 기본·TYPES·Dictionary 기본 타입을 HANA 타입으로 바꿔요", "\"$ABAP.type( int8 )\" → BIGINT"],
      ["\"$ABAP.schema( [name =] s [quote = SINGLE|DOUBLE] )\"", "논리 스키마를 실제 스키마 이름으로. :abap_db_schema에 매핑되면 스키마 부분을 지워요", ""]
    ]]
  ],
  n: [
    "매크로는 큰따옴표 안에 써요. $ABAP은 대소문자를 구분하고 매크로 이름은 구분하지 않아요.",
    "이 두 개 말고 다른 매크로는 없고, 직접 만들 수도 없어요.",
    "$ABAP.schema를 쓰면 메서드에 USING SCHEMA ... OBJECTS ...를 꼭 적어요. 논리 스키마 설명은 [[SAP HANA 논리 스키마 (Logical Schema)]]를 봐요."
  ],
  src: [
    "abenamdp_abap_types.htm",
    "abenamdp_logical_db_schemas.htm"
  ]
},
"AMDP: 클라이언트 처리와 DB 연결": {
  lvl: "심화", pre: [],
  g: [
    ["클라이언트", [
      ["입력 파라미터로 받기", "권장. WHERE mandt = :iv_client", ""],
      ["세션 변수 CLIENT", "늘 sy-mandt 값", "SESSION_CONTEXT('CLIENT')"],
      ["세션 변수 CDS_CLIENT", "기본은 CLIENT와 같고 USING CLIENT나 AMDP OPTIONS CDS SESSION CLIENT로 바뀌어요", ""]
    ]],
    ["DB 연결 (connection 파라미터, DBCON_NAME)", [
      ["초깃값 또는 DEFAULT", "표준 연결", ""],
      ["R/3*name", "표준 DB에 대한 서비스 연결 (별도 DB LUW)", "'R/3*AMDP_LOG'"],
      ["R/3*AMDP_SYNC, R/3*AMDP_ADBC", "AMDP 프레임워크 전용. 쓰면 안 돼요", ""],
      ["다른 이름", "예외", ""]
    ]]
  ],
  n: [
    "세션 변수로 클라이언트를 읽는 방법은 ABAP에서만 부르고 그 클라이언트 데이터만 읽는다는 보장이 있을 때만 써요.",
    "AMDP는 늘 표준 DB에서 실행돼요. 다른 DB의 프로시저는 ADBC나 CALL DATABASE PROCEDURE로 불러요.",
    "connection 파라미터는 프로시저 구현에만 있어요(테이블 함수는 안 돼요)."
  ],
  src: [
    "abenamdp_db_connections.htm"
  ]
},
"AMDP 예외 클래스 (CX_AMDP_...)": {
  lvl: "심화", pre: [],
  g: [
    ["계층 (CX_AMDP_ERROR 아래)", [
      ["CX_AMDP_VERSION_ERROR", "버전 불일치 (CX_AMDP_VERSION_MISMATCH)", ""],
      ["CX_AMDP_CREATION_ERROR", "DB 프로시저 생성 실패 (..._GENERATE_FAILED, ..._CREATE_FAILED, CX_AMDP_NATIVE_DBCALL_FAILED, CX_AMDP_WRONG_DBSYS)", ""],
      ["CX_AMDP_EXECUTION_ERROR", "실행 실패 (CX_AMDP_EXECUTION_FAILED, CX_AMDP_IMPORT_TABLE_ERROR, CX_AMDP_RESULT_TABLE_ERROR)", ""],
      ["CX_AMDP_CONNECTION_ERROR", "연결 오류 (CX_AMDP_NO_CONNECTION, ..._NO_CONNECTION_FOR_CALL, CX_AMDP_WRONG_CONNECTION)", ""]
    ], ["클래스", "뜻", "예"]]
  ],
  n: [
    "RAISING에 적지 않은 AMDP 예외는 잡을 수 없어요(런타임 오류)."
  ]
}
});
