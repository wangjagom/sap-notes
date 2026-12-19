# sap-notes

부트캠프(SAP CODE) 학습 노트 사이트. https://wangjagom.github.io/sap-notes/
수업 환경: S/4HANA 2023, ABAP 7.58, SAP GUI 8.00.

## 구조

- `notes/abap/base.html` → `python notes/abap/build.py` → `public/abap/index.html` (ABAP 수업 노트)
- `notes/abap/dict-src.html` + `dict_add/*.js` + `dict_flows.py` → `python notes/abap/build_dict.py` → `public/abap/keywords/index.html` (ABAP 7.58 키워드 사전)
- `notes/ui5/src/*.txt` → `python notes/ui5/build.py` → `public/sap-ui5/index.html`
- 노트를 고친 뒤 마지막에 `python notes/home/build.py` (홈의 키워드 수 갱신)
- 사전 그림: `tools/sap_figures.py`(Fig 클래스) + `tools/figs_b*.py`의 `build()`
- ABAP 노트 그림: `notes/abap/scenes.json`(그림 번호별 도형) → `node tools/scene_figs.cjs . --write` → base.html의 "그림 N" SVG가 바뀌어요. `scene_figs.cjs`는 갈피의 그림 부품을 묶은 파일이라 직접 고치지 않아요.
- ABAP 노트의 "단계별로 따라가기"(`.trc`)는 갈피 학습 노트의 실습을 옮긴 조각이에요. 움직임은 `build.py`의 스크립트, 모양은 `v4.css` 끝에 있어요.
- 사전 항목 검사: `node tools/check_dict_add.cjs`
- 배포: main에 push하면 GitHub Actions(`deploy.yml`)가 `notes/abap/build.py`를 돌린 뒤 Astro로 빌드해 GitHub Pages에 올려요. ABAP 노트는 Python이 없는 PC에서도 원본만 고쳐 올리면 돼요. 사전·UI5·홈은 전처럼 직접 빌드해서 `public/`까지 커밋해요.

## 문구 규칙

- 해요체, 짧은 문장. 굵은 글씨는 최소로.
- SAP 용어는 영어 그대로 (Domain, Data Element, Check Table 등). 번역하지 않아요.
- 단축키는 기능 이름 뒤 괄호: 실행(F8).
- "키"라고 쓰지 말고 PK, FK로 써요.
- 변수명은 선언 위치에 맞춰요: 프로그램 전역 gv_/gs_/gt_/gc_, FORM·METHOD 안 lv_/ls_/lt_, FORM 파라미터 pv_/ps_(USING)·cv_/cs_(CHANGING), PARAMETERS pa_, SELECT-OPTIONS so_. Z 객체는 예시라고 밝혀요.
- 사전 정리 기준은 `notes/abap/dict_guide.md`, 수업 진도는 `notes/abap/dict_progress.json`을 따라요.
- 같은 개념은 많이 쓰는 이름 하나로 통일해요. 다른 이름은 "이렇게도 불러요" 정도로만.
- SE16N은 넣지 않아요.
- 서버 IP, 비밀번호, 계정 정보, 작성자 개인정보는 절대 넣지 않아요.
- 모르는 메뉴·단축키·필드명은 추측하지 말고 "시스템에서 확인해요"로 남기거나 확인할 부분에 적어요.
- SAP 문서 원문을 그대로 옮기지 않아요. 우리 말로 풀어 정리해요.

## 디자인 규칙

- 글꼴 Pretendard. 박스 안에 박스 넣지 않기. 아이콘 뒤 색 배경 없음.
- 장식(그림·아이콘·애니메이션)은 이해에 필요한 이유가 있을 때만.
- 사전 그림: 하늘색 Courier 상자에는 실제 코드만, 설명은 Arial, 단계 번호는 남색 "STEP n" 라벨.
- ABAP 노트 그림: 흐름 상자(코드나 단계 이름 + 한 줄 설명), 표, 붉은 점선(값 복사), 붉은 강조(지금 보는 곳)만 써요. 폭 400 기준으로 그려요.
- 모바일(390px)에서 가로 스크롤이 생기면 안 돼요.

## 작업 방식

- 기존 내용은 요청 없이 바꾸지 않아요.
- 작업은 브랜치에서 하고, 배포는 `/deploy` 스킬 순서를 따라요.
- 커밋 메시지는 짧은 한국어.
- 사전 정리 작업은 시작할 때 `notes/abap/dict_worklog.md` 마지막 줄을 읽고, 끝날 때 한 줄을 남겨요.
- 사전 묶음 하나는 `/dict-entry`, 묶음 3부터 여러 개를 동시에 할 때는 `/dict-run`.
