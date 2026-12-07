// ===== 원본 전체 묶음 3: 클래스·DDIC (1) ABAP Dictionary 개요와 데이터 타입 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["ABAP Dictionary (DDIC)","abenabap_dictionary.htm","ddic",0,"타입 정의(메타데이터)를 모아 두는 저장소예요. Data Element, Structure, Table Type 같은 전역 타입과 Database Table, View, Lock Object, Search Help를 여기서 만들고, 모든 ABAP 프로그램과 CDS가 이름으로 가져다 써요. SE11에서 만들고 활성화(Ctrl+F3)해야 쓸 수 있어요.","\" DDIC 타입을 프로그램에서 쓰기\nDATA lv_carrid TYPE s_carr_id.          \" Data Element\nDATA ls_spfli  TYPE spfli.              \" Database Table = 구조체 타입\nDATA lt_spfli  TYPE STANDARD TABLE OF spfli WITH EMPTY KEY.\n\nSELECT carrid, connid\n  FROM spfli\n  WHERE carrid = @lv_carrid\n  INTO TABLE @DATA(lt_conn).",""],
["DDIC: Data Element","abenddic_data_elements.htm","ddic",0,"기본 타입(또는 참조 타입) 하나에 '뜻'을 붙인 DDIC 타입이에요. 기술 속성(타입·길이·소수 자리)은 직접 주거나 Domain에서 물려받고, 필드 레이블·문서(F1 도움말)·Search Help 같은 의미 속성을 가져요. 테이블 필드와 구조체 필드의 타입으로 써요.","\" SE11 → Data type → S_CONN_ID (Domain S_CONN_ID: NUMC 4)\nDATA lv_connid TYPE s_conn_id.\n\nPARAMETERS p_conn TYPE s_conn_id.   \" 화면 레이블·F1이 Data Element에서 와요",""],
["DDIC: Domain","abenddic_domains.htm","ddic",0,"기본 타입의 기술 속성(Built-in 타입, 길이, 소수 자리)과 값 범위(Fixed Value, 구간), 출력 속성을 정의하는 객체예요. Data Element만 Domain을 쓸 수 있고, 프로그램에서 TYPE 뒤에 Domain 이름을 직접 쓸 수는 없어요. 하나의 Domain을 여러 Data Element가 같이 써요.","\" Domain S_CLASS: CHAR 1, Fixed Value C / F / Y\n\" Data Element S_CLASS → Domain S_CLASS\nDATA lv_class TYPE s_class.   \" Domain이 아니라 Data Element를 써요\n\nlv_class = 'X'.   \" 프로그램 안에서는 값 범위를 검사하지 않아요",""],
["DDIC: Structure","abenddic_structures.htm","ddic",0,"여러 성분(필드)을 묶은 전역 구조체 타입이에요. 성분은 Data Element, Built-in 타입, 다른 Structure(하위 구조체), Table Type, 참조 타입이 될 수 있어요. 프로그램에서 TYPE으로 구조체 변수를 만들 때 써요.","\" SE11 → Data type → Structure ZS_FLIGHT_INFO\n\"   CARRID  S_CARR_ID\n\"   CONNID  S_CONN_ID\n\"   FLDATE  S_DATE\nDATA ls_info TYPE zs_flight_info.\n\nSELECT SINGLE carrid, connid, fldate\n  FROM sflight\n  INTO CORRESPONDING FIELDS OF @ls_info.",""],
["DDIC: Enhancement Category","abenddic_structures_enh_cat.htm","ddic",0,"SAP가 준 Structure나 Database Table을 나중에 Customizing Include·Append Structure로 늘릴 수 있는지, 늘린다면 어떤 타입만 되는지 정한 분류예요. 문법 검사가 이 분류를 보고 '나중에 확장되면 문제가 될 수 있는 코드'에 경고를 줘요.","\" SE11 메뉴: Extras → Enhancement Category\n\" DDIC DDL에서는\n@AbapCatalog.enhancement.category : #EXTENSIBLE_CHARACTER_NUMERIC\ndefine structure zs_demo {\n  carrid : s_carr_id;\n}",""],
["DDIC: Include Structure","abenddic_include_structure.htm","ddic",0,"다른 Structure의 성분을 하위 구조체 없이 그대로 펼쳐 넣는 방법이에요. 포함된 성분은 직접 적은 성분처럼 다뤄지고, 원래 Structure를 바꾸면 포함한 쪽도 같이 바뀌어요. 이름 충돌을 막으려고 3글자 접미사(suffix)와 그룹 이름을 줄 수 있어요.","\" SE11 성분 칸에 .INCLUDE  ZS_ADDRESS  (그룹 ADDR, 접미사 _HO)\nDATA ls_cust TYPE zs_customer.\n\nls_cust-city_ho = 'Seoul'.      \" 접미사가 붙은 진짜 이름\nDATA(ls_addr) = ls_cust-addr.   \" 그룹 이름으로 묶어서 접근",""],
["DDIC DDL: DEFINE STRUCTURE","abenddicddl_define_structure.htm","ddic",0,"ADT(Eclipse)에서 DDIC Structure를 소스 코드로 정의하는 Dictionary DDL 문장이에요. 앞에 필수 애너테이션(짧은 설명, Enhancement Category)을 쓰고, { } 안에 성분과 INCLUDE를 세미콜론으로 나눠 적어요. SE11 화면에서 정하는 속성을 모두 쓸 수 있어요.","@EndUserText.label : 'Flight info'\n@AbapCatalog.enhancement.category : #NOT_EXTENSIBLE\ndefine structure zs_flight_info {\n  carrid    : s_carr_id;\n  connid    : s_conn_id;\n  @Semantics.amount.currencyCode : 'zs_flight_info.currency'\n  price     : s_price;\n  currency  : s_currcode;\n  note      : abap.char(40);\n  addr      : include zs_address with suffix _ho;\n}",""],
["DDIC: Table Type","abenddic_table_types.htm","ddic",0,"인터널 테이블의 타입을 전역으로 정의한 DDIC 객체예요. 줄 타입, 테이블 종류(Standard/Sorted/Hashed 등), 테이블 키를 정해요. TYPES ... TABLE OF로 정할 수 있는 것과 똑같아요. 메서드·함수 모듈 파라미터 타입으로 많이 써요.","\" SE11 → Data type → Table Type ZTT_SPFLI\n\"   줄 타입 SPFLI, Sorted, 키 CARRID CONNID (Unique)\nDATA lt_spfli TYPE ztt_spfli.\n\nSELECT * FROM spfli INTO TABLE @lt_spfli.",""],
["DDIC: Type Pool","abenddic_type_groups.htm","ddic",1,"TYPE-POOL로 시작하는 DDIC 관리 프로그램이에요. 전역 타입·상수·매크로를 담아요. 이름은 5글자까지예요. 지금은 새로 만들지 않아요.","\" 기존 Type Pool 사용 (예: ABAP)\nDATA lv_flag TYPE abap_bool.\nlv_flag = abap_true.","새로 만들 때는 전역 클래스나 인터페이스의 PUBLIC SECTION에 TYPES와 CONSTANTS를 정의해요. 기존 Type Pool은 계속 쓸 수 있어요."]
);

