# QQ Agent App

Кросдсорсинговая платформа офлайн-маркетинга для Латвии.

## ⚡ БЫСТРЫЙ СТАРТ (2 минуты)

### Windows:
1. Установи [Node.js](https://nodejs.org) (жми зелёную кнопку LTS)
2. Распакуй `qq-app.zip`
3. **Двойной клик** на `start-demo.bat`
4. Сканируй QR через **Expo Go** (скачай из Play Market)

### Mac/Linux:
```bash
cd qq-app
chmod +x start-demo.sh
./start-demo.sh
```

## 🔑 Демо-логин
- **Email:** `demo@qq.com`
- **Password:** `demo123`

Приложение работает с тестовыми данными — без Supabase!

## 📦 Сборка APK (для Android)
```bash
npm install -g eas-cli
eas login
npx eas build --platform android --profile preview
```

## 🔗 Подключение к реальному серверу (когда будешь готов)
1. Зайди на [supabase.com](https://supabase.com) → создай проект
2. В SQL Editor выполни 3 файла из `supabase/migrations/`
3. Скопируй URL и ключ в файл `.env`:
```
EXPO_PUBLIC_SUPABASE_URL=https://твой-url.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=твой-ключ
```
4. Перезапусти приложение — оно автоматически подключится к реальной базе

## 📱 Экраны
| Экран | Описание |
|-------|----------|
| Map | Карта Даугавпилса с QR-точками |
| Deploy | Размещение стикеров (скан → фото → GPS) |
| Cleaner | Модерация (уборка плохих стикеров) |
| Ranks | Лидерборд с подиумом |
| Shop | Магазин ваучеров и бустов |
| Profile | Профиль, статистика, Smart-ID |

## 🎨 Дизайн
- Тёмная киберпанк-тема
- Фиолетовый (#A020F0) + розовый (#FF6EC7) + золотой (#FFB800)
- Glassmorphism карточки
- Neon glow эффекты
