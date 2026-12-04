// 묶음 1 원문 페이지 연결: 기존 항목에도 하위 원문 페이지 링크를 달아요.
(function(){
const S = {
"= (대입 연산자)": [
"abenequals_return_values.htm",
"abenequals_calc_expr.htm",
"abenequals_arith_expr.htm",
"abenequals_string_expr.htm"
],
"CONV #( )": [
"abenconv_constructor_inference.htm"
],
"CORRESPONDING #( )": [
"abencorresponding_constr_arg_type.htm",
"abencorresponding_constr_using.htm",
"abencorresponding_constr_mapping.htm",
"abencorresponding_constr_dupl.htm",
"abencorresponding.htm"
],
"ASSIGN": [
"abapassign_mem_area.htm",
"abapassign_mem_area_static_dobj.htm",
"abapassign_mem_area_dynamic_dobj.htm",
"abapassign_dynamic_components.htm",
"abapassign_mem_area_dynamic_access.htm",
"abapassign_mem_area_writable_exp.htm",
"abapassign_casting.htm",
"abapassign_range.htm",
"abapassign_else_unassign.htm",
"abenset_field_symbols.htm"
],
"FIND": [
"abapfind_pattern.htm",
"abapfind_section_of.htm",
"abapfind_options.htm"
],
"REPLACE": [
"abapreplace_in_pattern.htm",
"abapreplace_options.htm",
"abapreplace_in_position.htm"
],
"SHIFT": [
"abapshift_places.htm",
"abapshift_direction.htm",
"abapshift_deleting.htm"
],
"WRITE TO": [
"abenwrite_formats.htm",
"abapwrite_to_options.htm",
"abenwrite_truncations.htm"
],
"문자열 함수 모음": [
"abendescriptive_functions.htm",
"abencount_functions.htm",
"abenprocess_functions.htm"
],
"READ TABLE itab": [
"abapread_table_key.htm",
"abapread_table_free.htm",
"abapread_table_index.htm",
"abapread_table_outdesc.htm",
"abapread_table_transport_options.htm",
"abenitab.htm",
"abentable_processing_statements.htm"
],
"LOOP AT itab": [
"abaploop_at_itab_result.htm",
"abaploop_at_itab_cond.htm",
"abapendat.htm",
"abaploop_at_itab_variants.htm",
"abapendloop.htm"
],
"AT (LOOP 그룹 처리)": [
"abapendat.htm"
],
"LOOP AT ... GROUP BY": [
"abaploop_at_itab_group_by_key.htm",
"abaploop_at_itab_group_by_binding.htm"
],
"INSERT itab": [
"abapinsert_itab_linespec.htm",
"abapinsert_itab_position.htm",
"abapinsert_itab_result.htm"
],
"COLLECT": [
"abapcollect_itab_result.htm"
],
"APPEND": [
"abapappend_linespec.htm",
"abapappend_result.htm"
],
"MODIFY itab": [
"abapmodify_itab_single.htm",
"abapmodify_itab_table_key.htm",
"abapmodify_itab_index.htm",
"abapmodify_itab_result.htm",
"abapmodify_itab_multiple.htm"
],
"DELETE itab": [
"abapdelete_itab_line.htm",
"abapdelete_itab_key.htm",
"abapdelete_itab_index.htm",
"abapdelete_itab_lines.htm"
],
"PROVIDE": [
"abapendprovide.htm",
"abeninternal_table_interval_spcl.htm"
],
"테이블 식 itab[ ]": [
"abentable_exp_itab_line.htm",
"abentable_exp_result.htm",
"abentable_exp_chaining.htm",
"abentable_exp_optional_default.htm",
"abentable_exp_lhs.htm",
"abentable_processing_expr_func.htm",
"abentable_functions.htm"
],
"FOR (테이블 반복 식)": [
"abenfor_in_itab.htm"
],
"FILTER #( )": [
"abenconstructor_expr_filter_basic.htm",
"abenconstructor_expr_filter_table.htm"
],
"EXACT #( )": [
"abenlossless_move.htm",
"abapmove_exact.htm",
"abenmove_exact_elementary.htm",
"abenmove_exact_elementary_valid.htm",
"abenmove_exact_elementary_fit.htm",
"abenmove_exact_structure.htm",
"abenmove_exact_itab.htm"
],
"strlen( ) 등 길이 함수": [
"abendescriptive_functions_binary.htm"
],
"문자열 처리 기본 (뒤 공백, 글자·바이트)": [
"abenabap_data_string.htm",
"abenstring_processing_statements.htm",
"abenstring_processing_expr_func.htm",
"abenstring_expr_perfo.htm",
"abenbyte_processing_expr_func.htm",
"abenbinary_functions.htm",
"abencl_abap_string_utilities.htm"
],
"대입 변환 규칙 (기본 타입)": [
"abenvalue_assignments.htm",
"abenabap_data_move.htm",
"abennumeric_source_fields.htm",
"abencharacter_source_fields.htm",
"abenbyte_source_fields.htm",
"abendate_time_source_fields.htm",
"abenconversion_type_xstring.htm",
"abents_value.htm",
"abenconversion_perfo.htm"
],
"메시 (Mesh)": [
"abenmesh_path_result_init_assoc.htm",
"abenmesh_path_result_chaining.htm"
],
"DESCRIBE FIELD": [
"abendescribe_field.htm",
"abapdescribe.htm",
"abendescribe_internal.htm",
"abapdescribe_field_into.htm"
],
"업캐스트·다운캐스트 (=, ?=)": [
"abenreference_assignments.htm"
],
"CLEAR": [
"abeninitializations.htm"
],
"CL_ABAP_DIFF": [
"abenitab_system_classes.htm"
],
"산술 연산자 + - * / DIV MOD **": [
"abencompute_expressions.htm",
"abenmathematical_functions.htm"
],
"| | (문자열 템플릿)": [
"abapcompute_string.htm"
]
};
Object.keys(S).forEach(k => { if (DETAIL[k]) DETAIL[k].src = Array.from(new Set((DETAIL[k].src || []).concat(S[k]))); else console.warn('no DETAIL', k); });
})();
