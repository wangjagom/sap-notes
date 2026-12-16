// ===== 묶음 28: 하위 항목 (본 항목이 길어져서 나눈 내용) =====
D.push(
["데이터베이스 프로시저 프록시 (옛, SAP HANA XSC), 세부","abendatabase_procedure_proxy.htm","call",1,"데이터베이스 프로시저 프록시 (옛, SAP HANA XSC)의 나머지 옵션과 주의를 모아 둬요.","",""],
["COMMUNICATION, cpic_options, 세부","abapcommunication_options.htm","ext",1,"COMMUNICATION, cpic_options의 나머지 옵션과 주의를 모아 둬요.","",""],
["옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors), 세부","abensystem-exceptions.htm","exc",1,"옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors)의 나머지 옵션과 주의를 모아 둬요.","",""],
["옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors), 세부 2","abensystem-exceptions.htm","exc",1,"옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors)의 나머지 옵션과 주의를 모아 둬요.","",""],
["옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors), 세부 3","abensystem-exceptions.htm","exc",1,"옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors)의 나머지 옵션과 주의를 모아 둬요.","",""],
["옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors), 세부 4","abensystem-exceptions.htm","exc",1,"옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors)의 나머지 옵션과 주의를 모아 둬요.","",""]
);
Object.assign(DETAIL, {
"데이터베이스 프로시저 프록시 (옛, SAP HANA XSC), 세부": {
  lvl: "심화", pre: ["데이터베이스 프로시저 프록시 (옛, SAP HANA XSC)"],
  g: [
    ["기본 타입 대응 (HANA → DDIC) (이어서)", [
      ["VARBINARY", "바이트열", "RAW"],
      ["BLOB", "바이트열", "RAWSTRING"],
      ["NCLOB", "유니코드 문자열", "STRING"]
    ], ["HANA 타입", "뜻", "DDIC 타입"]],
    ["주의 더 보기", [
      ["주의 1", "XSC 프로시저에는 프록시를 만들 수 있고 XSA 프로시저에는 못 만들어요. SAP HANA Cloud에서도 못 써요. SAP Note 3116165를 참고해요.", ""]
    ]]
  ]
},
"COMMUNICATION, cpic_options, 세부": {
  lvl: "심화", pre: ["COMMUNICATION, cpic_options"],
  g: [
    ["RETURNCODE 값 (RSCPICDF의 이름) (이어서)", [
      ["9", "cm_tpn_not_recognized", ""],
      ["10", "cm_tp_not_available_no_retry", ""],
      ["11", "cm_tp_not_available_retry", ""],
      ["12", "cm_deallocated_abend", ""],
      ["13", "cm_deallocated_normal", ""],
      ["14", "cm_parameter_error", ""]
    ], ["rc", "RSCPICDF의 이름", "비고"]],
    ["RETURNCODE 값 (RSCPICDF의 이름) (이어서)", [
      ["15", "cm_product_specific_error", ""],
      ["16", "cm_program_error_no_trunc", ""],
      ["18", "cm_program_error_no_trunc (원문 표에 16과 같은 이름으로 적혀 있어요)", ""],
      ["19", "cm_program_error_trunc", ""],
      ["26", "cm_resource_failure_no_retry", ""],
      ["27", "cm_resource_failure_retry", ""]
    ], ["rc", "RSCPICDF의 이름", "비고"]],
    ["RETURNCODE 값 (RSCPICDF의 이름) (이어서)", [
      ["28", "cm_unsuccessful", ""]
    ], ["rc", "RSCPICDF의 이름", "비고"]]
  ]
},
"옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors), 세부": {
  lvl: "심화", pre: ["옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors)"],
  g: [
    ["오류 이름 → 대응 예외 클래스", [
      ["CX_SY_ARITHMETIC_OVERFLOW", "ADDF_INT_OVERFLOW, BCD_OVERFLOW, COMPUTE_BCD_OVERFLOW, COMPUTE_COSH_OVERFLOW, COMPUTE_EXP_RANGE, COMPUTE_FLOAT_DIV_OVERFLOW, COMPUTE_FLOAT_MINUS_OVERFLOW, COMPUTE_FLOAT_PLUS_OVERFLOW, COMPUTE_FLOAT_TIMES_OVERFLOW, COMPUTE_INT_ABS_OVERFLOW, COMPUTE_INT_DIV_OVERFLOW, COMPUTE_INT_MINUS_OVERFLOW, COMPUTE_INT_PLUS_OVERFLOW, COMPUTE_INT_TIMES_OVERFLOW, COMPUTE_MATH_OVERFLOW, COMPUTE_LOG10_ERROR, COMPUTE_LOG_ERROR, COMPUTE_POW_RANGE, COMPUTE_SINH_OVERFLOW", "COMPUTE_LOG_ERROR, COMPUTE_LOG10_ERROR는 CX_SY_ARG_OUT_OF_DOMAIN으로도 잡혀요"],
      ["CX_SY_ASSIGN_CAST_ILLEGAL_CAST", "ASSIGN_CASTING_ILLEGAL_CAST", ""],
      ["CX_SY_ASSIGN_CAST_UNKNOWN_TYPE", "ASSIGN_CASTING_UNKNOWN_TYPE", ""],
      ["CX_SY_ASSIGN_OUT_OF_RANGE", "ASSIGN_FIELD_NOT_IN_RANGE", ""],
      ["CX_SY_CONVERSION_OVERFLOW", "BCD_FIELD_OVERFLOW, CONVT_OVERFLOW", ""],
      ["CX_SY_ZERODIVIDE", "BCD_ZERODIVIDE, COMPUTE_FLOAT_ZERODIVIDE, COMPUTE_INT_ZERODIVIDE", ""]
    ], ["예외 클래스", "잡을 수 있는 런타임 오류 이름", "비고"]],
    ["예외 그룹과 연결된 키워드 (이어서)", [
      ["FILE_ACCESS_ERRORS (CX_SY_FILE_ACCESS_ERROR)", "파일 접근 오류예요.", "CLOSE DATASET, DELETE DATASET, EXPORT ... TO DATASET, OPEN DATASET, READ DATASET, TRANSFER"],
      ["IMPORT_MISMATCH_ERRORS", "IMPORT할 때 데이터 클러스터와 대상 타입이 안 맞는 오류예요(CX_SY_IMPORT_MISMATCH_ERROR).", "IMPORT"],
      ["LOCALIZATION_ERRORS", "텍스트 환경 설정 오류예요(CX_SY_LOCALIZATION_ERROR).", "SET LOCALE"],
      ["REMOTE_CALL_ERRORS (CX_SY_REMOTE_CALL_ERROR)", "원격 메서드 호출 오류예요(CX_SY_RMC_*).", "CALL METHOD"],
      ["그룹에 속하지 않는 오류", "ASSIGN_CASTING_ILLEGAL_CAST, ASSIGN_CASTING_UNKNOWN_TYPE, ASSIGN_FIELD_NOT_IN_RANGE, DATASET_OFFSET_TOO_LARGE, DYN_CALL_METH_NOT_IMPLEMENTED, EXPORT_BUFFER_NO_MEMORY, GENERATE_SUBPOOL_DIR_FULL, MOVE_CAST_ERROR, PERFORM_PROGRAM_NAME_TOO_LONG, REPLACE_INFINITE_LOOP", "그룹 이름으로 잡을 수 없고 오류 이름이나 예외 클래스로 잡아요"]
    ], ["예외 그룹", "설명", "연결된 키워드"]]
  ],
  n: [
    "이어지는 내용은 [[옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors), 세부 2]]에 있어요."
  ]
},
"옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors), 세부 2": {
  lvl: "심화", pre: ["옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors)"],
  g: [
    ["오류 이름 → 대응 예외 클래스 (이어서)", [
      ["CX_SY_ARG_OUT_OF_DOMAIN", "COMPUTE_ACOS_DOMAIN, COMPUTE_ASIN_DOMAIN, COMPUTE_ATAN_DOMAIN, COMPUTE_COS_DOMAIN, COMPUTE_COSH_DOMAIN, COMPUTE_EXP_DOMAIN, COMPUTE_MATH_DOMAIN, COMPUTE_LOG10_ERROR, COMPUTE_LOG_ERROR, COMPUTE_POW_DOMAIN, COMPUTE_SIN_DOMAIN, COMPUTE_SINH_DOMAIN, COMPUTE_SQRT_DOMAIN, COMPUTE_TAN_DOMAIN, COMPUTE_TANH_DOMAIN", "LOG_ERROR, LOG10_ERROR 포함(CX_SY_ARITHMETIC_OVERFLOW와 둘 다)"],
      ["CX_SY_PRECISION_LOSS", "COMPUTE_COS_LOSS, COMPUTE_MATH_LOSS, COMPUTE_SIN_LOSS, COMPUTE_TAN_LOSS", ""],
      ["CX_SY_IMPORT_MISMATCH_ERROR", "CONNE_IMPORT_WRONG_COMP_DECS, CONNE_IMPORT_WRONG_COMP_LENG, CONNE_IMPORT_WRONG_COMP_TYPE, CONNE_IMPORT_WRONG_FIELD_DECS, CONNE_IMPORT_WRONG_FIELD_LENG, CONNE_IMPORT_WRONG_FIELD_TYPE, CONNE_IMPORT_WRONG_OBJECT_TYPE, CONNE_IMPORT_WRONG_STRUCTURE, IMPORT_ALIGNMENT_MISMATCH, IMPORT_WRONG_END_POS", ""],
      ["CX_SY_CONVERSION_CODEPAGE", "CONVT_CODEPAGE", ""],
      ["CX_SY_CODEPAGE_CONVERTER_INIT", "CONVT_CODEPAGE_INIT", ""],
      ["CX_SY_CONVERSION_NO_NUMBER", "CONVT_NO_NUMBER", ""]
    ], ["예외 클래스", "잡을 수 있는 런타임 오류 이름", "비고"]],
    ["오류 이름 → 대응 예외 클래스 (이어서)", [
      ["CX_SY_CREATE_DATA_ERROR", "CREATE_DATA_ILLEGAL_DECIMALS, CREATE_DATA_ILLEGAL_INIT_SIZE, CREATE_DATA_ILLEGAL_LENGTH, CREATE_DATA_LEN_NOT_ALLOWED, CREATE_DATA_NOT_ALLOWED_TYPE, CREATE_DATA_UNKNOWN_TYPE", ""],
      ["CX_SY_CREATE_OBJECT_ERROR", "CREATE_OBJECT_CLASS_ABSTRACT, CREATE_OBJECT_CLASS_NOT_FOUND, CREATE_OBJECT_CREATE_PRIVATE, CREATE_OBJECT_CREATE_PROTECTED", ""],
      ["CX_SY_RANGE_OUT_OF_BOUNDS", "DATA_LENGTH_NEGATIVE, DATA_LENGTH_0, DATA_LENGTH_TOO_LARGE, DATA_OFFSET_NEGATIVE, DATA_OFFSET_LENGTH_TOO_LARGE, DATA_OFFSET_TOO_LARGE, REFI_WRONG_SECTION, STRING_LENGTH_NEGATIVE, STRING_LENGTH_TOO_LARGE, STRING_OFFSET_NEGATIVE, STRING_OFFSET_TOO_LARGE, STRING_OFFSET_LENGTH_TOO_LARGE", "부분 문자열 접근(오프셋/길이)과 문자열 접근 오류"],
      ["CX_SY_OFFSET_NOT_ALLOWED", "DATA_OFFSET_LENGTH_NOT_ALLOWED", "부분 접근을 쓸 수 없는 타입"],
      ["CX_SY_FILE_CLOSE", "DATASET_CANT_CLOSE", ""],
      ["CX_SY_FILE_OPEN", "DATASET_CANT_OPEN, EXPORT_DATASET_CANNOT_OPEN", ""]
    ], ["예외 클래스", "잡을 수 있는 런타임 오류 이름", "비고"]]
  ],
  n: [
    "이어지는 내용은 [[옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors), 세부 3]]에 있어요."
  ]
},
"옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors), 세부 3": {
  lvl: "심화", pre: ["옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors)"],
  g: [
    ["오류 이름 → 대응 예외 클래스 (이어서)", [
      ["CX_SY_PIPES_NOT_SUPPORTED", "DATASET_NO_PIPE", ""],
      ["CX_SY_FILE_POSITION", "DATASET_NO_POSITION, DATASET_OFFSET_TOO_LARGE, DATASET_SEEK_ERROR", ""],
      ["CX_SY_FILE_OPEN_MODE", "DATASET_NOT_OPEN, DATASET_READ_ONLY", ""],
      ["CX_SY_PIPE_REOPEN", "DATASET_PIPE_CLOSED", ""],
      ["CX_SY_FILE_IO", "DATASET_READ_ERROR, DATASET_WRITE_ERROR, EXPORT_DATASET_WRITE_ERROR", ""],
      ["CX_SY_TOO_MANY_FILES", "DATASET_TOO_MANY_FILES", ""]
    ], ["예외 클래스", "잡을 수 있는 런타임 오류 이름", "비고"]],
    ["오류 이름 → 대응 예외 클래스 (이어서)", [
      ["CX_SY_DYN_CALL_ILLEGAL_METHOD", "DYN_CALL_METH_CLASSCONSTRUCTOR, DYN_CALL_METH_CONSTRUCTOR, DYN_CALL_METH_NOT_FOUND, DYN_CALL_METH_NOT_IMPLEMENTED, DYN_CALL_METH_NO_CLASS_METHOD, DYN_CALL_METH_PRIVATE, DYN_CALL_METH_PROTECTED", ""],
      ["CX_SY_DYN_CALL_ILLEGAL_CLASS", "DYN_CALL_METH_CLASS_ABSTRACT, DYN_CALL_METH_CLASS_NOT_FOUND", ""],
      ["CX_SY_DYN_CALL_EXCP_NOT_FOUND", "DYN_CALL_METH_EXCP_NOT_FOUND", ""],
      ["CX_SY_DYN_CALL_ILLEGAL_TYPE", "DYN_CALL_METH_PARAM_KIND, DYN_CALL_METH_PARAM_LITL_MOVE, DYN_CALL_METH_PARAM_TAB_TYPE, DYN_CALL_METH_PARAM_TYPE", ""],
      ["CX_SY_DYN_CALL_PARAM_MISSING", "DYN_CALL_METH_PARAM_MISSING, DYN_CALL_METH_PARREF_INITIAL", ""],
      ["CX_SY_DYN_CALL_PARAM_NOT_FOUND", "DYN_CALL_METH_PARAM_NOT_FOUND", ""]
    ], ["예외 클래스", "잡을 수 있는 런타임 오류 이름", "비고"]],
    ["오류 이름 → 대응 예외 클래스 (이어서)", [
      ["CX_SY_REF_IS_INITIAL", "DYN_CALL_METH_REF_IS_INITIAL", ""],
      ["CX_SY_EXPORT_BUFFER_NO_MEMORY", "EXPORT_BUFFER_NO_MEMORY", ""],
      ["CX_SY_GENERATE_SUBPOOL_FULL", "GENERATE_SUBPOOL_DIR_FULL", ""],
      ["CX_SY_MOVE_CAST_ERROR", "MOVE_CAST_ERROR", ""],
      ["CX_SY_FILE_AUTHORITY", "OPEN_DATASET_NO_AUTHORITY, OPEN_PIPE_NO_AUTHORITY", ""],
      ["CX_SY_PROGRAM_NOT_FOUND", "PERFORM_PROGRAM_NAME_TOO_LONG", ""]
    ], ["예외 클래스", "잡을 수 있는 런타임 오류 이름", "비고"]]
  ],
  n: [
    "이어지는 내용은 [[옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors), 세부 4]]에 있어요."
  ]
},
"옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors), 세부 4": {
  lvl: "심화", pre: ["옛 잡을 수 있는 런타임 오류 (Catchable Runtime Errors)"],
  g: [
    ["오류 이름 → 대응 예외 클래스 (이어서)", [
      ["CX_SY_REPLACE_INFINITE_LOOP", "REPLACE_INFINITE_LOOP", ""],
      ["CX_SY_RMC_COMM_FAILURE", "RMC_COMMUNICATION_FAILURE", ""],
      ["CX_SY_RMC_INVALID_STATUS", "RMC_INVALID_STATUS", ""],
      ["CX_SY_RMC_SYSTEM_FAILURE", "RMC_SYSTEM_FAILURE", ""],
      ["CX_SY_LOCALIZATION_ERROR", "TEXTENV_CODEPAGE_NOT_ALLOWED, TEXTENV_INVALID, TEXTENV_KEY_INVALID", ""]
    ], ["예외 클래스", "잡을 수 있는 런타임 오류 이름", "비고"]]
  ]
}
});
