// ===== 원본 전체 묶음 6: 데이터·통신 인터페이스 (3) ABAP과 XML, iXML·sXML 라이브러리 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["ABAP과 XML 개요 (라이브러리·변환)","abenabap_xml.htm","ext",0,"ABAP에서 XML을 다루는 방법은 두 갈래예요. 일반 XML을 읽고(parse) 쓰는(render) 클래스 라이브러리(iXML, sXML)와, ABAP 데이터를 XML로 직렬화하고 XML을 ABAP 데이터로 역직렬화하는 변환(XSLT, Simple Transformation, CALL TRANSFORMATION)이에요. 라이브러리 객체는 변환의 입력·출력으로도 쓸 수 있어요.","\" 변환: ABAP → XML 한 줄\nCALL TRANSFORMATION id\n     SOURCE carriers = lt_scarr\n     RESULT XML DATA(lv_xml).    \" xstring, UTF-8\n\n\" 라이브러리: XML을 노드 단위로 읽기\nDATA(lo_reader) = cl_sxml_string_reader=>create( lv_xml ).",""],
["iXML Library (DOM 파싱·읽기·쓰기·렌더링)","abenabap_ixml_lib.htm","ext",0,"XML 1.0 데이터를 메모리 안의 DOM 트리로 파싱하고, 그 트리를 읽고 고치고, 다시 XML로 렌더링하는 클래스 라이브러리예요. CL_IXML=>CREATE( )로 만든 팩토리 하나에서 스트림, 문서, 파서, 렌더러를 만들어요. DTD도 지원해요.","DATA(lo_ixml) = cl_ixml=>create( ).\nDATA(lo_sf)   = lo_ixml->create_stream_factory( ).\nDATA(lo_doc)  = lo_ixml->create_document( ).\nDATA(lo_parser) = lo_ixml->create_parser(\n  istream        = lo_sf->create_istream_string( lv_xml_string )\n  document       = lo_doc\n  stream_factory = lo_sf ).\nIF lo_parser->parse( ) <> ixml_mr_parser_ok.\n  DO lo_parser->num_errors( ) TIMES.\n    DATA(lo_err) = lo_parser->get_error( index = sy-index - 1 ).\n  ENDDO.\nENDIF.\n\nDATA(lo_root) = lo_doc->get_root_element( ).\nDATA(lv_id)   = lo_root->get_attribute_ns( name = 'carrid' ).",""],
["iXML: DOM 읽기·쓰기 (노드, 반복자, 필터)","abenabap_ixml_lib_dom_access.htm","ext",0,"iXML DOM 문서의 노드를 직접 찾아 읽거나, 반복자(iterator)와 필터로 돌며 읽고, 요소·속성을 만들어 붙여 문서를 고치는 방법이에요.","\" 읽기: 이름이 FLIGHT인 요소만 돌기\nDATA(lo_iter) = lo_doc->create_iterator_filtered(\n  lo_doc->create_filter_name_ns( name = 'FLIGHT' ) ).\nDATA(lo_node) = lo_iter->get_next( ).\nWHILE lo_node IS BOUND.\n  DATA(lv_val) = lo_node->get_value( ).\n  lo_node = lo_iter->get_next( ).\nENDWHILE.\n\n\" 쓰기\nDATA(lo_new) = lo_doc->create_simple_element_ns(\n  name = 'CARRID' value = 'LH' parent = lo_doc ).\nlo_new->set_attribute_ns( name = 'currency' value = 'EUR' ).",""],
["sXML Library (XML Reader·Writer, JSON)","abenabap_sxml_lib.htm","ext",0,"XML 데이터를 노드 하나씩 앞에서 뒤로 차례대로 읽고(XML Reader) 쓰는(XML Writer) 클래스 라이브러리예요. DOM을 만들지 않아 iXML보다 빠르고, XML 1.0 말고도 XOP, Binary XML, JSON 형식을 다뤄요.","\" 읽기 (토큰 방식)\nDATA(lo_r) = cl_sxml_string_reader=>create( lv_xml ).\nTRY.\n    DO.\n      lo_r->next_node( ).\n      IF lo_r->node_type = if_sxml_node=>co_nt_final.\n        EXIT.\n      ENDIF.\n      IF lo_r->node_type = if_sxml_node=>co_nt_value.\n        DATA(lv_value) = lo_r->value.\n      ENDIF.\n    ENDDO.\n  CATCH cx_sxml_parse_error.\nENDTRY.\n\n\" 쓰기 (토큰 방식)\nDATA(lo_w) = cl_sxml_string_writer=>create( ).\nlo_w->open_element( name = 'carrier' ).\nlo_w->write_attribute( name = 'id' value = 'LH' ).\nlo_w->write_value( `Lufthansa` ).\nlo_w->close_element( ).\nDATA(lv_out) = lo_w->get_output( ).",""]
);

