// ===== 원본 전체 묶음 3: 클래스·DDIC (4) Built-in Dictionary 타입과 함수 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["DDIC: Built-in 타입 목록","abenddic_builtin_types.htm","ddic",0,"DDIC의 모든 기본 성분이 바탕으로 삼는 타입이에요(CHAR, NUMC, DEC, DATS, CURR ...). SE11에서 Domain이나 필드의 Data Type 칸에 넣는 값이에요. 프로그램에서는 직접 못 쓰고, DDIC 객체를 거치면 정해진 ABAP 타입(c, n, p, d ...)으로 바뀌어요.","\" Domain ZD_PRICE: CURR 15,2  → ABAP 타입 p LENGTH 8 DECIMALS 2\n\" Domain ZD_CODE : NUMC 4     → ABAP 타입 n LENGTH 4\nDATA lv_price TYPE zde_price.    \" Data Element를 거쳐야 해요\n\nSELECT CAST( seatsmax AS INT8 ) AS seats\n  FROM sflight\n  INTO TABLE @DATA(lt_seats).     \" ABAP SQL CAST에는 DDIC 타입을 써요",""],
["DDIC: 숫자 타입 (INT, DEC, DECFLOAT, FLTP)","abenddic_builtin_types_int_pack.htm","ddic",0,"DDIC 숫자 타입이에요. 정수는 INT1·INT2·INT4·INT8, 소수 자리가 정해진 수는 DEC(packed), 자리 수가 자유로운 소수는 DECFLOAT16·DECFLOAT34, 이진 소수는 FLTP예요. DEC 길이는 홀수로 잡아요.","\" Domain ZD_AMOUNT: DEC 15,2 (홀수 길이)\nDATA lv_amount TYPE zde_amount.   \" p LENGTH 8 DECIMALS 2\nDATA lv_small  TYPE int1.         \" 0 ~ 255 (ABAP 타입 b)\nDATA lv_rate   TYPE d34n.         \" DECFLOAT34 Data Element",""],
["DDIC: 글자·바이트 타입 (CHAR, SSTRING, STRING, RAW)","abenddic_character_byte_types.htm","ddic",0,"글자 타입은 CHAR(고정 길이), SSTRING(1333까지 가변, 키 가능), STRING(CLOB), LCHR(옛 긴 글자)이고, 바이트 타입은 RAW, RAWSTRING(BLOB), LRAW예요. 테이블 필드에서 CHAR는 1333, RAW는 255까지예요.","\" 테이블 필드\n\"   NAME   CHAR 40        → c LENGTH 40\n\"   NOTE   SSTRING 255    → string (키 가능)\n\"   BODY   STRING         → string (키·Index 불가)\n\"   PHOTO  RAWSTRING      → xstring\nSELECT name, note FROM zcustomer INTO TABLE @DATA(lt_cust).",""],
["DDIC: 날짜·시간 타입 (DATS, TIMS, DATN, UTCLONG)","abenddic_date_time_types.htm","ddic",0,"DATS(YYYYMMDD)와 TIMS(HHMMSS)는 DB에 글자로 저장되는 날짜·시각이에요. DATN, TIMN, UTCLONG은 DB의 진짜 날짜·시각·타임스탬프 타입이에요(HANA만). ACCP는 회계 기간 YYYYMM이에요.","\" 테이블 필드 FLDATE: DATS → ABAP 타입 d\nSELECT carrid, connid, fldate\n  FROM sflight\n  WHERE fldate >= @sy-datum\n  INTO TABLE @DATA(lt_future).\n\nDATA lv_ts TYPE utcl.     \" UTCLONG Data Element → utclong",""],
["DDIC: NUMC·CLNT·LANG","abenddic_special_character_types.htm","ddic",0,"특별한 뜻이 있는 글자 타입이에요. NUMC는 숫자만 담는 글자(n), CLNT는 클라이언트(3글자), LANG은 언어 키(1글자)예요. 첫 Key Field가 CLNT면 클라이언트 의존 테이블이 돼요.","\" MANDT  CLNT 3  (첫 Key Field → 클라이언트 의존)\n\" CONNID NUMC 4  → n LENGTH 4\n\" SPRAS  LANG 1  → 화면·WRITE에서는 2글자 ISO 코드 (EN, KO)\nSELECT SINGLE carrname FROM scarr\n  WHERE carrid = 'LH'\n  INTO @DATA(lv_name).",""],
["DDIC: Currency·Quantity Field (CURR/CUKY, QUAN/UNIT)","abenddic_currency_field.htm","ddic",0,"금액 필드(CURR)는 통화 키(CUKY) 필드를, 수량 필드(QUAN)는 단위 키(UNIT) 필드를 참조 필드로 꼭 가져야 해요. SE11 Currency/Quantity Fields 탭에서 Reference Table과 Reference Field를 입력해요. 화면과 WRITE는 이 키를 보고 소수 자리를 맞춰요.","\" SFLIGHT-PRICE (CURR) → 참조 필드 SFLIGHT-CURRENCY (CUKY)\nSELECT SINGLE price, currency\n  FROM sflight\n  WHERE carrid = 'LH'\n  INTO @DATA(ls_price).\n\nDATA(lv_text) = |{ ls_price-price CURRENCY = ls_price-currency }|.",""],
["DDIC: Geodata 타입 (GEOM_EWKB)","abenddic_geo_data.htm","ddic",0,"좌표계 안의 기하 위치를 EWKB 형식으로 담는 타입이에요. HANA의 ST_GEOMETRY에 대응하고 ABAP에서는 xstring이에요. 테이블 필드에 쓰면 Spatial Reference System ID를 꼭 정해요.","\" 테이블 필드 LOCATION: GEOM_EWKB, Spatial Reference System 4326\nSELECT id, AS_GEO_JSON( location ) AS geo\n  FROM zstore\n  INTO TABLE @DATA(lt_geo).",""],
["DDIC: Obsolete Built-in 타입 (DF16_SCL, PREC, VARC)","abenddic_obsolete_types.htm","ddic",1,"더 이상 쓰지 않는 DDIC 타입이에요. DF16_SCL·DF34_SCL(스케일 열이 따로 필요한 소수), PREC(INT2처럼 동작), VARC(옛 가변 글자)가 있어요. RAP BO 엔티티에서는 못 써요.","\" (옛 방식) Domain 타입 PREC, VARC, DF34_SCL","DECFLOAT16/34, INT2, SSTRING 또는 STRING을 써요."],
["DDIC: Generic 타입 (any, numeric)","abenddic_generic_types.htm","ddic",0,"여러 Built-in 타입을 받는 자리 표시자 타입이에요. any와 numeric이 있고, 지금은 CDS Scalar Function 파라미터 타입에만 써요.","DEFINE SCALAR FUNCTION zdemo_double\n  WITH PARAMETERS\n    p1 : numeric\n  RETURNS TYPE OF p1",""],
["DDIC: Built-in 함수 (SQL·특수 함수)","abenddic_builtin_functions.htm","ddic",0,"DDIC가 관리하는 DB 함수 목록이에요. 숫자·문자열·NULL·UUID용 SQL 함수와 SAP 전용 특수 함수(변환, 날짜·시간)가 있어요. ABAP SQL과 CDS에서 써요. 함수마다 쓸 수 있는 곳(CDS DDIC-based View, View Entity, ABAP SQL)이 달라요.","SELECT carrid,\n       CONCAT_WITH_SPACE( carrid, connid, 1 ) AS id,\n       DIV( seatsocc, 10 ) AS tens,\n       COALESCE( currency, 'EUR' ) AS curr,\n       DATS_DAYS_BETWEEN( @sy-datum, fldate ) AS days\n  FROM sflight\n  INTO TABLE @DATA(lt_calc).",""],
["DDIC: Predefined 타입 (ABAP_BOOLEAN 등)","abenddic_predef_types.htm","ddic",0,"AS ABAP에 함께 오는 미리 만든 DDIC 타입이에요. Built-in 타입과 이름이 같은 Data Element(INT1, DATN, UTCL ...), 참·거짓용 ABAP_BOOLEAN, FIND·REPLACE·SORT·동적 호출용 구조체·테이블 타입이 있어요.","DATA lv_found TYPE abap_boolean.\nlv_found = abap_true.\n\nFIND ALL OCCURRENCES OF `LH` IN lv_text\n     RESULTS DATA(lt_res).        \" match_result_tab\n\nDATA lt_order TYPE abap_sortorder_tab.\nlt_order = VALUE #( ( name = 'CARRID' ) ( name = 'FLDATE' descending = abap_true ) ).\nSORT lt_flight BY (lt_order).",""]
);

