// ===== 원본 전체 묶음 3: 클래스·DDIC (3) View, 확장, Replacement Object, Tuning Object, 활성화, 도구 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["DDIC: View 종류","abenddic_views.htm","ddic",0,"하나 이상의 Database Table 열을 모아 만든 '보는 창'이에요. 데이터를 따로 저장하지 않고 기본 테이블에서 읽어요. SE11 → View에서 Database View, Projection View, Maintenance View, Help View 중 하나를 골라 만들어요. 새 데이터 모델은 CDS View로 만들어요.","\" Database View ZV_CARR_CONN (SCARR + SPFLI)\nSELECT carrid, carrname, connid, cityfrom, cityto\n  FROM zv_carr_conn\n  WHERE carrid = 'LH'\n  INTO TABLE @DATA(gt_view).",""],
["DDIC: Database View","abenddic_database_views.htm","ddic",0,"기본 테이블들을 Inner Join으로 묶은 View예요. 활성화하면 데이터베이스에 SQL View(CREATE VIEW)가 만들어져서 ABAP SQL, AMDP, Native SQL, CDS 모두에서 읽을 수 있어요. 기본 테이블이 하나면 쓰기도 할 수 있어요.","\" SE11 → View → Database view ZV_CARR_CONN\n\"   Tables/Join Conditions: SCARR-MANDT = SPFLI-MANDT\n\"                           SCARR-CARRID = SPFLI-CARRID\nSELECT * FROM zv_carr_conn\n  INTO TABLE @DATA(gt_rows)\n  UP TO 100 ROWS.",""],
["DDIC: Projection View","abenddic_projection_views.htm","ddic",0,"테이블 하나에서 필드 일부만 보이게 하는 View예요. 데이터베이스에 View를 만들지 않고, ABAP SQL이 실행될 때 기본 테이블 SQL로 바꿔요. 선택 조건은 못 줘요. ABAP SQL로만 읽고 쓸 수 있어요.","\" Projection View ZP_SPFLI: CARRID, CONNID, CITYFROM, CITYTO만\nSELECT * FROM zp_spfli\n  WHERE carrid = 'LH'\n  INTO TABLE @DATA(gt_proj).",""],
["DDIC: Maintenance View","abenddic_maintenance_views.htm","ddic",0,"Foreign Key로 이어진 여러 테이블을 SM30 한 화면에서 같이 고치기 위한 View예요. 데이터베이스에 만들지 않고 ABAP SQL로도 못 읽어요. SE54(Table Maintenance Generator)로 유지보수 화면을 만들어 SM30/SM31에서 써요.","\" SE11 → View → Maintenance view ZVM_CARR\n\"   Primary table SCARR, Secondary table SCARRT (FK)\n\" SE54로 유지보수 화면 생성 → SM30에서 ZVM_CARR 입력",""],
["DDIC: Help View","abenddic_help_views.htm","ddic",0,"Search Help의 선택 방법으로 쓰는 View예요. Outer Join이라서 기본(primary) 테이블 줄은 보조 테이블에 짝이 없어도 모두 보여요. 데이터베이스에 만들지 않고 ABAP SQL로 못 읽어요.","\" SE11 → View → Help view ZVH_CONN\n\"   Primary table SPFLI, Secondary table SCARR (FK)\n\" Search Help ZSH_CONN의 Selection Method = ZVH_CONN",""],
["DDIC: External View (Obsolete)","abenddic_external_views.htm","ddic",1,"SAP HANA XSC의 HANA View를 ABAP에서 DDIC View처럼 읽게 해 주던 View예요. ADT에서만 만들고 HANA DB에서만 돼요. XSC가 XSA로 바뀌면서 사용 중지됐어요.","\" (옛 방식) External View ZEV_SALES를 ABAP SQL로 읽기\nSELECT region, SUM( amount ) AS total\n  FROM zev_sales\n  GROUP BY region\n  INTO TABLE @DATA(gt_sum).","CDS View, AMDP, ADBC를 써요. SAP HANA Cloud에서는 External View를 쓸 수 없어요."],
["DDIC: 확장 (Append·Customizing Include)","abenddic_enhancements.htm","ddic",0,"SAP가 준 Structure, Database Table, Database View, Domain을 원본을 고치지 않고(Modification 없이) 늘리는 방법이에요. Append Structure(필드 추가), Customizing Include(CI_ 예약 자리), Append View(View 필드 추가), Fixed Value Append(Domain 값 추가)가 있어요.","\" SE11 → 테이블 SFLIGHT → Append Structure 버튼\n\" ZASFLIGHT:  ZZMEAL  CHAR 10\nSELECT carrid, connid, fldate, zzmeal\n  FROM sflight\n  INTO TABLE @DATA(gt_meal).",""],
["DDIC DDL: EXTEND TYPE","abenddicddl_extend_type.htm","ddic",0,"ADT에서 Append Structure를 소스 코드로 정의하는 Dictionary DDL 문장이에요. 기존 Structure나 Database Table에 성분을 붙이고, EXTEND로 기존 필드의 Search Help·Foreign Key를 덮어써요.","@EndUserText.label : 'Append for SFLIGHT'\n@AbapCatalog.enhancement.category : #NOT_EXTENSIBLE\nextend type sflight with zasflight {\n  zzmeal : abap.char(10);\n}",""],
["DDIC: Replacement Object","abenddic_replacement_objects.htm","ddic",0,"Transparent Table이나 Database View에 CDS View를 대신 읽을 객체로 지정하는 것이에요. 그러면 ABAP SQL SELECT가 원래 객체 대신 CDS View를 읽어요. 주로 집계 테이블을 CDS View 실시간 집계로 바꿀 때 써요. 쓰기는 원래 객체로 가요.","\" 테이블 ZSUM_FLIGHT의 Replacement Object = CDS View ZI_SUM_FLIGHT\n\" DDL: @AbapCatalog.replacementObject : 'ZI_SUM_FLIGHT'\nSELECT * FROM zsum_flight\n  INTO TABLE @DATA(gt_sum).    \" 실제로는 ZI_SUM_FLIGHT를 읽어요",""],
["DDIC DDL: DEFINE DEPENDENCY RULE","abenddicddl_define_drul.htm","ddic",0,"HANA Tuning Object인 Dependency Rule을 정의하는 Dictionary DDL 문장이에요. WHERE·ON 조건에서 어떤 모양(IF)을 찾으면 HANA 옵티마이저가 추가 조건(THEN)을 AND로 붙여요. 결과를 바꾸지 않는 최적화용이에요. 지금은 SAP만 만들 수 있어요.","DEFINE FILTER DEPENDENCY RULE zdrul_aging\n  ON zflight_hist\n  IF { zflight_hist.fldate >= $1 }\n  THEN { zflight_hist.temperature >= $1 }",""],
["DDIC DDL: DEFINE DYNAMIC CACHE","abenddicddl_define_dynamic_cache.htm","ddic",0,"HANA Tuning Object인 Dynamic Cache를 정의하는 Dictionary DDL 문장이에요. 테이블 하나에 집계 서브쿼리를 정해 두면 HANA가 결과를 캐시하고, INSERT로 테이블이 바뀌면 캐시도 자동으로 갱신해요. ABAP에서 캐시를 직접 읽지는 않아요.","DEFINE DYNAMIC CACHE zcache_seats\n  ON sflight\n  { carrid, SUM( seatsocc ) }\n  WHERE carrid = 'LH' OR carrid = 'UA'\n  CREATION CONFIGURABLE DEFAULT ON;",""],
["DDIC: 활성화","abenddic_activation.htm","ddic",0,"DDIC 객체를 활성화(Ctrl+F3)하면 Name Table(nametab)에 런타임 객체가 만들어지고, 그 객체를 쓰는 다른 DDIC 객체도 같이 다시 활성화돼요. 쓰는 프로그램과 화면은 다음에 실행될 때 다시 생성돼요.","\" SE11: 활성화(Ctrl+F3) → 활성화 로그 확인\n\" 런타임 객체 보기: Utilities → Runtime Object\nDATA(lo_struct) = CAST cl_abap_structdescr(\n  cl_abap_typedescr=>describe_by_name( 'SPFLI' ) ).\nDATA(gt_comp) = lo_struct->get_components( ).",""],
["DDIC: 도구 (SE11, ADT)","abenddic_tools.htm","ddic",0,"DDIC 객체를 만드는 도구예요. SAP GUI의 SE11(ABAP Dictionary 도구, 폼 화면)과 ADT(Eclipse)의 폼 편집기·소스 편집기(DEFINE STRUCTURE, DEFINE TABLE, EXTEND TYPE 등)가 있어요. 대부분의 객체는 둘 다로 만들 수 있어요.","\" SE11 첫 화면\n\"   Database table / View / Data type / Type Group / Domain\n\"   Search help / Lock object\n\" ADT: File → New → Other ABAP Repository Object → Dictionary",""]
);

