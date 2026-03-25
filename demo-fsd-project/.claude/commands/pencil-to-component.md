# Верстка React-компонента из Pencil-макета

## Когда использовать

Когда нужно создать React-компонент на основе макета из Pencil.dev.

## Входные данные

Пользователь указывает:
- Какой элемент/фрейм в макете нужно сверстать
- В какой слой FSD положить результат (feature, entity, widget, page)
- Имя компонента

## Шаги

### 1. Прочитай макет через MCP

Используй инструмент `batch_get` для чтения структуры макета:
- Получи дерево элементов целевого фрейма
- Определи layout-свойства (horizontal/vertical, gap, padding)
- Получи список используемых переменных ($colorPrimary и т.д.)

### 2. Проанализируй структуру

Определи:
- Какие элементы → `<div>` (frames)
- Какие элементы → `<span>/<p>/<h1>` (text)
- Какие элементы → компоненты из `@/shared/ui` (кнопки, инпуты, карточки)
- Какие элементы → существующие entities/features (через `type: "ref"`)
- Вложенность: как frame-ы маппятся на flex-контейнеры

### 3. Маппинг стилей

Преобразуй свойства Pencil в CSS:
```
layout: "horizontal" → display: flex; flex-direction: row
layout: "vertical"   → display: flex; flex-direction: column
gap: 16              → gap: var(--spacing-md)
padding: [20, 24]    → padding: 20px 24px
width: "fill_container" → width: 100%  или  flex: 1
$colorPrimary        → var(--color-primary)
```

**ВАЖНО:** Все цвета и отступы — через CSS-токены, не хардкодом!

Маппинг переменных — в `.claude/docs/pencil-dev.md`.

### 4. Проверь shared/ui

Перед созданием кастомных элементов проверь, есть ли подходящий компонент в `@/shared/ui`:
- Кнопка → `Button` (variants: primary, secondary, danger)
- Поле ввода → `Input` (с label и error)
- Карточка → `Card` (с title)

### 5. Создай компонент по FSD

В зависимости от слоя, используй соответствующую команду:
- Feature → `/create-feature`
- Entity → `/create-entity`
- Page → `/create-page`

Или создай вручную по правилам из CLAUDE.md.

### 6. Сверь результат

Используй `get_screenshot` для рендеринга исходного макета и визуально сравни с результатом.

## Пример

**Входной фрейм (Pencil JSON):**
```json
{
  "id": "user-card",
  "type": "frame",
  "layout": "horizontal",
  "gap": 12,
  "padding": [16, 20],
  "alignItems": "center",
  "fill": "$colorSurface",
  "stroke": { "fills": ["$colorBorder"], "thickness": 1 },
  "cornerRadius": "$radiusMd",
  "children": [
    { "type": "ref", "ref": "avatar" },
    {
      "type": "frame",
      "layout": "vertical",
      "gap": 4,
      "children": [
        { "type": "text", "content": "Имя пользователя", "fill": "$colorText" },
        { "type": "text", "content": "email@example.com", "fill": "$colorTextSecondary" }
      ]
    }
  ]
}
```

**Результат (React):**
```tsx
import { Card } from '@/shared/ui';
import { UserAvatar } from '@/entities/user';
import styles from './UserCard.module.css';

interface UserCardProps {
  name: string;
  email: string;
  avatarUrl?: string;
}

export const UserCard = ({ name, email, avatarUrl }: UserCardProps) => {
  return (
    <Card>
      <div className={styles.wrapper}>
        <UserAvatar name={name} src={avatarUrl} size="md" />
        <div className={styles.info}>
          <span className={styles.name}>{name}</span>
          <span className={styles.email}>{email}</span>
        </div>
      </div>
    </Card>
  );
};
```

## Правила

- ❌ НЕ хардкодь цвета, используй CSS-токены
- ❌ НЕ создавай кастомные кнопки/инпуты, используй shared/ui
- ✅ Маппинг Pencil-переменных → CSS custom properties
- ✅ Структура компонента повторяет структуру Pencil-фрейма
- ✅ Экспорт через index.ts
