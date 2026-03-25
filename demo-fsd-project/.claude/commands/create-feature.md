# Скилл: Создание новой фичи (Feature-Sliced Design)

## Когда использовать

Когда нужно создать новую функциональность (feature) в проекте.

## Шаги

### 1. Создай структуру папок

```
src/features/{feature-name}/
├── ui/
│   └── {ComponentName}.tsx
├── model/
│   ├── types.ts
│   └── use{FeatureName}.ts
├── api/
│   └── {featureName}Api.ts
└── index.ts
```

Имя папки в **kebab-case**: `create-post`, `theme-toggle`, `search-filter`.

### 2. Определи типы в `model/types.ts`

```typescript
export interface {FeatureName}State {
  // состояние фичи
}

export interface {FeatureName}Props {
  // пропсы компонента
}
```

### 3. Создай API в `api/{featureName}Api.ts`

```typescript
import { apiClient } from '@/shared/api/base';

export const {featureName}Api = {
  // методы API
};
```

### 4. Создай хук в `model/use{FeatureName}.ts`

- Используй React hooks (useState, useEffect, useCallback)
- Возвращай типизированный объект
- Вся бизнес-логика — здесь, не в компоненте

### 5. Создай UI-компонент в `ui/{ComponentName}.tsx`

- Импортируй UI-примитивы из `@/shared/ui`
- Импортируй хук из `../model/use{FeatureName}`
- Компонент — только рендеринг, логика в хуке
- Стили через CSS-токены из `@/shared/assets/tokens.css`

### 6. Настрой public API в `index.ts`

```typescript
export { ComponentName } from './ui/ComponentName';
export { useFeatureName } from './model/useFeatureName';
export type { FeatureNameState } from './model/types';
```

Экспортируй **ТОЛЬКО** то, что нужно снаружи.

## Правила

- ❌ НЕ импортируй из других features
- ❌ НЕ импортируй из widgets или pages
- ✅ Импортируй ТОЛЬКО из entities и shared
- ✅ Используй `Button`, `Input`, `Card` из `@/shared/ui`
- ✅ Все цвета через CSS custom properties (токены)
