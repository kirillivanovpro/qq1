@echo off
chcp 65001 >nul
echo.
echo 🚀 QQ Agent — Быстрый запуск
echo.

IF NOT EXIST node_modules (
    echo 📦 Установка зависимостей...
    call npm install
    IF ERRORLEVEL 1 (
        echo ❌ Ошибка установки. Убедись, что Node.js установлен.
        pause
        exit /b 1
    )
)

echo.
echo ⚡ Запускаю приложение...
echo    Логин для демо: demo@qq.com / demo123
echo.
call npx expo start
pause
