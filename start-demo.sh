#!/bin/bash
echo ""
echo "🚀 QQ Agent — Быстрый запуск"
echo ""

if [ ! -d "node_modules" ]; then
    echo "📦 Установка зависимостей..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Ошибка установки. Убедись, что Node.js установлен."
        exit 1
    fi
fi

echo ""
echo "⚡ Запускаю приложение..."
echo "   Логин для демо: demo@qq.com / demo123"
echo ""
npx expo start
