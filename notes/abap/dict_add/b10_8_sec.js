// ===== 원본 전체 묶음 10-8g: ABAP 보안 노트 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["보안: 외부 입력에 의한 위험 (SQL 인젝션 등)","abenabap_security.htm","gdl",0,"ABAP 프로그램 보안 문제 대부분은 UI, 파라미터 인터페이스, 영속 저장소에서 들어온 외부 입력을 확인 없이 문장에 동적으로 쓸 때 생겨요. 외부 입력은 항상 검사하거나 이스케이프해요. SQL 인젝션 5가지 경우를 이 항목이 설명해요.","\" 위험: 외부 입력을 문자열로 이어 붙인 동적 WHERE\nDATA(gv_cond) = `CARRID = '` && gv_input && `'`.\n\n\" 안전: 따옴표 처리 메서드로 이스케이프해요\ngv_cond = `CARRID = ` && cl_abap_dyn_prg=>quote( gv_input ).\nSELECT SINGLE * FROM scarr WHERE (gv_cond) INTO @DATA(gs_scarr).","다른 위험은 [[보안: 동적 호출·디렉터리 탐색·시스템 명령·XSS]], [[보안: ABAP 명령 인젝션 (프로그램 생성)]], [[보안: 그 밖의 위험 (권한·사용자·시스템·클라이언트·코드 숨기기)]]를 봐요."]
);
Object.assign(DETAIL, {
"보안: 외부 입력에 의한 위험 (SQL 인젝션 등)": {
  lvl: "기본", pre: ["가이드라인: 동적 프로그래밍"],
  p: ["보안 노트는 부적절하게 쓰면 보안 구멍이 되는 프로그래밍 기법을 모은 거예요. 확장 프로그램 검사의 보안 검사(CVA, 코드 취약점 분석 애드온)가 개발자를 도와주고, 고객 시스템에서는 별도 라이선스가 필요해요.", "위험은 문장 전체나 일부, 문장 안의 대상이 동적으로 지정되어 정적 검사를 받지 않을 때 생겨요. 예를 들어 ABAP 파일 인터페이스에서 변수로 파일 이름을 주는 것이 일반적이고, ADBC는 동적 SQL만 쓰는 프레임워크이고, 많은 경우의 수를 줄이려고 정보를 동적으로 주기도 해요. 동적 정보가 프로그램 안에서 완전히 만들어지면 악의가 없는 개발자 기준으로 위험하지 않고, 일부라도 UI, 파라미터 인터페이스, 저장소에서 온 것이면 위험해요. 피해는 예외 발생, 시스템 자원 고갈(서비스 거부 공격), 영속 데이터 조작까지 다양해요. 이 원칙은 인터널 테이블의 동적 WHERE 같은 나열되지 않은 경우에도 똑같이 적용돼요. 악의적인 개발자가 동적 정보로 만든 백도어는 프로그램 밖에서 온 입력이 아니라서 정적 검사로 못 잡고, 2인 코드 검토가 사실상 유일한 해법이에요."],
  g: [
    ["SQL 인젝션이 생기는 5가지 경우", [
      ["동적 토큰 (ABAP SQL)", "ABAP SQL은 거의 모든 절을 괄호 안 데이터 객체 내용으로 동적으로 줄 수 있어요. 일부라도 프로그램 밖에서 오면 허용되지 않는 DB 테이블 접근, 허용되지 않는 테이블 칼럼 접근, 동적 WHERE 조건 조작, 동적 변경 표현식 조작이 생길 수 있어요.", "테이블 이름과 칼럼은 CL_ABAP_DYN_PRG로 허용 목록(include list)과 비교해요(예: CHECK_TABLE_NAME_STR로 비행 데이터 모델 테이블만 허용). 값은 QUOTE 메서드로 앞뒤에 따옴표를 붙여요. 동적 토큰에서는 값을 리터럴로 쓰기보다 ABAP 데이터 객체 이름을 오퍼랜드로 쓰는 편이 더 안전해요. GROUP BY, HAVING에도 같은 조언이 적용돼요."],
      ["ADBC", "SQL 문을 문자열로 ADBC 객체에 넘겨 DB로 전달해요. 문 일부라도 밖에서 오면 위험해요.", "밖에서 온 부분을 최소화해요. 문자열을 이어 붙이지 말고 ? 자리 표시자와 SET_PARAM 메서드로 파라미터 바인딩을 써요. 안 되면 CL_ABAP_DYN_PRG로 검사하고 필요하면 이스케이프(QUOTE)해요. 파라미터에 연결하면 값을 이스케이프할 필요가 없어요."],
      ["AMDP", "AMDP는 DB 프로시저(현재 대개 SAP HANA용 SQLScript)를 만들고 호출해요. 내용과 보안은 ABAP이 책임지지 않아요. DB 프로시저에 동적 부분이 있거나 ABAP에서 확인할 수 없는 다른 DB 프로시저를 부르면 위험해요.", "AMDP 메서드의 보안을 점검하는 테스트 도구는 현재 없어서 개발자 책임이고 2인 점검(코드 인스펙션)이 유용해요. 동적 기법 사용은 강하게 말려요. 동적 부분이 있어 밖의 입력과 결합하면 SQL 인젝션이 될 수 있는 AMDP 메서드는 그렇다고 표시해서 호출자가 검사할 수 있게 해요. 동적 부분에 형식 파라미터가 주입되면 검사·이스케이프하지 않은 외부 입력을 넘기면 안 돼요. 다른 언어로 구현한 것을 ABAP에서 부르는 모든 곳에 원칙적으로 같은 설명이 적용돼요."],
      ["Object Services", "Object Services 쿼리 서비스에는 필터 조건을 문자열로 넘겨요. 일부라도 밖에서 오면 ABAP SQL의 동적 WHERE 조건 조작과 같은 위험이 있어요.", "파라미터 목록(파라미터 바인딩)을 쓰거나 CL_ABAP_DYN_PRG로 해당 부분을 이스케이프해요."],
      ["제네릭 프로그래밍", "제네릭 프로그래밍(프로그램 생성)은 동적 프로그래밍 중 가장 안전하지 않아요. ABAP 문 인젝션은 동적 프로그래밍의 모든 개별 보안 위험(특히 SQL 인젝션)을 포함해요.", "더 제네릭할수록 외부 입력을 이용한 SQL 인젝션을 막기 어려워요. ADBC가 나오기 전에는 GENERATE SUBROUTINE POOL로 만든 프로그램 안의 정적 내장 Native SQL이 Native SQL에 동적 부분을 만드는 유일한 방법이었어요."]
    ], ["경우", "위험", "대처"]]
  ],
  n: [
    "CL_ABAP_DYN_PRG 클래스와 내장 함수 escape가 동적 내용을 검사·이스케이프하는 표준 도구예요.",
    "나머지 옵션과 주의는 [[보안: 외부 입력에 의한 위험 (SQL 인젝션 등), 세부]]에 모아 뒀어요."
  ],
  chk: [
    "각 SQL 인젝션 하위 유형의 구체적 예제 코드와 CL_ABAP_DYN_PRG 메서드의 전체 목록은 이 요약에서 일부만 다뤘어요. 서버에서 클래스의 메서드를 확인해요."
  ],
  src: [
    "abenabap_security.htm",
    "abendynamic_programming_scrty.htm",
    "abensql_injections_scrty.htm",
    "abensql_inj_dyn_tokens_scrty.htm",
    "abensql_inj_adbc_scrty.htm",
    "abensql_inj_amdp_scrty.htm",
    "abensql_inj_os_query_scrty.htm",
    "abensql_inj_gen_prog_scrty.htm"
  ]
},
});

