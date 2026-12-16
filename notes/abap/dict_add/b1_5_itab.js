// ===== 원본 전체 묶음 1: 내부 데이터 처리 (5) 인터널 테이블, 메시, 타입 정보, 스트림 =====
D.push(
["LOOP 안에서 테이블 바꾸기","abenitab_loop_change.htm","it",0,"LOOP AT으로 돌고 있는 그 테이블에 줄을 넣거나 지우면 다음 반복과 sy-tabix에 영향을 줘요. 테이블 전체를 비우거나 통째로 바꾸는 것은 금지예요.","LOOP AT gt_flight INTO DATA(gs_flight).\n  IF gs_flight-seatsocc = 0.\n    DELETE gt_flight.          \" 지금 줄 지우기는 괜찮아요\n  ENDIF.\n  \" CLEAR gt_flight.          \" 금지: TABLE_FREE_IN_LOOP\nENDLOOP.",""],
["FIND IN TABLE","abapfind_itab.htm","it",0,"인터널 테이블의 줄을 하나씩 보며 글자(또는 바이트)를 찾아요. 찾은 줄 번호도 받을 수 있어요. LOOP 안에서 줄마다 FIND하는 것보다 빨라요.","DATA gt_text TYPE STANDARD TABLE OF string WITH EMPTY KEY.\n\nFIND FIRST OCCURRENCE OF `ABAP` IN TABLE gt_text\n     IGNORING CASE\n     MATCH LINE DATA(gv_line)\n     MATCH OFFSET DATA(gv_off).\nIF sy-subrc = 0.\nENDIF.",""],
["REPLACE IN TABLE","abapreplace_itab.htm","it",0,"인터널 테이블의 모든 줄에서 글자를 찾아 바꿔요. LOOP 안에서 줄마다 REPLACE하는 것보다 빨라요.","REPLACE ALL OCCURRENCES OF `DM` IN TABLE gt_menu\n        WITH `EUR`\n        REPLACEMENT COUNT DATA(gv_cnt).",""],
["인터널 테이블 성분·키 이름 지정 (comp, table_line, keyname)","abenitab_components.htm","it",0,"SORT, READ TABLE, DELETE 같은 문장과 테이블 식에서 줄의 필드(성분)와 테이블 키를 가리키는 방법이에요. 이름을 직접 쓰거나 괄호 안 변수로 실행 중에 정할 수 있어요.","DATA(gv_col) = `CARRID`.\nSORT gt_spfli BY (gv_col).                 \" 필드를 동적으로\n\nDATA gt_num TYPE STANDARD TABLE OF i WITH EMPTY KEY.\nREAD TABLE gt_num WITH KEY table_line = 5 TRANSPORTING NO FIELDS.\n\nLOOP AT gt_flight INTO DATA(gs_f) USING KEY sk_date.\nENDLOOP.",""],
["line_index( )","abenline_index_function.htm","it",0,"테이블 식으로 찾은 줄의 번호를 돌려줘요. 못 찾으면 예외 없이 0이에요.","DATA(gv_idx) = line_index( gt_flight[ carrid = 'LH' connid = '0400' ] ).\nIF gv_idx > 0.\nENDIF.",""],
["FOR GROUPS ... OF, FOR ... IN GROUP","abenfor_groups_of.htm","it",0,"VALUE나 REDUCE 안에서 LOOP AT ... GROUP BY처럼 줄을 그룹으로 묶어 돌아요. FOR ... IN GROUP으로 그룹 안의 줄을 다시 돌 수 있어요.","TYPES tt_carr TYPE STANDARD TABLE OF s_carr_id WITH EMPTY KEY.\n\nDATA(gt_carr) = VALUE tt_carr(\n  FOR GROUPS gv_carr OF gs_f IN gt_spfli\n      GROUP BY gs_f-carrid\n      ( gv_carr ) ).",""],
["CL_ABAP_DIFF","abencl_abap_diff.htm","it",0,"호환되는 두 인덱스 테이블을 비교해서, 첫 테이블을 두 번째 테이블로 만들려면 어떤 줄을 넣고·지우고·바꿔야 하는지 알려 줘요.","DATA(lo_diff) = cl_abap_diff=>create( ).\nDATA(gt_result) = lo_diff->diff( target = gt_new\n                                 source = gt_old ).",""],
["CL_ABAP_ITAB_UTILITIES","abencl_abap_itab.htm","it",0,"인터널 테이블 관리용 도우미 메서드 모음이에요. 보조 키 즉시 갱신, BINARY SEARCH 정렬 검사, 인덱스 점검, 여러 테이블 가상 정렬 같은 기능이 있어요.","cl_abap_itab_utilities=>flush_itab_keys( CHANGING itab = gt_flight ).",""],
["인터널 테이블 성능","abenitab_perfo.htm","it",0,"인터널 테이블을 빠르게 쓰는 요령이에요. 테이블 종류와 키를 알맞게 고르고, WHERE 조건이 키로 최적화되게 쓰고, 줄 단위 대신 묶음으로 처리해요.","\" 키로 최적화되는 WHERE (정렬 키의 앞 필드를 = 로)\nLOOP AT gt_sorted INTO DATA(gs_s)\n     WHERE carrid = 'LH' AND connid = '0400'.\nENDLOOP.\n\n\" 보조 키로 읽기\nLOOP AT gt_flight INTO DATA(gs_f) USING KEY sk_date\n     WHERE fldate = gv_date.\nENDLOOP.",""],
["메시 (Mesh)","abenabap_meshes.htm","it",0,"여러 인터널 테이블(노드)을 관계(연관, association)로 묶은 특별한 구조체예요. 외래 키처럼 정의한 관계를 따라가며 줄을 찾을 수 있어서 SELECT 없이 메모리 안에서 데이터를 탐색해요.","TYPES: BEGIN OF MESH ty_mesh,\n         carriers TYPE tt_scarr\n           ASSOCIATION _flights TO flights\n             ON carrid = carrid,\n         flights  TYPE tt_spfli,\n       END OF MESH ty_mesh.\n\nDATA gs_mesh TYPE ty_mesh.\nLOOP AT gs_mesh-carriers\\_flights[ gs_mesh-carriers[ carrid = 'LH' ] ]\n     INTO DATA(gs_conn).\nENDLOOP.",""],
["메시 경로 처리 (LOOP, FOR, INSERT, MODIFY, DELETE mesh_path)","abenmesh_path_usage.htm","it",0,"메시 경로(mesh_path)로 찾은 줄을 반복하고, 넣고, 고치고, 지우는 문장이에요. 일반 인터널 테이블 문장과 모양이 같아요.","LOOP AT gs_mesh-carriers\\_flights[ gs_carrier ] INTO DATA(gs_f).\nENDLOOP.\n\nDELETE gs_mesh-carriers\\_flights[ gs_carrier WHERE connid = '0400' ].",""],
["RTTS (CL_ABAP_TYPEDESCR, 실행 중 타입 정보)","abenrtti.htm","test",0,"실행 중에 변수나 타입의 정보를 알아내고(RTTI), 새 타입을 만들 수 있는(RTTC) 시스템 클래스 묶음이에요. 동적 프로그램, 범용 ALV, 파일 변환 등에서 써요.","DATA(lo_struct) = CAST cl_abap_structdescr(\n  cl_abap_typedescr=>describe_by_data( ls_flight ) ).\n\nLOOP AT lo_struct->components INTO DATA(ls_comp).\n  WRITE / ls_comp-name.\nENDLOOP.",""],
["스트림 (Streaming)","abenstreaming.htm","it",0,"큰 데이터를 한 번에 메모리에 올리지 않고 조금씩 읽고 쓰는 방식이에요. 문자열, 인터널 테이블, DB의 LOB 필드에 쓸 수 있어요.","DATA(lo_reader) = NEW cl_abap_string_c_reader( str = gv_big_text ).\nWHILE lo_reader->data_available( ) = abap_true.\n  DATA(gv_part) = lo_reader->read( 1000 ).\nENDWHILE.\nlo_reader->close( ).",""]
);

