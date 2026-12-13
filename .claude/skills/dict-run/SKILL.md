---
name: dict-run
description: 사전 묶음 3부터 여러 묶음을 하위 에이전트로 동시에 정리하고, 모아서 검사까지 해요. "사전 한 번에 돌려 줘", "묶음 여러 개 진행해 줘"라고 할 때 써요.
---

# 사전 여러 묶음 한 번에 돌리기

이 세션은 관리자예요. 항목을 직접 고치지 않고, 하위 에이전트에게 나눠 맡기고 모아서 검사해요.

## 1. 준비

1. `notes/abap/dict_guide.md`(특히 6-1 병렬 작업)와 `notes/abap/dict_batches.json`을 읽어요.
2. `status`가 빈칸인 묶음을 앞에서부터 골라요. 사용자가 개수를 말하지 않았으면 4개예요.
3. 브랜치를 만들어요: `dict-run-<첫 묶음>-<끝 묶음>` (예: `dict-run-3-6`).
4. 고른 묶음의 `status`를 "진행"으로 바꿔요.

## 2. 하위 에이전트 실행

묶음 하나에 하위 에이전트 하나. 동시에 최대 4개까지 돌려요. 각 에이전트에게 아래 프롬프트를 그대로 주고, `{ }` 자리만 채워요.

```
너는 ABAP 키워드 사전의 묶음 {id}({mode})을 정리하는 작업자야. 저장소는 지금 작업 폴더야.

1. notes/abap/dict_guide.md를 처음부터 끝까지 읽어. 특히 6-1 병렬 작업 규칙을 지켜.
2. 대상 항목과 단계 초안: {entries — 이름과 lvl 목록}
3. 항목의 지금 내용은 이렇게 읽어: node tools/dict_dump.cjs "항목 이름" (보충 파일까지 합친 최종 내용이 나와요)
4. 결과는 notes/abap/dict_add/z_b{id}.js 한 파일에만 써. 다른 파일은 절대 고치지 마.
5. mode가 full이면 기준 전체를, light면 6-1의 light 범위만 적용해.
6. 확신이 없으면 고치지 말고 chk에 남겨. 원문이 없으니 버전·동작 이야기는 지금 내용을 유지해.
7. 다 쓰면 node --check notes/abap/dict_add/z_b{id}.js 로 문법만 확인해. 빌드, 커밋, push는 하지 마.
8. 마지막 답변: 항목마다 바뀐 점 한 줄, 바꾼 lvl, chk에 남긴 것.
```

## 3. 모으고 검사

모든 에이전트가 끝나면 관리자가 차례로 해요.

```bash
python notes/abap/build_dict.py
node tools/check_dict_add.cjs
node tools/dict_diff.cjs
```

- 오류가 난 `z_b*.js`가 있으면 그 파일만 고치거나, 그 묶음 에이전트를 다시 돌려요.
- `dict_diff.cjs` 경고는 고치거나, 그대로 두는 이유를 정리해요.
- 무작위로 5개 항목을 골라 390px, 1280px에서 열어 봐요.
- `dict_batches.json`의 `status`를 "끝"으로, `dict_worklog.md`에 한 줄 남겨요.
- 커밋하고 브랜치를 push해요. main 반영은 사용자가 확인한 뒤 `/deploy`로 해요.

## 4. 마지막 답변

- 묶음마다: 항목 수, 바뀐 lvl 수, chk 수
- `dict_diff.cjs` 경고 요약
- 사용자가 직접 읽어 볼 만한 항목 5개 (가장 많이 바뀐 것 위주)
