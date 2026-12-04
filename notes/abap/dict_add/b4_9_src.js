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

N("SELECT", "절 전체 순서, sy-subrc(0, 4, 6, 8), sy-dbcnt는 [[SELECT 절 구성 (mainquery_clauses)]]에, SELECT 반복은 [[ENDSELECT (SELECT 반복)]]에 정리했어요.");

G("SELECT SINGLE", ["잠금 옵션과 sy-subrc", [
  ["FOR UPDATE", "읽은 줄에 DB 배타 잠금. WHERE에 PK 전체를 = 와 AND로 써야 해요 (아니면 결과 없음, sy-subrc = 8)", "SELECT SINGLE ... FOR UPDATE"],
  ["FOR UPDATE NOWAIT", "기다리지 않고 잠금 시도. 못 걸면 sy-subrc = 6, 데이터 안 읽음. 문장 맨 끝에 써요", "... INTO @ls FOR UPDATE NOWAIT."],
  ["같이 못 쓰는 것", "FOR ALL ENTRIES, ORDER BY, UP TO, OFFSET. OPEN CURSOR·서브쿼리에서도 못 써요", ""]
]]);
N("SELECT SINGLE", "여러 줄이 조건에 맞으면 그중 아무 한 줄이에요. 순서가 필요하면 ORDER BY ... UP TO 1 ROWS를 써요(이건 표 형태라 INTO TABLE이나 ENDSELECT가 필요해요).", "FOR UPDATE는 쓰기가 허용된 소스에만 쓰고, 잘못 쓰면 교착(deadlock)이 생길 수 있어요. 버퍼도 건너뛰어요.");

G("SELECT, JOIN", ["더 있는 옵션", [
  ["CROSS JOIN", "ON 없이 두 소스의 모든 줄 조합 (7.51)", "FROM t000 CROSS JOIN t100"],
  ["INNER | LEFT OUTER | RIGHT OUTER 카디널리티 JOIN", "ONE TO ONE, MANY TO ONE, EXACT ONE TO ... 등. 일부 DB에서만 최적화에 쓰여요. 데이터와 맞아야 해요 (7.58)", "LEFT OUTER MANY TO ONE JOIN"],
  ["( join )", "괄호로 조인 순서 지정", ""]
]]);
N("SELECT, JOIN", "카디널리티를 안 쓰면 기본은 MANY TO MANY예요. 틀린 카디널리티를 주면 결과가 틀릴 수 있어요.");

N("SELECT, FOR ALL ENTRIES", "중복 줄은 DB나 AS ABAP에서 지워져요. 결과에 PK 전체를 넣지 않으면 서로 다른 줄이 하나로 합쳐질 수 있어요.", "인터널 테이블이 비면 클라이언트 조건까지 포함해 WHERE 전체가 무시돼요(USING ALL CLIENTS면 모든 클라이언트를 읽어요).", "JOIN, 서브쿼리, FROM @itab로 바꿀 수 있는지 먼저 생각해요.");

N("SELECT, WHERE", "WHERE의 모든 관계식은 [[ABAP SQL: 조건 (sql_cond)]]와 그 아래 항목(비교, LIKE, IN, BETWEEN·IS NULL·EXISTS, 범위 테이블, 동적 조건, 서브쿼리)에 정리했어요.");

G("SELECT, GROUP BY", ["더 있는 옵션", [
  ["GROUP BY (grouping_syntax)", "동적 묶음 기준", "GROUP BY (lv_group)"],
  ["GROUP BY 식", "SQL 식으로 묶기 (집계·윈도 식 제외)", "GROUP BY substring( carrid, 1, 1 )"]
]]);
N("SELECT, GROUP BY", "GROUPING SETS와 GROUPING( )은 [[GROUP BY GROUPING SETS, GROUPING( )]]에, 집계 함수 전체는 [[SQL 집계 함수 목록 (MEDIAN, STDDEV, STRING_AGG ...)]]에 있어요.");

N("SELECT, HAVING", "HAVING 왼쪽에는 집계 식과 GROUP BY의 컬럼, 오른쪽에는 기본 피연산자와 집계 식을 써요. GROUP BY 없이 HAVING을 쓰면 결과 전체가 한 묶음이에요.");

