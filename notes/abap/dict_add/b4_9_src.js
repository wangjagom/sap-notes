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















G("EXPORT", ["더 있는 옵션", [
  ["EXPORT p1 FROM dobj1 ...", "p1 = dobj1과 같아요", ""],
  ["EXPORT (ptab)", "동적 목록: 이름 열과 데이터 객체 이름 열이 있는 2열 표", ""],
  ["... COMPRESSION ON | OFF", "압축. DB 테이블은 기본 ON, 나머지는 기본 OFF", "TO MEMORY ID 'X' COMPRESSION ON"],
  ["TO DATA BUFFER xstr", "xstring에 저장 (기존 내용 덮어씀)", ""],
  ["TO INTERNAL TABLE itab", "첫 열 s/i, 둘째 열 x인 표준 테이블에 저장", ""],
  ["TO DATABASE dbtab(ar) [FROM wa] [CLIENT cl] ID id", "Export/Import 테이블에. 다음 DB 커밋에 확정", "Export/Import 테이블 (INDX 형식)"],
  ["TO SHARED MEMORY / SHARED BUFFER dbtab(ar) ... ID id", "AS 인스턴스의 공유 메모리. BUFFER는 꽉 차면 오래된 것을 밀어내요", ""]
]]);
N("EXPORT", "파라미터 이름은 대문자로 바뀌고 255자까지예요. 참조 타입은 저장할 수 없어요.", "MEMORY ID는 대소문자를 구분하는 60자 이내 글자예요. 같은 ID의 클러스터는 통째로 덮어써요.", "예외는 [[데이터 클러스터 (Data Cluster)]]의 표를 봐요.");

G("IMPORT", ["더 있는 규칙", [
  ["IMPORT p1 TO dobj1 ...", "p1 = dobj1과 같아요", ""],
  ["IMPORT (ptab)", "동적 목록", ""],
  ["없는 파라미터", "무시하고 대상 값은 그대로", ""],
  ["타입 규칙", "같은 타입이어야 해요. 예외: c 길이 차이, 같은 길이 n → c, 구조 마지막 c 성분 길이, 대상 구조가 더 길면 뒤 성분 초기화", ""],
  ["... FROM DATABASE dbtab(ar) [TO wa] [CLIENT cl] ID id", "사용자 필드를 wa로 받아요", ""],
  ["sy-subrc = 0 / 4", "클러스터를 찾음 / 못 찾음", ""]
]]);
N("IMPORT", "타입이 다른 대상으로 읽으려면 [[IMPORT, 변환 옵션 (ACCEPTING PADDING ...)]]을 써요. 바이트 순서와 글자 형식은 자동으로 바뀌어요.");

G("IMPORT DIRECTORY", ["결과 itab (구조 CDIR)", [
  ["NAME (CHAR 30)", "파라미터 이름", ""],
  ["OTYPE (CHAR 1)", "F 기본 평평, G 문자열, R 평평한 구조, S 깊은 구조, T 평평한 줄 테이블, C 깊은 줄 테이블", ""],
  ["FTYPE (CHAR 1)", "자세한 타입", ""],
  ["TFILL (INT4) / FLENG (INT2)", "채운 길이·줄 수 / 길이(바이트)", ""]
]]);

N("FREE MEMORY", "ID 없는 FREE MEMORY(ABAP 메모리의 모든 클러스터 삭제)는 Obsolete예요. ID가 필수인 DELETE FROM MEMORY ID가 안전해요.");
N("DELETE FROM (데이터 클러스터)", "sy-subrc: 0 찾아서 지움, 4 못 찾음. DB 삭제 중 SQL 오류는 CX_SY_EXPIMP_DB_SQL_ERROR예요.");

