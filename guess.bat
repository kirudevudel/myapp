@echo off
setlocal enabledelayedexpansion
set /a target=%RANDOM% %% 10 + 1
:loop
set /p guess="Guess a number from 1 to 10: "
if %guess% equ %target% (
  echo Correct! Good job!
  exit /b 0
)
if %guess% gtr %target% (
  echo Wrong guess! Too High!
) else (
  echo Wrong guess! Too Low!
)
goto loop
