// ===== 원본 전체 묶음 6: 데이터·통신 인터페이스 (5) asXML, JSON, asJSON, CALL TRANSFORMATION 옵션 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["asXML (정식 XML 표현, ABAP Serialization XML)","abenabap_xslt_asxml.htm","ext",0,"항등 변환 ID나 XSLT로 ABAP 데이터를 직렬화할 때 나오는, 그리고 역직렬화할 때 필요한 XML 모양이에요. 모든 ABAP 타입을 표현하고, 기본 타입은 XML Schema 타입으로 바꿔요. 외부 XML을 ABAP으로 읽으려면 먼저 이 모양으로 바꿔야 해요.","CALL TRANSFORMATION id\n     SOURCE carrid = 'LH' fldate = sy-datum\n     RESULT XML DATA(lv_xml).\n\" <asx:abap xmlns:asx=\"http://www.sap.com/abapxml\" version=\"1.0\">\n\"  <asx:values>\n\"   <CARRID>LH</CARRID>\n\"   <FLDATE>2026-12-05</FLDATE>\n\"  </asx:values>\n\" </asx:abap>",""],
["ABAP과 JSON (JSON-XML, asJSON)","abenabap_json.htm","ext",0,"ABAP은 JSON을 JSON-XML이라는 XML 모양으로 바꿔 다뤄요. sXML의 JSON Reader·Writer가 파서·렌더러 역할을 하고, CALL TRANSFORMATION에 JSON Writer나 JSON 데이터를 주면 ABAP ↔ JSON을 바로 바꿀 수 있어요. 항등 변환 ID는 asJSON 형식을 써요.","\" ABAP → JSON\nDATA(lo_json) = cl_sxml_string_writer=>create( type = if_sxml=>co_xt_json ).\nCALL TRANSFORMATION id\n     SOURCE carriers = lt_scarr\n     RESULT XML lo_json.\nDATA(lv_json) = lo_json->get_output( ).   \" xstring, UTF-8\n\" {\"CARRIERS\":[{\"MANDT\":\"001\",\"CARRID\":\"AA\",...}]}\n\n\" JSON → ABAP\nCALL TRANSFORMATION id\n     SOURCE XML lv_json\n     RESULT carriers = lt_scarr.","ID로 역직렬화하려면 JSON 이름이 대문자여야 해요. 소문자 이름이면 직접 만든 변환(XSLT·ST)으로 바꿔요."]
);

