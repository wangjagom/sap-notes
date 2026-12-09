# 키워드 사전 "메시지와 화면 흐름"용 그림: S 메시지가 다음에 보내지는 화면에 보이는 이유
from sap_figures import Fig, LABEL, e
from figs_b14 import frame, strip, WHITE, GRAY

NAVY = "#000080"
SMALL = 'font-family="Arial, Helvetica, sans-serif" font-size="10" fill="#333"'
BOLD = 'font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="bold" fill="#000"'


def _win(f, x, y, w, h, title, status=None, body=None, btn=None):
    """작은 SAP GUI 창: 남색 제목줄, 흰 화면, 맨 아래 상태 표시줄."""
    f.p.append(f'<rect x="{x+4}" y="{y+4}" width="{w}" height="{h}" fill="#808080"/>')
    f.p.append(f'<rect x="{x+.5}" y="{y+.5}" width="{w}" height="{h}" fill="#FFFFFF" stroke="#000"/>')
    f.p.append(f'<rect x="{x+1}" y="{y+1}" width="{w-1}" height="15" fill="{NAVY}"/>')
    f.p.append(f'<text x="{x+6}" y="{y+12}" font-family="Arial, Helvetica, sans-serif" font-size="10" font-weight="bold" fill="#fff">{e(title)}</text>')
    if btn:
        f.p.append(f'<rect x="{x+8}" y="{y+22}" width="58" height="16" fill="#E4E4E4" stroke="#808080"/>')
        f.p.append(f'<text x="{x+37}" y="{y+34}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="9.5" fill="#000">{e(btn)}</text>')
    if body:
        f.p.append(f'<text x="{x+8}" y="{y+h/2+8}" {SMALL}>{e(body)}</text>')
    f.p.append(f'<rect x="{x+1}" y="{y+h-17}" width="{w-1}" height="16" fill="#E4E4E4"/>')
    f.p.append(f'<line x1="{x+1}" y1="{y+h-17.5}" x2="{x+w}" y2="{y+h-17.5}" stroke="#808080"/>')
    if status:
        f.p.append(f'<rect x="{x+6}" y="{y+h-13}" width="9" height="9" fill="#2E8B57"/>')
        f.p.append(f'<text x="{x+19}" y="{y+h-5}" font-family="Arial, Helvetica, sans-serif" font-size="9.5" fill="#000">{e(status)}</text>')
    else:
        f.p.append(f'<text x="{x+6}" y="{y+h-5}" font-family="Arial, Helvetica, sans-serif" font-size="9" fill="#808080">상태 표시줄 (비어 있음)</text>')
    f._y(y + h + 4)
    f.rx = max(f.rx, x + w + 4)
    return {"x": x, "y": y, "w": w, "h": h, "cy": y + h / 2, "r": x + w, "bot": y + h}