Object.assign(DETAIL, {
"DDIC: View 종류": {
  lvl: "기본", pre: [],
  p: ["View로 필드를 줄이는 것을 Projection, 줄을 거르는 것을 Selection이라고 해요. 여러 테이블은 Join으로 묶어요.", "Table View 정의는 기본 테이블(Basis Tables), View 필드, 키, Join 조건, 선택 조건, Maintenance Status로 이뤄져요. SE11 View 화면의 탭 이름과 같아요.", "View 필드에 기본 테이블과 다른 Data Element를 줄 수 있어요. 단, 같은 Domain을 쓰는 Data Element여야 해요(Projection View는 안 돼요). 레이블 같은 의미 속성을 바꿀 때 써요.", "View 키는 기본 테이블 키와 Join 조건에서 정해져요. 키 필드는 맨 앞에 붙어 있어야 하고, 사이에 낀 필드는 자동으로 키가 돼요. 키를 못 찾으면 모든 필드가 키가 돼서 느려요."],
  g: [
    ["View 종류 비교", [
      ["Database View", "DB에 SQL View 생성, Inner Join. ABAP SQL·AMDP·Native SQL·CDS로 읽어요", "DDIC: Database View"],
      ["Projection View", "테이블 하나의 필드 숨기기. DB 객체 없음. ABAP SQL만", "DDIC: Projection View"],
      ["Maintenance View", "여러 테이블 동시 유지보수(SM30). ABAP SQL 안 돼요.", "DDIC: Maintenance View"],
      ["Help View", "Search Help용 Outer Join. ABAP SQL 안 돼요.", "DDIC: Help View"],
      ["External View (Obsolete)", "HANA XSC View 연결", "DDIC: External View (Obsolete)"]
    ], ["종류", "특징", "자세히"]],
    ["선택 조건 (Selection Conditions 탭)", [
      ["비교 연산자", "=, <>, >=, >, <=, <, LIKE, NOT LIKE", "CARRID = 'LH'"],
      ["비교 값", "상수 글자·숫자. Maintenance·Help View는 SY-... 시스템 필드도 돼요", "SY-LANGU"],
      ["AND / OR", "같은 필드 비교는 OR로 묶고 AND로 이어요. OR가 AND보다 먼저 묶여요", ""]
    ], ["항목", "내용", "예"]],
    ["이름 규칙", [
      ["길이", "16글자까지", "ZV_CARR_CONN"],
      ["규칙", "DDIC 타입 + Structure 규칙. 단, 2·3번째 글자에 밑줄을 써도 돼요", ""],
      ["이름 공간", "모든 DDIC 타입과 같은 공간", ""]
    ], ["규칙", "내용", "예"]]
  ],
  n: [
    "Table View의 기본 테이블은 Database Table만 돼요. 다른 View를 기본으로 쓸 수 없어요.",
    "ABAP SQL로 읽을 수 있는 View(Database, Projection)의 클라이언트 의존 여부는 첫 열이 CLNT인지로 정해요. 기본 테이블의 의존 여부는 무시해요.",
    "모든 필드가 키인 View에 UPDATE FROM, MODIFY FROM으로 쓰지 않아요(Database View는 경고, Projection View는 오류).",
    "나머지 옵션과 주의는 [[DDIC: View 종류, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenddic_view_names.htm",
    "abenddic_table_views.htm"
  ]
},
"DDIC: Database View": {
  lvl: "기본", pre: [],
  p: ["기본 테이블은 Transparent Table과 GTT가 될 수 있어요. 기본 테이블이 아직 DB에 없어도 View를 활성화할 수 있지만, 그러면 DB에 View도 만들어지지 않아요.", "View 필드는 기본 테이블 필드를 하나씩 고르거나, *로 테이블 전체 필드를 넣을 수 있어요. *로 넣은 뒤 -로 일부를 뺄 수 있고, 기본 테이블 구조가 바뀌면 View도 따라 바뀌어요. View 필드 이름은 30글자까지 다르게 지을 수 있어요.", "Join 조건은 기본 테이블 필드끼리 = 로만 비교해요. 두 테이블 사이에 Foreign Key가 있으면 SE11이 Join 조건으로 제안해 줘요(Relationships 버튼).", "Foreign Key 필드를 View 필드로 넣으면 FK 속성이 유지돼요."],
  g: [
    ["Maintenance Status (Access)", [
      ["Read only", "ABAP SQL로 읽기만", ""],
      ["Read, change, delete, and insert", "기본 테이블이 하나일 때만 쓰기 가능. 여러 테이블이면 읽기만", ""],
      ["View에 없는 필드 (INSERT 때)", "DB가 NOT NULL이면 초기값, NOT NULL인데 초기값이 없으면 DB 오류, NULL 허용이면 NULL", ""]
    ], ["값", "효과", "예"]],
    ["버퍼링 조건", [
      ["버퍼 무효화", "기본 테이블이 바뀌면 버퍼링 종류와 상관없이 View 버퍼 전체가 무효화(클라이언트 의존이면 그 클라이언트만)", ""],
      ["테이블당 한계", "기본 테이블 하나는 버퍼링된 Database View 9개까지", ""],
      ["모든 필드가 키", "그 필드들이 기본 테이블에서도 키여야 해요", ""],
      ["Replacement Object", "쓰기 가능한 View는 버퍼와 Replacement Object를 함께 가질 수 없어요", ""]
    ], ["조건", "내용", "예"]],
    ["한계", [
      ["SAP_BASIS", "View 필드 750개, 길이 합 4096", ""],
      ["그 밖", "View 필드 1500개, 길이 합 검사 안 해요.", ""],
      ["CHAR / LRAW / LCHR", "테이블과 같은 규칙(CHAR 1333, LRAW·LCHR는 끝에 하나, 앞에 INT2/INT4)", ""]
    ], ["항목", "내용", "예"]]
  ],
  n: [
    "View로 INSERT하려면 View에 없는 모든 필드에 초기값 플래그가 있어야 안전해요. 기존 줄을 고치는 것은 View에 모든 Key Field가 있으면 문제없어요.",
    "Maintenance Status의 Display/Maintenance 설정은 Access 설정과 맞아야 해요. 기본 테이블이 여럿이면 Display/Maintenance not allowed만 돼요.",
    "SAP View는 Append View로 원본을 고치지 않고 필드를 늘려요([[DDIC: 확장 (Append·Customizing Include)]])."
  ],
  src: [

  ]
},
"DDIC: Projection View": {
  lvl: "기본", pre: [],
  g: [
    ["특징", [
      ["기본 테이블", "하나. Transparent Table 또는 GTT", "SPFLI"],
      ["선택 조건", "못 줘요", ""],
      ["접근", "ABAP SQL만. CDS, Native SQL, AMDP 안 돼요.", ""],
      ["Access", "Read only / Read, change, delete, and insert", ""],
      ["INSERT 때 빠진 필드", "DB의 NOT NULL 여부와 상관없이 타입 초기값", ""],
      ["Client", "첫 열이 CLNT면 클라이언트 의존", ""]
    ], ["항목", "내용", "예"]]
  ],
  n: [
    "Projection은 Database View로도 만들 수 있어요. Projection View는 DB 객체를 만들지 않는다는 점이 달라요.",
    "Data Element를 바꿔 의미 속성을 다르게 주는 기능은 Projection View에서 못 써요."
  ],
  src: [

  ]
},
"DDIC: Maintenance View": {
  lvl: "기본", pre: [],
  p: ["처음 넣은 테이블이 Primary Table, Foreign Key로 이어 붙인 테이블이 Secondary Table이에요. Join 조건은 항상 Foreign Key에서 가져와요. Inner Join이에요.", "Secondary Table은 Primary Table(또는 바로 앞 Secondary Table)에 N:1이어야 해요. 그래야 Primary 줄 하나에 Secondary 줄이 많아야 하나가 돼요. Secondary Table이 Check Table이면 N:1이에요. Secondary Table이 FK Table이면 FK 필드가 키이거나 Cardinality가 N:1 또는 N:C여야 해요.", "Primary Table의 Key Field는 모두 View에 있어야 해요. Secondary Table의 Key Field 중 Join으로 이미 이어진 것이 아니면 그것도 넣어야 해요.", "키를 시간 독립 부분과 시간 의존 부분(날짜·시각 필드)으로 나눌 수 있어요."],
  g: [
    ["Maintenance Status (Access)", [
      ["Read only", "읽기만", ""],
      ["Read, change, delete, and insert", "모두 가능", ""],
      ["Read and change", "읽기·고치기만. 지우기·넣기 안 돼요.", ""],
      ["Read and change (time-dependent views)", "시간 독립 키 부분이 기존과 같은 줄만 넣을 수 있어요", ""]
    ], ["값", "효과", "예"]],
    ["필드별 Maintenance Attribute (P 칸)", [
      ["(공백) Standard", "제한 없음", ""],
      ["R Read-only", "이 필드는 쓰기 안 돼요.", ""],
      ["S Subset", "SM30에서 이 값으로 일부만 보여요", ""],
      ["H Hidden", "SM30에 안 보이고 고칠 수 없어요. 내용은 초기화돼요", ""]
    ], ["값", "효과", "예"]]
  ],
  n: [
    "INSERT할 때 View에 없는 필드는 DB의 NOT NULL 여부와 상관없이 타입 초기값이 들어가요.",
    "Text Table과 묶으면 로그온 언어가 자동으로 골라져요.",
    "Maintenance View에도 Delivery Class가 있어요. SM30이 이것을 보고, G나 E면 TRESC에 고객 네임스페이스가 있어야 해요. 기본 테이블의 Delivery Class는 따로 있어요.",
    "Display/Maintenance not allowed는 Maintenance View에서 고를 수 없어요."
  ],
  src: [

  ]
},
"DDIC: Help View": {
  lvl: "기본", pre: [],
  g: [
    ["특징", [
      ["Join", "Outer Join. Primary Table 줄은 항상 모두 보여요. 짝 없는 Secondary 필드는 초기값", ""],
      ["Join 조건", "Foreign Key에서만 가져와요. Secondary Table 규칙은 Maintenance View와 같아요", ""],
      ["접근", "Search Help 선택 방법으로만. ABAP SQL 안 돼요.", ""],
      ["DB 객체", "만들지 않아요", ""]
    ], ["항목", "내용", "예"]]
  ],
  n: [
    "Database View는 Inner Join이라 설명 텍스트가 없는 줄이 결과에서 빠져요. 설명 같은 보조 정보를 붙일 때는 Help View가 알맞아요.",
    "테이블과 그 Text Table만으로 고르면 Help View가 필요 없어요. 테이블을 Search Help 선택 방법으로 바로 쓰면 Text Table 필드도 파라미터가 돼요.",
    "Secondary Table 필드로 자주 거르면 Help View 대신 Database View와 Index를 만들어요. Help View는 항상 Primary Table부터 읽어서, Primary Table 조건만 속도에 도움이 돼요."
  ],
  src: [

  ]
},
"DDIC: External View (Obsolete)": {
  lvl: "심화", pre: [],
  p: ["활성화하면 HANA DB에 HANA View를 가리키는 별명(alias)이 만들어지고, HANA 타입이 DDIC Built-in 타입으로 매핑돼요. SE11에서는 보기만 하고 고칠 수 없어요.", "HANA View가 없는 DB에서 읽으면 잡을 수 없는 예외 DBSQL_TABLE_UNKNOWN이 나요. 표준 DB가 HANA가 아니면 HANA 보조 연결로만 읽을 수 있어요."],
  g: [
    ["HANA 타입 매핑", [
      ["SMALLINT / INTEGER / BIGINT", "INT2 / INT4 / INT8", ""],
      ["DECIMAL, SMALLDECIMAL", "DEC", ""],
      ["FLOAT", "FLTP", ""],
      ["NVARCHAR / NCLOB", "CHAR / STRING", ""],
      ["VARBINARY / BLOB", "RAW / RAWSTRING", ""],
      ["DATE, TIME, TIMESTAMP", "DATN, TIMN, UTCLONG 매핑은 지원 안 해요", ""]
    ], ["HANA 타입", "DDIC 타입", "예"]]
  ],
  n: [
    "Analytic View는 SELECT *로 못 읽어요. 열과 GROUP BY를 적어야 해요.",
    "파라미터가 있는 Calculation View는 모든 파라미터에 기본값이 있어야 읽혀요.",
    "SAP Note 2465027, 3116165를 참고해요."
  ],
  src: [
    "abenddic_obsolete.htm"
  ]
},
"DDIC: 확장 (Append·Customizing Include)": {
  lvl: "심화", pre: ["DDIC: Enhancement Category"],
  p: ["Customizing Include는 SAP가 미리 표시해 둔 자리(CI_ 고객, SI_ 파트너 이름의 빈 구조체)에 고객이 필드를 채우는 방식이고, Append Structure는 아무 곳에나(테이블·구조체 끝에) 붙이는 방식이에요. 둘 다 Enhancement Category가 허락해야 해요([[DDIC: Enhancement Category]]).", "Append Structure는 한 테이블·구조체에만 붙지만, 한 테이블에 여러 개를 붙일 수 있어요. 테이블을 활성화하면 붙은 Append를 모두 찾아 필드·FK·Search Help를 덧붙여요. Append를 활성화하면 대상 테이블이 맞춰 바뀌어요. 기존 테이블은 조정하지 않아서 DDIC와 DB의 필드 순서가 달라질 수 있어요.", "Append는 고객 네임스페이스(Z, Y)에 있어서 업그레이드 때 덮어쓰이지 않고, 업그레이드 뒤 다시 붙어요. 성분 이름도 ZZ처럼 고객 네임스페이스로 지어요.", "Append View는 SAP Database View에 기본 테이블의 필드를 더해요. 기본 테이블·Join·선택 조건은 못 바꿔요. 활성화하면 같은 이름의 Append Structure가 만들어져요.", "Fixed Value Append는 SAP Domain에 Fixed Value나 구간을 더해요. 한 Domain에 여러 개를 둘 수 있어요."],
  g: [
    ["확장 방법 비교", [
      ["Customizing Include", "CI_/SI_ 예약 자리 채우기. 여러 테이블에 포함돼 있으면 모두 바뀌어요. 조정 없어요.", "CI_EKKODB"],
      ["Append Structure", "Structure·Transparent Table 끝에 필드, FK, Search Help 추가", "SE11 → Append Structure 버튼"],
      ["Append View", "Database View에 필드 추가(Database View만)", ""],
      ["Fixed Value Append", "Domain 값 범위에 값 추가", ""],
      ["Extension Index", "테이블에 Secondary Index를 별도 객체로 추가", ""],
      ["Append Search Help", "Search Help 확장", ""]
    ], ["방법", "하는 일", "예"]],
    ["Append Structure 제약 (테이블)", [
      ["대상", "Transparent Table만", ""],
      ["LCHR, LRAW 필드가 있는 테이블", "붙일 수 없어요(그 필드가 항상 마지막이어야 해서)", ""],
      ["Index", "붙인 필드를 테이블 Secondary Index에 넣을 수 있어요. Append 자체에는 Index를 못 만들어요", ""],
      ["기존 FK·Search Help", "이미 있는 연결은 Append로 못 바꿔요", ""],
      ["복사", "Append가 있는 테이블을 복사하면 붙은 필드가 진짜 필드가 돼요", ""]
    ], ["항목", "내용", "예"]]
  ],
  n: [
    "Switch가 할당된 패키지에서 만든 DDIC 확장은 Switch Framework에 연결돼요.",
    "같은 구조체를 여러 테이블에 붙이려면 각 Append Structure 안에 Include로 넣어요.",
    "CDS 엔티티는 CDS Entity Extension으로 늘려요.",
    "ADT에서는 [[DDIC DDL: EXTEND TYPE]]로 Append Structure를 정의해요."
  ],
  src: [
    "abenddic_customizing_includes.htm",
    "abenddic_append_structures.htm",
    "abenddic_append_views.htm",
    "abenddic_fixed_value_appends.htm"
  ]
},
"DDIC DDL: EXTEND TYPE": {
  lvl: "심화", pre: [],
  g: [
    ["문법 요소", [
      ["structure_annos", "DEFINE STRUCTURE와 같은 필수 애너테이션(@EndUserText.label, @AbapCatalog.enhancement.category)", ""],
      ["EXTEND TYPE struct|dbtab WITH append_struct", "대상 Structure나 테이블에 Append Structure를 붙여요", "extend type sflight with zasflight"],
      ["{ component; ... }", "성분 정의(DEFINE STRUCTURE와 같아요)", "zzmeal : abap.char(10);"],
      ["include;", "Include Structure 넣기", ""],
      ["extend", "기존 성분의 Search Help·FK 덮어쓰기", "extend carrid : with value help ..."]
    ], ["요소", "하는 일", "예"]]
  ],
  n: [
    "Append Structure의 모든 속성은 EXTEND TYPE이나 SE11 중 어느 쪽으로도 정할 수 있어요.",
    "소스는 저장·이송되지 않고 메타데이터에서 만들어 보여 줘요. 주석 // , /* */ 를 쓸 수 있어요."
  ],
  src: [
    "abenddic_extend_type.htm"
  ]
},
"DDIC: Replacement Object": {
  lvl: "심화", pre: [],
  p: ["조건: CDS View 성분 수가 같고, 클라이언트 열을 뺀 모든 성분에 같은 이름 요소가 있고, 타입·길이·소수 자리가 같아야 해요. 순서는 달라도 돼요. CDS View에 입력 파라미터가 있으면 안 돼요.", "나중에 CDS View가 바뀌어서 조건이 깨지면 ABAP SQL 읽기 때 런타임 오류 DBSQL_REDIRECT_INCONSISTENCY가 나요.", "고객 시스템에서는 직접 만든 Database View에만 Replacement Object를 정할 수 있고, Database Table에는 못 정해요. GTT, Projection·Maintenance·Help View, CDS View에도 못 정해요.", "Replacement Object를 읽을 때 CDS 접근 제어(CDS Role)는 평가되지 않아요."],
  g: [
    ["어떤 접근이 바뀌나", [
      ["ABAP SQL SELECT (서브쿼리, OPEN CURSOR 포함)", "Replacement Object로 가요. 테이블 버퍼도 건너뛰어요", "바뀜"],
      ["화면 Foreign Key 검사", "Replacement Object로 가요", "바뀜"],
      ["ABAP SQL 쓰기, SELECT SINGLE FOR UPDATE", "원래 객체로 가요. 문법 경고", "안 바뀜"],
      ["다른 DB View, CDS View, AMDP, Native SQL", "원래 객체로 가요", "안 바뀜"],
      ["IMPORT/EXPORT ... DATABASE", "원래 객체", "안 바뀜"],
      ["Projection·Maintenance·Help View의 기본 테이블", "ABAP SQL로 처리돼서 바뀌어요", "바뀜"]
    ], ["접근", "결과", "구분"]]
  ],
  n: [
    "잘못 쓰면 데이터가 맞지 않게 돼요. 집계 테이블처럼 ABAP SQL 읽기만 하는 테이블에 써요.",
    "지정한 뒤에는 원래 테이블에 쓰지 않아요(경고, 앞으로 금지 예정). CDS View가 원래 테이블을 읽으면 안 돼요. 내용 이송도 하지 않고, 버퍼링은 꺼요.",
    "Data Browser처럼 ABAP SQL을 쓰는 도구는 자동으로 Replacement Object를 읽지만, RAP Query Engine처럼 Native SQL·AMDP를 쓰는 도구는 그렇지 않아요.",
    "테이블이 다음 시스템에서 확장되면 CDS View도 CDS Entity Extension으로 같이 확장해요."
  ],
  src: [

  ]
},
"DDIC DDL: DEFINE DEPENDENCY RULE": {
  lvl: "심화", pre: [],
  p: ["Tuning Object는 다른 객체의 기술 설정·튜닝을 따로 정의·이송하는 Repository 객체예요. DDIC에는 HANA Tuning Object로 Dependency Rule과 Dynamic Cache가 있어요([[DDIC DDL: DEFINE DYNAMIC CACHE]]).", "Dependency Rule은 DRUL 소스 하나에 하나씩 정의하고, 소스째 저장·이송돼요. 이름은 30글자까지, DDIC 타입 이름 공간이고 DRUL 소스 이름과 같아야 해요.", "보통 의미 있는 열(날짜)과 기술 열(Data Aging의 Temperature 열)을 이어요. 앱이 날짜로 조건을 주면 기술 열 조건이 저절로 붙어서 오래된 데이터 접근이 빨라져요.", "옵티마이저가 패턴을 항상 찾는다는 보장이 없어요(CTE, 별명 등). 그래서 추가 조건이 결과를 바꾸면 안 돼요. 결과가 옵티마이저에 따라 달라지면 안 되니까요."],
  g: [
    ["두 종류", [
      ["DEFINE FILTER DEPENDENCY RULE drul ON dbtab", "테이블 하나. WHERE 조건에서 패턴을 찾아 필터 조건을 붙여요", ""],
      ["DEFINE JOIN DEPENDENCY RULE drul ON dbtab1, dbtab2", "테이블 둘. ON 조건에서 패턴을 찾아 Join 조건을 붙여요. 관련 Filter Rule도 상대 테이블에 적용", ""]
    ], ["모양", "하는 일", "예"]],
    ["IF { cond_pattern }", [
      ["Filter", "lhs =|<|>|<=|>= rhs 하나. AND, OR, NOT 안 돼요.", "{ t.fldate >= $1 }"],
      ["Join", "lhs = rhs [AND lhs = rhs ...]. OR, NOT 안 돼요.", "{ a.id = b.id }"],
      ["lhs / rhs", "lhs는 테이블 열. rhs는 열, 타입 없는 리터럴, 자리 표시자 $1, $2 ...", ""]
    ], ["대상", "모양", "예"]],
    ["THEN { derived_cond }", [
      ["비교", "lhs 비교 rhs [OR ...], 괄호 가능, NOT 안 돼요.", ""],
      ["rhs", "열, 리터럴, $n(패턴에도 있어야 해요), Built-in 함수, 단순 CASE (CDS 문법)", ""],
      ["여러 Rule", "모든 추가 조건을 AND로 붙여요", ""]
    ], ["항목", "내용", "예"]]
  ],
  n: [
    "Dependency Rule은 Database Table에만 정의해요. View에는 못 해요. ABAP SQL, AMDP, Native SQL, 테이블을 쓰는 View 모두에서 평가돼요. Calculation View처럼 SQL이 아닌 읽기에서는 평가되지 않아요.",
    "추가된 조건은 SQL Trace(ST05)의 Display Execution Plan에서 볼 수 있어요.",
    "파트너·고객은 지금 Dependency Rule을 만들 수 없어요."
  ],
  src: [
    "abenddic_tuning_objects.htm",
    "abenddic_dependency_rules.htm",
    "abenddic_define_dependency_rule.htm",
    "abenddicddl_define_filter_drul.htm",
    "abenddicddl_define_join_drul.htm"
  ]
},
"DDIC DDL: DEFINE DYNAMIC CACHE": {
  lvl: "심화", pre: [],
  p: ["HANA의 Dynamic Result Cache와 DDIC를 잇는 Tuning Object예요. DB에 SQL View로 만들어져서 View Cache라고도 해요. HANA의 Static Result Cache는 DDIC에 통합되지 않았어요.", "DTDC 소스 하나에 하나씩 정의하고 소스째 저장·이송돼요. Name Table이나 DDIC 런타임 객체를 만들지 않아서 ABAP에서 읽을 수 없어요. Switch Framework로 켜고 끌 수 있어요."],
  g: [
    ["문법 요소", [
      ["DEFINE DYNAMIC CACHE name ON dbtab", "테이블 하나. Data Aging 테이블 불가. 한 테이블에 여러 캐시 가능해요.", ""],
      ["{ projection_list }", "테이블 필드(Client 필드 금지) + 집계 함수 하나 이상: SUM, AVG, MIN, MAX, COUNT(arg), COUNT(*)", "{ carrid, SUM( seatsocc ) }"],
      ["WHERE filter_cond", "lhs = rhs를 AND·OR로. 프로젝션에 없는 필드도 돼요", "WHERE carrid = 'LH'"],
      ["SEGREGATE CACHE DATA BY filter_cond", "어떤 결과를 캐시할지. lhs = rhs를 AND로, rhs는 리터럴이나 $n. 필드는 프로젝션에 있어야 해요", ""],
      ["CREATION CONFIGURABLE DEFAULT ON|OFF", "ON(기본): 활성화하면 바로 HANA에 생성. OFF: 나중에 S_DBCACHE_CONFIG에서 켜요", ""]
    ], ["요소", "하는 일", "예"]]
  ],
  n: [
    "집계 함수 인수는 필드, 리터럴, 산술식, CASE 식이 될 수 있어요.",
    "이름은 30글자까지, DDIC 타입 이름 공간이고 DTDC 소스 이름과 같아야 해요."
  ],
  src: [
    "abenddic_dynamic_caches.htm",
    "abenddic_define_dynamic_cache.htm"
  ]
},
"DDIC: 활성화": {
  lvl: "심화", pre: [],
  p: ["DDIC 타입을 활성화하면 Name Table에 DDIC 런타임 객체(활성화 시각 포함)가 만들어지거나 갱신돼요. ABAP 런타임은 이것을 읽어 타입 정보를 써요. 런타임 객체는 AS 인스턴스 공유 메모리에 버퍼링돼요. SE11 Utilities → Runtime Object로 볼 수 있어요.", "쓰는 DDIC 객체는 바로 같이 활성화돼요. 쓰는 프로그램·화면은 소스 시각이 갱신되고, 다음에 쓸 때 Load 시각과 비교해 다시 생성돼요. 이송된 시스템에서도 이송이 같이 활성화해요.", "타입 변경 때문에 프로그램에 문법 오류가 생겨도 활성화는 막히지 않아요. 프로그램을 실행하거나 문법 검사할 때 드러나요. 쓰는 DDIC 객체가 활성화될 수 없으면 활성화가 안 돼요."],
  g: [
    ["상태", [
      ["Active", "바꾼 타입과 쓰는 객체가 모두 활성화돼요.", ""],
      ["Partially Active (바꾼 타입)", "타입 자체는 문제없이 쓸 수 있지만 쓰는 객체에 제한이 있어요", ""],
      ["Partially Active (쓰는 객체)", "옛 런타임 객체를 써서 사용에 제한이 있어요", ""]
    ], ["상태", "뜻", "예"]],
    ["Partially Active 정리", [
      ["1", "활성화 로그에서 원인을 찾아 고쳐요", ""],
      ["2", "쓰는 객체를 먼저 다시 활성화해요", ""],
      ["3", "바꾼 타입을 다시 활성화해요", ""],
      ["RUTMSJOB", "Partially Active 객체를 찾아 정리를 제안하는 시스템 프로그램", ""]
    ], ["순서", "할 일", "예"]]
  ],
  n: [
    "서로 얽힌 객체는 하나씩 말고 대량 활성화(Mass Activation)로 하면 순서를 맞춰 한 번에 해 줘요.",
    "기술적 순환 의존은 활성화할 수 없어요. 의미상 순환은 대량 활성화가 단계별로 풀어요.",
    "활성화할 때마다 자세한 로그가 남아요. 오류가 나면 로그부터 봐요.",
    "CDS 엔티티를 활성화해도 Name Table에 런타임 객체가 생겨요. RTTI(CL_ABAP_TYPEDESCR)로 타입 정보를 읽을 수 있어요."
  ],
  src: [

  ]
},
"DDIC: 도구 (SE11, ADT)": {
  lvl: "입문", pre: [],
  g: [
    ["도구별로 만들 수 있는 것", [
      ["SE11 (폼 화면)", "데이터 타입, Database Table, Table View, 확장, Replacement Object, Lock Object, Search Help", ""],
      ["ADT 폼 편집기", "Data Element, Domain, Table Type, 테이블 기술 설정, External View, Lock Object", ""],
      ["ADT 소스 편집기 (메타데이터 저장)", "Structure, Database Table, Append Structure: DEFINE STRUCTURE, DEFINE TABLE, EXTEND TYPE", "DDIC DDL: DEFINE TABLE"],
      ["ADT 소스 편집기 (소스 저장)", "Dependency Rule(DRUL), Dynamic Cache(DTDC)", "DDIC DDL: DEFINE DEPENDENCY RULE"],
      ["ADT ABAP Editor", "Type Pool", ""]
    ], ["도구", "객체", "자세히"]]
  ],
  n: [
    "다른 Workbench 도구에서 DDIC 이름을 더블클릭하면(Forward Navigation) 그 객체의 SE11 화면으로 가요.",
    "속성 이름은 SE11 화면의 이름을 따라요. 이 사전도 SE11 용어를 써요.",
    "Table View는 ADT DDL로 관리할 수 없어서 SE11을 써요."
  ],
  src: [

  ]
}
});
