// ===== 묶음 29: 코드로 만들어지는 항목의 단계·선행 항목 =====
Object.assign(DETAIL["SEARCH"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["SEARCH 변수 FOR 패턴.", "글자를 찾아요.", "FIND 패턴 IN 변수. 또는 find( )."]]]], "n": ["SEARCH를 FIND로 옮길 때 주의할 점: ENDING AT에 검색 대상 길이보다 큰 위치를 줄 수 있었지만 FIND의 SECTION OF에서는 예외가 나요. STARTING AT에 길이보다 큰 위치를 주면 SEARCH는 sy-subrc를 4로 두지만 FIND의 SECTION OF는 예외가 나요. STARTING AT에 위치 0을 주면 SEARCH는 sy-subrc 4이지만 FIND의 오프셋 -1은 예외예요. SEARCH는 못 찾아도 sy-fdpos를 채우지만 FIND는 sy-fdpos를 바꾸지 않으므로 FIND 뒤에 sy-fdpos를 평가하면 안 돼요. 문자열 함수로 옮기면 규칙이 또 달라서 함수 뒤에는 시스템 필드를 평가할 수 없어요."]});
Object.assign(DETAIL["CONTEXTS"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["CONTEXTS 이름.", "컨텍스트를 선언해요.", "클래스와 버퍼(공유 객체 등)."]]]], "n": []});
Object.assign(DETAIL["DATA, COMMON PART"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["DATA BEGIN OF COMMON PART ...", "여러 프로그램이 같이 쓰는 데이터 영역이에요.", "클래스의 정적 속성."]]]], "n": []});
Object.assign(DETAIL["DEMAND"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["DEMAND ... FROM CONTEXT ...", "컨텍스트에서 값을 가져와요.", "메서드 호출."]]]], "n": []});
Object.assign(DETAIL["FIELDS"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["FIELDS f.", "필드를 프로그램에 알리기만 해요.", "필요 없어요."]]]], "n": []});
Object.assign(DETAIL["RANGES"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["RANGES r FOR 필드.", "헤더 라인 달린 범위 테이블이에요.", "DATA r TYPE RANGE OF 타입."]]]], "n": []});
Object.assign(DETAIL["SUPPLY"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["SUPPLY ... TO CONTEXT ...", "컨텍스트에 값을 넣어요.", "메서드 호출."]]]], "n": []});
Object.assign(DETAIL["TABLES *"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["TABLES *dbtab.", "두 번째 테이블 작업 영역이에요.", "DATA wa2 TYPE dbtab."]]]], "n": []});
Object.assign(DETAIL["TYPE-POOLS"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["TYPE-POOLS 그룹.", "타입 그룹을 불러와요.", "지우면 돼요. 7.02 이후 자동으로 불러와요."]]]], "n": []});
Object.assign(DETAIL["CONVERT DATE"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["CONVERT DATE d INTO INVERTED-DATE x.", "날짜를 역순 숫자(99999999-날짜)로 바꿔요.", "필요하면 계산으로 직접 만들어요."]]]], "n": []});
