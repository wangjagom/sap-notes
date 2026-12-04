// 묶음 2 원문 페이지 연결: 기존 항목에도 하위 원문 페이지 링크를 달고, 빠진 옵션은 덧붙이기만 해요.
(function(){
const S = {
"시스템 필드 sy-": ["abensystem_fields_internal.htm"],
"CLASS": [
"abendeclarations.htm",
"abenabap_declarations.htm",
"abenclasses_and_interfaces.htm",
"abapclass_implementation.htm",
"abapendclass.htm",
"abenclass_ifac_components.htm",
"abentypes_attributes.htm"
],
"METHODS": ["abenmethods.htm"],
"EVENTS": ["abenevents.htm", "abapevents_parameters.htm"],
"INTERFACES": ["abeninterfaces.htm"],
"TYPES": [
"abentypes_statements.htm",
"abaptypes_simple.htm",
"abaptypes_referring.htm",
"abaptypes_references.htm"
],
"TYPES BEGIN OF MESH": ["abaptypes_mesh_association.htm"],
"TYPES, 테이블 타입": [
"abaptypes_tabcat.htm",
"abaptypes_keydef.htm",
"abaptypes_primary_key.htm",
"abaptypes_secondary_key.htm"
],
"DATA": [
"abapdata_simple.htm",
"abapdata_referring.htm",
"abapdata_enum.htm",
"abapdata_references.htm",
"abapdata_itab.htm",
"abapdata_keydef.htm",
"abapdata_primary_key.htm",
"abapdata_secondary_key.htm",
"abapdata_ranges.htm"
],
"FIELD-SYMBOLS": ["abenabap_field_symbols.htm"],
"INFOTYPES": ["abendeclarations_spcl.htm"],
"CREATE DATA": [
"abencreate_objects.htm",
"abapcreate_data_implicit.htm",
"abapcreate_data_built_in.htm",
"abapcreate_data_existing.htm",
"abapcreate_data_handle.htm",
"abapcreate_data_reference.htm",
"abapcreate_data_itab.htm",
"abapcreate_data_area_handle.htm"
],
"CREATE OBJECT": [
"abapcreate_object_implicit.htm",
"abapcreate_object_explicit.htm",
"abapcreate_object_area_handle.htm",
"abapcreate_object_parameters.htm"
],
"NEW #( )": [
"abennew_constructor_params_initial.htm",
"abennew_constructor_params_single.htm",
"abennew_constructor_params_struct.htm",
"abennew_constructor_params_itab.htm",
"abennew_constructor_params_lspc.htm",
"abennew_constructor_params_class.htm"
],
"VALUE #( )": [
"abenvalue_constructor_params_init.htm",
"abenvalue_constructor_params_struc.htm",
"abenvalue_constructor_params_itab.htm",
"abenvalue_constructor_params_lspc.htm"
],
"SET PARAMETER": ["abenspa_gpa.htm"],
"CALL METHOD": ["abenmethod_calls_dynamic.htm", "abapcall_method_meth_ident_dyna.htm"],
"CALL FUNCTION": ["abapcall_function_general.htm", "abapcall_function_parameter.htm"],
"PERFORM": ["abapperform_general.htm", "abapperform_form.htm", "abapperform_parameters.htm"],
"SET HANDLER": ["abencall_event_handler.htm", "abapset_handler_instance.htm", "abapset_handler_static.htm"],
"비교 연산자 = <> < > <= >=": ["abenlogexp_any_operand.htm"],
"line_exists( )": ["abenpredicate_functions_tabs.htm"],
"xsdbool( ), boolc( )": ["abenlogic_functions.htm"],
"IF": ["abencontrol_structures.htm", "abenabap_branches.htm", "abapelseif.htm", "abapelse.htm", "abapendif.htm"],
"CASE": ["abapwhen.htm", "abapendcase.htm"],
"CASE TYPE OF": ["abapwhen_type.htm"],
"DO": ["abenabap_loops.htm", "abapenddo.htm"],
"WHILE": ["abapendwhile.htm"],
"WAIT": ["abenwait.htm"],
"RAISE EXCEPTION": ["abapraise_exception_class.htm", "abapraise_exception_message.htm"],
"TRY": ["abapendtry.htm"],
"RAISE SHORTDUMP": ["abapraise_shortdump_message.htm"],
"REDUCE #( )": ["abenreduce_constructor_inference.htm"]
};
Object.keys(S).forEach(k => { if (DETAIL[k]) DETAIL[k].src = Array.from(new Set((DETAIL[k].src || []).concat(S[k]))); else console.warn('no DETAIL', k); });

// 기존 항목에 빠진 옵션 덧붙이기 (바꾸기·지우기 없음)
const G = (k, g) => { if (DETAIL[k]) { DETAIL[k].g = DETAIL[k].g || []; DETAIL[k].g.push(g); } };
const N = (k, ...t) => { if (DETAIL[k]) { DETAIL[k].n = DETAIL[k].n || []; DETAIL[k].n.push(...t); } };

G("CREATE DATA", ["더 많은 모양 (묶음 2 보충)", [
  ["CREATE DATA dref.", "TYPE 없이 쓰면 dref의 정적 타입(완전한 타입)으로 만들어요.", "DATA lr TYPE REF TO sflight. CREATE DATA lr."],
  ["... TYPE abap_type [LENGTH len] [DECIMALS dec]", "내장 타입. 길이·소수 자리는 실행 중 값으로 줄 수 있어요.", "CREATE DATA lr TYPE c LENGTH lv_len."],
  ["... TYPE|LIKE [LINE OF] dtype|dobj", "기존 타입·데이터 객체 기준", ""],
  ["... TYPE HANDLE handle", "RTTS 타입 설명 객체(CL_ABAP_DATADESCR)로 만들어요. 동적 타입 생성(RTTC)과 함께 써요.", "CREATE DATA lr TYPE HANDLE lo_struct."],
  ["... TYPE REF TO type", "참조 변수를 만들어요.", ""],
  ["... TYPE {STANDARD|SORTED|HASHED} TABLE OF type [WITH key]", "테이블을 만들어요. 키도 동적으로 줄 수 있어요.", "WITH UNIQUE KEY (lt_keys)"],
  ["... AREA HANDLE handle", "Shared Objects 영역 인스턴스 버전 안에 만들어요.", ""]
]]);
N("CREATE DATA",
  "메모리가 부족하거나 동적 타입 이름이 틀리면 CX_SY_CREATE_DATA_ERROR 예외가 나요.",
  "새 코드에서 타입이 정적으로 정해져 있으면 NEW #( )가 더 짧아요. CREATE DATA는 타입을 실행 중에 정할 때 써요.");

G("CREATE OBJECT", ["더 많은 모양 (묶음 2 보충)", [
  ["CREATE OBJECT oref.", "oref의 정적 타입 클래스로 만들어요. 추상 클래스나 인터페이스면 TYPE이 필요해요.", ""],
  ["... TYPE class | TYPE (name)", "하위 클래스나 동적으로 정한 클래스로 만들어요(업캐스트).", ""],
  ["... AREA HANDLE handle", "Shared Objects 영역에 만들어요. 클래스가 SHARED MEMORY ENABLED여야 해요.", ""],
  ["... EXPORTING p1 = a1 ... EXCEPTIONS ...", "인스턴스 생성자 파라미터", ""],
  ["... PARAMETER-TABLE ptab EXCEPTION-TABLE etab", "동적 생성자 파라미터", ""]
]]);
N("CREATE OBJECT",
  "생성자가 예외로 끝나면 객체는 만들어지지 않고 oref는 원래 값을 유지해요.",
  "동적 클래스 이름이 없으면 CX_SY_CREATE_OBJECT_ERROR 예외가 나요.");

G("NEW #( )", ["파라미터 모양 (묶음 2 보충)", [
  ["NEW dtype( )", "초기값을 가진 익명 데이터 객체", ""],
  ["NEW dtype( dobj )", "기본·구조체·테이블·참조 타입에 값 하나", "NEW i( 5 )"],
  ["NEW struc_type( c1 = v1 c2 = v2 )", "구조체 컴포넌트별 값. BASE도 돼요.", ""],
  ["NEW itab_type( ( ... ) ( ... ) )", "테이블 줄들. LINES OF, FOR도 돼요.", ""],
  ["NEW class( p1 = a1 )", "인스턴스 생성자 파라미터로 객체를 만들어요.", ""]
]]);
N("NEW #( )", "NEW로 만든 결과를 같은 참조 변수에 대입하면, 식이 끝날 때까지 원래 참조를 식 안에서 쓸 수 있어요.");

G("VALUE #( )", ["줄 지정 (line_spec, 묶음 2 보충)", [
  ["( comp = v ... )", "한 줄. 구조체 줄이면 컴포넌트별, 기본 줄이면 ( v )", ""],
  ["LINES OF jtab [FROM i1] [TO i2] [STEP n] [USING KEY k]", "다른 테이블의 줄을 통째로 넣어요.", ""],
  ["comp = v ( ... ) ( ... )", "앞에 적은 컴포넌트 값을 뒤 줄들에 공통으로 넣어요.", ""],
  ["VALUE #( )", "초기값 (모든 타입)", ""]
]]);
N("VALUE #( )", "대상 테이블 자신을 VALUE 안에서 쓰면, 계산 전에 대상이 먼저 초기화돼요. 원래 값이 필요하면 BASE나 LET으로 먼저 보관해요.");

G("SET HANDLER", ["등록 대상 (묶음 2 보충)", [
  ["SET HANDLER h1 h2 FOR oref", "특정 객체의 인스턴스 이벤트", ""],
  ["SET HANDLER h FOR ALL INSTANCES", "지금과 앞으로 만들어질 모든 객체", ""],
  ["SET HANDLER h (FOR 없음)", "정적 이벤트(CLASS-EVENTS) 핸들러", ""],
  ["... ACTIVATION abap_false", "등록을 해제해요.", "ACTIVATION space"]
]]);

G("RAISE EXCEPTION", ["더 자세한 모양 (묶음 2 보충)", [
  ["RAISE EXCEPTION TYPE cx EXPORTING p1 = a1", "예외 객체를 만들며 생성자 파라미터를 넘겨요.", ""],
  ["RAISE EXCEPTION oref", "이미 만든 예외 객체를 다시 일으켜요. 새 객체를 만들지 않아요.", "RAISE EXCEPTION lx."],
  ["RAISE RESUMABLE EXCEPTION ...", "재개 가능한 예외. CATCH BEFORE UNWIND + RESUME으로 이어 갈 수 있어요.", ""],
  ["... MESSAGE tn(id) [WITH v1 ... v4]", "T100 메시지를 예외 객체에 연결해요. IF_T100_DYN_MSG(또는 IF_T100_MESSAGE) 구현 필요", "MESSAGE e001(zmsg)"],
  ["... MESSAGE ID mid TYPE mtype NUMBER num", "메시지를 동적으로 지정", ""],
  ["... USING MESSAGE", "sy-msgid, sy-msgno, sy-msgty, sy-msgv1~4의 현재 메시지를 그대로 연결해요.", "옛 예외를 감쌀 때"]
]]);
N("RAISE EXCEPTION",
  "MESSAGE를 쓰면 생성자의 TEXTID를 넘기면 안 돼요. 메시지 속성은 생성자 실행 뒤에 채워져요.",
  "같은 처리 블록에서 비클래스 예외(RAISE 예외이름, MESSAGE ... RAISING)와 섞어 쓸 수 없어요.");

G("RAISE SHORTDUMP", ["메시지 연결 (묶음 2 보충)", [
  ["RAISE SHORTDUMP TYPE cx MESSAGE tn(id) WITH ...", "short dump에 보일 메시지를 연결해요. 문법은 RAISE EXCEPTION ... MESSAGE와 같아요.", ""],
  ["RAISE SHORTDUMP oref", "기존 예외 객체로. 이 모양에는 MESSAGE를 못 붙여요.", ""]
]]);

N("IF", "ELSEIF는 몇 개든 쓸 수 있고, 위에서부터 처음 참인 블록 하나만 실행해요. ELSE는 하나만, 맨 끝에 와요.");
N("CASE", "WHEN 뒤에 OR로 여러 값을 적을 수 있어요. WHEN OTHERS는 맨 끝에 하나만 와요. 비교는 = 규칙으로 해요.");
N("CASE TYPE OF", "WHEN TYPE class INTO target으로 맞는 타입의 참조를 바로 받을 수 있어요. 정적으로 절대 맞을 수 없는 타입을 적으면 문법 오류예요.");
N("REDUCE #( )", "제네릭 파라미터에 REDUCE #( )를 넘기면 INIT 뒤 첫 선언의 타입을 쓰고, 맞지 않으면 csequence → string, numeric → decfloat34 같은 규칙으로 정해요.");
N("SET PARAMETER", "SPA/GPA 파라미터는 사용자 메모리에 있어서 같은 사용자 로그온의 여러 세션이 함께 써요. 프로그램에서 쓰는 파라미터 이름은 TPARA 테이블(PARAMID 열)에 대문자로 등록돼 있어야 해요. 다른 애플리케이션의 파라미터를 실수로 덮어쓰지 않게 조심해요.", "SU01의 Parameters 탭에 넣은 값은 로그온할 때 자동으로 설정돼요. 여러 세션이 병렬로 같은 파라미터를 쓰는 프로그래밍은 권하지 않아요.");
})();
