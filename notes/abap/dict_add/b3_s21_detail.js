// ===== 묶음 21: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["DDIC DDL: DEFINE STRUCTURE, 세부","abenddicddl_define_structure.htm","ddic",0,"DDIC DDL: DEFINE STRUCTURE의 나머지 옵션과 주의를 모아 둬요.","",""],
["DDIC: 기술 설정 (Technical Settings), 세부","abenddic_database_tables_techspec.htm","ddic",0,"DDIC: 기술 설정 (Technical Settings)의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"DDIC DDL: DEFINE STRUCTURE, 세부": {
  lvl: "심화", pre: ["DDIC DDL: DEFINE STRUCTURE"],
  g: [
    ["Include와 EXTEND", [
      ["[group :] INCLUDE struct [WITH SUFFIX suf]", "Include Structure 넣기", "addr : include zs_address with suffix _ho;"],
      ["EXTEND comp : value_help foreign_key", "포함된 성분의 Search Help·Foreign Key를 덮어써요. 둘 중 하나는 꼭 있어야 해요", ""]
    ], ["모양", "하는 일", "예"]],
    ["확장 애너테이션 (ext_annos, C0 릴리스용)", [
      ["@AbapCatalog.enhancement.fieldSuffix", "확장 필드에 붙일 3글자 접미사. 고객·파트너 객체는 Y나 Z로 시작", "'ZFL'"],
      ["@AbapCatalog.enhancement.quotaMaximumFields", "고객·파트너가 붙일 수 있는 필드 수(0~1000, 권장 100~560)", "200"],
      ["@AbapCatalog.enhancement.quotaMaximumBytes", "붙일 수 있는 바이트 수(원본 합계 2^19-1 이하, 권장 1,000~56,000)", "10000"],
      ["@AbapCatalog.enhancement.quotaShareCustomer / quotaSharePartner", "고객·파트너 몫(%). 합 100, 지금은 50으로 강제", "50"]
    ], ["애너테이션", "하는 일", "예"]],
    ["성분 (component) (이어서)", [
      ["NOT NULL", "초기값 플래그. 테이블에 포함될 때 의미가 있어요", ""],
      ["WITH VALUE HELP sh WHERE p = struct.comp", "Search Help 연결. 모든 파라미터를 성분에 묶어요", ""],
      ["WITH FOREIGN KEY ...", "Foreign Key(테이블에 포함될 때 의미)", ""]
    ], ["모양", "하는 일", "예"]]
  ]
},
"DDIC: 기술 설정 (Technical Settings), 세부": {
  lvl: "심화", pre: ["DDIC: 기술 설정 (Technical Settings)"],
  g: [
    ["Storage Type (SAP HANA에서만)", [
      ["Column Store", "분석용 데이터, 아주 많은 줄(압축), Full Text Index, HANA 전용 타입", "기본으로 권장"],
      ["Row Store", "한 줄씩 자주 읽고 쓰는 테이블. GTT는 이것만 돼요", ""]
    ], ["값", "언제", "예"]],
    ["Load Unit (SAP HANA)", [
      ["Column Preferred (기본)", "처음 만들 때만 적용. DB 쪽에서 바꿔도 불일치로 보지 않아요", ""],
      ["Page Preferred", "NSE로 디스크 페이지에 두고 필요할 때 읽어요. 크고 덜 쓰는 테이블", ""],
      ["Column / Page Enforced", "DDIC 값이 DB에 강제되고 일관성 검사도 해요", ""],
      ["제한", "Page Loadable은 Row Store, GTT, Data Aging 테이블에 못 써요", ""]
    ], ["값", "뜻", "예"]],
    ["Activation Type", [
      ["00", "SE11에서 활성화. 일반 업무 테이블은 항상 이것", ""],
      ["01, 02, 10", "커널·런타임용 SAP 내부 테이블 전용", ""]
    ], ["값", "뜻", "예"]]
  ]
}
});