N("SELECT, ORDER BY", "ORDER BY 컬럼으로 SELECT 목록의 별칭이나 SQL 식도 쓸 수 있고, (column_syntax)로 동적으로 정할 수 있어요. UNION 등과 쓰면 PRIMARY KEY는 안 돼요.");

G("SELECT, INTO", ["더 있는 옵션", [
  ["... EXTENDED RESULT @oref", "확장 결과 객체", "SELECT, EXTENDED RESULT"],
  ["... CREATING READER|LOCATOR FOR ...", "LOB 핸들 클래스 지정", "ABAP SQL: LOB 핸들 (스트리밍·로케이터)"],
  ["INTO NEW @dref / NEW @DATA(dref)", "익명 데이터 객체에 넣고 참조 받기", "SELECT, INTO 대상 (@DATA, @FINAL, NEW)"],
  ["INTO @FINAL(x)", "변경할 수 없는 인라인 선언", ""]
]]);
N("SELECT, INTO", "대입 규칙은 [[SELECT, 대입 규칙 (결과 → ABAP 타입)]], NULL 표시자는 [[SELECT, INDICATORS (NULL 표시자)]]를 봐요.");

N("SELECT, UP TO n ROWS", "INTO를 맨 끝에 쓰면 UP TO, OFFSET은 INTO 뒤에 써요. OFFSET은 ORDER BY가 있어야 해요. 서브쿼리에서는 ORDER BY 뒤에 UP TO, 그 뒤에 OFFSET 순서예요.", "n에는 b, s, i, int8 타입만 되고 리터럴·상수 0은 안 돼요(7.51 엄격 모드). 변수가 0이면 제한이 없어요.");

N("SELECT, 집계 함수", "MEDIAN, STDDEV, VAR, CORR, STRING_AGG, AVG AS, ALLOW_PRECISION_LOSS 같은 나머지 함수는 [[SQL 집계 함수 목록 (MEDIAN, STDDEV, STRING_AGG ...)]]를 봐요.");

G("WITH (공통 테이블 식)", ["더 있는 옵션", [
  ["+cte( name1, name2, ... ) AS ( SELECT ... )", "CTE 결과 컬럼 이름을 직접 정해요", "WITH +c( id, name ) AS ( ... )"],
  ["... WITH HIERARCHY h", "CTE를 SQL 계층으로 내보내요", "WITH, HIERARCHY (CTE 계층)"],
  ["... WITH ASSOCIATIONS ( ... )", "CTE에 연관을 붙여요", "WITH, ASSOCIATIONS (CTE 연관)"],
  ["ENDWITH", "메인 쿼리가 SELECT 반복이 되면 ENDWITH로 닫아요", ""],
  ["OPEN CURSOR ... FOR WITH ...", "커서의 메인 쿼리에서도 써요", ""]
]]);
N("WITH (공통 테이블 식)", "CTE 이름은 +로 시작하고 30자까지예요. 앞에서 정의한 CTE만 뒤에서 쓸 수 있고, 정의한 CTE는 모두 어딘가에서 써야 해요.", "메인 쿼리에는 FOR ALL ENTRIES를 못 쓰고, CTE 결과에는 클라이언트 컬럼이 없어서 USING·CLIENT SPECIFIED를 못 써요.", "서브쿼리의 ORDER BY·UP TO는 DB가 지원해야 해요(아니면 CX_SY_SQL_UNSUPPORTED_FEATURE).");

G("OPEN CURSOR", ["규칙", [
  ["커서 변수", "타입 cursor 변수나 @DATA(c). @FINAL은 안 돼요. 이미 열린 커서는 다시 못 열어요", ""],
  ["동시에 열 수 있는 수", "ABAP SQL 커서 최대 17개. 넘으면 DBSQL_TOO_MANY_OPEN_CURSOR", ""],
  ["닫히는 때", "CLOSE CURSOR, 그리고 첫 FETCH 뒤의 DB 커밋·롤백", ""],
  ["WITH HOLD", "Native SQL DB 커밋(COMMIT CONNECTION 등)에도 안 닫혀요. 표준 DB에서만, CONNECTION과 같이 못 써요. COMMIT WORK·ROLLBACK WORK는 늘 닫아요", ""],
  ["메인 쿼리", "SINGLE을 뺀 SELECT의 모든 절. WITH를 쓰면 FOR ALL ENTRIES는 안 돼요", ""]
]]);
N("OPEN CURSOR", "커서 변수를 다른 변수에 대입하거나 파라미터로 넘기면 같은 DB 커서를 같은 위치에서 가리켜요.", "OPEN CURSOR가 엄격 모드면 그 커서의 FETCH도 엄격 모드로 검사해요.");

