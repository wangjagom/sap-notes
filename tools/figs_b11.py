# 키워드 사전 "화면 프로그램 흐름"용 그림 (노트 그림 11과 같은 그림)
import sap_figures as m


def build():
    return {"dynflow": (m._fig11(), "PBO에서 화면을 준비하고, 버튼을 누르면 PAI에서 sy-ucomm을 처리해요. 다음 화면 기본값이 자기 번호라서, 0으로 바꾸거나 LEAVE PROGRAM을 하지 않으면 PBO부터 다시 시작해요.")}