G("OPEN DATASET", ["더 있는 옵션", [
  ["FOR INPUT", "읽기. 파일이 없으면 sy-subrc = 8", ""],
  ["FOR OUTPUT", "쓰기. 있으면 내용을 지우고, 없으면 만들어요. 읽기도 돼요", ""],
  ["FOR APPENDING", "끝에 붙이기. 없으면 만들어요. READ DATASET은 sy-subrc = 4", ""],
  ["FOR UPDATE", "기존 내용 고치기. 없으면 sy-subrc = 8", ""],
  ["AT POSITION pos", "파일 시작부터 pos 바이트 위치에서 열어요", ""],
  ["MESSAGE msg", "열기 실패 때 OS 메시지를 받아요 (늘 쓰기 권장)", "MESSAGE DATA(lv_msg)"],
  ["IGNORING CONVERSION ERRORS", "코드 페이지 변환 오류 예외를 막아요", ""],
  ["REPLACEMENT CHARACTER rc", "못 바꾼 글자를 rc로", ""],
  ["sy-subrc", "0 열림 / 8 OS가 못 열었어요", ""]
]]);
N("OPEN DATASET", "예외: 이미 열린 파일 CX_SY_FILE_OPEN, 권한 없음 CX_SY_FILE_AUTHORITY, 코드 페이지 CX_SY_CODEPAGE_CONVERTER_INIT·CX_SY_CONVERSION_CODEPAGE, 파이프 미지원 CX_SY_PIPES_NOT_SUPPORTED.", "인코딩·줄바꿈·LEGACY 모드는 [[OPEN DATASET, 인코딩·줄바꿈·엔디언·코드 페이지]], FILTER·TYPE은 [[OPEN DATASET, TYPE / FILTER (OS 옵션)]], 권한은 [[파일 접근 권한 (S_DATASET, SPTH, 파일 이름 검사)]]를 봐요.");

N("READ DATASET", "sy-subrc: 텍스트는 0 줄 끝까지 읽음, 4 파일 끝 뒤를 읽으려 함. 바이너리는 0 다 채움(또는 정확히 끝), 4 끝에 닿아 덜 채움.", "예외: CX_SY_FILE_OPEN_MODE(안 열렸거나 FOR APPENDING), CX_SY_FILE_IO, CX_SY_CONVERSION_CODEPAGE.");
N("TRANSFER", "열리지 않은 파일이면 문장이 파일을 자동으로 열지 않고 CX_SY_FILE_OPEN_MODE예요. 그 밖의 예외: CX_SY_FILE_IO, CX_SY_FILE_AUTHORITY, CX_SY_CONVERSION_CODEPAGE, CX_SY_TOO_MANY_FILES.");
N("GET DATASET", "예외: CX_SY_FILE_OPEN_MODE(안 열림), CX_SY_FILE_POSITION(위치 못 읽음), CX_SY_CONVERSION_OVERFLOW(pos가 작음).");
N("SET DATASET", "POSITION END OF FILE로 끝으로 가요. 예외: CX_SY_FILE_OPEN_MODE, CX_SY_FILE_POSITION, 코드 페이지 관련.");
N("TRUNCATE DATASET", "예외: CX_SY_FILE_OPEN_MODE, CX_SY_FILE_POSITION, CX_SY_FILE_TRUNCATE, CX_SY_FILE_AUTHORITY.");
N("CLOSE DATASET", "닫기 실패는 CX_SY_FILE_CLOSE예요. 열리지 않은 파일을 닫아도 오류는 아니에요.");
N("DELETE DATASET", "sy-subrc: 0 지움, 4 못 지움. 권한은 S_DATASET(삭제 활동)으로 검사하고 없으면 CX_SY_FILE_AUTHORITY예요. 열린 파일은 CX_SY_FILE_OPEN.");



N("SET UPDATE TASK LOCAL", "sy-subrc: 0 켜짐, 1 이미 일반 업데이트 모듈을 등록해서 못 켬. VB2(낮은 우선순위) 모듈에는 효과가 없어요.", "로컬 업데이트는 별도 업데이트 세션이 아니라 지금 ABAP 세션의 새 내부 세션에서 돌아요.");

N("COMMIT CONNECTION", "DB_COMMIT 함수 모듈은 애플리케이션 로그용 이벤트를 일으켜요. 소문자가 들어간 이름의 연결(Native SQL·AMDP에서 연 것)은 이 문장으로 처리할 수 없어요.", "연결 종류는 [[DB 연결 (Database Connections)]]를 봐요.");
N("ROLLBACK CONNECTION", "그 연결의 Global Temporary Table도 비워요. 업데이트 중 표준 연결에 쓰면 런타임 오류예요.");

N("EXEC SQL", "호스트 변수·INTO·커서는 [[EXEC SQL: 호스트 변수, INTO, 커서 (OPEN, FETCH, CLOSE)]], 프로시저·연결은 [[EXEC SQL: EXECUTE PROCEDURE, CONNECT]]에 있어요. 새 코드는 [[ADBC: CL_SQL_STATEMENT]]를 써요.");
})();