Object.assign(DETAIL, {
"ABAP과 XML 개요 (라이브러리·변환)": {
  src: ["abenxml_oview.htm", "abenabap_xml_libs.htm"],
  p: [
    "XML은 태그(markup)와 그 안의 데이터(요소)로 여러 모양의 구조 데이터를 표현해요. 시작 태그 <tag>와 끝 태그 </tag>가 짝을 이루고, 빈 요소는 <tag/>로 줄여 써요. 요소는 얼마든지 중첩할 수 있고, 올바른 XML에는 다른 모든 요소를 품는 루트 요소가 정확히 하나 있어요.",
    "속성은 시작 태그 안에 이름=\"값\"으로 써요(작은따옴표도 돼요). 한 요소에서 같은 속성은 한 번만 쓰고 순서는 상관없어요. 이름 충돌을 막으려면 xmlns:ns=\"URI\"로 네임스페이스를 선언하고 ns:tag처럼 접두사를 붙여요. 접두사는 쓰기 전에 같은 문서에서 선언돼 있어야 해요.",
    "XML 규칙을 어기지 않은 데이터를 well-formed라고 하고, 파서는 보통 well-formed 데이터만 처리해요. XML 1.0(꺾쇠 글자) 말고도 정보 집합 트리 모양이면 XML로 봐요. SAP의 Binary XML처럼 다른 표기도 있고, sXML이 이런 형식을 지원해요.",
    "라이브러리: [[iXML Library (DOM 파싱·읽기·쓰기·렌더링)]]는 XML 1.0을 DOM으로 다루고 DTD를 지원해요. [[sXML Library (XML Reader·Writer, JSON)]]는 여러 형식을 노드 단위로 차례대로 다루고 JSON도 지원해요. 두 라이브러리 객체 모두 [[CALL TRANSFORMATION]]의 입력·출력이 될 수 있어요."
  ],
  g: [
    ["XML 특수 문자 표기", [
      ["<", "&lt;", ""],
      [">", "&gt;", ""],
      ["&", "&amp;", ""],
      ["\" (큰따옴표로 감싼 속성 안)", "&quot;", ""],
      ["' (작은따옴표로 감싼 속성 안)", "&apos;", ""]
    ], ["글자", "XML 표기", ""]],
    ["XML을 담는 방법", [
      ["xstring (UTF-8)", "가장 권장돼요. sXML은 바이트 저장만 지원해요.", "DATA lv_xml TYPE xstring."],
      ["string, 글자형 인터널 테이블", "iXML과 CALL TRANSFORMATION은 글자 저장도 지원해요.", ""],
      ["UTF-8 이외 형식", "XML 표준에 따라 BOM(byte order mark)을 앞에 붙여야 해요. ABAP 글자 표현(UCS-2)도 해당돼요.", ""]
    ], ["방법", "설명", "예"]]
  ],
  n: [
    "이 문서에서 'XML 데이터'는 XML 형식의 글자·바이트 문자열이고, 'XML 문서'는 DOM 모양의 XML이에요.",
    "Unicode 시스템에서 글자로 쓴 XML은 non-Unicode 시스템에서 그대로 다루지 못할 수 있어요.",
    "CL_DEMO_XML_SYNTAX_CHECK로 아무 XML이나 문법 검사를 해 볼 수 있어요."
  ]
},
"iXML Library (DOM 파싱·읽기·쓰기·렌더링)": {
  src: ["abenabap_ixml_lib_input_output.htm", "abenabap_ixml_lib_parse.htm", "abenabap_ixml_lib_parse_dom.htm", "abenabap_ixml_lib_parse_event.htm", "abenabap_ixml_lib_parse_token.htm", "abenabap_ixml_lib_parse_error.htm", "abenabap_ixml_lib_render.htm", "abenabap_ixml_lib_object_types.htm", "abenabap_ixml_lib_cl_ixml.htm", "abenabap_ixml_lib_stream.htm", "abenabap_ixml_lib_parser.htm", "abenabap_ixml_lib_dom.htm", "abenabap_ixml_lib_renderer.htm", "abenabap_ixml_lib_encoding.htm", "abenixml_down_casts.htm"],
  p: [
    "CL_IXML=>CREATE( )가 돌려주는 팩토리(IF_IXML)는 내부 세션당 하나뿐인 싱글톤이에요. 여기서 스트림 팩토리(IF_IXML_STREAM_FACTORY: CREATE_ISTREAM_..., CREATE_OSTREAM_...), 문서(CREATE_DOCUMENT), 파서(CREATE_PARSER, CREATE_TOKEN_PARSER), 렌더러(CREATE_RENDERER, CREATE_TOKEN_RENDERER)를 만들어요. 스트림은 문자열, 인터널 테이블, URI 파일 등에 묶을 수 있어요.",
    "파서(IF_IXML_PARSER)는 입력 스트림, 결과 문서, 스트림 팩토리(외부 참조용)를 받아요. 파서 하나는 한 번만 쓸 수 있어요. 파싱 방법은 세 가지예요: 한 번에 DOM 전체 만들기(PARSE), 이벤트 단위로 끊어 가며 처리하기(PARSE_EVENT), DOM 없이 토큰을 ABAP 데이터에 바로 넣기(토큰 파서).",
    "렌더러(IF_IXML_RENDERER)는 문서 하나당 하나 만들고, 출력 스트림과 문서를 받아 RENDER( )로 문서 전체를 써요. 노드의 RENDER( ostream = ... recursive = ... )로 일부 트리만 쓸 수도 있어요. 이벤트 단위 렌더링은 없어요.",
    "DOM은 다루기 쉽지만 메모리를 문서 크기의 최대 10배까지 써요. DOM과 DTD가 필요 없으면 [[sXML Library (XML Reader·Writer, JSON)]]가 더 빨라요. 모든 iXML 타입은 IF_IXML_UNKNOWN을 포함하고, 보통 클래스 대신 인터페이스 참조로 다뤄요."
  ],
  g: [
    ["파싱 방법", [
      ["PARSE (전체 DOM)", "반환값 i: ixml_mr_parser_ok(오류 없음), ixml_mr_parser_error(오류 있음, DOM은 만들어지지만 일부 빠질 수 있음), ixml_mr_parser_fatal_error(파싱 불가, 거의 안 남)", "lo_parser->parse( )"],
      ["PARSE_EVENT (순차)", "SET_EVENT_SUBSCRIPTION으로 등록한 이벤트(IF_IXML_EVENT=>co_event_...)마다 멈추고 IF_IXML_EVENT를 돌려줘요. 끝나거나 오류면 초기값이에요. DOM은 기본으로 조금씩 만들어지고 SET_DOM_GENERATING으로 끌 수 있어요.", "lo_parser->parse_event( )"],
      ["토큰 파서 (데이터 객체로)", "IF_IXML_TOKEN_PARSER. GET_NEXT_TOKEN으로 하나씩, GET_NODE_INFO로 SIXMLNODE 구조에, PARSE_TOKENS로 속성 TOKENS(SIXMLDOM 표)에 한꺼번에 넣어요. TOKEN_MASK, INFO_MASK로 범위를 정해요.", ""],
      ["오류 분석", "NUM_ERRORS로 개수, GET_ERROR( index = n )(0부터)으로 IF_IXML_PARSE_ERROR를 받아요.", "lo_parser->get_error( index = 0 )"]
    ], ["방법", "설명", "예"]],
    ["인터페이스 묶음", [
      ["접근 클래스", "CL_IXML (IF_IXML)", ""],
      ["스트림", "IF_IXML_STREAM_FACTORY, IF_IXML_STREAM, IF_IXML_ISTREAM, IF_IXML_OSTREAM", ""],
      ["파서", "IF_IXML_PARSER, IF_IXML_EVENT, IF_IXML_TOKEN_PARSER, IF_IXML_PARSE_ERROR", ""],
      ["DOM", "IF_IXML_NODE 아래 IF_IXML_DOCUMENT, _ELEMENT, _ATTRIBUTE, _TEXT, _CDATA_SECTION, _COMMENT, _PI, DTD 선언들, 그리고 IF_IXML_NODE_LIST, _NODE_COLLECTION, _NAMED_NODE_MAP, _NODE_ITERATOR, _NODE_FILTER", ""],
      ["렌더러", "IF_IXML_RENDERER, IF_IXML_TOKEN_RENDERER", ""],
      ["인코딩", "IF_IXML_ENCODING", ""]
    ], ["영역", "타입", ""]],
    ["다운캐스트", [
      ["?= / CAST", "일반 iXML 인터페이스 참조를 구체 인터페이스로 바꿔요. 실패하면 CX_SY_MOVE_CAST_ERROR예요.", "lo_elem ?= lo_node."],
      ["QUERY_INTERFACE( type )", "IF_IXML_UNKNOWN의 메서드예요. 타입 그룹 IXML의 ixml_iid... 상수를 주면, 실패해도 예외 없이 초기 참조를 돌려줘요.", "lo_elem ?= lo_node->query_interface( ixml_iid_element )."]
    ], ["방법", "설명", "예"]]
  ],
  n: [
    "iXML은 UCS-2를 지원해요. 서로게이트(surrogate) 영역 글자는 지원하지 않아서 잘못된 글자로 거부될 수 있어요.",
    "iXML은 커널의 C++ 구현을 감싼 것이고(패키지 SIXML), XSLT를 실행하는 [[CALL TRANSFORMATION]]도 내부에서 iXML DOM을 써요. iXML 스트림·문서·노드를 XSLT의 입력·출력으로 줄 수 있어요.",
    "DOM 전체 파싱은 CALL TRANSFORMATION id로도 할 수 있어요. 이때는 스트림과 팩토리를 직접 만들 필요가 없어요.",
    "같은 이름 속성이 여러 개면 DOM에는 마지막 값 하나만 들어가요.",
    "글자형 XML로 렌더링하면 앞에 BOM이 붙어요. 바이트형 테이블에 출력하면 마지막 줄이 다 차지 않을 수 있어요(GET_NUM_WRITTEN_RAW로 실제 길이 확인).",
    "순차 파싱의 '이벤트'는 반복자 개념이에요. ABAP Objects의 EVENTS도, SAX 콜백도 아니에요."
  ]
},
"iXML: DOM 읽기·쓰기 (노드, 반복자, 필터)": {
  src: ["abenabap_ixml_lib_dom_access_read.htm", "abenabap_ixml_lib_dom_direct_read.htm", "abenabap_ixml_lib_dom_iterat_read.htm", "abenabap_ixml_lib_dom_filter_read.htm", "abenabap_ixml_lib_dom_access_write.htm"],
  p: [
    "DOM에서는 XML의 각 부분(태그, 내용 등)이 따로 노드 객체예요. 그래서 XML 요소 하나가 DOM에서는 여러 노드로 이루어져요. 반복자는 구조 정보만 담은 노드까지 모두 돌기 때문에 GET_TYPE으로 노드 종류를 보거나 필터·다운캐스트로 골라야 해요."
  ],
  g: [
    ["직접 읽기", [
      ["GET_ROOT_ELEMENT", "문서의 루트 요소(IF_IXML_ELEMENT)예요.", "lo_doc->get_root_element( )"],
      ["GET_FIRST_CHILD / GET_NEXT", "첫 자식 노드, 다음 이웃 노드(IF_IXML_NODE). 없으면 초기값이에요.", "lo_elem->get_first_child( )"],
      ["GET_CHILDREN", "자식 노드 목록(IF_IXML_NODE_LIST). GET_ITEM으로 꺼내요.", ""],
      ["GET_ELEMENTS_BY_TAG_NAME_NS / FIND_FROM_NAME_NS", "이름으로 요소 모음(IF_IXML_NODE_COLLECTION)이나 요소 하나를 찾아요.", ""],
      ["GET_ATTRIBUTES", "속성 목록(IF_IXML_NAMED_NODE_MAP). GET_ITEM, GET_NAMED_ITEM_NS로 꺼내요.", ""],
      ["GET_ATTRIBUTE_NODE_NS / GET_ATTRIBUTE_NS", "속성 노드나 속성 값(string)을 이름으로 바로 읽어요. IF_IXML_ELEMENT에만 있어서 노드 참조면 먼저 다운캐스트해요.", "lo_elem->get_attribute_ns( name = 'carrid' )"]
    ], ["메서드", "하는 일", "예"]],
    ["반복자·필터", [
      ["CREATE_ITERATOR( depth )", "문서나 노드 아래 모든 노드를 도는 IF_IXML_NODE_ITERATOR예요. GET_NEXT가 초기값이면 끝이에요. 목록·모음·속성 맵에도 반복자가 있어요.", "lo_doc->create_iterator( )"],
      ["역방향 반복자, IF_IXML_INLINE_ITERATOR", "오른쪽→왼쪽, 아래→위로 돌거나 이웃 노드만 돌아요.", ""],
      ["CREATE_FILTER_NODE_TYPE / _NAME_NS / _ATTRIBUTE_NS", "노드 종류, 이름, 속성 이름·값 조건 필터(IF_IXML_NODE_FILTER)예요.", ""],
      ["CREATE_FILTER_AND / _OR / _NOT", "필터를 논리로 묶어요.", ""],
      ["SET_FILTER / CREATE_ITERATOR_FILTERED", "반복자에 필터를 붙여요.", "lo_iter->set_filter( lo_filter )"]
    ], ["메서드", "하는 일", "예"]],
    ["쓰기", [
      ["CREATE_ELEMENT_NS + APPEND_CHILD", "빈 요소를 만들고 부모(문서 자체도 가능)에 붙여요.", "lo_parent->append_child( lo_elem )"],
      ["CREATE_TEXT", "글자 내용 노드(IF_IXML_TEXT)를 만들어 APPEND_CHILD로 붙여요.", ""],
      ["CREATE_SIMPLE_ELEMENT_NS( name value parent )", "요소 만들기·내용 넣기·붙이기를 한 번에 해요.", ""],
      ["SET_ATTRIBUTE_NS( name value )", "요소에 속성을 넣어요.", ""]
    ], ["메서드", "하는 일", "예"]]
  ],
  n: [
    "읽을 때 &lt; 같은 표기는 원래 글자로, 쓸 때 < > & \" '는 XML 표기로 자동으로 바뀌어요.",
    "순차 파싱 중에 DOM에 쓰면 동작이 정의되지 않아요.",
    "노드를 지우는 메서드 등 나머지는 인터페이스 문서(SE24)에 있어요."
  ],
  chk: ["예제의 GET_VALUE( ) 메서드는 원문 이 페이지 설명에 이름이 나오지 않아요. IF_IXML_NODE에서 확인해요."]
},
"sXML Library (XML Reader·Writer, JSON)": {
  src: ["abenabap_sxml_lib_formats.htm", "abenabap_sxml_lib_parse.htm", "abenabap_sxml_lib_parse_iterative.htm", "abenabap_sxml_lib_parse_oo.htm", "abenabap_sxml_lib_render.htm", "abenabap_sxml_lib_render_token.htm", "abenabap_sxml_lib_render_oo.htm", "abenabap_sxml_lib_object_types.htm", "abenabap_sxml_lib_reader_writer.htm", "abenabap_sxml_lib_reader.htm", "abenabap_sxml_lib_writer.htm", "abenabap_sxml_lib_entities.htm", "abenabap_sxml_lib_elements.htm", "abenabap_sxml_lib_values.htm", "abenabap_sxml_lib_exceptions.htm"],
  p: [
    "Reader와 Writer는 검증(validating)해요. 잘못된 XML을 읽거나 잘못된 순서로 쓰면(예: 값 노드에 속성 넣기) 예외가 나요. 지금 노드 하나만 볼 수 있고 앞을 미리 볼 수 없어요. Reader·Writer 하나는 한 번만 쓸 수 있고 처음으로 되돌리는 메서드도 없어서, 다시 하려면 새로 만들어요.",
    "Reader는 XML을 정보 집합 트리로 봐요. 예를 들어 값이 있는 요소는 CO_NT_ELEMENT_OPEN → (자식) CO_NT_VALUE → CO_NT_ELEMENT_CLOSE 노드예요. 속성은 요소 열기 노드에 목록으로 붙어 있어서 그 위치에서만 읽을 수 있어요. 형식과 글자 인코딩은 Reader가 스스로 알아내요.",
    "토큰 방식은 NEXT_NODE로 한 칸씩 가며 Reader 속성(NODE_TYPE, PREFIX, NAME, NSURI, VALUE_TYPE, VALUE, VALUE_RAW)을 읽어요. 객체 방식은 READ_NEXT_NODE가 노드 객체(IF_IXML이 아니라 IF_SXML_NODE)를 돌려주고, 요소 열기면 CL_SXML_OPEN_ELEMENT(IF_SXML_OPEN_ELEMENT, GET_ATTRIBUTES 등)로 다운캐스트해요. 두 방식은 섞어 쓸 수 있지만 권장하지 않아요. 객체 방식이 편하지만 객체가 많이 생겨 느려질 수 있어요.",
    "Writer는 토큰 방식(노드 종류마다 메서드: OPEN_ELEMENT, WRITE_ATTRIBUTE, WRITE_VALUE, CLOSE_ELEMENT)이나 객체 방식(WRITE_NODE에 NEW_OPEN_ELEMENT, NEW_VALUE, NEW_CLOSE_ELEMENT로 만든 노드나 Reader가 준 노드를 넘김)으로 써요. 외부 저장소가 아닌 Writer는 GET_OUTPUT으로 결과를 받아요(클래스 메서드라 인터페이스 참조면 다운캐스트).",
    "Reader는 [[CALL TRANSFORMATION]]의 XML 입력으로, Writer는 알맞은 쓰기 위치에서 XML 출력으로 쓸 수 있어요. 그래서 JSON Reader를 주면 JSON을 바로 ABAP 데이터로, JSON Writer를 주면 ABAP 데이터를 JSON으로 바꿀 수 있어요([[ABAP과 JSON (JSON-XML, asJSON)]])."
  ],
  g: [
    ["형식 (IF_SXML=>CO_XT_...)", [
      ["CO_XT_XML10", "표준 XML 1.0. 기본 UTF-8. 이진 데이터는 Base64예요.", "cl_sxml_string_writer=>create( )"],
      ["CO_XT_XOP", "이진 데이터를 Base64 대신 xop:Include 참조로 빼서 따로 담아요. 패키지 타입 IF_SXML_XOP=>XOP_PACKAGE(XOP_DOCUMENT string + PARTS 해시 테이블: CONTENT_ID, BINARY_DATA). CL_SXML_XOP_WRITER / CL_SXML_XOP_READER만 써요.", ""],
      ["CO_XT_BINARY", "SAP 고유 Binary XML. 중복 정보를 줄인 이진 형식이고 UTF-8만 돼요.", "create( type = if_sxml=>co_xt_binary )"],
      ["CO_XT_JSON", "JSON. Writer는 올바른 JSON-XML을 JSON으로 쓰고, Reader는 JSON을 JSON-XML처럼 읽어요.", "create( type = if_sxml=>co_xt_json )"]
    ], ["상수", "설명", "예"]],
    ["Reader·Writer 클래스", [
      ["CL_SXML_STRING_READER / _WRITER", "바이트 문자열(xstring)", ""],
      ["CL_SXML_TABLE_READER / _WRITER", "flat 바이트형 줄 타입 인터널 테이블", ""],
      ["CL_SXML_DATASET_READER / _WRITER", "AS 인스턴스 호스트의 파일", ""],
      ["CL_SXML_HTTP_READER / _WRITER", "ICF HTTP 서비스 데이터 / ICF HTTP 클라이언트", ""],
      ["CL_SXML_XOP_READER / _WRITER", "XOP 형식만", ""],
      ["CL_SXML_READER / CL_SXML_WRITER", "추상 상위 클래스(IF_SXML_READER / IF_SXML_WRITER 포함)", ""]
    ], ["클래스", "대상", ""]],
    ["Reader 메서드", [
      ["NEXT_NODE / READ_NEXT_NODE", "다음 노드로 가요(객체 방식은 노드 객체 반환, 끝이면 초기값).", ""],
      ["CURRENT_NODE / READ_CURRENT_NODE", "지금 노드의 요소 열기 노드로 돌아가요. 속성 목록을 처음부터 다시 읽을 때 써요.", ""],
      ["PUSH_NODE", "바로 위 부모의 요소 열기 노드로 돌아가요.", ""],
      ["PUSH_BACK", "한 칸 뒤로 가지만 상태가 완전히 복원되지는 않아요.", ""],
      ["SKIP_NODE", "요소 열기부터 그 끝까지 건너뛰어요(그래도 모두 파싱). Writer를 주면 그 부분을 복사하고 형식도 바꿀 수 있어서 검증·복사에 써요.", ""],
      ["NEXT_ATTRIBUTE / NEXT_ATTRIBUTE_VALUE / GET_ATTRIBUTE_VALUE", "속성 목록을 차례로 읽거나 특정 속성 값을 VALUE에 넣어요.", ""],
      ["IF_SXML_NODE=>CO_NT_FINAL", "NODE_TYPE이 이 값이면 데이터 끝이에요.", ""]
    ], ["메서드", "하는 일", ""]],
    ["예외 클래스", [
      ["CX_SXML_ERROR (CX_DYNAMIC_CHECK)", "상위 예외. 하위에 CX_SXML_ILLEGAL_ARGUMENT_ERROR, CX_SXML_NAME_ERROR, CX_SXML_PARSE_ERROR, CX_SXML_STATE_ERROR가 있어요.", "CATCH cx_sxml_error."],
      ["CX_ABAP_XML_NAME_ERROR", "CX_DYNAMIC_CHECK 아래 이름 오류 예외예요.", ""],
      ["CX_SXML_INTERNAL_ERROR (CX_NO_CHECK)", "라이브러리 내부 오류예요. 보통 앱에서 제대로 처리할 수 없어요.", ""]
    ], ["예외", "뜻", "예"]]
  ],
  n: [
    "Writer CREATE의 TYPE으로 형식(기본 XML 1.0), ENCODING으로 글자 인코딩(기본 UTF-8)을 정해요. Binary XML Writer는 기본값만 받아요. UTF16BE·UTF16LE면 앞에 BOM이 붙어요.",
    "토큰 방식에서 Reader 속성은 비어 있지 않은 값으로만 덮어써요. 이름 없는 노드나 값 없는 노드에서는 앞 노드의 NAME, VALUE가 남아 있을 수 있어요.",
    "같은 이름 속성이 여러 개면 토큰 방식은 모두 순서대로 읽고, 객체 방식은 마지막 값 하나만 읽어요.",
    "sXML 파서는 iXML보다 엄격해요. 네임스페이스 접두사는 같은 요소나 상위 요소에서 선언돼야 해요.",
    "Writer는 지금 XML 주석, CDATA 섹션, 처리 명령(PI)을 지원하지 않아요.",
    "sXML은 UTF(서로게이트 포함)를 지원하고, Simple Transformation도 내부에서 sXML을 써요."
  ]
}
});
