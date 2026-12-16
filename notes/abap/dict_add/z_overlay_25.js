// ===== 묶음 25: 코드로 만들어지는 항목의 단계·선행 항목 =====
Object.assign(DETAIL["ADD"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["ADD n TO 변수.", "변수에 n을 더해요.", "변수 += n."]]]], "n": []});
Object.assign(DETAIL["ADD-CORRESPONDING"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["ADD-CORRESPONDING s1 TO s2.", "이름이 같은 숫자 필드끼리 더해요.", "s2-f1 += s1-f1. (필드마다)"]]]], "n": []});
Object.assign(DETAIL["ADD, THEN, UNTIL"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["ADD f1 THEN f2 UNTIL fn GIVING sum.", "메모리에 나란한 필드를 차례로 더해요.", "REDUCE #( INIT s = 0 FOR ... NEXT s = s + ... )"]]]], "n": []});
Object.assign(DETAIL["ASSIGN, LOCAL COPY"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["ASSIGN LOCAL COPY OF ...", "서브루틴 안 지역 복사본이에요.", "지역 변수를 DATA로 만들어요."]]]], "n": []});
Object.assign(DETAIL["COMPUTE"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["COMPUTE x = 식.", "COMPUTE는 아무 효과가 없는 접두어예요.", "x = 식."]]]], "n": ["옛 계산 문장은 모두 쓰지 않는 대신 계산식과 += -= *= /= 대입 연산자를 써요. COMPUTE, ADD, SUBTRACT, MULTIPLY, DIVIDE, 그리고 -CORRESPONDING, ADD ... THEN ... UNTIL이 이 장에 있어요."]});
Object.assign(DETAIL["DIVIDE"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["DIVIDE 변수 BY n.", "변수를 n으로 나눠요.", "변수 /= n."]]]], "n": []});
Object.assign(DETAIL["DIVIDE-CORRESPONDING"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["DIVIDE-CORRESPONDING s1 BY s2.", "이름이 같은 필드끼리 나눠요.", "s1-f1 /= s2-f1."]]]], "n": []});
Object.assign(DETAIL["MOVE PERCENTAGE"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["MOVE a TO b PERCENTAGE n.", "a의 앞 n%만 옮겨요.", "b = substring( val = a len = ... )."]]]], "n": []});
Object.assign(DETAIL["MULTIPLY"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["MULTIPLY 변수 BY n.", "변수에 n을 곱해요.", "변수 *= n."]]]], "n": []});
Object.assign(DETAIL["MULTIPLY-CORRESPONDING"], {"lvl": "심화", "pre": [], "g": [["옛 형태와 지금 형태", [["MULTIPLY-CORRESPONDING s1 BY s2.", "이름이 같은 필드끼리 곱해요.", "s1-f1 *= s2-f1."]]]], "n": []});
