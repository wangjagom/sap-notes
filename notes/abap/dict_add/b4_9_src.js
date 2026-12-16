// 묶음 4 원문 페이지 연결: 기존 항목에 하위 원문 페이지 링크를 달고, 빠진 옵션만 덧붙여요(바꾸기·지우기 없음).
(function(){
const S = {
"WITH (공통 테이블 식)": ["abapwith_subquery.htm", "abapwith_mainquery.htm", "abapendwith.htm"],
"OPEN CURSOR": ["abapopen_cursor_mainquery.htm"],
"INSERT dbtab": ["abapinsert_source.htm"],
"UPDATE": ["abapupdate_source.htm"],
"MODIFY dbtab": ["abapmodify_source.htm"],
"DELETE dbtab": ["abapdelete_where.htm", "abapdelete_source.htm"],
"EXPORT": ["abapexport_data_cluster_param.htm", "abapexport_data_cluster_medium.htm"],
"IMPORT": ["abapimport_parameterlist.htm", "abapimport_medium.htm"],
"OPEN DATASET": ["abapopen_dataset_access.htm", "abapopen_dataset_position.htm", "abapopen_dataset_error_handling.htm"]
};
Object.keys(S).forEach(k => { if (DETAIL[k]) DETAIL[k].src = Array.from(new Set((DETAIL[k].src || []).concat(S[k]))); else console.warn('no DETAIL', k); });

// 빠진 옵션 덧붙이기
const G = (k, g) => { if (DETAIL[k]) (DETAIL[k].g = DETAIL[k].g || []).push(g); else console.warn('no DETAIL', k); };
const N = (k, ...t) => { if (DETAIL[k]) (DETAIL[k].n = DETAIL[k].n || []).push(...t); else console.warn('no DETAIL', k); };

























})();
