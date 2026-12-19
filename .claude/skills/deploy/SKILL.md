---
name: deploy
description: sap-notes 노트·사전을 다시 빌드하고 390/1280 화면을 확인한 뒤 main에 반영해 GitHub Pages 배포까지 확인해요. "배포해 줘", "올려 줘"라고 할 때 써요.
---

# sap-notes 배포

순서대로 하고, 한 단계라도 실패하면 멈추고 무엇이 실패했는지 알려 줘요.

## 1. 빌드

고친 노트에 해당하는 것만 돌려요. 마지막에 홈은 항상 다시 만들어요.

```bash
python notes/abap/build.py        # ABAP 노트를 고쳤을 때
python notes/abap/build_dict.py   # 사전(dict-src, dict_add, dict_flows, 그림)을 고쳤을 때
python notes/ui5/build.py         # UI5 노트를 고쳤을 때
python notes/home/build.py
```

사전을 고쳤으면 `node tools/check_dict_add.cjs`로 항목 연결도 확인해요.

ABAP 노트는 배포 서버(GitHub Actions)도 `build.py`를 다시 돌려요. Python이 없는 PC에서는 이 줄을 건너뛰고 원본만 올려도 돼요. 그때는 배포가 끝난 뒤 실제 페이지를 받아 `public/abap/index.html`에 맞춰 둬요.

## 2. 화면 확인

`public/`을 로컬 서버로 띄우고, 바뀐 페이지를 390px와 1280px에서 확인해요.

```bash
python -m http.server 8765 --directory public &
```

```python
from playwright.sync_api import sync_playwright
url = "http://localhost:8765/abap/keywords/"   # 바뀐 페이지로 바꿔요
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (390, 1280):
        pg = b.new_page(viewport={"width": w, "height": 900})
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(url); pg.wait_for_timeout(1000)
        sw = pg.evaluate("document.documentElement.scrollWidth")
        print(w, "scrollWidth", sw, "errors", errs)
        pg.screenshot(path=f"/tmp/check_{w}.png")
    b.close()
```

- 390에서 scrollWidth가 390보다 크면 가로 스크롤이 생긴 거예요. 고치고 다시 확인해요.
- 페이지 오류(pageerror)가 있으면 멈춰요.
- 스크린샷을 직접 보고 겹치거나 잘린 곳이 없는지 봐요.
- 사전의 흐름 페이지는 `#flow-xxx` 주소로 열어서 확인해요.

확인이 끝나면 서버를 꺼요.

## 3. 커밋과 반영

- 커밋 메시지는 짧은 한국어로 써요. 무엇을 바꿨는지만.
- 작업 브랜치에서 왔으면 main에 반영해요: `git push origin HEAD:main`
- 사용자가 PR로 하자고 했으면 PR을 만들고 여기서 멈춰요.

## 4. 배포 확인

```bash
gh run list --repo wangjagom/sap-notes --limit 1
```

- `completed success`가 될 때까지 확인해요.
- 실패하면 `gh run view <id> --log-failed`로 원인을 보고 알려 줘요.
- 끝나면 바뀐 페이지 주소를 알려 줘요: https://wangjagom.github.io/sap-notes/
