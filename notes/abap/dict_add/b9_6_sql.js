// ===== 원본 전체 묶음 9: 옛 문법 (6) 옛 DB 접근·Native SQL·데이터 클러스터·Context =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
{
const H9 = ['옛 형태', '설명', '지금 쓰는 형태'];
D.push(
["ABAP SQL 옛 문법 개요 (짧은 형태·공백 목록·@ 없는 호스트 변수)","abenabap_sql_obsolete.htm","sql",1,"ABAP SQL에서 아직도 만나는 옛 문법을 모아 둔 곳이에요. 테이블 작업 영역을 암묵적으로 쓰는 짧은 형태(SELECT, INSERT, UPDATE, MODIFY, DELETE), 쉼표 대신 공백으로 나눈 목록, @ 없는 호스트 변수, CLIENT SPECIFIED가 있어요. 7.40 SP05부터의 엄격 모드(strict mode)에서는 모두 금지예요.","TABLES scarr.\nSELECT carrid connid FROM spfli INTO (carrid, connid) WHERE carrid = 'LH'.\nENDSELECT.","SELECT carrid, connid FROM spfli WHERE carrid = 'LH' INTO (@DATA(gv_carrid), @DATA(gv_connid)).\nENDSELECT."],
["CDS DDIC 기반 뷰 이름으로 접근 (옛)","abenabap_sql_cds_obsolete.htm","sql",1,"CDS DDIC 기반 뷰(옛)가 만드는 CDS 관리 DDIC 뷰의 이름(@AbapCatalog.sqlViewName)으로 SELECT하는 방식이에요. 그러면 CDS 엔티티가 아니라 DDIC 뷰에 직접 접근해서 CDS의 속성이 일부 적용되지 않아요. 7.50부터 엄격 모드에서 금지예요.","SELECT * FROM zcarr_dbview INTO TABLE @DATA(gt_carr).   \" SQL 뷰 이름","SELECT * FROM zi_carrier INTO TABLE @DATA(gt_carr).   \" CDS 엔티티 이름"],
["SELECT, 짧은 형태","abapselect_obsolete.htm","sql",1,"SELECT * FROM dbtab. 처럼 INTO 없이 쓰는 형태예요. TABLES로 선언한 테이블 작업 영역 dbtab(또는 *dbtab)이 암묵적으로 결과 영역이 돼요. 모든 열을 읽는 * 에서만 가능하고, 열이나 집계 함수를 쓰면 작업 영역을 꼭 명시해야 해요. 예외로 count( * )만 있고 별칭과 GROUP BY가 없으면 INTO를 안 써도 돼요. 클래스와 7.40 SP05 엄격 모드에서 금지예요.","TABLES scarr.\nSELECT * FROM scarr.\n  WRITE / scarr-carrid.\nENDSELECT.","SELECT * FROM scarr INTO @DATA(gs_scarr).\n  WRITE / gs_scarr-carrid.\nENDSELECT."],
["INSERT, UPDATE, MODIFY, DELETE dbtab 짧은 형태","abapinsert_obsolete.htm","sql",1,"INSERT dbtab. UPDATE dbtab. MODIFY dbtab. DELETE dbtab. 처럼 FROM wa 없이 쓰는 형태예요. TABLES로 선언한 테이블 작업 영역 dbtab(또는 *dbtab)을 암묵적으로 FROM 영역으로 써요. 클래스와 7.40 SP05 엄격 모드에서 금지예요.","TABLES scarr.\nscarr-carrid = 'ZZ'.\nINSERT scarr.      \" INSERT scarr FROM scarr 와 같아요","DATA gs_scarr TYPE scarr.\nINSERT scarr FROM @gs_scarr."],
["ABAP SQL 공백 구분 목록 (옛)","abenabap_sql_lists_obsolete.htm","sql",1,"SELECT 목록, GROUP BY, ORDER BY, UPDATE ... SET의 변경 식을 쉼표 대신 공백으로 나누던 옛 방식이에요. 7.40 SP05 엄격 모드가 아니면 지금도 쓸 수 있지만 항상 쉼표로 나눠야 해요.","SELECT carrid connid FROM spfli INTO (carrid, connid).\nUPDATE spfli SET fltime = 100 distance = 200 WHERE carrid = 'LH'.","SELECT carrid, connid FROM spfli ...\nUPDATE spfli SET fltime = 100, distance = 200 WHERE carrid = 'LH'."],
["ABAP SQL 옛 호스트 변수 (@ 없음)","abenabap_sql_hostvar_obsolete.htm","sql",1,"ABAP 변수를 앞에 이스케이프 문자 @ 없이 쓰던 옛 방식이에요. 7.40 SP05 엄격 모드가 아니면 지금도 통하지만 ABAP 데이터 오브젝트와 DB 이름을 분명히 구별하려면 항상 @를 붙여야 해요.","SELECT * FROM spfli INTO TABLE itab WHERE carrid = carrid.","SELECT * FROM spfli WHERE carrid = @gv_carrid INTO TABLE @DATA(gt_spfli)."],
["SELECT, CLIENT SPECIFIED (옛)","abapselect_client_obsolete.htm","sql",1,"쿼리의 암묵적 클라이언트 처리를 끄는 옛 옵션이에요. 현재 클라이언트 조건도, JOIN의 클라이언트 열 같음 조건도 만들어지지 않아서 클라이언트 열을 WHERE에 직접 써요. 7.54부터 엄격 모드와 글로벌 임시 테이블 접근에서 금지고 CDS view entity에는 쓸 수 없어요.","SELECT * FROM t100 CLIENT SPECIFIED\n  WHERE mandt = '100' AND sprsl = 'E' AND arbgb = 'SABAPDEMOS'\n  INTO TABLE @DATA(gt_t100).","SELECT * FROM t100 USING CLIENT '100' WHERE sprsl = 'E' AND arbgb = 'SABAPDEMOS' INTO TABLE @DATA(gt_t100)."],
["UPDATE·DELETE, CLIENT SPECIFIED (옛)","abapud_client_obsolete.htm","sql",1,"WHERE 조건을 쓸 수 있는 UPDATE SET, DELETE FROM에서 USING 대신 쓰던 옛 CLIENT SPECIFIED예요. 현재 쓰기 문장의 암묵적 클라이언트 처리를 꺼서 WHERE에 클라이언트 열을 직접 써요. 7.54부터 엄격 모드와 글로벌 임시 테이블에서 금지예요.","UPDATE scarr CLIENT SPECIFIED SET url = 'x' WHERE mandt = '100' AND carrid = 'LH'.\nDELETE FROM zdemo CLIENT SPECIFIED.   \" 모든 클라이언트를 지워요","UPDATE scarr USING CLIENT '100' SET url = 'x' WHERE carrid = 'LH'.\nDELETE FROM zdemo USING ALL CLIENTS."],
["EXEC SQL ... PERFORMING","abapexec_implicit.htm","sql",1,"Native SQL에서 EXEC SQL PERFORMING subr. 로 SELECT를 쓰는 암묵적 커서 처리 방식이에요. 줄을 하나 읽을 때마다 같은 프로그램의 서브루틴 subr이 불려요. subr에는 매개변수가 없고 INTO의 호스트 변수는 전역이어야 평가할 수 있어요. 클래스 안에서는 금지예요.","EXEC SQL PERFORMING evaluate.\n  SELECT carrid FROM spfli INTO :wa WHERE mandt = :sy-mandt\nENDEXEC.\nFORM evaluate.\n  WRITE / wa.\nENDFORM.","명시적 커서 처리: EXEC SQL. OPEN cur FOR SELECT ... ENDEXEC. 후 EXEC SQL. FETCH NEXT cur INTO :wa ENDEXEC.를 DO 루프에서 반복해요. 새 코드는 ABAP SQL이나 AMDP를 써요."],
["MODIFY·DELETE dbtab, VERSION","abapmodify_dbtab_obsolete.htm","sql",1,"처리할 테이블을 dbtab 대신 T + vers 내용 이름의 테이블로 바꾸는 옛 접근 문장이에요. 이름이 T로 시작하고 최대 다섯 글자인 DDIC 테이블이나 뷰에만 쓸 수 있어요. vers는 최대 네 글자 c 타입이에요. 데이터는 여전히 테이블 작업 영역 dbtab에서 가져와요.","TABLES t100.\nDATA vers TYPE c LENGTH 4.\nvers = '100'.\nMODIFY t100 VERSION vers.\nDELETE t100 VERSION vers.","테이블 이름을 동적으로 지정하는 ABAP SQL: MODIFY (gv_dbname) FROM @gs_row. DELETE FROM (gv_dbname) WHERE ..."],
["DDIC 외부 뷰 (옛, SAP HANA XSC)","abenexternal_views.htm","ddic",1,"ABAP Dictionary에서 SAP HANA 저장소(XSC)의 HANA 뷰를 가리키는 프록시 뷰예요. ABAP SQL로 읽을 수 있게 해 주었어요. SAP HANA XSA가 XSC를 대체하면서 옛 방식이 되었고, SAP HANA Cloud에서는 쓸 수 없어요. SAP Note 3116165와 2465027을 참고해요.","* HANA 속성·분석·계산 뷰를 가리키는 DDIC 외부 뷰\nSELECT carrid, SUM( seatsocc ) FROM zext_view GROUP BY carrid INTO TABLE @DATA(gt_res).","ABAP CDS 뷰 엔티티, AMDP, ADBC로 접근해요."],
["데이터베이스 프로시저 프록시 (옛, SAP HANA XSC)","abendatabase_procedure_proxy.htm","call",1,"SAP HANA의 단독 SQLScript 프로시저마다 ABAP Dictionary에 만들어 CALL DATABASE PROCEDURE로 부르게 해 주는 저장소 오브젝트예요. 프로시저의 DB 타입을 ABAP 타입으로 맞추고, 프록시마다 데이터베이스 프로시저 인터페이스가 생성돼요. XSA에서는 만들 수 없어서 AMDP나 ADBC를 써요.","CALL DATABASE PROCEDURE zproc_proxy\n  EXPORTING iv_carrid = 'LH'\n  IMPORTING et_result = gt_result.","CLASS ... INTERFACES if_amdp_marker_hdb. + METHODS ... BY DATABASE PROCEDURE FOR HDB LANGUAGE SQLSCRIPT"],
["EXPORT, IMPORT 옛 형태 (짧은 파라미터 목록·ID 생략·dbtab)","abendata_cluster_obsolete.htm","file",1,"데이터 클러스터 문장의 옛 모양이에요. 파라미터 목록을 p = dobj 없이 dobj만 쓰는 짧은 형태, MEMORY에서 ID를 안 쓰는 형태, EXPORT/IMPORT FROM DATABASE에서 FROM wa/TO wa 없이 TABLES 작업 영역에 의존하는 형태, IMPORT의 MAJOR-ID/MINOR-ID, FREE MEMORY의 ID 생략이 있어요. 모두 오류가 나기 쉬워요.","EXPORT gv_carrid gv_connid TO MEMORY.\nIMPORT gv_carrid gv_connid FROM MEMORY.\nFREE MEMORY.","EXPORT carrid = gv_carrid connid = gv_connid TO MEMORY ID 'ZFLIGHT'.\nIMPORT carrid = gv_carrid connid = gv_connid FROM MEMORY ID 'ZFLIGHT'.\nFREE MEMORY ID 'ZFLIGHT'."],
["Context (옛)","abencontext.htm","d",1,"Context Builder(SE33)에서 정의하는 저장소 오브젝트예요. 키 필드로 파생 필드 값을 만들어 주는 모듈 묶음이에요. ABAP 프로그램은 Context 인스턴스를 만들어 키를 채우고 파생 필드를 물어봐요. 트랜잭션을 넘나드는 AS 인스턴스 버퍼가 있어요. 문장은 CONTEXTS, SUPPLY, DEMAND예요. 더 이상 개발하지 않고 공유 오브젝트로 바꿀 수 있어요.","CONTEXTS zctx_vendor.\nSUPPLY lifnr = gv_lifnr TO CONTEXT zctx_vendor.\nDEMAND name1 = gv_name FROM CONTEXT zctx_vendor.","공유 오브젝트(Shared Objects)나 클래스로 구현한 캐시를 써요."]
);

Object.assign(DETAIL, {
"ABAP SQL 옛 문법 개요 (짧은 형태·공백 목록·@ 없는 호스트 변수)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["옛 ABAP SQL 문법과 지금 형태", [
      ["SELECT * FROM dbtab. (TABLES 작업 영역)", "INTO 없이 TABLES로 선언한 작업 영역에 받아요.", "SELECT * FROM dbtab INTO @wa."],
      ["INSERT dbtab. / UPDATE dbtab. / MODIFY dbtab. / DELETE dbtab.", "FROM 없이 TABLES 작업 영역을 써요.", "INSERT dbtab FROM @wa. (같은 모양으로 UPDATE, MODIFY, DELETE)"],
      ["SELECT a b FROM ...", "쉼표 없이 공백으로 나눈 목록이에요. SELECT 목록, GROUP BY, ORDER BY, UPDATE SET에서 가능해요.", "SELECT a, b FROM ..."],
      ["INTO itab WHERE x = var", "@ 없는 호스트 변수예요.", "INTO TABLE @itab WHERE x = @var"],
      ["CLIENT SPECIFIED", "암묵적 클라이언트 처리를 꺼요.", "USING CLIENT / USING ALL CLIENTS"],
      ["SELECT ... FROM cds_db_view", "CDS 관리 DDIC 뷰 이름으로 접근해요.", "SELECT ... FROM cds_entity"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "공백 목록과 @ 없는 호스트 변수는 7.40 SP05의 엄격 모드(strict mode)에서 금지고, 클래스 밖 일반 모드에서는 아직 통해요. 수업 코드의 옛 예제에서 자주 보이니 읽을 줄은 알아 둬요.",
    "Native SQL, 옛 접근 문장(READ TABLE dbtab 등), HANA XS 접근, 데이터 클러스터, Context, 논리적 데이터베이스도 같은 '외부 데이터 처리' 옛 문법 묶음이에요."
  ],
  src: [
    "abendata_storage_obsolete.htm",
    "abendatabase_access_obsolete.htm",
    "abenabap_sql_short_forms_obsolete.htm",
    "abenabap_sql_syntax_obsolete.htm"
  ]
},
"CDS DDIC 기반 뷰 이름으로 접근 (옛)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["DDIC 뷰 이름으로 접근할 때의 차이", [
      ["클라이언트 처리", "CDS 뷰의 클라이언트 의존성이 아니라 DDIC 뷰에 클라이언트 열이 있는지에 따라서만 정해져요.", "CDS 엔티티 이름으로 접근"],
      ["CDS 역할(접근 제어)", "CDS 엔티티에 접근할 때만 적용되고 DDIC 뷰에 접근할 때는 적용되지 않아요.", ""],
      ["ORDER BY PRIMARY KEY", "문법 검사가 CDS 엔티티가 아니라 DDIC 뷰의 키 필드를 써요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "일관된 동작을 위해 CDS 뷰에 접근할 때는 CDS 엔티티 이름만 써요. CDS 관리 DDIC 뷰에 직접 접근하는 것은 7.50부터 엄격 모드에서 금지예요."
  ],
  src: [

  ]
},
"SELECT, 짧은 형태": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["짧은 형태 규칙", [
      ["SELECT [SINGLE] * FROM { dbtab | *dbtab } ... ENDSELECT.", "SELECT [SINGLE] * FROM dbtab INTO { dbtab | *dbtab } 와 같아요. *dbtab을 쓰면 dbtab을 읽고 추가 작업 영역 *dbtab에 받아요. 작업 영역은 TABLES로 선언해야 해요.", "INTO @wa 로 작업 영역을 명시"],
      ["열 지정이나 집계 함수", "SELECT 목록에 열이나 집계 함수가 있으면 INTO 작업 영역을 꼭 명시해야 해요. 단 count( * ) 하나만 있고 별칭과 GROUP BY가 없으면 INTO를 안 써도 돼요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "클래스 안과 7.40 SP05의 엄격 모드에서 금지예요. 인라인 선언 INTO @FINAL(wa)나 INTO @DATA(wa)로 쓰면 편해요."
  ],
  src: [

  ]
},
"INSERT, UPDATE, MODIFY, DELETE dbtab 짧은 형태": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["네 문장의 짧은 형태", [
      ["INSERT { dbtab | *dbtab } ...", "INSERT dbtab FROM { dbtab | *dbtab } 와 같아요.", "INSERT dbtab FROM @wa."],
      ["UPDATE { dbtab | *dbtab } ...", "UPDATE dbtab FROM { dbtab | *dbtab } 와 같아요.", "UPDATE dbtab FROM @wa."],
      ["MODIFY { dbtab | *dbtab } ...", "MODIFY dbtab FROM { dbtab | *dbtab } 와 같아요.", "MODIFY dbtab FROM @wa."],
      ["DELETE { dbtab | *dbtab } ...", "DELETE dbtab FROM { dbtab | *dbtab } 와 같아요.", "DELETE dbtab FROM @wa."]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "작업 영역 dbtab 또는 *dbtab은 TABLES로 선언해야 해요. *dbtab 이름을 쓰면 dbtab 테이블에 접근하지만 추가 작업 영역을 써요.",
    "클래스 안과 7.40 SP05의 엄격 모드에서 금지예요. 명시적 작업 영역을 써요."
  ],
  src: [
    "abapupdate_obsolete.htm",
    "abapmodify_obsolete.htm",
    "abapdelete_obsolete.htm"
  ]
},
"ABAP SQL 공백 구분 목록 (옛)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["공백으로 나눌 수 있었던 목록", [
      ["SELECT 목록의 열·집계 함수 {col_spec1 [AS a1] col_spec2 [AS a2] ...}", "쉼표 없이 공백으로 나눠요.", "쉼표로 나눠요"],
      ["GROUP BY col1 col2 ...", "열 목록을 공백으로 나눠요.", "GROUP BY col1, col2"],
      ["ORDER BY {col1|a1} [ASC|DESC] {col2|a2} ...", "공백으로 나눠요.", "ORDER BY col1, col2 DESCENDING"],
      ["UPDATE ... SET set_expression1 set_expression2 ...", "변경 식을 공백으로 나눠요.", "SET a = 1, b = 2"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "7.40 SP05의 엄격 모드가 아니면 아직 통하지만 목록은 항상 쉼표로 나눠야 해요."
  ],
  src: [

  ]
},
"ABAP SQL 옛 호스트 변수 (@ 없음)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["@ 없는 호스트 변수", [
      ["SELECT * FROM spfli INTO TABLE itab WHERE carrid = carrid.", "ABAP 변수에 @를 안 붙인 모양이에요. DB 이름과 ABAP 변수를 구별하기 어려워요.", "INTO TABLE @gt_itab WHERE carrid = @gv_carrid"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "엄격 모드(7.40 SP05부터)에서는 금지고, 항상 @를 써서 ABAP 데이터 오브젝트와 DB 이름을 구별해야 해요."
  ],
  src: [

  ]
},
"SELECT, CLIENT SPECIFIED (옛)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["CLIENT SPECIFIED의 동작", [
      ["... CLIENT SPECIFIED { [entity1~clnt] [, entity2~clnt] ... } | [(clnt_syntax)]", "USING과 같은 자리에 쓸 수 있어요. 현재 쿼리에서만 암묵적 클라이언트 처리를 꺼서, 현재 클라이언트 조건도 JOIN의 클라이언트 열 같음 조건도 만들지 않아요. 서브쿼리와 SELECT/WITH의 여러 쿼리는 각각 따로 정해요. USING과 달리 sql_cond의 서브쿼리에도 쓸 수 있어요.", "USING CLIENT / USING ALL CLIENTS"],
      ["entity~clnt", "클라이언트 의존 CDS 엔티티에 쓰면 클라이언트 필드를 읽어 결과에 넣어요. 의존 CDS DDIC 기반 뷰나 table function의 구조에는 클라이언트 컴포넌트가 없어서 열이 결과에 암묵적으로 더해져요. 그 필드를 문장에서 쓰려면 entity~clnt로 이름을 붙여요.", ""],
      ["못 쓰는 경우", "정적으로 클라이언트 독립임을 알 때, @Environment.systemField:#CLIENT 입력 매개변수가 있는 CDS 엔티티, @ClientHandling.algorithm:#SESSION_VARIABLE이나 session variable을 쓰는 CDS DDIC 기반 뷰, 항상 $session.client를 평가하는 CDS view entity", ""],
      ["접근 제어(CDS 역할)", "CDS 역할이 연결된 엔티티에 쓰면 예외가 나요. AccessControl.authorizationCheck:#NOT_ALLOWED 없이 만든 엔티티에 WITH PRIVILEGED ACCESS 없이 쓰면 문법 오류예요.", ""],
      ["경로 식", "클라이언트 의존 대상의 CDS 연관(association)이나 CTE 연관, FROM 절의 클라이언트 의존 소스를 가진 연관 경로 식과는 같이 못 써요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "USING은 암묵적 클라이언트 처리를 바꾸는(전환하는) 것이고, CLIENT SPECIFIED는 그것을 끄는 것이라서 결과 구조가 달라져요. 다른 클라이언트의 데이터를 읽으려면 USING을 써요.",
    "CLIENT SPECIFIED를 쓰면 클라이언트 열이 일반 열처럼 다뤄져요. WHERE에 클라이언트 ID가 없으면 모든 클라이언트에서 선택돼요. 클라이언트 의존 테이블의 JOIN에서는 ON 조건에 클라이언트 열 비교를 직접 써야 해요.",
    "WHERE에 클라이언트 ID가 없으면 ABAP SQL 엔진이 처리할 수 없고 테이블 버퍼를 건너뛰며, FROM @itab으로 쓴 인터널 테이블을 DB에 보내야 하는데 그건 문장당 하나만 가능해요.",
    "나머지 옵션과 주의는 [[SELECT, CLIENT SPECIFIED (옛), 세부]]에 모아 뒀어요."
  ],
  src: [

  ]
},
"UPDATE·DELETE, CLIENT SPECIFIED (옛)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["UPDATE SET, DELETE FROM의 CLIENT SPECIFIED", [
      ["... CLIENT SPECIFIED ...", "WHERE 조건을 쓸 수 있는 UPDATE SET과 DELETE FROM에서 USING 대신 써요. 현재 쓰기 문장의 암묵적 클라이언트 처리를 꺼요. 현재 클라이언트 조건이 만들어지지 않아요.", "USING CLIENT clnt, USING CLIENTS IN ..., USING ALL CLIENTS"],
      ["WHERE 없이 쓰면", "대상의 모든 줄을 처리해요. DELETE면 전체 내용을 지워요.", "USING ALL CLIENTS"],
      ["동적 대상이 클라이언트 독립", "옵션이 무시돼요.", ""],
      ["정적 대상이 클라이언트 독립", "엄격 모드(7.40 SP05부터)에서는 문법 오류, 그 밖에는 경고예요. 정적으로 클라이언트 독립임을 알면 쓸 수 없어요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "7.54부터 엄격 모드와 글로벌 임시 테이블 접근에서 금지예요."
  ],
  src: [

  ]
},
"EXEC SQL ... PERFORMING": {
  lvl: "심화", pre: ["EXEC SQL", "EXIT FROM SQL"],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["암묵적 커서 처리", [
      ["EXEC SQL PERFORMING subr. SELECT ... INTO :wa1 :wa2 ... ENDEXEC.", "Native SQL 인터페이스가 SELECT를 위한 커서를 열고 줄을 한 줄씩 읽어요. 읽을 때마다 같은 프로그램의 서브루틴 subr을 불러요. 임베디드 Native SQL 문장은 SELECT만 쓸 수 있어요. subr에는 매개변수 인터페이스가 없어요.", "OPEN, FETCH, CLOSE를 쓰는 명시적 커서"],
      ["sy-dbcnt, sy-subrc", "서브루틴 안에서 sy-dbcnt는 지금까지 읽은 줄 수, sy-subrc는 0이에요. ENDEXEC 뒤에 sy-dbcnt는 읽은 전체 줄 수, sy-subrc는 4예요. 줄 수가 2,147,483,647을 넘어 오버플로하면 sy-dbcnt는 -1이에요.", ""],
      ["빠져나가기", "옛 EXIT FROM SQL로 암묵적 커서 처리를 끝낼 수 있어요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "INTO의 호스트 변수가 프로그램의 전역 데이터 오브젝트면 서브루틴에서 평가할 수 있어요. 클래스 안에서는 금지고, 전역 클래스의 메서드는 호출 프로그램의 전역 데이터와 서브루틴에 접근할 수 없기 때문이에요.",
    "[[EXEC SQL]]과 [[EXIT FROM SQL]]을 같이 봐요."
  ],
  src: [
    "abennative_sql_obsolete.htm",
    "abenexec_sql_cursor_implicit.htm"
  ]
},
"MODIFY·DELETE dbtab, VERSION": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["VERSION 옵션", [
      ["MODIFY { dbtab | *dbtab } VERSION vers.", "dbtab이 아니라 T + vers 내용 이름의 테이블을 처리해요. 줄 내용은 테이블 작업 영역 dbtab(또는 dbtab*)에서 가져와요.", "MODIFY (dbname) FROM @wa. 처럼 동적 테이블 지정"],
      ["DELETE { dbtab | *dbtab } VERSION vers.", "마찬가지로 T + vers 이름의 테이블을 처리해요. 키 필드 값은 작업 영역 dbtab(또는 dbtab*)에서 가져와요.", "DELETE FROM (dbname) WHERE ..."],
      ["vers", "최대 네 글자의 c 타입 데이터 오브젝트예요.", ""],
      ["dbtab", "T로 시작하고 다섯 글자 이하인 DDIC 테이블이나 테이블 뷰여야 해요. 이름 규칙에 안 맞거나 테이블이 없으면 문장은 실행되지 않아요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "옛 접근 문장 전체(READ TABLE dbtab, LOOP AT dbtab, REFRESH itab FROM, MODIFY·DELETE dbtab VERSION)는 ABAP SQL보다 앞선 것으로 ABAP SQL에 속하지 않아요. 키워드가 인터널 테이블 문장을 닮았어요. 하위 호환용이고 T로 시작하는 5글자 이하 테이블에만 쓸 수 있어요. MODIFY와 DELETE는 ABAP SQL에 같은 키워드가 있어서, VERSION을 쓸 때만 ABAP SQL 문장이 아니에요.",
    "클래스 안에서는 VERSION을 쓸 수 없어요. ABAP SQL의 다른 옵션은 VERSION과 함께 쓸 수 없어요. 옛 접근 문장은 암묵적 클라이언트 처리가 없어서 테이블의 클라이언트 ID를 직접 지정해야 해요. 애플리케이션 프로그램은 현재 클라이언트의 데이터만 써야 해요."
  ],
  src: [
    "abendb_access_obsolete.htm",
    "abapdelete_dbtab_obsolete.htm"
  ]
},
"DDIC 외부 뷰 (옛, SAP HANA XSC)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["DDIC 외부 뷰의 사용 제한", [
      ["분석 뷰(analytic view)", "SELECT *로 읽을 수 없어요. HANA SQL의 SELECT와 같은 규칙이라 개별 열과 GROUP BY를 써야 해요. SELECT *를 쓰면 런타임 오류가 나요.", ""],
      ["매개변수가 있는 계산 뷰", "모든 매개변수에 기본값이 있어야 읽을 수 있어요. 없으면 읽기가 취소되고 런타임 오류가 나요.", ""],
      ["XSC와 XSA", "XSC 저장소의 HANA 뷰에는 DDIC 외부 뷰를 쓸 수 있어요. XSA의 HDI 오브젝트에는 외부 뷰를 만들 수 없어서 AMDP나 ADBC를 써요.", "AMDP, ADBC"],
      ["SAP HANA Cloud", "XSC를 지원하지 않아서 DDIC 외부 뷰를 쓸 수 없어요.", ""],
      ["사용 위치", "ABAP CDS나 AMDP로 해결할 수 없는 경우에만 써요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "ABAP SQL은 ABAP Dictionary에 구조가 정의된 모든 DB 테이블과 뷰에 접근할 수 있어요. 하지만 SAP HANA 뷰(속성·분석·계산 뷰)는 HANA 전용 타입과 다른 이름 규칙을 써서 ABAP SQL로 직접 읽을 수 없어요. 그래서 DDIC 외부 뷰가 프록시 역할을 했어요.",
    "XSC 대신 XSA를 쓰면서 XSC 전용 접근 방식이 옛 방식이 되었어요."
  ],
  src: [
    "abenhana_xsc_obsolete.htm",
    "abensap_hana_access_xsc.htm"
  ]
},
"데이터베이스 프로시저 프록시 (옛, SAP HANA XSC)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  p: ["SQLScript 프로시저를 부르는 방법은 Native SQL, AMDP, 그리고 CALL DATABASE PROCEDURE와 프록시가 있어요. 프록시는 프로시저 매개변수의 DB 타입을 ABAP 타입으로 맞추고, 전역 인터페이스를 만들어서 호출 프로그램이 그 타입을 참조해요. 현재 AS ABAP의 표준 DB가 SAP HANA이고 다른 HANA에 보조 연결이 필요 없다면 AMDP가 훨씬 편해요. 프록시는 보조 연결로 다른 HANA를 쓰는 side-by-side 시나리오에서만 필요해요."],
  g: [
    ["프록시 생성 방법", [
      ["ADT(ABAP development tools for Eclipse)", "ABAP 퍼스펙티브의 도구로 만들어요. SQLScript 프로시저가 SAP HANA 저장소에 있어야 해요.", ""],
      ["API 라이브러리", "클래스 CL_DBPROC_PROXY, 인터페이스 IF_DBPROC_PROXY_PUBLIC_API를 써요. 팩토리 클래스 CL_DBPROC_PROXY_FACTORY의 GET_PROXY_PUBLIC_API로 만들고, GET_PROXY_QUERY_API로 프로시저와 프록시 정보를 조회해요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]],
    ["기본 타입 대응 (HANA → DDIC)", [
      ["SMALLINT", "2바이트 정수", "INT2"],
      ["INTEGER", "4바이트 정수", "INT4"],
      ["BIGINT", "8바이트 정수", "INT8"],
      ["DECIMAL, SMALLDECIMAL", "packed 수", "DEC"],
      ["FLOAT", "이진 부동소수점", "FLTP"],
      ["NVARCHAR", "유니코드 문자열", "CHAR"]
    ], ["HANA 타입", "뜻", "DDIC 타입"]],
    ["CALL DATABASE PROCEDURE 매개변수 전달", [
      ["EXPORTING p1 = a1 ... IMPORTING p1 = a1 ...", "프록시 매개변수 p에 실제 매개변수 a를 대응시켜요. 정적 호출과 동적 호출 모두 가능해요. 읽는 위치는 일반 식 위치예요. 실제 매개변수의 타입은 데이터베이스 프로시저 인터페이스의 타입 선언을 참조해서 정해요.", ""],
      ["PARAMETER-TABLE ptab", "동적 호출에서만 써요. ptab은 타입 풀 ABAP의 abap_parmbind_tab 타입 해시 테이블이에요. NAME 열에 프록시 매개변수 이름을 넣고, KIND 열은 CL_ABAP_OBJECTDESCR의 상수 EXPORTING과 IMPORTING 값만 가능해요. 전달 규칙은 동적 메서드 호출과 같아요.", ""]
    ], ["옵션", "설명", "비고"]]
  ],
  n: [
    "HANA 타입 DATE, TIME, TIMESTAMP를 DDIC 타입 DATN, TIMN, UTCLONG으로 맞추는 건 지원하지 않아요. 기본 대응을 바꿀 수 있지만 매개변수 이름이 바뀔 수 있어요.",
    "프록시가 참조하는 DDIC 타입을 나중에 바꾸면 프록시가 자동 생성되지 않아서 DB가 맞지 않게 될 수 있어요. 그때는 프록시를 직접 다시 생성해요.",
    "AMDP로 관리하는 프로시저에도 프록시를 만들 수 있지만 좋은 방법이 아니에요.",
    "나머지 옵션과 주의는 [[데이터베이스 프로시저 프록시 (옛, SAP HANA XSC), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abensql_script.htm",
    "abapcall_db_proc_parameters.htm",
    "abapcall_db_proc_parameter_tables.htm"
  ]
},
"EXPORT, IMPORT 옛 형태 (짧은 파라미터 목록·ID 생략·dbtab)": {
  lvl: "심화", pre: ["EXPORT", "IMPORT", "FREE MEMORY"],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["데이터 클러스터 옛 형태", [
      ["EXPORT dobj1 dobj2 ... TO medium  /  IMPORT dobj1 dobj2 ... FROM medium", "파라미터 목록을 p = dobj 없이 데이터 오브젝트 이름만 쓰는 짧은 형태예요. 클러스터에 그 이름으로 저장하고 찾아요. 클래스 밖에서만 되고 인스턴스 컴포넌트 선택자나 오프셋/길이가 든 이름은 안 돼요. 정상 형태와 섞어 쓸 수 있어요.", "EXPORT p1 = dobj1 ... / IMPORT p1 = dobj1 ..."],
      ["동적 파라미터 목록에서 열이 하나인 테이블", "인터널 테이블 ptab으로 동적으로 정할 때도 열이 하나인 테이블이면 짧은 형태가 돼요. 이것도 옛 방식이에요.", "열이 두 개(이름, 값)인 테이블"],
      ["EXPORT ... TO MEMORY / IMPORT ... FROM MEMORY (ID 없음)", "ID를 안 쓰면 ABAP 메모리의 이름 없는 영역에 쓰고 읽어요. 모든 ID 없는 EXPORT가 같은 데이터 클러스터를 덮어써서 오류가 나기 쉽고, 클래스 안에서는 금지예요.", "... ID id"],
      ["FREE MEMORY. (ID 없음)", "ABAP 메모리의 모든 데이터 클러스터를 지워요. 로컬 업데이트 때문에 런타임이 내부적으로 쓴 데이터 클러스터도 지워요. 클래스 안에서는 금지예요.", "FREE MEMORY ID id."],
      ["TABLES dbtab. + EXPORT/IMPORT ... TO|FROM DATABASE|SHARED MEMORY|SHARED BUFFER [CLIENT cl] ID id (FROM wa, TO wa 없음)", "FROM wa나 TO wa를 안 쓰면 런타임이 TABLES로 선언한 테이블 작업 영역의 SRTF2와 CLUSTR 사이 컴포넌트를 옮기려고 해요. 작업 영역을 못 찾으면 옮기지 않아요. 전역 클래스에는 테이블 작업 영역이 없어요.", "FROM wa / TO wa를 명시"],
      ["IMPORT ... FROM DATABASE ... MAJOR-ID id1 [MINOR-ID id2]", "클래스 밖에서 ID 대신 쓸 수 있어요. 첫 부분이 id1과 같은 클러스터를 읽고, MINOR-ID를 쓰면 id1 글자 수 뒤 위치가 id2 이상인 클러스터예요. 처음 찾은 곳에서 끝나요.", "정확한 ID를 프로그램에서 만들어서 ID id"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "MINOR-ID(id2)는 숫자만이나 글자만 담아야 해요. 섞이면 플랫폼에 따라 검색 결과가 달라질 수 있어요. ID가 유일하지 않아서 MAJOR-ID, MINOR-ID는 옛 방식이에요. 예: Sausage로 저장한 클러스터는 MAJOR-ID Sau로 찾아지고, MINOR-ID ab도 찾아지지만 yz는 찾아지지 않아요.",
    "짧은 형태는 현재 이름이 저장되는 ID라서, 다른 문맥에서 IMPORT하려면 내보낸 쪽의 이름을 똑같이 알아야 해요.",
    "[[EXPORT]], [[IMPORT]], [[FREE MEMORY]]의 정상 형태와 비교해 봐요."
  ],
  src: [
    "abapexport_import_obsolete.htm",
    "abapexport_import_mem_id_obsolete.htm",
    "abapfree_mem_id_obsolete.htm",
    "abapexport_import_tables_area.htm",
    "abapimport_obsolete_id.htm"
  ]
},
"Context (옛)": {
  lvl: "심화", pre: ["CONTEXTS", "SUPPLY", "DEMAND"],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["Context 구성", [
      ["필드", "키 필드와 파생 필드로 나뉘어요.", ""],
      ["모듈", "키 필드에서 파생 필드 값을 만드는 방법이에요. ABAP Dictionary의 외래 키 종속, 함수 모듈, 다른 Context를 바탕으로 해요.", ""],
      ["Context 프로그램", "Context Builder가 생성하는 특수 ABAP 프로그램(CONTEXT_X_...)이에요.", ""],
      ["문장", "CONTEXTS(선언), SUPPLY(키 채우기), DEMAND(파생 값 읽기)", "[[CONTEXTS]], [[SUPPLY]], [[DEMAND]]"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]],
    ["Context 버퍼", [
      ["구조", "Context 프로그램이 관리하는 트랜잭션 간 AS 인스턴스 버퍼예요. 공유 메모리의 구조 CONTEXTB와 ID IB로 EXPORT TO SHARED BUFFER와 IMPORT FROM SHARED BUFFER로 다뤄요. 정해진 때에 갱신하고 변경을 즉시 따라가지는 않아요.", ""],
      ["Permanent (P)", "기본값이에요. 트랜잭션을 넘어 유지되지만 정각(8:00, 9:00 ...)마다 초기화돼요. 못 찾은 항목은 버퍼링하지 않아요. Context Builder에서 수동으로 지울 수 있고 모든 AS 인스턴스에 영향을 줘요.", ""],
      ["Temporary (T)", "현재 트랜잭션 동안만 버퍼링해요.", ""],
      ["No buffering (N)", "버퍼링하지 않아요.", ""],
      ["버퍼 크기", "모듈마다 permanent 버퍼에 담을 최대 항목 수를 정해요. 기본 128이고 바꾸지 않기를 권해요. 한 모듈이 버퍼 전체를 차지하지 않게 하려는 거예요. 시스템이 한 시간마다 버퍼를 초기화해요.", ""],
      ["I 버퍼와 E 버퍼", "I 버퍼는 모듈의 입력 필드에 파생 값을 대응시키는 테이블이고 키 값 항목은 하나예요. E 버퍼는 Context의 키 필드에 모듈의 파생 값을 대응시키는 테이블이고 키 값 항목이 여러 개일 수 있으며, 앞 단계 모듈들의 I 버퍼를 조인한 것일 수 있어요.", ""]
    ], ["항목", "설명", "비고"]]
  ],
  n: [
    "Context는 매우 전문적인 클래스에 비교할 수 있지만 ABAP Objects는 아니에요. 자주 쓰는 파생 데이터를 빠르게 읽으려고 만들었고 ABAP Objects가 나온 뒤로 개발이 중단되었어요. 공유 오브젝트로 바꿀 수 있어요.",
    "나머지 옵션과 주의는 [[Context (옛), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abencontext_buffer.htm"
  ]
}
});
}
