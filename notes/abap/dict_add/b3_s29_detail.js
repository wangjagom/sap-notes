// ===== 묶음 29: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["POSIX 정규식 문법 (옛), 세부","abenregular_expressions_obsolete.htm","str",1,"POSIX 정규식 문법 (옛)의 나머지 옵션과 주의를 모아 둬요.","",""],
["POSIX 정규식 문법 (옛), 세부 2","abenregular_expressions_obsolete.htm","str",1,"POSIX 정규식 문법 (옛)의 나머지 옵션과 주의를 모아 둬요.","",""],
["옛 시스템 필드 (sy-appli, sy-ttabc 등), 세부","abenbuilt_in_obsolete.htm","d",1,"옛 시스템 필드 (sy-appli, sy-ttabc 등)의 나머지 옵션과 주의를 모아 둬요.","",""],
["Context (옛), 세부","abencontext.htm","d",1,"Context (옛)의 나머지 옵션과 주의를 모아 둬요.","",""],
["CDS: DEFINE VIEW (DDIC-based View, 쓰지 말 것), 세부","abencds_define_view_v1.htm","cds",1,"CDS: DEFINE VIEW (DDIC-based View, 쓰지 말 것)의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"POSIX 정규식 문법 (옛), 세부": {
  lvl: "심화", pre: ["POSIX 정규식 문법 (옛)"],
  g: [
    ["바꿀 텍스트의 특수 문자", [
      ["$0, $&", "일치한 부분 전체", ""],
      ["$1, $2, $3 ...", "하위 그룹 등록 내용", ""],
      ["$`", "일치한 부분 바로 앞 텍스트", ""],
      ["$'", "일치한 부분 바로 뒤 텍스트", ""]
    ], ["특수 문자", "뜻", "비고"]],
    ["간략 정규식(simplified)과의 차이", [
      ["*", "그대로 지원해요", ""],
      ["+", "지원하지 않아요 (일반 글자)", ""],
      ["{ }, ( )", "일반 문법에서 기능을 가지려면 \\{ \\}, \\( \\)로 써요", ""],
      ["[ ]", "그대로 지원해요", ""],
      ["|, (?= ), (?! ), (?: )", "지원하지 않아요", ""]
    ], ["일반 문법", "간략 문법", "비고"]],
    ["단일 문자 패턴의 특수 문자 (이어서)", [
      ["[[:alnum:]], [[:alpha:]], [[:blank:]], [[:cntrl:]], [[:digit:]], [[:graph:]], [[:lower:]], [[:print:]], [[:punct:]], [[:space:]], [[:unicode:]], [[:upper:]], [[:word:]], [[:xdigit:]]", "글자 종류 이름이에요. 영숫자, 문자, 공백과 탭, 제어 문자, 숫자, 공백·탭 빼고 보이는 글자, 소문자, 보이는 모든 글자, 문장 부호, 공백·탭·캐리지 리턴·줄 바꿈, 코드가 255보다 큰 유니코드 글자, 대문자, 영숫자와 _, 16진수 숫자. [ ] 안에서만 동작해서 [:digit:]은 :, d, g, i, t 글자 집합이에요. 언어와 플랫폼에 따라 달라서 조심해야 해요", ""],
      ["\\a \\f \\n \\r \\t \\v", "플랫폼에 따라 다른 제어 문자", ""],
      ["[..], [==]", "나중을 위해 예약된 문법(동치 클래스 등)", ""]
    ], ["특수 문자", "뜻", "비고"]]
  ],
  n: [
    "이어지는 내용은 [[POSIX 정규식 문법 (옛), 세부 2]]에 있어요."
  ]
},
"POSIX 정규식 문법 (옛), 세부 2": {
  lvl: "심화", pre: ["POSIX 정규식 문법 (옛)"],
  g: [
    ["문자열 패턴의 특수 문자 (이어서)", [
      ["{n,m}?, *?, +?, (? ... )", "나중을 위해 예약된 문법", ""]
    ], ["특수 문자", "뜻", "비고"]],
    ["주의 더 보기", [
      ["주의 1", "이 구현은 Boost.Regex 1.31을 써요. 다른 POSIX 기반 구현과 문법과 의미가 다를 수 있어요.", ""],
      ["주의 2", "원문에 있는 일치 예제 표(패턴, 텍스트, 일치 결과)는 옮기지 않았어요.", ""]
    ]]
  ]
},
"옛 시스템 필드 (sy-appli, sy-ttabc 등), 세부": {
  lvl: "심화", pre: ["옛 시스템 필드 (sy-appli, sy-ttabc 등)"],
  g: [
    ["R/2 시절에서 남은 값 없는 필드 (이어서)", [
      ["sy-marky", "R/2 옛 문장 MARK의 현재 줄 글자예요.", "쓰지 않아요"],
      ["sy-msgli, sy-sfnam", "문서화되지 않은 필드예요.", "쓰지 않아요"],
      ["sy-pagct", "R/2의 리스트당 최대 페이지 수예요.", "쓰지 않아요"],
      ["sy-sponr, sy-tfdsn", "R/2에서 TRANSFER로 스풀 파일을 처리할 때 쓰던 번호, 익스트랙트 외부 파일 이름이에요.", "쓰지 않아요"],
      ["sy-tmaxl, sy-tname, sy-toccu, sy-tpagi, sy-ttabc, sy-ttabi", "인터널 테이블의 최대 항목 수, 읽고 쓴 테이블 이름, 처음 메모리 요구량, 페이징 영역 저장 여부, 마지막 읽은 줄 인덱스, 프로그램 메모리 내 오프셋이에요. 안 채워져요.", "sy-tabix, DESCRIBE TABLE ... LINES, lines( )"],
      ["sy-willi, sy-winco, sy-windi, sy-winro, sy-winsl", "상세 목록(GUI 창)의 선택 줄 번호, 커서 위치(열·행), 리스트 인덱스, 선택 줄 내용이에요.", "각각 sy-lilli, sy-cucol, sy-lsind, sy-curow, sy-lisel"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]],
    ["R/2 시절에서 남은 값 없는 필드 (이어서)", [
      ["sy-winx1, sy-winx2, sy-winy1, sy-winy2", "상세 목록 창 좌표예요. 더 쓰지 않아요.", "쓰지 않아요"]
    ], ["옛 형태", "설명", "지금 쓰는 형태"]]
  ]
},
"Context (옛), 세부": {
  lvl: "심화", pre: ["Context (옛)"],
  g: [
    ["Context 버퍼 (이어서)", [
      ["성능", "E 버퍼가 가장 빨라요. DEMAND가 요청한 값을 한 번에 찾을 수 있어서예요. 대신 I 버퍼보다 적은 결과가 나올 수 있어요.", ""]
    ], ["항목", "설명", "비고"]]
  ]
},
"CDS: DEFINE VIEW (DDIC-based View, 쓰지 말 것), 세부": {
  lvl: "심화", pre: ["CDS: DEFINE VIEW (DDIC-based View, 쓰지 말 것)"],
  g: [
    ["View Entity와 문법 차이 (대표)", [
      ["뷰 이름", "DDIC View 이름 + CDS 엔티티 이름 두 개", "View Entity는 하나"],
      ["SELECT *", "됨(조인·UNION이 없을 때)", "View Entity는 안 돼요."],
      ["파라미터", ":pname 또는 $parameters.pname", "View Entity는 $parameters.pname만"],
      ["리터럴", "#domain.'값' / :domain.'값' 처럼 Domain 접두사", "View Entity는 타입 리터럴"],
      ["클라이언트·버퍼", "어노테이션으로 지정", "View Entity는 자동·엔티티 버퍼"],
      ["확장", "EXTEND VIEW (Append View)", "EXTEND VIEW ENTITY"]
    ], ["항목", "DDIC-based View", "View Entity"]]
  ]
}
});
