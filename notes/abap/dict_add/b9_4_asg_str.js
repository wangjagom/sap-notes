// ===== 원본 전체 묶음 9: 옛 문법 (4) 옛 대입·문자열·정규식 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
{
const H9 = ['옛 형태', '설명', '지금 쓰는 형태'];
D.push(
["ASSIGN, 옛 casting (TYPE, DECIMALS)","abapassign_casting_obsolete.htm","asg",1,"ASSIGN에서 CASTING 없이 TYPE이나 DECIMALS만 써서 메모리 영역을 다른 타입으로 해석하던 옛 형태예요. 클래스 안에서는 금지고, INCREMENT나 RANGE와 같이 못 써요. TYPE 뒤에는 타입을 나타내는 한 글자(C, D, F, I, N, P, T, X, b, s)를 담은 문자형 변수를 써요.","DATA gv_type TYPE c LENGTH 1 VALUE 'I'.\nASSIGN gv_x TO <fs> TYPE gv_type.\nASSIGN gv_p TO <fs> DECIMALS 2.","ASSIGN gv_x TO <fs> CASTING TYPE i.\nASSIGN gv_p TO <fs> CASTING DECIMALS 2."],
["ASSIGN TABLE FIELD","abapassign_table_field.htm","asg",1,"이름을 문자형 변수에 담아 필드 심볼에 연결하는 동적 ASSIGN의 옛 변형이에요. 현재 프로그램 그룹에서 TABLES로 선언한 테이블 작업 영역 안에서 그 이름을 찾아요. 이름은 대문자로 써야 해요. 클래스 밖에서만 되고 casting_spec, range_spec은 같이 못 써요.","TABLES scarr.\nDATA gv_name TYPE c LENGTH 20 VALUE 'SCARR-CARRID'.\nASSIGN TABLE FIELD (gv_name) TO <fs>.","ASSIGN COMPONENT 'CARRID' OF STRUCTURE gs_scarr TO <fs>. 또는 ASSIGN (gv_name) TO <fs>. (동적 지정)"],
["CLEAR, WITH NULL","abapclear_with_null.htm","asg",1,"데이터 오브젝트의 모든 바이트를 16진수 0으로 채우는 옛 CLEAR예요. 평평한(flat) 오브젝트여야 하고 ABAP Objects에서는 금지예요. 바이트형 오브젝트에만 쓰라는 뜻이라서 더 안전한 CLEAR WITH val로 바꿔요.","CLEAR gv_f WITH NULL.","CONSTANTS gc_hex TYPE x LENGTH 1 VALUE IS INITIAL.\nCLEAR gv_f WITH gc_hex."],
["REPLACE substring WITH (옛)","abapreplace_obsolete.htm","str",1,"문자열이나 바이트열 dobj에서 substring과 일치하는 첫 부분을 new의 내용으로 바꾸던 옛 REPLACE예요. 지금은 REPLACE SECTION이나 REPLACE ... OF ... IN 변형이 대신해요.","DATA lv_text TYPE string VALUE 'I know You know'.\nREPLACE 'know' WITH 'knew' INTO lv_text.","REPLACE FIRST OCCURRENCE OF 'know' IN lv_text WITH 'knew'. 또는 lv_text = replace( val = lv_text sub = 'know' with = 'knew' occ = 1 )."],
["POSIX 정규식 문법 (옛)","abenregular_expressions_obsolete.htm","str",1,"FIND와 REPLACE의 옛 REGEX 변형, 문자열 함수의 옛 regex 인수, CL_ABAP_REGEX의 CREATE_POSIX와 CL_ABAP_MATCHER에서 쓰는 확장 POSIX 문법이에요. 옛 방식이라 문법 검사 경고가 나고 프라그마 ##regex_posix로 감출 수 있어요. 더 강력하고 대체로 빠른 PCRE로 옮기라고 권해요.","FIND ALL OCCURRENCES OF REGEX 'd*od*' IN 'doobedoddoo'\n  RESULTS DATA(lt_result) ##regex_posix.","PCRE 문법 정규식을 써요: FIND ALL OCCURRENCES OF PCRE '\\d+' IN lv_text ..."],
["FIND, REPLACE REGEX posix (옛)","abapfind_replace_regex_obs.htm","str",1,"FIND와 REPLACE에서 REGEX 뒤에 참조 변수 대신 POSIX 정규식 문자열을 직접 쓰는 변형이에요. 결과는 가장 왼쪽 중 가장 긴 부분을 고르는 leftmost-longest 규칙으로 정해요.","FIND REGEX 'a.|[ab]+|b.*' IN lv_text ##regex_posix.","FIND PCRE '...' IN lv_text. 또는 FIND REGEX lo_regex IN ... (참조 변수)"],
["문자열 함수 regex 인수 (옛)","abenstring_functions_regex_obs.htm","str",1,"pcre나 xpath 인수를 쓸 수 있는 문자열 함수에서 regex 인수로 POSIX 정규식을 줄 수 있던 옛 방식이에요. POSIX 정규식은 욕심 많게(greedy) 일치하므로 태그 사이 문자열을 찾을 때는 특히 조심해야 해요.","DATA(lv_res) = replace( val = `<tag>abc</tag>` regex = `(<tag>)[^<]+(</tag>)` with = `$1def$2` ) ##regex_posix.","replace( val = ... pcre = `(<tag>)[^<]+(</tag>)` with = `$1def$2` )"],
["CL_ABAP_CODEPAGE (옛)","abencl_abap_codepage_obsolete.htm","str",1,"문자열의 코드 페이지 표현을 바꾸는 옛 시스템 클래스예요. 인터페이스 IF_ABAP_CODEPAGE로 객체에 접근해요. CONVERT_TO, CONVERT_FROM 메서드가 UTF-8 변환에 쓰였어요.","DATA(lo_cp) = cl_abap_codepage=>create_out( 'UTF-8' ).\nDATA(lx_str) = lo_cp->convert_to( source = lv_text ).","cl_abap_conv_codepage=>create_out( )->convert( source = lv_text ) 처럼 IF_ABAP_CONV_OUT, IF_ABAP_CONV_IN의 CONVERT 메서드를 써요."]
);

Object.assign(DETAIL, {
"ASSIGN, 옛 casting (TYPE, DECIMALS)": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["옛 casting 옵션", [
      ["... TYPE name", "name은 한 글자 문자형 변수예요. 대소문자를 구분하는 C, D, F, I, N, P, T, X, b, s 중 하나가 들어 있어야 해요. 필드 심볼이 완전히 또는 부분 타입이 정해져 있으면 그 타입과 이 문자가 맞아야 하고 메모리 영역은 필드 심볼 타입으로 해석돼요. 완전 generic이면 메모리 영역을 이 문자의 ABAP 타입으로 해석해요.", "ASSIGN ... CASTING TYPE type"],
      ["... [TYPE name] DECIMALS dec", "p 타입으로 해석할 때 소수 자리를 정해요.", "ASSIGN ... CASTING DECIMALS dec"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "이 옛 형태에서는 ELSE UNASSIGN을 같이 쓸 수 없어요.",
    "내장 타입 b, s를 한 글자로 쓰는 것은 문장에서는 원래 쓸 수 없는 이름인데, 이 옛 변형에서만 가능한 예외예요.",
    "필드 심볼은 FIELD-SYMBOLS의 STRUCTURE 옵션으로 타입 지정할 수도 있었지만 그것도 옛 방식이에요."
  ],
  src: [
    "abenassign_obsolete.htm"
  ]
},
"ASSIGN TABLE FIELD": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["ASSIGN TABLE FIELD (name) TO <fs>", [
      ["이름 검색 범위", "현재 프로그램 그룹에서 TABLES로 선언한 테이블 작업 영역이에요. name은 대문자여야 해요.", "ASSIGN COMPONENT ... OF STRUCTURE 또는 동적 ASSIGN"],
      ["제한", "클래스 안에서는 안 돼요. casting_spec, range_spec을 쓸 수 없고, 인라인 선언 FIELD-SYMBOL( )과 ELSE UNASSIGN도 쓸 수 없어요.", ""]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  src: [

  ]
},
"CLEAR, WITH NULL": {
  lvl: "심화", pre: [],
  h: ["옛 형태", "설명", "지금 쓰는 형태"],
  g: [
    ["CLEAR dobj WITH NULL", [
      ["CLEAR dobj WITH NULL.", "dobj의 모든 바이트를 16진수 0으로 바꿔요. dobj는 평평해야 해요. ABAP Objects에서는 금지예요.", "CLEAR dobj WITH hex. (hex는 값이 초기인 x 상수)"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ],
  n: [
    "바이트형 데이터 오브젝트에만 쓰고, 그 외에는 CLEAR WITH val로 대체해야 안전해요."
  ],
  src: [

  ]
},
"REPLACE substring WITH (옛)": {
  src: [],
  h: H9,
  g: [["문장 모양과 옵션", [
    ["REPLACE substring WITH new INTO dobj [IN {BYTE|CHARACTER} MODE] [LENGTH len].", "dobj에서 substring과 일치하는 첫 부분을 new의 내용으로 바꿔요. substring과 new의 메모리 영역이 겹치면 결과가 정해지지 않아요. substring이 빈 문자열이면 검색 범위의 첫 글자 앞에서 찾은 것으로 보고 그 앞에 new를 넣어요.", "REPLACE ... IN ... WITH ..."],
    ["IN CHARACTER MODE / IN BYTE MODE", "문자열 처리인지 바이트열 처리인지 정해요. 안 쓰면 문자열 처리예요. 각각 문자형, 바이트형 오퍼랜드여야 해요.", "REPLACE ... IN BYTE MODE"],
    ["LENGTH len", "안 쓰면 관련 오브젝트를 전체 길이로 봐요. 쓰면 substring의 처음 len 글자(바이트)만 검색에 써요. len은 i 타입이에요.", "SUBSTRING 지정 후 처리"],
    ["길이 조정", "중간 결과가 dobj보다 길면 고정 길이 오브젝트는 오른쪽이 잘리고, 짧으면 오른쪽을 공백(바이트는 16진수 0)으로 채워요. 가변 길이 오브젝트는 길이를 맞춰요.", ""],
    ["후행 공백", "문자열 처리에서 c, d, n, t 타입 dobj, substring, new의 뒤쪽 공백도 계산에 넣어요.", ""]
  ], H9], ["sy-subrc", [
    ["0", "substring을 dobj에서 new로 바꿨어요.", ""],
    ["4", "바꾸지 못했어요.", ""]
  ], H9]],
  n: ["이 변형은 REPLACE의 지금 변형이 대신해요."]
},
"POSIX 정규식 문법 (옛)": {
  src: ["abenregex_posix_syntax.htm", "abenregex_posix_syntax_signs.htm", "abenregex_posix_syntax_operators.htm", "abenregex_posix_search.htm", "abenregex_posix_replace.htm", "abenregex_posix_simple.htm", "abenregex_posix_syntax_specials.htm"],
  h: H9,
  p: ["POSIX 정규식은 단일 문자 패턴, 문자열 패턴, 검색 패턴, 바꿀 텍스트 패턴, 간략 정규식으로 나뉘어요. 이스케이프 문자는 \\ 예요. 특수 문자 앞에 \\를 붙이면 그냥 글자로 취급하고, 일반 글자 앞의 \\는 없는 것처럼 무시돼요. \\Q ... \\E 사이도 글자 그대로예요. 문자열 함수 escape로 특수 문자 앞에 이스케이프 문자를 한꺼번에 붙일 수 있어요.",
    "검색은 겹치지 않게, 가장 왼쪽(leftmost)에 있는 일치 중 가장 긴(longest) 것을 고르고 나머지 문자열에서 반복해요. 예: 패턴 d*od*를 doobedoddoo에서 찾으면 오프셋 0 do, 2 o, 5 dodd, 9 o, 10 o 다섯 개가 나와요.",
    "체이닝은 가능하면 전체 식이 일치해야 한다는 규칙이 우선해요. 그래서 * 와 + 가 욕심 많게(greedy) 일치하는 길이가 제한돼요. 체이닝 연산자가 | 보다 더 강하게 묶여서 r|st는 r|(?:st)이지 (?:r|s)t가 아니에요."],
  g: [["단일 문자 패턴의 특수 문자", [
    [". 또는 \\C", "아무 글자 하나", ""],
    ["\\d, \\D", "숫자, 숫자가 아닌 글자", ""],
    ["\\l, \\L, \\u, \\U", "소문자, 소문자가 아닌 글자, 대문자, 대문자가 아닌 글자. 대소문자 무시로 FIND/REPLACE하거나 CL_ABAP_REGEX를 만들면 \\l \\u는 [[:alpha:]], \\L \\U는 [^[:alpha:]]와 같아요", ""],
    ["\\s, \\S", "공백 글자, 공백이 아닌 글자", ""],
    ["\\w, \\W", "영문자·숫자·_ 글자, 그 외 글자", ""],
    ["[ ], [^ ], [a-z]", "글자 집합, 부정 집합, 범위. \\w \\u \\l \\d \\s는 집합 안에 쓸 수 있지만 \\W \\U \\L \\D \\S는 집합 안에서 CX_SY_INVALID_REGEX 예외를 일으켜요", ""],
    ["[[:alnum:]], [[:alpha:]], [[:blank:]], [[:cntrl:]], [[:digit:]], [[:graph:]], [[:lower:]], [[:print:]], [[:punct:]], [[:space:]], [[:unicode:]], [[:upper:]], [[:word:]], [[:xdigit:]]", "글자 종류 이름이에요. 영숫자, 문자, 공백과 탭, 제어 문자, 숫자, 공백·탭 빼고 보이는 글자, 소문자, 보이는 모든 글자, 문장 부호, 공백·탭·캐리지 리턴·줄 바꿈, 코드가 255보다 큰 유니코드 글자, 대문자, 영숫자와 _, 16진수 숫자. [ ] 안에서만 동작해서 [:digit:]은 :, d, g, i, t 글자 집합이에요. 언어와 플랫폼에 따라 달라서 조심해야 해요", ""],
    ["\\a \\f \\n \\r \\t \\v", "플랫폼에 따라 다른 제어 문자", ""],
    ["[..], [==]", "나중을 위해 예약된 문법(동치 클래스 등)", ""]
  ], ["특수 문자", "뜻", "비고"]], ["문자열 패턴의 특수 문자", [
    ["{n}, {n,m}", "단일 문자를 n번, 또는 n번 이상 m번 이하로 이어 붙여요", ""],
    ["?, *, +", "0~1번, 0번 이상, 1번 이상", ""],
    ["|", "두 식 중 하나(대안)", ""],
    ["( )", "등록이 있는 하위 그룹. 내용은 SUBMATCHES나 RESULTS의 SUBMATCHES 열, CL_ABAP_MATCHER의 GET_SUBMATCH로 읽어요", ""],
    ["(?: )", "등록 없는 하위 그룹. 묶기만 하고 레지스터에는 저장하지 않아요", ""],
    ["\\1, \\2, \\3 ...", "하위 그룹 등록 내용을 다시 가리켜요", ""],
    ["{n,m}?, *?, +?, (? ... )", "나중을 위해 예약된 문법", ""]
  ], ["특수 문자", "뜻", "비고"]], ["검색 패턴의 특수 문자", [
    ["^, $", "줄의 시작, 줄의 끝", "제어 문자(줄 바꿈)가 없으면 \\A, \\z와 같아요"],
    ["\\A, \\z", "문자열의 시작, 문자열의 끝", ""],
    ["\\Z", "\\z와 같은데 문자열 끝의 줄 바꿈은 무시해요", ""],
    ["\\<, \\>, \\b, \\B", "단어의 시작, 단어의 끝, 단어의 시작 또는 끝, 단어 안의 글자 사이", ""],
    ["(?= ), (?! )", "미리 보기 조건과 그 부정", ""],
    ["(?> )", "자르기(cut) 연산자", ""]
  ], ["특수 문자", "뜻", "비고"]], ["바꿀 텍스트의 특수 문자", [
    ["$0, $&", "일치한 부분 전체", ""],
    ["$1, $2, $3 ...", "하위 그룹 등록 내용", ""],
    ["$`", "일치한 부분 바로 앞 텍스트", ""],
    ["$'", "일치한 부분 바로 뒤 텍스트", ""]
  ], ["특수 문자", "뜻", "비고"]], ["간략 정규식(simplified)과의 차이", [
    ["*", "그대로 지원해요", ""],
    ["+", "지원하지 않아요 (일반 글자)", ""],
    ["{ }, ( )", "일반 문법에서 기능을 가지려면 \\{ \\}, \\( \\)로 써요", ""],
    ["[ ]", "그대로 지원해요", ""],
    ["|, (?= ), (?! ), (?: )", "지원하지 않아요", ""]
  ], ["일반 문법", "간략 문법", "비고"]]],
  n: ["$, &, `, '는 특수 문자라서 글자로 쓰려면 \\ 를 붙이거나 REPLACE의 VERBATIM 옵션을 써요. VERBATIM이 성능에도 좋아요.", "간략 정규식은 CL_ABAP_REGEX 안에서만 쓸 수 있어요. 입력 매개변수 simple_regex에 'X'를 주면 간략 문법으로 처리하고, FIND나 REPLACE에서 쓰려면 CL_ABAP_REGEX 오브젝트를 넘겨요. 간략 문법은 유닉스 grep 명령의 문법이에요.", "NEW나 CREATE OBJECT로 CL_ABAP_REGEX를 만들면 POSIX 정규식 인스턴스가 만들어져요. 테스트 프로그램 DEMO_REGEX에서 POSIX를 골라 시험할 수 있어요.", "이 구현은 Boost.Regex 1.31을 써요. 다른 POSIX 기반 구현과 문법과 의미가 다를 수 있어요.", "원문에 있는 일치 예제 표(패턴, 텍스트, 일치 결과)는 옮기지 않았어요."]
},
"FIND, REPLACE REGEX posix (옛)": {
  src: [],
  h: H9,
  g: [["REGEX posix", [
    ["FIND|REPLACE REGEX posix ...", "REGEX 뒤에 참조 변수 regex_ref 대신 POSIX 정규식이 든 문자형 식 posix를 써요. 일치는 leftmost-longest 규칙으로 정해요.", "PCRE 또는 참조 변수"]
  ], H9]],
  n: ["예: 'a.|[ab]+|b.*'로 'oooababboo'를 찾으면 오프셋 3의 'ababb'를 찾고, 오프셋 4의 'babboo'도 일치하지만 왼쪽 우선 규칙 때문에 선택되지 않아요.", "POSIX 정규식은 문법 검사 경고가 나고 ##regex_posix로 감출 수 있어요."]
},
"문자열 함수 regex 인수 (옛)": {
  src: [],
  h: H9,
  g: [["regex 인수", [
    ["... ( ... regex = posix ... ) ...", "pcre나 xpath를 쓸 수 있는 문자열 함수에서 regex 인수로 POSIX 정규식 문자형 식을 줘요.", "pcre = ... 인수"]
  ], H9]],
  n: ["POSIX 정규식은 greedy라서 태그 사이처럼 원하는 부분만 찾으려면 패턴을 조심해서 써야 해요."]
},
"CL_ABAP_CODEPAGE (옛)": {
  src: ["abencharacter_string_obsolete.htm"],
  h: H9,
  g: [["코드 페이지 변환", [
    ["CL_ABAP_CODEPAGE=>CONVERT_TO / CONVERT_FROM", "문자열을 코드 페이지(예: UTF-8) 표현으로 바꾸거나 되돌리는 메서드예요.", "IF_ABAP_CONV_OUT~CONVERT / IF_ABAP_CONV_IN~CONVERT"],
    ["IF_ABAP_CODEPAGE", "클래스 오브젝트에 접근하는 인터페이스예요.", "CL_ABAP_CONV_CODEPAGE 계열"]
  ], H9]],
  n: ["IF_ABAP_CONV_OUT, IF_ABAP_CONV_IN의 CONVERT 메서드가 더 안정적이라서 옛 클래스를 대신해요.", "SEARCH에서 FIND로 옮길 때의 차이는 [[SEARCH]]에 정리했어요."]
}
});
}
