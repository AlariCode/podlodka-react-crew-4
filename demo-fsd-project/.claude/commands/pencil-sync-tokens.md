# Синхронизация дизайн-токенов из Pencil

## Когда использовать

Когда дизайнер обновил переменные (цвета, отступы, шрифты) в Pencil, и нужно синхронизировать их с CSS-токенами проекта.

## Шаги

### 1. Прочитай переменные из Pencil

Используй MCP-инструмент `get_variables` для получения всех переменных текущего макета.

### 2. Сопоставь с существующими токенами

Открой `src/shared/assets/tokens.css` и сравни:
- Какие переменные обновились (значения изменились)
- Какие переменные добавились (новые)
- Какие переменные удалились (больше не используются в Pencil)

### 3. Обнови tokens.css

Для каждой Pencil-переменной обнови соответствующий CSS custom property:

```css
:root {
  /* Pencil: $colorPrimary → CSS: --color-primary */
  --color-primary: #6C38CC;

  /* Pencil: $spacingMd → CSS: --spacing-md */
  --spacing-md: 16px;
}
```

### 4. Проверь использование

Через `grep` найди все файлы, использующие обновлённые токены, и убедись, что ничего не сломалось.

### 5. Обнови маппинг

Если появились новые переменные, добавь их маппинг в `.claude/docs/pencil-dev.md` (раздел «Маппинг переменных Pencil → CSS-токены»).

## Именование

| Pencil Variable | CSS Custom Property |
|----------------|-------------------|
| `$color{Name}` | `--color-{name}` |
| `$spacing{Size}` | `--spacing-{size}` |
| `$radius{Size}` | `--radius-{size}` |
| `$font{Property}` | `--font-{property}` |
| `$shadow{Name}` | `--shadow-{name}` |

Pencil использует camelCase, CSS-токены — kebab-case.

## Темы

Если Pencil-макет использует темы (light/dark), обнови оба набора:

```css
:root {
  --color-primary: #6C38CC;
  --color-bg: #16171D;
}

[data-theme="light"] {
  --color-primary: #7C4DFF;
  --color-bg: #FFFFFF;
}
```
