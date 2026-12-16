// ===== 원본 전체 묶음 4: DB 접근(ABAP SQL)·파일 (8) 데이터 클러스터, ABAP 파일 인터페이스 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["데이터 클러스터 (Data Cluster)","abendata_cluster.htm","file",0,"여러 데이터 객체를 이름 붙여 한 덩어리로 묶어 저장한 것이에요. EXPORT로 저장하고 IMPORT로 읽고 DELETE FROM으로 지워요. 저장 위치는 xstring, 인터널 테이블, ABAP 메모리, DB의 Export/Import 테이블, 공유 메모리예요.","EXPORT carrid = gv_carrid\n       flights = gt_flight\n  TO MEMORY ID 'ZFLIGHT_SEL'.\n\n\" 다른 프로그램(같은 세션)에서\nIMPORT carrid = gv_carrid\n       flights = gt_flight\n  FROM MEMORY ID 'ZFLIGHT_SEL'.\nIF sy-subrc = 4.\n  \" 클러스터가 없어요\nENDIF.",""],
["Export/Import 테이블 (INDX 형식)","abenexport_data_cluster_indx.htm","file",0,"EXPORT ... TO DATABASE / SHARED MEMORY / SHARED BUFFER에 쓰는, 정해진 구조의 DB 테이블이에요. MANDT, RELID(영역 2자리), ID 키 필드, (SRTF2), 사용자 필드, CLUSTD(클러스터 데이터) 순서로 만들어요. SAP 표준 예로 INDX가 있어요.","\" 한 줄 형식 테이블 zindx_blob: MANDT, RELID, SRTFD, (사용자 필드), CLUSTD (RAWSTRING)\nDATA gs_wa TYPE zindx_blob.\ngs_wa-created_by = sy-uname.\n\nEXPORT result = gt_result\n  TO DATABASE zindx_blob(zr) FROM gs_wa ID 'REPORT_2026'.\n\nIMPORT result = gt_result\n  FROM DATABASE zindx_blob(zr) TO gs_wa ID 'REPORT_2026'.",""],
["IMPORT, 변환 옵션 (ACCEPTING PADDING ...)","abapimport_conversion.htm","file",0,"저장할 때와 타입이 조금 다른 변수로 데이터 클러스터를 읽을 수 있게 해 주는 옵션이에요. 더 긴 필드(PADDING), 더 짧은 구조(TRUNCATION), 구조 경계 무시, 코드 페이지 변환 오류 무시 등이 있어요.","IMPORT data = gs_new_struc\n  FROM DATABASE zindx_blob(zr) ID 'OLD_DATA'\n  ACCEPTING PADDING\n  ACCEPTING TRUNCATION\n  IGNORING CONVERSION ERRORS REPLACEMENT CHARACTER '#'.",""],
["CL_ABAP_EXPIMP_UTILITIES","abencl_abap_expimp.htm","file",0,"데이터 클러스터 문장을 보완하는 시스템 클래스예요. ID나 영역을 일부만 알 때 전체 키 찾기, 일부 키로 여러 클러스터 지우기, 릴리스별 내부 형식 바꾸기, DATA BUFFER에서 읽을 때 대상 객체를 동적으로 만들기를 해요.","DATA(gt_objects) = cl_abap_expimp_utilities=>dbuf_import_create_data( dbuf = gv_xstr ).\n\" 클러스터 안의 이름과 새로 만든 데이터 객체 참조 목록",""],
["ABAP 파일 인터페이스","abenabap_language_files.htm","file",0,"애플리케이션 서버(AS 인스턴스가 도는 호스트)의 파일을 다루는 문장 묶음이에요. OPEN DATASET으로 열고 TRANSFER로 쓰고 READ DATASET으로 읽고 CLOSE DATASET으로 닫아요. 사용자 PC(프레젠테이션 서버)의 파일은 CL_GUI_FRONTEND_SERVICES를 써요.","DATA(gv_file) = `/tmp/zflights.txt`.\nOPEN DATASET gv_file FOR OUTPUT IN TEXT MODE ENCODING UTF-8.\nIF sy-subrc = 0.\n  LOOP AT gt_flight INTO DATA(gs_f).\n    TRANSFER |{ gs_f-carrid };{ gs_f-connid };{ gs_f-fldate }| TO gv_file.\n  ENDLOOP.\n  CLOSE DATASET gv_file.\nENDIF.",""],
["물리·논리 파일 이름 (FILE_GET_NAME)","abenfile_interface_naming.htm","file",0,"파일 인터페이스는 OS의 실제 경로(물리 파일 이름)로 파일을 열어요. 운영체제와 상관없고 안전하게 쓰려면 트랜잭션 FILE(클라이언트 무관)이나 SF01(클라이언트 종속)에 논리 파일 이름·경로를 정의하고 FILE_GET_NAME으로 물리 이름을 얻어요.","DATA lv_phys TYPE c LENGTH 255.\n\nCALL FUNCTION 'FILE_GET_NAME'\n  EXPORTING\n    logical_filename = 'Z_FLIGHT_EXPORT'\n  IMPORTING\n    file_name        = lv_phys\n  EXCEPTIONS\n    file_not_found   = 1\n    OTHERS           = 2.\nIF sy-subrc = 0.\n  OPEN DATASET lv_phys FOR OUTPUT IN TEXT MODE ENCODING UTF-8.\nENDIF.",""],
["파일 접근 권한 (S_DATASET, SPTH, 파일 이름 검사)","abendataset_auth.htm","file",0,"OPEN DATASET과 DELETE DATASET은 권한 객체 S_DATASET(프로그램, 파일 이름, 활동)을 자동으로 검사해요. 테이블 SPTH와 권한 객체 S_PATH로 경로별 접근도 막을 수 있어요. 외부에서 받은 파일 이름은 FILE_VALIDATE_NAME 등으로 검사해서 디렉터리 순회(directory traversal)를 막아요.","CALL FUNCTION 'AUTHORITY_CHECK_DATASET'\n  EXPORTING\n    activity         = sabc_act_read\n    filename         = lv_file\n  EXCEPTIONS\n    no_authority     = 1\n    activity_unknown = 2\n    OTHERS           = 3.\nIF sy-subrc <> 0.\n  MESSAGE '파일 읽기 권한이 없어요' TYPE 'E'.\nENDIF.",""],
["OPEN DATASET, 인코딩·줄바꿈·엔디언·코드 페이지","abapopen_dataset_mode.htm","file",0,"파일을 여는 모드(BINARY, TEXT, LEGACY BINARY, LEGACY TEXT)와 그에 딸린 옵션이에요. TEXT MODE는 ENCODING(UTF-8, DEFAULT, NON-UNICODE)과 줄바꿈 WITH ... LINEFEED를, LEGACY 모드는 바이트 순서(BIG/LITTLE ENDIAN)와 CODE PAGE를 정해요.","OPEN DATASET gv_file FOR OUTPUT\n  IN TEXT MODE ENCODING UTF-8 WITH BYTE-ORDER MARK\n  WITH WINDOWS LINEFEED.\n\nOPEN DATASET gv_old FOR INPUT\n  IN LEGACY TEXT MODE BIG ENDIAN CODE PAGE '1100'.",""],
["OPEN DATASET, TYPE / FILTER (OS 옵션)","abapopen_dataset_os_addition.htm","file",0,"운영체제에 따라 달라지는 옵션이에요. TYPE은 파일 속성(줄바꿈 종류 등)을 OS에 넘기고, FILTER는 파일을 읽고 쓸 때 거칠 OS 명령(파이프, 예: 압축)을 지정해요.","OPEN DATASET gv_file FOR OUTPUT IN BINARY MODE\n  FILTER 'gzip'.\n\" 쓴 데이터가 gzip을 거쳐 압축돼요 (Unix, Windows에서 파이프 지원 시)",""]
);

