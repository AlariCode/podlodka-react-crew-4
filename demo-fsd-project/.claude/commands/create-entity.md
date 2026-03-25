# Скилл: Создание новой сущности (Entity)

## Когда использовать

Когда нужно добавить новую бизнес-сущность в проект (пользователь, пост, товар, заказ и т.д.).

## Шаги

### 1. Создай структуру папок

```
src/entities/{entity-name}/
├── ui/
│   └── {EntityName}Card.tsx
├── model/
│   ├── types.ts
│   └── store.ts (опционально)
├── api/
│   └── {entityName}Api.ts
└── index.ts
```

### 2. Определи типы в `model/types.ts`

```typescript
export interface {EntityName} {
  id: string;
  // поля сущности
  createdAt: string;
  updatedAt: string;
}
```

### 3. Создай API в `api/{entityName}Api.ts`

```typescript
import { apiClient } from '@/shared/api/base';
import type { {EntityName} } from '../model/types';

export const {entityName}Api = {
  getAll: (): Promise<{EntityName}[]> => { /* ... */ },
  getById: (id: string): Promise<{EntityName}> => { /* ... */ },
  create: (data: Omit<{EntityName}, 'id' | 'createdAt' | 'updatedAt'>): Promise<{EntityName}> => { /* ... */ },
};
```

### 4. Создай UI-компонент в `ui/{EntityName}Card.tsx`

- Компонент отображения одной сущности
- Используй `Card` из `@/shared/ui`
- Пропсы: сама сущность + callbacks (onClick, onDelete и т.д.)

### 5. Настрой public API в `index.ts`

```typescript
export { EntityNameCard } from './ui/EntityNameCard';
export type { EntityName } from './model/types';
export { entityNameApi } from './api/entityNameApi';
```

## Правила

- ❌ НЕ импортируй из других entities
- ❌ НЕ импортируй из features, widgets, pages
- ✅ Импортируй ТОЛЬКО из shared
- ✅ Компонент сущности — «чистый» (принимает данные через пропсы, без внутренней загрузки)