G("FETCH", ["sy-subrc, sy-dbcnt", [
  ["sy-subrc = 0", "한 줄 이상 꺼냈어요", ""],
  ["sy-subrc = 4", "꺼낸 줄이 없어요 (끝). 대상은 바뀌지 않아요", ""],
  ["sy-dbcnt", "이 커서에서 지금까지 꺼낸 줄 수", ""]
]]);
N("FETCH", "열리지 않은 커서면 CX_SY_OPEN_SQL_DB예요. 같은 커서의 여러 FETCH에서 CORRESPONDING FIELDS는 모두 쓰거나 모두 안 써야 하고 대상 타입도 같아야 해요.", "FETCH에서는 NEW 없이 인라인 선언을 못 하고, LOB 핸들도 만들 수 없어요.");

G("INSERT dbtab", ["원본과 sy-subrc", [
  ["INSERT target FROM ( SELECT ... )", "서브쿼리 결과를 넣어요", "INSERT, MODIFY dbtab FROM ( SELECT ... )"],
  ["... MAPPING FROM ENTITY", "BDEF 파생 타입 구조·테이블", ""],
  ["sy-subrc = 0 (wa)", "넣었어요", ""],
  ["sy-subrc = 2", "라이터 스트림이 있어서 LOB 아닌 성분이 아직 안 쓰였을 수 있어요", ""],
  ["sy-subrc = 4 (wa)", "같은 PK나 고유 보조 인덱스 값이 있어서 못 넣었어요", ""],
  ["FROM TABLE + ACCEPTING DUPLICATE KEYS", "넣을 수 있는 줄만 넣고 중복이면 sy-subrc = 4", ""],
  ["FROM TABLE (ACCEPTING 없이)", "중복이 하나라도 있으면 CX_SY_OPEN_SQL_DB. 잡으면 sy-dbcnt까지 넣은 상태, 보통 ROLLBACK", ""],
  ["sy-dbcnt", "넣은 줄 수", ""]
]]);

G("UPDATE", ["sy-subrc", [
  ["0", "SET: 한 줄 이상 바뀜 / wa: 그 줄이 바뀜 / itab: 모든 줄이 바뀜(빈 테이블 포함)", ""],
  ["2", "라이터 스트림이 있어서 일부가 아직 안 쓰였어요", ""],
  ["4", "바뀐 줄이 없거나 일부 줄을 못 바꿨어요 (없는 키, 고유 인덱스 중복)", ""],
  ["sy-dbcnt", "바뀐 줄 수", ""]
]]);
N("UPDATE", "SET 식 전체는 [[UPDATE dbtab, SET 식 (col = f, col = col + f)]], 표시한 필드만 바꾸기는 [[UPDATE dbtab, SET INDICATORS]]를 봐요. RAP 타입이면 MAPPING FROM ENTITY를 붙여요.");

G("MODIFY dbtab", ["원본과 sy-subrc", [
  ["MODIFY target FROM ( SELECT ... )", "서브쿼리 결과로 넣거나 고쳐요 (7.53)", "INSERT, MODIFY dbtab FROM ( SELECT ... )"],
  ["sy-subrc = 0", "넣거나 고쳤어요 (itab: 모든 줄, 빈 테이블 포함)", ""],
  ["sy-subrc = 2", "라이터 스트림 관련", ""],
  ["sy-subrc = 4", "처리 못 한 줄이 있어요 (고유 보조 인덱스 중복)", ""],
  ["sy-dbcnt", "처리한 줄 수", ""]
]]);