def _msg_s(H=452):
    f = Fig("Status message (S) and screen sending", 520)
    LX, LW, RX, RW = 20, 250, 286, 222
    # 두 줄기: 서버와 SAP GUI
    top = 58
    frame(f, LX, top, LW, H, "Application Server (ABAP)")
    frame(f, RX, top, RW, H, "SAP GUI (사용자 화면)", fill=WHITE)
    f.lo = min(f.lo, 14)
    # STEP 1: 100번 화면에서 SEARCH
    w100 = _win(f, RX + 12, 84, 196, 76, "Screen 100", btn="SEARCH")
    f.text(RX + 12, 176, "① SEARCH를 누르면 PAI가 시작돼요", LABEL)
    # 서버: PAI 100
    a = f.box(96, ["* PAI 100", "MESSAGE s001(zmc05c)", "  WITH 'Call Screen - Bef'."], x=LX + 8, w=232)
    f.arrow([(RX + 12, 122), (LX + 8 + 232 + 6, 122)])
    # 메시지 보관
    strip(f, LX + 8, a["sbot"] + 10, 232, "메시지 보관: 'Call Screen - Bef'", fill=WHITE)
    f.text(LX + 8, a["sbot"] + 44, "② S는 담아만 둬요. 화면은 그대로예요", LABEL)
    b = f.box(a["sbot"] + 58, ["CALL SCREEN 200."], x=LX + 8, w=232)
    c = f.box(b["sbot"] + 14, ["* PBO 200", "PROCESS BEFORE OUTPUT.", "  MODULE status_0200."], x=LX + 8, w=232)
    f.conn(LX + 124, b["sbot"], c["top"])
    f.text(LX + 8, c["sbot"] + 18, "③ PBO가 끝나면 화면을 보내요", LABEL)
    # STEP 4: 화면 200 + 메시지 전송
    y4 = c["sbot"] + 36
    f.arrow([(LX + 8 + 232 + 6, y4), (RX + 12, y4)])
    f.p.append(f'<text x="{LX + 8}" y="{y4 + 4}" {SMALL}>화면 200 + 상태 표시줄 메시지를 함께 보내요</text>')
    w200 = _win(f, RX + 12, y4 - 30, 196, 76, "Screen 200", status="Call Screen - Bef", body="(200번 화면 내용)")
    f.text(RX + 12, w200["bot"] + 18, "④ 이제 상태 표시줄에 보여요", LABEL)
    lane_end = w200["bot"] + 34
    if H != lane_end - top:
        return _msg_s(lane_end - top)
    # 아래: I였다면
    y5 = lane_end + 34
    f.p.append(f'<text x="{LX}" y="{y5}" {BOLD}>I였다면: 화면을 보내지 않고 그 자리에서 대화 상자</text>')
    d = f.box(y5 + 12, ["MESSAGE i001(zmc05c) ...", "CALL SCREEN 200."], x=LX + 8, w=232)
    f.text(LX + 8, d["sbot"] + 18, "MESSAGE 줄에서 닫을 때까지 기다려요", LABEL)
    # 대화 상자
    px, py = RX + 30, y5 + 6
    f.p.append(f'<rect x="{px+4}" y="{py+4}" width="170" height="64" fill="#808080"/>')
    f.p.append(f'<rect x="{px+.5}" y="{py+.5}" width="170" height="64" fill="#FFFFFF" stroke="#000"/>')
    f.p.append(f'<rect x="{px+1}" y="{py+1}" width="169" height="15" fill="{NAVY}"/>')
    f.p.append(f'<text x="{px+6}" y="{py+12}" font-family="Arial, Helvetica, sans-serif" font-size="10" font-weight="bold" fill="#fff">Information</text>')
    f.p.append(f'<text x="{px+10}" y="{py+34}" font-family="Arial, Helvetica, sans-serif" font-size="10" fill="#000">Call Screen - Bef</text>')
    f.p.append(f'<rect x="{px+120}" y="{py+42}" width="40" height="15" fill="#E4E4E4" stroke="#808080"/>')
    f.p.append(f'<text x="{px+140}" y="{py+53}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="9.5" fill="#000">OK</text>')
    f.arrow([(LX + 8 + 232 + 6, d["L"][0]["y"]), (px, d["L"][0]["y"])])
    f.text(px, py + 84, "닫으면 CALL SCREEN 200으로 가요", LABEL)
    f._y(py + 90)
    f.rx = max(f.rx, 512)
    return f.svg("S 메시지는 PAI에서 보관만 되고, CALL SCREEN 200 뒤 PBO가 끝나 화면 200을 보낼 때 그 화면의 상태 표시줄에 함께 실려 보여요. I 메시지는 화면을 보내지 않고 그 자리에서 대화 상자로 보여 주고 닫을 때까지 기다려요")


def build():
    return {"msg_s": (_msg_s(), "S 메시지는 화면을 보낼 때 함께 실려 가요. PAI에서 보낸 S는 담아 두었다가, 다음에 보내지는 화면(여기서는 CALL SCREEN 200의 200번)의 상태 표시줄에 보여요. I는 그 자리에서 대화 상자로 보여 주고 기다려요.")}


