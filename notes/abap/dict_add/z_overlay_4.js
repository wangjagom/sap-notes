// ===== 묶음 4: 코드로 만들어지는 항목의 단계·선행 항목 =====
Object.assign(DETAIL["SE11"], {"lvl": "입문", "pre": [], "g": [["자주 쓰는 메뉴·탭·버튼", [["생성 / 변경 / 표시", "첫 화면에서 객체를 새로 만들거나 열어요.", ""], ["표시↔변경", "Display 모드와 Change(Edit) 모드를 바꿔요.", "Ctrl+F1"], ["검사(Check)", "문법과 일관성을 검사해요.", "Ctrl+F2"], ["활성화(Activate)", "저장한 내용을 활성 버전으로 만들어요. 활성화해야 다른 프로그램에서 써요.", "Ctrl+F3"], ["Where-Used List", "이 객체를 쓰는 곳을 찾아요. 바꾸기 전에 영향 범위를 봐요.", "Ctrl+Shift+F3"], ["Technical Settings", "Data Class, Size Category, 버퍼링을 정해요. [[DDIC: 기술 설정 (Technical Settings)]]", ""]], ["메뉴·탭·버튼", "하는 일", "단축키"]], ["비슷한 코드와 차이", [["[[SE16]]", "SE16은 데이터를 보는 화면이에요. 테이블 정의는 SE11에서 바꿔요.", ""], ["[[SE14]]", "SE14는 DB 테이블 자체를 맞추거나 다시 만들어요. 정의 변경은 SE11에서 해요.", ""], ["[[SE80]]", "SE80에서도 DDIC 객체를 열 수 있어요. 패키지 단위로 볼 때 편해요.", ""]], ["코드", "차이"]]], "n": ["Field를 바꾼 뒤 활성화하면 DB 변환이 필요할 수 있어요. 데이터가 많으면 SE14에서 상태를 봐요.", "나머지 옵션과 주의는 [[SE11, 세부]]에 모아 뒀어요."]});
Object.assign(DETAIL["SE16"], {"lvl": "입문", "pre": ["SELECT", "SE11"]});
Object.assign(DETAIL["SE24"], {"lvl": "입문", "pre": []});
Object.assign(DETAIL["SE37"], {"lvl": "입문", "pre": ["SE24"]});
Object.assign(DETAIL["SE38"], {"lvl": "입문", "pre": ["REPORT", "START-OF-SELECTION", "SE24"], "g": [["자주 쓰는 메뉴·탭·버튼", [["Source code / Variants / Text elements", "첫 화면에서 고를 하위 객체예요.", ""], ["표시↔변경", "Display 모드와 Change(Edit) 모드를 바꿔요.", "Ctrl+F1"], ["검사(Check)", "문법과 일관성을 검사해요.", "Ctrl+F2"], ["활성화(Activate)", "저장한 내용을 활성 버전으로 만들어요. 활성화해야 다른 프로그램에서 써요.", "Ctrl+F3"], ["실행(Direct Processing)", "프로그램을 실행해요.", "F8"], ["Debugging", "디버거를 켜고 실행해요.", ""]], ["메뉴·탭·버튼", "하는 일", "단축키"]], ["비슷한 코드와 차이", [["[[SE80]]", "SE80은 프로그램과 화면·GUI Status·Include를 트리로 같이 봐요.", ""], ["[[SE24]]", "전역 클래스는 SE24에서 만들어요.", ""], ["[[SE37]]", "함수 모듈은 SE37에서 만들어요.", ""]], ["코드", "차이"]]], "n": ["Pretty Printer의 대소문자 규칙은 Settings에서 바꿀 수 있어요.", "나머지 옵션과 주의는 [[SE38, 세부]]에 모아 뒀어요."]});
Object.assign(DETAIL["SE41"], {"lvl": "입문", "pre": []});
Object.assign(DETAIL["SE51"], {"lvl": "입문", "pre": ["SE41"]});
Object.assign(DETAIL["SE80"], {"lvl": "입문", "pre": ["SE38", "SE24", "SE37"]});
Object.assign(DETAIL["SE91"], {"lvl": "입문", "pre": ["SE80"]});
Object.assign(DETAIL["SE93"], {"lvl": "입문", "pre": []});