D.push(
["보안: 동적 호출·디렉터리 탐색·시스템 명령·XSS","abendyn_call_scrty.htm","gdl",0,"외부 입력이 호출 대상 이름, 파일 이름, 운영체제 명령, HTML에 쓰이면 의도하지 않은 프로그램이 호출되거나 허용되지 않은 파일에 접근하거나 시스템 명령이 실행되거나 스크립트가 심어져요. 허용 목록 비교, 파일 이름 검증, SXPG 프레임워크, escape 함수로 막아요.","\" 동적 호출: 허용 목록과 비교\nDATA(gv_tcode) = cl_abap_dyn_prg=>check_whitelist_str( val = gv_input whitelist = gt_allowed ).\nCALL TRANSACTION gv_tcode WITH AUTHORITY-CHECK AND SKIP FIRST SCREEN.\n\n\" HTML 출력: 이스케이프\nDATA(gv_html) = |<p>{ escape( val = gv_input format = cl_abap_format=>e_html_text ) }</p>|.","동적 호출 문법은 호출 묶음의 항목을, 파일 문장은 파일 묶음의 항목을 봐요."]
);
Object.assign(DETAIL, {
"보안: 동적 호출·디렉터리 탐색·시스템 명령·XSS": {
  lvl: "기본", pre: [],
  g: [
    ["위험과 대처", [
      ["동적 호출 (Dynamic Calls)", "호출 대상 이름을 문자형 데이터 객체 내용으로 줄 때 일부라도 밖에서 오면 의도하지 않은 단위가 호출돼요. 유일한 대처는 허용 목록(include list) 비교예요.", "CL_ABAP_DYN_PRG의 CHECK_WHITELIST_STR, CHECK_WHITELIST_TAB을 써요. 위험한 위치: SUBMIT의 동적 프로그램, CALL TRANSACTION·LEAVE TO TRANSACTION의 동적 트랜잭션, CALL METHOD의 동적 클래스·메서드, CREATE OBJECT의 동적 클래스, CALL FUNCTION의 동적 함수 모듈(특히 RFC), PERFORM의 동적 서브루틴·프로그램, 내부 문장 CALL의 동적 시스템 함수. 프로그램 호출에서는 현재 사용자의 권한 검사도 충분히 해요."],
      ["디렉터리 탐색 (Directory Traversal)", "파일 인터페이스 문장과 시스템 클래스에서 실제 파일 이름을 문자형 데이터 객체로 줄 때 일부라도 밖에서 오면 권한 없는 파일이나 경로에 접근할 수 있어요.", "위험한 위치는 OPEN DATASET, DELETE DATASET의 파일 이름과 CL_ABAP_FILE_UTILITIES의 메서드 CREATE_UTF8_FILE_WITH_BOM에 넘기는 파일 이름이에요. 파일 이름을 직접 검증하거나 함수 모듈 FILE_VALIDATE_NAME으로 검증해요(실제 파일 이름이 논리 파일 이름이나 유효한 디렉터리와 맞는지 확인하며, 일치하는 파일 이름이나 논리 경로를 트랜잭션 FILE 또는 SF01로 만들어 둔 것이 전제예요). 논리 파일 이름만 쓰고 FILE_GET_NAME으로만 실제 이름을 만들면 보통 검증이 필요 없어요. 파일 접근 권한 검사도 충분히 해요."],
      ["시스템 명령 인젝션", "외부 입력이 운영체제 명령으로 전달되는 공격이에요. 애플리케이션 계층에서는 SXPG 프레임워크 함수 모듈 파라미터, OPEN DATASET의 FILTER 추가, 내부 문장 CALL로 시스템 함수 SYSTEM을 쓸 때 일어나고, 프레젠테이션 계층에서는 관련 메서드·클래스·함수 모듈의 파라미터로 일어나요.", "AS 인스턴스 호스트에서 OS 명령을 실행하는 권장 방법은 SXPG 프레임워크뿐이에요. 함수 풀 SXPG의 함수 모듈에는 미리 정의된 논리 명령 이름만 넘길 수 있고(허용 목록 역할, 권한 검사 수행), 추가 파라미터는 검사하기 쉬워요. 나머지 두 방법(FILTER, CALL 'SYSTEM')은 외부 입력이 없어도 안전하지 않아서 피해요. SYSTEM 함수 호출은 프로파일 파라미터 rdisp/call_system으로 끌 수 있고 꺼야 해요(끄면 런타임 오류). 외부 명령이나 일부를 확인 없이 OS에 넘기지 않아요. 예: ping을 SYSTEM 대신 SXPG_CALL_SYSTEM과 논리 명령 PING으로 바꾸고 횟수를 10으로 제한해 서비스 거부를 막아요."],
      ["크로스 사이트 스크립팅 (XSS)", "조작된 HTML 페이지로 웹 서버를 공격하는 방법이에요. 보통 ABAP 개발자는 SAPUI5, Web Dynpro, 웹 서비스 같은 프레임워크가 보안을 책임지므로 HTML을 직접 만들지 않아요.", "프레임워크 없이 ICF(트랜잭션 SICF) 등으로 직접 HTML을 만들 때만 프로그램이 책임져요. 이때 내장 함수 escape를 가장 많이 써요. CL_HTTP_UTILITY, CL_HTTP_SERVER, CL_HTTP_CLIENT의 이스케이프 방법은 obsolete라 쓰지 않아요. 예외로 BSP는 HTMLB 라이브러리에서 <htmlb:content forceEncode=\"ENABLED\">를 설정하고 design 속성에 CLASSIC, DESIGN2002 같은 obsolete 값을 쓰지 않아요."]
    ], ["위험", "내용", "대처"]]
  ],
  n: [
    "외부에서 온 입력을 확인하거나 이스케이프하는 원칙은 여기 나열되지 않은 모든 경우에도 적용돼요."
  ],
  src: [
    "abendyn_call_scrty.htm",
    "abendyn_file_scrty.htm",
    "abensys_comm_injections_scrty.htm",
    "abenxss_scrty.htm"
  ]
},
});

