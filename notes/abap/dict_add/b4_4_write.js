// ===== 원본 전체 묶음 4: DB 접근(ABAP SQL)·파일 (4) 쓰기, LOB 핸들 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["ABAP SQL 쓰기: 대상 (target, 동적 테이블 이름)","abapiumd_target.htm","sql",0,"INSERT, UPDATE, MODIFY, DELETE가 바꿀 DB 테이블(또는 DDIC Table View)을 정해요. 이름을 정적으로 쓰거나 괄호 안 변수로 실행 중에 정하고, 뒤에 클라이언트 옵션을 붙일 수 있어요.","DATA(gv_tab) = `ZLOG`.\n\nINSERT (gv_tab) FROM @gs_log.\n\nDELETE FROM (gv_tab)\n  WHERE created_on < @gv_limit.",""],
["UPDATE dbtab, SET 식 (col = f, col = col + f)","abapupdate_set_expression.htm","sql",0,"UPDATE ... SET 뒤에 쓰는 변경 식이에요. 값을 넣거나(col = f), 지금 값에 더하거나 빼요(col = col + f, col = col - f). 쉼표로 여러 개를 쓰고, 컬럼 하나는 한 번만 써요.","UPDATE sflight\n  SET seatsocc = seatsocc + @gv_booked,\n      price    = @gv_new_price\n  WHERE carrid = @gv_carrid\n    AND connid = @gv_connid\n    AND fldate = @gv_date.",""],
["UPDATE dbtab, SET INDICATORS","abapupdate_set_indicator.htm","sql",0,"UPDATE FROM wa/itab로 고칠 때 모든 필드를 덮어쓰지 않고, 표시(X)한 필드만 바꿔요. 원본 구조의 마지막 성분에 컬럼마다 표시용 성분을 가진 하위 구조(set_ind)를 둬요. 7.55부터예요.","TYPES ty_upd TYPE sflight WITH INDICATORS set_ind TYPE abap_bool.\nDATA gs_upd TYPE ty_upd.\n\ngs_upd = CORRESPONDING #( gs_flight ).\ngs_upd-price = '999.00'.\ngs_upd-set_ind-price = abap_true.        \" price만 바꿔요\n\nUPDATE sflight FROM @gs_upd INDICATORS SET STRUCTURE set_ind.",""],
["INSERT, MODIFY dbtab FROM ( SELECT ... )","abapinsert_from_select.htm","sql",0,"서브쿼리 결과를 바로 DB 테이블에 넣거나(INSERT) 넣고 고쳐요(MODIFY). 데이터를 ABAP으로 가져오지 않아서 빨라요.","INSERT zsflight_copy FROM (\n  SELECT FROM sflight\n    FIELDS carrid, connid, fldate, seatsocc\n    WHERE fldate < @gv_limit ).\n\nMODIFY zcarr_sum FROM (\n  SELECT FROM sflight\n    FIELDS carrid, SUM( seatsocc ) AS occ\n    GROUP BY carrid ).",""],
["ABAP SQL: LOB 핸들 (스트리밍·로케이터)","abenstreams_locators.htm","sql",0,"STRING, RAWSTRING 같은 큰 값(LOB)을 통째로 옮기지 않고 조금씩 읽고 쓰는 방법이에요. 리더·라이터 스트림은 조각 단위로 처리하고, 로케이터는 DB에 있는 LOB의 일부나 길이를 바로 알아내요.","DATA lo_reader TYPE REF TO cl_abap_db_x_reader.\n\nSELECT SINGLE picture\n  FROM demo_blob_table\n  WHERE name = @gv_name\n  INTO @lo_reader.\n\nWHILE lo_reader->data_available( ).\n  DATA(gv_part) = lo_reader->read( 1000 ).\nENDWHILE.\nlo_reader->close( ).",""],
["INSERT, UPDATE, MODIFY dbtab: LOB 핸들 (라이터 스트림)","abenium_lob.htm","sql",0,"INSERT, UPDATE, MODIFY에서 LOB 컬럼을 라이터 스트림으로 조금씩 쓰거나, 로케이터로 다른 LOB를 DB 안에서 복사해요.","DATA lo_writer TYPE REF TO cl_abap_db_c_writer.\n\nUPDATE demo_lob_table SET clob1 = @lo_writer WHERE key1 = 'A'.\nlo_writer->write( `첫 조각` ).\nlo_writer->write( `둘째 조각` ).\nlo_writer->close( ).",""]
);

