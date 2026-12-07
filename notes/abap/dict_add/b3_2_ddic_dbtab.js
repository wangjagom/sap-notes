// ===== 원본 전체 묶음 3: 클래스·DDIC (2) Database Table =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["DDIC: Database Table","abenddic_database_tables.htm","ddic",0,"데이터베이스의 실제 테이블을 DDIC에서 정의한 객체예요. 평평한 구조체(필드 목록) + 기술 설정 + 의미 속성(PK, Foreign Key, Delivery Class ...)으로 이뤄져요. 활성화(Ctrl+F3)하면 데이터베이스에 CREATE TABLE이 실행돼요. ABAP SQL은 DDIC에 정의된 테이블만 읽을 수 있어요.","\" SE11 → Database table → ZFLIGHT_LOG\n\"   MANDT   MANDT      (PK)\n\"   CARRID  S_CARR_ID  (PK)\n\"   CONNID  S_CONN_ID  (PK)\n\"   LOGTXT  CHAR 80\nDATA ls_log TYPE zflight_log.          \" 구조체 타입으로도 써요\n\nSELECT * FROM zflight_log\n  WHERE carrid = 'LH'\n  INTO TABLE @DATA(lt_log).",""],
["DDIC: 기술 설정 (Technical Settings)","abenddic_database_tables_techspec.htm","ddic",0,"Database Table의 물리적 속성이에요. Data Class, Size Category, 버퍼링, Logging, Storage Type, Load Unit을 정해요. SE11 툴바의 기술 설정(Technical Settings) 버튼으로 들어가고, 테이블과 따로 활성화·이송되는 독립 객체예요.","\" SE11 → 테이블 → Technical Settings\n\"   Data Class     APPL0 (마스터 데이터)\n\"   Size Category  0\n\"   Buffering      not allowed\n\"   Log Changes    off\n\"   Storage Type   Column Store",""],
["DDIC: 테이블 버퍼링","abenddic_database_tables_buffer.htm","ddic",0,"자주 읽고 거의 안 바뀌는 테이블을 AS 인스턴스의 공유 메모리(Table Buffer)에 올려 두고 ABAP SQL 읽기를 거기서 처리하게 하는 설정이에요. 기술 설정에서 허용 여부와 버퍼링 종류(Single Record, Generic, Full)를 정해요.","\" 기술 설정: Buffering switched on, Fully buffered\nSELECT SINGLE carrname\n  FROM scarr\n  WHERE carrid = 'LH'\n  INTO @DATA(lv_name).          \" 버퍼에서 읽어요\n\nSELECT carrname FROM scarr\n  BYPASSING BUFFER\n  INTO TABLE @DATA(lt_name).    \" 버퍼를 건너뛰고 DB에서",""],
["DDIC: Key Field·Client 의존","abenddic_database_tables_key.htm","ddic",0,"테이블 필드 중 Key 표시(PK)를 한 필드들이 테이블의 Primary Key가 돼요. Key Field는 테이블 맨 앞에 붙어 있어야 하고 16개까지예요. 첫 Key Field가 CLNT 타입(MANDT)이면 클라이언트 의존 테이블이 돼요.","\" PK = MANDT + CARRID + CONNID (클라이언트 의존)\nSELECT SINGLE *\n  FROM spfli\n  WHERE carrid = 'LH'\n    AND connid = '0400'\n  INTO @DATA(ls_spfli).   \" MANDT는 자동으로 현재 클라이언트",""],
["DDIC: 초기값 플래그 (NOT NULL)","abenddic_database_tables_init.htm","ddic",0,"테이블 필드의 Initial Values 칸이에요. 켜면 데이터베이스에서 NOT NULL이 되고, 기존 테이블에 새 필드를 넣을 때 모든 줄에 타입 초기값을 채워요. 끄고 새 필드를 넣으면 기존 줄에 NULL이 들어갈 수 있어요.","\" NULL 값은 ABAP 변수에 대응하는 값이 없어요. WHERE로 찾아요\nSELECT carrid, connid\n  FROM zflight_log\n  WHERE logtxt IS NULL\n  INTO TABLE @DATA(lt_null).",""],
["DDIC: Foreign Key·Check Table","abenddic_database_tables_forkeyrel.htm","ddic",0,"테이블 필드에 Check Table을 연결해 '이 필드 값은 Check Table의 PK에 있어야 한다'는 관계를 정해요. 필드가 있는 쪽이 Foreign Key Table, 값 목록 쪽이 Check Table이에요. 화면 입력 검사·F4 도움말·View·Lock Object에서 쓰고, ABAP SQL은 FK를 검사하지 않아요.","\" SPFLI-CARRID → Check Table SCARR (FK)\n\" ABAP SQL은 FK를 검사하지 않으니 쓰기 전에 직접 확인해요\nSELECT SINGLE @abap_true\n  FROM scarr\n  WHERE carrid = @ls_new-carrid\n  INTO @DATA(lv_exists).\nIF lv_exists = abap_true.\n  INSERT spfli FROM @ls_new.\nENDIF.",""],
["DDIC: Delivery Class","abenddic_database_tables_delivery.htm","ddic",0,"테이블 데이터를 설치·업그레이드·클라이언트 복사·이송할 때 어떻게 다룰지 정한 분류예요. SE11 Delivery and Maintenance 탭에서 정해요. 업무 데이터는 A, 고객 Customizing은 C를 가장 많이 써요.","\" SE11 → Delivery and Maintenance 탭\n\"   Delivery Class   A  (Application table)\n\"   Data Browser/Table View Maint.  Display/Maintenance Allowed\n\" DDL: @AbapCatalog.deliveryClass : #A",""],
["DDIC: Index","abenddic_database_tables_index.htm","ddic",0,"데이터베이스 검색을 빠르게 하는 구조예요. PK로 자동으로 만들어지는 Primary Index가 하나 있고, 필요하면 3글자 ID로 Secondary Index를 더 만들어요. SAP HANA에서는 Fuzzy Search Index도 있어요. SE11 툴바의 Indexes 버튼에서 만들어요.","\" Secondary Index ZCY: SPFLI의 CITYFROM\n\" 데이터베이스 이름은 SPFLI~ZCY\nSELECT carrid, connid\n  FROM spfli\n  WHERE cityfrom = 'FRANKFURT'\n  INTO TABLE @DATA(lt_conn).   \" 쓸지 말지는 DB 옵티마이저가 정해요",""],
["DDIC: 표시·유지보수 설정 (Data Browser/Table View Maint.)","abenddic_database_tables_maint.htm","ddic",0,"테이블을 SE16(Data Browser), ADT Data Preview, SM30/SM31(Table View Maintenance)에서 보고 고칠 수 있는지 정하는 설정이에요. SE11 Delivery and Maintenance 탭의 'Data Browser/Table View Maint.' 칸이에요.","\" SE11 → Delivery and Maintenance\n\"   Display/Maintenance Allowed\n\" DDL\n@AbapCatalog.dataMaintenance : #ALLOWED",""],
["DDIC: Global Temporary Table (GTT)","abenddic_database_tables_gtt.htm","ddic",0,"한 데이터베이스 LUW 동안만 임시 데이터를 담는 특별한 Transparent Table이에요. LUW가 시작될 때 항상 비어 있어야 해서, ABAP SQL로 채웠으면 LUW가 끝나기 전에 직접 비워야 해요. 안 비우면 암시적 커밋 때 COMMIT_GTT_ERROR가 나요.","\" GTT: @AbapCatalog.tableCategory : #GLOBAL_TEMPORARY\nINSERT zgtt_sum FROM (\n  SELECT carrid, SUM( seatsocc ) AS occ\n    FROM sflight\n    GROUP BY carrid ).\n\nSELECT * FROM zgtt_sum INTO TABLE @DATA(lt_sum).\n\nDELETE FROM zgtt_sum.    \" WHERE 없이 비워야 해요",""],
["DDIC DDL: DEFINE TABLE","abenddicddl_define_table.htm","ddic",0,"ADT(Eclipse)에서 Database Table을 소스 코드로 정의하는 Dictionary DDL 문장이에요. 구조체 애너테이션 + 테이블 애너테이션(Table Category, 유지보수, Delivery Class) 뒤에 { } 안에 필드와 INCLUDE를 적어요. 기술 설정과 Secondary Index는 DDL로 못 쓰고 ADT 폼 화면에서 정해요.","@EndUserText.label : 'Flight log'\n@AbapCatalog.enhancement.category : #NOT_EXTENSIBLE\n@AbapCatalog.tableCategory : #TRANSPARENT\n@AbapCatalog.deliveryClass : #A\n@AbapCatalog.dataMaintenance : #RESTRICTED\ndefine table zflight_log {\n  key client : abap.clnt not null;\n  key carrid : s_carr_id not null\n    with foreign key [0..*,1] scarr\n      where mandt = zflight_log.client\n        and carrid = zflight_log.carrid;\n  key connid : s_conn_id not null;\n  logtxt     : abap.char(80);\n}",""]
);