D.push(
["보안: ABAP 명령 인젝션 (프로그램 생성)","abengeneric_prog_scrty.htm","gdl",0,"GENERATE SUBROUTINE POOL, INSERT REPORT로 프로그램을 만들 때 외부 입력이 생성 코드에 섞이면 악의적인 ABAP 코드가 실행돼요. 다른 동적 기법을 먼저 시도하고, 꼭 쓰면 동적 부분을 최소로 하고, 개발 권한 검사를 하고, 로그를 켜 둬요.","\" 위험한 예: 입력한 소스를 그대로 생성·실행해요\nGENERATE SUBROUTINE POOL gt_source NAME DATA(gv_prog).\n\n\" 최소 조치: 개발 권한이 있는 사용자만 허용해요\nAUTHORITY-CHECK OBJECT 'S_DEVELOP'\n  ID 'DEVCLASS' FIELD '$TMP'\n  ID 'OBJTYPE'  FIELD 'PROG'\n  ID 'ACTVT'    FIELD '02'.","프로그램 생성 문장은 [[동적 프로그램 개발 (소스·텍스트 요소·화면 만들기)]]를 봐요."]
);
Object.assign(DETAIL, {
"보안: ABAP 명령 인젝션 (프로그램 생성)": {
  lvl: "기본", pre: [],
  g: [
    ["ABAP 명령 인젝션", [
      ["위험", "GENERATE SUBROUTINE POOL과 INSERT REPORT는 실행 가능한 ABAP 코드를 만드는데, 그 일부가 프로그램 밖에서 올 수 있어요. 외부에서 온 부분이 많을수록 검사가 어려워요.", "ABAP 명령 인젝션은 제네릭 프로그래밍에서 생길 수 있는 위험이고, 개별 보안 위험(SQL 인젝션 등)을 모두 포함해요."],
      ["대처", "프로그램 생성 이전에 다른 동적 기법을 모두 시도해요. 꼭 써야 하면 동적 부분을 최소로 해요.", "영속적으로 저장한 양식(form)에서 자리 표시자만 동적 부분으로 바꾸고 나머지는 정적으로 검사할 수 있게 하면 유용해요. 자리 표시자에 들어갈 내용이 밖에서 오면 양식에서 쓰이는 방식에 맞게 검사해요."],
      ["로깅", "프로파일 파라미터 abap/dyn_abap_log로 GENERATE SUBROUTINE POOL, INSERT REPORT, DELETE REPORT를 통한 모든 동적 소스 변경을 기록해요.", "DB 테이블 DYNABAPHDR에 이벤트가 쌓이고 프로그램 RDYNABAP_SHOW로 확인해요. 개발 도구도 이 문장을 쓰므로 비개발 시스템에서만 의미가 있어요."]
    ], ["항목", "내용", "참고"]]
  ],
  n: [
    "최악의 예: 프로그램 권한이 있는 모든 사용자가 소스를 입력해 실행할 수 있는 프로그램이에요. 최소한 현재 사용자의 개발 권한(S_DEVELOP)을 검사하거나, 개발 시스템과 운영 시스템인지를 확인해요. 입력된 코드 자체를 검사하는 것은 어려워요."
  ],
  src: [
    "abengeneric_prog_scrty.htm"
  ]
},
});

