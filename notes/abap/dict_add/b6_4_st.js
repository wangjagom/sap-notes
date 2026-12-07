// ===== 원본 전체 묶음 6: 데이터·통신 인터페이스 (4) XSLT와 Simple Transformation (ST) =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
// ST 예제는 XML 속성을 작은따옴표로 써요(XML에서 큰따옴표와 똑같이 쓸 수 있어요).
D.push(
["XSL Transformation (XSLT, 항등 변환 ID)","abenabap_xslt.htm","ext",0,"XSLT로 쓴 Repository 변환 프로그램이에요. 본래 XML → XML 변환이지만, CALL TRANSFORMATION으로 부르면 asXML을 중간 형식으로 써서 ABAP 데이터를 바로 넣고 받을 수 있어요. SAP이 주는 항등 변환 ID는 ABAP 데이터를 asXML(또는 asJSON)로, 그 반대로 바꿔 줘요.","\" 항등 변환 ID: ABAP → asXML\nCALL TRANSFORMATION id\n     SOURCE flight = ls_sflight\n     RESULT XML DATA(lv_xml).\n\n\" 직접 만든 XSLT (STRANS에서 작성한 ZXSL_FLIGHT)\nCALL TRANSFORMATION zxsl_flight\n     SOURCE XML lv_xml\n     RESULT XML DATA(lv_html).",""],
["ST: Simple Transformation 개요·프로그램 구조","abenabap_st.htm","ext",0,"Simple Transformation(ST)은 ABAP 데이터 ↔ XML 직렬화·역직렬화만 하는 SAP의 선언형 변환 언어예요. 한 ST 프로그램이 양쪽 방향을 함께 정의하고, XML을 순서대로 한 번만 읽어서 큰 데이터에도 빨라요. STRANS에서 만들고 CALL TRANSFORMATION으로 불러요.","<?sap.transform simple?>\n<tt:transform xmlns:tt='http://www.sap.com/transformation-templates'>\n  <tt:root name='CARRIERS'/>\n  <tt:template>\n    <Carriers>\n      <tt:loop ref='.CARRIERS'>\n        <Carrier>\n          <tt:attribute name='id' value-ref='CARRID'/>\n          <tt:value ref='CARRNAME'/>\n        </Carrier>\n      </tt:loop>\n    </Carriers>\n  </tt:template>\n</tt:transform>\n\n\" ABAP 쪽\nCALL TRANSFORMATION zst_carriers\n     SOURCE carriers = lt_scarr\n     RESULT XML DATA(lv_xml).",""],
["ST: tt:type (타입 정의)","abenst_tt_type.htm","ext",0,"ST 프로그램 안에서 데이터 루트에 줄 타입을 정의해요. 기본·구조·테이블 타입을 만들 수 있고, 일부나 전부를 제네릭으로 둘 수 있어요. 보통은 ABAP Dictionary나 전역 클래스 타입을 그대로 참조해요.","<tt:type name='T_FLIGHT' line-type='?'>\n  <tt:node name='CARRID' type='C' length='3'/>\n  <tt:node name='CONNID' type='N' length='4'/>\n  <tt:node name='PRICE'  type='P' length='8' decimals='2'/>\n</tt:type>\n<tt:root name='FLIGHTS' type='def:T_FLIGHT'\n         xmlns:def='http://www.sap.com/abapxml/types/defined'/>",""],
["ST: tt:root, tt:parameter, tt:variable (데이터 선언)","abenst_data_declarations.htm","ext",0,"ST 프로그램의 데이터 세 가지예요. tt:root는 CALL TRANSFORMATION의 SOURCE·RESULT와 묶이는 ABAP 데이터 접점(데이터 루트), tt:parameter는 PARAMETERS로 값을 받는 형식 파라미터, tt:variable은 ST 안에서만 쓰는 지역 변수예요.","<tt:root name='FLIGHT' type='ddic:SFLIGHT'\n         xmlns:ddic='http://www.sap.com/abapxml/types/dictionary'/>\n<tt:parameter name='MODE' kind='in' val='C(\\'S\\')'/>\n<tt:variable name='COUNT' val='I(0)'/>\n\n\" ABAP 쪽\nCALL TRANSFORMATION zst_flight\n     PARAMETERS mode = 'L'\n     SOURCE flight = ls_sflight\n     RESULT XML DATA(lv_xml).",""],
["ST: 데이터 노드 주소 (tt:ref, $ref, .root)","abenst_addressing.htm","ext",0,"ST에서 ABAP 데이터는 데이터 루트에서 뻗는 트리의 노드(데이터 노드)로 다뤄요. 어느 위치에서나 '현재 노드(current node)'를 하나 정할 수 있고, 거기서부터 하위 노드를 이름 사슬(a.b.c)로 가리켜요.","<tt:template>\n  <Flight tt:ref='FLIGHT'>          <!-- 현재 노드 = FLIGHT -->\n    <Carrier tt:value-ref='CARRID'/> <!-- = $ref.CARRID -->\n    <Conn    tt:value-ref='CONNID'/>\n    <Mode><tt:write var='MODE'/></Mode>\n  </Flight>\n  <Again tt:value-ref='.FLIGHT.FLDATE'/> <!-- .으로 루트 직접 -->\n</tt:template>",""],
["ST: 리터럴 요소·속성·텍스트·네임스페이스","abenst_xml_literals.htm","ext",0,"ST 템플릿 안에서 tt 네임스페이스가 아닌 XML 요소와 속성, 글자는 '리터럴'이에요. 직렬화 때는 그대로 쓰고, 역직렬화 때는 들어온 XML과 하나씩 비교해 소비해요. tt:lax, tt:extensible로 비교를 느슨하게 하고, tt:attribute로 값이 데이터에서 오는 속성을, tt:namespace로 네임스페이스 선언을 다뤄요.","<Carrier tt:lax='on' tt:extensible='deep-static'>\n  <tt:attribute name='id' value-ref='CARRID'/>\n  <tt:namespace name='x'/>\n  <Name tt:value-ref='CARRNAME'/>\n  <Note><tt:text>fixed</tt:text></Note>\n</Carrier>",""],
["ST: tt:value (값 변환, map, length, xsd-type, option)","abenst_tt_value_elementary.htm","ext",0,"현재 노드에 묶인 기본 ABAP 값을 asXML 규칙에 따라 XML 값으로 쓰고(직렬화) 읽어요(역직렬화). map으로 값 바꾸기, length로 길이 제한, xsd-type으로 범위 검증, option으로 형식(날짜, boolean, GUID 등)을 바꿀 수 있어요.","<Price tt:value-ref='PRICE' option='decimals(2)'/>\n<Smoker>\n  <tt:value ref='SMOKER' option='format(boolean)'/>\n</Smoker>\n<Class>\n  <tt:value ref='CLASS'\n            map=\"val('Y') = xml('Economy'), val('C') = xml('Business')\"/>\n</Class>\n<Seats>\n  <tt:value ref='SEATSMAX' xsd-type='int' xsd-minInclusive='0'/>\n</Seats>",""],
["ST: tt:loop, tt:copy (인터널 테이블·asXML)","abenst_tt_loop.htm","ext",0,"tt:loop는 인터널 테이블을 줄마다 돌며 현재 노드를 지금 줄로 정해요. 역직렬화 때는 테이블을 비우고, XML이 맞는 동안 줄을 하나씩 만들어 채워요. tt:copy는 노드 전체를 asXML 모양 그대로 쓰고 읽어요.","<Flights>\n  <tt:loop ref='.FLIGHTS' name='f'>\n    <Flight>\n      <Carrier tt:value-ref='$f.CARRID'/>\n      <Date    tt:value-ref='FLDATE'/>\n    </Flight>\n  </tt:loop>\n</Flights>\n<Raw><tt:copy ref='.EXTRA'/></Raw>",""],
["ST: 대입·변수 (tt:assign, tt:cast, tt:clear, tt:write, tt:read)","abenst_assignments.htm","ext",0,"ST 안에서 데이터 루트·변수·파라미터에 값을 넣고(tt:assign), 참조를 다운캐스트하고(tt:cast), 초기화하고(tt:clear), 변수 값을 XML에 쓰거나(tt:write) XML 값을 변수로 읽어요(tt:read, tt:read-write).","<tt:assign to-var='COUNT' val='I(1)'/>\n<tt:assign to-ref='STATUS' val='C(\\'NEW\\')'/>  <!-- 역직렬화 때만 -->\n<Version><tt:write var='VERSION'/></Version>\n<Lang><tt:read var='LANG' type='C' length='2'/></Lang>\n<tt:clear var='COUNT'/>",""],
["ST: 흐름 제어 (tt:cond, tt:switch, tt:group, tt:skip ...)","abenst_flow_control.htm","ext",0,"ST 템플릿의 일부를 방향(직렬화·역직렬화)이나 조건에 따라 처리하게 해요. tt:serialize·tt:deserialize는 방향, tt:cond는 조건, tt:switch는 여러 경우 중 하나, tt:group은 순서가 자유로운 요소 묶음, tt:skip은 건너뛰기, tt:cond-var·tt:switch-var는 변수 조건이에요.","<tt:switch>\n  <tt:cond check='SEATSOCC &lt; 10'><Load>low</Load></tt:cond>\n  <tt:cond check='SEATSOCC &gt;= 100'><Load>high</Load></tt:cond>\n  <tt:cond><Load>mid</Load></tt:cond>   <!-- 기본 직렬화 -->\n</tt:switch>\n<tt:d-cond><Comment tt:value-ref='NOTE'/></tt:d-cond>  <!-- 있어도 되고 없어도 돼요 -->\n<tt:deserialize><tt:skip name='Debug' count='*'/></tt:deserialize>",""],
["ST: 서브템플릿·재사용 (tt:apply, tt:call, tt:include)","abenst_modularization.htm","ext",0,"ST 프로그램을 나눠 쓰는 방법이에요. 이름 있는 tt:template(서브템플릿)을 tt:apply로 부르고, 다른 ST 프로그램을 tt:call로 부르거나 tt:include로 그 템플릿·타입을 가져와요.","<tt:template name='T_CONN'>\n  <Conn tt:value-ref='CONNID'/>\n</tt:template>\n\n<tt:template>\n  <Flight tt:ref='FLIGHT'>\n    <tt:apply name='T_CONN'/>    <!-- 현재 노드를 넘겨요 -->\n  </Flight>\n  <tt:call transformation='ZST_PRICE'>\n    <tt:with-root name='AMOUNT' ref='.FLIGHT.PRICE'/>\n  </tt:call>\n</tt:template>",""],
["ST: ABAP 객체 접근 (tt:call-method, tt:create-object)","abenst_abap_objects.htm","ext",0,"ST 안에서 전역 클래스의 정적·인스턴스 메서드를 부르고(tt:call-method) 객체를 만들 수 있어요(tt:create-object). 주로 기본 값 변환에 써요. writer·reader 속성으로 지금 XML 스트림을 메서드에 넘길 수도 있어요.","<tt:variable name='CONV' ref-type='ZCL_FLIGHT_CONV'/>\n<tt:create-object var='CONV'/>\n<tt:call-method class='ZCL_FLIGHT_CONV' s-name='TO_TEXT'>\n  <tt:with-parameter s-name='IV_CARRID' ref='CARRID'/>\n  <tt:with-parameter s-name='RV_TEXT' var='TXT'/>\n</tt:call-method>\n<Text><tt:write var='TXT'/></Text>",""]
);

