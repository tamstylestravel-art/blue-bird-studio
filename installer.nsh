!macro customInstall
  DetailPrint "Installing Blue Bird Composer Plugin to Common Files..."
  SetOutPath "$COMMONFILES32\Adobe\CEP\extensions\blue-bird-composer"
  File /r "${PROJECT_DIR}\assets\plugin\*"
  
  WriteRegStr SHCTX "Software\Adobe\CSXS.16" "PlayerDebugMode" "1"
  WriteRegStr SHCTX "Software\Adobe\CSXS.15" "PlayerDebugMode" "1"
  WriteRegStr SHCTX "Software\Adobe\CSXS.14" "PlayerDebugMode" "1"
  WriteRegStr SHCTX "Software\Adobe\CSXS.13" "PlayerDebugMode" "1"
  WriteRegStr SHCTX "Software\Adobe\CSXS.12" "PlayerDebugMode" "1"
  WriteRegStr SHCTX "Software\Adobe\CSXS.11" "PlayerDebugMode" "1"
  WriteRegStr SHCTX "Software\Adobe\CSXS.10" "PlayerDebugMode" "1"
  WriteRegStr SHCTX "Software\Adobe\CSXS.9" "PlayerDebugMode" "1"
  WriteRegStr SHCTX "Software\Adobe\CSXS.8" "PlayerDebugMode" "1"
!macroend

!macro customUnInstall
  RMDir /r "$COMMONFILES32\Adobe\CEP\extensions\blue-bird-composer"
!macroend