D.push(
["보안: 그 밖의 위험 (권한·사용자·시스템·클라이언트·코드 숨기기)","abenother_programming_scrty.htm","gdl",0,"외부 입력과 별개의 위험이에요. 권한 검사를 빠뜨리지 않고, sy-uname, sy-host, sy-sysid, sy-mandt로 프로그램 흐름을 바꾸지 않고(백도어가 돼요), 다른 클라이언트 데이터에 접근하지 않고, 정적 검사를 피하려는 코드 숨기기를 하지 않아요.","\" 백도어가 되는 코드 (이렇게 쓰지 않아요)\n\" IF sy-uname = 'DEVELOPER'. ... ENDIF.\n\n\" 현재 사용자 이름이 필요하면 조작하기 어려운 방법으로\nDATA(gv_user) = cl_abap_syst=>get_user_name( ).","권한 검사 문장은 [[AUTHORITY-CHECK]], 클라이언트 처리는 [[가이드라인: 데이터 저장 (영속 저장, DB 접근, 클라이언트, 공유 메모리)]]를 봐요."]
);
Object.assign(DETAIL, {
"보안: 그 밖의 위험 (권한·사용자·시스템·클라이언트·코드 숨기기)": {
  lvl: "기본", pre: ["AUTHORITY-CHECK", "가이드라인: 데이터 저장 (영속 저장, DB 접근, 클라이언트, 공유 메모리)"],
  g: [
    ["위험과 대처", [
      ["권한 검사 부족", "충분한 권한 검사는 안전한 ABAP 프로그래밍의 중요한 부분이에요. 암묵적 검사가 없는 곳은 AUTHORITY-CHECK로 명시적으로 막고 결과를 신중히 분석해요.", "암묵적 검사가 있는 곳: CALL TRANSACTION(WITH AUTHORITY-CHECK 추가), LEAVE TO TRANSACTION, 호출된 프로그램에 권한 그룹이 있는 SUBMIT, ABAP 파일 인터페이스의 자동 검사예요. 없는 곳: WITH AUTHORITY-CHECK 없는 CALL TRANSACTION(테이블 TCDCOUPLES에 맞는 항목이 없을 때), 권한 그룹이 없는 프로그램의 SUBMIT, DB 테이블에 대한 SQL 읽기예요. 권한, 권한 객체 같은 SAP 권한 개념의 모든 구성 요소가 정의되어 있어야 하고 검사 표시자도 알맞게 설정해야 해요."],
      ["사용자 의존 프로그램 흐름", "프로그램 동작을 사용자 이름으로 제어하면 백도어가 되거나 개발 중 테스트용으로 남은 코드일 수 있어요. 논리식에서 sy-uname을 질의하는 것은 (미리 정의된 몇몇 사용자 이름을 빼면) 하지 않아요.", "AUTHORITY-CHECK의 USER 추가는 권한이 큰 사용자를 지정해 검사를 우회하는 데 악용될 수 있어요. 함수 모듈 AUTHORITY_CHECK, SU_RAUTH_CHECK_FOR_USER도 비슷해서 보통 로컬에서 쓰지 않고, 원격 시스템에서 현재 사용자의 권한을 보려고 RFC로 부르는 정도가 유용해요. USER 뒤에 sy-uname을 명시하는 것은 대개 중복이고 디버거 등에서 미리 조작될 수 있어요. 밖에서 받은 사용자 이름은 쓰지 않고 쓸 때는 신중히 검사해요. 현재 사용자 이름이 필요하면 sy-uname보다 CL_ABAP_SYST의 GET_USER_NAME 메서드가 조작하기 어려워요. SUBMIT VIA JOB의 USER는 권한 객체 S_BTCH_NAM이 검사하므로 위험하지 않아요."],
      ["시스템 의존 프로그램 흐름", "sy-host, sy-sysid, sy-mandt로 프로그램 동작을 제어하면 사용자 의존 흐름처럼 백도어가 될 수 있어요. 이런 코드는 피하고 알맞은 API나 완전히 분리한 구현을 써요.", "꼭 필요하면 프로그램에 특별 면제를 받아 보안 테스트를 통과해야 해요. BAdI SLIN_BADI_SEC_BACKDOOR를 구현하면 이 검사를 받을 시스템 필드를 더 정의할 수 있어요."],
      ["클라이언트 독립 DB 접근", "클라이언트는 자기 완결 단위예요. ABAP SQL에서 USING으로 다른 클라이언트로 전환하거나 obsolete인 CLIENT SPECIFIED로 암묵적 클라이언트 처리를 끄는 것은 다른 클라이언트 데이터 보안에 대한 심각한 공격으로 봐요.", "Native SQL과 AMDP에는 암묵적 클라이언트 처리가 없어서 접근 조건에 클라이언트를 명시해야 하고, 현재 클라이언트가 아닌 값을 주면 남의 데이터에 접근해요. 클라이언트 독립 접근은 시스템 클라이언트의 시스템 프로그램에서만 허용돼요."],
      ["ABAP 소스 코드 숨기기", "바로 할 수 있는 일을 의도를 감추는 우회 경로로 처리하면 코드가 숨겨진 거예요. 정적으로 줄 수 있는 정보를 동적 기법으로 주는 것이 대표적이에요.", "숨기는 이유는 정적 검사(오탐)를 피하려는 것과 백도어를 감추려는 악의적인 것이 있어요. 모든 종류의 숨긴 코드는 보안 위험이에요. 정적 검사를 숨긴 코드로 우회하지 말고 오탐은 면제(exemption) 같은 다른 방법으로 처리해요. 숨긴 코드는 보통 2인 코드 검토로만 찾을 수 있어요. 예: ASSIGN (`SY-UNAME`)으로 sy-uname을 동적으로 읽는 악의적 코드, 이미 XSS를 막은 메서드 결과 HTML을 보안 검사 오탐을 피하려고 필드 심볼에 동적 할당하는 선의의 코드."]
    ], ["위험", "내용", "대처"]]
  ],
  src: [
    "abenother_programming_scrty.htm",
    "abenauthority_scrty.htm",
    "abenuser_dependent_scrty.htm",
    "abensystem_dependent_scrty.htm",
    "abenclient_dependent_scrty.htm",
    "abenobscure_code_scrty.htm"
  ]
},
});