Object.assign(DETAIL, {
"LOOP 안에서 테이블 바꾸기": {
  lvl: "기본", pre: [],
  g: [
    ["줄 넣기·지우기", [
      ["지금 줄 뒤에 넣기", "넣은 줄도 다음 반복에서 처리돼요. 계속 넣으면 끝나지 않는 반복이 될 수 있어요.", ""],
      ["지금 줄 뒤를 지우기", "지운 줄은 더 이상 처리되지 않아요.", ""],
      ["지금 줄 앞에 넣기", "넣은 줄 수만큼 다음 반복의 sy-tabix가 커져요.", ""],
      ["지금 줄이나 그 앞을 지우기", "지운 줄 수만큼 다음 반복의 sy-tabix가 작아져요.", "DELETE gt_flight."]
    ], ["한 일", "결과", "예"]],
    ["테이블 전체 바꾸기 (금지)", [
      ["CLEAR, FREE, REFRESH, SORT, DELETE ... WHERE, 테이블 대입", "돌고 있는 테이블 전체를 바꾸는 문장이에요. 하면 안 돼요.", ""],
      ["문법 검사에서 보이는 경우", "클래스 안이거나 보조 키로 도는 LOOP면 문법 오류, 그 밖에는 경고예요.", ""],
      ["실행 중에 알게 되는 경우", "TABLE_FREE_IN_LOOP 실행 오류가 나요. 단, INTO나 TRANSPORTING NO FIELDS로 돌면 오류 없이 예측할 수 없게 끝나요.", ""]
    ], ["경우", "결과", "예"]]
  ],
  n: [
    "인덱스 테이블이나 정렬 키로 돌 때는 표 인덱스 순서로, 해시 테이블이나 해시 키로 돌 때는 넣은 순서로 앞뒤를 판단해요.",
    "조건에 맞는 줄을 지우려면 LOOP 밖에서 DELETE gt_flight WHERE ...를 한 번에 쓰는 편이 안전하고 빨라요."
  ]
},
"FIND IN TABLE": {
  lvl: "심화", pre: [],
  g: [
    ["옵션", [
      ["FIRST OCCURRENCE OF / ALL OCCURRENCES OF", "처음 하나만 / 모두 찾아요. 기본은 FIRST예요.", ""],
      ["pattern", "[SUBSTRING] 글자, 또는 PCRE 정규식이에요. FIND와 같아요.", "FIND PCRE `\\d+` IN TABLE ..."],
      ["FROM lin1 [OFFSET off1] TO lin2 [OFFSET off2]", "찾을 범위를 줄 번호와 위치로 줄여요.", "FROM 2 TO 10"],
      ["IN CHARACTER MODE / IN BYTE MODE", "글자 / 바이트로 찾아요.", ""],
      ["RESPECTING CASE / IGNORING CASE", "대소문자 구분 여부예요.", ""],
      ["MATCH COUNT c", "찾은 횟수예요.", ""]
    ]],
    ["sy-subrc", [
      ["0", "한 번 이상 찾았어요.", ""],
      ["4", "못 찾았어요(빈 테이블 포함).", ""]
    ], ["값", "뜻", "예"]]
  ],
  n: [
    "보조 키가 없는 표준 테이블만 돼요. 줄 타입은 글자형(또는 바이트형)이어야 하고, 글자만 있는 평평한 구조체도 c처럼 써요.",
    "여러 줄에 걸친 글자는 찾지 못해요. 그럴 땐 concat_lines_of( )로 한 문자열로 합친 뒤 찾아요.",
    "고정 길이 줄의 뒤 공백도 검색 대상이에요.",
    "나머지 옵션과 주의는 [[FIND IN TABLE, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abapfind_table_range.htm",
    "abapfind_itab_options.htm"
  ]
},
"REPLACE IN TABLE": {
  lvl: "심화", pre: [],
  g: [
    ["옵션", [
      ["FIRST OCCURRENCE OF / ALL OCCURRENCES OF", "처음 하나만 / 모두 바꿔요.", ""],
      ["pattern ... WITH new", "찾을 글자(또는 PCRE 정규식)와 바꿀 글자예요.", ""],
      ["FROM lin1 [OFFSET off1] TO lin2 [OFFSET off2]", "바꿀 범위를 줄여요. FIND IN TABLE과 같아요.", ""],
      ["VERBATIM", "정규식으로 바꿀 때 new의 $1 같은 특수 문자를 글자 그대로 넣어요.", ""],
      ["RESPECTING CASE / IGNORING CASE", "대소문자 구분 여부예요.", ""],
      ["REPLACEMENT COUNT c", "바꾼 횟수예요.", ""]
    ]],
    ["sy-subrc", [
      ["0", "바꿨고 결과가 줄에 다 들어갔어요.", ""],
      ["2", "바꿨지만 어떤 줄은 길이가 모자라 오른쪽이 잘렸어요.", ""],
      ["4", "찾을 글자가 없었어요.", ""],
      ["8", "pattern이나 new에 해석할 수 없는 2바이트 문자가 있어요.", ""]
    ], ["값", "뜻", "예"]]
  ],
  n: [
    "보조 키가 없는 표준 테이블만 돼요.",
    "줄의 뒤 공백은 검색 대상이지만, new의 뒤 공백은 무시해요.",
    "길이 0인 글자를 ALL OCCURRENCES로 바꾸려 하면 CX_SY_REPLACE_INFINITE_LOOP 예외가 나요.",
    "나머지 옵션과 주의는 [[REPLACE IN TABLE, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abapreplace_table_range.htm",
    "abapreplace_itab_options.htm"
  ]
},
"인터널 테이블 성분·키 이름 지정 (comp, table_line, keyname)": {
  lvl: "심화", pre: [],
  g: [
    ["성분 (comp1 comp2 ...)", [
      ["필드 이름", "줄의 필드를 직접 써요.", "SORT gt_f BY carrid connid."],
      ["필드+off(len)", "글자형 필드의 일부만 써요. off, len은 숫자나 상수만 돼요.", "SORT gt_f BY fldate+0(4)."],
      ["필드-하위필드 / 필드->속성", "하위 구조체의 필드 / 참조가 가리키는 객체의 속성이에요.", ""],
      ["(name)", "필드 이름을 변수로 실행 중에 정해요. 대소문자 구분 없어요. 없는 이름이면 잡을 수 없는 오류예요.", "SORT gt_f BY (gv_col)."],
      ["table_line", "줄 전체를 하나의 성분으로 봐요. 줄 타입이 구조체가 아닐 때 써요.", "READ TABLE gt_num WITH KEY table_line = 5 ..."]
    ], ["모양", "뜻", "예"]],
    ["키 이름 (keyname)", [
      ["보조 키 이름", "TYPES나 DATA에서 정의한 보조 키예요.", "USING KEY sk_date"],
      ["primary_key", "기본 키의 미리 정한 이름이에요.", "USING KEY primary_key"],
      ["기본 키 별명(alias)", "기본 키에 붙인 별명이에요.", ""],
      ["loop_key", "지금 LOOP가 쓰는 키예요. LOOP 안에서만 써요.", "MODIFY gt_f FROM gs_f USING KEY loop_key."],
      ["(name)", "키 이름을 변수로 줘요.", "USING KEY (gv_key)"]
    ], ["모양", "뜻", "예"]]
  ],
  n: [
    "table_line은 예약된 이름이라 구조체 필드 이름으로 쓸 수 없어요.",
    "표준 테이블의 기본 키는 비어 있을 수 있어요. primary_key로 지정할 때 의도와 다르게 동작할 수 있으니 조심해요.",
    "줄 타입을 미리 알 수 없는 범용 테이블은 성분을 (name)처럼 동적으로만 지정할 수 있어요."
  ],
  src: [
    "abenkeyname.htm"
  ]
},
"line_index( )": {
  lvl: "기본", pre: [],
  g: [
    ["결과", [
      ["찾음", "줄 번호예요. 기본 키(또는 정렬 키) 인덱스 기준이에요.", ""],
      ["못 찾음", "0이에요. 예외가 나지 않아요.", ""],
      ["해시 테이블, 해시 키", "찾아도 -1이에요(인덱스가 없어서예요).", ""]
    ], ["경우", "결과", "예"]]
  ],
  n: [
    "테이블 식 안에는 키 조건만 쓸 수 있어요. gt_f[ 3 ] 같은 번호 지정은 안 돼요.",
    "READ TABLE ... TRANSPORTING NO FIELDS 다음 sy-tabix를 보는 것의 짧은 형태예요. 단 못 찾으면 sy-tabix와 달리 항상 0이에요.",
    "번호를 구한 뒤 그 번호로 다시 읽는 것은 두 번 찾는 셈이에요. 줄이 필요하면 테이블 식으로 바로 읽어요.",
    "있는지만 볼 때는 line_exists( )가 더 분명해요. 해시 테이블은 결과가 -1이라 > 0 검사로는 안 돼요."
  ]
},
"FOR GROUPS ... OF, FOR ... IN GROUP": {
  lvl: "심화", pre: ["LOOP AT ... GROUP BY", "LOOP AT GROUP"],
  g: [
    ["FOR GROUPS ... OF", [
      ["FOR GROUPS [grp] OF wa IN itab", "itab의 줄을 그룹으로 묶어 그룹마다 반복해요.", ""],
      ["GROUP BY 그룹키", "묶을 기준이에요. LOOP AT ... GROUP BY와 같아요.", "GROUP BY gs_f-carrid"],
      ["grp를 쓸 때(그룹 키 바인딩)", "그룹 키가 grp에 들어가요.", ""],
      ["grp를 안 쓸 때(대표 바인딩)", "각 그룹의 첫 줄이 wa에 들어가요.", ""],
      ["ASCENDING | DESCENDING [AS TEXT]", "그룹 순서를 정렬해요.", ""],
      ["WITHOUT MEMBERS", "그룹 안의 줄은 필요 없을 때 써요. grp를 쓸 때만 돼요.", ""]
    ], ["모양", "뜻", "예"]],
    ["FOR ... IN GROUP", [
      ["FOR wa2 IN GROUP grp", "그 그룹에 속한 줄을 돌아요.", "( LINES OF VALUE #( FOR m IN GROUP grp ( m ) ) )"],
      ["FOR GROUPS OF wa2 IN GROUP grp GROUP BY ...", "그룹 안을 다시 작은 그룹으로 묶어요.", ""]
    ], ["모양", "뜻", "예"]]
  ],
  n: [
    "그룹 키를 결과로 쓸 때는 결과 타입을 미리 선언해 둬야 해요. LOOP AT처럼 인라인으로 타입을 끌어낼 수 없어요.",
    "NEW 연산자에서는 FOR GROUPS ... OF를 쓸 수 없어요.",
    "문장으로 쓰는 [[LOOP AT ... GROUP BY]], [[LOOP AT GROUP]]과 같은 원리예요.",
    "나머지 옵션과 주의는 [[FOR GROUPS ... OF, FOR ... IN GROUP, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenfor_in_group.htm",
    "abenfor_cond.htm"
  ]
},
"CL_ABAP_DIFF": {
  lvl: "심화", pre: [],
  g: [
    ["메서드", [
      ["CREATE( [casing_mode] [leading_spaces_mode] [trailing_spaces_mode] [output_mode] )", "비교 객체를 만들어요. 대소문자·앞 공백·뒤 공백을 볼지, 결과를 넣기/지우기로만 줄지 고치기까지 줄지 정해요.", ""],
      ["DIFF( ... )", "두 테이블을 비교해서 바꾸는 방법을 인터널 테이블로 돌려줘요.", ""],
      ["DIFF_WITH_LINE_REF( ... )", "DIFF와 같지만 원래 줄을 가리키는 참조도 함께 줘요.", ""]
    ], ["메서드", "하는 일", "예"]]
  ],
  n: [
    "호환되는 인덱스 테이블(표준, 정렬)끼리만 비교해요."
  ],
  chk: [
    "CREATE의 두 번째 파라미터 이름은 원문 목록에서 CASING_MODE가 두 번 적혀 있어요. 앞 공백 처리 파라미터의 정확한 이름은 클래스 문서에서 확인해요. DIFF의 파라미터 이름(target, source)도 예시예요."
  ],
  src: [
    "abenitab_system_classes.htm"
  ]
},
"CL_ABAP_ITAB_UTILITIES": {
  lvl: "심화", pre: [],
  g: [
    ["메서드", [
      ["FLUSH_ITAB_KEY / FLUSH_ITAB_KEYS", "보조 키 하나 / 전부를 지금 바로 갱신해요. 안 하면 필요할 때 늦게 갱신돼요.", ""],
      ["READ_BINARY_SEARCH_CHECK", "BINARY SEARCH 전에 테이블이 정렬됐는지 검사를 켜요(테스트용). 정렬이 안 돼 있으면 ITAB_ILLEGAL_ORDER 실행 오류예요.", ""],
      ["HAS_COLLECT_HASH_ADMIN", "표준 테이블에 COLLECT용 임시 해시 관리가 있는지 알려 줘요.", ""],
      ["INDEX_HEALTH_CHECK", "기본·보조 인덱스가 일관된지 검사해요.", ""],
      ["VIRTUAL_SORT", "줄 수가 같은 여러 테이블을 하나로 합친 것처럼 정렬해서 줄 번호 배열을 돌려줘요.", ""]
    ], ["메서드", "하는 일", "예"]]
  ],
  n: [

  ]
},
"인터널 테이블 성능": {
  lvl: "심화", pre: [],
  g: [
    ["요령", [
      ["테이블 공유", "같은 타입 테이블끼리 대입하면 실제 복사는 한쪽을 바꿀 때까지 미뤄요. 대입 자체는 빨라요.", ""],
      ["INITIAL SIZE", "보통은 쓰지 않아요. 줄 수를 미리 알고, 줄이 몇 개 안 되는 중첩 테이블일 때만 의미가 있어요.", ""],
      ["APPEND > INSERT", "표준 테이블을 채울 때 APPEND는 인덱스 관리 비용이 없어요. 중간에 INSERT하면 비용이 들어요.", ""],
      ["묶음 처리", "INSERT, APPEND, DELETE의 LINES OF ... FROM ... TO로 여러 줄을 한 번에 처리해요.", "APPEND LINES OF gt_new TO gt_all."],
      ["TRANSPORTING", "READ TABLE, LOOP, MODIFY에서 필요한 필드만 옮겨요.", ""],
      ["보조 키", "한 번 채우고 거의 안 바꾸는 큰 테이블에 써요. 관리 비용이 들어서 아껴 써요.", ""]
    ], ["요령", "설명", "예"]],
    ["WHERE 조건 최적화", [
      ["최적화되는 경우", "정렬 테이블의 기본 키, 해시 테이블의 기본 키, USING KEY로 지정한 보조 키로 LOOP AT, DELETE, MODIFY ... WHERE를 할 때예요.", ""],
      ["해시 키", "키 필드 전부를 = 로 비교하고 AND로 이어야 해요.", ""],
      ["정렬 키", "키의 앞쪽 필드부터 빈틈없이 = 로 비교하고 AND로 이어야 해요.", ""],
      ["타입", "비교 값의 타입이 키 필드와 호환되어야 해요. 다르면 최적화되지 않을 수 있어요.", ""],
      ["표준 테이블 + 기본 키", "항상 처음부터 끝까지 모두 훑어요.", ""],
      ["보조 키인데 최적화가 안 되면", "문법 오류나 경고, 또는 예외가 나요. 보조 키 접근은 반드시 최적화돼야 해요.", ""]
    ], ["조건", "설명", "예"]]
  ],
  n: [
    "인덱스 테이블에서 앞쪽에 줄을 넣거나 지우면 뒤에 남은 줄 수에 비례해서 시간이 들어요. 아주 큰 테이블에서는 눈에 띄게 느려져요.",
    "USING KEY를 써 보면 WHERE 조건이 최적화되는지 문법 검사로 확인할 수 있어요.",
    "나머지 옵션과 주의는 [[인터널 테이블 성능, 세부]]에 모아 뒀어요."
  ],
  src: [
    "abenitab_where_optimization.htm",
    "abenitab_initial_mem_req.htm",
    "abenitab_key_secondary_usage.htm"
  ]
},
"메시 (Mesh)": {
  lvl: "심화", pre: [],
  p: ["메시 타입은 TYPES BEGIN OF MESH ... END OF MESH로 정의해요. 성분(노드)은 구조체 줄을 가진 인터널 테이블이거나 그런 테이블을 가리키는 참조예요. 노드에 ASSOCIATION ... TO ... ON으로 다른 노드와의 관계를 정해요.", "관계는 외래 키와 비슷해요. 시작 노드가 체크 테이블, 대상 노드가 외래 키 테이블인 셈이에요. 관계를 따라가는 식을 '메시 경로(mesh path)'라고 해요.", "메시 경로는 '루트 노드 → \\_관계[ 시작 줄 ] → \\_관계[ ] ...' 모양이에요. 결과는 마지막 노드의 줄 묶음이에요."],
  g: [
    ["정의", [
      ["TYPES BEGIN OF MESH m.", "메시 타입 정의를 시작해요.", ""],
      ["노드 TYPE 테이블타입 [ASSOCIATION _a TO 노드2 ON 필드2 = 필드1 [AND ...]]", "노드와 그 노드에서 나가는 관계예요. 관계 이름은 _로 시작하고, 보통 _to_대상 모양으로 지어요.", ""],
      ["TYPES END OF MESH m.", "정의를 끝내요.", ""]
    ], ["모양", "뜻", "예"]],
    ["메시 경로", [
      ["m-노드\\_a[ 시작줄 ]", "정방향 관계예요. 시작줄은 보통 테이블 식으로 루트 노드의 한 줄을 줘요.", "gs_mesh-carriers\\_flights[ gs_carrier ]"],
      ["...\\_a[ ... ]\\_b[ ]", "관계를 이어서 따라가요(경로 확장).", ""],
      ["m-노드2\\^_a~노드1[ 시작줄 ]", "역방향 관계예요. 대상에서 시작 노드로 거꾸로 가요. 시작 노드 이름을 ~ 뒤에 꼭 써요.", ""],
      ["[ ... WHERE 조건 ] / [ ... USING KEY k ]", "추가 조건이나 쓸 키를 정해요.", ""],
      ["\\_a+ / \\_a*", "자기 자신을 가리키는 관계를 여러 단계로 따라가요.", ""]
    ], ["모양", "뜻", "예"]]
  ],
  n: [
    "메시 노드는 보통 구조체 성분처럼 m-노드로 써요. 경로를 쓰지 않으면 그냥 인터널 테이블이에요.",
    "메시 경로는 메시 밖으로 나갈 수 없어요. 모든 노드는 같은 메시에 있어야 해요.",
    "MOVE-CORRESPONDING은 메시를 보통 구조체처럼 다뤄요.",
    "데모 프로그램 DEMO_MESH_PACK에서 쓰는 모습을 볼 수 있어요."
  ],
  src: [
    "abenmesh_pathes.htm",
    "abenmesh_path.htm",
    "abenmesh_path_assoc.htm",
    "abenmesh_path_assoc_cond.htm",
    "abenmesh_path_result.htm",
    "abenconversion_mesh.htm",
    "abenmesh_path_result_init_assoc.htm",
    "abenmesh_path_result_chaining.htm"
  ]
},
"메시 경로 처리 (LOOP, FOR, INSERT, MODIFY, DELETE mesh_path)": {
  lvl: "심화", pre: [],
  g: [
    ["문장", [
      ["메시 경로 식", "경로 결과의 첫 줄을 테이블 식처럼 읽어요.", "gs_mesh-carriers\\_flights[ gs_c ]-connid"],
      ["LOOP AT mesh_path result.", "경로가 찾은 줄을 돌아요. result는 LOOP AT itab과 같아요(INTO, ASSIGNING, REFERENCE INTO).", ""],
      ["FOR ... IN mesh_path", "VALUE, REDUCE 안에서 경로 결과를 돌아요.", ""],
      ["INSERT 줄 INTO TABLE mesh_path.", "경로의 마지막 노드에 줄을 넣어요. ON 조건의 필드는 자동으로 맞춰 채워요.", ""],
      ["MODIFY mesh_path FROM wa ...", "경로가 찾은 줄을 고쳐요.", ""],
      ["DELETE mesh_path.", "경로가 찾은 줄을 지워요.", ""]
    ], ["문장", "하는 일", "예"]]
  ],
  n: [
    "경로를 이어서(경로 확장) LOOP할 때는 마지막 노드에서 줄을 지우거나(해시 키가 아니면) 넣을 수 없고, 사용 중인 키 필드도 바꿀 수 없어요.",
    "여러 경로로 같은 줄이 나와도 한 번만 돌아요.",
    "나머지 옵션과 주의는 [[메시 경로 처리 (LOOP, FOR, INSERT, MODIFY, DELETE mesh_path), 세부]]에 모아 뒀어요."
  ],
  chk: [
    "INSERT와 SET ASSOCIATION이 ON 조건 필드를 채우는 규칙은 원문 abenmesh_insert.htm, abenmesh_set_association.htm에서 자세히 확인해요."
  ],
  src: [
    "abenmesh_path_expression.htm",
    "abenmesh_loop.htm",
    "abenmesh_for.htm",
    "abenmesh_insert.htm",
    "abenmesh_modify.htm",
    "abenmesh_delete.htm",
    "abenmesh_set_association.htm"
  ]
},
"RTTS (CL_ABAP_TYPEDESCR, 실행 중 타입 정보)": {
  g: [
    ["타입 설명 클래스", [
      ["CL_ABAP_TYPEDESCR", "맨 위 클래스예요. DESCRIBE_BY_DATA( 변수 ), DESCRIBE_BY_NAME( '타입이름' ), DESCRIBE_BY_DATA_REF( 참조 ), DESCRIBE_BY_OBJECT_REF( 객체 )로 설명 객체를 받아요.", ""],
      ["CL_ABAP_ELEMDESCR", "기본 타입(i, c, p ...)이에요. 길이, 소수 자리 같은 정보가 있어요.", ""],
      ["CL_ABAP_ENUMDESCR", "열거형 타입이에요.", ""],
      ["CL_ABAP_STRUCTDESCR", "구조체예요. COMPONENTS, GET_COMPONENTS( )로 필드 목록을 받아요.", ""],
      ["CL_ABAP_TABLEDESCR", "테이블 타입이에요. 줄 타입, 테이블 종류, 키 정보가 있어요.", ""],
      ["CL_ABAP_REFDESCR", "참조 타입이에요.", ""],
      ["CL_ABAP_CLASSDESCR / CL_ABAP_INTFDESCR", "클래스 / 인터페이스예요. 속성, 메서드 목록이 있어요.", ""]
    ], ["클래스", "설명하는 것", "예"]],
    ["새 타입 만들기 (RTTC)", [
      ["CL_ABAP_STRUCTDESCR=>CREATE( 성분 목록 )", "실행 중에 구조체 타입을 만들어요.", ""],
      ["CL_ABAP_TABLEDESCR=>CREATE( 줄 타입 )", "실행 중에 테이블 타입을 만들어요.", ""],
      ["CREATE DATA dref TYPE HANDLE 설명객체", "만든 타입으로 변수를 만들어요.", "CREATE DATA lr_tab TYPE HANDLE lo_tab."]
    ], ["모양", "하는 일", "예"]]
  ],
  n: [
    "타입마다 설명 객체는 딱 하나예요. 객체는 설명 클래스의 메서드로만 얻어요(NEW로 못 만들어요).",
    "DESCRIBE_BY_... 결과는 가장 일반적인 CL_ABAP_TYPEDESCR 타입이라, 구조체 정보를 보려면 CAST cl_abap_structdescr( ... )로 다운캐스트해요.",
    "TYPE_KIND 같은 상수 값은 DESCRIBE FIELD ... TYPE가 돌려주는 한 글자 ID와 같아요.",
    "두 타입이 호환되는지 실행 중에 보려면 CL_ABAP_DATADESCR의 APPLIES_TO_DATA를 써요."
  ],
  chk: ["CL_ABAP_STRUCTDESCR=>CREATE, CL_ABAP_TABLEDESCR=>CREATE의 파라미터는 클래스 문서에서 확인해요(원문 RTTS 개요에는 목록만 있어요)."]
},
"스트림 (Streaming)": {
  lvl: "심화", pre: [],
  g: [
    ["클래스 이름 규칙", [
      ["CL_ABAP_ + 자원 + _ + 종류 + _ + 방향", "자원: STRING, ITAB, DB(LOB). 종류: C(글자), X(바이트). 방향: READER, WRITER예요.", "CL_ABAP_STRING_C_READER, CL_ABAP_ITAB_X_WRITER"],
      ["CL_ABAP_MEMORY_C_READER 등", "데이터 객체 스트림의 추상 상위 클래스예요.", ""]
    ], ["규칙", "뜻", "예"]],
    ["메서드", [
      ["DATA_AVAILABLE( )", "(읽기) 아직 읽을 데이터가 있으면 X예요.", ""],
      ["READ( n )", "(읽기) n바이트 또는 n글자를 읽어요.", ""],
      ["SKIP( n )", "(읽기) n만큼 건너뛰어요.", ""],
      ["IS_X_READER( )", "(읽기) 바이트 스트림이면 X예요.", ""],
      ["WRITE( 데이터 )", "(쓰기) 데이터를 써요.", ""],
      ["CLOSE( ) / IS_CLOSED( )", "스트림을 닫아요 / 닫혔는지 알려 줘요.", ""]
    ], ["메서드", "하는 일", "예"]]
  ],
  n: [
    "인터페이스 IF_ABAP_READER, IF_ABAP_WRITER, IF_ABAP_CLOSE_RESOURCE로 종류에 상관없이 같은 방식으로 다룰 수 있어요.",
    "클래스들은 패키지 SABP_STREAMS_AND_LOCATORS에 있어요.",
    "DB의 큰 필드(LOB)를 SELECT할 때 스트림을 쓰는 방법은 ABAP SQL 쪽(묶음 4)에서 다뤄요."
  ],
  chk: [
    "READ의 파라미터 이름과 CL_ABAP_STRING_C_READER 생성자 파라미터(str)는 클래스 문서에서 확인해요."
  ],
  src: [
    "abenstreaming_classes_interfaces.htm",
    "abendata_objects_streams.htm",
    "abenstring_streams.htm",
    "abenitab_streams.htm"
  ]
}
});