Object.assign(DETAIL, {
"ABAP Dictionary (DDIC)": {
  src: ["abenddic_data_types.htm", "abenddic_types_names.htm"],
  p: [
    "DDIC에서 만들 수 있는 것은 크게 ① 데이터 타입([[DDIC: Data Element]], [[DDIC: Structure]], [[DDIC: Table Type]]), ② [[DDIC: Database Table]], ③ [[DDIC: View 종류]], ④ 확장(Append, Customizing Include), ⑤ Replacement Object와 Tuning Object예요. Lock Object와 Search Help도 DDIC가 관리해요.",
    "DDIC 타입은 AS ABAP 안에서만 쓰는 타입이에요. 데이터베이스에 타입으로 만들어지지 않아요. 반대로 Database Table과 Database View는 활성화하면 데이터베이스에 실제 테이블·뷰가 만들어져요.",
    "모든 DDIC 객체는 활성화해야 쓸 수 있어요. 바꾼 객체를 활성화하기 전까지 다른 프로그램은 이전 활성 버전을 계속 써요. 쓰는 곳이 남아 있으면 지울 수 없어요([[DDIC: 활성화]]).",
    "화면(Dynpro, Web Dynpro)과 연결이 깊어요. 화면 필드 타입을 DDIC 타입으로 주면 Data Element 문서가 F1 도움말이 되고, Domain Fixed Value·Check Table·Search Help가 F4 도움말이 돼요."
  ],
  g: [
    ["DDIC 데이터 타입 종류", [
      ["Data Element", "기본 타입 또는 참조 타입 + 의미(레이블, 문서)", "TYPE s_carr_id"],
      ["Structure", "성분을 묶은 구조체 타입", "TYPE zs_flight_info"],
      ["Table Type", "인터널 테이블 타입", "TYPE ztt_spfli"],
      ["Domain", "Data Element의 기술 속성·값 범위 (타입이 아니에요)", "TYPE 뒤에 못 써요"],
      ["Database Table, View", "구조체 타입으로도 쓸 수 있어요", "TYPE spfli"]
    ], ["객체", "하는 일", "프로그램에서"]],
    ["이름 규칙 (DDIC 데이터 타입)", [
      ["길이", "30글자까지", ""],
      ["글자", "영문자, 숫자, 밑줄. 영문자로 시작", "ZS_FLIGHT_01"],
      ["네임스페이스", "/.../ 접두사를 붙일 수 있어요", "/ABC/S_FLIGHT"],
      ["같은 이름 공간", "Data Element, Structure, Table Type, Database Table, View는 모두 한 이름 공간이에요. Domain만 따로라서 Data Element와 이름이 같아도 돼요", "Domain S_CONN_ID = Data Element S_CONN_ID"],
      ["금지", "ABAP Built-in 타입 이름(i, string ...)은 못 써요", ""]
    ], ["규칙", "내용", "예"]]
  ],
  n: [
    "이름은 대문자로 저장돼요. 소문자로 입력해도 안에서 대문자로 바꿔요.",
    "프로그램 안에 같은 이름의 지역 타입이 있으면 DDIC 타입이 가려져요.",
    "DDIC 타입은 기술 속성만 보고 고르지 말고 뜻(의미 속성)이 맞는 것을 골라요. 예를 들어 시스템 필드용 SYST_... Data Element를 다른 용도로 쓰지 않아요.",
    "DDIC가 관리하는 테이블·뷰를 데이터베이스에서 직접(Native SQL 등) 건드리지 않아요."
  ]
},
"DDIC: Data Element": {
  src: ["abenddic_data_elements_tech.htm", "abenddic_data_elements_sema.htm"],
  p: [
    "기술 속성은 두 가지 방법으로 정해요. ① Elementary Type → Domain을 지정해서 물려받기, ② Built-in 타입과 길이를 직접 입력하기. Domain을 거치는 방법을 '2단계 Domain 개념'이라고 해요([[DDIC: Domain]]).",
    "참조 타입 Data Element도 만들 수 있어요. 데이터 참조는 DATA나 DDIC 타입·Built-in 타입을, 객체 참조는 OBJECT나 전역 클래스·인터페이스를 정적 타입으로 가져요. 참조 타입 Data Element는 테이블 필드나 CDS 요소 타입으로는 못 써요.",
    "프로그램에서 Data Element로 선언한 변수는 의미 속성을 무시하고 기술 속성(매핑된 ABAP 타입)만 써요. 의미 속성은 주로 화면 필드에서 효과가 있어요."
  ],
  g: [
    ["의미 속성 (SE11 탭)", [
      ["Short Text", "짧은 설명. F1 도움말 제목이 돼요", ""],
      ["Field Label", "짧은·중간·긴 레이블과 헤더. 화면 설명·열 이름으로 써요. 최대 길이를 정해요(모든 언어 공통)", "Short 10 / Medium 20 / Long 40"],
      ["Documentation", "F1 도움말 본문. 없으면 짧은 설명만 보여요", ""],
      ["Supplementary Documentation", "4자리 번호로 구분하는 추가 문서. 프로그램·화면별 F1에 써요(THLPF에 저장)", ""],
      ["Documentation Status", "문서 있음 / 화면에 안 씀 / 짧은 설명으로 충분 / 문서 보류", ""],
      ["Search Help", "기본 타입일 때만. 화면 필드 F4 도움말에 써요", ""],
      ["SPA/GPA Parameter", "기본 타입일 때만. 화면 필드를 파라미터 값으로 채워요", "CAR"],
      ["Input History", "SAP GUI 입력 기록 켜기/끄기. 민감한 필드는 꺼요", ""],
      ["Bidirectional (BIDI)", "히브리어·아랍어 같은 양방향 글자 처리. 쓰기 방향, BIDI 필터", ""],
      ["Default Component Name", "이 Data Element로 만든 필드 이름 제안", "CARRID"],
      ["Change Document", "Change Document Object가 있을 때 이 필드 변경을 기록할지. 참조 타입은 안 돼요", ""]
    ], ["속성", "하는 일", "예"]],
    ["기술 속성", [
      ["Domain", "Domain의 타입·길이·소수 자리를 물려받아요", "Domain S_CONN_ID"],
      ["Built-in Type 직접", "타입과 길이를 직접 입력", "NUMC 4"],
      ["Reference Type", "데이터 참조 또는 객체 참조", "REF TO cl_salv_table"]
    ], ["방법", "하는 일", "예"]]
  ],
  n: [
    "Data Element를 바꾸면 쓰는 곳이 모두 영향을 받아요. 테이블 필드 타입이 바뀌면 Foreign Key가 맞지 않게 되거나 테이블 조정이 필요할 수 있어요. 바꾸기 전에 Where-Used List(Ctrl+Shift+F3)를 확인해요.",
    "화면용, 프로그램용, 테이블용 Data Element를 뜻에 맞게 따로 두는 것이 좋아요. 화면에 안 쓰는 Data Element는 짧은 설명 정도면 충분해요.",
    "CDS에서는 Data Element 대신 CDS Simple Type으로 기본 타입을 정의할 수 있어요."
  ]
},
"DDIC: Domain": {
  src: ["abenddic_domains_tech.htm", "abenddic_domains_sema.htm"],
  p: [
    "Domain의 기술 속성은 Built-in 타입, 길이, (필요하면) 소수 자리뿐이에요. 이 값을 Data Element가 물려받고, Data Element를 쓰는 테이블 필드가 다시 물려받아요(그림 참고).",
    "값 범위(Value Range)는 CHAR, NUMC, DEC, INT1, INT2, INT4, INT8 Domain에만 정할 수 있어요. Fixed Value와 구간(Interval)을 섞어 쓸 수 있고, 값마다 짧은 설명을 붙여 F4 도움말에 보여요. CHAR, NUMC Domain은 화면 입력 검사에도 써요.",
    "값 범위는 화면 입력에서만 효과가 있어요. 프로그램 변수나 테이블 필드에 범위 밖 값을 넣어도 막지 않아요.",
    "Value Table은 이 Domain을 쓰는 테이블 필드에 Foreign Key를 만들 때 Check Table 기본값으로 제안돼요. Value Table만 정해서는 검사가 일어나지 않아요([[DDIC: Foreign Key·Check Table]])."
  ],
  g: [
    ["의미 속성 (Definition / Value Range 탭)", [
      ["Short Text", "만들 때 꼭 입력", ""],
      ["Output Length", "화면·WRITE 출력 길이. 서식 글자까지 들어가게 잡아요", ""],
      ["Output Style", "DECFLOAT Domain은 꼭 정해요", ""],
      ["Conversion Exit", "화면 입력 때 ..._INPUT, 출력·WRITE 때 ..._OUTPUT 함수 모듈을 불러요", "ALPHA"],
      ["Sign", "숫자 필드에 음수를 보이려면 켜요. Domain에서만 정해요", ""],
      ["Lowercase", "글자 필드를 대문자로 바꾸지 않게 해요. Domain에서만 정해요", ""],
      ["Time Format", "TIMS의 24시간/12시간 표시", ""],
      ["Fixed Values / Intervals", "값 범위. CHAR는 10글자까지, 숫자 타입은 0 이상 정수", "C, F, Y"],
      ["Value Table", "Check Table 기본 제안값. 검사는 안 해요", "SCARR"]
    ], ["속성", "하는 일", "예"]]
  ],
  n: [
    "같은 패키지나 애플리케이션 안에 똑같은 Domain을 여러 개 만들지 않아요. 기술 속성만 있는 Domain은 CHAR255처럼 공통 Domain을 써요.",
    "Domain을 바꾸면 쓰는 Data Element와 테이블이 모두 영향을 받아요. Foreign Key가 맞지 않게 될 수 있어요.",
    "SAP가 준 Domain에 값을 더하려면 Fixed Value Append를 써요([[DDIC: 확장 (Append·Customizing Include)]]).",
    "7.58부터 CDS Enumerated Type이 Fixed Value Domain과 비슷한 기능을 해요. CDS 데이터 모델에서는 그쪽을 권해요."
  ]
},
"DDIC: Structure": {
  src: ["abenddic_structures_names.htm", "abenddic_structures_tech.htm", "abenddic_structures_sema.htm"],
  p: [
    "성분에 다른 구조체가 있으면 중첩(nested) 구조체, string·참조·테이블 성분이 있으면 깊은(deep) 구조체, 기본 타입(string 제외)만 있으면 평평한(flat) 구조체예요. Database Table과 View의 타입은 항상 평평한 구조체예요.",
    "하위 구조체는 Static Box로 정할 수 있어요. 그러면 프로그램 변수에서 Initial Value Sharing(초기값 공유)으로 메모리를 아껴요.",
    "SE11 화면으로 만들거나 ADT에서 [[DDIC DDL: DEFINE STRUCTURE]]로 만들어요."
  ],
  g: [
    ["기술 속성", [
      ["Component Name", "30글자, 영문자·숫자·밑줄, 영문자나 네임스페이스로 시작. table_line은 못 써요", "CARRID"],
      ["Component Type (기본)", "Data Element 또는 Built-in 타입 직접. CURR·QUAN은 단위 참조 필드가 꼭 있어야 해요", "S_CARR_ID / CHAR 3"],
      ["Component Type (참조)", "참조 Data Element 또는 REF TO DDIC 타입·DATA·클래스·OBJECT", ""],
      ["하위 구조체", "Structure, Database Table, View를 참조. Static Box 가능해요.", ""],
      ["테이블 성분", "Table Type을 참조", ""],
      ["Enhancement Category", "확장 가능 여부(DDIC: Enhancement Category)", ""]
    ], ["속성", "하는 일", "예"]],
    ["의미 속성", [
      ["Short Text / Documentation", "구조체와 성분의 설명", ""],
      ["Reference Field", "CURR은 CUKY, QUAN은 UNIT 필드를 참조 필드로 지정해요", "PRICE → CURRENCY"],
      ["Check Table", "Database Table에 포함될 구조체의 Foreign Key용", ""],
      ["Search Help", "화면 입력 필드로 쓸 성분에만 의미가 있어요", ""],
      ["Key Field", "Lock Object 파라미터용. 테이블에 포함되면 테이블 키가 되지 않아요", ""],
      ["Initial Values / Text Language", "테이블에 포함될 때 물려줄 수 있어요", ""]
    ], ["속성", "하는 일", "예"]],
    ["추가 이름 규칙 (Structure, Database Table)", [
      ["끝 글자", "밑줄(_)로 끝나면 안 돼요", ""],
      ["접두사", "QCM으로 시작하면 안 돼요", ""],
      ["2·3번째 글자", "J로 시작하지 않으면 2·3번째에 밑줄을 쓸 수 없어요", "Z_ABC (X)"],
      ["예약어", "TRESE 테이블의 예약 이름은 못 써요", ""]
    ], ["규칙", "내용", "예"]]
  ],
  n: [
    "성분 이름 규칙은 Database Table 필드에서만 엄격히 검사해요. 구조체에는 콜론 같은 특수 글자도 들어갈 수 있지만, 그러면 ABAP에서 접근할 수 없으니 규칙대로 지어요.",
    "화면 필드가 DDIC 구조체 성분을 가리키면 프로그램에서 TABLES로 선언해야 데이터가 오가요. 평평한 구조체만 돼요.",
    "CDS 엔티티는 ABAP 프로그램에서는 구조체 타입으로 쓸 수 있지만, DDIC 안에서 하위 구조체나 줄 타입으로는 못 써요. Mesh 타입은 DDIC에서 만들 수 없어요."
  ]
},
"DDIC: Enhancement Category": {
  src: [],
  g: [
    ["분류 (SE11 / DDL 값)", [
      ["Not classified (#NOT_CLASSIFIED)", "분류 없음. 기존 객체 표시용이에요. 새 객체에는 쓰지 않아요", ""],
      ["Cannot be enhanced (#NOT_EXTENSIBLE)", "확장 금지", ""],
      ["Can be enhanced (character-like) (#EXTENSIBLE_CHARACTER)", "모든 성분과 확장이 글자형·평평해야 해요", ""],
      ["Can be enhanced (character-like or numeric) (#EXTENSIBLE_CHARACTER_NUMERIC)", "모든 성분과 확장이 평평해야 해요", ""],
      ["Can be enhanced (deep) (#EXTENSIBLE_ANY)", "아무 타입이나 돼요", ""]
    ], ["분류", "뜻", "예"]],
    ["문법 검사 경고 단계", [
      ["A (Syntax Check)", "허용된 확장을 끝까지 쓰면 문법 오류가 나는 코드", ""],
      ["B (Extended Check)", "확장에 따라 문법 오류가 날 수도 있는 코드", ""],
      ["C (Extended Check)", "문법 오류는 안 나지만 동작이 달라질 수 있는 코드", ""]
    ], ["단계", "뜻", "예"]]
  ],
  n: [
    "확장 때문에 구조체의 조각(fragment) 모양이 바뀌면 대입·비교·오프셋 접근이 깨질 수 있어서 이 분류가 있어요.",
    "평평한 성분만 있어도 'deep'으로 분류하면, 나중에 깊은 성분이 붙을 것을 가정하고 경고해요."
  ]
},
"DDIC: Include Structure": {
  src: [],
  p: [
    "Include는 최대 9단계까지 겹칠 수 있어요. 포함된 필드는 여전히 원래 구조체 소속이라 그쪽에서만 고칠 수 있어요. 필요하면 포함된 필드를 '직접 필드'로 바꿔 연결을 끊을 수 있어요.",
    "그룹 이름은 묶어서 부르는 별명일 뿐 이름 충돌을 풀어 주지 않아요. 접미사는 성분 이름을 실제로 바꿔요. 접미사를 쓰면 원래 성분 이름은 27글자까지만 돼요.",
    "ABAP의 INCLUDE TYPE ... AS name RENAMING WITH SUFFIX와 같은 개념이에요. 다만 DDIC에서는 그룹 이름 없이 접미사만 줄 수 있어요."
  ],
  g: [
    ["Include 옵션", [
      ["Group Name", "포함된 성분 전체를 한 이름으로 접근", "ls_week-monday"],
      ["Suffix (3글자)", "각 성분 이름 뒤에 붙여 충돌 방지", "WORK_MO"],
      ["Check Table / Search Help", "포함한 쪽에서 성분별로 더하거나 바꿀 수 있어요", ""],
      ["직접 필드로 바꾸기", "원래 구조체와 연결을 끊어요", ""]
    ], ["옵션", "하는 일", "예"]]
  ],
  n: [
    "Include는 이름 충돌이 잘 나요. 특히 원래 구조체가 나중에 늘어날 때요. 가능하면 하위 구조체를 쓰고, Database Table처럼 꼭 Include를 써야 하면 접미사를 붙여요.",
    "그룹 이름은 MOVE-CORRESPONDING, SELECT INTO CORRESPONDING에서 무시되고, ABAP SQL 열 이름으로도 못 써요.",
    "SE11의 '성분 상속'(정의를 복사)과는 달라요. 복사는 원래 구조체와 연결이 없어요.",
    "CDS 엔티티는 Include로 넣을 수 없어요."
  ]
},
"DDIC DDL: DEFINE STRUCTURE": {
  src: ["abenddic_define_structure.htm", "abenddicddl_define_struct_props.htm", "abenddicddl_define_ext_annos.htm", "abenddicddl_define_struct_comps.htm", "abenddicddl_define_struct_cmpprps.htm", "abenddicddl_define_struct_valuhelp.htm", "abenddicddl_define_struct_incl.htm", "abenddicddl_define_struct_comp_ext.htm"],
  p: [
    "소스 코드 자체는 저장·이송되지 않아요. 열 때 시스템 테이블의 메타데이터로 소스를 만들어 보여 주고, 저장하면 소스에서 메타데이터를 뽑아 저장해요.",
    "주석은 // 와 /* ... */ 를 쓸 수 있어요. Activation Type은 DEFINE STRUCTURE로 바꿀 수 없어요."
  ],
  g: [
    ["필수 애너테이션 (structure_annos)", [
      ["@EndUserText.label : '...'", "구조체 짧은 설명(원래 언어)", "'Flight info'"],
      ["@AbapCatalog.enhancement.category : enh_cat", "#NOT_CLASSIFIED, #NOT_EXTENSIBLE, #EXTENSIBLE_CHARACTER, #EXTENSIBLE_CHARACTER_NUMERIC, #EXTENSIBLE_ANY", "#NOT_EXTENSIBLE"]
    ], ["애너테이션", "하는 일", "예"]],
    ["성분 (component)", [
      ["comp : data_element", "Data Element로 기본·참조 성분", "carrid : s_carr_id;"],
      ["comp : abap.type(n,m)", "Built-in 타입 직접. abap. 접두사 필수예요.", "price : abap.dec(15,2);"],
      ["comp : REFERENCE TO any_type", "참조 성분", "ref : reference to cl_salv_table;"],
      ["comp : struct [BOXED]", "하위 구조체. BOXED면 Static Box", "addr : zs_address boxed;"],
      ["comp : table_type", "테이블 성분", "items : ztt_item;"],
      ["KEY", "Key Field 표시(Lock Object용). 테이블에 포함되면 효과 없어요", "key carrid : s_carr_id;"],
      ["NOT NULL", "초기값 플래그. 테이블에 포함될 때 의미가 있어요", ""],
      ["WITH VALUE HELP sh WHERE p = struct.comp", "Search Help 연결. 모든 파라미터를 성분에 묶어요", ""],
      ["WITH FOREIGN KEY ...", "Foreign Key(테이블에 포함될 때 의미)", ""]
    ], ["모양", "하는 일", "예"]],
    ["성분 애너테이션 (component_annos)", [
      ["@EndUserText.label", "성분 짧은 설명", ""],
      ["@AbapCatalog.decfloat.outputStyle", "#NORMAL, #SIGN_RIGHT, #SCALE_PRESERVING, #SCIENTIFIC, #SCIENTIFIC_WITH_LEADING_ZERO, #SCALE_PRESERVING_SCIENTIFIC, #ENGINEERING", ""],
      ["@AbapCatalog.textLanguage", "LANG 성분을 Text Language로 표시", ""],
      ["@Semantics.amount.currencyCode", "CURR 성분의 참조 CUKY 필드", "'zs_x.currency'"],
      ["@Semantics.quantity.unitOfMeasure", "QUAN 성분의 참조 UNIT 필드", "'zs_x.unit'"]
    ], ["애너테이션", "하는 일", "예"]],
    ["Include와 EXTEND", [
      ["[group :] INCLUDE struct [WITH SUFFIX suf]", "Include Structure 넣기", "addr : include zs_address with suffix _ho;"],
      ["EXTEND comp : value_help foreign_key", "포함된 성분의 Search Help·Foreign Key를 덮어써요. 둘 중 하나는 꼭 있어야 해요", ""]
    ], ["모양", "하는 일", "예"]],
    ["확장 애너테이션 (ext_annos, C0 릴리스용)", [
      ["@AbapCatalog.enhancement.fieldSuffix", "확장 필드에 붙일 3글자 접미사. 고객·파트너 객체는 Y나 Z로 시작", "'ZFL'"],
      ["@AbapCatalog.enhancement.quotaMaximumFields", "고객·파트너가 붙일 수 있는 필드 수(0~1000, 권장 100~560)", "200"],
      ["@AbapCatalog.enhancement.quotaMaximumBytes", "붙일 수 있는 바이트 수(원본 합계 2^19-1 이하, 권장 1,000~56,000)", "10000"],
      ["@AbapCatalog.enhancement.quotaShareCustomer / quotaSharePartner", "고객·파트너 몫(%). 합 100, 지금은 50으로 강제", "50"]
    ], ["애너테이션", "하는 일", "예"]]
  ],
  n: [
    "확장 애너테이션은 ADT에서만 관리할 수 있어요. SE11은 지원하지 않아요.",
    "필드 수 기술 한계: SAP_BASIS 테이블 750, Row Store 테이블 1000, Column Store 테이블 1500, Structure 9999.",
    "같은 애너테이션을 DEFINE TABLE과 EXTEND TYPE에서도 써요([[DDIC DDL: DEFINE TABLE]], [[DDIC DDL: EXTEND TYPE]])."
  ]
},
"DDIC: Table Type": {
  src: ["abenddic_table_types_tech.htm", "abenddic_table_types_sema.htm", "abenddic_table_types_ranges.htm"],
  p: [
    "Table Type의 속성은 TYPES ... TABLE OF로 정할 수 있는 것과 완전히 같아요([[TYPES, 테이블 타입]]). Type Pool 안의 테이블 타입 정의를 대신하고, 상황이 맞으면 전역 클래스·인터페이스 안의 TYPES로 대신할 수도 있어요.",
    "속성 중 하나라도 정하지 않으면(일반형, generic) 변수 선언에는 못 쓰고 파라미터나 필드 심볼 타입으로만 써요.",
    "Ranges Table Type은 SIGN(DDSIGN), OPTION(DDOPTION), LOW, HIGH 성분을 가진 Standard 테이블이에요. IN 조건에 써요. TYPES ... RANGE OF와 같아요([[TYPES, RANGE OF]]). DDIC에서는 줄 구조체가 별도 DDIC Structure여야 하고, LOW·HIGH는 기본 타입이어야 해요."
  ],
  g: [
    ["기술 속성", [
      ["Line Type", "아무 DDIC 타입(Database Table, View 포함) 또는 기본·참조 타입 직접", "SPFLI"],
      ["Access (테이블 종류)", "Standard, Sorted, Hashed, Index(일반형), Any(일반형)", "Sorted"],
      ["Primary Key", "Standard Key / 줄 전체(table_line) / 성분 지정. Unique·Non-unique. Sorted·Hashed는 별명 가능. 빈 키는 DDIC에서 못 정해요", "CARRID CONNID"],
      ["Secondary Key", "15개까지. 이름은 PRIMARY_KEY, LOOP_KEY 금지. Sorted(Unique/Non-unique) 또는 Hash(Unique). 별명은 못 줘요", "SK_CITY"],
      ["Initial Line Number", "메모리 관리용 힌트. INITIAL SIZE와 같아요", "0"]
    ], ["속성", "하는 일", "예"]],
    ["의미 속성", [
      ["Short Text", "만들 때 꼭 입력", ""],
      ["Documentation", "선택", ""],
      ["Secondary Key 설명", "보조 키마다 짧은 설명 필수예요.", ""]
    ], ["속성", "하는 일", "예"]]
  ],
  n: [
    "DDIC Table Type과 DDIC Database Table은 전혀 다른 것이에요. Table Type은 메모리 안 인터널 테이블의 타입이에요.",
    "줄 타입으로 CDS 엔티티는 쓸 수 없어요."
  ]
},
"DDIC: Type Pool": {
  src: [],
  g: [
    ["규칙", [
      ["이름", "5글자까지, 영문자·숫자·밑줄, 영문자로 시작. 네임스페이스 접두사(4글자까지)", "ABAP, SLIS"],
      ["내용", "TYPES, CONSTANTS, DEFINE(매크로)", ""],
      ["의미 속성", "짧은 설명과 소스 주석뿐이에요", ""]
    ], ["항목", "내용", "예"]]
  ],
  n: [
    "프로그램 쪽 문장은 [[TYPE-POOL]]과 [[TYPE-POOLS]]를 봐요.",
    "자주 쓰는 Type Pool은 ABAP예요(abap_bool, abap_true 등)."
  ]
}
});
