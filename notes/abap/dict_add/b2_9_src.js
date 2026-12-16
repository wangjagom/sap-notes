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



G("NEW #( )", ["파라미터 모양 (묶음 2 보충)", [
  ["NEW dtype( )", "초기값을 가진 익명 데이터 객체", ""],
  ["NEW dtype( dobj )", "기본·구조체·테이블·참조 타입에 값 하나", "NEW i( 5 )"],
  ["NEW struc_type( c1 = v1 c2 = v2 )", "구조체 컴포넌트별 값. BASE도 돼요.", ""],
  ["NEW itab_type( ( ... ) ( ... ) )", "테이블 줄들. LINES OF, FOR도 돼요.", ""],
  ["NEW class( p1 = a1 )", "인스턴스 생성자 파라미터로 객체를 만들어요.", ""]
]]);
N("NEW #( )", "NEW로 만든 결과를 같은 참조 변수에 대입하면, 식이 끝날 때까지 원래 참조를 식 안에서 쓸 수 있어요.");



G("RAISE SHORTDUMP", ["메시지 연결 (묶음 2 보충)", [
  ["RAISE SHORTDUMP TYPE cx MESSAGE tn(id) WITH ...", "short dump에 보일 메시지를 연결해요. 문법은 RAISE EXCEPTION ... MESSAGE와 같아요.", ""],
  ["RAISE SHORTDUMP oref", "기존 예외 객체로. 이 모양에는 MESSAGE를 못 붙여요.", ""]
]]);

N("REDUCE #( )", "제네릭 파라미터에 REDUCE #( )를 넘기면 INIT 뒤 첫 선언의 타입을 쓰고, 맞지 않으면 csequence → string, numeric → decfloat34 같은 규칙으로 정해요.");
})();
