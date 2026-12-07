// ===== 원본 전체 묶음 10: 텍스트 저장소·메시지·언어 환경 =====
// 원문(ABAP Keyword Documentation 7.58)을 읽고 한국어로 풀어 쓴 해설이에요. 원문 번역이 아니에요.
D.push(
["텍스트 풀 (텍스트 요소)", "abentext_pool.htm", "txt", 0, "프로그램의 텍스트 요소(텍스트 심볼, 리스트 머리글, 셀렉션 텍스트)를 담는 저장소예요. 원래 언어용 하나와 번역 언어마다 하나씩 있어요. 프로그램이 올라갈 때 로그온 언어의 텍스트 풀을 불러와요.", "PARAMETERS p_carr TYPE s_carr_id.     \" 셀렉션 텍스트: '항공사'\nSTART-OF-SELECTION.\n  WRITE / TEXT-t01.                    \" 텍스트 심볼 t01\n  MESSAGE TEXT-m01 TYPE 'S'.\n  SET LANGUAGE 'E'.                    \" 영어 텍스트 풀로 바꾸기", ""],
["메시지 저장 (T100, 메시지 클래스, 자리 표시자)", "abenabap_messages_storing.htm", "txt", 0, "메시지는 메시지 클래스(최대 20자)와 번호(3자리)로 구별하는 저장소 객체예요. SE91이나 ADT에서 만들고, 짧은 글은 언어별로 DB 테이블 T100에 저장돼요. 자리 표시자 &1~&4에 MESSAGE ... WITH로 값을 넣어요.", "\" 메시지 클래스 ZFLIGHT, 번호 001: '&1 &2 항공편이 없어요'\nMESSAGE e001(zflight) WITH ls_f-carrid ls_f-connid.\n\n\" 시스템 필드에 메시지 정보가 남아요\nDATA ls_msg TYPE symsg.\nls_msg = CORRESPONDING #( sy ).", ""],
["메시지 동작 (처리 환경별)", "abenabap_messages_types.htm", "txt", 0, "MESSAGE 기본형(RAISING, INTO 없이)으로 보낸 메시지가 어떻게 보이고 흐름이 어떻게 바뀌는지는 어디서 보냈는지에 따라 달라요. 다이얼로그(화면·셀렉션 화면·리스트), 배치 인풋, 백그라운드, 업데이트, RFC, ICF, APC, 데몬마다 규칙이 있어요.", "AT SELECTION-SCREEN.\n  IF p_carr IS INITIAL.\n    MESSAGE e010(zflight).   \" 셀렉션 화면으로 돌아가 다시 입력 (8번)\n  ENDIF.\n\nSTART-OF-SELECTION.\n  IF lt_flight IS INITIAL.\n    MESSAGE s011(zflight) DISPLAY LIKE 'E'.  \" 알리고 끝내기\n    RETURN.\n  ENDIF.", ""],
["언어 설정 (로그온 언어, 텍스트 환경 언어)", "abenlanguage_settings.htm", "txt", 0, "프로그램의 언어 동작은 두 언어로 정해져요. 로그온 언어는 사용자 세션 동안 바뀌지 않고 화면·메시지·텍스트 풀의 언어예요. 텍스트 환경 언어는 내부 세션마다 있고 정렬 같은 언어 의존 동작을 정해요. 기본은 로그온 언어예요.", "FINAL(lv_logon) = cl_abap_syst=>get_logon_language( ).\nFINAL(lv_text)  = cl_abap_syst=>get_language( ).   \" = sy-langu\nASSERT sy-langu = lv_text.                         \" sy-langu를 덮어쓰지 않았는지\n\nSET LOCALE LANGUAGE 'D'.        \" 독일어 기준으로 정렬\nSORT lt_names AS TEXT.\nSET LOCALE LANGUAGE space.      \" 로그온 언어로 되돌리기", ""],
["서식 설정 (숫자·날짜·시간 형식, T005X)", "abencountry.htm", "txt", 0, "숫자(소수점·천 단위 구분자), 날짜(구분자·순서), 시간(24시간·12시간) 출력 형식이에요. 내부 세션이 시작할 때 사용자 마스터 레코드(SU01 기본값)에서 정해지고, SET COUNTRY로 나라별 형식(T005X)으로 바꿀 수 있어요.", "DATA lv_amt TYPE p LENGTH 8 DECIMALS 2 VALUE '1234.56'.\ncl_demo_output=>display(\n  |{ lv_amt NUMBER = ENVIRONMENT }\\n| &&\n  |{ sy-datlo COUNTRY = 'DE ' }\\n| &&      \" 04.12.2026\n  |{ sy-datlo COUNTRY = 'US ' }| ).        \" 12/04/2026", ""]
);

