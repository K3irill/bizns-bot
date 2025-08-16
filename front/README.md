# BiznezBot Frontend

Фронтенд для платформы создания Telegram ботов без программирования.

## 🏗️ Архитектура

### Технологии

- **Next.js 14** - React фреймворк
- **TypeScript** - Типизация
- **Redux Toolkit** - Управление состоянием
- **RTK Query** - Кэширование и синхронизация данных
- **Styled Components** - Стилизация
- **Axios** - HTTP клиент

### Структура проекта

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Страницы авторизации
│   └── (dashboard)/       # Дашборд пользователя
├── components/            # React компоненты
│   ├── ui/               # UI компоненты
│   ├── modals/           # Модальные окна
│   └── ...
├── hooks/                # Кастомные хуки
├── store/                # Redux store
│   ├── services/         # RTK Query API
│   └── slices/           # Redux slices
├── types/                # TypeScript типы
└── lib/                  # Утилиты и конфигурация
```

## 🔄 Интеграция с бэкендом

### RTK Query API

Все API запросы организованы через RTK Query:

#### Боты (`/store/services/bot/bot.service.ts`)

```typescript
// Получить ботов пользователя
const { data: bots, isLoading } = useGetUserBotsQuery()

// Создать бота
const [createBot, { isLoading }] = useCreateBotMutation()

// Подключить бота
const [connectBot] = useConnectBotMutation()
```

#### Шаблоны (`/store/services/template/template.service.ts`)

```typescript
// Получить все шаблоны
const { data: templates } = useGetTemplatesQuery()

// Активировать шаблон
const [activateTemplate] = useActivateTemplateMutation()
```

#### Продукты (`/store/services/product/product.service.ts`)

```typescript
// Получить продукты бота
const { data: products } = useGetBotProductsQuery(botId)

// Создать продукт
const [createProduct] = useCreateProductMutation()
```

#### Заказы (`/store/services/order/order.service.ts`)

```typescript
// Получить заказы пользователя
const { data: orders } = useGetUserOrdersQuery()

// Обновить статус заказа
const [updateOrderStatus] = useUpdateOrderStatusMutation()
```

#### Сообщения (`/store/services/message/message.service.ts`)

```typescript
// Получить сообщения бота
const { data: messages } = useGetBotMessagesQuery(botId)

// Создать сообщение
const [createMessage] = useCreateMessageMutation()
```

#### Инстансы ботов (`/store/services/botInstance/botInstance.service.ts`)

```typescript
// Запустить бота
const [startBot] = useStartBotMutation()

// Получить статус бота
const { data: status } = useGetBotStatusQuery(botId)
```

### Redux Store

#### App Slice (`/store/slices/appSlice/appSlice.ts`)

Управляет UI состоянием:

- Модальные окна
- Уведомления
- Поиск и фильтры
- Пагинация
- Тема оформления

```typescript
// Открыть модальное окно
dispatch(openModal('createBot'))

// Показать уведомление
dispatch(addNotification({ type: 'success', message: 'Бот создан!' }))

// Установить поисковый запрос
dispatch(setSearchQuery('магазин'))
```

### Кастомные хуки

#### useNotification

```typescript
const { showSuccess, showError, showWarning, showInfo } = useNotification()

showSuccess('Бот успешно создан!')
showError('Ошибка при создании бота')
```

#### useAppSelector / useAppDispatch

Типизированные хуки для работы с Redux:

```typescript
const searchQuery = useAppSelector(state => state.app.searchQuery)
const dispatch = useAppDispatch()
```

## 🎨 UI Компоненты

### Уведомления

```typescript
import { Notification } from '@/components/ui/Notification/Notification'

// Автоматически отображает уведомления из Redux store
```

### Модальные окна

```typescript
import { CreateBotModal } from '@/components/modals/CreateBotModal/CreateBotModal'

// Управляется через Redux
dispatch(openModal('createBot'))
```

## 📱 Страницы

### Дашборд (`/app/(dashboard)/`)

- **Главная** (`/`) - Общая статистика
- **Мои боты** (`/bots`) - Управление ботами
- **Шаблоны** (`/templates`) - Каталог шаблонов
- **Профиль** (`/profile`) - Настройки пользователя

### Авторизация (`/app/(auth)/`)

- **Вход** (`/auth`) - Telegram Login Widget

## 🔧 Настройка

### Переменные окружения

```env
NEXT_PUBLIC_API_URL=http://localhost:4444/api
```

### Запуск

```bash
npm install
npm run dev
```

## 📊 Состояние приложения

### Redux Store Structure

```typescript
{
  user: UserState,           // Данные пользователя
  app: AppState,            // UI состояние
  authApi: AuthApiState,    // RTK Query кэш
  botApi: BotApiState,      // RTK Query кэш
  templateApi: TemplateApiState,
  productApi: ProductApiState,
  orderApi: OrderApiState,
  messageApi: MessageApiState,
  botInstanceApi: BotInstanceApiState,
}
```

### Типы данных

Все типы определены в `/types/`:

- `IBot` - Боты
- `ITemplate` - Шаблоны
- `IProduct` - Продукты
- `IOrder` - Заказы
- `IMessage` - Сообщения
- `IBotInstance` - Инстансы ботов

## 🚀 Функциональность

### Полный цикл работы пользователя

1. **Авторизация** через Telegram Login Widget
2. **Выбор шаблона** из каталога
3. **Создание бота** на основе шаблона
4. **Подключение токена** через BotFather
5. **Редактирование контента** (сообщения, продукты)
6. **Управление ботом** (запуск/остановка)
7. **Мониторинг** (статистика, заказы)

### Основные возможности

- ✅ Создание и управление ботами
- ✅ Выбор из готовых шаблонов
- ✅ Редактирование контента ботов
- ✅ Управление продуктами и заказами
- ✅ Мониторинг статистики
- ✅ Уведомления в реальном времени
- ✅ Адаптивный дизайн

## 🔐 Безопасность

- JWT токены для авторизации
- Автоматическое обновление токенов
- Защищенные маршруты
- Валидация данных на клиенте

## 📈 Производительность

- RTK Query кэширование
- Автоматическая синхронизация данных
- Оптимистичные обновления
- Ленивая загрузка компонентов
