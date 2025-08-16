# BiznezBot Backend

Платформа для создания Telegram ботов без программирования через готовые шаблоны и веб-интерфейс.

## 🏗️ Архитектура

### Модульная структура

```
src/
├── modules/
│   ├── auth/           # Авторизация через Telegram
│   ├── bot/            # Управление ботами
│   ├── template/       # Шаблоны ботов
│   ├── bot-instance/   # Запуск/остановка ботов
│   ├── order/          # Управление заказами
│   ├── product/        # Управление продуктами
│   ├── message/        # Управление сообщениями
│   └── telegram/       # Telegram API интеграция
├── core/               # Основные утилиты
├── shared/             # Общие типы и утилиты
└── server.ts           # Точка входа
```

## 🔄 Полный цикл работы пользователя

1. **Авторизация** → Telegram Login Widget
2. **Личный кабинет** → "Мои боты" + "Каталог шаблонов"
3. **Выбор шаблона** → Покупка/активация (магазин, записи, поддержка)
4. **BotFather интеграция** → Создание бота + получение токена
5. **Настройка бота** → Ввод токена в платформу
6. **Редактирование контента** → Веб-интерфейс для изменения текстов, товаров, кнопок
7. **Работа бота** → Backend управляет ботом через Telegram API

## 📊 База данных (PostgreSQL)

### Основные таблицы

- **Users** - Пользователи платформы
- **Templates** - Шаблоны ботов
- **Bots** - Созданные боты пользователей
- **Messages** - Сообщения ботов
- **Products** - Товары/услуги
- **Orders** - Заказы
- **Buttons** - Кнопки интерфейса
- **BotStats** - Статистика ботов

## 🚀 API Endpoints

### Авторизация

- `POST /api/auth/telegram` - Авторизация через Telegram
- `POST /api/auth/refresh` - Обновление токена

### Боты

- `GET /api/bot` - Получить ботов пользователя
- `POST /api/bot` - Создать нового бота
- `PUT /api/bot/:id` - Обновить бота
- `POST /api/bot/:id/connect` - Подключить токен

### Шаблоны

- `GET /api/templates` - Получить все шаблоны
- `GET /api/templates/popular` - Популярные шаблоны
- `POST /api/templates/:id/activate` - Активировать шаблон

### Управление инстансами

- `POST /api/bot-instance/:botId/start` - Запустить бота
- `POST /api/bot-instance/:botId/stop` - Остановить бота
- `GET /api/bot-instance/:botId/status` - Статус бота

### Заказы

- `GET /api/orders` - Заказы пользователя
- `GET /api/orders/bot/:botId` - Заказы конкретного бота
- `POST /api/orders` - Создать заказ (из Telegram)
- `PUT /api/orders/:id/status` - Обновить статус заказа

### Продукты

- `GET /api/products/bot/:botId` - Продукты бота
- `POST /api/products/bot/:botId` - Создать продукт
- `PUT /api/products/:id` - Обновить продукт
- `DELETE /api/products/:id` - Удалить продукт

### Сообщения

- `GET /api/messages/bot/:botId` - Сообщения бота
- `POST /api/messages/bot/:botId` - Создать сообщение
- `PUT /api/messages/:id` - Обновить сообщение

### Webhook

- `POST /api/webhook` - Общий webhook
- `POST /api/webhook/:botId` - Webhook для конкретного бота

## 🔧 Технологии

- **Node.js** + **Express.js**
- **TypeScript**
- **PostgreSQL** + **Prisma ORM**
- **Telegram Bot API**
- **JWT** для авторизации

## 🚀 Запуск

1. Установить зависимости:

```bash
npm install
```

2. Настроить переменные окружения:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/biznezbot"
JWT_SECRET="your-jwt-secret"
ENCRYPTION_KEY="your-32-character-secret-key-here"
TELEGRAM_BOT_TOKEN="your-bot-token"
BASE_URL="http://localhost:3001"
FRONTEND_URL="http://localhost:3000"
NODE_ENV="development"
```

3. Запустить миграции:

```bash
npx prisma migrate dev
```

4. Запустить сервер:

```bash
npm run dev
```

## 🔐 Безопасность

- Токены Telegram шифруются перед сохранением
- JWT токены для авторизации
- Middleware для проверки прав доступа
- Валидация всех входящих данных

## 📈 Мониторинг

- Логирование всех операций
- Статистика использования ботов
- Мониторинг производительности
- Отслеживание ошибок

## 🔄 Webhook обработка

Система поддерживает два режима работы:

1. **Общий webhook** - все боты используют один endpoint
2. **Индивидуальные webhooks** - каждый бот имеет свой endpoint

Webhook автоматически:

- Валидирует входящие данные
- Находит соответствующий бот
- Обрабатывает сообщения по шаблону
- Отправляет ответы через Telegram API

## 🎯 Шаблоны ботов

### Доступные типы:

- **Магазин** - каталог товаров, корзина, заказы
- **Записи** - бронирование услуг, календарь
- **Поддержка** - тикеты, FAQ, чат
- **Опросы** - создание и проведение опросов
- **Лидогенерация** - сбор контактов

Каждый шаблон включает:

- Готовые сообщения
- Структуру кнопок
- Логику обработки
- Настройки интерфейса

{
"name": "Магазин одежды",
"description": "Готовый шаблон интернет-магазина с корзиной и оплатой",
"category": "shop",
"price": 29.99,
"isActive": true,
"features": {
"payment": ["card", "crypto"],
"delivery": ["pickup", "courier"]
},
"config": {
"messages": {
"greeting": "Добро пожаловать в наш магазин! 👕\nВыберите категорию:",
"cart_empty": "Ваша корзина пуста",
"order_success": "Заказ оформлен! Номер: #{order_id}"
},
"buttons": [
{
"type": "inline",
"text": "🛍️ Каталог",
"action": "show_catalog"
},
{
"type": "inline",
"text": "🛒 Корзина",
"action": "show_cart"
}
],
"product_fields": [
{
"name": "title",
"type": "string",
"required": true
},
{
"name": "price",
"type": "number",
"required": true
}
]
}
}