Object.assign(DETAIL, {
"데이터 클러스터 (Data Cluster)": {
  lvl: "심화", pre: ["EXPORT", "IMPORT", "DELETE FROM (데이터 클러스터)"],
  p: ["데이터 클러스터는 ABAP 문장으로만 읽을 수 있는 형식으로 저장돼요. 저장할 때의 바이트 순서(endian)와 글자 형식이 클러스터에 기록되고, IMPORT 때 지금 환경에 맞게 자동으로 바뀌어요.", "문장: [[EXPORT]](저장), [[IMPORT]](읽기), [[DELETE FROM (데이터 클러스터)]](지우기), [[FREE MEMORY]](ABAP 메모리 지우기), [[IMPORT DIRECTORY]](DB 클러스터 목록). 보완 클래스는 [[CL_ABAP_EXPIMP_UTILITIES]]예요.", "클러스터 하나는 최대 2GB예요. 넘으면 CX_SY_COMPRESSION_ERROR예요. EXPORT의 COMPRESSION ON|OFF로 압축 여부를 정해요(DB 테이블은 기본 ON, 나머지는 기본 OFF).", "텍스트 언어 규칙: MDMP 시스템에서 저장한 Dictionary 구조를 유니코드 시스템에서 IMPORT FROM DATABASE로 읽을 때(또는 반대), 구조의 '텍스트 언어' 필드로 코드 페이지를 정해요. 요즘 유니코드 시스템끼리는 상관없어요."],
  g: [
    ["EXPORT 예외 (잡을 수 있음)", [
      ["CX_SY_COMPRESSION_ERROR", "2GB 초과 (EXPORT_TOO_MUCH_DATA)", ""],
      ["CX_SY_EXPIMP_DB_SQL_ERROR", "DB 저장 중 SQL 오류", ""],
      ["CX_SY_EXPORT_BUFFER_NO_MEMORY", "클러스터가 애플리케이션 버퍼 전체 크기의 1/4을 넘어요", ""],
      ["CX_SY_EXPORT_NO_SHARED_MEMORY", "공유 메모리 버퍼가 거의 찼어요", ""]
    ], ["예외", "원인", "비고"]],
    ["IMPORT 예외 (잡을 수 있음)", [
      ["CX_SY_IMPORT_MISMATCH_ERROR", "저장된 데이터와 대상의 타입·길이·소수 자리·구조가 맞지 않아요 (CONNE_IMPORT_WRONG_...)", ""],
      ["CX_SY_IMPORT_FORMAT_ERROR", "저장된 데이터 설명이 깨졌어요", ""],
      ["CX_SY_CONVERSION_CODEPAGE", "코드 페이지 변환 오류", "IGNORING CONVERSION ERRORS로 막아요"],
      ["CX_SY_EXPIMP_DB_SQL_ERROR", "DB 읽기 중 SQL 오류", ""]
    ], ["예외", "원인", "비고"]],
    ["내부용 옵션 (쓰지 말 것)", [
      ["EXPORT ... CODE PAGE HINT cp", "저장되는 코드 페이지 ID를 덮어써요", ""],
      ["EXPORT/IMPORT ... USING subr[(prog)]", "DB 대신 서브루틴으로 줄을 넘겨요 (TABLES 작업 영역 필요)", ""],
      ["IMPORT ... FROM LOGFILE ID key", "업데이트 데이터 레코드(VBDATA)에서 읽어요", ""]
    ]]
  ],
  n: [
    "참조 타입이나 참조를 가진 데이터는 EXPORT할 수 없어요. 객체는 CALL TRANSFORMATION으로 직렬화(IF_SERIALIZABLE_OBJECT)한 뒤 저장해요.",
    "같은 프로그램 사이에 값을 넘길 때는 ABAP 메모리보다 파라미터나 클래스 속성이 더 명확해요."
  ],
  src: [
    "abenrabax_export_to_database.htm",
    "abenrabax_import_from_database.htm",
    "abapexport_internal.htm",
    "abapimport_internal.htm",
    "abenimport_text_language.htm"
  ]
},
"Export/Import 테이블 (INDX 형식)": {
  lvl: "심화", pre: [],
  g: [
    ["한 줄 형식 (CLUSTD = RAWSTRING)", [
      ["MANDT (CLNT)", "클라이언트 종속으로 저장할 때만 첫 키 필드", ""],
      ["RELID (CHAR 2)", "영역 ar", "(zr)"],
      ["ID 키 필드 (CHAR, 하나 이상)", "ID id를 그 길이만큼 나눠 담아요. 모자라면 오른쪽이 잘려요", ""],
      ["사용자 필드", "FROM wa / TO wa로 쓰고 읽는 자유 필드", "created_by"],
      ["CLUSTD (데이터 요소 INDX_CLUST_BLOB)", "클러스터 데이터 전체", ""]
    ], ["필드", "뜻", "예"]],
    ["여러 줄 형식 (CLUSTD = LRAW)", [
      ["MANDT, RELID, ID 키", "한 줄 형식과 같아요", ""],
      ["SRTF2 (INT4 키)", "같은 클러스터의 줄 번호", ""],
      ["사용자 필드", "", ""],
      ["CLUSTR (INT2) + CLUSTD (LRAW)", "줄마다 데이터 길이와 조각", ""]
    ], ["필드", "뜻", "예"]]
  ],
  n: [
    "키 필드 전체 길이는 900바이트까지(키로 운반하려면 120바이트까지)예요.",
    "EXPORT ... TO DATABASE / IMPORT ... FROM DATABASE는 테이블 버퍼를 쓰지 않아요. 저장은 다음 DB 커밋 때 확정돼요.",
    "CLUSTD, SRTF2, CLUSTR는 내부 형식이라 SQL로 읽거나 쓰지 말아요. 특히 INSERT는 절대 쓰지 않아요. 관리 작업(영역 단위 DELETE, RELID 바꾸기 UPDATE)에만 ABAP SQL을 써요."
  ],
  src: [
    "abenindx_type_table_and_sql.htm"
  ]
},
"IMPORT, 변환 옵션 (ACCEPTING PADDING ...)": {
  lvl: "심화", pre: [],
  g: [
    ["옵션", [
      ["ACCEPTING PADDING", "대상이 더 길어도 돼요(c 외에 n, p, x도). 구조 끝에 성분이 더 있어도 돼요", ""],
      ["ACCEPTING TRUNCATION", "저장된 구조가 대상보다 성분이 많으면 뒤 성분을 버려요", ""],
      ["IGNORING STRUCTURE BOUNDARIES", "하위 구조·INCLUDE로 생긴 구조 차이를 무시하고 평평하게 맞춰요", ""],
      ["IGNORING CONVERSION ERRORS [REPLACEMENT CHARACTER rc]", "코드 페이지 변환 오류(CX_SY_CONVERSION_CODEPAGE)를 막고 못 바꾼 글자를 rc로", "REPLACEMENT CHARACTER '#'"],
      ["IN CHAR-TO-HEX MODE", "c로 저장된 데이터를 변환 없이 x 대상에 넣어요", ""],
      ["CODE PAGE INTO cp", "저장할 때의 코드 페이지 ID(TCP00-CPCODEPAGE)를 받아요", ""]
    ]],
    ["저장 위치별 사용 가능", [
      ["ACCEPTING PADDING/TRUNCATION, IGNORING STRUCTURE BOUNDARIES", "모든 위치", ""],
      ["IGNORING CONVERSION ERRORS, REPLACEMENT CHARACTER, IN CHAR-TO-HEX MODE", "DATA BUFFER, INTERNAL TABLE, DATABASE만 (MEMORY, SHARED 안 됨)", ""],
      ["CODE PAGE INTO, ENDIAN INTO", "DATA BUFFER, INTERNAL TABLE, DATABASE 등", ""]
    ]]
  ],
  n: [
    "PADDING·TRUNCATION과 IGNORING STRUCTURE BOUNDARIES는 같이 쓸 수 없어요. IN CHAR-TO-HEX MODE도 다른 변환 옵션과 같이 못 써요.",
    "나머지 옵션과 주의는 [[IMPORT, 변환 옵션 (ACCEPTING PADDING ...), 세부]]에 모아 뒀어요."
  ],
  chk: [
    "CODE PAGE INTO, ENDIAN INTO의 저장 위치별 허용(SM, SB 열)은 원문 표에서 확인해요."
  ]
},
"CL_ABAP_EXPIMP_UTILITIES": {
  lvl: "심화", pre: [],
  g: [
    ["하는 일", [
      ["일부 키로 찾기", "ID나 영역의 일부만 주고 전체 키를 알아내요", ""],
      ["일부 키로 지우기", "여러 클러스터를 한꺼번에 지워요", ""],
      ["형식 바꾸기", "릴리스마다 다른 내부 형식을 바꿔요", ""],
      ["DBUF_IMPORT_CREATE_DATA", "DATA BUFFER의 클러스터를 읽으면서 대상 데이터 객체를 동적으로 만들어요", ""]
    ]]
  ],
  n: [
    "추상 클래스이고 하위 클래스의 메서드를 써요. 응용 프로그램에서는 지금 클라이언트의 데이터만 다뤄요."
  ],
  chk: [
    "메서드 이름·파라미터(dbuf 등)는 서버의 클래스 문서에서 확인해요."
  ]
},
"ABAP 파일 인터페이스": {
  lvl: "기본", pre: ["OPEN DATASET", "TRANSFER", "READ DATASET"],
  p: ["문장: [[OPEN DATASET]], [[TRANSFER]], [[READ DATASET]], [[GET DATASET]], [[SET DATASET]], [[TRUNCATE DATASET]], [[CLOSE DATASET]], [[DELETE DATASET]].", "파일 잠금 기능은 없어요. 여러 프로그램이 같은 파일에 동시에 쓰면 결과를 알 수 없으니 SAP 잠금이나 UUID 같은 유일한 파일 이름을 써요. 여러 AS 인스턴스에서는 OS 버퍼 때문에 SAP 잠금으로도 충돌이 날 수 있어요.", "CL_ABAP_FILE_UTILITIES의 정적 메서드는 호스트의 파일 정보를 알려 주고, UTF-8 BOM이 있는 파일을 만들어요."],
  g: [
    ["문장 흐름", [
      ["OPEN DATASET", "열기 (접근 방식, 모드, 위치)", "FOR INPUT IN TEXT MODE ENCODING UTF-8"],
      ["TRANSFER / READ DATASET", "쓰기 / 읽기", "TRANSFER lv TO gv_file."],
      ["GET DATASET / SET DATASET", "위치·속성 읽기 / 바꾸기", "GET DATASET f POSITION p."],
      ["TRUNCATE DATASET", "지금 위치나 지정 위치에서 자르기", ""],
      ["CLOSE DATASET / DELETE DATASET", "닫기 / 지우기", ""]
    ]]
  ],
  n: [
    "파일은 AS 인스턴스의 호스트에 있어요. 여러 호스트로 된 시스템에서는 공유 파일 시스템이 없으면 인스턴스마다 다른 파일이에요."
  ],
  src: [
    "abenfile_interface_statements.htm",
    "abenfile_interface_locking.htm",
    "abencl_abap_file_utilities.htm"
  ]
},
"물리·논리 파일 이름 (FILE_GET_NAME)": {
  lvl: "기본", pre: [],
  g: [
    ["방법", [
      ["물리 파일 이름", "OS 경로 + 파일 이름. 절대 경로가 아니면 프로필 파라미터 DIR_HOME 기준. 같은 프로그램에서 한 파일을 두 번 열 수 없어요", "/usr/sap/trans/data.txt"],
      ["논리 파일 이름 (FILE)", "클라이언트 무관. 운영체제별 물리 이름에 연결", "Z_FLIGHT_EXPORT"],
      ["논리 파일 이름 (SF01)", "클라이언트 종속", ""],
      ["FILE_GET_NAME", "논리 이름 → 물리 이름 (또는 디렉터리)", ""],
      ["FILE_LOGFILE_ALIAS_PBO / _PAI / _F4", "SAP GUI 화면에서 논리 파일 이름 입력 칸(목록, 검사, F4 도움말)", ""],
      ["FILE_VALIDATE_NAME", "물리 이름이 논리 파일 이름·경로 규칙에 맞는지 검사", ""]
    ]]
  ],
  n: [
    "같은 호스트의 여러 AS 인스턴스는 DIR_HOME이 다를 수 있어요. 공유하려면 경로를 명시해요."
  ]
},
"파일 접근 권한 (S_DATASET, SPTH, 파일 이름 검사)": {
  lvl: "기본", pre: [],
  g: [
    ["자동 검사", [
      ["OS 권한", "AS 인스턴스를 띄운 OS 사용자가 파일·디렉터리 권한을 가져야 해요. 없으면 sy-subrc ≠ 0", ""],
      ["S_DATASET", "OPEN DATASET, DELETE DATASET 때 PROGRAM, FILENAME, ACTVT(삭제, 읽기, 쓰기, 필터 읽기·쓰기) 검사. 없으면 CX_SY_FILE_AUTHORITY", ""],
      ["SPTH + S_PATH", "SPTH 테이블로 경로별 읽기·쓰기 금지와 백업 여부, 권한 그룹이 있으면 S_PATH 검사", ""],
      [".pse 파일", "S_RZL_ADM(ACTVT 01) 검사", ""]
    ]],
    ["직접 검사", [
      ["AUTHORITY_CHECK_DATASET", "OPEN 전에 S_DATASET 권한을 미리 확인 (예외 대신 sy-subrc)", ""],
      ["논리 파일 이름만 쓰기", "관리자가 정한 이름만 쓰므로 따로 검사할 필요가 거의 없어요", ""],
      ["FILE_VALIDATE_NAME", "외부에서 받은 물리 이름을 논리 경로와 비교해 검사", ""],
      ["직접 만든 검사", "..이나 절대 경로 같은 디렉터리 순회 문자열을 막아요", ""]
    ]]
  ],
  n: [
    "외부(API, 화면)에서 받은 파일 이름을 그대로 OPEN DATASET에 쓰면 디렉터리 순회 공격 위험이 있어요."
  ],
  chk: [
    "AUTHORITY_CHECK_DATASET의 파라미터 이름과 활동 상수(SABC_ACT_READ 등)는 서버의 함수 모듈 문서에서 확인해요."
  ],
  src: [
    "abenfile_interface_authority.htm",
    "abendataset_auth_self.htm"
  ]
},
"OPEN DATASET, 인코딩·줄바꿈·엔디언·코드 페이지": {
  lvl: "심화", pre: [],
  g: [
    ["모드", [
      ["IN BINARY MODE", "바이트를 그대로 읽고 써요", ""],
      ["IN TEXT MODE ENCODING ... [WITH ... LINEFEED]", "글자형 데이터만. 줄 단위", "ENCODING UTF-8"],
      ["IN LEGACY BINARY MODE [endian] [CODE PAGE cp]", "옛 비유니코드 시스템 형식의 바이너리", ""],
      ["IN LEGACY TEXT MODE [endian] [CODE PAGE cp] [linefeed]", "옛 형식의 텍스트", ""]
    ]],
    ["ENCODING", [
      ["DEFAULT", "UTF-8과 같아요", ""],
      ["UTF-8 [SKIPPING | WITH BYTE-ORDER MARK]", "UTF-8. 읽을 때 BOM 건너뛰기, 쓸 때 BOM 넣기", "WITH BYTE-ORDER MARK"],
      ["NON-UNICODE", "지금 텍스트 환경의 비유니코드 코드 페이지(TCP0C)", ""]
    ]],
    ["줄바꿈 WITH ... LINEFEED", [
      ["NATIVE", "호스트 OS 기준 (Unix LF, Windows CRLF)", ""],
      ["SMART", "읽을 때 LF, CRLF 모두 인식. 쓸 때는 기존 파일의 표시를 따라요", ""],
      ["UNIX / WINDOWS", "항상 LF / 항상 CRLF", ""],
      ["생략", "OS 기준. Windows는 프로필 파라미터 abap/NTfmode, 기존 파일은 첫 줄바꿈 표시를 따라요", ""]
    ]]
  ],
  n: [
    "새 파일은 TEXT MODE ENCODING UTF-8로 쓰는 게 기본이에요. LEGACY 모드는 옛 시스템과 파일을 주고받을 때만 써요.",
    "나머지 옵션과 주의는 [[OPEN DATASET, 인코딩·줄바꿈·엔디언·코드 페이지, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abapopen_dataset_encoding.htm",
    "abapopen_dataset_linefeed.htm",
    "abapopen_dataset_endian.htm",
    "abapopen_dataset_code_page.htm"
  ]
},
"OPEN DATASET, TYPE / FILTER (OS 옵션)": {
  lvl: "심화", pre: [],
  g: [
    ["옵션", [
      ["TYPE attr", "Windows가 아니면 OS 고유 파라미터를 검사 없이 그대로 넘겨요. Windows의 텍스트 파일(WITH LINEFEED 없이)은 'UNIX'/'NT'로 줄바꿈을 정해요", "TYPE 'NT'"],
      ["FILTER opcom", "OS 명령을 파이프로 연결해 읽기·쓰기 데이터를 거르게 해요. 파이프를 지원하는 OS(Unix, Windows)만", "FILTER 'gzip'"]
    ]]
  ],
  n: [
    "FILTER는 S_DATASET의 '필터 읽기·쓰기' 활동 권한이 필요해요. 없으면 CX_SY_FILE_AUTHORITY(OPEN_PIPE_NO_AUTHORITY), 파이프 미지원이면 CX_SY_PIPES_NOT_SUPPORTED예요.",
    "FILTER 명령은 OS 명령 실행이라 외부 입력을 절대 넣지 말아요."
  ],
  chk: [
    "TYPE에 넣을 수 있는 값은 OS마다 달라요. 원문 표를 확인해요."
  ]
}
});
