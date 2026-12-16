# 사전 정리 진행 기록

세션이 바뀌어도 이어서 할 수 있게, 작업을 끝낼 때마다 한 줄씩 남겨요.
새 세션은 이 파일의 마지막 줄부터 이어서 해요.

## 묶음 표

| 묶음 | 항목 | 상태 |
|---|---|---|
| 0 | 시험 10개: SELECT, LOOP AT itab, READ TABLE itab, DATA, PARAMETERS, MESSAGE, LOOP AT SCREEN, FIELD-SYMBOLS, VALUE #( ), MOVE | 끝 |
| 1 | 진도표 3~10장 (30개): REPORT, WRITE, PROGRAM, DATA BEGIN OF, TYPES, TYPES BEGIN OF, CONSTANTS, TABLES, = (대입 연산자), CLEAR, MOVE-CORRESPONDING, IF, CASE, IS INITIAL, 비교 연산자 = <> < > <= >=, AND OR NOT, +=, -=, *=, /= (계산 대입), INITIALIZATION, AT SELECTION-SCREEN, START-OF-SELECTION, RETURN, EXIT, CHECK, SELECT SINGLE, SELECT, WHERE, SELECT, INTO, 시스템 필드 sy-, FORM, PERFORM, INCLUDE | 끝 |
| 2 | 진도표 11~16장 (19개): LEAVE LIST-PROCESSING, 텍스트 심볼 (text-xxx), APPEND, MODIFY itab, DELETE itab, SORT itab, INSERT itab, TYPES, 테이블 타입, SELECT, JOIN, CALL SCREEN, MODULE, SET PF-STATUS, SET TITLEBAR, SET SCREEN, LEAVE SCREEN, LEAVE PROGRAM, dynpro: PROCESS (PBO, PAI, POH, POV), CALL FUNCTION, FUNCTION | 끝 |
| 3 | 입문 36개 (목록: dict_plan.json 묶음 3) | 끝 |
| 4 | 입문 35개 (목록: dict_plan.json 묶음 4) | 끝 |
| 5~12 | 기본 319개 (묶음마다 40개 안팎, 목록: dict_plan.json) | 5 끝 |
| 13~29 | 심화(옛 문법 172개는 심화의 뒤쪽) 695개 (묶음마다 40개 안팎, 목록: dict_plan.json) | |

## 기록