Object.assign(DETAIL, {
"asXML (정식 XML 표현, ABAP Serialization XML)": {
  src: ["abenabap_xslt_asxml_general.htm", "abenabap_xslt_asxml_named.htm", "abenabap_xslt_asxml_elementary.htm", "abenabap_xslt_asxml_structure.htm", "abenabap_xslt_asxml_table.htm", "abenabap_xslt_asxml_enum.htm", "abenabap_xslt_asxml_references.htm", "abenasxml_reference_variable.htm", "abenasxml_anonymous_data_object.htm", "abenasxml_class_instances.htm", "abenabap_xslt_asxml_schema.htm", "abenabap_xslt_asxml_fragment.htm"],
  p: [
    "모양: 루트 요소 asx:abap(네임스페이스 http://www.sap.com/abapxml, version 1.0) 안에 asx:values가 꼭 있고, 그 하위 요소 <BN1>, <BN2> ...가 CALL TRANSFORMATION의 SOURCE·RESULT에 쓴 이름(정적으로 쓰면 대문자)이에요. 참조 변수는 내용 없는 요소 + href 속성이고, 참조된 익명 데이터와 객체는 선택 요소 asx:heap에 들어가요.",
    "이름에 a~z, A~Z, 0~9, _ 외의 글자가 있거나 숫자로 시작하면 _--hex(c)로, /는 _-로, 맨 앞 세 글자 XML(대소문자 무관)은 X-ML로 바꿔요.",
    "구조: 성분이 하위 요소로 순서대로 나와요. 역직렬화 때는 순서 상관없고, 남는 요소는 무시하고, 없는 성분은 값이 그대로예요. 인터널 테이블: 줄이 하위 요소로 나와요(이름은 Dictionary 줄 타입 이름, 없으면 item, 역직렬화 때 이름은 상관없음). 테이블 종류 정보는 안 나오고, Sorted Table로 받으면 정렬돼요. 열거형: 상수 이름(최대 30자) 글자로 써요. 역직렬화 때 대문자 이름이어야 하고, 아니면 CX_SY_CONVERSION_NO_ENUM_VALUE(보통 CX_TRANSFORMATION_ERROR로 감싸짐)예요.",
    "참조: 이름 있는 참조 변수는 <bn href=\"#key\"/>이고 key는 heap 안 객체의 키예요(초기 참조는 href 없음). 익명 데이터는 heap 안에 <타입이름 id=\"key\" 속성...>값</...>으로, 타입 이름은 Dictionary 이름, 내장 타입 이름(abap:string maxLength 등), 클래스.타입, refData/refObject, TYPES 이름 순서로 정하고 정의 위치를 네임스페이스로 나타내요. 이름 없는(기술 이름만 있는) 타입은 예외예요(옵션 technical_types).",
    "객체: 클래스가 IF_SERIALIZABLE_OBJECT(태그 인터페이스)를 구현해야 해요. heap 안 <클래스 id=\"key\"><part classVersion=\"..\"><ATTR>..</ATTR></part>...</클래스>로, part는 이 인터페이스를 구현한 클래스부터 아래 상속 경로의 클래스마다 하나예요. 정적 속성은 무시해요(SERIALIZABLE_CLASS_VERSION 상수 제외). 역직렬화 때 객체는 생성자 없이 만들어지고 속성은 초기값이나 VALUE 시작값에서 채워져요.",
    "SERIALIZE_HELPER(출력 파라미터만)와 DESERIALIZE_HELPER(제네릭 입력 파라미터만)를 private 인스턴스 메서드로 선언하면 그 part는 속성 대신 이 메서드의 파라미터를 써요. 이름이 같은 파라미터가 짝을 이뤄야 하고, DESERIALIZE_HELPER의 남는 입력은 선택이어야 해요."
  ],
  g: [
    ["기본 타입 매핑", [
      ["b / s / i / int8", "xsd:unsignedByte / xsd:short / xsd:int / xsd:long", "-123"],
      ["p", "xsd:decimal. 자리 수(2×길이-1)보다 소수가 많으면 직렬화할 수 없어요.", "-1.23"],
      ["decfloat16 / decfloat34", "precisionDecimal(totalDigits 16 / 34). string 변환과 같은 형식이에요.", "1.23E+3"],
      ["f", "xsd:double", "-3.14E2"],
      ["c / string", "xsd:string (c의 뒤 공백은 빠져요)", ""],
      ["n", "xsd:string (pattern [0-9]+), 숫자만 있어야 해요.", "001234"],
      ["x / xstring", "xsd:base64Binary (x의 뒤 0x00은 무시)", "q83v"],
      ["d", "xsd:date", "2002-02-04"],
      ["t", "xsd:time", "20:15:01"],
      ["utclong", "xsd:dateTime, 의미 있는 소수 자리만. 초기값은 빈 요소예요.", "2019-04-10T12:37:29.50402Z"]
    ], ["ABAP 타입", "XML Schema 타입·규칙", "XML 예"]],
    ["특별 Domain (XSD...)으로 더 매핑하는 타입", [
      ["XSDBOOLEAN", "xsd:boolean: X/공백 ↔ true/false (asJSON에서는 진짜 boolean)", ""],
      ["XSDDATE_D / XSDTIME_T", "xsd:date / xsd:time. 값이 올바른지 검사해요.", ""],
      ["XSDDATETIME_Z, _LONG_Z, _OFFSET, _LOCAL, _LOCAL_DT", "xsd:dateTime", "2006-07-27T17:03:34Z"],
      ["XSDQNAME", "xsd:QName: {URI}name ↔ prefix:name (JSON에서는 지원 안 함)", ""],
      ["XSDUUID_RAW, _CHAR, _BASE64", "UUID 8-4-4-4-12 표기", ""],
      ["XSDLANGUAGE / XSDCURRCODE / XSDUNITCODE", "언어 D ↔ DE, 통화, 단위 KM ↔ KMT ISO 코드", ""],
      ["XSDANY (xstring)", "XML 조각을 그대로 넣고 빼요. 요소 이름과 조각 루트 이름이 다르면 asx:root 속성이 붙어요. 속성 없는 조각은 역직렬화할 수 없고, 기본 네임스페이스 루트는 다룰 수 없어요. JSON에서는 지원 안 해요.", ""]
    ], ["Domain", "매핑", "예"]],
    ["직렬화·역직렬화 때 검사", [
      ["직렬화: n", "숫자만 있어야 해요.", ""],
      ["직렬화: p", "올바른 팩 숫자여야 해요.", ""],
      ["직렬화: d, t", "앞뒤 공백과 구분자(-, :)가 함께 있으면 안 돼요.", ""],
      ["역직렬화: 정밀도", "숫자는 자리를 잃으면 안 되고, c·n·x는 내용 전체가 들어갈 만큼 길어야 해요(c 앞뒤 공백, n 앞 0 제외). 위반하면 CX_SY_CONVERSION_DATA_LOSS 등이에요(옵션 value_handling으로 일부 허용).", ""],
      ["역직렬화: 요소 없음 / 빈 요소", "기본·구조·테이블 모두 요소가 없으면 값 그대로. 빈 요소면 기본·테이블은 초기값, 구조는 그대로. 늘 초기화하려면 OPTIONS clear = 'all'.", ""]
    ], ["경우", "규칙", ""]]
  ],
  n: [
    "asXML은 ID로 만들어 확인할 수 있어요. 단 ID는 공백만 있는 문자열에서 대칭이 아니에요. 대칭인 asXML이 필요하면(참조 제외) ST의 tt:copy를 써요.",
    "매핑에서 난 예외는 바로 잡을 수 없고 CX_TRANSFORMATION_ERROR(또는 하위 클래스)로 잡아요. PREVIOUS에 원래 예외가 있어요.",
    "참조 변수·객체의 asXML은 XSLT와 ID에서만 의미가 있어요. ST로는 참조를 변환할 수 없어요.",
    "IF_SERIALIZABLE_OBJECT 기본 동작은 visibility와 상관없이 모든 인스턴스 속성을 내보내서, XML에서 고쳐질 수 있는 보안 위험이 있어요. 도우미 메서드로 내보낼 값을 고르는 것이 안전해요.",
    "Domain 타입에도 OPTIONS initial_components가 똑같이 적용돼서, 예를 들어 XSDBOOLEAN 성분이 abap_false면 아예 안 나올 수 있어요."
  ]
},
"ABAP과 JSON (JSON-XML, asJSON)": {
  src: ["abenjson_oview.htm", "abenabap_json_xml.htm", "abenabap_json_sxml.htm", "abenabap_json_trafos.htm", "abenabap_json_trafos_self.htm", "abenabap_json_trafo_id.htm", "abenabap_asjson.htm", "abenabap_asjson_general.htm", "abenabap_asjson_abap_types.htm", "abenabap_asjson_abap_types_elem.htm", "abenabap_asjson_abap_types_struc.htm", "abenabap_asjson_abap_types_table.htm", "abenabap_asjson_abap_types_enum.htm", "abenabap_asxml_references.htm", "abenabap_asjson_reference_var.htm", "abenabap_asjson_anonym_do.htm", "abenabap_asjson_class_instances.htm", "abenabap_asjson_schema.htm"],
  p: [
    "JSON 기본: { }는 객체, [ ]는 배열, :는 이름과 값 구분, ,는 성분 구분이에요. 글자 값은 \"...\"(이스케이프 \\), 숫자는 수학·과학 표기, true/false, null이 있어요. 최상위는 값 하나, 배열, 객체 중 하나예요. 객체 성분 이름은 유일한 것이 권장되지만 필수는 아니에요.",
    "파싱: sXML Reader(XOP 제외)의 CREATE에 JSON을 주면 스스로 알아보고 JSON Reader가 돼요. JSON을 JSON-XML인 것처럼 읽어요. 잘못된 JSON은 CX_SXML_PARSE_ERROR예요. 렌더링: Writer를 CREATE( type = if_sxml=>co_xt_json )로 만들고 올바른 JSON-XML을 쓰면 JSON으로 나와요. 잘못 쓰면 CX_SXML_STATE_ERROR예요. 특수 문자 앞 \\는 읽을 때 자동으로 빠지고 쓸 때 자동으로 붙어요.",
    "변환: CALL TRANSFORMATION의 XML 입력에 JSON 문자열·테이블이나 JSON Reader를 주면 JSON-XML로 들어가고, 출력에 JSON Writer를 주면 JSON-XML을 받아 JSON으로 써요. 직접 만든 XSLT는 asXML ↔ JSON-XML을 바꿔야 하고, ST는 JSON-XML을 직접 만들고 읽어야 해요. JSON-XML ↔ 아무 XML 사이 변환도 돼요.",
    "항등 변환 ID: ABAP → JSON Writer는 asJSON으로 바로 써요(개념상 asXML → asJSON-XML). JSON·JSON Reader → ABAP은 asJSON이 ABAP 데이터와 맞아야 해요. XML(JSON-XML) ↔ JSON Writer, JSON ↔ XML 출력은 JSON-XML을 그대로 넘겨요. ID를 다른 XSLT로 복사하면 JSON을 이렇게 다루지 못해요."
  ],
  g: [
    ["JSON-XML (SAP 고유 XML 표현)", [
      ["\"...\"", "<str>...</str>", ""],
      ["숫자", "<num>...</num>", ""],
      ["true / false", "<bool>true</bool> / <bool>false</bool>", ""],
      ["null", "<null/>", ""],
      ["[...]", "<array>...</array> (성분은 이름 없는 하위 요소)", ""],
      ["{\"n\":...} (짧은 형태, 기본)", "<object><str name=\"n\">...</str></object>", ""],
      ["{\"n\":...} (긴 형태)", "<object><member name=\"n\"><str>...</str></member></object>. Reader에서 SET_OPTION( IF_SXML_READER=>CO_OPT_SEP_MEMBER )로 켜요. 조각 처리나 ST에 유리해요.", ""]
    ], ["JSON", "JSON-XML", ""]],
    ["asJSON (ID가 쓰는 정식 JSON 표현)", [
      ["전체 모양", "{\"BN1\":...,\"BN2\":...,\"%heap\":{...}}. 이름 규칙은 asXML과 같아요.", ""],
      ["기본 타입", "숫자 타입(i, p, decfloat, f)은 JSON 숫자, 나머지(c, string, n, d, t, x, xstring)는 따옴표 글자예요. 값 모양은 asXML과 같아요. boolean·null은 쓰지 않아요(XSDBOOLEAN Domain은 진짜 boolean).", ""],
      ["구조", "JSON 객체. 역직렬화 때 순서 상관없고 남는 성분 무시, 없는 성분은 그대로.", ""],
      ["인터널 테이블", "JSON 배열(item 같은 줄 이름 없음). 빈 배열이면 테이블을 비워요.", ""],
      ["열거형", "대문자 상수 이름 글자", ""],
      ["참조 변수", "\"BN\":{\"%ref\":\"#key\"}, 초기 참조는 빈 객체", ""],
      ["익명 데이터", "\"%heap\":{\"key\":{\"%type\":..,\"%maxLength\":..,\"%totalDigits\":..,\"%fractionDigits\":..,\"%val\":..}}", ""],
      ["객체", "\"key\":{\"%type\":\"class\",\"%val\":{\"part\":{\"%classVersion\":..,\"ATTR\":..}}}. IF_SERIALIZABLE_OBJECT 구현이 필요해요.", ""]
    ], ["ABAP", "asJSON", ""]]
  ],
  n: [
    "asJSON은 ID에서만 나와요. 직접 만든 JSON 변환은 asJSON이 아니라 JSON-XML을 직접 다뤄요. asJSON-XML은 분석·비교용이지 변환 중간 형식이 아니에요.",
    "역직렬화 때 JSON 객체 성분 이름은 ABAP 이름과 대소문자가 정확히 맞아야 해요(정적으로 쓴 이름은 대문자).",
    "XSDQNAME, XSDANY 조각은 JSON에서 지원되지 않아요. ST의 option format(ticks 등)으로 OData용 UNIX 타임스탬프를 만들 수 있어요([[ST: tt:value (값 변환, map, length, xsd-type, option)]]).",
    "CL_DEMO_JSON_SYNTAX_CHECK로 JSON 문법을 검사하고, DEMO_JSON_TO_JSON_XML로 JSON-XML 모양을 볼 수 있어요."
  ]
}
});
