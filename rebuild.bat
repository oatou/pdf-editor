@echo off
echo =============================================
echo PDF Editor を再ビルドします
echo =============================================
echo.

echo [1/3] 古いビルドを削除中...
rmdir /S /Q release 2>nul
echo 完了
echo.

echo [2/3] プロジェクトをビルド中...
call npm run build
echo.

echo [3/3] Electronアプリをパッケージング中...
call electron-builder
echo.

echo =============================================
echo ビルド完了！
echo release\win-unpacked\PDF Editor.exe
echo または
echo release\PDF Editor 1.0.0.exe
echo で起動できます
echo =============================================
pause