| 날짜 | 한 일 | 다음 할 일 |
|---|---|---|
| 2026-12-12 | 정리 기준(dict_guide.md), 수업 진도표(dict_progress.json) 초안 | 사전 화면에 lvl·pre·진도 표시 자리 만들기 (기준 2-1, 2-2) |
| 2026-12-12 | 사전 화면에 lvl·pre 표시, 진도표로 "수업에서 배움"·홈 "지금까지 배운 키워드", 키워드 수 자동 계산(1144). SELECT에만 lvl·pre 예시 값. 브랜치 dict-ui | 확인 후 main 반영. 그다음 시험할 10개 정리(기준 6) + 홈 "처음 시작하는 순서"(기준 2-1) |
| 2026-12-12 | 시험 10개(SELECT, LOOP AT itab, READ TABLE itab, DATA, PARAMETERS, MESSAGE, LOOP AT SCREEN, FIELD-SYMBOLS, VALUE #( ), MOVE)를 Sonnet이 기준대로 정리. 브랜치 dict-pilot-sonnet, 그림(fig5·7·8)은 점검만 | Opus 결과(dict-pilot-opus)와 나란히 비교(기준 7). 그림 고칠 점은 보고서 참고 |
| 2026-12-12 | 묶음 0 반영: Sonnet 시험 결과에 입문 예제 인라인 선언 제거(SELECT, LOOP AT itab, READ TABLE itab, DATA, FIELD-SYMBOLS), 선행 항목 정리. 기준 확정(작업 방식 6번), dict_diff.cjs·dict-entry 스킬 추가. 남은 경고: MESSAGE tn 형태가 "메시지 쓰는 법" 한 줄로 합쳐짐(내용은 남음) | 묶음 1 |
| 2026-12-12 | 묶음 1 (30개) 정리: lvl·pre 추가, 입문 예제의 인라인 선언 제거와 gv_/gs_/gt_·pa_/so_ 이름 정리, 예제를 선언부터 따라 칠 수 있게 보완, 보충 파일(b10_9, b2_9, b4_9, b5_9, b9_9)의 REPORT·IF·CASE·AT SELECTION-SCREEN·SELECT SINGLE·SELECT, WHERE·SELECT, INTO·FORM 내용을 본 항목으로 합침(옵션·주의는 빠짐없이 옮김), FORM 긴 내용은 하위 항목 "FORM, 세부"(b9_5_form_detail.js)로 나눔. 남은 경고: FORM(옵션 9→6, 주의 7→4: 모두 FORM, 세부로 옮김), REPORT(옵션 8→5: 중복 옵션을 합침) | 다음은 묶음 2 |
| 2026-12-12 | 묶음 1 후속: 원문과 다른 곳 7건 반영(REPORT DEFINING DATABASE, PROGRAM, INITIALIZATION, TABLES, sy-subrc 주의, sy-cprog, SELECT SINGLE FOR UPDATE). 대조 못 한 버전·문장 3건(+= 7.54, RETURN 값 7.58, a = b = c)과 TABLES의 SELECT INTO 생략, FOR UPDATE 위치는 chk에 남김. 입문 항목에 새로 넣은 드문 옵션·주의(BYTE MODE, O/Z/M, 중첩 구조 등)는 항목 안의 "심화" 묶음으로 내림 | 남은 경고: FORM(옵션·주의를 FORM, 세부로 옮김), REPORT(중복 옵션 합침). 첨부 원문에 없어 chk에 못 넣은 것: WRITE 형식 옵션과 `*` 잘림 표시, SELECT SINGLE 못 찾을 때 sy-subrc 4. 다음은 묶음 2 |
| 2026-12-13 | 묶음 2 (19개) 정리: lvl·pre 추가(입문: APPEND, MODIFY itab, DELETE itab, SORT itab, TYPES, 테이블 타입 / 나머지는 기본), 예제를 선언부터 따라 칠 수 있게 보완하고 gv_/gs_/gt_·pa_ 이름으로 정리(V 비교 5건 포함), 입문 항목의 드문 옵션(INITIAL LINE, ASSIGNING, SORTED BY, STABLE, AS TEXT, TABLE ... FROM wa, WITH TABLE KEY, 보조 Key)은 처음부터 "심화" 묶음에 넣음, 보충 파일(b10_9, b4_9, b5_9)의 MODULE·SELECT, JOIN·SET PF-STATUS·SET TITLEBAR 내용을 본 항목으로 합침(옵션·주의는 빠짐없이 옮김), CALL FUNCTION 첫 묶음 7줄을 나눔. 원문 HTML(묶음 2)을 받지 못해 대조는 못 함. 확신 없는 문장(CROSS JOIN 7.51·카디널리티 7.58, 제목 70자·STLI, 텍스트 요소 메뉴 경로, 패턴 버튼 등)은 chk에 남김 | dict_diff 경고 없음. 그림 고칠 점(점검만): dynpro PROCESS 그림 제목 영어(Dynpro flow)·lv_next, APPEND·MODIFY itab 그림이 gs_info/gt_info라 본문(gs_flight)과 이름이 다름 | 확인 후 main 반영. 묶음 2 원문 HTML을 받으면 대조해서 원문과 다른 곳 목록 작성. 그다음 묶음 3 |
| 2026-12-13 | 묶음 2 후속: LEAVE PROGRAM 주의 2개가 보충 파일 b12_dynflow.js에서 한 번 더 붙어 중복되던 것을 파일째 제거(내용은 본 항목에 이미 있음). 정리한 항목 전체의 중복·묶음 수 한도 검사(dups.cjs)는 이상 없음 | 확인 후 main 반영 |
| 2026-12-13 | 묶음 3 (입문 36개) 정리 + 남은 1,085개 분류. 분류: 입문 71, 기본 319, 심화 695(옛 문법 172 포함)를 dict_plan.json에 묶음 3~29로 나눔(처음 매긴 단계라 정리할 때 내용을 보고 고쳐요). 묶음 3: lvl·pre, 입문 D[5]의 인라인 선언 제거와 DATA 선언·gv_/gs_/gt_·pa_/so_ 이름 정리(V 비교 9건 포함), 드문 옵션은 "심화" 묶음으로, 보충 파일(b4_9, b5_9)의 SELECT-OPTIONS·GROUP BY·ORDER BY·UP TO·집계·INSERT·UPDATE·MODIFY·DELETE·COMMIT·ROLLBACK 호출을 본 항목으로 합침, COMMIT WORK의 실행 순서는 하위 항목 "COMMIT WORK, 세부"로 나눔. 원문 HTML 없이 정리해 대조는 못 함. 확신 없는 문장(7.51·7.53 표기, UP TO 위치, MATCH_RESULT_TAB 이름 등)은 chk에 남김 | dict_diff 경고는 COMMIT WORK 1건(옵션이 "COMMIT WORK, 세부"로 이동한 것). 확인 후 main 반영(묶음 2·3 함께). 그다음 묶음 4(입문 35개) |
| 2026-12-16 | 묶음 4 (입문 35개) 정리: lvl·pre 추가, 입문 예제의 인라인 선언 제거(SPLIT, | |, 문자열 처리 기본, string·xstring, 리터럴, DDIC 4개)와 gv_/gs_ 이름 정리, 길이 한도를 넘는 10개 항목은 '항목, 세부' 하위 항목으로 나눔(내용은 지우지 않음), 보충 파일의 중복 호출 제거(b1_8_replace.js). DATA( ) 인라인 선언·연산자와 식 개요는 기본으로 조정. 원문 HTML이 없어 원문 대조는 안 했고, 예제 실행은 확인하지 않음 | 묶음 5 |
| 2026-12-16 | 묶음 5 (기본 40개) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 4개 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 6 |
| 2026-12-16 | 묶음 6 (40개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 7 |
| 2026-12-16 | 묶음 7 (40개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 8 |
| 2026-12-16 | 묶음 8 (40개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 9 |
| 2026-12-16 | 묶음 9 (40개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 10 |
| 2026-12-16 | 묶음 10 (40개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 11 |
| 2026-12-16 | 묶음 11 (40개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 12 |
| 2026-12-16 | 묶음 12 (39개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 13 |
| 2026-12-16 | 묶음 13 (41개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 14 |
| 2026-12-16 | 묶음 14 (41개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 15 |
| 2026-12-16 | 묶음 15 (41개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 16 |
| 2026-12-16 | 묶음 16 (41개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 17 |
| 2026-12-16 | 묶음 17 (41개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 18 |
| 2026-12-16 | 묶음 18 (41개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 19 |
| 2026-12-16 | 묶음 19 (41개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 20 |
| 2026-12-16 | 묶음 20 (41개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 21 |
| 2026-12-16 | 묶음 21 (41개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 22 |
| 2026-12-16 | 묶음 22 (41개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 23 |
| 2026-12-16 | 묶음 23 (41개, 단계별 항목) 구조 정리: lvl·pre 추가, gv_/gs_/gt_ 이름 정리, 길이·묶음 수 한도를 넘는 옵션은 '항목, 세부' 하위 항목으로 옮김(내용은 지우지 않음), 보충 파일의 병합된 호출 제거. 예제 실행·원문 대조는 하지 않음 | 묶음 24 |