Object.assign(DETAIL, {
"ABAP SQL 쓰기: 대상 (target, 동적 테이블 이름)": {
  lvl: "심화", pre: ["INSERT dbtab", "UPDATE", "MODIFY dbtab"],
  p: ["쓰기 문장은 [[INSERT dbtab]], [[UPDATE]], [[MODIFY dbtab]], [[DELETE dbtab]]예요. 모두 대상 뒤에 클라이언트 옵션([[ABAP SQL: 클라이언트 처리 (USING CLIENT, CLIENTS)]])과 연결 옵션([[ABAP SQL: CONNECTION (DB 연결 지정)]])을 붙일 수 있어요.", "쓰기는 지금 DB LUW 안에서 바로 실행돼요. 확정은 [[COMMIT WORK]], 취소는 [[ROLLBACK WORK]]로 해요. 여러 화면에 걸친 변경은 [[CALL FUNCTION ... IN UPDATE TASK]]로 모아서 실행해요.", "RAP의 BDEF 파생 타입으로 만든 구조·테이블을 쓸 때는 끝에 MAPPING FROM ENTITY를 붙여 컬럼 이름을 매핑해요."],
  g: [
    ["대상", [
      ["dbtab", "ABAP Dictionary의 DB 테이블", "INSERT scarr FROM @ls"],
      ["view", "DB 테이블 하나만 참조하고 변경이 허용된 DDIC Table View. External View, CDS 엔티티는 안 돼요", ""],
      ["(target_syntax)", "글자 변수나 글자 테이블로 이름 지정. 대소문자 상관없음. 오류는 CX_SY_DYNAMIC_OSQL_ERROR", "UPDATE (gv_tab) FROM @ls"],
      ["MAPPING FROM ENTITY", "BDEF 파생 타입 구조·테이블의 필드를 매핑해요", "INSERT ztab FROM @ls MAPPING FROM ENTITY"]
    ]]
  ],
  n: [
    "View는 키 필드가 앞에 모여 있는 것만 쓸 수 있어요.",
    "동적 테이블 이름은 외부 입력을 그대로 쓰지 말고 CL_ABAP_DYN_PRG로 검사해요."
  ],
  src: [
    "abenabap_sql_writing.htm"
  ]
},
"UPDATE dbtab, SET 식 (col = f, col = col + f)": {
  lvl: "심화", pre: [],
  g: [
    ["모양", [
      ["col = f", "값 넣기. f는 리터럴, 호스트 변수·식, 내장 함수, CAST, 같은 테이블의 다른 컬럼(dbtab~comp)", "price = @gv_price"],
      ["col = col + f / col = col - f", "지금 값에 더하기·빼기 (숫자 컬럼)", "seatsocc = seatsocc + 1"],
      ["(expr_syntax)", "변경 식을 동적으로", "SET (gv_set)"],
      ["col = @lo_writer / @lo_locator", "LOB 컬럼에 라이터 스트림·로케이터", ""]
    ]]
  ],
  n: [
    "WHERE를 안 쓰면 테이블(지금 클라이언트)의 모든 줄이 바뀌어요.",
    "f를 컬럼 타입으로 바꿀 때 값을 잃으면 안 돼요. 변환 오류는 잡을 수 없는 예외가 될 수 있어요. 더하기·빼기로 범위를 넘으면 DB 오류(CX_SY_OPEN_SQL_DB)예요.",
    "클라이언트 컬럼과 PK 필드도 SET으로 바꿀 수는 있지만, 바꾼 결과가 중복 키면 sy-subrc = 4예요."
  ],
  chk: [
    "PK 필드를 SET으로 바꿀 때의 정확한 제한은 원문에서 확인해요."
  ]
},
"UPDATE dbtab, SET INDICATORS": {
  lvl: "심화", pre: [],
  g: [
    ["모양", [
      ["INDICATORS SET STRUCTURE set_ind", "set_ind에서 X(c) 또는 0x01(x)로 표시한 필드만 바꿔요", ""],
      ["INDICATORS NOT SET STRUCTURE set_ind", "반대: 표시한 필드만 빼고 바꿔요", ""],
      ["INDICATORS (indicator_syntax)", "동적 지정", ""]
    ]]
  ],
  n: [
    "set_ind는 원본 구조의 마지막 성분이어야 하고, DB 테이블 컬럼마다 c(1)이나 x(1) 성분이 하나씩 있어야 해요. 키 필드 자리도 있어야 하지만 키에는 효과가 없어요.",
    "TYPES ... WITH INDICATORS로 이런 구조를 쉽게 만들어요.",
    "SELECT에서 쓰는 BITFIELD는 UPDATE에서 못 써요. 표시 안 한 LOB 핸들 성분은 바뀌지 않지만 핸들은 꼭 닫아요.",
    "UPDATE FROM wa / FROM TABLE itab에만 쓸 수 있어요. 7.55 엄격 모드."
  ]
},
"INSERT, MODIFY dbtab FROM ( SELECT ... )": {
  lvl: "심화", pre: [],
  order: "{ FROM 소스 FIELDS 목록 | 목록 FROM 소스 } [WHERE] [GROUP BY] [HAVING] [ORDER BY [UP TO n ROWS [OFFSET o]]] [%_HINTS] [PRIVILEGED ACCESS]",
  g: [
    ["규칙", [
      ["컬럼 수", "클라이언트 컬럼을 빼고 PK 컬럼 수 이상, 대상 컬럼 수 이하", ""],
      ["컬럼 대응", "위치대로 대상 컬럼에 들어가요. 타입이 맞아야 해요", ""],
      ["클라이언트 종속 대상", "서브쿼리의 소스 중 하나는 클라이언트 종속이어야 해요", ""],
      ["USING [ALL] CLIENTS [IN] (서브쿼리)", "이때는 INSERT/MODIFY에 CLIENT SPECIFIED를 꼭 써야 해요", ""],
      ["기본·USING CLIENT (서브쿼리)", "SELECT 목록 첫 컬럼으로 클라이언트 컬럼을 쓰지 않아요", ""]
    ]]
  ],
  n: [
    "INSERT는 중복 키가 생기면 CX_SY_OPEN_SQL_DB 예외가 나요.",
    "MODIFY FROM 서브쿼리는 DB가 지원해야 해요(MODIFY_FROM_SELECT). 7.53 엄격 모드.",
    "서브쿼리에서 대상 테이블 자신을 읽을 수 있는지는 DB에 따라 달라요."
  ],
  chk: [
    "대상 테이블을 서브쿼리에서 읽을 때의 정확한 제한은 원문에서 확인해요."
  ]
},
"ABAP SQL: LOB 핸들 (스트리밍·로케이터)": {
  lvl: "심화", pre: [],
  p: ["LOB는 STRING(CLOB)·RAWSTRING(BLOB) 타입 컬럼이나 그런 값을 돌려주는 SQL 식이에요. 보통은 string, xstring 변수로 통째로 옮기지만, LOB 핸들을 쓰면 필요한 만큼만 옮겨요.", "리더 스트림(CL_ABAP_DB_C_READER, CL_ABAP_DB_X_READER)은 SELECT의 INTO에서 LOB 컬럼을 그 타입 참조 변수에 넣을 때만 만들어져요. 라이터 스트림(CL_ABAP_DB_C_WRITER, CL_ABAP_DB_X_WRITER)은 INSERT, UPDATE, MODIFY의 원본으로 참조 변수를 줄 때만 만들어져요.", "로케이터(CL_ABAP_DB_C_LOCATOR, CL_ABAP_DB_X_LOCATOR)도 SELECT의 INTO에서 만들어져요. GET_LENGTH, FIND, GET_SUBSTRING(CLOB), GET_BYTES(BLOB)로 LOB를 다 가져오지 않고 일부만 봐요. 다른 LOB에 로케이터를 넣어 DB 안에서 복사할 수도 있어요.", "참조 변수를 인터페이스(IF_ABAP_DB_LOB_HANDLE, IF_ABAP_DB_CLOB_HANDLE, IF_ABAP_DB_BLOB_HANDLE)로 선언했으면 어떤 클래스로 만들지 SELECT의 CREATING READER|LOCATOR FOR COLUMNS ...로 정해요."],
  g: [
    ["클래스·인터페이스", [
      ["CL_ABAP_DB_C_READER / CL_ABAP_DB_X_READER", "CLOB / BLOB 리더 스트림", "SELECT ... INTO @lo_reader"],
      ["CL_ABAP_DB_C_WRITER / CL_ABAP_DB_X_WRITER", "CLOB / BLOB 라이터 스트림", "UPDATE ... SET col = @lo_writer"],
      ["CL_ABAP_DB_C_LOCATOR / CL_ABAP_DB_X_LOCATOR", "CLOB / BLOB 로케이터", "SELECT ... INTO @lo_loc"],
      ["IF_ABAP_DB_READER / IF_ABAP_DB_WRITER", "스트림 종류와 상관없이 쓰는 인터페이스", ""],
      ["IF_ABAP_DB_LOB_HANDLE (CLOB_/BLOB_HANDLE)", "리더와 로케이터 공통 인터페이스. IF_ABAP_CLOSE_RESOURCE 포함", ""]
    ], ["이름", "뜻", "예"]],
    ["SELECT의 CREATING", [
      ["CREATING READER FOR COLUMNS c1 c2", "그 컬럼은 리더 스트림으로", ""],
      ["CREATING LOCATOR FOR ALL [OTHER] [BLOB|CLOB] COLUMNS", "그 종류 컬럼 모두 로케이터로", ""],
      ["CREATING (crea_syntax)", "동적 지정", ""]
    ]],
    ["닫기", [
      ["CLOSE( )", "명시적으로 닫아요 (IF_ABAP_CLOSE_RESOURCE)", "lo_reader->close( )"],
      ["ENDSELECT", "리더 스트림만 닫아요. 로케이터는 안 닫혀요", ""],
      ["DB LUW 끝", "리더·로케이터 모두 닫혀요", ""],
      ["닫힌 핸들 사용", "런타임 오류", ""]
    ]]
  ],
  n: [
    "로케이터는 DB 자원을 많이 써요. 다 쓰면 바로 CLOSE해요. 로케이터를 지원하지 않는 DB에서는 DB 인터페이스가 흉내 내요.",
    "스트림은 DB 자원을 덜 쓰지만, 인터널 테이블을 쓰는 문장(INTO TABLE 등)에서는 못 써요.",
    "열린 스트림은 16개까지예요. SELECT SINGLE로 연 리더 스트림이 열려 있으면 그 문장도 열린 채로 있어요(GET_STATEMENT_HANDLE로 상태 확인).",
    "나머지 옵션과 주의는 [[ABAP SQL: LOB 핸들 (스트리밍·로케이터), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenabap_sql_streaming.htm",
    "abenlocators.htm",
    "abenlob_interfaces.htm",
    "abenselect_into_lob_handles.htm",
    "abapselect_creating.htm"
  ]
},
"INSERT, UPDATE, MODIFY dbtab: LOB 핸들 (라이터 스트림)": {
  lvl: "심화", pre: [],
  g: [
    ["방법", [
      ["라이터 스트림", "LOB 핸들 구조의 writer 성분 또는 SET col = @writer. 문장 실행 뒤 write( )로 조각을 쓰고 close( )", ""],
      ["로케이터", "SELECT로 얻은 로케이터를 원본으로 주면 그 LOB를 DB 안에서 복사해요", ""],
      ["sy-subrc = 2", "라이터 스트림이 있으면 LOB 아닌 성분이 아직 안 쓰였을 수 있어요. 스트림을 닫을 때 쓰여요 (DB에 따라)", ""]
    ]]
  ],
  n: [
    "라이터 스트림은 꼭 닫아요. 닫기 전에 DB 커밋이 일어나면 오류가 나요.",
    "INSERT ... FROM TABLE처럼 인터널 테이블을 쓰는 문장에는 라이터 스트림을 못 써요."
  ],
  chk: [
    "라이터 스트림과 MODIFY의 조합 제한 등 세부 규칙은 원문 Restriction 부분에서 확인해요."
  ]
}
});
