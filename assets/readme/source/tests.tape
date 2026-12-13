Output "assets/readme/tests-demo.gif"
Set Shell "powershell"
Set FontSize 18
Set Width 1060
Set Height 480
Set Theme "TokyoNight"
Set Padding 24
Set BorderRadius 12
Set Framerate 24

Hide
Type "cd nutripulse; function prompt { 'PS nutripulse> ' }; cls"
Enter
Sleep 400ms
Show
Type "npm run typecheck; npx vitest run --reporter=tap"
Enter
Wait+Screen@15s /returns a complete typed demo scan/
Sleep 2.5s
