#!/usr/bin/env node
const fs = require('fs');
const readline = require('readline');
const { execSync } = require('child_process');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('\n🚀 QQ Agent — Автоматическая настройка\n');

// Проверка Node.js
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf8' }).trim();
  console.log(`✅ Node.js найден: ${nodeVersion}`);
} catch (e) {
  console.log('❌ Node.js не найден. Скачай с https://nodejs.org');
  process.exit(1);
}

// Проверка npm
try {
  const npmVersion = execSync('npm --version', { encoding: 'utf8' }).trim();
  console.log(`✅ npm найден: ${npmVersion}`);
} catch (e) {
  console.log('❌ npm не найден');
  process.exit(1);
}

console.log('\n📦 Установка зависимостей...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Зависимости установлены');
} catch (e) {
  console.log('❌ Ошибка установки');
  process.exit(1);
}

console.log('\n📋 Давай настроим Supabase...');
console.log('   Если у тебя ещё нет аккаунта — зайди на https://supabase.com');
console.log('   Создай проект и скопируй URL и anon key\n');

rl.question('Введи Supabase URL (https://...): ', (url) => {
  rl.question('Введи Supabase Anon Key: ', (key) => {
    const envContent = `EXPO_PUBLIC_SUPABASE_URL=${url.trim()}
EXPO_PUBLIC_SUPABASE_ANON_KEY=${key.trim()}
`;
    fs.writeFileSync('.env', envContent);
    console.log('✅ .env файл создан');

    console.log('\n🎉 Готово! Запускай приложение:');
    console.log('   npx expo start');
    console.log('\n📱 Сканируй QR через Expo Go на телефоне');
    console.log('\n📦 Для сборки APK:');
    console.log('   npx eas build --platform android --profile preview');

    rl.close();
  });
});