Object.assign(DETAIL, {
"DDIC: Database Table": {
  src: ["abenddic_dbtab_names.htm", "abenddic_database_tables_tech.htm", "abenddic_database_tables_techstruc.htm", "abenddic_database_tables_sema.htm", "abenddic_database_tables_semastruc.htm", "abenddic_database_tables_semasspec.htm", "abenddic_database_tables_tab_cat.htm", "abenddic_database_tables_adj.htm", "abenddic_dbtab_text_language.htm"],
  p: [
    "Table Category는 보통 Transparent Table이에요. DDIC 정의와 같은 이름·같은 열로 데이터베이스 테이블이 만들어져요. 다른 종류로 [[DDIC: Global Temporary Table (GTT)]]가 있어요. 다른 종류로 만들려면 먼저 Transparent Table로 만든 뒤 바꿔요.",
    "DDIC의 필드 순서와 데이터베이스의 열 순서는 달라도 돼요. ABAP SQL은 DDIC 순서를 따라요. Key Field가 아닌 필드는 순서를 바꿔도 데이터베이스 객체에 영향이 없어요. Native SQL을 쓰면 데이터베이스 열 순서를 직접 신경 써야 해요.",
    "테이블 필드는 항상 기본 타입 하나예요. 참조, 하위 구조체, 테이블 타입은 안 돼요. Include로 넣는 구조체도 이 조건을 지켜야 하고 하위 구조체가 없어야 해요. Include를 넣을 때 전체를 Key로 하거나(Key 필드 사이나 바로 뒤에), 전체 초기값 플래그를 줄 수 있어요.",
    "SE11 메뉴 Utilities → Database Object로 데이터베이스에 실제로 만들어진 정의를 볼 수 있어요.",
    "이미 있는 테이블을 바꾸고 활성화하면 데이터베이스 조정(Adjustment, SE14)이 필요할 수 있어요. 아래 표의 경우예요. 줄이 많으면 오래 걸리고 Foreign Key가 맞지 않게 될 수 있어요."
  ],
  g: [
    ["테이블을 이루는 것", [
      ["구조 (Fields 탭)", "필드 이름, Data Element 또는 Built-in 타입, Include, Enhancement Category", ""],
      ["기술 설정", "Data Class, Size Category, 버퍼링, Logging, Storage Type, Load Unit(DDIC: 기술 설정 (Technical Settings))", ""],
      ["의미 속성", "Key Field, Client 의존, Foreign Key, 초기값 플래그, Delivery Class, Index, 유지보수 설정, Text Language", ""]
    ], ["부분", "내용", "예"]],
    ["한계와 규칙", [
      ["이름", "16글자까지 + Structure 이름 규칙", "ZFLIGHT_LOG"],
      ["필드 이름", "TRESE의 예약어 금지예요.", ""],
      ["CHAR 길이", "1333글자까지", ""],
      ["LRAW, LCHR", "테이블 끝에 하나만. 바로 앞에 길이용 INT2/INT4 필드", ""],
      ["필드 수", "SAP_BASIS 750, 그 밖 Row Store 1000 / Column Store 1500", ""],
      ["전체 길이", "SAP_BASIS는 4030(비글자 바이트 + 평평한 글자 수). 그 밖은 DB 한계(HANA 512KB). 깊은 필드는 참조 크기만 세요", ""]
    ], ["항목", "내용", "예"]],
    ["조정(Adjustment)이 필요한 변경", [
      ["Client 열 추가", "데이터를 T000의 모든 클라이언트로 복사해요", ""],
      ["필드 삭제", "Key Field를 지우면 줄이 사라질 수 있어요", ""],
      ["필드 이름 변경", "옛 필드를 지우고 새 필드를 붙여요. 옛 열 데이터가 사라져요", ""],
      ["필드 기술 속성 변경", "타입·길이 변경", ""]
    ], ["변경", "결과", "예"]],
    ["Text Language", [
      ["LANG 필드 하나를 표시", "MDMP ↔ Unicode 시스템 사이 데이터 변환(IMPORT FROM 데이터 클러스터, 바이너리 RFC의 TABLES 파라미터)에 써요", ""],
      ["이송", "CTS 설정에 따라 원래 언어 줄만 이송될 수 있어요", ""]
    ], ["설정", "효과", "예"]]
  ],
  n: [
    "Structure를 조건만 맞으면 Database Table로 바꿀 수 있고, 반대로 Database Table을 Structure로 바꾸면 데이터베이스 객체가 지워져요.",
    "Data Element나 Domain을 바꾸기 전에 Where-Used List로 어떤 테이블이 쓰는지 봐요.",
    "SAP가 준 테이블은 Customizing Include나 Append Structure로 원본을 고치지 않고 늘려요([[DDIC: 확장 (Append·Customizing Include)]]).",
    "알맞은 CDS View를 Replacement Object로 지정하면 ABAP SQL 읽기가 그쪽으로 가요([[DDIC: Replacement Object]])."
  ]
},
"DDIC: 기술 설정 (Technical Settings)": {
  src: ["abenddic_database_tables_dat_type.htm", "abenddic_database_tables_siz_cat.htm", "abenddic_database_tables_protocol.htm", "abenddic_database_tables_storage.htm", "abenddic_database_tables_load_unit.htm", "abenddic_database_tables_act_type.htm"],
  p: [
    "Table Category와 Activation Type을 뺀 기술 설정은 테이블과 따로 활성화·이송되는 독립 객체예요. 의미 없는 조합은 ATC 검사가 오류로 알려 줘요."
  ],
  g: [
    ["Data Class (Oracle에서만 효과)", [
      ["APPL0", "마스터 데이터. 거의 안 바뀌어요", "주소, 거래처"],
      ["APPL1", "트랜잭션 데이터. 자주 바뀌어요", "재고, 주문"],
      ["APPL2", "조직 데이터. 설정 때 넣고 거의 안 바뀌어요", "T005 국가 코드"],
      ["USR, USR1", "고객 개발 테이블", ""]
    ], ["값", "뜻", "예"]],
    ["Size Category (예상 줄 수)", [
      ["0", "처음 잡는 메모리가 가장 작아요(SPFLI 기준 0~3,600줄)", ""],
      ["1~8", "단계마다 커져요(SPFLI 기준 1은 3,600~14,000줄)", ""],
      ["9", "가장 커요(SPFLI 기준 1,400만~5억 9천만 줄)", ""]
    ], ["값", "뜻", "예"]],
    ["Logging (Log Changes)", [
      ["켜면", "ABAP SQL 변경을 DBTABLOG에 기록. SCU3에서 봐요", ""],
      ["rec/client", "프로필 파라미터: ALL / 클라이언트 목록 / OFF", ""],
      ["제한", "한 줄이 16000바이트를 넘으면 안 돼요. 서브쿼리 INSERT 안 돼요.", ""],
      ["확인", "CL_DBI_UTILITIES=>IS_LOGGING_ON", ""]
    ], ["항목", "내용", "예"]],
    ["Storage Type (SAP HANA에서만)", [
      ["Column Store", "분석용 데이터, 아주 많은 줄(압축), Full Text Index, HANA 전용 타입", "기본으로 권장"],
      ["Row Store", "한 줄씩 자주 읽고 쓰는 테이블. GTT는 이것만 돼요", ""]
    ], ["값", "언제", "예"]],
    ["Load Unit (SAP HANA)", [
      ["Column Preferred (기본)", "처음 만들 때만 적용. DB 쪽에서 바꿔도 불일치로 보지 않아요", ""],
      ["Page Preferred", "NSE로 디스크 페이지에 두고 필요할 때 읽어요. 크고 덜 쓰는 테이블", ""],
      ["Column / Page Enforced", "DDIC 값이 DB에 강제되고 일관성 검사도 해요", ""],
      ["제한", "Page Loadable은 Row Store, GTT, Data Aging 테이블에 못 써요", ""]
    ], ["값", "뜻", "예"]],
    ["Activation Type", [
      ["00", "SE11에서 활성화. 일반 업무 테이블은 항상 이것", ""],
      ["01, 02, 10", "커널·런타임용 SAP 내부 테이블 전용", ""]
    ], ["값", "뜻", "예"]]
  ],
  n: [
    "Logging을 켜면 테이블 접근이 느려지고, 많은 테이블에서 켜면 로그 테이블에 잠금 경합이 생길 수 있어요.",
    "Size Category F4 도움말에서 지금 테이블 기준 줄 수 구간을 볼 수 있어요.",
    "버퍼링은 [[DDIC: 테이블 버퍼링]]을 봐요."
  ]
},
"DDIC: 테이블 버퍼링": {
  src: [],
  p: [
    "버퍼는 데이터베이스 인터페이스가 관리해요. 버퍼링이 켜진 테이블을 ABAP SQL이나 클래식 Dynpro로 읽으면 자동으로 버퍼를 써요. 버퍼를 쓰려면 버퍼링 종류에 따른 조건(예: Single Record는 전체 키로 SELECT SINGLE)이 맞아야 해요.",
    "버퍼는 AS 인스턴스마다 따로 있어서, 다른 인스턴스에서 바꾼 데이터는 동기화될 때까지 잠깐 옛 값이 보일 수 있어요. 그래서 자주 바뀌거나 항상 최신이어야 하는 데이터에는 쓰지 않아요."
  ],
  g: [
    ["버퍼링 허용 (Buffering)", [
      ["Buffering not allowed", "버퍼링 안 해요. 다른 시스템에서도 켜면 안 된다는 뜻이에요", "트랜잭션 데이터"],
      ["Buffering allowed but switched off", "배달될 때는 꺼져 있지만 시스템에 따라 켜도 돼요", ""],
      ["Buffering switched on", "버퍼링해요. 읽기를 공유 메모리 버퍼로 보내요", "SCARR"]
    ], ["값", "뜻", "예"]],
    ["버퍼링 종류 (Buffering Type)", [
      ["Single records buffered", "읽은 줄 하나만 올려요. 전체 키로 읽을 때 써요", "SELECT SINGLE ... WHERE 전체 PK"],
      ["Generic Area buffered", "앞쪽 Key Field n개가 같은 줄을 한꺼번에 올려요", "클라이언트 + 언어 단위"],
      ["Fully buffered", "처음 읽을 때 테이블 전체를 올려요. 작은 테이블에 써요", "T005"]
    ], ["값", "뜻", "예"]]
  ],
  n: [
    "Generic·Full 버퍼링 테이블은 DDIC Index마다 버퍼 안에도 인덱스가 생겨요. Secondary Index에 'On table buffer only'를 주면 DB에는 만들지 않고 버퍼에만 만들어요.",
    "Database View도 버퍼링할 수 있어요. 기본 테이블이 바뀌면 버퍼 전체가 무효화돼요([[DDIC: Database View]]).",
    "Replacement Object가 있으면 버퍼를 건너뛰어요."
  ],
  chk: ["버퍼링 종류별 자세한 조건(버퍼를 우회하는 ABAP SQL 문장 목록)은 이 묶음 원문에 없어요. ABAP SQL 쪽 'Table Buffering' 원문(abensap_puffering 계열)에서 확인해요."]
},
"DDIC: Key Field·Client 의존": {
  src: ["abenddic_database_tables_client.htm"],
  p: [
    "Key Field 사이에 Key가 아닌 필드가 끼면 안 돼요. Primary Key로 Primary Index가 만들어져서 키 값으로 읽으면 빨라요. 다른 필드 조합으로도 줄을 유일하게 찾을 수 있으면 그것을 Key Candidate라고 해요.",
    "클라이언트 의존 테이블은 클라이언트 복사와 ABAP SQL의 자동 클라이언트 처리 대상이에요. SELECT에 MANDT 조건을 쓰지 않아도 현재 클라이언트만 읽어요."
  ],
  g: [
    ["Key Field 규칙", [
      ["개수", "16개까지", ""],
      ["전체 길이", "DB 기준 900바이트까지. 120을 넘으면 키 전체 값으로 내용 이송이 안 되고(120바이트까지 일반 키로), Lock Object 기본 테이블로 못 써요", ""],
      ["금지 타입", "FLTP, STRING, RAWSTRING, LCHR, LRAW, GEOM_EWKB, DF16_SCL, DF34_SCL", ""],
      ["RAW", "69바이트까지", ""],
      ["NULL", "Key Field에는 NULL을 넣을 수 없어요. 초기값 플래그가 자동으로 켜져요", ""]
    ], ["항목", "내용", "예"]],
    ["Client 의존", [
      ["첫 Key Field가 CLNT", "클라이언트 의존 테이블", "SPFLI-MANDT"],
      ["CLNT 없음", "클라이언트 독립 테이블", "TFDIR"],
      ["T000 (예외)", "첫 열이 CLNT지만 클라이언트 독립. USING, CLIENT SPECIFIED를 못 써요", ""]
    ], ["경우", "결과", "예"]]
  ],
  n: [
    "보통 Delivery Class A 테이블은 클라이언트 의존이고, 시스템 테이블(E, S, W)은 클라이언트 독립이에요.",
    "이미 Check Table로 쓰이는 테이블에는 나중에 Client 필드를 넣을 수 없어요."
  ]
},
"DDIC: 초기값 플래그 (NOT NULL)": {
  src: [],
  p: [
    "대부분의 데이터베이스에서는 플래그가 없어도 필드가 NOT NULL로 만들어져요. 새 테이블을 만들 때와 테이블을 조정할 때는 모든 필드가 NOT NULL이 돼요. 조정 없이 ALTER TABLE로 필드를 붙일 때만, 플래그가 없으면 일부 DB에서 NULL 허용 필드가 돼요.",
    "Include 전체에 플래그를 주면 원래 플래그가 있던 성분만 유지돼요. Include에 플래그를 주지 않으면 모든 성분의 플래그가 꺼져요.",
    "DB에서 실제로 NOT NULL인지는 SE11 Utilities → Database Object로 확인해요."
  ],
  g: [
    ["설정할 수 없는 타입", [
      ["LCHR, LRAW, VARC", "초기값이 없는 타입", ""],
      ["NUMC, RAW (길이 70 이상)", "설정 불가", ""],
      ["GEOM_EWKB", "설정 불가", ""],
      ["RAW (70 미만)", "초기값이 없지만 설정은 돼요", ""]
    ], ["타입", "내용", "예"]]
  ],
  n: [
    "줄이 많은 테이블에 새 필드를 넣으면서 플래그를 켜면 모든 줄에 초기값을 쓰느라 오래 걸려요. 꼭 필요할 때만 켜요.",
    "NULL은 ABAP에 대응 값이 없어요. 읽으면 타입 초기값이 들어오고, 구분하려면 WHERE ... IS [NOT] NULL을 써요."
  ]
},
"DDIC: Foreign Key·Check Table": {
  src: ["abenddic_database_tables_checktab.htm", "abenddic_database_tables_forkey.htm", "abenddic_deprecation.htm"],
  p: [
    "Check Table은 Data Element로 타입을 정한 필드에만 연결할 수 있어요. Domain에 Value Table이 있으면 그것이 기본으로 제안돼요. Check Table의 PK 필드마다 Foreign Key Table의 필드가 하나씩 짝지어지고, 짝끼리 데이터 타입이 같아야 해요(그림 참고).",
    "SE11에서는 필드를 고르고 Foreign Keys 버튼(열쇠 모양)을 눌러 Check Table을 입력하면 짝 필드를 제안해 줘요.",
    "Foreign Key가 있다고 ABAP SQL이 쓰기를 막지 않아요. Foreign Key Table에는 보통 Check Table PK에 정확히 한 번 있는 값만 들어가야 하는데, 이것은 개발자가 직접 지켜야 해요.",
    "FK 필드 종류를 'Key fields of a text table'로 정하면 Foreign Key Table이 Check Table의 Text Table이 돼요. Text Table의 PK는 Check Table PK + LANG 필드 하나예요. Check Table 하나에 Text Table은 하나만 둬요."
  ],
  g: [
    ["Foreign Key 속성", [
      ["Screen Check", "화면 입력 검사를 켜고 끄기. 메시지를 바꿀 수 있어요(&1~&3은 Client 뒤 첫 세 키 값, &4는 Check Table 이름)", ""],
      ["Generic", "그 FK 필드는 입력 검사에서 빼요", ""],
      ["Constant", "Check Table 필드가 그 상수 값이어야 해요", "LANGU = 'E'"],
      ["Inheritance", "Include 필드의 FK를 물려받아요. 끊을 수 있어요", ""],
      ["Cardinality n:m", "주로 문서용. Maintenance View·Help View에서는 의미가 있어요", "1:CN"],
      ["FK 필드 종류", "Not key / Key fields·candidates / Key fields of a text table", ""]
    ], ["속성", "하는 일", "예"]],
    ["Cardinality 값", [
      ["n = 1", "FK Table 줄마다 Check Table 줄이 정확히 하나", ""],
      ["n = C", "Check Table 줄이 없어도 돼요", ""],
      ["m = 1", "Check Table 줄마다 FK Table 줄이 정확히 하나", ""],
      ["m = C", "FK Table 줄이 많아야 하나", ""],
      ["m = N", "FK Table 줄이 하나 이상", ""],
      ["m = CN", "FK Table 줄이 몇 개든 돼요", "SCARR → SPFLI"]
    ], ["값", "뜻", "예"]],
    ["Check Table 제약", [
      ["Key Field", "Check Table인 동안 Key Field를 지우거나 순서를 바꿀 수 없어요", ""],
      ["키 늘리기", "끝에 붙이기만 돼요. 기존 FK는 새 키에 대해 Generic이 돼요", ""],
      ["Client", "나중에 Client 필드를 넣을 수 없어요", ""]
    ], ["항목", "내용", "예"]],
    ["사용 중지 데이터 표시 (CONFIGDEPRECATIONCODE)", [
      ["공백", "유효한 값", ""],
      ["W", "사용 중지 예정. 입력하면 경고, F4에는 보여요", ""],
      ["E", "무효. 입력하면 오류, F4에 안 보여요", ""],
      ["켜고 끄기", "CL_CONFIGURATION_DEPRECATION=>SET_DEPRECATION_ACTIVE( I_RESPECT_OBSOLETE_VALUES ), DEPRECATION_IS_ACTIVE", ""]
    ], ["값", "뜻", "예"]]
  ],
  n: [
    "CONFIGDEPRECATIONCODE 열은 Data Element CONFIG_DEPRECATION_CODE로 만들어요. 옛 이름 CONFIGURATIONDEPRECATIONCODE도 돼요. PAI 모듈로 직접 검사하면 이 열도 직접 봐야 해요.",
    "DDL에서는 WITH FOREIGN KEY로 정의해요([[DDIC DDL: DEFINE TABLE]])."
  ]
},
"DDIC: Delivery Class": {
  src: [],
  g: [
    ["Delivery Class", [
      ["A", "업무 테이블(마스터·트랜잭션 데이터). 비어서 배달. 클라이언트 복사는 프로필 설정에 따라. 고객 시스템 사이 이송은 모두", "ZFLIGHT_LOG"],
      ["C", "고객이 관리하는 Customizing 테이블. 클라이언트 복사 때 복사돼요", "Z 설정 테이블"],
      ["L", "시스템마다 쓰는 로컬 데이터. 복사·가져오기·이송 모두 안 해요. GTT는 항상 L", ""],
      ["G (Obsolete)", "SAP가 넣기만 하는 Customizing. 새로 지정할 수 없어요. 대신 C", ""],
      ["E", "고객도 넣을 수 있는 시스템 테이블. TRESC에 고객 네임스페이스 필요", ""],
      ["S", "SAP 시스템 테이블. 데이터를 Repository 객체처럼 다뤄요", ""],
      ["W", "시스템 관리 데이터. 관리 객체의 이송 객체로 옮겨요", "TFDIR"]
    ], ["값", "뜻", "예"]],
    ["경우별 처리 (클라이언트 의존 테이블)", [
      ["클라이언트 복사", "A: 프로필 플래그가 있을 때만 / C, G, E, S: 복사 / L, W: 안 해요.", ""],
      ["설치·업그레이드·언어 가져오기", "A, C: 클라이언트 000에만 / G: 000은 덮어쓰기, 다른 클라이언트는 새 데이터만 / E, S, W: 모두 덮어쓰기 / L: 안 해요.", ""],
      ["고객 시스템 사이 이송", "L을 뺀 모든 클래스가 이송돼요(대상 클라이언트만)", ""],
      ["SM30 입력", "L, W: 이송 안 돼요 / G, E: TRESC 네임스페이스 검사", ""]
    ], ["경우", "처리", "예"]]
  ],
  n: [
    "클라이언트 독립 데이터는 A, C에서 복사·가져오기를 하지 않아요.",
    "SAP Cloud의 AS ABAP에서는 G를 C처럼 다뤄요.",
    "Replacement Object가 있는 테이블 내용은 이송하지 않아요."
  ]
},
"DDIC: Index": {
  src: [],
  p: [
    "Index는 저장소 객체 기준으로 Standard Index(테이블 정의의 일부로 함께 이송)와 Extension Index(별도 객체로 이송, 원본을 고치지 않음)로 나뉘어요.",
    "Secondary Index의 DB 이름은 '테이블~ID'예요. 테이블을 만들 때 같이 만들어지고, 같은 시스템에서 나중에 더할 수도 있어요. Index마다 짧은 설명이 꼭 필요하고, 활성화 전에 여러 검사를 해요.",
    "SAP HANA Column Store에서는 조건 처리가 이미 빨라서 Secondary Index가 필요 없는 경우가 많아요. 크고 자주 읽는 테이블에서 선택도가 높은 열 하나에 만드는 정도가 좋아요. PK에 이미 있는 열에는 만들 필요가 없어요."
  ],
  g: [
    ["Index 종류", [
      ["Primary Index", "PK로 자동 생성, Unique. ID 0은 예약", ""],
      ["Secondary Index", "Unique 또는 Non-unique. 3글자 ID", "SPFLI~ZCY"],
      ["Fuzzy Search Index", "HANA Column Store, 열 하나(CHAR·SSTRING 길이 6 이상, STRING), Non-unique. AMDP·Native SQL로만 써요", "FS1"],
      ["Full Text Index", "사용 중지 예정. HANA Cloud에서 못 만들어요. 대신 Fuzzy Search Index", "FT1"]
    ], ["종류", "내용", "예"]],
    ["HANA Primary Index 종류", [
      ["INVERTED VALUE", "Column Store 기본. Key 하나여도 돼요", ""],
      ["INVERTED HASH", "HANA2 SPS03 전. 메모리를 적게 써요", ""],
      ["INVERTED INDIVIDUAL", "HANA2 SPS03부터. HASH보다 단순", ""],
      ["HASH/INDIVIDUAL 제약", "Key 2개 이상, Row Store·Temperature 열 불가, 범위(BETWEEN)·접두 검색에 부적합", ""]
    ], ["값", "내용", "예"]],
    ["Index ID 이름 규칙", [
      ["Y, Z로 시작", "고객이 SAP 테이블에 더한 Index", "ZCY"],
      ["J로 시작", "고객이 파트너 테이블에 더한 Index", ""],
      ["H로 시작", "HANA 성능 분석용 예약(SAP Note 1794297)", ""],
      ["그 밖", "다른 테이블은 Y, Z, J, H 말고 자유. Fuzzy는 FS, Full Text는 FT로 시작 권장", ""]
    ], ["규칙", "내용", "예"]]
  ],
  n: [
    "STRING, RAWSTRING, GEOM_EWKB 필드는 Index 필드가 될 수 없어요.",
    "Index를 쓸지는 DB 옵티마이저가 정해요. ABAP에서 강제하지 않아요.",
    "Index를 많이 만들면 INSERT·UPDATE가 느려져요."
  ]
},
"DDIC: 표시·유지보수 설정 (Data Browser/Table View Maint.)": {
  src: [],
  g: [
    ["설정 값", [
      ["Display/Maintenance Not Allowed (#NOT_ALLOWED)", "SE16·Data Preview에서 못 봐요. SE54 유지보수 화면도 못 만들어요(SM30/SM31 불가)", ""],
      ["Display/Maintenance Allowed with Restrictions (#RESTRICTED)", "SE16에서 보기만. SE54로 만들 수 있지만 SM30/SM31은 안 되고 SM34(View Cluster)에서만", ""],
      ["Display/Maintenance Allowed (#ALLOWED)", "SE16에서 보고 고치기. SM30/SM31, SM34 모두 돼요", "Z 설정 테이블"],
      ["Display Only (#DISPLAY)", "SE16에서 보기만. SE54로 만들 수 있지만 SM34·SM30·SM31에서 못 써요", ""]
    ], ["값", "효과", "예"]]
  ],
  n: [
    "도구를 쓰려면 사용자에게 필요한 권한이 모두 있어야 해요.",
    "SM30용 유지보수 화면은 SE11 메뉴 Utilities → Table Maintenance Generator(SE54)로 만들어요."
  ]
},
"DDIC: Global Temporary Table (GTT)": {
  src: [],
  p: [
    "복잡한 DB 처리를 여러 단계로 나눌 때 중간 결과를 담는 용도예요. 일반 테이블보다 관리 비용이 훨씬 적어요. 대부분의 DB는 커밋·롤백 때 GTT 데이터를 자동으로 지우지만, ABAP SQL은 플랫폼 차이를 막으려고 직접 비우기를 강제해요.",
    "비우는 방법은 WHERE 없는 DELETE FROM dbtab, 또는 COMMIT WORK, ROLLBACK WORK, COMMIT/ROLLBACK CONNECTION 같은 명시적 커밋·롤백이에요. 다른 모양의 DELETE는 테이블을 다 지워도 오류를 막지 못해요."
  ],
  g: [
    ["GTT에서 정해진 설정", [
      ["Data Class, Size Category", "의미 없음", ""],
      ["버퍼링", "허용 안 해요", ""],
      ["Logging", "꺼져 있어요", ""],
      ["Storage Type", "Row Store", ""],
      ["Delivery Class", "L", ""],
      ["Replacement Object", "못 정해요", ""],
      ["Key Field", "15개까지", ""]
    ], ["항목", "값", "예"]],
    ["ABAP SQL 규칙", [
      ["채운 뒤 비우기", "LUW 끝나기 전에 직접 비워야 해요. 안 그러면 암시적 커밋 때 COMMIT_GTT_ERROR", ""],
      ["CLIENT SPECIFIED", "옛 모양 CLIENT SPECIFIED 금지예요.", ""],
      ["문법 검사", "엄격 모드(Strict Mode)로 검사해요", ""]
    ], ["규칙", "내용", "예"]]
  ],
  n: [
    "COMMIT WORK, ROLLBACK WORK는 열린 모든 DB 연결의 GTT를 비우고, COMMIT/ROLLBACK CONNECTION은 그 연결만 비워요.",
    "서브쿼리를 쓴 INSERT로 채우면 DB 안에서만 처리돼서 좋아요. 한 번의 접근 동안만 필요하면 WITH(CTE)도 대안이에요.",
    "AMDP나 Native SQL로만 채운 GTT에는 이 규칙이 적용되지 않아요. 반대로 ABAP SQL로 채운 것을 Native SQL로 비워도 오류를 막지 못해요."
  ]
},
"DDIC DDL: DEFINE TABLE": {
  src: ["abenddic_define_table.htm", "abenddicddl_define_table_props.htm", "abenddicddl_define_table_comps.htm", "abenddicddl_define_table_fkprps.htm", "abenddicddl_define_table_forkey.htm", "abenddicddl_define_table_srprps.htm", "abenddicddl_define_table_incl.htm"],
  p: [
    "DEFINE TABLE 앞에는 DEFINE STRUCTURE와 같은 구조체 애너테이션(짧은 설명, Enhancement Category)과 선택 확장 애너테이션, 그리고 테이블 애너테이션을 써요([[DDIC DDL: DEFINE STRUCTURE]]).",
    "필드는 기본 타입만 돼요. 성분 애너테이션(@EndUserText.label, @Semantics.amount.currencyCode 등)은 구조체와 같아요."
  ],
  g: [
    ["테이블 애너테이션 (table_annos)", [
      ["@AbapCatalog.tableCategory (필수)", "#TRANSPARENT, #GLOBAL_TEMPORARY", "#TRANSPARENT"],
      ["@AbapCatalog.dataMaintenance (필수)", "#NOT_ALLOWED, #RESTRICTED, #ALLOWED, #DISPLAY", "#RESTRICTED"],
      ["@AbapCatalog.deliveryClass (필수)", "#A, #C, #L, #G, #E, #S, #W", "#A"],
      ["@AbapCatalog.activationType", "#NOT_CLASSIFIED(00), #NAMETAB_GENERATION_OFFLINE(01), #ADAPT_C_STRUCTURES(02), #INITIAL_TABLE_REQUIRED(10)", ""],
      ["@AbapCatalog.replacementObject", "Replacement Object 이름", "'ZCDS_SUM'"],
      ["@AbapCatalog.primaryKey.invertedIndividualIndex", "true면 INVERTED INDIVIDUAL(또는 HASH), false(기본)면 INVERTED VALUE", ""]
    ], ["애너테이션", "값", "예"]],
    ["필드 (field)", [
      ["[KEY] field : data_element", "Data Element 타입 필드. KEY면 Key Field", "key carrid : s_carr_id not null;"],
      ["field : abap.type(n,m)", "Built-in 타입 직접", "logtxt : abap.char(80);"],
      ["NOT NULL", "초기값 플래그", ""],
      ["WITH VALUE HELP ...", "Search Help 연결(화면 입력용일 때만 의미)", ""],
      ["[KEY] [group :] INCLUDE struct [WITH SUFFIX s] [NOT NULL]", "Include. KEY면 전체가 Key Field", ""],
      ["EXTEND field : ...", "포함된 필드의 FK·Search Help 덮어쓰기", ""]
    ], ["모양", "하는 일", "예"]],
    ["Foreign Key (foreign_key)", [
      ["WITH FOREIGN KEY [n,m] check_table WHERE ck = dbtab.f ...", "Check Table 연결. Data Element 타입 필드만", ""],
      ["n", "1 → 1, [0..1] → C", ""],
      ["m", "1 → 1, [0..1] → C, [1..*] → N, [0..*] → CN", ""],
      ["SPFLI → SCARR (1:CN)", "원문 예제는 [0..*,1]로 써요. Check Table 쪽 1, Foreign Key Table 쪽 0..*", "with foreign key [0..*,1] scarr"]
    ], ["모양", "하는 일", "예"]],
    ["Foreign Key 애너테이션 (foreign_key_annos)", [
      ["@AbapCatalog.foreignKey.label", "FK 짧은 설명", ""],
      ["@AbapCatalog.foreignKey.keyType", "#NON_KEY, #KEY, #TEXT_KEY", "#KEY"],
      ["@AbapCatalog.foreignKey.screenCheck", "true / false (화면 입력 검사)", "true"],
      ["@AbapCatalog.foreignKey.messageClass / messageNumber", "입력 검사 메시지", ""]
    ], ["애너테이션", "하는 일", "예"]],
    ["Geodata (geo_annos)", [
      ["@AbapCatalog.geo.spatialRefSystem : 'id'", "GEOM_EWKB 필드의 Spatial Reference System ID. 없으면 0. 활성화 뒤에는 못 바꿔요", "'4326'"]
    ], ["애너테이션", "하는 일", "예"]]
  ],
  n: [
    "기술 설정과 Secondary Index는 DDL로 정의할 수 없어요. ADT의 폼 편집기에서 정해요.",
    "확장 애너테이션(C0 릴리스용)은 ADT에서만 관리해요.",
    "소스는 저장·이송되지 않고, 메타데이터에서 만들어 보여 줘요."
  ],
  chk: ["카디널리티 [n,m]: 원문 설명은 n(1, [0..1]) 다음 m이라고 하지만, 예제(SPFLI → SCARR, 1:CN)는 [0..*,1]로 적혀 있어요. ADT에서 실제 표기 순서를 확인해요."]
}
});