def _dialog_step(H=600):
    f = Fig("Dialog step: how a screen is sent again", 520)
    LX, LW, RX, RW = 20, 284, 316, 192
    top = 58
    frame(f, LX, top, LW, H, "Application Server (ABAP)")
    frame(f, RX, top, RW, H, "SAP GUI", fill=WHITE)
    f.lo = min(f.lo, 14)
    w1 = _win(f, RX + 8, 84, 172, 70, "Screen 100", btn="SEARCH")
    f.text(RX + 8, 172, "① 버튼·Enter를 눌러요", LABEL)
    f.p.append(f'<text x="{RX + 8}" y="188" {SMALL}>기능 코드와 입력값을 보내요</text>')
    cx, cw = LX + 8, 262
    y = 84
    steps = [
        ("Work Process 배정 (roll-in)", None, "비어 있는 Dialog Work Process가 맡아요"),
        ("PAI", ["PROCESS AFTER INPUT.", "  MODULE user_command_0100."], "화면 필드 → 변수, 기능 코드 → sy-ucomm"),
        ("다음 화면 정하기", None, "Next Screen · SET SCREEN (0이면 끝)"),
        ("다음 화면의 PBO", ["PROCESS BEFORE OUTPUT.", "  MODULE status_0100."], "SET PF-STATUS · S 메시지는 담아 둬요"),
        ("화면 보내기 · Work Process 놓기", None, "변수 → 화면 필드, 화면 + 메시지 전송"),
    ]
    cards = []
    for i, (t, code, note) in enumerate(steps):
        c = f.card(y, i + 2, t, code, note, x=cx, w=cw)
        if cards:
            f.conn(cx + cw / 2, cards[-1]["sbot"], c["top"])
        cards.append(c)
        y = c["sbot"] + 14
    # GUI → 서버
    f.arrow([(RX + 8, 120), (cx + cw + 6, 120)])
    # 서버 → GUI (마지막 카드)
    last = cards[-1]
    w2 = _win(f, RX + 8, last["ty"] - 12, 172, 70, "Screen 100", status="(S 메시지가 있으면 여기)", btn="SEARCH")
    f.arrow([(cx + cw + 6, last["ty"] + 6), (RX + 8, last["ty"] + 6)])
    f.text(RX + 8, w2["bot"] + 18, "⑦ 받은 화면을 그리고 기다려요", LABEL)
    f.p.append(f'<text x="{RX + 8}" y="{w2["bot"] + 34}" {SMALL}>같은 100번이어도 새로 받은 화면이에요</text>')
    # 다시 ①로
    lx = RX + RW - 6
    f.p.append(f'<path d="M{RX + 180 + 6} {w2["y"] + 35} L{lx} {w2["y"] + 35} L{lx} {w1["y"] + 35} L{RX + 180 + 9} {w1["y"] + 35}" fill="none" stroke="#000" stroke-width="1" stroke-dasharray="4 3"/>')
    f.p.append(f'<polygon points="{RX + 180 + 5},{w1["y"] + 35.5} {RX + 180 + 12},{w1["y"] + 32} {RX + 180 + 12},{w1["y"] + 39}" fill="#000"/>')
    end = max(w2["bot"] + 46, last["sbot"] + 12)
    if H != end - top:
        return _dialog_step(end - top)
    f.text(LX, end + 24, "②부터 ⑥까지가 대화 단계(dialog step) 하나예요. 이 동안 화면은 보이지만 입력할 수 없어요.", LABEL)
    f._y(end + 28)
    f.rx = max(f.rx, 512)
    return f.svg("버튼이나 Enter를 누르면 SAP GUI가 기능 코드와 입력값을 서버로 보내요. 서버는 Dialog Work Process를 배정하고 PAI, 다음 화면 결정, 다음 화면의 PBO를 실행한 뒤 화면과 메시지를 보내고 Work Process를 놓아요. SAP GUI는 받은 화면을 그리고 다음 입력을 기다려요")


_old_build = build


def build():
    d = _old_build()
    d["dialog_step"] = (_dialog_step(), "버튼이나 Enter를 누를 때마다 이 한 바퀴가 돌아요. PAI부터 다음 화면 PBO까지가 대화 단계(dialog step) 하나이고, 끝나면 화면을 다시 보내요. 같은 화면 번호여도 새로 받은 화면이에요.")
    return d