Object.assign(DETAIL, {
"XSL Transformation (XSLT, 항등 변환 ID)": {
  src: ["abenabap_xml_trafos.htm", "abenabap_xslt_id.htm"],
  p: [
    "AS ABAP 커널에는 XSLT 프로세서와 ST 프로세서가 있어요. XSLT는 XML → XML, ST는 ABAP ↔ XML이에요. XSLT로 ABAP 데이터를 다루려면 asXML을 중간 형식으로 써요. 변환의 입력·출력은 ABAP 데이터, 문자열·인터널 테이블의 XML, XML 라이브러리 객체가 될 수 있어요. STDEMO 트랜잭션에서 여러 변환 예를 볼 수 있어요.",
    "XSLT 프로그램은 Transformation Editor(STRANS, 또는 Object Navigator에서 Edit Object → More → Transformation → XSLT Program)로 만들어요. SAP XSLT 프로세서는 거의 모든 XSLT 문을 지원하고, XSLT에서 ABAP 메서드를 부르는 확장 명령도 있어요.",
    "ABAP 데이터가 입력이면 먼저 항등 변환 ID로 asXML을 만든 뒤 그걸 XSLT에 넣어요. ABAP 데이터가 결과면 XSLT 결과(asXML이어야 함)를 바로 ABAP으로 역직렬화해요."
  ],
  g: [
    ["항등 변환 ID", [
      ["XML → XML", "입력을 정규화해 복사해요. 요소의 속성은 알파벳 순으로 정렬돼요.", ""],
      ["ABAP → XML", "asXML을 만들어요(명시적 직렬화).", "CALL TRANSFORMATION id SOURCE ... RESULT XML ..."],
      ["XML → ABAP", "asXML을 ABAP 데이터로 바꿔요(명시적 역직렬화).", "CALL TRANSFORMATION id SOURCE XML ... RESULT ..."],
      ["JSON 입력 / JSON Writer 출력", "JSON용 특별 처리를 해요(asJSON).", ""]
    ], ["방향", "결과", "예"]]
  ],
  n: [
    "ID는 XML에서 읽을 때마다 입력을 검증해요. 같은 이름 속성이 여러 개면 마지막 값 하나만 써요.",
    "ID는 완전히 대칭이 아니에요. 공백만 있는 문자열을 직렬화하면 같은 수의 공백 노드가 생기지만, 공백(줄바꿈 포함)만 있는 노드를 역직렬화하면 빈 문자열이 돼요.",
    "ID는 요소·객체 이름을 바꿀 수 없어요. XML·JSON을 ABAP으로 역직렬화하려면 이름이 대문자여야 해요. 아니면 변환을 직접 만들거나 데이터를 미리 고쳐요.",
    "ID는 Repository에 XSLT로 있지만, 실제로는 최적화된 ID 엔진이 돌 수 있어요. ID를 다른 XSLT로 복사하면 특별 처리가 없어져서 JSON은 보통 예외가 나요."
  ]
},
"ST: Simple Transformation 개요·프로그램 구조": {
  src: ["abenst_programs_structure.htm", "abenst_tt_transform.htm", "abenst_tt_template_main.htm", "abenst_serial_deserial.htm", "abenst_symmetry.htm", "abenst_statements.htm"],
  p: [
    "ST 프로그램은 올바른 XML이어야 해요. 첫 줄 <?sap.transform simple?>은 문법 검사가 자동으로 넣어요. 네임스페이스 http://www.sap.com/transformation-templates(관례로 접두사 tt)의 요소·속성이 ST 문장이고, 나머지는 의미 없는 리터럴이에요.",
    "루트 요소 tt:transform 안에 tt:type(타입), tt:root·tt:parameter·tt:variable(데이터), tt:template(템플릿)을 순서 상관없이 둬요. template 속성으로 메인 템플릿 이름을 정하고, 안 정하면 이름 없는 템플릿이 메인이에요. 템플릿은 하나 이상 있어야 하고, 이름 없는 템플릿은 하나만 둘 수 있어요(이름은 대소문자 구별 없음).",
    "직렬화: 템플릿의 리터럴을 그대로 쓰고 그 사이 ST 문장을 실행해요. 역직렬화: 들어온 XML을 스트림으로 보고, 같은 위치에 같은 이름의 요소(속성, 텍스트)가 있거나 그걸 처리할 문장이 있으면 소비하며 하나씩 비교해요.",
    "직렬화한 XML을 같은 프로그램으로 역직렬화해 원래 값이 나오면 대칭이에요. 예를 들어 tt:value 두 개를 요소로 감싸지 않으면 값이 한 요소에 붙어서 다시 나눌 수 없는 비대칭 변환이 돼요."
  ],
  g: [
    ["ST와 XSLT 비교", [
      ["방향", "ST: ABAP→XML, XML→ABAP만. XSLT: XML→XML(ABAP은 asXML 경유).", ""],
      ["읽기 방식", "ST: XML을 순서대로 한 번(빠름, 임의 접근 불가). XSLT: iXML DOM 위에서 자유롭게.", ""],
      ["양방향", "ST는 한 프로그램이 직렬화·역직렬화를 함께 정의해요.", ""],
      ["ABAP Objects", "ST에서 객체를 만들고 메서드를 부를 수 있어요.", ""],
      ["한계", "ST는 기본·구조·인터널 테이블만 변환해요. 참조 변수와 참조된 객체는 변환할 수 없어요.", ""]
    ], ["항목", "내용", ""]],
    ["ST 문장 한눈에", [
      ["구조", "tt:transform, tt:template, tt:type·tt:front·tt:node, tt:include", ""],
      ["데이터", "tt:root, tt:parameter, tt:variable, tt:context", ""],
      ["주소", "tt:ref, 속성 ref, $ref, $alias, .root", ""],
      ["값", "tt:value, tt:loop, tt:copy, tt:attribute, tt:text, tt:namespace", ""],
      ["대입·변수", "tt:assign, tt:cast, tt:clear, tt:write, tt:read, tt:read-write", ""],
      ["흐름", "tt:serialize, tt:deserialize, tt:skip, tt:[s-|d-]cond, tt:empty, tt:switch, tt:group, tt:cond-var, tt:switch-var", ""],
      ["모듈화·객체", "tt:apply, tt:with-root, tt:with-parameter, tt:call, tt:call-method, tt:create-object", ""]
    ], ["분류", "문장", ""]]
  ],
  n: [
    "데이터 루트는 직렬화 때 읽기만, 역직렬화 때 쓰기만 할 수 있어요.",
    "XML 스트림은 Writer·Reader 스트림으로 처리돼서 ST에서 부른 ABAP 메서드가 스트림에 접근할 수 있어요([[ST: ABAP 객체 접근 (tt:call-method, tt:create-object)]]).",
    "원문 문서는 관례로 바깥 따옴표에 \", 안쪽에 '를 쓰지만 XML에서는 어느 쪽이든 돼요."
  ]
},
"ST: tt:type (타입 정의)": {
  p: [
    "type(또는 line-type)에 들어가는 타입 이름은 p:NAME 모양이에요. 접두사 p는 아래 URI 중 하나에 묶고, NAME은 대문자로 써요: http://www.sap.com/abapxml/types/dictionary(ABAP Dictionary), .../types/type-pool/name(타입 그룹), .../types/class-pool/class(전역 클래스), .../types/defined/name(이 ST 프로그램의 tt:type)."
  ],
  g: [
    ["정의할 수 있는 타입", [
      ["기본 타입", "C, D, F, I, N, P, STRING, T, X, XSTRING(대문자). C, N, P, X는 length, P는 decimals를 줄 수 있어요. length 없는 C는 csequence, X는 xsequence처럼 제네릭이에요. length 없이 decimals만 주면 무시돼요.", "type='P' length='8' decimals='2'"],
      ["구조 타입", "tt:node로 성분을 정의해요(중첩하면 하위 구조). 성분이 있는 tt:type·tt:node는 [line-]type='?' 외의 타입을 쓸 수 없어요.", "<tt:node name='CARRID' type='C'/>"],
      ["테이블 타입", "line-type으로 줄 타입을 정해요. line-type='?' + tt:node면 구조 줄 타입이에요.", "line-type='ddic:SFLIGHT'"],
      ["참조 타입", "tt:type에는 ref-type이 없어요. Repository의 참조 타입을 참조해야 해요. tt:parameter·tt:variable에는 ref-type이 있어요.", ""],
      ["제네릭", "type 생략이나 type='?'는 완전 제네릭이에요(가독성 위해 '?'를 쓰는 것이 좋아요). 구조는 기본으로 성분 수·순서가 제네릭이에요.", ""]
    ], ["종류", "규칙", "예"]],
    ["구조 확장 제어", [
      ["tt:front", "tt:type·tt:node의 첫 하위 요소로 하나만 둘 수 있어요. 안의 성분은 앞부분의 순서·개수를 빈틈 없이 고정해요.", ""],
      ["extensible='on'", "지금 요소에 명시하지 않은 직접 하위 성분을 허용해요.", ""],
      ["extensible='deep'", "지금 요소와 하위 요소 모두 확장 가능해요(기본값).", ""],
      ["extensible='off'", "지금 요소만 확장 금지예요(하위는 가능).", ""],
      ["extensible='deep-off'", "지금 요소와 하위 모두 확장 금지예요. 하위에서 다시 바꿀 수 있어요.", ""]
    ], ["설정", "뜻", ""]]
  ],
  n: [
    "타입을 주면 정적 검사가 돼요. 없는 성분 접근, 테이블이 아닌 노드에 루프, 구조 노드를 기본처럼 다루기 같은 오류를 컴파일 때 찾아요.",
    "서브템플릿에서는 tt:type으로 지역 타입을 정의할 수 없어요."
  ]
},
"ST: tt:root, tt:parameter, tt:variable (데이터 선언)": {
  src: ["abenst_tt_root.htm", "abenst_tt_parameter.htm", "abenst_tt_variable.htm", "abenst_abap_representation.htm"],
  p: [
    "세 가지 모두 템플릿 밖(tt:transform 바로 아래)에 쓰면 메인 템플릿의 데이터예요. 서브템플릿 안에서는 tt:context 안에 써서 지역 데이터로 만들어요. 이름은 대소문자 구별 없이 셋 모두 한 네임스페이스에서 유일해야 해요.",
    "tt:root: ABAP 데이터를 다루려면 최소 하나 있어야 해요. 이름(name)은 CALL TRANSFORMATION의 SOURCE bn = e, RESULT bn = f의 bn과 묶여요. 여기 선언하지 않은 이름은 CALL TRANSFORMATION에 쓸 수 없어요. 데이터 루트가 없는 ST는 ABAP 데이터를 쓰지 않는 고정 XML 조각이에요(그래도 문법상 SOURCE·RESULT는 써야 하고 무시돼요).",
    "tt:parameter: 최대 30자 이름의 형식 파라미터예요. ABAP의 CALL TRANSFORMATION ... PARAMETERS, 또는 tt:call·tt:apply의 tt:with-parameter로 값을 받아요. kind로 방향을 정하고, ref-type으로 참조 변수(전역 클래스·인터페이스는 이름 그대로, 데이터 타입은 tt:type처럼 네임스페이스로)로 만들 수 있어요.",
    "tt:variable: 최대 30자 이름의 지역 변수예요. ABAP 데이터와 묶이지 않아요. tt:assign으로 값을 넣고, 여러 문장의 var 속성으로 가리켜요."
  ],
  g: [
    ["속성", [
      ["name", "기호 이름이에요.", "name='FLIGHT'"],
      ["[line-]type, length, decimals (tt:root)", "데이터 루트 타입이에요. 안 주면 실행할 때까지 검사하지 않아요.", "line-type='ddic:SFLIGHT'"],
      ["kind='in'|'out'|'in/out' (tt:parameter)", "입력(기본, 값을 받기만), 출력(끝날 때 돌려주기만), 입출력이에요.", "kind='out'"],
      ["ref-type (parameter, variable)", "참조 변수로 만들어요. 객체 참조는 객체 만들기·메서드 호출에, 데이터 참조는 메서드 파라미터 묶기에 써요.", "ref-type='ZCL_CONV'"],
      ["s-val / d-val / val", "parameter: 실제 파라미터가 없을 때의 대체값(입력 파라미터만). variable: 시작값. s-는 직렬화만, d-는 역직렬화만, val은 양쪽이에요.", "val='I(0)'"]
    ], ["속성", "뜻", "예"]],
    ["ST의 ABAP 값 표기", [
      ["초기값 (모든 타입)", "initial", ""],
      ["i / int8", "I(value) 또는 value / INT8(value)", "I(5)"],
      ["f / decfloat16 / decfloat34", "F('value') / DECFLOAT16('value') / DECFLOAT34('value')", ""],
      ["p / n", "P(value) / N('value')", "P(12.50)"],
      ["c, string", "C('value') 또는 'value'", "C('LH')"],
      ["x, xstring", "X('value')", "X('0A')"],
      ["d / t / utclong", "D('value') / T('value') / UTCLONG('value')", "D('20261205')"]
    ], ["타입", "표기", "예"]]
  ],
  n: [
    "메인 템플릿의 데이터 루트·파라미터·변수는 서브템플릿에서 보이지 않아요. 서브템플릿에는 tt:with-root, tt:with-parameter로 넘겨요.",
    "직렬화 때 데이터 루트 내용을 바꿀 수 없고, 역직렬화 때는 데이터 루트에 쓰기만 할 수 있어요."
  ]
},
"ST: 데이터 노드 주소 (tt:ref, $ref, .root)": {
  src: ["abenst_trees.htm", "abenst_tt_ref.htm", "abenst_addressing_nodes.htm", "abenst_addressing_root_node.htm", "abenst_addressing_current_node.htm", "abenst_addressing_subnodes.htm", "abenst_addressing_nodes_in_cond.htm"],
  p: [
    "데이터 루트마다 독립된 트리가 있고, 하위 노드는 묶인 ABAP 데이터의 성분이에요. 메인 템플릿은 tt:transform 수준의 데이터 루트를 쓰고, 서브템플릿은 호출 위치의 데이터 노드에 묶인 자기 트리를 써요.",
    "현재 노드가 정해지면 데이터 루트 이름이 가려져요. 그때 이름 사슬의 첫 이름은 루트가 아니라 현재 노드의 성분이에요. 가려진 루트는 앞에 점(.)을 붙여 .root로 가리켜요. 현재 노드가 정해지지 않은 곳(최상위의 기본)에서는 첫 이름이 데이터 루트예요.",
    "tt:ref 요소는 그 안에서만 유효한 현재 노드를 정하고 자체 동작은 없어요(중첩 가능, 밖으로 나가면 바깥 설정). 많은 ST 문장의 ref 속성, 리터럴 요소의 tt:ref 속성도 그 문장·요소 안에서만 현재 노드를 정해요. tt:loop도 현재 노드를 지금 줄로 정해요. 새 현재 노드는 데이터 루트가 아니라면 지금 현재 노드의 하위 노드만 될 수 있어요."
  ],
  g: [
    ["주소 쓰는 법", [
      ["root", "현재 노드가 없을 때 데이터 루트예요.", "ref='FLIGHT'"],
      [".root", "현재 노드가 있어도 데이터 루트를 가리켜요.", "ref='.FLIGHT'"],
      ["name.node1.node2", "현재 노드가 없을 때: 루트의 하위 성분이에요.", "FLIGHT.CARRID"],
      ["node1.node2", "현재 노드가 있을 때: 현재 노드의 하위 성분이에요($ref.node1.node2와 같아요).", "CARRID"],
      ["$ref", "현재 노드 자체예요. 현재 노드가 정해지지 않았으면 쓸 수 없어요.", "<tt:value ref='$ref'/>"],
      ["$alias", "tt:loop의 name으로 준 별칭이에요. 중첩 루프에서 바깥 줄을 가리킬 때 써요.", "$f.CARRID"]
    ], ["모양", "뜻", "예"]],
    ["조건 안의 데이터 노드", [
      ["바로 쓰기", "이름이 글자나 _로 시작하고 글자·숫자·-·_만 있으면 그대로 써요. $ref, $alias도 그대로 돼요.", "check='not-initial(PRICE)'"],
      ["ref('node')", "그 밖의 이름, 특히 .root는 이 모양으로 써요.", "check=\"ref('.LIMIT') &gt; 0\""]
    ], ["규칙", "설명", "예"]]
  ],
  n: [
    "참조 변수는 지금 ST에서 직렬화·역직렬화할 수 없어요. 데이터 루트에 묶을 수는 있지만 직렬화 문장에 쓸 수 없고, 메서드 호출이나 메서드 파라미터 전달에만 써요."
  ]
},
"ST: 리터럴 요소·속성·텍스트·네임스페이스": {
  src: ["abenst_literals.htm", "abenst_tt_lax.htm", "abenst_tt_extensible.htm", "abenst_tt_text.htm", "abenst_tt_attribute.htm", "abenst_tt_namespace.htm"],
  p: [
    "리터럴 XML 요소: 직렬화 때 시작 태그와 리터럴 속성을 쓰고, 내용을 직렬화한 뒤 끝 태그를 써요. 역직렬화 때는 같은 이름 요소와 같은 값의 리터럴 속성이 있어야 해요(속성 순서는 상관없고, 남는 속성은 무시). 같은 이름 리터럴 속성이 여럿이면 마지막 것만 써요.",
    "짧은 형태 <element tt:value-ref='node' .../>는 <element><tt:value ref='node' .../></element>와 같아요. tt:map, tt:length·tt:minLength·tt:maxLength도 함께 쓸 수 있어요. tt:extensible과 tt:value-ref는 같이 쓸 수 없어요.",
    "리터럴 텍스트: 꺾쇠 밖의 모든 글자예요. 표시 없는 텍스트는 공백·줄바꿈뿐이면 무시되고, tt:text로 표시한 텍스트는 절대 무시되지 않아요. 역직렬화 때는 글자 하나하나(공백·줄바꿈 포함) 똑같아야 해요. 그래서 공백 외의 리터럴 텍스트는 아껴 쓰고, 늘 tt:text로 표시하고, 여러 줄로 쓰지 않는 것이 좋아요.",
    "tt:attribute: 리터럴 요소 안, 하위 요소 앞에 써서 값이 데이터에서 오는 속성을 만들어요. 직렬화 결과에 하위 요소가 있으면 안 돼요. 역직렬화 때 그 속성이 없거나 내용이 다 소비되지 않으면 실패해요. 짧은 형태 <tt:attribute name='a' value-ref='node' [map=...]/>도 있어요.",
    "tt:namespace: 기본으로 네임스페이스 선언은 접두사가 실제 이름에 쓰일 때만, 필요한 요소에 써요. 속성 값 안에서만 쓰이는 접두사처럼 선언을 꼭 넣어야 할 때 tt:namespace name='prefix'(또는 name=''로 기본 네임스페이스)를 써요. 역직렬화 때는 무시돼요."
  ],
  g: [
    ["tt:lax (역직렬화 때 요소 이름 비교)", [
      ["off", "이름과 리터럴 속성이 모두 같아야 해요.", ""],
      ["on", "이름은 달라도 되지만 속성은 맞아야 해요.", ""],
      ["deep-on / deep-off", "하위 요소 전체에 on/off를 적용해요(하위에서 다시 바꿀 수 있음). 템플릿 기본은 deep-off예요.", ""]
    ], ["값", "뜻", ""]],
    ["tt:extensible (역직렬화 때 모르는 요소 허용)", [
      ["on", "지금 요소에 명시 안 된 직접 하위 요소를 건너뛰어요(기본).", ""],
      ["deep-static", "지금 요소와 하위 모두 확장 가능. 설정한 프로그램 부분 안에서만 유효해요.", ""],
      ["deep-dynamic", "deep-static과 같지만 tt:apply, tt:call로 부른 템플릿까지 유효해요.", ""],
      ["off / deep-off", "지금 요소만 / 하위까지 확장 금지예요.", ""]
    ], ["값", "뜻", ""]]
  ],
  n: [
    "확장 가능(extensible)과 선택 요소(조건이 있을 때만 역직렬화되는 요소)를 함께 쓰면, 선택 요소가 건너뛰어져서 못 찾는 문제가 생길 수 있어요.",
    "deep 확장 설정은 tt:switch, tt:group에서 어떤 경우에도 맞지 않는 요소를 건너뛸 때도 적용돼요.",
    "tt:attribute로 만든 속성 이름이 중복되는지는 성능 때문에 검사하지 않아요. 직접 주의해야 해요.",
    "리터럴 텍스트 문제는 [[ST: 흐름 제어 (tt:cond, tt:switch, tt:group, tt:skip ...)]]의 tt:skip으로 피할 수 있어요."
  ]
},
"ST: tt:value (값 변환, map, length, xsd-type, option)": {
  src: ["abenst_abap_values.htm", "abenst_map.htm", "abenst_length.htm", "abenst_xsd_type.htm", "abenst_option.htm", "abenst_option_format.htm", "abenst_option_xsdany.htm", "abenst_tt_value_structure.htm"],
  p: [
    "tt:value [ref='node'] [map=...] [length|minLength|maxLength='len'] [xsd-type...] [option='...']: ref가 없으면 둘러싼 요소의 현재 노드를 써요. 값은 asXML 기본 타입 규칙대로 바뀌고, 특별한 Dictionary Domain을 참조하는 타입은 그에 맞는 매핑이 있어요.",
    "역직렬화 때 XML 값의 끝은 텍스트 노드의 끝(요소 끝)이나, ST 프로그램에서 바로 뒤따르는 리터럴 텍스트의 시작이에요. 값은 asXML(또는 option 형식)에 맞고 범위 안이어야 해요.",
    "구조는 주소 규칙만으로 트리에 그대로 대응돼요. 현재 노드가 구조의 기본 성분에 묶이면 그 성분을 기본 값처럼 tt:value로 처리하면 돼요."
  ],
  g: [
    ["map (값 바꾸기 목록, tt:value·tt:write·tt:read)", [
      ["val(a1, a2, ...) > xml(x)", "직렬화 때 값이 a1, a2 ... 중 하나면 x로 써요.", "map=\"val('Y','F') > xml('cheap')\""],
      ["xml(x1, x2, ...) > val(a)", "역직렬화 때 값이 x1, x2 ... 중 하나면 a로 읽어요.", ""],
      ["val(a) = xml(x) (또는 xml(x) = val(a))", "양방향으로 a ↔ x예요.", "map=\"val('C') = xml('Business')\""]
    ], ["규칙", "뜻", "예"]],
    ["length, minLength, maxLength (c, x, string, xstring만)", [
      ["minLength / length (직렬화)", "글자·바이트 수가 모자라면 오른쪽을 공백이나 0x00으로 채워요.", ""],
      ["maxLength / length (직렬화)", "넘으면 CX_ST_CONSTRAINT_ERROR예요. c·x의 뒤 공백·0바이트만 넘는 경우는 괜찮아요.", ""],
      ["maxLength / length (역직렬화)", "들어온 값이 길면 CX_ST_CONSTRAINT_ERROR예요. minLength는 역직렬화에서 무시돼요.", ""]
    ], ["속성", "동작", "예"]],
    ["xsd-type (검증)", [
      ["xsd-type='type'", "xsd:decimal의 하위 타입(byte, decimal, int, integer, long, negativeInteger, nonNegativeInteger, nonPositiveInteger, positiveInteger, short, unsignedByte, unsignedInt, unsignedLong, unsignedShort) 범위인지 검사해요. 벗어나면 CX_ST_VALIDATION_ERROR예요.", "xsd-type='int'"],
      ["xsd-maxInclusive / xsd-maxExclusive", "최댓값 이하 / 미만", ""],
      ["xsd-minInclusive / xsd-minExclusive", "최솟값 이상 / 초과", "xsd-minInclusive='0'"],
      ["xsd-totalDigits / xsd-fractionDigits", "전체 자리 수 / 소수 자리 수 최대", ""]
    ], ["속성", "뜻", "예"]],
    ["option: 기본 타입 매핑 규칙", [
      ["format(boolean)", "c 길이 1의 X/공백 ↔ true/false (JSON에서는 진짜 boolean)", "option='format(boolean)'"],
      ["format(hex)", "x, xstring을 Base64 대신 16진수로 써요.", ""],
      ["format(duration)", "t 125814 ↔ PT12H58M14S", ""],
      ["format(dateTime / dateTimeOffset / dateTimeLocal)", "utclong, TIMESTAMP, TIMESTAMPL(그리고 c 18·c 14 모양) ↔ XML Schema 날짜시각 형식이에요. 패킹 숫자 타임스탬프의 오프셋은 0이에요.", ""],
      ["format(ticks / ticksOffset)", "OData용 JSON의 /Date(밀리초)/ 형식이에요. XML에서는 일반 날짜·시각 형식이에요.", ""],
      ["format(guid)", "x 16, c 32, c 22 ↔ 8-4-4-4-12 GUID 표기", ""],
      ["format(qName)", "string {uri}name ↔ 접두사:이름 (JSON에서는 지원 안 함)", ""],
      ["format(uri / uriFull / uri1 / uri2)", "URI 특수 문자 이스케이프(escape( )의 E_URI, E_URI_FULL처럼), OData URI 리터럴(binary'..', time'..', datetimeoffset'..', guid'..', datetime'..')이에요.", ""],
      ["format(language / currCode / unitCode)", "언어 키 E ↔ EN, 통화 코드, 단위 코드(KM ↔ KMT) ISO 변환이에요.", ""],
      ["format(currency=CURRCODE)", "직렬화 때 TCURX의 통화 소수 자리(없으면 2)로 숫자를 맞춰요. CURRCODE는 길이 5 이하 글자형 데이터 루트예요. 역직렬화에서는 무시돼요.", ""],
      ["format(unit=UNITCODE)", "직렬화 때 T006의 단위 소수 자리(없으면 0)로 맞추고 뒤 0을 잘라요. 역직렬화에서는 무시돼요.", ""],
      ["format(alpha)", "문자열 템플릿 ALPHA처럼, 직렬화 때 앞 0 제거(out), 역직렬화 때 앞 0 채움(in)이에요.", ""],
      ["decimals(dec)", "직렬화 때 숫자·utclong 소수 자리를 정해요(utclong은 0~7, 넘는 자리는 잘라요). 역직렬화에서는 무시돼요.", "option='decimals(2)'"],
      ["regime(num)", "숫자로 다뤄요. 숫자 타입은 그대로, 나머지는 직렬화 전에 decfloat34로 바꿔요(n, d, t는 올바른 값이어야 해요). 역직렬화는 decfloat34 값을 손실 없이 대상 타입에 넣어요.", ""],
      ["regime(char)", "글자로 다뤄요. 숫자·글자 타입은 그대로, 바이트 타입은 format(hex)처럼 16진수, 날짜·시각은 같은 길이 c처럼(잘못된 값도 허용) 다뤄요.", ""],
      ["regime(bin)", "바이트로 다뤄요. 숫자는 xstring으로, c·string은 손실 없이 xstring으로, n은 검사 후 xstring으로, 날짜·시각은 값 검사 후 xstring으로 바꿔요. regime은 모두 특별 Domain 효과를 끄고 format과 함께 쓸 수 있어요(num은 decimals와도).", ""],
      ["noError", "직렬화 때 일부 잘못된 값에 예외를 내지 않아요. 예: n의 앞뒤 공백 무시, p 마지막 바이트의 잘못된 부호를 +로, XSDBOOLEAN + boolean에서 X·공백 외 값을 true로, XSDDATE_D의 잘못된 날짜를 날짜로. language·currCode·unitCode 형식에도 쓸 수 있어요.", ""]
    ], ["옵션", "동작", "예"]],
    ["option: XML 조각 매핑 (DDIC Domain XSDANY 타입만)", [
      ["preserveWS", "역직렬화 때 공백·줄바꿈을 모두 남겨요.", ""],
      ["stripWS", "역직렬화 때 공백·줄바꿈을 모두 지워요.", ""],
      ["preserveCharRef", "글자 참조(&#...;)를 풀지 않아요.", ""],
      ["noRootAttr", "루트 요소 이름을 담은 asx:root 속성을 붙이지 않아요. 역직렬화 때는 XML 요소 이름이 루트 이름이 돼요.", ""]
    ], ["옵션", "동작", ""]]
  ],
  n: [
    "인자가 둘 이상인 map 규칙을 쓰면 변환이 보통 대칭이 아니게 돼요.",
    "CX_ST_CONSTRAINT_ERROR, CX_ST_VALIDATION_ERROR는 CALL TRANSFORMATION에서 바로 잡히지 않고 CX_ST_SERIALIZATION_ERROR나 CX_ST_DESERIALIZATION_ERROR로 감싸져서 와요.",
    "xsd-type 검증은 직렬화는 변환 뒤, 역직렬화는 변환 앞에서 하고, 묶인 ABAP 데이터 타입은 보지 않아요.",
    "서로 맞지 않는 option을 함께 쓰면 문법 경고가 나요. 데이터 타입·내용이 format과 맞지 않거나 현재 노드가 tt:type으로 타이핑돼 있으면 format이 무시되거나 예외가 나요.",
    "XSDANY에 역직렬화할 때 첫 요소 앞 공백은 지우고 첫 요소부터의 공백은 남겨요."
  ]
},
"ST: tt:loop, tt:copy (인터널 테이블·asXML)": {
  src: ["abenst_tt_copy.htm"],
  g: [
    ["tt:loop [ref='node'] [name='alias']", [
      ["직렬화", "테이블 전체를 돌며 줄마다 현재 노드를 그 줄로 정하고 안쪽 템플릿을 처리해요. 빈 테이블이면 건너뛰어요.", ""],
      ["역직렬화", "테이블을 비우고, 안쪽 내용으로 처리할 수 있는 위치가 나오는 동안 줄을 하나씩 새로 만들어 채워요.", ""],
      ["name", "현재 줄의 별칭이에요. 안에서 $alias로 가리키고, 중첩 루프에서 바깥 줄에 접근할 때 써요.", "name='f' → $f.CARRID"]
    ], ["항목", "동작", "예"]],
    ["tt:copy [ref='node']", [
      ["직렬화", "노드에 묶인 데이터 전체를 성분까지 재귀적으로 asXML로 써요.", "<Raw><tt:copy ref='.EXTRA'/></Raw>"],
      ["역직렬화", "들어온 XML을 asXML로 보고 데이터에 넣어요.", ""],
      ["대상", "참조 변수나 참조 변수를 성분으로 가진 데이터를 뺀 모든 데이터", ""]
    ], ["항목", "동작", "예"]]
  ],
  n: [
    "역직렬화할 수 있으려면 루프가 제대로 끝날 수 있어야 해요(특히 중첩 루프). 루프 안 XML 요소만으로 부족하면 루프 본문을 리터럴 요소로 감싸서 구분할 수 있는 단계를 만들어요.",
    "한 데이터 노드는 늘 인터널 테이블로 다루거나, 전혀 테이블로 다루지 않아야 해요. 방향별로 템플릿을 나눌 때도 마찬가지예요.",
    "tt:copy는 asXML 결과를 감싸는 노드를 자동으로 만들지 않아요. 템플릿에서 요소로 감싸지 않으면 올바른 XML이 안 되고 역직렬화도 실패해요."
  ]
},
"ST: 대입·변수 (tt:assign, tt:cast, tt:clear, tt:write, tt:read)": {
  src: ["abenst_tt_assign.htm", "abenst_tt_cast.htm", "abenst_tt_clear.htm", "abenst_variable_transformations.htm", "abenst_tt_write.htm", "abenst_tt_read.htm", "abenst_tt_read_write.htm"],
  g: [
    ["문장", [
      ["tt:assign [to-ref|to-var] [ref|val|var]", "데이터 루트·변수·파라미터에 값을 넣어요. 대상·원본을 안 쓰면 현재 노드예요. 직렬화 때는 변수·파라미터만 대상이 되고(노드 대상은 무시), 역직렬화 때는 변수·파라미터·값만 원본이 돼요(노드 원본은 무시). 참조끼리는 업캐스트만 돼요.", "<tt:assign to-var='N' val='I(1)'/>"],
      ["tt:assign (테이블에 줄 추가)", "현재 노드(또는 to-ref)가 인터널 테이블이면, 안쪽 tt:assign으로 성분 값을 정한 줄을 하나 넣어요. 직렬화에서는 무시돼요.", ""],
      ["tt:cast [to-ref|to-var] [ref|var]", "참조 변수 다운캐스트예요. 실패하면 CX_ST_RUNTIME_ERROR로 끝나요.", ""],
      ["tt:clear [ref|var]", "초기화해요. 직렬화 때는 변수·파라미터만, 역직렬화 때는 노드도 초기화해요.", "<tt:clear var='N'/>"],
      ["tt:write var='v' [map] [length|minLength] [xsd-type]", "변수·파라미터의 기본 값을 asXML 규칙으로 XML에 써요. 역직렬화에서는 무시돼요.", "<V><tt:write var='VERSION'/></V>"],
      ["tt:read var='v' [type length decimals] [map] [maxLength] [xsd-type]", "XML 값을 변수·파라미터로 읽어요. type으로 기대 타입(기본 타입, 일부 제네릭 가능)을 정하고, 맞지 않거나 범위를 넘으면 예외예요. 직렬화에서는 무시돼요. minLength는 늘 무시돼요.", "<tt:read var='LANG' type='C' length='2'/>"],
      ["tt:read-write var='v' ...", "tt:read와 tt:write를 바로 이어 쓴 것과 같아요. type, length, decimals는 tt:read에만 적용돼요.", ""]
    ], ["문장", "동작", "예"]]
  ],
  n: [
    "데이터 루트에 값을 넣을 때는 늘 '직렬화는 읽기만, 역직렬화는 쓰기만' 규칙을 따라요."
  ]
},
"ST: 흐름 제어 (tt:cond, tt:switch, tt:group, tt:skip ...)": {
  src: ["abenst_tt_serialize_deserialize.htm", "abenst_tt_skip.htm", "abenst_tt_cond.htm", "abenst_using.htm", "abenst_data.htm", "abenst_check.htm", "abenst_pattern.htm", "abenst_tt_empty.htm", "abenst_tt_switch.htm", "abenst_tt_group.htm", "abenst_cond_switch_var.htm", "abenst_tt_cond-var.htm", "abenst_tt_switch-var.htm"],
  p: [
    "tt:[s-|d-]cond는 using(전제), data(단정), [s-|d-]check(조건)를 모두 만족할 때만 내용을 처리해요. tt:cond는 양방향, tt:s-cond는 직렬화만, tt:d-cond는 역직렬화만이에요. 내용이 패턴이 아니면 세 속성 중 하나는 꼭 있어야 해요(tt:switch·tt:group 안은 예외).",
    "역직렬화 순서: ① 내용이 패턴이면 들어온 요소와 비교해서 안 맞으면 요소를 소비하지 않고 건너뛰어요. ② using을 검사해요(패턴이면 거짓일 때 요소를 소비만 하고 건너뛰고, 패턴이 아니면 CX_ST_REF_ACCESS). ③ 본문을 역직렬화해요. ④ data의 값을 노드에 넣고, 역직렬화가 다른 값을 넣었으면 CX_ST_COND_CHECK_FAIL. ⑤ check가 거짓이면 CX_ST_COND_CHECK_FAIL.",
    "패턴은 리터럴 XML 요소, 내용 있는 비리터럴 속성, 비어 있지 않은 리터럴 텍스트, 명시적 빈 내용(tt:empty) 같은 '표지'를 가진 템플릿 내용이에요. 들어온 XML에서 이 표지가 보이는지로 경우를 골라요. 조건 없는 tt:d-cond로 패턴을 감싸면 '있어도 되고 없어도 되는' 선택 내용이 돼요."
  ],
  g: [
    ["방향·건너뛰기", [
      ["tt:serialize / tt:deserialize", "안의 내용을 직렬화 때만 / 역직렬화 때만 처리해요.", ""],
      ["tt:skip", "역직렬화 때 건너뛰어요. 속성 없음: 지금 요소(또는 비리터럴 속성)의 끝까지. name+count: 그 이름 요소 cnt개. name만(또는 count='*'): 그 이름 요소 여러 개. count만: 뒤따르는 요소 cnt개(또는 *). 직렬화에서는 무시돼요.", "<tt:skip name='Debug' count='*'/>"]
    ], ["문장", "동작", "예"]],
    ["using, data, check", [
      ["using='exist(node)'", "노드에 ABAP 데이터가 묶여 있으면 참이에요.", ""],
      ["using='type-C(node)' 등", "묶인 데이터가 그 내장 타입(대문자)이면 참이에요. 쉼표로 여러 개(모두 참), 같은 노드는 한 번만.", "using='type-INT8(R1), type-D(R2)'"],
      ["data='initial(node)' / 'initial(var(v))'", "초기값이면 참이에요.", ""],
      ["data='node = value'", "값이 같으면 참이에요. 역직렬화 때는 이 값을 노드에 넣어요.", "data='CLASS = C(\\'Y\\')'"],
      ["check='[not-]initial(...)', 'exist(...)'", "상태 검사예요.", "check='not-initial(PRICE)'"],
      ["check='a = b', '!=', '&gt;', '&gt;=', '&lt;', '&lt;='", "비교예요. XML에서 <는 반드시 &lt;로 써요.", ""],
      ["not( ), and, or, ( )", "부정·결합·괄호예요. and가 or보다 먼저예요.", ""]
    ], ["모양", "뜻", "예"]],
    ["경우 나누기", [
      ["tt:switch", "경우(tt:[s-|d-]cond) 중 하나만 처리해요. 직렬화: 조건이 맞는 첫 경우, 없으면 조건 없는 경우(기본 직렬화, 하나만), 그것도 없으면 CX_ST_SWITCH_NO_CASE. 역직렬화: 패턴이 맞고 조건이 맞는 첫 경우, 없으면 패턴 없는 경우(기본 역직렬화, 하나만), 그것도 없으면 CX_ST_SWITCH_NO_CASE.", ""],
      ["tt:group", "역직렬화 때 순서가 자유로운 관련 요소 묶음을 처리해요. 경우마다 frq='1'(꼭 한 번), '?'(많아야 한 번), '*'(여러 번)을 줄 수 있어요. 안 주면 data 조건 없는 tt:cond는 1, 있으면 ?. 직렬화 때는 조건이 맞는 경우를 모두 순서대로 처리해요. 맞는 경우가 없고 기본 역직렬화도 없으면 CX_ST_GROUP_MISSING_CASE.", ""],
      ["tt:empty", "tt:[s-|d-]cond 안의 유일한 요소로만 써요. 역직렬화 때 '빈 패턴'을 나타내요.", ""],
      ["tt:cond-var check='...'", "변수·파라미터·값만 쓰는 조건(데이터 노드 불가)이에요. 들어온 XML과 상관없이 조건만 봐요.", ""],
      ["tt:switch-var", "tt:cond-var 경우 중 조건이 맞는 첫 경우, 없으면 조건 없는 경우(하나만)를 처리해요. 그것도 없으면 아무것도 안 해요.", ""]
    ], ["문장", "동작", ""]]
  ],
  n: [
    "s-check는 tt:d-cond 안에, d-check는 tt:s-cond 안에 쓰면 의미가 없어요.",
    "직렬화 때 조건이 없는 tt:[s-]cond는 늘 참이고, 내용이 비면 무시돼요.",
    "값만 넣고 싶으면 빈 tt:d-cond의 data 대신 tt:assign을 써요. 빈 tt:d-cond는 역직렬화 때 노드 값 검사에 쓸 수 있어요.",
    "경우 나누기는 가능하면 양방향 tt:cond로 쓰고, 방향별 tt:s-cond·tt:d-cond는 어쩔 수 없을 때만 써요.",
    "tt:switch와 tt:group 안에는 tt:[s-|d-]cond 말고 다른 직접 하위 요소를 쓸 수 없어요. tt:group은 tt:[s-|d-]cond 안에 들어갈 수 있어요."
  ]
},
"ST: 서브템플릿·재사용 (tt:apply, tt:call, tt:include)": {
  src: ["abenst_tt_template_sub.htm", "abenst_tt_apply.htm", "abenst_reuse.htm", "abenst_tt_call.htm", "abenst_tt_include.htm"],
  p: [
    "서브템플릿은 name이 꼭 있는 tt:template이에요. tt:context 안에 tt:root, tt:parameter, tt:variable로 지역 데이터를 둘 수 있어요(tt:context는 서브템플릿에만, 세 문장은 템플릿 안에서는 tt:context 안에만).",
    "지역 데이터 루트가 없는 서브템플릿: 호출 위치의 현재 노드가 트리의 루트이자 처음 현재 노드예요(호출 위치에 현재 노드가 꼭 있어야 해요). 현재 노드가 정해지지 않는 일이 없고, 그 트리 밖(메인 템플릿 루트 .name 등)은 가리킬 수 없어요.",
    "지역 데이터 루트가 있는 서브템플릿: 메인 템플릿처럼 주소를 쓰고, 처음에는 현재 노드가 정해지지 않아요. 호출자가 tt:with-root로 묶어 주지 않은 루트는 정해지지 않은 채 남아요.",
    "파라미터 전달은 tt:assign의 특별한 경우예요. 데이터 노드가 대상인 전달은 역직렬화 때만, 데이터 노드가 원본인 전달은 직렬화 때만 돼요. 입력 파라미터 값을 서브템플릿 안에서 바꿔도 실제 파라미터로 돌아가지 않아요."
  ],
  g: [
    ["문장", [
      ["tt:apply name='tmpl' [ref='node']", "서브템플릿을 그 자리에서 처리해요. 지역 루트가 없으면 ref(또는 현재 노드)가 서브템플릿 트리의 루트예요. 지역 루트가 있으면 ref를 쓸 수 없어요.", "<tt:apply name='T_CONN'/>"],
      ["tt:with-root name='r' [ref='node']", "호출한 서브템플릿·ST 프로그램의 데이터 루트를 노드에 묶어요. ref가 없으면 현재 노드예요.", ""],
      ["tt:with-parameter name='p' [ref|val|var]", "형식 파라미터에 데이터 루트·값·변수를 실제 파라미터로 줘요. 종류(in/out/in-out)에 따라 호출 때 넘기거나 끝날 때 돌려받아요.", "<tt:with-parameter name='MODE' val='C(\\'S\\')'/>"],
      ["tt:call transformation='trafo'", "Repository의 다른 ST 프로그램을 불러요(이름 대소문자 구별 없음). with-root는 그 메인 템플릿의 데이터 루트에 묶여요.", ""],
      ["tt:include name='trafo' [templates='t1 t2']", "다른 ST 프로그램의 이름 있는 템플릿과 타입 정의를 가져와요. 템플릿 밖에만 써요. templates를 주면 그 템플릿과 거기서 tt:apply로 부르는 템플릿만 가져와요. 이름 없는 메인 템플릿은 가져오지 않아요.", ""]
    ], ["문장", "동작", "예"]]
  ],
  n: [
    "tt:include로 가져올 템플릿 이름이 지금 프로그램의 이름 있는 템플릿과 겹치면 안 돼요. 자기 자신을 포함할 수도 없어요."
  ]
},
"ST: ABAP 객체 접근 (tt:call-method, tt:create-object)": {
  src: ["abenst_tt_call-method_static.htm", "abenst_tt_call-method_instance.htm", "abenst_tt_create.htm", "abenst_tt_call-method_writerreader.htm"],
  p: [
    "정적 메서드: <tt:call-method class='class' [s-|d-]name='meth' [writer='p'] [reader='p']>. name이면 양방향, s-name이면 직렬화 때만, d-name이면 역직렬화 때만 불러요. 인스턴스 메서드: class 대신 var='v'(ref-type으로 만든 객체 참조 변수·파라미터)를 써요.",
    "메서드 안에서는 어떤 ABAP 문장도 쓸 수 있어요. ENDMETHOD·RETURN으로 끝나면 ST가 이어서 돌아요. LEAVE PROGRAM, RETURN 없는 SUBMIT, LEAVE TO TRANSACTION으로 나가면 내부 세션과 함께 ST도 끝나요. 클래스 기반 예외로 나가면 CALL TRANSFORMATION이 잡을 수 있는 CX_ST_CALL_METHOD_ERROR로 끝나고 EXCEPTION_NAME에 원래 예외 이름이 들어가요. 클래식 예외로 끝나면 늘 실행 오류예요.",
    "tt:create-object var='v' [class='class']: 호출한 ABAP 프로그램의 내부 세션에 객체를 만들어요. class를 안 쓰면 var의 클래스, 쓰면 그 하위 클래스(인터페이스 참조면 구현 클래스)예요. 생성자 파라미터는 tt:with-parameter로 넘기고 예외는 메서드 호출과 같아요."
  ],
  g: [
    ["파라미터 묶기 (tt:with-parameter [s-|d-]name='p' ref|val|var)", [
      ["s-name / d-name", "직렬화 때만 / 역직렬화 때만 실제 파라미터를 묶어요. 한 메서드를 두 방향에 쓸 때 유용해요.", ""],
      ["데이터 루트 (ref)", "직렬화에서는 읽기만 돼서 입력 파라미터에만, 역직렬화에서는 쓰기만 돼서 출력 파라미터·반환값에만 묶을 수 있어요.", ""],
      ["변수·파라미터 (var)", "정적 타입이 없어요(ref-type으로 만든 참조 변수 제외). 기본 값만 직렬화·역직렬화할 수 있어요.", ""],
      ["writer='p' / reader='p'", "메서드의 선택 입력 파라미터(타입 REF TO IF_SXML_WRITER / IF_SXML_READER)에 지금 XML Writer·Reader를 넘겨요. s-name이면 writer만, d-name이면 reader만 쓸 수 있어요.", "writer='IO_WRITER'"]
    ], ["항목", "규칙", "예"]]
  ],
  n: [
    "메서드 안에서 데이터 루트에 묶인 ABAP 데이터를 바꾸면 ST에 바로 반영돼요. 단, tt:loop 안에서 부른 메서드는 직렬화 때 지금 테이블(과 성분)을 읽기만, 역직렬화 때는 전혀 접근하면 안 돼요(어기면 실행 오류).",
    "파라미터·속성은 기본 값이 아니면 직렬화·역직렬화할 수 없어서, ST에서 부르는 메서드는 주로 기본 값 변환에 맞아요. 메서드에서 데이터 루트에 묶인 ABAP 데이터에 직접 접근하면 이 제약을 돌아갈 수 있어요."
  ]
}
});