Object.assign(DETAIL, {
"텍스트 풀 (텍스트 요소)": {
 "src": [
  "abenabap_texts.htm"
 ],
 "g": [
  [
   "텍스트 요소",
   [
    [
     "텍스트 심볼",
     "TEXT-xxx로 쓰는 번역 가능한 글이에요.",
     "TEXT-t01, 'Flights'(t01)"
    ],
    [
     "리스트 머리글",
     "표준 페이지 머리글(제목, 열 머리글)이에요.",
     ""
    ],
    [
     "셀렉션 텍스트",
     "PARAMETERS, SELECT-OPTIONS 앞에 보일 글이에요.",
     ""
    ]
   ],
   [
    "요소",
    "설명",
    "예"
   ]
  ],
  [
   "어느 언어를 불러오나",
   [
    [
     "기본",
     "내부 세션에 올라갈 때 로그온 언어의 텍스트 풀을 불러요.",
     ""
    ],
    [
     "로그온 언어 풀이 없으면",
     "AS ABAP의 보조 언어(secondary language) 풀을 불러요. 그것도 없으면 빈 풀이에요.",
     ""
    ],
    [
     "실행 중 바꾸기",
     "SET LANGUAGE로 다른 언어 풀을 불러요.",
     "SET LANGUAGE 'E'."
    ]
   ],
   [
    "경우",
    "동작",
    "예"
   ]
  ],
  [
   "텍스트 풀이 있는 프로그램 유형",
   [
    [
     "있음",
     "실행 프로그램, 클래스 풀, 함수 그룹, 모듈 풀, 서브루틴 풀",
     ""
    ],
    [
     "없음",
     "인터페이스 풀, 타입 그룹",
     ""
    ]
   ],
   [
    "구분",
    "유형",
    "참고"
   ]
  ]
 ],
 "n": [
  "전역 클래스와 함수 그룹의 텍스트 풀은 마스터 프로그램에 붙어 있어요. 저장소에서는 클래스·함수 그룹과 다른 이름이에요.",
  "텍스트 풀과 메시지 말고 OTR(Online Text Repository, SOTR_EDIT)도 있어요. 주로 예외 텍스트에 써요.",
  "사용법은 [[텍스트 심볼 (text-xxx)]], [[SET LANGUAGE]], 프로그램으로 읽고 쓰기는 [[READ TEXTPOOL]], [[INSERT TEXTPOOL]]을 봐요."
 ]
},
"메시지 저장 (T100, 메시지 클래스, 자리 표시자)": {
 "src": [
  "abenabap_messages.htm"
 ],
 "g": [
  [
   "T100 구조",
   [
    [
     "SPRSL",
     "언어 키 1자리",
     ""
    ],
    [
     "ARBGB",
     "메시지 클래스(최대 20자). 응용 영역이나 패키지별로 묶어요.",
     "ZFLIGHT"
    ],
    [
     "MSGNR",
     "메시지 번호(최대 3자리). 900~999는 고객용이에요.",
     "001"
    ],
    [
     "TEXT",
     "짧은 글, 최대 73자. 스스로 설명되지 않으면 긴 글을 꼭 만들어요.",
     ""
    ]
   ],
   [
    "열",
    "뜻",
    "예"
   ]
  ],
  [
   "자리 표시자",
   [
    [
     "&1 ~ &4",
     "짧은 글의 번호 붙은 자리 표시자예요. 번역할 때 문장 순서가 바뀌어도 맞게 들어가요.",
     "'&1 항공사의 &2 노선'"
    ],
    [
     "&",
     "번호 없는 자리 표시자예요. 순서대로 채워요. 번역에 불리해요.",
     ""
    ],
    [
     "&V1& ~ &V4&",
     "긴 글의 자리 표시자예요.",
     ""
    ],
    [
     "&& (짧은 글) / & (긴 글)",
     "& 글자 자체를 쓰고 싶을 때예요.",
     ""
    ],
    [
     "$, $1",
     "옛 호환 때문에 &처럼 다뤄요. 자리 표시자로 쓰지 말고, $ 글자는 $$로 써요.",
     ""
    ]
   ],
   [
    "모양",
    "뜻",
    "예"
   ]
  ],
  [
   "메시지 쓰는 방법",
   [
    [
     "MESSAGE 기본형",
     "메시지 유형에 따라 보여 주고 흐름을 바꿔요. 동작은 실행 환경마다 달라요.",
     "MESSAGE e001(zflight)."
    ],
    [
     "MESSAGE ... RAISING",
     "클래식 예외를 내면서 메시지를 예외 글로 써요.",
     ""
    ],
    [
     "MESSAGE ... INTO",
     "짧은 글만 변수에 넣어요.",
     "MESSAGE e001(zflight) INTO DATA(lv)."
    ],
    [
     "IF_T100_MESSAGE, IF_T100_DYN_MSG",
     "객체(주로 예외 객체)와 메시지를 연결해서 MESSAGE oref로 보내요.",
     ""
    ]
   ],
   [
    "방법",
    "설명",
    "예"
   ]
  ]
 ],
 "n": [
  "긴 글은 SAPscript 문서(문서 클래스 NA)로 관리돼요.",
  "번역할 메시지는 &1~&4만 써요([[가이드라인: 국제화 (텍스트, 메시지, 문자 집합, 코드 페이지)]]).",
  "메시지를 보낸 뒤 sy-msgid, sy-msgty, sy-msgno, sy-msgv1~sy-msgv4에 정보가 남아요. DDIC 구조 SYMSG로 한 번에 담을 수 있어요.",
  "보내는 문장은 [[MESSAGE]], 예외 클래스와 연결은 [[예외 텍스트 (IF_T100_MESSAGE, IF_T100_DYN_MSG)]]를 봐요.",
  "DEMO_MESSAGE_TEXTS 프로그램(CL_DEMO_MESSAGE_TEXTS)이 짧은 글과 긴 글을 읽는 예예요."
 ]
},
"메시지 동작 (처리 환경별)": {
 "src": [
  "abenabap_message_list_processing.htm",
  "abenabap_message_dialog.htm",
  "abenabap_message_control.htm",
  "abenabap_message_batch_input.htm",
  "abenabap_message_batch_job.htm",
  "abenabap_message_update.htm",
  "abenabap_message_exit.htm",
  "abenabap_message_procedure.htm",
  "abenabap_message_rfc.htm",
  "abenabap_message_http_server.htm",
  "abenabap_message_apc_server.htm",
  "abenabap_message_daemon.htm"
 ],
 "p": [
  "메시지 유형은 A(중단), E(오류), I(정보), S(상태), W(경고), X(종료) 여섯 가지예요. 기본형은 주로 다이얼로그의 PAI용이에요. E와 W는 화면 흐름 로직의 FIELD와 함께 오류 대화를 하려고 만든 것이라 다른 곳에서는 쓰지 않아요.",
  "리스트 처리 중에는 W가 항상 E로 바뀐 뒤 처리돼요. SUBMIT으로 부른 실행 프로그램은 CALL SCREEN으로 화면 순서를 돌리지 않는 한 리스트 처리 중이에요. 그래서 START-OF-SELECTION 같은 리포팅 이벤트에서도 W는 E가 돼요. LEAVE TO LIST-PROCESSING 뒤에도 리스트 처리 중이에요.",
  "다이얼로그 처리 표에서 유형 아래에 다른 유형이 적혀 있으면 그 유형으로 바뀌어 처리돼요. 예를 들어 PBO와 INITIALIZATION, AT SELECTION-SCREEN OUTPUT에서는 E가 A로, I와 W가 S로 바뀌어요. 바뀌어도 sy-msgty에는 원래 유형이 남아요."
 ],
 "g": [
  [
   "다이얼로그 처리: 블록별 동작 번호",
   [
    [
     "MODULE (PAI)",
     "A 1, E 2, I 3, S 4, W 5, X 6",
     ""
    ],
    [
     "MODULE (POH, POV, AT EXIT-COMMAND)",
     "A 1, E 7, I 3, S 4, W 7, X 6",
     ""
    ],
    [
     "AT SELECTION-SCREEN ...",
     "A 1, E 8, I 3, S 4, W 9, X 6",
     ""
    ],
    [
     "AT SELECTION-SCREEN ON HELP-REQUEST / VALUE-REQUEST / EXIT-COMMAND",
     "A 1, E 7, I 3, S 4, W 7, X 6",
     ""
    ],
    [
     "AT LINE-SELECTION, AT PFnn, AT USER-COMMAND, TOP-OF-PAGE DURING ...",
     "A 1, E 10, I 3, S 4, W→E, X 6",
     ""
    ],
    [
     "START-OF-SELECTION, GET, END-OF-SELECTION, TOP-OF-PAGE, END-OF-PAGE",
     "A 1, E 11, I 3, S 4, W→E, X 6",
     ""
    ],
    [
     "INITIALIZATION, MODULE (PBO), AT SELECTION-SCREEN OUTPUT",
     "A 1, E→A, I→S, S 4, W→S, X 6",
     ""
    ],
    [
     "LOAD-OF-PROGRAM",
     "E 12. 나머지는 프로그램을 올린 곳의 규칙을 따라요.",
     "SUBMIT으로 올리면 INITIALIZATION처럼"
    ]
   ],
   [
    "블록",
    "유형별 번호",
    "참고"
   ]
  ],
  [
   "다이얼로그 처리: 번호의 뜻",
   [
    [
     "1 (A)",
     "대화 상자로 보여 주고 닫으면 프로그램을 끝내요. 호출 순서의 첫 프로그램을 부른 곳으로 돌아가고, 호출 순서의 모든 내부 세션을 지우고 DB 롤백해요.",
     ""
    ],
    [
     "2 (PAI의 E)",
     "PAI를 멈추고 PBO 없이 지금 화면으로 돌아가요. 상태 표시줄에 보여요. FIELD 뒤의 필드(CHAIN이면 체인의 모든 FIELD 필드)만 입력 가능해요.",
     ""
    ],
    [
     "3 (I)",
     "대화 상자로 보여 주고, 닫으면 MESSAGE 다음 문장부터 계속해요.",
     ""
    ],
    [
     "4 (S)",
     "계속 진행해요. 다음 화면의 상태 표시줄에 보여요.",
     ""
    ],
    [
     "5 (PAI의 W)",
     "2와 같지만, 새 값을 넣지 않고 Enter만 누르면 MESSAGE 다음부터 계속해요.",
     ""
    ],
    [
     "6 (X)",
     "실행 오류 MESSAGE_TYPE_X로 끝나고 DB 롤백해요. 덤프에 메시지 ID, 짧은 글, 긴 글이 나와요.",
     ""
    ],
    [
     "7 (POH·POV·EXIT-COMMAND의 E, W)",
     "보낼 수 없어요. 잡을 수 없는 예외가 나요.",
     ""
    ],
    [
     "8 (AT SELECTION-SCREEN의 E)",
     "셀렉션 화면으로 돌아가요(AT SELECTION-SCREEN OUTPUT 없이). 그 이벤트 블록의 필드만 입력 가능하고, 다시 입력하면 지금 이벤트부터 계속해요.",
     ""
    ],
    [
     "9 (AT SELECTION-SCREEN의 W)",
     "8과 같지만 Enter만 누르면 MESSAGE 다음부터 계속해요.",
     ""
    ],
    [
     "10 (리스트 이벤트의 E)",
     "지금 리스트 이벤트 블록을 끝내고 그 리스트 단계를 그대로 보여 줘요.",
     "AT LINE-SELECTION, AT USER-COMMAND"
    ],
    [
     "11 (START-OF-SELECTION 등의 E)",
     "프로그램을 끝내고 빈 화면과 빈 GUI status를 보여 줘요. 사용자가 조작하면 프로그램을 부른 곳으로 돌아가요.",
     "START-OF-SELECTION, GET, END-OF-SELECTION, TOP-OF-PAGE, END-OF-PAGE"
    ],
    [
     "12 (LOAD-OF-PROGRAM의 E)",
     "실행 오류 SYSTEM_LOAD_OF_PROGRAM_FAILED로 끝나요.",
     ""
    ]
   ],
   [
    "번호",
    "동작",
    "예"
   ]
  ],
  [
   "다른 실행 환경",
   [
    [
     "Control Framework 이벤트",
     "W와 E가 A로 바뀌어요. 나머지는 다이얼로그와 같아요.",
     ""
    ],
    [
     "배치 인풋",
     "보여 주지 않고 배치 인풋 로그에 써요. S·I·W는 계속(Enter 자동), E·A는 지금 프로그램을 끝내고(A는 DB 롤백) 세션을 '오류로 처리됨'으로 표시해요. X는 실행 오류예요.",
     ""
    ],
    [
     "백그라운드",
     "잡 로그에 써요. S·I·W는 계속, E·A는 error_message로 받지 않으면 메시지 00 564를 함께 쓰고 잡을 끝내요(A만 DB 롤백). X는 실행 오류예요.",
     ""
    ],
    [
     "업데이트 (업데이트 work process)",
     "S 말고 모든 메시지가 업데이트를 끝내요(실행 오류 없이). DB 롤백 후 VB... 테이블에 기록하고 SAPmail로 알려요.",
     ""
    ],
    [
     "로컬 업데이트",
     "S, X 말고는 A로 바뀌어 중단과 DB 롤백이에요.",
     "SET UPDATE TASK LOCAL"
    ],
    [
     "변환 루틴 ..._INPUT",
     "E, A, S만 다이얼로그처럼, 나머지는 잡을 수 없는 예외예요.",
     ""
    ],
    [
     "변환 루틴 ..._OUTPUT",
     "A만 다이얼로그처럼, 나머지는 잡을 수 없는 예외예요.",
     ""
    ],
    [
     "프로시저",
     "부른 곳의 규칙을 따라요. RAISING, error_message, RFC 호출은 예외예요.",
     ""
    ],
    [
     "RFC",
     "I, S, W는 무시해요. A, E, X는 처리를 끝내고 DB 롤백하며 호출 쪽에 SYSTEM_FAILURE가 나요.",
     ""
    ],
    [
     "ICF (HTTP 핸들러)",
     "RFC와 같아요. GUI 연결(SICF의 GUI Link = Yes)이 없으면 다이얼로그가 불가해요.",
     ""
    ],
    [
     "APC",
     "I, S, W는 무시해요. A, E, X는 APC 세션을 끝내요. stateful이면 연결이 닫히고 ON_CLOSE, ON_ERROR도 못 돌아요.",
     ""
    ],
    [
     "ABAP 데몬",
     "I, S, W는 무시해요. A, E, X는 데몬 세션을 끝내고 새 사용자 세션에서 데몬을 다시 시작한 뒤 ON_ERROR 이벤트를 내요.",
     ""
    ]
   ],
   [
    "환경",
    "동작",
    "참고"
   ]
  ]
 ],
 "n": [
  "대화 상자는 한 줄 50자, 최대 6줄(300자)이에요. 짧은 글 73자 + 자리 표시자 4개 × 50자 = 최대 269자를 다 담아요. 상태 표시줄은 폭만큼 보여 주고 잘리면 ...을 붙여요.",
  "GUI의 '로컬 레이아웃 조정'으로 E, W, S를 대화 상자로 보이게 바꿀 수 있어요. 그때는 대화 상자를 닫은 뒤 위 규칙대로 진행해요.",
  "업데이트에서 A 메시지는 error_message로 잡을 수 없어요(ROLLBACK WORK가 암시적으로 실행되는데 업데이트에서는 금지라 MESSAGE_ROLLBACK_IN_POSTING). I, W, E는 잡을 수 있어요.",
  "메시지로 프로시저를 빠져나가면 값 전달 형식 파라미터의 값은 실제 파라미터로 넘어가지 않아요.",
  "원격 호출 가능한 함수 모듈의 E 메시지는 RFC로 불렀는지에 따라 DB 롤백 여부가 달라요.",
  "X 메시지 대신 [[ASSERT]]나 RAISE SHORTDUMP를 써요. 메시지는 클래식 화면의 오류 처리와 예외 텍스트에만 써요.",
  "DEMO_MESSAGES 프로그램으로 블록별 동작을 직접 볼 수 있어요. 문장은 [[MESSAGE]]를 봐요."
 ]
},
"언어 설정 (로그온 언어, 텍스트 환경 언어)": {
 "src": [
  "abenlanguage.htm",
  "abenlogon_language.htm",
  "abentext_environment.htm"
 ],
 "g": [
  [
   "두 언어",
   [
    [
     "로그온 언어",
     "로그온할 때 정해져 사용자 세션 동안 안 바뀌어요. 일반 화면 글, 메시지 글, 텍스트 풀 글을 고르는 데 써요. SET LOCALE LANGUAGE의 영향을 받지 않아요.",
     "cl_abap_syst=>get_logon_language( )"
    ],
    [
     "텍스트 환경 언어",
     "내부 세션이 시작할 때 로그온 언어로 정해지고 SET LOCALE LANGUAGE로 바꿀 수 있어요. sy-langu에 들어 있어요.",
     "GET LOCALE LANGUAGE, cl_abap_syst=>get_language( )"
    ]
   ],
   [
    "언어",
    "특징",
    "읽는 법"
   ]
  ],
  [
   "텍스트 환경이 정하는 것",
   [
    [
     "코드 페이지",
     "Unicode 시스템에서는 항상 UTF-16이에요. 글자형을 바이트형으로 캐스팅, 외부 저장소와 주고받기, 데이터·통신 인터페이스에 영향을 줘요.",
     ""
    ],
    [
     "로캘 (ICU)",
     "언어·국가별 정렬 규칙이에요. 운영체제와 상관없이 AS ABAP에 들어 있는 ICU 라이브러리를 써요.",
     "SORT ... AS TEXT, CONVERT TEXT INTO SORTABLE CODE"
    ],
    [
     "세션 변수",
     "HANA의 LOCALE_SAP, CDS의 system_language에 텍스트 환경 언어가 들어가요.",
     ""
    ],
    [
     "RFC",
     "RFC 목적지에 로그온 언어가 없으면 텍스트 환경 언어를 써요.",
     ""
    ]
   ],
   [
    "요소",
    "영향",
    "예"
   ]
  ]
 ],
 "n": [
  "sy-langu는 텍스트 환경 언어예요. 텍스트 환경 언어를 바꾸지 않았을 때만 로그온 언어와 같아요.",
  "텍스트 환경은 잠깐만 바꾸고 곧 되돌려요([[가이드라인: 국제화 (텍스트, 메시지, 문자 집합, 코드 페이지)]]).",
  "언어 키 한 글자 목록은 T002의 SPRAS 열에 있어요.",
  "텍스트 풀 언어를 바꾸려면 [[SET LANGUAGE]], 텍스트 환경을 바꾸려면 [[SET LOCALE LANGUAGE]]를 써요."
 ]
},
"서식 설정 (숫자·날짜·시간 형식, T005X)": {
 "src": [
  "abencountry_formats.htm",
  "abennumber_formats.htm",
  "abendate_formats.htm",
  "abentime_formats.htm"
 ],
 "g": [
  [
   "숫자 형식 (XDEZP)",
   [
    [
     "공백",
     "소수점 \",\", 천 단위 \".\"",
     "1.234,56"
    ],
    [
     "X",
     "소수점 \".\", 천 단위 \",\"",
     "1,234.56"
    ],
    [
     "Y",
     "소수점 \",\", 천 단위 공백",
     "1 234,56"
    ]
   ],
   [
    "값",
    "구분자",
    "예"
   ]
  ],
  [
   "날짜 형식 (DATFM)",
   [
    [
     "1",
     "dd.mm.yyyy",
     "04.12.2026"
    ],
    [
     "2",
     "mm/dd/yyyy",
     "12/04/2026"
    ],
    [
     "3",
     "mm-dd-yyyy",
     ""
    ],
    [
     "4 / 5 / 6",
     "yyyy.mm.dd / yyyy/mm/dd / yyyy-mm-dd",
     "2026-12-04"
    ],
    [
     "7 / 8 / 9",
     "일본 연호 ggyy.mm.dd 등. gg는 천황 연호 글자, yy는 재위 연도예요.",
     ""
    ],
    [
     "A / B",
     "이슬람력 yyyy/mm/dd 두 가지(나라별 계산 차이). 설정은 TISLCAL, I18N_MAINTAIN_TISLCAL",
     ""
    ],
    [
     "C",
     "이란력(태양력) yyyy/mm/dd",
     ""
    ]
   ],
   [
    "값",
    "형식",
    "예"
   ]
  ],
  [
   "시간 형식 (TIMEFM)",
   [
    [
     "공백",
     "24시간 hh:mm:ss (ISO-8601, 기본)",
     "14:30:00"
    ],
    [
     "1 / 2",
     "12시간(1~12) AM/PM, am/pm. 자정·정오는 12:00:00",
     "02:30:00 PM"
    ],
    [
     "3 / 4",
     "12시간(0~11) AM/PM, am/pm. 자정·정오는 00:00:00",
     ""
    ]
   ],
   [
    "값",
    "형식",
    "예"
   ]
  ],
  [
   "영향을 받는 곳",
   [
    [
     "WRITE TO, WRITE",
     "서식 있는 출력이에요.",
     ""
    ],
    [
     "문자열 템플릿",
     "NUMBER, DATE, TIME, TIMESTAMP = ENVIRONMENT, 또는 COUNTRY = ...",
     "|{ lv_d DATE = ENVIRONMENT }|"
    ],
    [
     "화면(dynpro) 필드",
     "사용자 마스터 기본값으로 서식을 정해요.",
     ""
    ],
    [
     "타임스탬프",
     "날짜·시간 형식을 각 부분에, 소수점은 숫자 형식을 따라요.",
     ""
    ]
   ],
   [
    "대상",
    "설명",
    "예"
   ]
  ]
 ],
 "n": [
  "d, t 값은 내용과 상관없이 서식을 넣어요. 잘못된 값도 날짜·시간처럼 보여요. 12시간 형식에서 잘못된 값의 AM/PM은 정해지지 않아요.",
  "화면 시간 필드는 24:00:00(240000)만 예외로 받아요. 12시간 형식에서는 24:00:00 PM으로 보여요. utclong 필드는 올바른 값만 화면에 보이고 넣을 수 있어요.",
  "기간(시간 차)은 24시간 형식으로만 나타내요.",
  "사용자 기본값은 USR01의 DCPFM, DATFM, TIMEFM에 있어요. 나라 이름은 T005T에 있어요. 도우미 클래스는 CL_ABAP_DATFM, CL_ABAP_TIMEFM이에요.",
  "나라 형식 바꾸기는 [[SET COUNTRY]]를 봐요."
 ]
}
});
