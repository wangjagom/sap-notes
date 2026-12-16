// ===== 원본 전체 묶음 1: 내부 데이터 처리 (4) 날짜·시간·타임스탬프, 열거형 =====
D.push(
["날짜·시간·시간대 기본","abendate_time_oview.htm","dt",0,"ABAP에서 날짜(d)와 시각(t)은 그 지역의 현지 날짜·시각이고, 타임스탬프는 세계 표준시(UTC) 기준이에요. 둘 사이는 시간대 규칙(서머타임 포함)으로 바꿔요.","\" UTC 타임스탬프 → 사용자 시간대의 날짜·시각\nCONVERT UTCLONG utclong_current( )\n        TIME ZONE sy-zonlo\n        INTO DATE DATA(gv_date)\n             TIME DATA(gv_time).",""],
["날짜·시각 필드 계산 (d, t)","abenchar_date_time_fields_numlike.htm","dt",0,"d 필드는 숫자 자리에서 0001-01-01부터의 날짜 수, t 필드는 자정부터의 초 수로 바뀌어요. 그래서 더하기·빼기로 며칠 뒤, 몇 초 뒤, 두 날짜 사이 일수를 바로 계산할 수 있어요.","DATA(gv_date) = sy-datum.\ngv_date = gv_date + 30.                  \" 30일 뒤\nDATA(gv_days) = gv_date - sy-datum.      \" 30\n\n\" 지난달 마지막 날\ngv_date = sy-datum.\ngv_date+6(2) = '01'.\ngv_date = gv_date - 1.",""],
["날짜·시각 시스템 필드 (sy-datum, sy-uzeit, sy-datlo ...)","abentime_system_fields.htm","dt",0,"오늘 날짜, 지금 시각, 사용자 시간대 같은 값이 들어 있는 시스템 필드예요. 시스템 기준(sy-datum, sy-uzeit)과 사용자 기준(sy-datlo, sy-timlo)이 따로 있어요.","WRITE: / sy-datum, sy-uzeit.   \" 시스템 날짜·시각\nWRITE: / sy-datlo, sy-timlo,   \" 사용자 날짜·시각\n         sy-zonlo.             \" 사용자 시간대",""],
["utclong (타임스탬프 타입)","abenutclong.htm","dt",0,"100나노초까지 담는 내장 타임스탬프 타입이에요. 값은 항상 UTC 기준이고, 7.54부터 쓸 수 있어요. 새 코드에서는 p 타입 타임스탬프(TIMESTAMP, TIMESTAMPL) 대신 이 타입을 권장해요.","DATA(gv_now) = utclong_current( ).\nDATA(gv_later) = utclong_add( val = gv_now hours = 2 ).\nIF gv_later > gv_now.\n  WRITE / |{ gv_later TIMEZONE = sy-zonlo }|.\nENDIF.",""],
["utclong_add( )","abenutclong_add.htm","dt",0,"utclong 타임스탬프에 일, 시, 분, 초를 더하거나 빼요. 빼려면 음수를 넣어요.","DATA(gv_ts) = utclong_add( val = utclong_current( )\n                           days = 1\n                           hours = -3 ).",""],
["utclong_diff( )","abenutclong_diff.htm","dt",0,"두 utclong 타임스탬프의 차이를 초 단위(decfloat34, 소수 7자리)로 돌려줘요.","DATA(gv_sec) = utclong_diff( high = gv_end low = gv_start ).\nDATA(gv_min) = trunc( gv_sec / 60 ).",""],
["CONVERT INTO UTCLONG","abapconvert_date_utclong.htm","dt",0,"현지 날짜·시각을 시간대 규칙에 따라 utclong 타임스탬프로 바꿔요. CONVERT UTCLONG의 반대 방향이에요.","CONVERT DATE sy-datlo\n        TIME sy-timlo\n        TIME ZONE sy-zonlo\n        INTO UTCLONG DATA(gv_ts).",""],
["CL_ABAP_UTCLONG","abentimestamp_system_class.htm","dt",0,"utclong 타임스탬프를 다루는 시스템 클래스예요. 차이를 일·시·분·초로 나눠 받거나(DIFF), 글자에서 타임스탬프를 읽어요(READ).","cl_abap_utclong=>diff( EXPORTING high = gv_end\n                                 low  = gv_start\n                       IMPORTING days    = DATA(gv_d)\n                                 hours   = DATA(gv_h)\n                                 minutes = DATA(gv_m)\n                                 seconds = DATA(gv_s) ).",""],
["p 타입 타임스탬프 (TIMESTAMP, TIMESTAMPL)","abentime_stamps_packed.htm","dt",0,"예전부터 쓰던 타임스탬프 형식이에요. p 숫자 안에 yyyymmddhhmmss(짧은 형식)나 yyyymmddhhmmss.sssssss(긴 형식)로 들어 있어요. 숫자처럼 더하면 안 되고 전용 문장과 CL_ABAP_TSTMP로 다뤄요.","DATA gv_ts TYPE timestampl.\nGET TIME STAMP FIELD gv_ts.\n\n\" 1시간 전 (직접 빼지 말고 클래스로)\nDATA(gv_before) = cl_abap_tstmp=>subtractsecs( tstmp = gv_ts\n                                               secs  = 3600 ).",""],
["CONVERT INTO TIME STAMP","abapconvert_date_time-stamp.htm","dt",0,"현지 날짜·시각을 시간대 규칙에 따라 p 타입 타임스탬프(TIMESTAMP, TIMESTAMPL)로 바꿔요. CONVERT TIME STAMP의 반대 방향이에요.","DATA gv_ts TYPE timestamp.\nCONVERT DATE sy-datlo TIME sy-timlo\n        INTO TIME STAMP gv_ts TIME ZONE sy-zonlo.\nIF sy-subrc <> 0.\n  \" 4, 8, 12 처리\nENDIF.",""],
["CL_ABAP_TSTMP","abencl_abap_tstmp.htm","dt",0,"p 타입 타임스탬프에 초를 더하고 빼고, 차이를 구하고, 짧은·긴 형식이나 utclong과 서로 바꾸는 시스템 클래스예요.","DATA(gv_diff) = cl_abap_tstmp=>subtract( tstmp1 = gv_end\n                                         tstmp2 = gv_start ).   \" 초\nDATA(gv_utc)  = cl_abap_tstmp=>tstmp2utclong( gv_ts ).",""],
["열거형 사용 (enum)","abenenumerated_types_usage.htm","d",0,"정해진 값만 담을 수 있는 열거형 타입과 그 변수·상수를 쓰는 규칙이에요. 메서드 파라미터에 허용된 값만 넘기게 할 때 많이 써요.","TYPES: BEGIN OF ENUM ty_size,\n         size_s,\n         size_m,\n         size_l,\n       END OF ENUM ty_size.\n\nDATA gv_size TYPE ty_size VALUE size_m.\nIF gv_size = size_l.\nENDIF.\nDATA(gv_num) = CONV i( gv_size ).   \" 1 (기본 타입 값)",""]
);

