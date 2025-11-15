# Weather App - Clean Architecture

SPA для перегляду поточної погоди та прогнозу в обраних містах з чистою архітектурою та тестами.

## Структура проекту

```
come_back_test/
├── app/                          # Next.js App Router
│   ├── components/               # React компоненти
│   │   ├── AddCityForm/         # Компонент додавання міста
│   │   │   ├── AddCityForm.tsx
│   │   │   ├── AddCityForm.module.scss
│   │   │   └── index.ts
│   │   ├── CityCard/            # Картка міста
│   │   │   ├── CityCard.tsx
│   │   │   ├── CityCard.module.scss
│   │   │   └── index.ts
│   │   └── CitiesList/           # Список міст
│   │       ├── CitiesList.tsx
│   │       ├── CitiesList.module.scss
│   │       └── index.ts
│   ├── city/[id]/               # Детальна сторінка міста
│   └── page.tsx                 # Головна сторінка
├── hooks/                        # Custom React hooks
│   ├── useAddCity.ts            # Hook для додавання міста
│   ├── useApiTest.ts            # Hook для тестування API
│   └── useWeather.ts            # Hook для завантаження погоди
├── store/                        # Redux store
│   ├── index.ts                 # Store конфігурація
│   ├── weatherApi.ts            # RTK Query API
│   └── weatherSlice.ts           # Redux slice
├── types/                        # TypeScript типи
│   └── weather.ts               # Типи для погоди
├── utils/                        # Утиліти та бізнес-логіка
│   ├── localStorage.ts          # Робота з LocalStorage
│   └── weather.ts               # Утиліти для погоди
└── __tests__/                    # Тести
    ├── components/              # Тести компонентів
    └── utils/                   # Тести утиліт
```

## Технології

- **Next.js 16** - React фреймворк
- **Redux Toolkit** з **RTK Query** - управління станом та API запити
- **TypeScript** - типізація
- **SCSS Modules** - стилізація
- **Jest + Testing Library** - тестування
- **OpenWeatherMap API** - дані про погоду

## Встановлення та запуск

```bash
# Встановити залежності
npm install

# Запустити dev сервер
npm run dev

# Збілдити для production
npm run build

# Запустити production сервер
npm start

# Запустити тести
npm test

# Запустити тести в watch режимі
npm run test:watch

# Запустити тести з покриттям
npm run test:coverage
```

## Особливості архітектури

### 1. Розділення відповідальності

- **Types** (`types/`) - всі TypeScript типи в одному місці
- **Utils** (`utils/`) - чиста бізнес-логіка без залежності від React
- **Hooks** (`hooks/`) - React hooks для логіки компонентів
- **Components** (`app/components/`) - UI компоненти, кожен в окремій папці

### 2. Чистий код

- Бізнес-логіка винесена з компонентів
- Переіспользувані утиліти
- Типізація на всіх рівнях
- Консистентна структура файлів

### 3. Тестування

- Тести для всіх основних компонентів
- Тести для утиліт та бізнес-логіки
- Покриття інтерактивності та логіки
- Моки для API та зовнішніх залежностей

## Компоненти

### AddCityForm
Форма для додавання нового міста з валідацією та обробкою помилок.

### CityCard
Картка міста з короткою інформацією про погоду та кнопкою оновлення.

### CitiesList
Список міст у вигляді сітки з обробкою порожнього стану.

## Hooks

### useAddCity
Hook для додавання міста з обробкою помилок та валідацією.

### useWeatherHydration
Hook для завантаження даних з LocalStorage та оновлення погоди.

### useApiTest
Hook для тестування API ключа при завантаженні.

## Utils

### localStorage.ts
Функції для роботи з LocalStorage:
- `loadCitiesFromStorage()` - завантаження міст
- `saveCitiesToStorage()` - збереження міст
- `isCityInStorage()` - перевірка наявності міста

### weather.ts
Утиліти для роботи з погодою:
- `getWeatherIconUrl()` - URL іконки погоди
- `getTodayForecast()` - фільтрація прогнозу на сьогодні
- `calculateTempRange()` - розрахунок діапазону температури
- `formatTemperature()` - форматування температури
- `formatVisibility()` - форматування видимості
- `formatWindSpeed()` - форматування швидкості вітру

## Тестування

Проект включає тести для:
- ✅ Компонентів (AddCityForm, CityCard, CitiesList)
- ✅ Утиліт (localStorage, weather)
- ✅ Інтерактивності (кліки, форми, навігація)
- ✅ Логіки (обробка даних, валідація)

Запустіть тести:
```bash
npm test
```

## Деплой

Проект готовий до деплою на Netlify або Vercel. Просто підключіть репозиторій до платформи деплою.

## API Key

API ключ для OpenWeatherMap налаштований в `store/weatherApi.ts`.
