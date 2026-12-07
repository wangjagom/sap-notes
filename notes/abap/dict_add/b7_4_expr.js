// ===== 원본 전체 묶음 7: ABAP CDS (4) View Entity 피연산자·식·함수·조건·경로 식 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["CDS: 피연산자 (리터럴, 필드, 열거 상수)","abencds_operands_v2.htm","cds",0,"View Entity의 기본 피연산자는 리터럴, 데이터 소스 필드, 열거 상수(EnumType.#Const), 파라미터($parameters.p), 세션 변수($session.v)예요. 리터럴은 타입 리터럴(abap.dats'20260101')과 타입 없는 리터럴('LH', 100) 두 가지예요.","define view entity ZI_FlightLit\n  as select from sflight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      abap.dats'20261231'          as YearEnd,\n      abap.dec'1.10'               as Factor,\n      abap.char'It''s'             as Txt,\n      'LH'                         as DefCarr,   // CHAR\n      '0001'                       as NumText,   // NUMC\n      100                          as Hundred,   // INT\n      ZT_FLIGHT_STATUS.#CANCELLED  as Cancelled\n}",""],
["CDS: 세션 변수 ($session)","abencds_session_variable_v2.htm","cds",0,"$session.이름으로 현재 사용자, 클라이언트, 언어, 날짜 같은 실행 환경 값을 읽어요. ABAP 시스템 필드와 비슷한 DB 전역 변수이고, ABAP SQL로 읽을 때 값이 채워져요.","define view entity ZI_MyBookings\n  as select from sbook\n{\n  key carrid,\n  key connid,\n  key fldate,\n  key bookid,\n      $session.user            as CurrentUser,\n      $session.system_language as Lang\n}\nwhere fldate >= $session.system_date",""],
["CDS: 산술식 (+ - * /)","abencds_arithmetic_expression_v2.htm","cds",0,"숫자 피연산자를 +, -, *, / 로 계산해요. 피연산자 앞 - 는 -1을 곱해요. 결과 타입은 피연산자 타입 조합으로 정해지고, 선택 목록에서는 AS 별칭이 필요해요.","define view entity ZI_FlightCalc\n  as select from sflight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      seatsmax - seatsocc                          as FreeSeats,\n      ( seatsocc * 100 ) / seatsmax                as OccPercentInt,\n      division( seatsocc * 100, seatsmax, 2 )      as OccPercent,\n      -seatsocc                                    as Negative\n}",""],
["CDS: 집계식 (SUM, COUNT, AVG ...)","abencds_aggregate_functions_v2.htm","cds",0,"여러 행에서 값 하나를 계산하는 집계 함수 MAX, MIN, AVG, SUM, COUNT예요. 집계식을 쓰면 나머지 요소를 모두 GROUP BY에 넣어야 하고, AVG는 결과 타입을 AS로 꼭 지정해요.","define view entity ZI_ConnStat\n  as select from sflight\n{\n  key carrid,\n  key connid,\n      count( * )                                 as Flights,\n      count( distinct planetype )                as PlaneTypes,\n      sum( seatsocc )                            as Occupied,\n      max( fldate )                              as LastFlight,\n      avg( seatsocc as abap.dec( 10, 2 ) )       as AvgOccupied\n}\ngroup by carrid, connid",""],
["CDS: CASE (View Entity)","abencds_case_expression_v2.htm","cds",0,"조건에 따라 다른 값을 돌려줘요. 단순 CASE는 피연산자 하나를 WHEN 값들과 비교하고, 복합(searched) CASE는 WHEN마다 조건을 평가해요. 맞는 것이 없고 ELSE도 없으면 NULL이에요.","define view entity ZI_FlightCase\n  as select from sflight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      case carrid\n        when 'LH' then 'Lufthansa'\n        when 'AA' then 'American'\n        else 'Other'\n      end                                   as CarrierName,\n      case\n        when seatsocc >= seatsmax then 'FULL'\n        when seatsocc = 0         then 'EMPTY'\n        else null\n      end                                   as SeatStatus\n}",""],
["CDS: CAST (View Entity)","abencds_cast_expression_v2.htm","cds",0,"CAST( operand AS dtype [PRESERVING TYPE] )로 값을 다른 타입으로 바꿔요. 대상은 DDIC Built-in 타입(abap.…), Data Element, CDS Simple Type이에요.","define view entity ZI_FlightCast\n  as select from sflight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      cast( seatsmax as abap.int8 )           as SeatsMax,\n      cast( price as abap.dec( 17, 2 ) )      as PriceDec,\n      cast( carrid as s_carr_id preserving type ) as CarrId,\n      cast( fldate as abap.char( 8 ) )        as DateText\n}",""],
["CDS: SQL 함수 (숫자·문자열·COALESCE)","abencds_sql_functions_v2.htm","cds",0,"View Entity에서 쓰는 내장 SQL 함수예요. 숫자 함수(ABS, CEIL, DIV, DIVISION, FLOOR, MOD, ROUND), 문자열 함수(CONCAT, SUBSTRING, REPLACE_REGEXPR 등), 그리고 NULL을 다른 값으로 바꾸는 COALESCE가 있어요.","define view entity ZI_ConnText\n  as select from spfli\n{\n  key carrid,\n  key connid,\n      concat_with_space( cityfrom, cityto, 1 )     as Route,\n      upper( cityfrom )                            as CityFromUp,\n      substring( cityfrom, 1, 3 )                  as CityShort,\n      lpad( connid, 6, '0' )                       as ConnPadded,\n      round( distance, 0 )                         as DistRounded,\n      mod( fltime, 60 )                            as Minutes,\n      coalesce( airpfrom, '???' )                  as AirportFrom\n}",""],
["CDS: 변환 함수 (FLTP_TO_DEC, UNIT_CONVERSION, CURRENCY_CONVERSION ...)","abencds_conv_func_unit_curr_v2.htm","cds",0,"CAST로 할 수 없는 특별한 변환 함수예요. 타입 변환(FLTP_TO_DEC, BINTOHEX, HEXTOBIN)과 단위·통화 변환(UNIT_CONVERSION, CURRENCY_CONVERSION), 금액 참조 정보 처리(GET_NUMERIC_VALUE, CURR_TO_DECFLOAT_AMOUNT)가 있어요.","define view entity ZI_FlightEur\n  with parameters\n    p_date : abap.dats\n  as select from sflight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      @Semantics.amount.currencyCode: 'Currency'\n      price,\n      currency                                    as Currency,\n      @Semantics.amount.currencyCode: 'EurCurrency'\n      currency_conversion(\n        amount             => price,\n        source_currency    => currency,\n        target_currency    => abap.cuky'EUR',\n        exchange_rate_date => $parameters.p_date,\n        error_handling     => 'SET_TO_NULL' )    as PriceEur,\n      abap.cuky'EUR'                              as EurCurrency\n}",""],
["CDS: 날짜·시각 함수 (DATS_, TSTMP_, UTCL_ ...)","abencds_date_time_functions_v2.htm","cds",0,"View Entity에서 날짜(DATS, DATN), 시각(TIMS), 타임스탬프(DEC 15/21, UTCLONG), 시간대를 다루는 내장 함수예요. 더하기·차이·검증·형식 변환 함수가 있어요.","define view entity ZI_FlightDates\n  as select from sflight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      dats_add_days( fldate, 7, 'NULL' )                  as OneWeekLater,\n      dats_add_months( fldate, 1, 'UNCHANGED' )           as NextMonth,\n      dats_days_between( fldate, $session.system_date )   as DaysSince,\n      dats_is_valid( fldate )                             as IsValid,\n      utcl_current()                                      as Now,\n      dats_tims_to_tstmp( fldate, abap.tims'120000',\n        abap_system_timezone( $session.client, 'NULL' ),\n        $session.client, 'NULL' )                         as NoonStamp\n}",""],
["CDS: $projection (식 재사용)","abencds_reusable_expression_v2.htm","cds",0,"$projection.요소이름으로 같은 선택 목록에서 앞서 정의한 식을 다시 써요. 선택 목록의 다른 식 안과 Association ON 조건에서 쓸 수 있어요.","define view entity ZI_FlightReuse\n  as select from sflight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      seatsmax - seatsocc                       as FreeSeats,\n      case when $projection.FreeSeats > 0\n           then 'Y' else 'N' end               as Bookable,\n      $projection.FreeSeats * 2                 as DoubleFree\n}",""],
["CDS: 조건 (cds_cond)","abencds_conditional_expression_v2.htm","cds",0,"View Entity의 WHERE, HAVING, ON, 필터, CASE WHEN에 쓰는 논리식이에요. 비교 연산자, BETWEEN, LIKE, IS NULL, IS INITIAL 관계식을 NOT, AND, OR와 괄호로 엮어요.","define view entity ZI_FlightCond\n  as select from sflight\n{\n  key carrid,\n  key connid,\n  key fldate,\n      price\n}\nwhere ( carrid = 'LH' or carrid like 'A%' )\n  and fldate between abap.dats'20260101' and abap.dats'20261231'\n  and planetype is not initial\n  and not price is null",""],
["CDS: 경로 식 (path_expr, 필터, 카디널리티, 조인 종류)","abencds_path_expression_v2.htm","cds",0,"Association 이름을 점(.)으로 이어 관계를 따라가는 식이에요. 각 Association 뒤 [ ]에 카디널리티, 조인 종류(INNER / LEFT OUTER), 필터 조건을 붙일 수 있어요.","define view entity ZI_CarrierFlights\n  as select from ZI_Carrier\n{\n  key carrid,\n      carrname,\n      // 필터 + to-one 카디널리티\n      _Connection[ 1: connid = '0400' ].cityfrom                as City0400,\n      // 조인 종류(마지막 Association에는 못 써요) + WHERE\n      _Connection[ inner where countryfr = 'DE' ]._Flight[ 1: fldate = abap.dats'20261224' ].price as XmasPrice\n}",""]
);

