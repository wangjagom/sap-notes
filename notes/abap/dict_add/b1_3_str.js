// ===== 원본 전체 묶음 1: 내부 데이터 처리 (3) 문자열·바이트 처리 =====
D.push(
["문자열 템플릿 서식 옵션","abapcompute_string_format_options.htm","str",0,"문자열 템플릿 | | 안의 { 값 } 뒤에 붙여서 폭, 정렬, 대소문자, 부호, 소수 자리, 날짜·시각 모양 등을 정하는 옵션 18가지예요.","DATA(lv_line) = |{ lv_carrid WIDTH = 5 }{ lv_price DECIMALS = 2 NUMBER = USER }|.\nDATA(lv_date) = |{ sy-datum DATE = ISO }|.          \" 2026-12-04\nDATA(lv_no)   = |{ lv_matnr ALPHA = OUT }|.         \" 앞의 0 지우기\nDATA(lv_code) = |{ lv_id WIDTH = 8 ALIGN = RIGHT PAD = '0' }|.",""],
["문자열 처리 기본 (뒤 공백, 글자·바이트)","abenstring_processing_trail_blanks.htm","str",0,"c처럼 길이가 정해진 글자 타입은 대부분의 처리에서 뒤 공백이 지워지고, string은 공백을 그대로 지켜요. 글자 처리와 바이트 처리에 쓸 수 있는 타입도 정해져 있어요.","DATA gv_c TYPE c LENGTH 10 VALUE 'AB'.\nDATA gv_s TYPE string.\nDATA gv_t TYPE string.\n\ngv_s = gv_c && `|`.      \" `AB|` (c의 뒤 공백은 사라져요)\ngv_t = `AB   ` && `|`.   \" `AB   |` (string은 그대로)",""],
["줄바꿈·제어 문자 (\\n, CL_ABAP_CHAR_UTILITIES)","abenline_feed.htm","str",0,"줄바꿈(LF), 캐리지 리턴(CR), 탭 같은 제어 문자를 다루는 방법이에요. 문자열 템플릿의 \\n, \\r, \\t로 바로 만들 수 있어서 CL_ABAP_CHAR_UTILITIES 상수는 이제 거의 필요 없어요.","DATA(lv_text) = |1번 줄\\n2번 줄|.\nDATA(lv_csv)  = |LH\\t0400\\r\\n|.\n\n\" 줄바꿈을 공백으로 바꾸기\nlv_text = replace( val = lv_text sub = |\\n| with = ` ` occ = 0 ).",""],
["&&= (연결 대입)","abencalculation_assignment_string.htm","str",0,"lhs = lhs && rhs를 줄여 쓴 거예요. 문자열 뒤에 이어 붙여요.","DATA lv_list TYPE string.\nDO 3 TIMES.\n  lv_list &&= |{ sy-index }, |.\nENDDO.\n\" lv_list = `1, 2, 3, `",""],
["문자열 함수 공통 파라미터 (val, sub, off, len, occ, case, pcre)","abenstring_functions_common_paras.htm","str",0,"여러 문자열 함수가 같은 이름의 파라미터를 같은 뜻으로 써요. 한 번 알아 두면 find, replace, substring, count 같은 함수에 그대로 적용돼요.","DATA(lv_pos) = find( val = `aAbBcC` sub = `B` case = abap_false ).   \" 2\nDATA(lv_new) = replace( val = `XX` sub = `X` with = `U` occ = -1 ).   \" `XU`\nDATA(lv_cut) = substring( val = `ABCDEF` off = 2 len = 3 ).          \" `CDE`",""],
["char_off( )","abenlength_functions_args.htm","str",0,"정한 위치(off)에서 add 글자만큼 떨어진 글자의 위치를 돌려줘요. 범위 밖이면 -1이에요.","DATA(lv_off) = char_off( val = `12345678` add = 4 off = 3 ).   \" 7",""],
["distance( )","abendistance_functions.htm","str",0,"두 문자열이 얼마나 다른지(레벤슈타인 거리)를 돌려줘요. 한쪽을 다른 쪽으로 바꾸는 데 필요한 삽입·삭제·교체 횟수의 최솟값이에요.","DATA(lv_d1) = distance( val1 = `abcdefg` val2 = `abcXefg` ).   \" 1\nDATA(lv_d2) = distance( val1 = `abcdefg` val2 = `aXcdXXg` ).   \" 3",""],
["cmax( ), cmin( )","abencmax_cmin_functions.htm","str",0,"글자 2~9개 중에서 코드 페이지 순서로 가장 큰 값 또는 가장 작은 값을 돌려줘요. 결과는 string이에요.","DATA(lv_max) = cmax( val1 = `LH` val2 = `AA` val3 = `UA` ).   \" `UA`",""],
["insert( )","abeninsert_functions.htm","str",0,"문자열의 정한 위치(off)에 다른 문자열을 끼워 넣은 결과를 돌려줘요. off가 없으면 맨 앞에 넣어요.","DATA(lv_s) = insert( val = `0400` sub = `LH-` ).          \" `LH-0400`\nDATA(lv_t) = insert( val = `20261204` sub = `-` off = 4 ).   \" `2026-1204`",""],
["match( )","abenmatch_functions.htm","str",0,"정규식에 맞는 부분 문자열을 찾아서 돌려줘요. occ로 몇 번째 것을 가져올지 정해요.","DATA(lv_m) = match( val = `x1 x2 x3` pcre = `x.` occ = 2 ).   \" `x2`",""],
["repeat( )","abenrepeat_functions.htm","str",0,"문자열을 정한 횟수만큼 반복한 결과를 돌려줘요.","DATA(lv_line)  = repeat( val = `-` occ = 20 ).\nDATA(lv_blank) = repeat( val = ` ` occ = 10 ).",""],
["reverse( )","abenreverse_functions.htm","str",0,"글자 순서를 거꾸로 뒤집은 결과를 돌려줘요.","DATA(lv_r) = reverse( `ABAP` ).   \" `PABA`",""],
["정규식 (PCRE)","abenregular_expressions.htm","str",0,"글자 패턴으로 찾고, 바꾸고, 형식이 맞는지 검사하는 정규식이에요. 7.58에서는 PCRE 문법을 써요. 옛 POSIX 문법은 쓰지 말 것으로 바뀌었어요.","\" 찾기\nFIND PCRE `\\d{4}` IN lv_text MATCH OFFSET DATA(lv_off).\n\" 바꾸기\nREPLACE ALL OCCURRENCES OF PCRE `\\s+` IN lv_text WITH ` `.\n\" 형식 검사\nIF matches( val = lv_mail pcre = `[\\w.]+@[\\w.]+` ).\nENDIF.",""],
["정규식 특수 문자 (PCRE)","abenregex_pcre_syntax_specials.htm","str",0,"PCRE 정규식에서 자주 쓰는 특수 문자 정리예요. 7.58 원문도 PCRE 문법 전체는 Perl 문서(perlre)를 보라고 안내해요.","FIND ALL OCCURRENCES OF PCRE `([A-Z]{2})(\\d{4})` IN lv_text\n     RESULTS DATA(lt_hits).",""],
["CL_ABAP_REGEX, CL_ABAP_MATCHER","abenregex_system_classes.htm","str",0,"정규식을 객체로 만들어 두고(CL_ABAP_REGEX) 여러 번 쓰거나, 찾은 결과를 하나씩 꺼내 볼 때(CL_ABAP_MATCHER) 쓰는 시스템 클래스예요.","DATA(lo_re) = cl_abap_regex=>create_pcre( pattern = `\\d+` ).\nDATA(lo_m)  = lo_re->create_matcher( text = `LH 400, UA 941` ).\nWHILE lo_m->find_next( ).\n  DATA(lv_num) = lo_m->get_match( )-length.\nENDWHILE.",""],
["비트 식 (BIT-AND, BIT-OR, BIT-XOR, BIT-NOT)","abapcompute_bit.htm","str",0,"x, xstring 같은 바이트형 값을 비트 단위로 계산해요. 여러 켜짐/꺼짐 값을 한 바이트열에 담을 때 써요.","DATA lv_a TYPE x LENGTH 1 VALUE '0F'.\nDATA lv_b TYPE x LENGTH 1 VALUE '33'.\nDATA(lv_and) = lv_a BIT-AND lv_b.   \" 03\nDATA(lv_or)  = lv_a BIT-OR lv_b.    \" 3F\nDATA(lv_not) = BIT-NOT lv_a.        \" F0",""],
["bit-set( )","abenbit_functions.htm","str",0,"n번째 비트만 1인 바이트열(xstring)을 돌려줘요. 비트 식과 함께 특정 비트를 켜거나 검사할 때 써요.","DATA(lv_mask) = bit-set( 3 ).   \" 20 (3번째 비트만 1)",""],
["CL_ABAP_CONV_CODEPAGE (코드 페이지 변환)","abencl_abap_conv_codepage.htm","str",0,"string을 UTF-8 같은 코드 페이지의 바이트열(xstring)로 바꾸거나, 그 반대로 바꿔요. 파일, HTTP, 외부 시스템과 주고받을 때 써요.","DATA(lv_x) = cl_abap_conv_codepage=>create_out( )->convert( `Hello` ).\nDATA(lv_s) = cl_abap_conv_codepage=>create_in( )->convert( lv_x ).",""],
["CL_ABAP_GZIP (압축)","abencl_abap_gzip.htm","str",0,"글자나 바이트 데이터를 GZIP으로 압축하고 풀어요.","cl_abap_gzip=>compress_text(\n  EXPORTING text_in  = lv_text\n  IMPORTING gzip_out = DATA(lv_zip) ).",""],
["CL_ABAP_STRING_UTILITIES (뒤 공백)","abenstring_util.htm","str",0,"c 필드를 뒤 공백까지 지켜서 string에 넣거나(C2STR_PRESERVING_BLANKS), string의 뒤 공백을 지워요(DEL_TRAILING_BLANKS). 지금은 내장 함수로도 같은 일을 할 수 있어요.","cl_abap_string_utilities=>del_trailing_blanks( CHANGING str = lv_text ).",""]
);

