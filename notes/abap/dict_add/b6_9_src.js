// 묶음 6 원문 페이지 연결: 기존 항목에 하위 원문 페이지를 달고, 빠진 옵션·주의만 덧붙여요(바꾸기·지우기 없음).
(function(){
const S = {
"RECEIVE": [
"abapreceive_para.htm"
],
"CALL TRANSFORMATION": [
"abapcall_transformation_options.htm"
],
"CREATE OBJECT, OLE": [
"abenole2.htm"
]
};
Object.keys(S).forEach(k => { if (DETAIL[k]) DETAIL[k].src = Array.from(new Set((DETAIL[k].src || []).concat(S[k]))); else console.warn('no DETAIL', k); });

const addG = (k, g) => { if (DETAIL[k]) { DETAIL[k].g = DETAIL[k].g || []; DETAIL[k].g.push(g); } };
const addN = (k, list) => { if (DETAIL[k]) { DETAIL[k].n = DETAIL[k].n || []; list.forEach(t => DETAIL[k].n.push(t)); } };

// ----- RECEIVE -----
addG("RECEIVE", ["추가 문법·파라미터 (묶음 6 보충)", [
  ["KEEPING TASK", "aRFC 연결과 RFC 세션을 남겨요. 같은 작업 ID로 다시 부르면 같은 함수 그룹 전역 데이터를 써요. DESTINATION은 다시 써도 되고 안 써도 되지만, DESTINATION IN GROUP은 다시 쓸 수 없어요.", "RECEIVE RESULTS FROM FUNCTION 'Z_F' KEEPING TASK ..."],
  ["IMPORTING / TABLES / CHANGING", "원격 함수의 결과를 콜백의 실제 파라미터로 받아요. CHANGING·TABLES도 여기서는 받기만 해요.", ""],
  ["EXCEPTIONS ... system_failure [MESSAGE m], communication_failure [MESSAGE m], OTHERS", "원격 함수의 클래식 예외와 RFC 예외를 받아요. 예외가 없으면 sy-subrc = 0이에요.", ""]
], ["옵션", "하는 일", "예"]]);
addN("RECEIVE", [
  "RECEIVE는 [[CALL FUNCTION STARTING NEW TASK]]의 콜백(CALLING meth / PERFORMING subr ON END OF TASK) 안에서 써요. 콜백에 RECEIVE가 없으면 KEEPING TASK를 쓴 것처럼 연결이 남아요. 프로그래밍 오류로 봐요.",
  "RECEIVE를 실행하기 전에 데이터를 받으려고 Work Process가 바뀌어요. 그래서 업데이트 중이 아니면 DB 커밋이 일어나요.",
  "KEEPING TASK는 그 RFC 세션이 다음 호출에 꼭 필요할 때만 써요.",
  "CALL FUNCTION과 RECEIVE의 EXCEPTIONS는 지금 따로 동작하지만, 앞으로 클래스 기반 예외가 들어오면 바뀌어요. 두 곳에서 똑같이 쓰는 것이 좋아요."
]);

// ----- CALL TRANSFORMATION -----

// ----- OLE -----
const OLE_RC = ["sy-subrc (OLE 공통)", [
  ["0", "성공했어요.", ""],
  ["1", "SAP GUI와 통신 오류예요.", ""],
  ["2", "SAP GUI에서 함수 호출 오류예요(CALL METHOD는 메서드 호출 오류).", ""],
  ["3", "CREATE OBJECT: 프레젠테이션 쪽 메모리 문제 / 그 밖: 속성 설정 오류예요.", ""],
  ["4", "속성 읽기 오류예요(CALL METHOD, GET·SET PROPERTY).", ""]
], ["값", "뜻", ""]];
addG("CREATE OBJECT, OLE", ["추가 문법 (묶음 6 보충)", [
  ["NO FLUSH", "요청을 자동화 버퍼에 모아 두었다가 함수 모듈 FLUSH, FREE OBJECT, 또는 화면 바뀜 때 한꺼번에 프레젠테이션 쪽으로 보내요(비동기 실행). 없으면 자동화 명령이 아닌 다음 ABAP 문장에서 바로 보내요.", "CREATE OBJECT lo_app 'Excel.Application' NO FLUSH."],
  ["QUEUE-ONLY", "flush 때 CALL METHOD의 반환값을 rc에 쓰지 않아요. 이때 버퍼에는 QUEUE-ONLY를 붙인 CREATE OBJECT, CALL METHOD, GET PROPERTY만 있을 수 있어요.", ""],
  ["ole 타입", "정확히 타입 그룹 OLE2의 ole2_object여야 해요. 그걸 참조해 만든 다른 타입은 안 돼요.", "DATA lo_app TYPE ole2_object."]
], ["옵션", "하는 일", "예"]]);
addG("CREATE OBJECT, OLE", OLE_RC);
addN("CREATE OBJECT, OLE", [
  "ABAP OLE 자동화 명령 묶음은 CREATE OBJECT, CALL METHOD, GET PROPERTY, SET PROPERTY, FREE OBJECT예요(ABAP Objects의 같은 이름 문장과 다른 것). Windows 자동화 객체만 지원하고, 쓸 수 있는 클래스는 SOLE로 관리하는 테이블 TOLE에 있어요.",
  "명령은 바로 가지 않고 자동화 큐에 모였다가 flush 때 SAP GUI로 넘어가요. 디버거에서는 넘어간 뒤에야 각 명령의 결과를 볼 수 있어요.",
  "TOLE의 AUTH_CHK가 X인 클래스는 자동으로 권한 검사를 해요(함수 모듈 AUTHORITY_CHECK_OLE로 확인).",
  "만든 객체는 꼭 [[FREE OBJECT, OLE]]로 풀어야 메모리 부족이나 대상 앱 비정상 종료를 막을 수 있어요.",
  "SAP Desktop Office Integration(DOI)이나 Control Framework(CFW)가 감싸는 앱이면 그쪽을 쓰고, 이 명령은 그런 감싸기가 없는 앱에만 써요."
]);
addG("CALL METHOD, OLE", ["추가 문법 (묶음 6 보충)", [
  ["= rc", "반환값을 받아요. 메서드에 따라 길이 8 글자형이나 ole2_object(객체를 받을 때)예요.", "CALL METHOD OF lo_app 'Workbooks' = lo_wbs."],
  ["EXPORTING p1 = f1 ...", "자동화 메서드의 입력 파라미터에 값을 줘요. 값의 타입은 메서드가 요구하는 대로예요.", "EXPORTING #1 = lv_file"],
  ["NO FLUSH / QUEUE-ONLY", "CREATE OBJECT, OLE와 같아요.", ""]
], ["옵션", "하는 일", "예"]]);
addG("CALL METHOD, OLE", OLE_RC);
addG("GET PROPERTY", ["추가 문법 (묶음 6 보충)", [
  ["GET PROPERTY OF ole prop = dobj", "자동화 객체 속성 prop 값을 dobj에 넣어요. dobj 타입은 속성에 맞춰요(예: Excel Visible은 i).", "GET PROPERTY OF lo_app 'Visible' = lv_vis."],
  ["EXPORTING p1 = f1 ...", "속성에 필요한 파라미터를 줘요.", ""],
  ["NO FLUSH / QUEUE-ONLY", "CREATE OBJECT, OLE와 같아요.", ""]
], ["옵션", "하는 일", "예"]]);
addG("GET PROPERTY", OLE_RC);
addG("SET PROPERTY, OLE", ["추가 문법 (묶음 6 보충)", [
  ["SET PROPERTY OF ole prop = dobj", "자동화 객체 속성 prop을 dobj 값으로 바꿔요.", "SET PROPERTY OF lo_app 'Visible' = 1."],
  ["EXPORTING p1 = f1 ...", "속성에 필요한 파라미터를 줘요.", ""],
  ["NO FLUSH", "CREATE OBJECT, OLE와 같아요. QUEUE-ONLY는 없어요.", ""]
], ["옵션", "하는 일", "예"]]);
addG("SET PROPERTY, OLE", OLE_RC);
addG("FREE OBJECT, OLE", ["추가 문법 (묶음 6 보충)", [
  ["FREE OBJECT ole [NO FLUSH]", "AS 인스턴스 쪽 객체 메모리를 풀어요. 객체는 자동화 서버에 남지만 ABAP에서는 더 못 써요. FREE OBJECT가 넘어갈 때 NO FLUSH로 모은 큐 전체가 함께 넘어가요.", "FREE OBJECT lo_app."],
  ["sy-subrc", "0 성공, 1 SAP GUI 통신 오류, 2 SAP GUI 함수 호출 오류", ""]
], ["옵션", "하는 일", "예"]]);
})();