Object.assign(DETAIL, {
"CDS: 피연산자 (리터럴, 필드, 열거 상수)": {
  src: ["abencds_operands_and_expr_v2.htm", "abencds_literal_v2.htm", "abencds_typed_literal_v2.htm", "abencds_untyped_literal_v2.htm", "abencds_field_v2.htm", "abencds_expressions_v2.htm"],
  p: [
    "View Entity의 피연산자는 기본 피연산자(리터럴, 필드, 파라미터, 세션 변수, 열거 상수)와 식(산술식, 집계식, CASE, CAST, 내장 함수), 조건, 경로 식으로 나뉘어요.",
    "타입 리터럴 abap.타입'값'은 LCHR, LRAW, GEOM_EWKB, PREC, ACCP, DF16_SCL, DF34_SCL, VARC를 뺀 모든 DDIC Built-in 타입에 쓸 수 있어요. 길이·소수 자리는 값에서 정해지고 따로 쓰지 않아요. 타입을 분명히 하고 호환성 검사를 받을 수 있어서 타입 없는 리터럴보다 권장해요. View Entity와 Hierarchy에서 타입 없는 리터럴이 되는 모든 곳에 쓸 수 있지만, Association ON 조건에는 아직 쓸 수 없어요.",
    "타입 없는 문자 리터럴 '...'은 숫자로만 되어 있으면 NUMC, 아니면 CHAR이고 최대 1333자예요. 타입 없는 숫자 리터럴은 소수점이 없으면 값에 따라 INT1/INT2/INT4/INT8, 소수점이 있으면 FLTP예요. 0.5는 되지만 .5는 안 돼요. 부호가 붙은 리터럴은 산술식으로 취급돼요.",
    "필드는 [entity.]field 또는 [alias.]field로 써요. AS로 붙인 별칭은 쓸 수 없어요(Association ON 조건만 예외). 조인이 있으면 접두사가 꼭 필요해요.",
    "열거 상수는 EnumType.#EnumConstant 모양이고 타입은 ENUM이에요(→ [[CDS: DEFINE TYPE ... ENUM (Enumerated Type)]])."
  ],
  g: [
    ["타입 리터럴 종류", [
      ["정수", "abap.int1'…', abap.int2'…', abap.int4'…', abap.int8'…': 숫자열과 앞 부호. 빈 값 '' 불가, +0 불가(-0은 가능)", "abap.int4'42'"],
      ["소수", "abap.dec'…', abap.decfloat16'…' / abap.d16n'…', abap.decfloat34'…' / abap.d34n'…', abap.fltp'…'", "abap.dec'123.45'"],
      ["문자", "abap.char'…', abap.sstring'…', abap.string'…', abap.numc'…'", "abap.char'LH'"],
      ["바이트", "abap.raw'…', abap.rawstring'…'(16진수)", "abap.raw'AA'"],
      ["특별한 의미의 문자형", "abap.clnt'…', abap.lang'…', abap.cuky'…', abap.unit'…'", "abap.cuky'EUR'"],
      ["날짜·시각", "abap.dats'…', abap.tims'…', abap.datn'…', abap.timn'…', abap.utcl'…'", "abap.datn'20260101'"],
      ["금액·수량", "abap.curr'…', abap.quan'…'", "abap.curr'123.45'"]
    ], ["종류", "모양", "예"]],
    ["이스케이프", [
      ["작은따옴표", "'' 또는 \\' 로 써요", "'It''s'"],
      ["역슬래시", "\\\\ 로 써요", "'a\\\\b'"]
    ], ["문자", "규칙", "예"]]
  ],
  n: [
    "CDS 리터럴에는 리터럴 연산자(&)를 쓸 수 없어요.",
    "View Entity에서는 Domain 고정값을 직접 쓸 수 없어요. 다만 고정값이 있는 다른 CDS 엔티티의 요소를 가져올 수는 있어요.",
    "타입 없는 리터럴은 CHAR, NUMC, INT1, INT2, INT4, INT8, FLTP만 돼요. 다른 타입을 기대하는 자리에는 타입 리터럴이나 CAST를 써요(일부 날짜 함수는 예외로 리터럴을 받아요). 소수 리터럴을 팩 숫자로 바꾸려면 FLTP_TO_DEC를 써요."
  ]
},
"CDS: 세션 변수 ($session)": {
  src: ["abencds_session_var_builtin_v2.htm", "abencds_session_var_application_v2.htm"],
  p: [
    "모양은 $session.vname이에요. 대소문자는 $session.vname, $Session.Vname, $SESSION.VNAME 세 가지만 돼요.",
    "내장 세션 변수는 ABAP SQL로 뷰를 읽을 때 값이 정해지고 ABAP 프로그램에서 바꿀 수 없어요. 응용 세션 변수는 특정 응용을 위해 전용 시스템 프로그램이 특별한 시스템 클래스로 채워요."
  ],
  g: [
    ["내장 세션 변수", [
      ["user", "현재 사용자(sy-uname), CHAR", "$session.user"],
      ["client", "현재 클라이언트(sy-mandt), CLNT(3). USING CLIENT나 AMDP OPTIONS CDS SESSION CLIENT를 쓰면 그 값", "$session.client"],
      ["system_language", "텍스트 환경 언어(sy-langu), LANG(1)", "$session.system_language"],
      ["system_date", "시스템 날짜(sy-datum), DATS(8)", "$session.system_date"],
      ["user_timezone", "사용자 시간대(sy-zonlo), CHAR(6)", "$session.user_timezone"],
      ["user_date", "사용자 날짜(sy-datlo), DATS(8)", "$session.user_date"]
    ], ["vname", "값", "예"]],
    ["응용 세션 변수", [
      ["bs_instance_id", "현재 비즈니스 서비스 인스턴스 ID, SSTRING", ""],
      ["bs_zone_id", "현재 비즈니스 서비스 인스턴스의 Zone ID, SSTRING", ""]
    ], ["vname", "값", "예"]]
  ],
  n: [
    "ABAP SQL이 아닌 방법으로 뷰를 읽으면 세션 변수 값은 정의되지 않아요(SAP HANA는 예외).",
    "파라미터에 @Environment.systemField를 붙이면 ABAP SQL이 시스템 값을 자동으로 넘겨줘서, 보통은 세션 변수보다 이 방법이 더 좋아요. 이 어노테이션은 응용 세션 변수와는 관계없어요.",
    "현재 시스템 시각은 세션 변수로 읽을 수 없어요. 파라미터 + @Environment.systemField: #SYSTEM_TIME을 써요.",
    "응용 세션 변수를 쓰는 View Entity는 대체 객체(replacement object)로 쓸 수 있어야 해서 입력 파라미터가 없어야 해요. AMDP에서 쓸 수 없고, ADT Data Preview도 안 돼요. 응용 세션 변수는 View Entity에서만 지원하고, 응용 프로그램에서는 읽기만 해요.",
    "HANA 세션 변수 자체는 [[SAP HANA 세션 변수 (CLIENT, CDS_CLIENT ...)]]를 봐요."
  ]
},
"CDS: 산술식 (+ - * /)": {
  p: [
    "피연산자 타입은 INT1, INT2, INT4, INT8, DEC, DECFLOAT16, DECFLOAT34, FLTP, QUAN을 바탕으로 한 숫자형이어야 해요. 숫자 리터럴, 숫자 필드, 숫자 파라미터, 경로 식, 숫자를 돌려주는 내장 함수·스칼라 함수·CAST·CASE·집계식, 다른 산술식, $projection 재사용 식을 쓸 수 있어요. 괄호로 묶을 수 있어요.",
    "금액·수량 필드도 쓸 수 있고 결과가 '계산된 수량'이 될 수 있어요(→ [[CDS: 금액·수량 필드 (Amount, Quantity, Calculated Quantity)]])."
  ],
  g: [
    ["식 종류와 규칙", [
      ["DEC 피연산자가 있으면", "decimal 식. 각 연산 결과가 DEC 길이 31, 소수 14자리 범위 안이어야 하고, 넘을 수 있으면 문법 오류", ""],
      ["DECFLOAT16/34가 있으면", "decimal floating point 식", ""],
      ["FLTP가 있으면", "binary floating point 식. 모든 피연산자가 FLTP여야 해요", ""],
      ["CURR", "모든 피연산자가 CURR이고 소수 2자리일 때 + 와 - 만 돼요", "price + price"],
      ["/ 나누기", "오른쪽이 0이면 안 돼요. DEC끼리 나눌 때는 DIVISION 함수를 권해요", "division( a, b, 2 )"],
      ["NULL", "피연산자 중 하나가 NULL이면 식 전체가 NULL", ""]
    ], ["경우", "규칙", "예"]],
    ["쓸 수 있는 곳", [
      ["선택 목록 요소", "AS 별칭 필수", "seatsmax - seatsocc as Free"],
      ["다른 식의 피연산자", "집계식, 내장 함수, CAST, CASE", "sum( a * b )"],
      ["조건", "WHERE·HAVING의 비교, 복합 CASE의 왼쪽", "where seatsmax - seatsocc > 10"]
    ], ["위치", "규칙", "예"]]
  ],
  n: [
    "+, -, * 결과 타입은 피연산자 타입 조합 표로 정해져요(예: INT1+INT1 → INT4). 원하는 타입이 필요하면 CAST로 맞추고, FLTP를 팩 숫자로 바꿀 때는 FLTP_TO_DEC를 써요.",
    "ABAP SQL의 산술식은 [[SQL 산술식 (+ - * /)]]를 봐요."
  ],
  chk: ["+, -, * 결과 타입 표의 모든 칸은 옮기지 않았어요. 원문 abencds_arithmetic_expression_v2.htm 표를 확인해요."]
},
"CDS: 집계식 (SUM, COUNT, AVG ...)": {
  src: ["abencds_avg_as_v2.htm"],
  g: [
    ["집계 함수", [
      ["MAX( [ALL|DISTINCT] arg ) / MIN( ... )", "가장 큰 / 작은 값. 결과 타입은 arg 타입", "max( fldate )"],
      ["SUM( [ALL|DISTINCT] arg )", "합계. INT1/2/4/8, FLTP, DEC, CURR, QUAN, D16N, D34N. 결과 타입은 arg 타입", "sum( seatsocc )"],
      ["AVG( [ALL|DISTINCT] arg AS dtype )", "평균. AS dtype 필수. arg는 INT1/2/4/8, FLTP, DEC, CURR, QUAN, DECFLOAT16/34", "avg( price as abap.curr( 15, 2 ) )"],
      ["COUNT( DISTINCT arg )", "서로 다른 값의 수. INT4", "count( distinct carrid )"],
      ["COUNT(*)", "행 수. INT4, NULL이 되지 않아요", "count( * )"],
      ["ALL / DISTINCT", "ALL(기본)은 모든 행, DISTINCT는 서로 다른 값만 대상", ""]
    ], ["함수", "뜻", "예"]],
    ["AVG ... AS dtype", [
      ["abap.dec(len,dec) / abap.curr(len,dec) / abap.quan(len,dec)", "DEC, CURR, QUAN 결과", "abap.dec( 10, 2 )"],
      ["abap.decfloat16[(len,dec)] / abap.decfloat34[(len,dec)]", "decimal floating point 결과", ""],
      ["abap.fltp[(16,16)]", "FLTP 결과", ""],
      ["Simple Type, Data Element", "알맞은 타입이면 이름으로도 돼요", ""],
      ["값 범위 규칙", "arg가 정수면 DEC·QUAN dtype의 정수 자리가 INT1 3, INT2 5, INT4 10, INT8 19 이상. arg가 DEC·QUAN이면 정수·소수 자리 모두 같거나 커야 해요. DECFLOAT16이면 DECFLOAT16/34", ""]
    ], ["dtype", "뜻", "예"]]
  ],
  p: [
    "arg는 LCHR, LRAW, STRING, RAWSTRING, GEOM_EWKB를 뺀 모든 타입이 돼요. 리터럴, 필드, 파라미터, 세션 변수, 경로 식, CASE, CAST, 내장 함수, 산술식, $projection 재사용 식을 쓸 수 있어요.",
    "NULL 처리: arg가 NULL인 행은 무시해요(COUNT DISTINCT도 NULL을 세지 않아요). 모든 행이 NULL일 때만 결과가 NULL이에요."
  ],
  n: [
    "집계식을 쓰면 GROUP BY가 필요해요(→ [[CDS: WHERE, GROUP BY, HAVING (View Entity)]]). 결과 타입은 활성화할 때 정해져요.",
    "arg가 금액·수량·계산된 수량이면 결과에도 참조 어노테이션이 필요할 수 있어요.",
    "ABAP SQL에만 있는 집계 함수(MEDIAN 등)는 [[SQL 집계 함수 목록 (MEDIAN, STDDEV, STRING_AGG ...)]]를 봐요."
  ],
  chk: ["금액·수량 피연산자일 때 집계 함수별 결과 타입 표는 옮기지 않았어요(abencds_aggregate_functions_v2.htm)."]
},
"CDS: CASE (View Entity)": {
  src: ["abencds_simple_case_expression_v2.htm", "abencds_searched_case_expr_v2.htm"],
  p: [
    "단순 CASE: CASE operand WHEN operand1 THEN result1 [WHEN ...] [ELSE resultn | ELSE NULL] END. operand를 operand1, operand2 ...와 비교해서 처음 같은 것의 THEN 값을 돌려줘요.",
    "복합 CASE: CASE WHEN cds_cond1 THEN result1 [WHEN ...] [ELSE resultn | ELSE NULL] END. 조건을 차례로 평가해 처음 참인 것의 THEN 값을 돌려줘요.",
    "맞는 것이 없으면 ELSE resultn은 그 값, ELSE NULL이나 ELSE 생략은 NULL을 돌려줘요. 결과 타입은 활성화할 때 모든 THEN·ELSE 피연산자로 정해지고, 이들은 서로 호환돼야 해요. 선택 목록과 다른 식 안에 쓸 수 있어요."
  ],
  g: [
    ["피연산자 규칙", [
      ["단순 CASE의 operand·WHEN·THEN", "리터럴, 필드, 파라미터, 세션 변수, 산술식, 집계식, 다른 CASE, CAST, 내장 함수, 스칼라 함수, 경로 식, $projection, 열거 요소. LCHR, LRAW, STRING, RAWSTRING, GEOM_EWKB 안 돼요.", ""],
      ["복합 CASE 조건 연산자", "비교, BETWEEN, LIKE, IS NULL, IS INITIAL, NOT/AND/OR", ""],
      ["복합 CASE 왼쪽", "필드, 경로 식, 내장 함수, 스칼라 함수, CAST. 비교 연산자면 집계식·CASE·산술식·파라미터도, IS NULL이면 CASE·산술식·파라미터도", ""],
      ["복합 CASE 오른쪽", "필드, 리터럴, 파라미터, 세션 변수, CAST, $projection, 내장 함수, 스칼라 함수, 경로 식. 비교 연산자면 집계식·CASE·산술식도. LIKE면 문자 리터럴만", ""],
      ["경로 식", "Non-SQL 대상이 없고 to-one이어야 해요", ""],
      ["금액·수량 결과", "결과가 금액·수량·계산된 수량이면 참조 어노테이션이 필요해요", ""]
    ], ["대상", "규칙", "예"]]
  ],
  n: [
    "AND로 엮은 조건의 평가 순서는 정해져 있지 않아요. 0으로 나누기를 피하려면 CASE를 써요(→ [[CDS: 조건 (cds_cond)]]).",
    "열거 요소를 쓸 때의 특별 규칙은 [[CDS: DEFINE TYPE ... ENUM (Enumerated Type)]]을 봐요. ABAP SQL의 CASE는 [[CASE (SQL 식)]]를 봐요."
  ]
},
"CDS: CAST (View Entity)": {
  src: ["abencds_cast_expression_rules_v2.htm"],
  p: [
    "operand에는 리터럴, 파라미터, 세션 변수, 필드, 집계식, 경로 식, 내장 함수, 스칼라 함수, 산술식, CASE, 다른 CAST를 쓸 수 있어요.",
    "PRESERVING TYPE은 대상이 Data Element나 CDS Simple Type일 때만 쓸 수 있고, 이때 Built-in 타입·길이·소수 자리가 정확히 같아야 해요(의미 정보만 바꾸는 CAST). Built-in 타입이 대상이면 쓸 수 없어요.",
    "어떤 타입끼리 바꿀 수 있는지는 원본의 변환 표에 정해져 있어요. 기술적으로 같은 타입이면 내용이 그대로 옮겨져요."
  ],
  g: [
    ["주요 변환 규칙", [
      ["숫자 → 숫자", "INT1/2/4/8, DEC, QUAN, DECFLOAT16/34로 가능. CURR·FLTP 대상은 DECFLOAT 원본 빼고 가능. 범위를 넘으면 예외(ABAP에서 CX_SY_OPEN_SQL_DB). DEC·CURR·QUAN 대상은 남는 소수 자리를 반올림 없이 잘라요", "cast( seatsmax as abap.dec( 10, 0 ) )"],
      ["숫자 → 문자", "CHAR, SSTRING(INT1은 CLNT도). DECFLOAT 원본은 안 돼요. 수학 표기로 왼쪽 정렬, 대상 길이가 모든 값(부호·소수점 포함)을 담을 만큼이어야 해요", "cast( seatsocc as abap.char( 11 ) )"],
      ["CHAR·SSTRING → 문자형", "CHAR, SSTRING, NUMC, CLNT, LANG, DATS, TIMS, UNIT, CUKY, ACCP(Data Element로). 왼쪽 정렬, 짧으면 오른쪽을 잘라요(경고)", "cast( '20260101' as abap.dats )"],
      ["NUMC, DATS, TIMS, CLNT, LANG, UNIT, CUKY 원본", "원본 표의 정해진 대상으로만 가능해요", ""],
      ["FLTP 대상", "정확히 표현할 수 없는 값은 가장 가까운 수로 바뀌어요", ""]
    ], ["원본 → 대상", "규칙", "예"]]
  ],
  n: [
    "범위를 넘을 수 있다고 정적으로 알 수 있으면(DEC·CURR·QUAN 대상) 문법 경고가 나요.",
    "DEC를 문자로 바꿀 때 소수점 앞뒤의 불필요한 0이 남는지는 DB에 따라 달라요.",
    "CAST는 금액·수량 참조 정보를 다루지 않아요. ABAP SQL의 CAST는 [[CAST (SQL 식)]]를 봐요."
  ],
  chk: ["NUMC·DATS·TIMS·CLNT 등 원본 타입별 허용 대상 표 전체는 옮기지 않았어요(abencds_cast_expression_rules_v2.htm)."]
},
"CDS: SQL 함수 (숫자·문자열·COALESCE)": {
  src: ["abencds_builtin_functions_v2.htm", "abencds_sql_functions_numeric_v2.htm", "abencds_sql_functions_character_v2.htm", "abencds_coalesce_expression_v2.htm"],
  p: [
    "View Entity의 내장 함수는 SQL 함수(숫자, 문자열, COALESCE)와 특수 함수(변환, 날짜·시각)로 나뉘어요. 선택 목록과 식의 피연산자 자리에 쓸 수 있어요.",
    "인자 하나라도 NULL이면 결과는 NULL이에요(COALESCE 제외). 잘못된 값이나 결과 범위 초과는 예외를 일으켜요.",
    "인자로는 알맞은 타입의 리터럴, 세션 변수, 필드, 경로 식, 파라미터, $projection, 스칼라 함수, 다른 내장 함수, 산술식, 집계식, CAST, CASE를 쓸 수 있어요."
  ],
  g: [
    ["숫자 함수", [
      ["ABS(arg)", "절댓값. 정수, DEC, CURR, QUAN, DECFLOAT, FLTP → arg 타입", "abs( a )"],
      ["CEIL(arg) / FLOOR(arg)", "arg 이상의 가장 작은 정수 / 이하의 가장 큰 정수. DEC, DECFLOAT", "ceil( price )"],
      ["DIV(arg1, arg2)", "나눈 몫을 정수로. 절댓값으로 나눈 뒤 부호를 붙여요. 정수, DEC. 0으로 나누면 예외", "div( fltime, 60 )"],
      ["DIVISION(arg1, arg2, dec)", "나누고 dec 자리로 반올림. 결과 DEC(길이 31 이하)", "division( a, b, 2 )"],
      ["MOD(arg1, arg2)", "나머지(음수 가능). arg1 정수 INT1~8, arg2 INT1~4", "mod( fltime, 60 )"],
      ["ROUND(arg, pos)", "pos>0이면 소수 pos 자리로, 아니면 소수점 왼쪽 abs(pos)+1 자리에서 반올림. INT1/2/4 결과는 INT4", "round( price, 0 )"]
    ], ["함수", "뜻", "예"]],
    ["문자열 함수", [
      ["CONCAT(a1, a2)", "이어 붙이기(뒤 공백 무시, 최대 1333자)", "concat( carrid, connid )"],
      ["CONCAT_WITH_SPACE(a1, a2, spaces)", "사이에 공백 spaces개", "concat_with_space( a, b, 1 )"],
      ["INSTR(arg, sub)", "sub가 처음 나오는 위치(대소문자 구분), 없으면 0. INT4", "instr( cityfrom, 'BURG' )"],
      ["LEFT(arg, len) / RIGHT(arg, len)", "왼쪽 / 오른쪽 len자", "left( carrname, 3 )"],
      ["LENGTH(arg)", "뒤 공백을 뺀 글자 수. INT4", "length( carrname )"],
      ["LOWER(arg) / UPPER(arg)", "소문자 / 대문자(NUMC, DATS, TIMS 제외)", "upper( cityfrom )"],
      ["LPAD(arg, len, src) / RPAD(...)", "길이 len으로 맞추고 왼쪽 / 오른쪽을 src로 채워요", "lpad( connid, 6, '0' )"],
      ["LTRIM(arg, char) / RTRIM(arg, char)", "앞 / 뒤의 char 문자(와 뒤 공백) 지우기", "ltrim( connid, '0' )"],
      ["REPLACE(a1, a2, a3)", "a1 안의 a2를 모두 a3로(대소문자 구분)", "replace( cityfrom, ' ', '_' )"],
      ["REPLACE_REGEXPR(PCRE =>, VALUE =>, WITH =>, RESULT_LENGTH => [, OCCURRENCE =>][, CASE_SENSITIVE =>][, SINGLE_LINE =>][, MULTI_LINE =>][, UNGREEDY =>])", "PCRE 정규식 바꾸기. RESULT_LENGTH 1~1333 필수, OCCURRENCE 기본은 모두(ALL), CASE_SENSITIVE 기본 'true', 나머지 기본 'false'. 결과 SSTRING", "replace_regexpr( pcre => '\\\\s+', value => cityfrom, with => ' ', result_length => 40 )"],
      ["SUBSTRING(arg, pos, len)", "pos부터 len자", "substring( fldate, 1, 4 )"]
    ], ["함수", "뜻", "예"]],
    ["COALESCE(arg1, arg2)", [
      ["동작", "arg1이 NULL이 아니면 arg1, NULL이면 arg2. 둘 다 NULL이면 NULL", "coalesce( p.cityfrom, '-' )"],
      ["인자", "리터럴, 필드, 경로 식, 파라미터, $projection, 스칼라 함수, 다른 SQL 함수, 산술식, CAST. 위치 파라미터 2개 필수예요.", ""]
    ], ["항목", "규칙", "예"]]
  ],
  n: [
    "SQL 함수 DIV·MOD는 ABAP 연산자 DIV·MOD와 부호 처리가 달라요. SQL MOD는 음수가 나올 수 있어서 DIV 결과 × arg2 + MOD 결과 = arg1이 돼요. ABAP MOD는 양수만 돌려줘요.",
    "CURR·QUAN은 지금 앞에 마이너스 부호를 붙여 쓸 수 없어요(ABS(-curr) 불가).",
    "REPLACE_REGEXPR의 PCRE를 리터럴로 쓰면 역슬래시 하나를 \\\\\\\\(네 개)로 써야 해요. 확장 모드로 해석하지 않아요.",
    "결과 문자열 타입은 인자 중 SSTRING이 있으면 SSTRING, 아니면 CHAR예요. ABAP SQL 쪽은 [[SQL 숫자 함수 (ABS, CEIL, DIV, MOD, ROUND ...)]], [[SQL 문자열 함수 (CONCAT, SUBSTRING, REPLACE_REGEXPR ...)]]를 봐요."
  ]
},
"CDS: 변환 함수 (FLTP_TO_DEC, UNIT_CONVERSION, CURRENCY_CONVERSION ...)": {
  src: ["abencds_special_functions_v2.htm", "abencds_conversion_functions_v2.htm", "abencds_conv_func_types_v2.htm"],
  g: [
    ["타입 변환 함수", [
      ["FLTP_TO_DEC( arg AS dtype )", "FLTP 값을 팩 숫자로. dtype은 DEC, CURR, QUAN(Built-in, Data Element, Simple Type)", "fltp_to_dec( f as abap.dec( 15, 2 ) )"],
      ["BINTOHEX( arg )", "바이트열을 16진수 문자열로", "bintohex( raw_col )"],
      ["HEXTOBIN( arg )", "16진수 문자열을 바이트열로", "hextobin( char_col )"]
    ], ["함수", "뜻", "예"]],
    ["단위·통화 변환", [
      ["UNIT_CONVERSION( quantity =>, source_unit =>, target_unit => [, client =>][, error_handling =>] )", "수량 단위 변환. CUNI 거래·T006 계열 테이블(패키지 SZME)의 클라이언트별 규칙을 써요", "unit_conversion( quantity => q, source_unit => u, target_unit => abap.unit'KG' )"],
      ["CURRENCY_CONVERSION( amount =>, source_currency =>, target_currency =>, exchange_rate_date => [, exchange_rate_type =>][, client =>][, round =>][, decimal_shift =>][, decimal_shift_back =>][, error_handling =>] )", "통화 변환. 환율 유형 기본 'M'(TCURR-KURST), round 기본 'X'(상업 반올림, 아니면 잘라요)", "currency_conversion( amount => price, ... )"],
      ["error_handling", "'FAIL_ON_ERROR'(예외), 'SET_TO_NULL'(NULL), 'KEEP_UNCONVERTED'(원래 값)", "'SET_TO_NULL'"],
      ["round, decimal_shift, decimal_shift_back", "'true', 'false', 'X', ' ' 또는 #cdsboolean.true / #cdsboolean.false", ""],
      ["GET_NUMERIC_VALUE( arg )", "금액·수량 필드에서 참조 정보를 떼고 숫자만", "get_numeric_value( price )"],
      ["CURR_TO_DECFLOAT_AMOUNT( arg )", "CURR 금액 필드를 DECFLOAT34 금액 필드로", "curr_to_decfloat_amount( price )"]
    ], ["함수", "뜻", "예"]]
  ],
  p: [
    "이 함수들은 일반 CAST로 할 수 없는 특별한 변환을 해요. 인자가 NULL이면 결과도 NULL이에요.",
    "UNIT_CONVERSION, CURRENCY_CONVERSION은 키워드 파라미터(이름 => 값)로 부르고, 일부는 생략할 수 있어요. GET_NUMERIC_VALUE, CURR_TO_DECFLOAT_AMOUNT는 위치 파라미터 하나예요."
  ],
  n: [
    "DECIMAL_SHIFT 함수는 View Entity에서 지원하지 않아요.",
    "ABAP SQL 쪽은 [[UNIT_CONVERSION, CURRENCY_CONVERSION (SQL)]], [[SQL 타입 변환 함수 (BINTOHEX, HEXTOBIN, TO_CLOB, TO_BLOB, AS_GEO_JSON)]]을 봐요."
  ],
  chk: ["UNIT_CONVERSION·CURRENCY_CONVERSION 각 파라미터의 허용 타입·실제 값 종류 표는 요약만 했어요(abencds_conv_func_unit_curr_v2.htm)."]
},
"CDS: 날짜·시각 함수 (DATS_, TSTMP_, UTCL_ ...)": {
  src: ["abencds_date_functions_v2.htm", "abencds_time_functions_v2.htm", "abencds_timestamp_functions_v2.htm", "abencds_timezone_functions_v2.htm", "abencds_date_time_conversions_v2.htm"],
  p: [
    "모두 위치 파라미터로 부르고 생략할 수 있는 파라미터는 없어요(UTCL_CURRENT, TSTMP_CURRENT_UTCTIMESTAMP는 인자 없음). 실제 값으로 필드, 리터럴, 파라미터, 경로 식, 내장 함수, 스칼라 함수, 식, $projection을 쓸 수 있어요. on_error, on_initial, on_null에는 리터럴만 돼요.",
    "실제 값 하나라도 NULL이면 결과는 NULL이에요. 시간대 변환은 ABAP 시간대 규칙과 그 시스템 테이블을 써서, 테이블이 올바르게 채워져 있어야 해요."
  ],
  g: [
    ["날짜·시각 함수", [
      ["DATN_DAYS_BETWEEN(d1,d2) / DATN_ADD_DAYS(d,days) / DATN_ADD_MONTHS(d,months)", "DATN 날짜 차이·더하기", "datn_add_days( d, 1 )"],
      ["DATS_IS_VALID(date)", "유효한 DATS면 1, 아니면 0(INT4)", "dats_is_valid( fldate )"],
      ["DATS_DAYS_BETWEEN(d1,d2)", "두 DATS 사이 날 수", "dats_days_between( a, b )"],
      ["DATS_ADD_DAYS(date,days,on_error) / DATS_ADD_MONTHS(date,months,on_error)", "DATS에 날·달 더하기. on_error: 'FAIL', 'NULL', 'INITIAL', 'UNCHANGED'", "dats_add_days( fldate, 7, 'NULL' )"],
      ["TIMS_IS_VALID(time)", "유효한 TIMS(HHMMSS)면 1, 아니면(NULL 포함) 0", "tims_is_valid( t )"]
    ], ["함수", "뜻", "예"]],
    ["타임스탬프·시간대 함수", [
      ["UTCL_CURRENT() / UTCL_ADD_SECONDS(utcl,sec) / UTCL_SECONDS_BETWEEN(u1,u2)", "UTCLONG 현재 시각, 초 더하기, 초 차이", "utcl_current()"],
      ["TSTMP_IS_VALID(tstmp) / TSTMP_CURRENT_UTCTIMESTAMP()", "DEC 15 타임스탬프 검사, 현재 UTC 타임스탬프", ""],
      ["TSTMP_SECONDS_BETWEEN(t1,t2,on_error) / TSTMP_ADD_SECONDS(t,sec,on_error)", "DEC 15 타임스탬프 초 차이·더하기", ""],
      ["ABAP_SYSTEM_TIMEZONE(clnt,on_error) / ABAP_USER_TIMEZONE(user,clnt,on_error)", "시스템 / 사용자 시간대", "abap_user_timezone( $session.user, $session.client, 'NULL' )"]
    ], ["함수", "뜻", "예"]],
    ["날짜·시간 변환", [
      ["TSTMP_TO_DATS / TSTMP_TO_TIMS / TSTMP_TO_DST (tstmp,tzone,clnt,on_error)", "DEC 15 타임스탬프에서 시간대별 지역 날짜 / 시각 / 서머타임 표시", ""],
      ["DATS_TIMS_TO_TSTMP(date,time,tzone,clnt,on_error)", "지역 날짜·시각 → 타임스탬프", ""],
      ["TSTMPL_TO_UTCL(tstmpl,on_error,on_initial) / TSTMPL_FROM_UTCL(utcl,on_null)", "TIMESTAMPL(DEC 21,7) ↔ UTCLONG (시간대 계산 없음)", ""],
      ["DATS_TO_DATN(dats,on_error,on_initial) / DATS_FROM_DATN(datn,on_null)", "DATS ↔ DATN", ""],
      ["TIMS_TO_TIMN(tims,on_error) / TIMS_FROM_TIMN(timn,on_null)", "TIMS ↔ TIMN", ""],
      ["on_error / on_initial / on_null", "CHAR(10) 리터럴 'FAIL'(예외), 'NULL'(NULL), 'INITIAL'(초기값). 대소문자 구분, 잘못 쓰면 예외", "'NULL'"]
    ], ["함수", "뜻", "예"]]
  ],
  n: [
    "View Entity에서는 현재 시스템 시각을 직접 읽을 수 없어요. 입력 파라미터에 @Environment.systemField: #SYSTEM_TIME을 붙여 넘겨요.",
    "이 변환들은 ABAP의 CONVERT TIME STAMP 같은 기능을 DB로 옮긴 것이에요. 없는 변환은 AMDP·Native SQL에서 HANA 함수를 써요. ABAP SQL 쪽은 [[SQL 날짜·시각 함수 (DATS_, DATN_, EXTRACT_, ADD_DAYS ...)]]를 봐요."
  ]
},
"CDS: $projection (식 재사용)": {
  g: [
    ["규칙", [
      ["쓸 수 있는 곳", "선택 목록의 식 안, Association ON 조건", "$projection.FreeSeats * 2"],
      ["재사용할 수 있는 식", "필드, 리터럴, 산술식, CAST, 내장 함수, 스칼라 함수, CASE", ""],
      ["재사용할 수 없는 것", "파라미터, 세션 변수, 경로 식, 집계 함수를 담은 요소(오류)", ""],
      ["쓸 수 없는 곳", "WHERE, GROUP BY, HAVING, 필터 조건", ""],
      ["순환", "x가 z를, z가 y를, y가 x를 쓰는 식의 순환은 문법 오류", ""]
    ], ["대상", "규칙", "예"]]
  ],
  n: [
    "금액·수량 필드를 $projection으로 다시 쓰면 참조 정보가 사라지고 보통 숫자로 다뤄져요.",
    "Association ON 조건의 $projection 규칙은 [[CDS: ASSOCIATION (View Entity)]]를 봐요."
  ]
},
"CDS: 조건 (cds_cond)": {
  src: ["abencds_cond_expr_comp_v2.htm", "abencds_cond_expr_types_v2.htm", "abencds_cond_expr_betw_v2.htm", "abencds_cond_expr_like_v2.htm", "abencds_cond_expr_null_v2.htm", "abencds_cond_expr_initial_v2.htm", "abencds_cond_expr_operands_v2.htm"],
  g: [
    ["관계식", [
      ["lhs =, <>, <, >, <=, >= rhs", "비교. 비교할 수 있는 타입 조합은 원본 '비교 가능한 타입' 표(필드끼리, 파라미터, 리터럴, 금액·수량)에 있어요", "carrid = 'LH'"],
      ["lhs [NOT] BETWEEN rhs1 AND rhs2", "lhs >= rhs1 AND lhs <= rhs2 와 같아요", "fldate between $parameters.p_from and $parameters.p_to"],
      ["lhs [NOT] LIKE rhs [ESCAPE esc]", "패턴: % 는 아무 문자열(빈 것 포함), _ 는 아무 한 글자. 문자형만, rhs는 문자 리터럴만. ESCAPE는 길이 1 문자 리터럴(# 권장)", "cityfrom like 'NEW%'"],
      ["lhs IS [NOT] NULL", "NULL인지. STRING, RAWSTRING, GEOM_EWKB는 안 돼요", "p.carrid is null"],
      ["lhs IS [NOT] INITIAL", "타입 초기값인지. CLNT, DECFLOAT16/34, DF16_*, DF34_*, LCHR, STRING, RAW, RAWSTRING, DATN, TIMN, UTCL, GEOM_EWKB는 안 돼요", "planetype is not initial"]
    ], ["모양", "뜻", "예"]],
    ["피연산자 규칙이 있는 곳 (위치마다 달라요)", [
      ["WHERE / HAVING", "CDS: WHERE, GROUP BY, HAVING (View Entity) 참고", ""],
      ["JOIN ON / Association ON / to-parent ON", "CDS: JOIN, CDS: ASSOCIATION, CDS: COMPOSITION 참고", ""],
      ["경로 식 필터", "CDS: 경로 식 참고", ""],
      ["복합 CASE WHEN", "CDS: CASE (View Entity) 참고", ""]
    ], ["위치", "참고", "예"]]
  ],
  p: [
    "cds_cond는 관계식 하나, 또는 NOT, AND, OR와 괄호로 엮은 논리식이에요. NOT이 AND보다, AND가 OR보다 먼저 묶여요. 괄호로 바꿀 수 있어요.",
    "SQL에서는 AND로 엮은 두 식의 평가 순서가 정해져 있지 않아 DB마다 다를 수 있어요. 그래서 col1 <> 0 AND col2 / col1 > 1 도 예외가 날 수 있어요. 이런 경우 CASE를 써요."
  ],
  n: [
    "lhs가 NULL이면 CDS의 lhs LIKE '%'는 참이 아니에요. ABAP SQL에서는 참이에요(→ [[SQL 조건: LIKE ... ESCAPE]]).",
    "끝 공백을 찾으려고 와일드카드로 끝나는 패턴을 쓰지 마세요. 결과가 DB마다 달라요. ESCAPE 문자 뒤에 와일드카드나 ESCAPE 문자 자신이 아니면 문법 오류예요.",
    "IS INITIAL은 타입 초기값 검사용이고 IS NULL과 달라요. ABAP SQL 조건은 [[ABAP SQL: 조건 (sql_cond)]]를 봐요."
  ],
  chk: ["비교 가능한 타입 표(abencds_cond_expr_types_v2.htm)의 칸별 조합은 옮기지 않았어요."]
},
"CDS: 경로 식 (path_expr, 필터, 카디널리티, 조인 종류)": {
  src: ["abencds_path_expr_attr_v2.htm", "abencds_path_expr_card_v2.htm", "abencds_path_expr_jointype_v2.htm", "abencds_path_expression_filter_v2.htm"],
  p: [
    "모양: [source.]_assoc1[parameters][attributes][._assoc2[parameters][attributes] ...]. 첫 Association은 현재 뷰에서 정의했거나 데이터 소스(View Entity, Hierarchy)가 공개한 것이어야 해요. 다음 Association은 앞 Association 대상이 공개한 것이에요. 일반·to-child·to-parent Association을 섞을 수 있어요. Abstract Entity·Custom Entity에 정의된 Association은 쓸 수 없어요.",
    "대상에 입력 파라미터가 있으면 _assoc 뒤에 ( p : 값 )으로 넘겨요. 선택 목록에서 Association을 공개만 할 때는 넘길 수 없어요.",
    "속성 모양: [ [cardinality] [INNER | LEFT OUTER] [WHERE] [cds_cond] ]. 조인 종류를 쓰면 필터 앞에 WHERE를 꼭 쓰고, 안 쓰면 WHERE를 쓰지 않아요."
  ],
  g: [
    ["경로 식 쓰는 곳과 기본 조인", [
      ["선택 목록에서 Association 공개", "조인 없음", "_Carrier"],
      ["FROM 뒤 데이터 소스", "INNER JOIN", "from ZI_Conn._Carrier"],
      ["선택 목록의 .element", "LEFT OUTER JOIN", "_Carrier.carrname"],
      ["WHERE, HAVING, CASE WHEN 조건의 .element", "LEFT OUTER JOIN", ""],
      ["GROUP BY의 .element", "LEFT OUTER JOIN", ""],
      ["식·함수의 피연산자 .element", "LEFT OUTER JOIN", ""]
    ], ["위치", "조인", "예"]],
    ["속성", [
      ["카디널리티 (말로)", "[EXACT ONE | MANY | ONE] TO {EXACT ONE | MANY | ONE}: 대상만 써도 돼요. 끝에 콜론(:)", "[to one: fldate = ...]"],
      ["카디널리티 (숫자)", "1: (to-one) 또는 *: (to-many). 소스는 MANY", "[1: fldate = ...]"],
      ["INNER / LEFT OUTER", "이 구간의 조인 종류. 마지막 Association에는 쓸 수 없어서, Association 하나짜리 경로에는 못 써요", "[inner where ...]"],
      ["[WHERE] cds_cond (필터)", "조인 조건에 더해지는 조건. 왼쪽은 대상 필드, 오른쪽은 대상 필드·리터럴·파라미터·세션 변수·스칼라 함수·내장 함수. LIKE면 문자 리터럴만. 경로 식·다른 식은 안 돼요", "[ countryfr = 'DE' ]"]
    ], ["속성", "뜻", "예"]]
  ],
  n: [
    "카디널리티만 단독으로 [ ] 안에 쓸 수 없고 필터와 함께 써야 해요. to-one으로 지정하면 필터를 붙인 경로나 to-many 경로를 WHERE·HAVING에 써도 문법 오류가 나지 않지만, 실행할 때 정말 한 건인지 검사하지는 않아요.",
    "필터를 주지 않으면 Association의 기본 필터(WITH DEFAULT FILTER)가 쓰여요. View Entity는 여러 경로의 필터를 의미로 비교해서 같으면 조인을 한 번만 만들어요(성능에 좋아요).",
    "ADT의 DDL 편집기에서 생성된 SQL DDL 문을 보면 실제 조인 구성을 확인할 수 있어요. ABAP SQL의 경로 식은 [[SQL 경로 식 (\\_assoc)]]을 봐요."
  ]
}
});
