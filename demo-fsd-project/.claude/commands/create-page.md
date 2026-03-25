# Скилл: Создание новой страницы (Page)

## Когда использовать

Когда нужно добавить новый роут / экран в приложение.

## Шаги

### 1. Создай структуру

```
src/pages/{page-name}/
├── ui/
│   └── {PageName}Page.tsx
└── index.ts
```

### 2. Создай компонент страницы

```typescript
import { Header } from '@/widgets/header';
import { Sidebar } from '@/widgets/sidebar';
// импортируй нужные features и entities

export const {PageName}Page = () => {
  return (
    <div className="page">
      <Header />
      <div className="page-layout">
        <Sidebar />
        <main className="page-content">
          {/* Контент страницы */}
        </main>
      </div>
    </div>
  );
};
```

### 3. Настрой public API

```typescript
export { {PageName}Page } from './ui/{PageName}Page';
```

### 4. Добавь роут

В `src/shared/config/routes.ts` добавь константу:
```typescript
export const ROUTES = {
  // ...существующие
  {PAGE_NAME}: '/{page-name}',
};
```

В `src/app/index.tsx` добавь Route.

## Правила

- Страница — это композиция виджетов и фич
- Минимум логики на странице, вся логика — в features
- ✅ Может импортировать из любого слоя кроме app
