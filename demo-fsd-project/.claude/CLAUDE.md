# Правила проекта

## Архитектура: Feature-Sliced Design (FSD)

### Слои (снизу вверх, от базового к верхнему)

```
shared → entities → features → widgets → pages → app
```

### Правило импортов (КРИТИЧЕСКИ ВАЖНО)

- Слой может импортировать **ТОЛЬКО** из нижележащих слоёв
- `feature` **НЕ МОЖЕТ** импортировать из другой `feature`
- `entity` **НЕ МОЖЕТ** импортировать из другой `entity`
- `widget` может использовать `features`, `entities` и `shared`
- `page` может использовать всё, кроме `app`

### Структура слайса (feature, entity)

```
src/{layer}/{slice-name}/
├── ui/           # React-компоненты
├── model/        # Типы, хуки, стор
├── api/          # API-запросы
├── lib/          # Утилиты (опционально)
└── index.ts      # Public API (единственная точка входа!)
```

### Public API

- Каждый слайс экспортирует **ТОЛЬКО** через `index.ts`
- Запрещено импортировать из внутренних файлов слайса напрямую
- ✅ `import { LoginForm } from '@/features/auth'`
- ❌ `import { LoginForm } from '@/features/auth/ui/LoginForm'`

## Стилевой подход

- CSS Modules для компонентных стилей
- Дизайн-токены как CSS Custom Properties в `src/shared/assets/tokens.css`
- Все цвета, отступы, шрифты — через токены, не хардкодом
- Утилита `cn()` из `@/shared/lib/cn` для условных классов

## Naming Conventions

- Компоненты: **PascalCase** (`UserCard.tsx`, `LoginForm.tsx`)
- Хуки: **camelCase** с префиксом `use` (`useAuth.ts`, `useTheme.ts`)
- Типы: **PascalCase** с суффиксом по контексту (`User`, `Post`, `AuthState`)
- API-файлы: **camelCase** с суффиксом `Api` (`userApi.ts`, `authApi.ts`)
- Слайсы (папки): **kebab-case** (`create-post`, `theme-toggle`)

## Компоненты из shared/ui

При создании компонентов используй готовые UI-примитивы:

- `Button` — варианты: primary, secondary, danger; размеры: sm, md, lg
- `Input` — с label и error state
- `Card` — обёртка с заголовком

Импорт: `import { Button, Input, Card } from '@/shared/ui'`

## TypeScript

- Strict mode включён
- Все пропсы компонентов типизированы через `interface`
- Возвращаемые типы хуков — явные
- Нет `any`, используй `unknown` при необходимости

## Path Aliases

```
@/app       → src/app
@/pages     → src/pages
@/widgets   → src/widgets
@/features  → src/features
@/entities  → src/entities
@/shared    → src/shared
```

## Pencil.dev (дизайн)

- Макеты хранятся в формате `.pen` (JSON с Flexbox-деревом)
- Доступны через MCP: `batch_get`, `batch_design`, `get_screenshot`, `get_variables`
- При верстке из Pencil маппим переменные на CSS-токены (подробности в `.claude/docs/pencil-dev.md`)
- Команды: `/pencil-to-component`, `/pencil-sync-tokens`, `/pencil-analyze-layout`

## Дополнительная документация

- `.claude/docs/pencil-dev.md` — формат .pen, MCP-инструменты, маппинг Pencil → React/CSS