Object.assign(DETAIL, {
"DDIC: Built-in 타입 목록": {
  src: ["abenddic_builtin_types_intro.htm", "abenddic_builtin_types_prop.htm", "abenddic_builtin_types_general.htm", "abenddic_builtin_types_special.htm", "abenddic_builtin_type_usage.htm"],
  p: [
    "Built-in DDIC 타입은 ABAP 타입과 여러 DB 벤더 타입 사이의 다리예요. 양쪽으로 매핑돼서, ABAP SQL을 쓰면 실제 DB 타입(예: NVARCHAR)은 숨고 DDIC 타입(CHAR)만 보면 돼요. 프로그램에서 직접 못 쓰는 '외부 타입'이라고도 해요.",
    "쓰는 곳: Data Element(직접 또는 Domain), Structure·테이블·View 성분, Table Type 줄, 참조 타입, 그리고 CDS 요소·CAST·타입 있는 리터럴, ABAP SQL CAST·타입 있는 리터럴이에요. CDS에서는 abap.char(10)처럼 써요.",
    "DDIC 타입마다 초기값이 있어요. 화면 필드, DB 필드 초기화, ABAP SQL IS INITIAL에 써요. 프로그램 변수는 DDIC 초기값이 아니라 매핑된 ABAP 타입의 초기값을 가져요.",
    "INT2, INT4처럼 같은 이름의 Predefined Data Element가 있는 타입도 있어요([[DDIC: Predefined 타입 (ABAP_BOOLEAN 등)]])."
  ],
  g: [
    ["숫자 타입", [
      ["INT1 / INT2 / INT4 / INT8", "1·2·4·8바이트 정수, 초기값 0", "b / s / i / int8"],
      ["DEC (1~31, 소수 0~14)", "packed(BCD)", "p LENGTH m DIV 2 + 1 DECIMALS n"],
      ["DECFLOAT16 / DECFLOAT34", "10진 부동 소수(16·34자리)", "decfloat16 / decfloat34"],
      ["DF16_DEC, DF16_RAW / DF34_DEC, DF34_RAW", "10진 부동 소수 대체 타입(BCD / 이진 저장)", "decfloat16 / decfloat34"],
      ["FLTP", "이진 부동 소수", "f"]
    ], ["DDIC 타입", "뜻", "ABAP 타입"]],
    ["글자·바이트 타입", [
      ["CHAR (1~30000, 테이블 1333)", "고정 길이 글자, 초기값 공백", "c LENGTH m"],
      ["LCHR (256~32000)", "긴 글자, 초기값 없어요.", "c LENGTH m"],
      ["SSTRING (1~1333)", "짧은 가변 글자, 초기값 빈 문자열", "string"],
      ["STRING (256~)", "CLOB", "string"],
      ["RAW (1~32000, 테이블 255)", "바이트, 초기값 없어요.", "x LENGTH m"],
      ["LRAW (256~32000)", "긴 바이트", "x LENGTH m"],
      ["RAWSTRING (256~)", "BLOB", "xstring"]
    ], ["DDIC 타입", "뜻", "ABAP 타입"]],
    ["특수 타입", [
      ["DATS / TIMS", "YYYYMMDD / HHMMSS 글자, 초기값 0들", "d / t"],
      ["DATN / TIMN", "DB 날짜·시각 타입, 초기값 0", "d / t"],
      ["ACCP", "회계 기간 YYYYMM, 초기값 공백 6개", "n LENGTH 6"],
      ["UTCLONG (27)", "타임스탬프(100ns)", "utclong"],
      ["NUMC (1~255) / CLNT (3) / LANG (1)", "숫자 글자 / 클라이언트 / 언어 키", "n / c LENGTH 3 / c LENGTH 1"],
      ["CURR (1~31, 소수 1~14) / CUKY (5)", "금액 / 통화 키", "p / c LENGTH 5"],
      ["QUAN (1~31, 소수 0~14) / UNIT (2~3)", "수량 / 단위 키", "p / c LENGTH m"],
      ["GEOM_EWKB", "기하 데이터", "xstring"],
      ["DF16_SCL, DF34_SCL, PREC, VARC", "Obsolete", "decfloat16/34, s, c"]
    ], ["DDIC 타입", "뜻", "ABAP 타입"]]
  ],
  n: [
    "프로그램에서 DATA lv TYPE int2 라고 쓰면 Built-in 타입 INT2를 직접 쓰는 것이 아니에요. 같은 이름의 Data Element INT2(→ Domain INT2 → Built-in INT2)를 쓰는 것이에요.",
    "화면 필드도 Screen Painter에서 DDIC 외부 타입으로 선언되고, 그 타입의 의미 속성이 입력 검사에 쓰여요."
  ]
},
"DDIC: 숫자 타입 (INT, DEC, DECFLOAT, FLTP)": {
  src: ["abenddic_decimal_floating_point.htm"],
  p: [
    "INT1, INT2는 ABAP 타입 b, s로 바뀌는데, 이 ABAP 타입은 문장에 직접 쓸 수 없어요. DDIC 타입을 참조할 때만 생겨요.",
    "DEC는 길이와 소수 자리를 꼭 정해요. 소수 자리는 길이 이하, 14까지예요. ABAP의 p는 반 바이트를 부호에 써서 홀수 자리만 가능해요. 그래서 DEC를 짝수 길이로 잡으면 ABAP 쪽은 다음 홀수 자리로 늘어나고, DB에 쓸 때 넘침(오버플로)이 날 수 있어요. CURR, QUAN, DF16_DEC, DF34_DEC도 같아요.",
    "정수 타입은 자리 수 2, 5, 10, 19, FLTP는 16을 적어요. 이 값은 메타데이터일 뿐 실제 타입에는 영향이 없어요.",
    "DECFLOAT16/34는 진짜 DB 10진 부동 소수 타입이에요(지금은 HANA만). 계산·함수에 제한 없이 써요. 다른 DB를 위한 대체 타입은 아래 표처럼 제한이 있어요."
  ],
  g: [
    ["10진 부동 소수 대체 타입", [
      ["DF16_DEC, DF34_DEC", "DEC(packed)로 저장. 길이·소수 지정. SQL 산술식·숫자 함수 불가, 집계는 열만(STRING_AGG 제외), UPDATE SET +/- 가능, 쓸 때 반올림·넘침", "DB 계산이 필요하면"],
      ["DF16_RAW, DF34_RAW", "SAP 전용 이진 형식. 전체 값 범위, 정렬·비교·Index 가능. DB 계산·Native SQL·AMDP 불가. 스케일은 사라져요", "값 범위가 중요하면"],
      ["DF16_SCL, DF34_SCL", "Obsolete. 바로 뒤 INT2 열에 스케일 저장. 쓰지 않아요", ""]
    ], ["타입", "특징", "언제"]],
    ["DECFLOAT 출력 스타일 (Domain 또는 성분에 꼭 정해요)", [
      ["Normal", "공간에 따라 수학 표기 또는 과학 표기", "1234.5"],
      ["Sign right", "상거래 표기. 공간이 모자라면 실패", "1234.5-"],
      ["Scale-preserving", "뒤 0까지 스케일 유지", "1.50"],
      ["Scientific", "과학 표기", "1.2345E+03"],
      ["Scientific with leading zero", "정수 자리 0", "0.12345E+04"],
      ["Scale-preserving scientific", "가수의 뒤 0 유지", ""],
      ["Engineering", "지수가 3의 배수, 정수 자리 1~999", "1.2345E+03"]
    ], ["스타일", "모양", "예"]]
  ],
  n: [
    "FLTP 필드는 Key Field가 될 수 없어요.",
    "DECFLOAT16의 최대 출력 길이는 24, DECFLOAT34는 46이에요(기본값).",
    "프로그램에서는 WRITE ... STYLE이나 문자열 템플릿의 STYLE 옵션이 DDIC 출력 스타일을 덮어써요. DECFLOAT 필드에 WRITE ... CURRENCY를 쓰려면 출력 스타일이 Sign right여야 해요.",
    "가능하면 대체 타입 대신 DECFLOAT16/34를 써요. 숫자 타입 고르기는 [[숫자 타입 고르기 (i, int8, p, decfloat, f)]]도 봐요."
  ]
},
"DDIC: 글자·바이트 타입 (CHAR, SSTRING, STRING, RAW)": {
  src: [],
  p: [
    "SSTRING은 ABAP에서 string이지만 DB에서는 CHAR·VARCHAR처럼 다뤄져서 Key Field로 쓸 수 있고 ABAP SQL 어디에서나 CHAR처럼 써요. STRING, RAWSTRING(LOB)은 Key·Index 필드가 될 수 없고 ABAP SQL의 일부 자리에서 못 써요.",
    "STRING, RAWSTRING에 최대 길이(256 이상)를 주면 테이블 필드에서 실제 제한이 돼요. SSTRING은 최대 길이가 필수예요. ABAP SQL로 쓸 때 이 길이를 넘으면 CX_SY_OPEN_SQL_DB 예외가 나요.",
    "LCHR, LRAW는 테이블에 하나만, 맨 끝에, Key가 아니게 두고, 바로 앞에 길이용 INT2/INT4 필드가 있어야 해요. 읽을 때 길이 필드도 같이 읽고, 쓸 때 길이 필드를 맞게 넣어야 데이터가 안 잘려요."
  ],
  g: [
    ["고르기", [
      ["짧은 고정 글자", "CHAR", "코드, 이름"],
      ["1333자까지 가변 + Key 필요", "SSTRING", ""],
      ["긴 글자", "STRING (LCHR 대신)", "메모"],
      ["바이트", "RAW (짧음), RAWSTRING (LRAW 대신)", "파일 내용"]
    ], ["필요", "타입", "예"]]
  ],
  n: [
    "일반 Structure 성분에서는 CHAR가 1333, RAW가 255로 제한되지 않아요. 테이블·View·CDS 필드에서만 제한돼요.",
    "기존 LCHR·LRAW를 STRING·SSTRING·RAWSTRING으로 바꾸면 그 타입을 쓰는 모든 ABAP 타입이 평평한(flat) 타입에서 깊은(deep) 타입으로 바뀌어 문법 오류가 날 수 있어요.",
    "LOB 필드 스트리밍·로케이터는 ABAP SQL 쪽 문서를 봐요."
  ]
},
"DDIC: 날짜·시간 타입 (DATS, TIMS, DATN, UTCLONG)": {
  src: [],
  g: [
    ["타입 비교", [
      ["DATS", "CHAR 8로 저장. 쓰기·읽기 때 유효성 검사 없음. 화면 필드만 자동 검사", "d"],
      ["TIMS", "CHAR 6으로 저장. 검사 없어요.", "t"],
      ["ACCP", "CHAR 6 YYYYMM. 화면에서 공간이 되면 YYYY.MM으로 보여요", "n LENGTH 6"],
      ["DATN", "DB 날짜 타입. 유효한 값만. HANA만", "d"],
      ["TIMN", "DB 시각 타입. HANA만", "t"],
      ["UTCLONG", "DB 타임스탬프 타입. HANA만", "utclong"]
    ], ["DDIC 타입", "특징", "ABAP 타입"]]
  ],
  n: [
    "새로 만들 때는 가능하면 DATN, TIMN을 써요. 날짜·시간 함수가 이 타입에 최적화돼 있고, DATS·TIMS는 변환이 필요하거나 안 될 수도 있어요.",
    "화면·WRITE 출력 형식(날짜 모양)은 사용자 마스터에서 사람마다 정해요. 출력 길이가 모자라면 구분 글자가 빠져요.",
    "SQL 날짜 함수는 [[DDIC: Built-in 함수 (SQL·특수 함수)]]를 봐요."
  ]
},
"DDIC: NUMC·CLNT·LANG": {
  src: [],
  g: [
    ["타입", [
      ["NUMC (1~255)", "숫자 글자. DB 쓰기·읽기 때 검사 없음, 화면만 검사", "n"],
      ["CLNT (3)", "클라이언트 열. 첫 Key Field면 클라이언트 의존", "c LENGTH 3"],
      ["LANG (1)", "언어 키. Text Table PK의 언어 필드, Text Language 표시", "c LENGTH 1"]
    ], ["DDIC 타입", "뜻", "ABAP 타입"]]
  ],
  n: [
    "LANG 필드는 화면과 WRITE에서 출력 길이 2가 되고, Conversion Exit ISOLA로 1글자 내부 코드와 2글자 ISO 코드 사이를 자동 변환해요.",
    "NUMC에 숫자 아닌 값이 DB에 들어가도 막지 않아요. 프로그램에서 넣을 때 조심해요."
  ]
},
"DDIC: Currency·Quantity Field (CURR/CUKY, QUAN/UNIT)": {
  src: ["abenddic_quantity_field.htm"],
  p: [
    "금액 필드 값은 '그 통화의 가장 작은 단위 정수'로 봐요. 소수점 위치는 무시하고 모든 숫자를 써요. 통화 키(CUKY, TCURC의 통화 ID)가 통화와 소수 자리를 정해요. 기본 2자리이고, 다른 자리 수 통화는 TCURX에 있어요(예: JPY 0자리).",
    "CURR 필드는 소수 자리를 1 이상(기본 2)으로 만들어요. 화면에서는 DDIC 소수 자리와 상관없이 참조 필드의 통화를 TCURX에서 찾아 소수점을 찍어요. 못 찾으면 2자리예요.",
    "QUAN 필드는 소수 자리를 자유롭게(기본 0) 만들어요. 단위 키(UNIT, T006의 단위 ID)를 보고 화면에서 T006-DECAN 정밀도로 보여 줘요. 정밀도 밖에 0이 아닌 소수가 있으면 일반 DEC처럼 보여요.",
    "DECFLOAT16/34 필드도 참조 필드를 주면 금액·수량 필드가 돼요. 다만 Dynpro에서는 지원하지 않아요."
  ],
  g: [
    ["프로그램에서 금액 계산", [
      ["같은 소수 자리끼리 비교·더하기·빼기·나누기", "안전", ""],
      ["통화와 무관한 수로 곱하기·나누기", "안전", "lv_price * 2"],
      ["금액끼리 곱하기", "위험", ""],
      ["다른 통화끼리 계산·대입", "위험", ""],
      ["통화와 무관한 수를 금액 필드에 대입", "위험", ""],
      ["출력", "WRITE ... CURRENCY, 문자열 템플릿 CURRENCY 옵션이 통화에 맞춰 줘요", "|{ lv_p CURRENCY = 'JPY' }|"]
    ], ["작업", "판단", "예"]],
    ["참조 필드 지정", [
      ["SE11", "Currency/Quantity Fields 탭: Reference Table + Reference Field", "SFLIGHT / CURRENCY"],
      ["DDIC DDL", "@Semantics.amount.currencyCode / @Semantics.quantity.unitOfMeasure", ""],
      ["삭제 제한", "다른 테이블의 참조 필드로 쓰이는 필드는 지울 수 없어요", ""]
    ], ["방법", "내용", "예"]]
  ],
  n: [
    "CURR, QUAN 길이도 DEC처럼 홀수로 잡아요.",
    "Dynpro는 숫자 문자열만 주고받아요. PBO 전에 참조 필드를 채우고, 여러 통화가 섞인 화면에서는 CHAIN ... FIELD로 참조 필드가 금액보다 먼저 옮겨지게 해요.",
    "통화 설정은 패키지 SFIB의 TCUR... 테이블(환율은 OB08), 단위는 패키지 SZME의 T006... 테이블(CUNI)이에요.",
    "WRITE ... UNIT은 QUAN 필드에만 써요. CL_ABAP_DECFLOAT=>CONVERT_CURR_TO_DECFLOAT / CONVERT_DECFLOAT_TO_CURR로 금액을 DECFLOAT로 바꿀 수 있어요. 새 금액 필드는 CURR보다 DECFLOAT 타입을 권해요.",
    "CDS의 CURRENCY_CONVERSION도 2자리 소수를 가정해요."
  ]
},
"DDIC: Geodata 타입 (GEOM_EWKB)": {
  src: ["abenddic_database_tables_sptlrf.htm"],
  p: [
    "내부적으로 BLOB이라 RAWSTRING과 같은 규칙·제한이 있어요. ABAP에는 기하 데이터의 의미 표현이 없고, 앱과 HANA 사이에 넘겨주기만 해요. HANA 기하 함수는 AMDP로 써요.",
    "Spatial Reference System은 좌표계 이름 같은 매개 변수 묶음이고 정수 ID로 정해요. 기본 0은 직교 좌표계예요. 활성화한 뒤에는 바꿀 수 없어요. ABAP이 관리하지 않아서 다음 시스템에 같은 ID가 있다는 보장이 없어요. 앱이 HANA 함수로 직접 준비해야 해요."
  ],
  g: [
    ["관련 도구", [
      ["HANA View ST_SPATIAL_REFERENCE_SYSTEMS", "쓸 수 있는 ID 목록", ""],
      ["프로그램 ABAP_DOCU_SHOW_SPATIAL_REF_SYS", "지금 시스템의 Spatial Reference System 보기", ""],
      ["CL_DD_DATATYPE->GET_SPATIAL_REFERENCE_SYSTEMS", "ID 목록 읽기(Native SQL)", ""],
      ["AS_GEO_JSON", "GEOM_EWKB를 JSON으로 변환(ABAP SQL)", "AS_GEO_JSON( location )"]
    ], ["도구", "하는 일", "예"]]
  ],
  n: [
    "GEOM_EWKB 열은 ABAP SQL 스트리밍·로케이터의 BLOB으로 지원되지 않아요. 먼저 AS_GEO_JSON으로 JSON으로 바꿔요.",
    "NOT NULL(초기값 플래그)을 줄 수 없고, Key·Index 필드도 될 수 없어요."
  ]
},
"DDIC: Obsolete Built-in 타입 (DF16_SCL, PREC, VARC)": {
  src: [],
  g: [
    ["타입", [
      ["DF16_SCL, DF34_SCL", "스케일 있는 10진 부동 소수 대체 타입. 바로 뒤 INT2 스케일 열 필요. 쓰지 않아요", "DECFLOAT16/34"],
      ["PREC", "INT2처럼 동작. 길이 2는 화면 필드에서만 의미(두 자리 양수). Sign을 못 정해요", "INT2"],
      ["VARC", "옛 가변 글자. 새로 정의 불가. ABAP SQL에서 STRING·LCHR와 같은 제한", "SSTRING, STRING"]
    ], ["타입", "내용", "대신"]]
  ],
  n: ["이 타입들은 RAP BO 엔티티에서 쓸 수 없어요."]
},
"DDIC: Generic 타입 (any, numeric)": {
  src: [],
  g: [
    ["Generic 타입", [
      ["any", "INT1, INT2, INT4, INT8, DEC, CURR, QUAN, DECFLOAT16, DECFLOAT34, FLTP, CHAR, NUMC, STRING, SSTRING, RAW, RAWSTRING, DATS, TIMS, CUKY, UNIT, CLNT", "Analytical Scalar Function에서만"],
      ["numeric", "INT1, INT2, INT4, INT8, DEC, DECFLOAT16, DECFLOAT34", "p1 : numeric"]
    ], ["타입", "포함하는 Built-in 타입", "예"]]
  ],
  n: [
    "any는 SQL 기반 Scalar Function에서는 못 써요.",
    "ABAP 프로그램의 Generic 타입(any, data, clike ...)과는 다른 것이에요."
  ]
},
"DDIC: Built-in 함수 (SQL·특수 함수)": {
  src: ["abensql_functions.htm", "abensql_functions_numeric.htm", "abensql_functions_string.htm", "abensql_functions_null.htm", "abensql_functions_uuid.htm", "abenddic_special_functions.htm", "abenddic_conversion_functions.htm", "abenddic_date_time_functions.htm"],
  p: [
    "SQL 함수는 SQL에서 일반적으로 쓰는 함수이고, 특수 함수는 모든 DB에 기본으로 있지 않은 SAP 전용 함수예요. 피연산자와 타입 규칙은 ABAP SQL·CDS 문서에 있어요.",
    "ABAP SQL 엔진이 직접 계산할 수 있는 함수(표에 'ABAP SQL 엔진'으로 표시)가 있어요. 그 밖의 SQL 식을 쓰면 테이블 버퍼를 건너뛰고, FROM @itab의 인터널 테이블을 DB로 보내야 해요(문장당 하나만).",
    "SQL 함수 DIV, MOD는 ABAP 연산자 DIV, MOD와 부호 규칙이 달라요. SQL DIV는 절댓값으로 나눈 뒤 부호를 붙이고, MOD는 음수가 될 수 있어요(DIV × expr2 + MOD = expr1). ABAP MOD는 항상 0 이상이에요."
  ],
  g: [
    ["숫자·NULL·UUID 함수", [
      ["ABS, CEIL, FLOOR, DIV, MOD", "절댓값, 올림, 내림, 정수 나눗셈, 나머지. CDS·ABAP SQL·SQL 엔진 모두", "DIV( seatsocc, 10 )"],
      ["DIVISION, ROUND", "소수 자리 지정 나눗셈, 반올림. SQL 엔진은 안 돼요", "ROUND( price, 0 )"],
      ["COALESCE", "목록에서 NULL이 아닌 첫 값", "COALESCE( a, b )"],
      ["UUID( )", "UUID 생성. ABAP SQL만", ""]
    ], ["함수", "하는 일", "예"]],
    ["문자열 함수 (CDS·ABAP SQL 공통)", [
      ["CONCAT, CONCAT_WITH_SPACE", "이어 붙이기(공백 개수 지정)", "CONCAT_WITH_SPACE( a, b, 1 )"],
      ["LEFT, RIGHT, SUBSTRING, LENGTH", "앞·뒤·중간 잘라내기, 길이", "SUBSTRING( name, 1, 3 )"],
      ["LOWER, UPPER", "소문자·대문자", ""],
      ["INSTR", "처음 나오는 위치(SQL 엔진 불가)", ""],
      ["LPAD, RPAD, LTRIM, RTRIM, REPLACE", "채우기, 자르기, 바꾸기(SQL 엔진 불가)", ""]
    ], ["함수", "하는 일", "예"]],
    ["문자열 함수 (ABAP SQL만, 일부 View Entity)", [
      ["INITCAP", "단어 첫 글자만 대문자", ""],
      ["LOCATE", "시작 위치·몇 번째 지정 검색", ""],
      ["LIKE_REGEXPR, LOCATE_REGEXPR, LOCATE_REGEXPR_AFTER", "PCRE 검사·위치", ""],
      ["OCCURRENCES_REGEXPR, SUBSTRING_REGEXPR", "PCRE 개수·부분 문자열", ""],
      ["REPLACE_REGEXPR", "PCRE 바꾸기(View Entity와 ABAP SQL)", ""]
    ], ["함수", "하는 일", "예"]],
    ["변환 함수", [
      ["BINTOHEX, HEXTOBIN", "RAW ↔ CHAR(NUMC)", ""],
      ["CURRENCY_CONVERSION, UNIT_CONVERSION", "통화·단위 변환", ""],
      ["TO_BLOB, TO_CLOB, AS_GEO_JSON", "RAW → RAWSTRING, SSTRING → STRING, GEOM_EWKB → JSON (ABAP SQL만)", ""],
      ["FLTP_TO_DEC", "FLTP → packed (CDS만)", ""],
      ["DECIMAL_SHIFT", "통화에 맞춰 소수점 이동 (DDIC-based View만)", ""],
      ["CURR_TO_DECFLOAT_AMOUNT, GET_NUMERIC_VALUE", "금액·수량 → DECFLOAT34 (View Entity만)", ""]
    ], ["함수", "하는 일", "예"]],
    ["날짜·시간 함수", [
      ["DATS_ADD_DAYS, DATS_ADD_MONTHS, DATS_DAYS_BETWEEN, DATS_IS_VALID", "DATS 날짜 계산·검사", "DATS_ADD_DAYS( fldate, 7, 'INITIAL' )"],
      ["DATN_ADD_DAYS, DATN_ADD_MONTHS, DATN_DAYS_BETWEEN", "DATN 날짜 계산", ""],
      ["DATS_TO_DATN, DATS_FROM_DATN, TIMS_TO_TIMN, TIMS_FROM_TIMN, TIMS_IS_VALID", "글자형 ↔ DB 날짜·시각 변환, 검사", ""],
      ["TSTMP_... (ADD_SECONDS, SECONDS_BETWEEN, TO_DATS, TO_TIMS, TO_DST, IS_VALID, CURRENT_UTCTIMESTAMP), DATS_TIMS_TO_TSTMP", "packed 타임스탬프 계산·변환", ""],
      ["UTCL_CURRENT, UTCL_ADD_SECONDS, UTCL_SECONDS_BETWEEN, TSTMPL_TO_UTCL, TSTMPL_FROM_UTCL", "UTCLONG 타임스탬프", ""],
      ["ABAP_SYSTEM_TIMEZONE, ABAP_USER_TIMEZONE", "시스템·사용자 시간대", ""],
      ["ADD_DAYS, ADD_MONTHS, DAYS_BETWEEN, EXTRACT_YEAR ~ EXTRACT_SECOND, DAYNAME, MONTHNAME, WEEKDAY, IS_VALID", "일반 날짜 함수 (ABAP SQL만)", "EXTRACT_YEAR( fldate )"]
    ], ["함수", "하는 일", "예"]]
  ],
  n: [
    "자세한 파라미터(예: DATS_ADD_DAYS의 오류 처리 인수)는 ABAP SQL·CDS 쪽 함수 문서를 봐요.",
    "ABAP 문장에서 쓰는 내장 함수(substring( ), round( ) ...)와 다른 것이에요. 이것들은 DB에서 실행되는 SQL 함수예요."
  ],
  chk: ["표에 적은 사용 가능 위치(CDS DDIC-based View / View Entity / ABAP SQL)는 원문 표를 요약했어요. 함수별 정확한 인수 목록은 b4(ABAP SQL)·CDS 묶음 원문에서 확인해요."]
},
"DDIC: Predefined 타입 (ABAP_BOOLEAN 등)": {
  src: [],
  g: [
    ["Built-in 타입과 같은 이름의 Data Element", [
      ["INT1, INT2, INT4", "정수 Data Element", "TYPE int2"],
      ["D16N, D34N", "DECFLOAT16, DECFLOAT34", "TYPE d34n"],
      ["DATN, TIMN", "DB 날짜·시각", "TYPE datn"],
      ["UTCL", "UTCLONG", "TYPE utcl"],
      ["GEOM_EWKB, GGM1", "GEOM_EWKB", ""],
      ["(INT8 없음)", "ABAP Built-in 타입 int8이 이미 있어서 Data Element가 없어요", "TYPE int8"]
    ], ["Data Element", "Built-in 타입", "예"]],
    ["참·거짓", [
      ["ABAP_BOOLEAN", "CHAR 1 Data Element. 새 프로그램은 이것을 써요", "TYPE abap_boolean"],
      ["abap_true / abap_false", "Type Pool ABAP의 상수 'X' / 초기값", ""],
      ["abap_bool", "Type Pool ABAP의 타입. Type Pool 전체를 불러와야 해서 덜 권해요", ""],
      ["abap_undefined", "'-'. 예외적인 경우 말고는 쓰지 않아요", ""]
    ], ["타입·상수", "내용", "예"]],
    ["문장·파라미터용 타입", [
      ["MATCH_RESULT(_TAB), SUBMATCH_RESULT(_TAB), REPL_RESULT(_TAB)", "FIND, REPLACE의 RESULTS", ""],
      ["ABAP_SORTORDER_TAB", "SORT itab의 동적 정렬 순서", "SORT lt BY (lt_order)"],
      ["abap_parmbind_tab, abap_excbind_tab", "동적 CALL METHOD 파라미터 표", ""],
      ["abap_func_parmbind_tab, abap_func_excbind_tab", "동적 CALL FUNCTION 파라미터 표", ""]
    ], ["타입", "쓰는 곳", "예"]]
  ],
  n: ["ABAP에는 참·거짓 Built-in 타입이 없어요. 초기값이 아니면 참, 초기값이면 거짓으로 보는 1글자 필드를 써요. 조건 결과를 담을 때는 [[xsdbool( ), boolc( )]]를 써요."]
}
});