Object.assign(DETAIL, {
"문자열 템플릿 서식 옵션": {
  src: ["abenstring_templates_expressions.htm", "abenstring_templates_predef_format.htm", "abenstring_templates_literals.htm", "abenstring_templates_separators.htm"],
  order: "옵션은 { 값 옵션1 = 값 옵션2 = 값 } 처럼 값 뒤에 공백으로 나눠 적어요. 순서는 상관없어요.",
  p: [
    "옵션을 하나도 안 쓰면 미리 정한 형식(predefined format)으로 찍혀요. 폭은 값을 다 보여 줄 만큼의 최소 길이, 정렬은 왼쪽이에요. d, t 타입은 WRITE와 달리 구분 기호 없이 20261204, 103000처럼 그대로 찍혀요.",
    "옵션 값은 키워드(UPPER)로 적거나, 괄호 안 변수 (lv_case)나 식으로 줄 수도 있어요. 이때 값은 CL_ABAP_FORMAT 클래스의 상수(예: cl_abap_format=>c_upper)를 써요.",
    "NUMBER, DATE, TIME, TIMESTAMP, COUNTRY는 함께 쓸 수 없어요. 하나만 골라요."
  ],
  g: [
    ["모양(폭·정렬·대소문자)", [
      ["WIDTH = n", "결과 길이를 n으로 해요. 원래 길이보다 짧게는 못 줄여요.", "{ lv_carrid WIDTH = 5 }"],
      ["ALIGN = LEFT | RIGHT | CENTER", "WIDTH로 늘어난 칸 안에서 정렬해요. 기본은 LEFT예요.", "{ lv_no WIDTH = 6 ALIGN = RIGHT }"],
      ["PAD = c", "남는 칸을 채울 문자예요. 기본은 공백이에요.", "{ lv_no WIDTH = 6 ALIGN = RIGHT PAD = '0' }"],
      ["CASE = RAW | UPPER | LOWER", "대소문자를 바꿔요. 기본은 RAW(그대로)예요.", "{ lv_name CASE = UPPER }"]
    ]],
    ["숫자", [
      ["SIGN = LEFT | LEFTPLUS | LEFTSPACE | RIGHT | RIGHTPLUS | RIGHTSPACE", "부호 위치와 + 표시 여부예요. 기본 LEFT는 왼쪽에 -만 붙여요.", "{ lv_amt SIGN = RIGHT }  \" 12-"],
      ["DECIMALS = n", "소수 자리 수예요. i는 0을 붙이고, p는 반올림해요. CURRENCY와 함께 못 써요.", "{ lv_price DECIMALS = 2 }"],
      ["NUMBER = RAW | USER | ENVIRONMENT", "소수점·천 단위 기호예요. RAW는 점(.)에 천 단위 없음, USER는 사용자 설정, ENVIRONMENT는 SET COUNTRY 설정이에요.", "{ lv_amt NUMBER = USER }"],
      ["CURRENCY = 통화 키", "통화에 맞는 소수 자리로 찍어요. p 값의 원래 소수 자리는 무시하고 통화 기준으로 소수점을 넣어요.", "{ lv_amt CURRENCY = lv_waers }"],
      ["ZERO = YES | NO", "NO면 값이 0일 때 빈 문자열이 돼요.", "{ lv_qty ZERO = NO }"],
      ["EXPONENT = n", "f 타입(또는 STYLE = SCIENTIFIC)의 지수를 정해요.", ""],
      ["STYLE = SIMPLE | SIGN_AS_POSTFIX | SCALE_PRESERVING | SCIENTIFIC | SCIENTIFIC_WITH_LEADING_ZERO | SCALE_PRESERVING_SCIENTIFIC | ENGINEERING", "decfloat34로 바꿔서 정한 모양으로 찍어요. CURRENCY, SIGN과 함께 못 써요.", "{ lv_rate STYLE = SCIENTIFIC }"]
    ]],
    ["글자", [
      ["ALPHA = IN | OUT | RAW", "숫자로만 된 글자의 앞 0을 채우거나(IN) 지워요(OUT). c, n, string에만 써요. WIDTH, CASE 말고는 다른 옵션과 함께 못 써요.", "{ lv_kunnr ALPHA = OUT }"],
      ["XSD = YES | NO", "타입에 맞는 asXML(XML 스키마) 형식으로 찍어요.", "{ lv_date XSD = YES }  \" 2026-12-04"]
    ]],
    ["날짜·시각", [
      ["DATE = RAW | ISO | USER | ENVIRONMENT", "d 타입의 모양이에요. ISO는 yyyy-mm-dd, USER는 사용자 설정이에요. 기본은 RAW(yyyymmdd 그대로)예요.", "{ sy-datum DATE = USER }"],
      ["TIME = RAW | ISO | USER | ENVIRONMENT", "t 타입의 모양이에요. ISO는 hh:mm:ss예요.", "{ sy-uzeit TIME = ISO }"],
      ["TIMESTAMP = SPACE | ISO | USER | ENVIRONMENT", "utclong이나 p 타임스탬프(TIMESTAMP, TIMESTAMPL)의 모양이에요. SPACE는 yyyy-mm-dd hh:mm:ss.fffffff, ISO는 날짜와 시각 사이에 T가 들어가요.", "{ lv_ts TIMESTAMP = ISO }"],
      ["TIMEZONE = tz", "타임스탬프를 그 시간대의 현지 날짜·시각으로 바꿔서 찍어요. tz는 TTZZ 테이블의 시간대예요.", "{ lv_ts TIMEZONE = 'KOREA' }"],
      ["COUNTRY = 나라 키", "이 값 하나만 그 나라 형식으로 찍어요. SET COUNTRY와 달리 다른 문장에 영향을 주지 않아요.", "{ lv_amt COUNTRY = 'DE' }"]
    ]],
    ["템플릿 안의 특수 문자", [
      ["\\n, \\r, \\t", "줄바꿈, 캐리지 리턴, 탭이에요.", "|A\\nB|"],
      ["\\|, \\{, \\}, \\\\", "그 문자 자체를 넣을 때 앞에 \\를 붙여요.", "|\\{ 괄호 \\}|"]
    ]]
  ],
  n: [
    "{ } 안쪽 앞뒤에 공백이 꼭 있어야 해요. |{lv_a}|는 문법 오류예요.",
    "{ } 안에는 변수뿐 아니라 계산식, 함수, 메서드 호출, 테이블 식도 쓸 수 있어요. 결과는 기본 타입이어야 해요.",
    "고정 글자만 있는 템플릿 |abc|도 실행할 때마다 계산돼요. 고정 문자열은 `abc`(백쿼트)가 더 빨라요."
  ]
},
"문자열 처리 기본 (뒤 공백, 글자·바이트)": {
  lvl: "입문", pre: [],
  g: [
    ["뒤 공백 규칙", [
      ["string", "앞뒤 공백을 모두 지켜요.", "`AB  ` && `|`  \" `AB  |`"],
      ["c, n, d, t, 글자 구조체", "앞 공백은 지키고 뒤 공백은 지워요(대부분의 문장).", "'AB  ' && `|`  \" `AB|`"],
      ["결과를 c 필드에 넣을 때", "결과가 짧으면 오른쪽을 공백으로 채워요.", ""],
      ["결과를 string에 넣을 때", "결과 길이에 맞춰 길이가 정해져요.", ""],
      ["CONCATENATE ... RESPECTING BLANKS", "c의 뒤 공백까지 지켜서 이어 붙여요.", ""]
    ], ["대상", "규칙", "예"]],
    ["처리할 수 있는 타입", [
      ["글자 처리 (IN CHARACTER MODE)", "c, n, string, d, t, 글자만 있는 평평한 구조체예요. n, d, t, 구조체는 c처럼 다뤄요.", ""],
      ["바이트 처리 (IN BYTE MODE), GET BIT, SET BIT", "x, xstring만 돼요.", ""]
    ], ["처리", "타입", "예"]]
  ],
  n: [
    "글자 하나는 메모리에서 2바이트(UCS-2)예요. 이모지처럼 4바이트(서로게이트 쌍)인 문자는 ABAP에서 글자 2개로 세요. 자르거나 비교할 때 결과가 이상할 수 있어요.",
    "' '(공백 한 칸 리터럴)과 상수 space도 c 타입이라 뒤 공백이 지워지는 자리에서는 빈 문자열이 돼요. 공백 하나가 필요하면 ` `(백쿼트)를 써요.",
    "n, d, t 필드에 결과를 넣을 때 공백으로 채워지면 잘못된 값이 될 수 있어요.",
    "string, xstring이 최대 크기를 넘으면 CX_SY_STRING_SIZE_TOO_LARGE 예외가 나요."
  ],
  src: [
    "abenstring_processing_strings.htm",
    "abenstring_processing_operands.htm",
    "abenstring_processing_oview.htm",
    "abenabap_data_string.htm",
    "abenstring_processing_statements.htm",
    "abenstring_processing_expr_func.htm",
    "abenstring_expr_perfo.htm",
    "abenbyte_processing_expr_func.htm",
    "abenbinary_functions.htm",
    "abencl_abap_string_utilities.htm"
  ]
},
"줄바꿈·제어 문자 (\\n, CL_ABAP_CHAR_UTILITIES)": {
  src: ["abencl_abap_char_utilities.htm", "abenstring_templates_separators.htm"],
  g: [["제어 문자", [
    ["|\\n|", "줄바꿈(LF, 16진수 0A)이에요. cl_abap_char_utilities=>newline과 같아요.", ""],
    ["|\\r|", "캐리지 리턴(CR, 0D)이에요.", ""],
    ["|\\r\\n|", "CR+LF예요. 윈도 텍스트 파일 줄 끝이에요. cl_abap_char_utilities=>cr_lf와 같아요.", ""],
    ["|\\t|", "탭(09)이에요. cl_abap_char_utilities=>horizontal_tab과 같아요.", ""]
  ], ["모양", "뜻", "예"]]],
  n: [
    "제어 문자를 어떻게 보여 줄지는 받는 쪽이 정해요. 텍스트 편집기는 줄을 바꾸지만, HTML은 공백으로 봐요.",
    "클래식 리스트(WRITE)와 다이나프로 화면에서는 제어 문자가 #으로 보여요.",
    "CL_ABAP_CHAR_UTILITIES에는 제어 문자 말고도 문자열 처리에 쓰는 상수와 메서드가 있어요. 자세한 내용은 클래스 문서를 봐요."
  ]
},
"&&= (연결 대입)": {
  g: [["모양", [["lhs &&= rhs.", "lhs = lhs && rhs와 같아요.", "lv_text &&= `!`."]]]],
  n: [
    "왼쪽에는 글자형 변수만 돼요. 인라인 선언 DATA( )는 못 써요.",
    "따로 떨어진 문장이나 REDUCE의 NEXT 뒤에서만 쓸 수 있어요.",
    "+=, -=, *=, /= 은 [[+=, -=, *=, /= (계산 대입)]]에 있어요."
  ]
},
"문자열 함수 공통 파라미터 (val, sub, off, len, occ, case, pcre)": {
  src: ["abenstring_functions_val.htm", "abenstring_functions_sub.htm", "abenstring_functions_off_len.htm", "abenstring_functions_occ.htm", "abenstring_functions_case.htm", "abenstring_functions_regex.htm"],
  g: [["파라미터", [
    ["val = 문자열", "처리할 문자열이에요. 파라미터가 val 하나뿐이면 val = 를 생략할 수 있어요. c 타입이면 뒤 공백은 무시해요.", "to_upper( `abc` )"],
    ["sub = 문자열", "찾거나 넣을 문자열이에요. c 타입이면 뒤 공백은 무시해요.", "count( val = 'axaxa' sub = 'x' )  \" 2"],
    ["off = n", "처리를 시작할 위치(0부터)예요. 기본은 0이에요.", ""],
    ["len = n", "처리할 길이예요. 기본은 off부터 끝까지예요.", ""],
    ["occ = n", "몇 번째로 찾은 것인지예요. 1이면 첫째, -1이면 마지막이에요. 기본은 1이에요. replace에서만 0이 '모두'예요.", "replace( ... occ = 0 )"],
    ["case = abap_true | abap_false", "abap_false면 대소문자를 구분하지 않아요. 기본은 구분해요.", ""],
    ["pcre = 정규식 / xpath = 정규식", "sub 대신 정규식으로 찾아요. 빈 정규식은 예외예요.", "count( val = s pcre = `\\w` )"]
  ], ["파라미터", "뜻", "예"]]],
  n: [
    "off, len이 음수이거나 문자열 범위를 벗어나면 CX_SY_RANGE_OUT_OF_BOUNDS 예외가 나요.",
    "occ가 음수면 off, len의 기본값도 바뀌어요. 끝에서부터 거꾸로 찾는 범위가 돼요.",
    "pcre, xpath에 넘긴 정규식은 확장 모드로 읽어요. 패턴 안의 공백과 줄바꿈은 무시되고 # 뒤는 주석이에요. 공백을 찾으려면 \\s나 (?-x)를 써요.",
    "옛 파라미터 regex(POSIX 정규식)는 쓰지 않아요."
  ]
},
"char_off( )": {
  g: [["파라미터", [
    ["val = 문자열", "대상 문자열이에요.", ""],
    ["add = n", "기준 위치에서 몇 글자 떨어졌는지예요. 음수면 왼쪽이에요.", ""],
    ["off = n", "기준 위치예요. 기본은 0이에요.", ""]
  ], ["파라미터", "뜻", "예"]]],
  n: ["off가 문자열 길이보다 크면 CX_SY_RANGE_OUT_OF_BOUNDS 예외가 나요.", "예전 비유니코드 2바이트 시스템에서 글자 위치를 구할 때 쓰던 함수예요. 지금은 쓸 일이 거의 없어요."]
},
"distance( )": {
  g: [["파라미터", [
    ["val1, val2", "비교할 두 문자열이에요.", ""],
    ["max = n", "거리가 n보다 커지면 계산을 멈추고 n을 돌려줘요. 0 이하면 예외(CX_SY_STRG_PAR_VAL)예요.", "distance( val1 = a val2 = b max = 3 )"]
  ], ["파라미터", "뜻", "예"]]],
  n: ["계산 시간은 두 문자열 길이의 곱에 비례해요. 긴 문자열에는 max로 제한해요.", "검색어와 가장 비슷한 단어를 찾을 때 써요."]
},
"cmax( ), cmin( )": {
  g: [["파라미터", [["val1, val2 [, val3 ... val9]", "비교할 글자예요. val3부터는 빈칸 없이 차례로 채워요.", ""]], ["파라미터", "뜻", "예"]]],
  n: ["왼쪽부터 처음 다른 글자의 코드 순서로 정해요. 보통 비교와 달리 짧은 쪽을 공백으로 채워 맞추지 않아요.", "숫자는 [[nmax( ), nmin( )]]를 써요."]
},
"insert( )": {
  g: [["파라미터", [["val, sub", "원래 문자열 / 끼워 넣을 문자열이에요. sub가 비어 있으면 val을 그대로 돌려줘요.", ""], ["off = n", "넣을 위치예요. 기본은 0(맨 앞)이에요.", ""]], ["파라미터", "뜻", "예"]]],
  n: ["off가 범위를 벗어나면 CX_SY_RANGE_OUT_OF_BOUNDS 예외가 나요."]
},
"match( )": {
  g: [["파라미터", [
    ["val", "찾을 대상 문자열이에요.", ""],
    ["pcre | xpath", "정규식이에요.", ""],
    ["occ = n", "몇 번째로 맞는 것을 가져올지예요.", ""],
    ["case", "대소문자 구분 여부예요. 기본은 구분해요.", ""]
  ], ["파라미터", "뜻", "예"]]],
  n: ["찾은 문자열이 아니라 위치가 필요하면 find( ... pcre = ... )를 써요.", "문자열 전체가 맞는지 검사하려면 matches( )를 써요."]
},
"repeat( )": {
  g: [["파라미터", [["val", "반복할 문자열이에요.", ""], ["occ = n", "반복 횟수예요. 0이면 빈 문자열이고, 음수면 예외(CX_SY_STRG_PAR_VAL)예요.", ""]], ["파라미터", "뜻", "예"]]],
  n: ["여기서 occ는 검색 함수의 occ(몇 번째)와 뜻이 달라요. 반복 횟수예요."]
},
"reverse( )": {
  g: [["파라미터", [["[val =] 문자열", "뒤집을 문자열이에요. 결과는 string이에요.", ""]], ["파라미터", "뜻", "예"]]],
  n: []
},
"정규식 (PCRE)": {
  src: ["abenregex_syntax.htm", "abenregex_pcre_syntax.htm", "abenregex_mtch.htm", "abenregex_exceptions.htm", "abenregex_migrating_posix.htm", "abenregex_posix_pcre_incompat.htm", "abenregex_posix_pcre_improve.htm", "abenregex_xpath_syntax.htm", "abenregex_xsd_syntax.htm"],
  p: [
    "ABAP가 지원하는 정규식은 PCRE, XPath, XSD, POSIX(옛 문법) 네 가지예요. 커널에는 PCRE2 라이브러리가 들어 있고, XPath와 XSD는 내부에서 PCRE로 바꿔서 실행해요.",
    "정규식은 '찾기(search)'와 '맞추기(match)' 두 가지로 써요. 찾기는 문자열 안에서 패턴에 맞는 부분을 찾고, 맞추기는 문자열 전체가 패턴에 맞는지 검사해요."
  ],
  g: [
    ["어디서 쓰나", [
      ["FIND ... PCRE 정규식 IN", "패턴에 맞는 위치를 찾아요.", "FIND PCRE `\\d+` IN lv_text MATCH OFFSET DATA(lv_off)."],
      ["REPLACE ... PCRE 정규식 IN ... WITH", "패턴에 맞는 부분을 바꿔요. $1처럼 그룹을 다시 쓸 수 있어요.", ""],
      ["find, count, contains, substring, match, replace 함수의 pcre =", "함수 안에서 정규식을 써요.", "contains( val = s pcre = `^\\d+$` )"],
      ["matches( val = s pcre = r )", "문자열 전체가 패턴에 맞는지 참·거짓이에요.", ""],
      ["CL_ABAP_REGEX / CL_ABAP_MATCHER", "정규식 객체를 만들어 여러 번 쓰거나, 결과를 하나씩 꺼내요.", ""],
      ["ABAP SQL·CDS: LIKE_REGEXPR, REPLACE_REGEXPR, OCCURRENCES_REGEXPR", "DB(HANA)에서 정규식을 써요. 이쪽은 HANA의 PCRE1 라이브러리예요.", ""]
    ], ["쓰는 곳", "하는 일", "예"]],
    ["종류", [
      ["PCRE", "기본으로 써요. 가장 강력하고 보통 더 빨라요.", ""],
      ["XPath", "함수의 xpath = 인수나 CL_ABAP_REGEX=>CREATE_XPATH2로 써요.", ""],
      ["XSD", "CL_ABAP_REGEX=>CREATE_XSD로만 써요.", ""],
      ["POSIX", "옛 문법이에요. 문법 검사가 경고를 내요(프라그마 ##regex_posix로 숨길 수 있어요). PCRE로 옮겨요.", ""]
    ], ["종류", "특징", "예"]]
  ],
  n: [
    "ABAP 문장과 함수에서 PCRE는 확장 모드가 기본이에요. 패턴 안의 공백과 줄바꿈은 무시되고 # 뒤는 주석이 돼요. 공백 자체를 찾으려면 \\s나 \\ 를 쓰거나 패턴 앞에 (?-x)를 붙여요.",
    "문법은 맞지만 너무 복잡한 정규식은 CX_SY_REGEX_TOO_COMPLEX 예외가 나요. 같은 정규식도 대상 문자열에 따라 날 수 있어요.",
    "잘못된 정규식이 문법 검사에서 보이면 문법 오류, 실행 중에 알면 CX_SY_REGEX_... 예외가 나요.",
    "정규식을 시험해 보려면 데모 프로그램 DEMO_REGEX를 실행해요."
  ]
},
"정규식 특수 문자 (PCRE)": {
  src: ["abenregex_xpath_syntax_specials.htm", "abenregex_xsd_syntax_specials.htm"],
  g: [
    ["글자 하나", [
      [".", "줄바꿈 말고 아무 글자 하나예요.", "`a.c` → abc, a1c"],
      ["\\d / \\D", "숫자 / 숫자가 아닌 글자예요.", ""],
      ["\\w / \\W", "단어 글자(영문자, 숫자, _) / 그 밖이에요.", ""],
      ["\\s / \\S", "공백 문자(스페이스, 탭, 줄바꿈) / 그 밖이에요.", ""],
      ["[abc] / [^abc] / [a-z]", "괄호 안 글자 중 하나 / 그 밖의 글자 / 범위 안 글자예요.", "`[A-Z]{2}` → LH"],
      ["\\. \\* \\( \\\\", "특수 문자 자체를 찾을 때 앞에 \\를 붙여요.", ""]
    ], ["패턴", "뜻", "예"]],
    ["반복", [
      ["*", "0번 이상이에요.", ""],
      ["+", "1번 이상이에요.", ""],
      ["?", "0번 또는 1번이에요.", ""],
      ["{n} / {n,} / {n,m}", "정확히 n번 / n번 이상 / n~m번이에요.", "`\\d{4}`"],
      ["*? +? ??", "뒤에 ?를 붙이면 가능한 한 짧게 맞춰요(게으른 반복).", "`<.+?>`"]
    ], ["패턴", "뜻", "예"]],
    ["위치", [
      ["^ / $", "문자열(줄)의 처음 / 끝이에요.", "`^\\d+$` → 숫자로만 된 문자열"],
      ["\\b", "단어 경계예요.", "`\\bcat\\b`"]
    ], ["패턴", "뜻", "예"]],
    ["묶기", [
      ["( )", "그룹이에요. 찾은 부분을 SUBMATCHES나 $1로 다시 써요.", "`(\\w+)@(\\w+)`"],
      ["(?: )", "기억하지 않는 그룹이에요.", ""],
      ["a|b", "a 또는 b예요.", "`LH|UA`"],
      ["(?i) / (?-x)", "대소문자 무시 / 확장 모드 끄기예요.", ""]
    ], ["패턴", "뜻", "예"]]
  ],
  n: [
    "이 표는 자주 쓰는 것만 모았어요. 전체 목록은 원문의 특수 문자 표와 Perl 문서 perlre를 봐요.",
    "ABAP 백쿼트 문자열 `...` 안에서는 \\를 한 번만 써요. 문자열 템플릿 |...| 안에서는 \\가 이스케이프 문자라서 \\\\처럼 두 번 써야 해요."
  ]
},
"CL_ABAP_REGEX, CL_ABAP_MATCHER": {
  g: [
    ["CL_ABAP_REGEX (정규식 객체 만들기)", [
      ["CREATE_PCRE( pattern [ignore_case] [extended] [unicode_handling] )", "PCRE 정규식 객체를 만들어요. extended 기본값은 abap_true예요.", ""],
      ["CREATE_XPATH2( pattern ... )", "XPath 정규식 객체를 만들어요.", ""],
      ["CREATE_XSD( pattern ... )", "XSD 정규식 객체를 만들어요.", ""],
      ["CREATE_POSIX( pattern ... )", "POSIX(옛 문법) 정규식 객체예요.", ""],
      ["->CREATE_MATCHER( text )", "이 정규식으로 문자열을 다룰 매처 객체를 만들어요.", ""]
    ], ["메서드", "하는 일", "예"]],
    ["CL_ABAP_MATCHER (결과 다루기)", [
      ["FIND_NEXT( )", "다음 일치를 찾아요. 찾으면 abap_true예요.", ""],
      ["FIND_ALL( )", "모든 일치를 한꺼번에 돌려줘요.", ""],
      ["MATCH( )", "문자열 전체가 맞는지 검사해요.", ""],
      ["GET_MATCH( ) / GET_SUBMATCH( n )", "지금 찾은 결과 / n번째 그룹을 돌려줘요.", ""],
      ["REPLACE_ALL( newtext )", "모든 일치를 바꿔요.", ""]
    ], ["메서드", "하는 일", "예"]]
  ],
  n: [
    "CL_ABAP_REGEX 객체는 FIND, REPLACE의 REGEX 추가 옵션에 넘길 수 있어요. XPath, XSD 정규식을 문장에서 쓰려면 이 방법뿐이에요. PCRE 추가 옵션에는 넘길 수 없어요.",
    "NEW cl_abap_regex( )로 직접 만들면 POSIX 정규식이 돼요. 팩토리 메서드 CREATE_...를 써요."
  ],
  chk: ["CL_ABAP_MATCHER의 메서드 목록은 클래스 문서 기준으로 정리했어요(원문은 클래스 문서를 보라고만 해요). 정확한 파라미터는 SE24나 ADT에서 확인해요."]
},
"비트 식 (BIT-AND, BIT-OR, BIT-XOR, BIT-NOT)": {
  src: ["abenbit_operators.htm", "abenbit_brackets.htm", "abenbitexp_length.htm", "abenequals_bit_expr.htm"],
  order: "우선순위는 BIT-NOT → BIT-AND → BIT-XOR → BIT-OR 순서예요. 같은 우선순위는 왼쪽부터 계산해요(BIT-NOT만 오른쪽부터).",
  g: [["연산자", [
    ["BIT-NOT x", "모든 비트를 뒤집어요.", "BIT-NOT '0F' → F0"],
    ["x BIT-AND y", "둘 다 1인 비트만 1이에요.", "'0F' BIT-AND '33' → 03"],
    ["x BIT-XOR y", "서로 다른 비트만 1이에요.", "'0F' BIT-XOR '33' → 3C"],
    ["x BIT-OR y", "하나라도 1이면 1이에요.", "'0F' BIT-OR '33' → 3F"],
    ["( )", "괄호 안을 먼저 계산해요.", ""]
  ], ["연산자", "결과", "예"]]],
  n: [
    "피연산자는 x나 xstring이어야 해요. 아니면 BITS_WRONG_TYPE 실행 오류가 나요.",
    "계산 길이는 가장 긴 피연산자의 길이예요. 짧은 쪽은 오른쪽에 16진수 0을 채워요.",
    "인라인 선언 DATA( )로 받으면 xstring이 돼요."
  ]
},
"bit-set( )": {
  g: [["파라미터", [["bit-set( n )", "n번째 비트만 1인 바이트열이에요. 왼쪽부터 1번이에요. n이 0이면 빈 바이트열이에요.", "bit-set( 1 ) → 80"]], ["모양", "결과", "예"]]],
  n: ["n이 음수면 처음부터 |n|번째 비트까지 모두 1인 바이트열이에요. bit-set( -10 ) → FFC0.", "결과 길이는 켜진 비트를 담을 수 있는 최소 바이트 수예요.", "왼쪽(가장 높은 비트, MSB)부터 세요. 오른쪽(LSB)부터 세는 다른 도구와 헷갈리지 않게 조심해요.", "특정 비트가 켜져 있는지 보려면 값 BIT-AND bit-set( n )이 0이 아닌지 확인해요.", "바이트열의 길이(바이트 수)는 [[strlen( ) 등 길이 함수]]의 xstrlen( )으로 구해요."]
},
"CL_ABAP_CONV_CODEPAGE (코드 페이지 변환)": {
  src: ["abencl_abap_conv.htm"],
  g: [["메서드", [
    ["CREATE_OUT( [codepage] )->CONVERT( source )", "string → xstring이에요. codepage 기본값은 UTF-8이에요.", "cl_abap_conv_codepage=>create_out( codepage = `UTF-8` )->convert( lv_s )"],
    ["CREATE_IN( [codepage] )->CONVERT( source )", "xstring → string이에요.", ""]
  ], ["메서드", "하는 일", "예"]]],
  n: ["예전 클래스 CL_ABAP_CONV_OUT_CE, CL_ABAP_CONV_IN_CE 대신 이 클래스를 써요.", "숫자 형식(엔디언 등) 변환용 시스템 클래스도 같은 원문 묶음에 있어요."]
},
"CL_ABAP_GZIP (압축)": {
  g: [["클래스", [
    ["CL_ABAP_GZIP", "COMPRESS_TEXT / DECOMPRESS_TEXT, COMPRESS_BINARY / DECOMPRESS_BINARY로 한 번에 압축하고 풀어요.", ""],
    ["CL_ABAP_GZIP_TEXT_STREAM, CL_ABAP_GZIP_BINARY_STREAM", "큰 데이터를 조금씩 나눠서 압축해요.", ""],
    ["CL_ABAP_UNGZIP_TEXT_STREAM, CL_ABAP_UNGZIP_BINARY_STREAM", "나눠서 압축을 풀어요.", ""]
  ], ["클래스", "하는 일", "예"]]],
  n: []
},
"CL_ABAP_STRING_UTILITIES (뒤 공백)": {
  g: [["메서드", [
    ["C2STR_PRESERVING_BLANKS", "c 필드를 뒤 공백까지 지켜서 string에 넣어요.", ""],
    ["DEL_TRAILING_BLANKS", "string의 뒤 공백을 지워요.", ""]
  ], ["메서드", "하는 일", "예"]]],
  n: ["지금은 shift_right( ) 같은 내장 함수로 같은 일을 할 수 있어요."]
}
});