G("DELETE dbtab", ["더 있는 옵션과 sy-subrc", [
  ["DELETE FROM t WHERE ... ORDER BY ... [OFFSET o] [UP TO n ROWS]", "정렬한 뒤 o번째부터 n줄만 지워요. OFFSET은 ORDER BY가 있어야 하고, ORDER BY는 OFFSET이나 UP TO와 함께 써요 (7.51)", "ORDER BY fldate UP TO 100 ROWS"],
  ["DELETE FROM t (WHERE 없음)", "그 클라이언트의 모든 줄", ""],
  ["%_HINTS", "WHERE 뒤에 DB 힌트", ""],
  ["sy-subrc = 0", "한 줄 이상 지웠어요", ""],
  ["sy-subrc = 4", "지운 줄이 없어요", ""],
  ["sy-dbcnt", "지운 줄 수", ""]
]]);
N("DELETE dbtab", "UP TO를 ORDER BY 없이 쓰면 어느 줄이 지워질지 정해지지 않아요.", "wa·itab로 지울 때는 PK 값만 봐요. 작업 영역은 PK 길이만큼만 맞으면 돼요.");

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

G("COMMIT WORK", ["COMMIT WORK가 하는 일 (순서)", [
  ["① PERFORM ... ON COMMIT 서브루틴", "등록 순서나 LEVEL 순서로 지금 work process에서", ""],
  ["② Object Services 이벤트", "영속 객체 변경을 모아 업데이트 모듈로 등록", ""],
  ["③ VB1 업데이트 모듈", "한 DB LUW에서 등록 순서대로 (AND WAIT면 끝날 때까지 기다림)", ""],
  ["④ bgRFC (IN BACKGROUND UNIT)", "RFC 목적지마다 한 DB LUW", ""],
  ["⑤ VB2 업데이트 모듈", "VB1이 모두 성공한 뒤 별도 DB LUW", ""],
  ["⑥ SAP 잠금 처리", "ENQUEUE의 _SCOPE에 따라", ""],
  ["⑦ 모든 열린 연결에 DB 커밋", "DB 커서가 모두 닫혀요", ""],
  ["이벤트 TRANSACTION_FINISHED", "CL_SYSTEM_TRANSACTION_STATE, KIND = COMMIT_WORK", ""]
]]);
N("COMMIT WORK", "SAP LUW 전체는 [[SAP LUW]], 업데이트 등록은 [[CALL FUNCTION ... IN UPDATE TASK]]를 봐요. 업데이트 안에서는 금지예요([[업데이트 중 금지 문장과 권한 검사]]).", "Global Temporary Table을 비워 COMMIT_GTT_ERROR를 막아요.");

G("ROLLBACK WORK", ["ROLLBACK WORK가 하는 일", [
  ["PERFORM ... ON ROLLBACK", "실행", ""],
  ["PERFORM ... ON COMMIT", "등록 삭제", ""],
  ["업데이트 모듈, bgRFC 등록", "VB·ARFCS 테이블에서 삭제", ""],
  ["영속 객체", "속성 초기화", ""],
  ["SAP 잠금", "_SCOPE = 2 잠금 해제", ""],
  ["모든 열린 연결 DB 롤백", "커서도 닫혀요", ""]
]]);
N("ROLLBACK WORK", "업데이트 중이나 ON COMMIT/ROLLBACK 서브루틴 실행 중에는 금지예요. bgRFC 단위 안에서도 쓰면 안 돼요.", "error_message로 잡은 A 메시지는 암묵적으로 ROLLBACK WORK를 실행해요.");

N("SET UPDATE TASK LOCAL", "sy-subrc: 0 켜짐, 1 이미 일반 업데이트 모듈을 등록해서 못 켬. VB2(낮은 우선순위) 모듈에는 효과가 없어요.", "로컬 업데이트는 별도 업데이트 세션이 아니라 지금 ABAP 세션의 새 내부 세션에서 돌아요.");

N("COMMIT CONNECTION", "DB_COMMIT 함수 모듈은 애플리케이션 로그용 이벤트를 일으켜요. 소문자가 들어간 이름의 연결(Native SQL·AMDP에서 연 것)은 이 문장으로 처리할 수 없어요.", "연결 종류는 [[DB 연결 (Database Connections)]]를 봐요.");
N("ROLLBACK CONNECTION", "그 연결의 Global Temporary Table도 비워요. 업데이트 중 표준 연결에 쓰면 런타임 오류예요.");

N("EXEC SQL", "호스트 변수·INTO·커서는 [[EXEC SQL: 호스트 변수, INTO, 커서 (OPEN, FETCH, CLOSE)]], 프로시저·연결은 [[EXEC SQL: EXECUTE PROCEDURE, CONNECT]]에 있어요. 새 코드는 [[ADBC: CL_SQL_STATEMENT]]를 써요.");
})();
