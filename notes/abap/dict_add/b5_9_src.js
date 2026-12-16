// 묶음 5 원문 페이지 연결: 기존 항목에 하위 원문 페이지 링크를 달고, 빠진 옵션만 덧붙여요(기존 내용은 바꾸지 않아요).
(function(){
const S = {
"GET CURSOR": ["abapget_cursor_field.htm"],
"SELECTION-SCREEN, BEGIN OF (화면)": ["abapselection-screen_normal.htm"],
"SELECTION-SCREEN": ["abapselection-screen_layout.htm"],
"SELECTION-SCREEN INCLUDE": [
"abapselection-screen_include_param.htm",
"abapselection-screen_include_selop.htm",
"abapselection-screen_include_comnt.htm",
"abapselection-screen_include_pushb.htm",
"abapselection-screen_include_block.htm"
],
"PARAMETERS": ["abapparameters_type.htm", "abapparameters_screen.htm", "abapparameters_value.htm"],
"SELECT-OPTIONS": ["abapselect-options_for.htm", "abapselect-options_screen.htm", "abapselect-options_value.htm"],
"WRITE": ["abapwrite_skip.htm"],
"NEW-PAGE": ["abapnew-page_options.htm"],
"READ LINE": ["abapread_line_result.htm"],
"MODIFY LINE": ["abapmodify_line_modification.htm"],
"SCROLL": ["abapscroll_list_horizontal.htm", "abapscroll_list_vertical.htm"],
"DESCRIBE LIST": ["abapdescribe_list_page_properties.htm"],
"SET PF-STATUS": ["abapset_pf-status_list.htm"],
"SET TITLEBAR": ["abapset_titlebar_list.htm"],
"AT LINE-SELECTION": ["abapat_list_event.htm"],
"AT USER-COMMAND": ["abapat_list_event.htm"]
};
Object.keys(S).forEach(k => { if (DETAIL[k]) DETAIL[k].src = Array.from(new Set((DETAIL[k].src || []).concat(S[k]))); else console.warn('no DETAIL', k); });

// 빠진 옵션 덧붙이기
const G = (k, g) => { if (DETAIL[k] && DETAIL[k].g) DETAIL[k].g.push(g); };
const N = (k, t) => { if (DETAIL[k]) (DETAIL[k].n = DETAIL[k].n || []).push(t); };











})();