Object.assign(DETAIL, {
"날짜·시간·시간대 기본": {
  lvl: "기본", pre: [],
  p: ["날짜는 그레고리력 기준이고 '현재 시간대의 현지 날짜'로 봐요. 시각은 24시간제로 저장하고, 역시 현지 시각으로 봐요. 타임스탬프는 날짜와 시각을 합친 값이고 UTC 기준이에요.", "시스템에는 시간대가 두 개 있어요. 시스템 시간대는 클라이언트마다 정해져 있고(TTZCU 테이블의 TZONESYS), 실행 중에는 못 바꿔요. 사용자 시간대는 SU01의 기본값(Defaults) 탭에서 사용자마다 정하고, sy-zonlo에 들어 있어요. 바꾸면 다시 로그온해야 적용돼요.", "시간대와 서머타임 규칙은 TTZ로 시작하는 테이블(TTZZ, TTZR, TTZD, TTZDF, TTZDV)에 있고 트랜잭션 STZBD로 관리해요."],
  g: [
    ["현지 시각 ↔ UTC를 바꾸는 곳", [
      ["CONVERT UTCLONG / CONVERT INTO UTCLONG", "utclong 타임스탬프 ↔ 현지 날짜·시각이에요.", ""],
      ["CONVERT TIME STAMP / CONVERT INTO TIME STAMP", "p 타임스탬프 ↔ 현지 날짜·시각이에요.", ""],
      ["문자열 템플릿 TIMEZONE = tz", "출력할 때만 현지 시각으로 바꿔 보여 줘요.", "|{ gv_ts TIMEZONE = sy-zonlo }|"],
      ["WRITE ... TIME ZONE tz", "클래식 리스트 출력에서 바꿔 보여 줘요.", ""]
    ], ["문장", "하는 일", "예"]]
  ],
  n: [
    "서머타임이 시작될 때는 존재하지 않는 현지 시각 구간이 생겨요. 이 시각을 타임스탬프로 바꾸려 하면 잘못된 값으로 처리돼요.",
    "서머타임이 끝날 때는 같은 현지 시각이 두 번 지나가요. 따로 정하지 않으면 서머타임 쪽 시각으로 봐요.",
    "CONVERT TIME STAMP에 시간대를 빈 값으로 주면 시스템 시간대가 아니라 UTC로 바꿔요.",
    "시스템 시간대는 함수 모듈 GET_SYSTEM_TIMEZONE으로 읽어요."
  ],
  src: [
    "abentime_zone_rules.htm",
    "abensystem_user_time_zones.htm",
    "abendate_time_processing.htm"
  ]
},
"날짜·시각 필드 계산 (d, t)": {
  lvl: "기본", pre: [],
  g: [
    ["숫자로 다루기", [
      ["d → 숫자", "0001-01-01부터 며칠째인지예요.", "gv_d + 7  \" 일주일 뒤"],
      ["d - d", "두 날짜 사이 일수예요.", "gv_end - gv_start"],
      ["t → 숫자", "자정부터 몇 초째인지예요.", "gv_t + 3600  \" 1시간 뒤"],
      ["숫자 → t", "86400으로 나눈 나머지만 써요. 그래서 항상 올바른 시각이 돼요(자정을 넘기면 다시 0시부터).", "gv_t = 90000.  \" 010000"],
      ["요일 구하기", "( 5 + 날짜 MOD 7 ) MOD 7 + 1 이면 1=월요일 ~ 7=일요일이에요.", ""]
    ], ["다루는 법", "결과", "예"]],
    ["글자로 다루기", [
      ["lv_d+0(4) / lv_d+4(2) / lv_d+6(2)", "연 / 월 / 일이에요.", "gv_d+6(2) = '01'.  \" 그달 1일"],
      ["substring( val = lv_d off = 4 len = 2 )", "함수로 잘라도 돼요.", ""],
      ["lv_t+0(2) / +2(2) / +4(2)", "시 / 분 / 초예요.", ""]
    ], ["다루는 법", "결과", "예"]],
    ["올바른 값", [
      ["d", "yyyymmdd: 연 0001~9999, 월 01~12, 일 01~31(달력에 있는 날)이에요.", ""],
      ["t", "hhmmss: 시 00~23, 분·초 00~59예요.", ""]
    ], ["타입", "올바른 값", "예"]]
  ],
  n: [
    "d, t 필드에는 아무 글자나 들어갈 수 있고 대부분의 대입에서 검사하지 않아요. 계산 전에 올바른 값인지 확인해요. 예: 숫자로 바꿀 때 잘못된 날짜는 0이 돼요.",
    "검사가 일어나는 곳은 EXACT( 손실 없는 대입 ), CONVERT INTO UTCLONG / TIME STAMP, 출력 서식(문자열 템플릿, WRITE), asXML·JSON 변환이에요.",
    "숫자를 d에 넣을 때 날짜로 되돌릴 수 없는 값이면 d가 초기값이 돼요.",
    "나머지 옵션과 주의는 [[날짜·시각 필드 계산 (d, t), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abencharacter_date_time.htm",
    "abenchar_date_time_fields_access.htm",
    "abenchar_date_time_fields_charlike.htm",
    "abenchar_date_time_fields_validity.htm"
  ]
},
"날짜·시각 시스템 필드 (sy-datum, sy-uzeit, sy-datlo ...)": {
  lvl: "기본", pre: ["GET TIME"],
  g: [
    ["시스템 필드", [
      ["sy-datum (d)", "시스템 날짜예요. GET TIME으로 새로 받을 수 있어요.", ""],
      ["sy-uzeit (t)", "시스템 시각이에요. GET TIME으로 새로 받을 수 있어요.", ""],
      ["sy-datlo (d)", "사용자 시간대의 날짜예요. GET TIME으로 새로 받을 수 있어요.", ""],
      ["sy-timlo (t)", "사용자 시간대의 시각이에요. GET TIME으로 새로 받을 수 있어요.", ""],
      ["sy-zonlo (c 6)", "사용자 시간대예요.", ""],
      ["sy-dayst (c 1)", "시스템 시간대가 지금 서머타임이면 X예요.", ""]
    ], ["필드", "내용", "예"]]
  ],
  n: [
    "이 값들은 프로그램 시작 때, 화면(다이나프로)이 뜰 때, 내부 세션이 바뀔 때 채워져요. 오래 도는 프로그램에서 지금 시각이 필요하면 [[GET TIME]]으로 다시 받아요.",
    "sy-zonlo가 비어 있으면 sy-datlo, sy-timlo는 sy-datum, sy-uzeit와 같아요.",
    "정확한 현재 시각이 필요하면 utclong_current( )나 GET TIME STAMP를 써요.",
    "나머지 옵션과 주의는 [[날짜·시각 시스템 필드 (sy-datum, sy-uzeit, sy-datlo ...), 세부]]에 모아 뒀어요."
  ]
},
"utclong (타임스탬프 타입)": {
  lvl: "심화", pre: [],
  g: [
    ["다루는 도구", [
      ["utclong_current( )", "지금 시각이에요.", ""],
      ["utclong_add( ) / utclong_diff( )", "더하기·빼기 / 차이예요.", ""],
      ["CONVERT UTCLONG / CONVERT INTO UTCLONG", "현지 날짜·시각과 서로 바꿔요.", ""],
      ["CL_ABAP_UTCLONG", "DIFF, READ 메서드와 MIN, MAX 속성이 있어요.", ""],
      ["CONV utclong( '2026-12-04 10:30:00' )", "글자에서 바로 만들어요.", ""]
    ], ["도구", "하는 일", "예"]],
    ["초기값", [
      ["비교·정렬", "어떤 실제 타임스탬프보다도 작아요.", ""],
      ["타임스탬프 함수 인수", "가장 작은 실제 타임스탬프(0001-01-01T00:00:00)처럼 다뤄요.", ""],
      ["CONVERT 문장", "결과도 초기값이에요.", ""],
      ["글자로 바꿀 때", "공백(빈 문자열)이 돼요.", ""]
    ], ["쓰는 곳", "다뤄지는 방식", "예"]]
  ],
  n: [
    "글자 타입 c, string으로만 바꿀 수 있어요. 숫자, d, t와는 직접 바꿀 수 없어요.",
    "잘못된 값이나 초기값을 쓰면 대개 CX_SY_CONVERSION_NO_DATE_TIME 예외가 나요.",
    "윤초는 없고, 하루는 항상 86400초예요.",
    "범위는 0001-01-01T00:00:00.0000000 ~ 9999-12-31T23:59:59.9999999예요."
  ],
  chk: [
    "'7.54부터'라는 도입 릴리스는 릴리스 뉴스 기준이에요. 원문 abennews-754를 확인해 봐요."
  ],
  src: [
    "abentime_stamps.htm",
    "abentimestamp_functions.htm",
    "abentimestamp_conversions.htm"
  ]
},
"utclong_add( )": {
  lvl: "심화", pre: [],
  g: [
    ["파라미터", [
      ["val = 타임스탬프", "기준 타임스탬프예요. 초기값이면 가장 작은 타임스탬프로 봐요.", ""],
      ["days = n", "더할 일수(i)예요.", ""],
      ["hours = n", "더할 시간(i)이에요.", ""],
      ["minutes = n", "더할 분(int8)이에요.", ""],
      ["seconds = n", "더할 초(decfloat34, 소수 7자리로 반올림)예요.", "seconds = '0.5'"]
    ], ["파라미터", "뜻", "예"]]
  ],
  n: [
    "days, hours, minutes, seconds 중 하나 이상은 꼭 넣어요. 음수를 넣으면 빼요(utclong_subtract는 없어요).",
    "연, 월 단위는 없어요. 한 달의 초 수가 정해져 있지 않아서예요.",
    "결과가 범위를 벗어나면 CX_SY_ARITHMETIC_OVERFLOW 예외가 나요. 결과는 절대 초기값이 아니에요."
  ]
},
"utclong_diff( )": {
  lvl: "심화", pre: [],
  g: [
    ["파라미터", [
      ["high = 타임스탬프2", "나중 시각이에요.", ""],
      ["low = 타임스탬프1", "이전 시각이에요.", ""]
    ], ["파라미터", "뜻", "예"]]
  ],
  n: [
    "결과는 high - low(초)예요. high가 더 이르면 음수예요.",
    "결과를 i 같은 정수 변수에 넣으면 소수가 반올림돼요. 버리려면 trunc( )를 써요.",
    "일·시·분·초로 나눠 받으려면 [[CL_ABAP_UTCLONG]]의 DIFF를 써요."
  ]
},
"CONVERT INTO UTCLONG": {
  lvl: "심화", pre: [],
  g: [
    ["옵션", [
      ["DATE dat", "현지 날짜(d)예요. 잘못된 값이면 CX_SY_CONVERSION_NO_DATE 예외예요.", ""],
      ["TIME tim", "현지 시각(t)이에요. 240000도 되고, 이때는 다음 날 000000이 돼요. 잘못된 값이면 CX_SY_CONVERSION_NO_TIME 예외예요.", ""],
      ["FRACTIONAL SECONDS fs", "소수 초(decfloat34, 0 ~ 0.9999999)예요.", ""],
      ["DAYLIGHT SAVING TIME dst", "X면 서머타임 시각, 공백이면 표준시로 봐요. 빼면 날짜·시각에 맞게 자동으로 정해요.", ""],
      ["TIME ZONE tz", "TTZZ 테이블의 시간대예요. 비어 있으면 시간 차이 없이 바꿔요.", "TIME ZONE sy-zonlo"],
      ["INTO UTCLONG ts", "결과 변수예요. DATA( )로 바로 선언할 수 있어요.", ""]
    ], ["옵션", "뜻", "예"]]
  ],
  n: [
    "시간대가 TTZZ에 없거나, 서머타임 표시가 실제와 맞지 않거나, 결과가 잘못된 타임스탬프면 CX_SY_CONVERSION_NO_DATE_TIME 예외가 나요.",
    "00000000/000000, 00010101/000000, 99991231/235959는 시간 차이 없이 바꿔요."
  ]
},
"CL_ABAP_UTCLONG": {
  lvl: "심화", pre: [],
  g: [
    ["구성 요소", [
      ["DIFF( high low )", "차이를 days, hours, minutes, seconds로 나눠 돌려줘요.", ""],
      ["READ( string ... )", "글자에서 타임스탬프를 읽어요.", ""],
      ["MIN / MAX", "utclong의 가장 작은 값 / 가장 큰 값이에요.", ""]
    ], ["구성 요소", "하는 일", "예"]]
  ],
  n: [
    "DIFF에 초기값을 넘기면 가장 작은 타임스탬프로 봐요."
  ]
},
"p 타입 타임스탬프 (TIMESTAMP, TIMESTAMPL)": {
  lvl: "심화", pre: ["utclong (타임스탬프 타입)"],
  g: [
    ["형식", [
      ["TIMESTAMP (p LENGTH 8)", "짧은 형식이에요. yyyymmddhhmmss, 초 단위예요.", "20261204103000"],
      ["TIMESTAMPL (p LENGTH 11 DECIMALS 7)", "긴 형식이에요. yyyymmddhhmmss.sssssss, 100나노초 단위예요.", "20261204103000.1234567"]
    ], ["타입", "형식", "예"]],
    ["타임스탬프로 알아보는 곳", [
      ["GET TIME STAMP FIELD", "지금 시각을 받아요.", ""],
      ["CONVERT TIME STAMP / CONVERT INTO TIME STAMP", "현지 날짜·시각과 서로 바꿔요.", ""],
      ["문자열 템플릿 TIMESTAMP =, TIMEZONE =", "타임스탬프 모양으로 찍어요.", "|{ gv_ts TIMESTAMP = ISO }|"],
      ["WRITE ... TIME ZONE", "리스트에 찍어요.", ""],
      ["CL_ABAP_TSTMP", "계산, 변환, 비교를 해요.", ""],
      ["도메인 XSDDATETIME_Z, XSDDATETIME_LONG_Z", "asXML, asJSON으로 직렬화할 때 타임스탬프로 바꿔요.", ""]
    ], ["문장", "하는 일", "예"]]
  ],
  n: [
    "그 밖의 자리에서는 그냥 p 숫자예요. 20161004130733 + 3600은 1시간 뒤가 아니라 20161004134333 같은 엉뚱한 값이 돼요. 계산은 CL_ABAP_TSTMP로 해요.",
    "같은 형식끼리 비교(>, <)는 돼요. 짧은 형식과 긴 형식을 바로 비교하는 것은 '고정 소수점 연산' 속성이 켜진 프로그램에서만 맞아요.",
    "긴 형식을 짧은 형식에 그냥 대입하면 반올림돼서 초가 60이 되는 잘못된 값이 생길 수 있어요. MOVE_TO_SHORT_TRUNC나 trunc( )로 버려요.",
    "나머지 옵션과 주의는 [[p 타입 타임스탬프 (TIMESTAMP, TIMESTAMPL), 세부]]에 모아 뒀어요."
  ]
},
"CONVERT INTO TIME STAMP": {
  lvl: "기본", pre: [],
  g: [
    ["옵션", [
      ["DATE dat", "현지 날짜(d)예요.", ""],
      ["TIME tim", "현지 시각(t)이에요. 빼면 000000이에요.", ""],
      ["DAYLIGHT SAVING TIME dst", "X면 서머타임, 공백이면 표준시로 봐요. 빼면 자동이에요.", ""],
      ["INTO TIME STAMP ts", "결과 변수(TIMESTAMP 또는 TIMESTAMPL)예요.", ""],
      ["TIME ZONE tz", "TTZZ의 시간대예요.", "TIME ZONE sy-zonlo"]
    ], ["옵션", "뜻", "예"]],
    ["sy-subrc", [
      ["0", "바꿨어요.", ""],
      ["4", "시간대가 비어 있어서 시간 차이 없이 바꿨어요.", ""],
      ["8", "시간대를 TTZZ에서 못 찾았어요. ts는 그대로예요.", ""],
      ["12", "날짜·시각·서머타임 표시가 잘못됐거나 결과가 없는 시각이에요. ts는 그대로예요.", ""]
    ], ["값", "뜻", "예"]]
  ],
  n: [
    "CONVERT INTO UTCLONG과 달리 예외 대신 sy-subrc로 알려 줘요.",
    "1582-10-05 ~ 10-14는 여기서는 잘못된 값이 아니라 10-15 ~ 10-24처럼 바뀌어요."
  ]
},
"CL_ABAP_TSTMP": {
  lvl: "심화", pre: [],
  g: [
    ["메서드", [
      ["ADD / SUBTRACTSECS", "초를 더하고 빼요. 잘못된 값이 생기지 않게 해요.", "cl_abap_tstmp=>add( tstmp = gv_ts secs = 60 )"],
      ["ADD_TO_SHORT / ADD_TO_SHORT_TRUNC", "더한 결과를 짧은 형식으로 줘요. 반올림 / 버림이에요.", ""],
      ["SUBTRACTSECS_TO_SHORT / ..._TRUNC", "뺀 결과를 짧은 형식으로 줘요.", ""],
      ["SUBTRACT / TD_SUBTRACT", "두 타임스탬프의 차이(초)를 구해요.", ""],
      ["MOVE_TO_SHORT / MOVE_TO_SHORT_TRUNC", "긴 형식 → 짧은 형식이에요. 반올림 / 버림이에요.", ""],
      ["MOVE / MOVE_TRUNC", "긴 형식 ↔ 짧은 형식을 바꿔요.", ""]
    ], ["메서드", "하는 일", "예"]]
  ],
  n: [
    "초 단위 정수 부분을 그대로 두려면 ..._TRUNC 메서드를 써요. 일반 메서드는 소수 초를 반올림해요.",
    "나머지 옵션과 주의는 [[CL_ABAP_TSTMP, 세부]]에 모아 뒀어요."
  ],
  chk: [
    "SUBTRACT 메서드의 파라미터 이름(tstmp1, tstmp2)은 클래스 문서 기준이에요. SE24나 ADT에서 확인해요."
  ]
},
"열거형 사용 (enum)": {
  lvl: "기본", pre: [],
  p: ["열거형은 TYPES BEGIN OF ENUM ... END OF ENUM으로 정의해요. 정의하면 열거형 상수(값 이름)도 함께 생겨요. CDS에서는 DEFINE TYPE ... ENUM으로 정의하고, ABAP에서는 같은 이름의 구조체 성분으로 상수를 써요.", "내부 값의 타입(기본 타입)은 기본이 i이고, 값은 0, 1, 2 ... 순서로 자동으로 정해져요. 다른 기본 타입이나 값을 직접 줄 수도 있어요. 값 하나는 꼭 초기값이어야 해요."],
  g: [
    ["정의", [
      ["TYPES BEGIN OF ENUM t.", "열거형 정의를 시작해요.", ""],
      ["TYPES BEGIN OF ENUM t STRUCTURE s.", "상수를 구조체 s의 성분으로 묶어요. s-값 이름으로 써서 이름 충돌을 피해요.", "s-size_m"],
      ["TYPES BEGIN OF ENUM t BASE TYPE bt.", "기본 타입을 i가 아닌 타입으로 정해요. 이때는 VALUE로 값을 직접 줘요.", ""],
      ["TYPES 값 [VALUE IS INITIAL | VALUE v].", "열거형 상수를 정해요.", ""]
    ], ["모양", "뜻", "예"]],
    ["쓰는 규칙", [
      ["대입", "같은 열거형 타입의 변수·상수끼리만 대입해요.", "gv_size = size_l."],
      ["비교", "같은 열거형 타입끼리 비교해요. 순서 비교(<, >)는 내부 값 순서예요.", ""],
      ["CONV 기본타입( 열거형 )", "내부 값을 꺼내요.", "CONV i( gv_size )"],
      ["CONV 열거형( 값 )", "내부 값으로 열거형 값을 만들어요. 없는 값이면 예외예요.", "CONV ty_size( 2 )"],
      ["c, string에 대입", "내부 값이 아니라 상수 이름이 들어가요. 확장 검사가 메시지를 내요(프라그마 ##types로 숨김).", "gv_text = gv_size.  \" SIZE_M"],
      ["CLEAR / IS INITIAL", "기본 타입의 초기값이 항상 올바른 열거형 값이라 CLEAR와 IS INITIAL을 쓸 수 있어요.", ""]
    ], ["쓰는 곳", "규칙", "예"]]
  ],
  n: [
    "열거형 변수는 기본 타입이 숫자여도 숫자 변수에 대입하거나 숫자와 비교할 수 없어요. 필요하면 CONV로 기본 타입 값을 꺼내요.",
    "비교할 때는 c, string으로 자동 변환되지 않아요. 글자와 비교하려면 CONV string( )으로 직접 바꿔요.",
    "열거형 변수에는 그 타입의 값만 들어가요. 시스템이 다른 값이 들어가지 않게 막아요.",
    "나머지 옵션과 주의는 [[열거형 사용 (enum), 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenconversion_enumerated.htm",
    "abenconv_constructor_enum.htm",
    "abenexact_constructor_enum.htm"
  ]
}
});
