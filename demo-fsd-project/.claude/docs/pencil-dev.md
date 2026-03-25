# Работа с Pencil.dev в проекте

## Обзор

Pencil.dev — инструмент дизайна, который хранит макеты в формате `.pen` (JSON). Макеты доступны через MCP — агент читает их программно.

## MCP-инструменты Pencil

При подключённом Pencil MCP-сервере доступны следующие инструменты:

| Инструмент | Назначение |
|------------|-----------|
| `batch_design` | Создание, изменение, удаление элементов дизайна |
| `batch_get` | Чтение компонентов, иерархии, поиск элементов |
| `get_screenshot` | Рендеринг превью дизайна |
| `snapshot_layout` | Анализ layout-структуры, поиск проблем позиционирования |
| `get_editor_state` | Текущий контекст редактора, выделенные элементы |
| `get_variables` | Чтение дизайн-токенов и переменных |
| `set_variables` | Установка токенов и тем |

## Формат .pen файла

Каждый `.pen` файл — это JSON с деревом объектов:

```json
{
  "version": "1.0",
  "themes": {
    "mode": ["light", "dark"]
  },
  "variables": {
    "colorPrimary": {
      "type": "color",
      "values": { "light": "#6C38CC", "dark": "#A97BFF" }
    },
    "spacingMd": {
      "type": "number",
      "values": { "default": 16 }
    }
  },
  "children": [
    {
      "id": "header-frame",
      "type": "frame",
      "layout": "horizontal",
      "gap": 16,
      "padding": [20, 24],
      "width": "fill_container",
      "children": [...]
    }
  ]
}
```

### Ключевые свойства элементов

**Layout (Flexbox):**
- `layout`: `"none"` | `"vertical"` | `"horizontal"`
- `gap`: отступ между дочерними элементами
- `padding`: `число` | `[h, v]` | `[top, right, bottom, left]`
- `justifyContent`: `"start"` | `"center"` | `"end"` | `"space_between"` | `"space_around"`
- `alignItems`: `"start"` | `"center"` | `"end"`
- `width` / `height`: число | `"fit_content"` | `"fill_container"`

**Стили:**
- `fill`: цвет, градиент, изображение
- `stroke`: обводка (align, thickness, cap, join, dashPattern)
- `effect`: тени и блюры
- `opacity`, `rotation`, `flipX`, `flipY`

**Текст:**
- `textGrowth`: `"auto"` | `"fixed-width"` | `"fixed-width-height"`
- `textAlign`: `"left"` | `"center"` | `"right"` | `"justify"`
- `lineHeight`: множитель от font-size
- `content`: строка или массив TextStyle

**Компоненты:**
- `reusable: true` — делает объект переиспользуемым компонентом
- `type: "ref"` + `ref: "component-id"` — инстанс компонента
- `descendants` — переопределение свойств вложенных элементов

**Переменные:**
- Ссылка через `"$variableName"` в любом свойстве
- Поддержка тем: одна переменная → разные значения для light/dark

## Маппинг Pencil → React

| Pencil | React/CSS |
|--------|-----------|
| `layout: "horizontal"` | `display: flex; flex-direction: row` |
| `layout: "vertical"` | `display: flex; flex-direction: column` |
| `gap: 16` | `gap: 16px` или `gap: var(--spacing-md)` |
| `padding: [20, 24]` | `padding: 20px 24px` |
| `justifyContent: "space_between"` | `justify-content: space-between` |
| `alignItems: "center"` | `align-items: center` |
| `width: "fill_container"` | `width: 100%` или `flex: 1` |
| `width: "fit_content"` | `width: fit-content` |
| `type: "frame"` | `<div>` |
| `type: "text"` | `<span>` / `<p>` / `<h1>` |
| `type: "ref"` | Ваш React-компонент |
| `$variableName` | `var(--variable-name)` |

## Маппинг переменных Pencil → CSS-токены

При чтении макета все переменные Pencil (`$colorPrimary`, `$spacingMd`) маппятся на CSS custom properties из `src/shared/assets/tokens.css`:

| Pencil Variable | CSS Token |
|----------------|-----------|
| `$colorPrimary` | `var(--color-primary)` |
| `$colorSecondary` | `var(--color-secondary)` |
| `$colorBg` | `var(--color-bg)` |
| `$colorSurface` | `var(--color-surface)` |
| `$colorText` | `var(--color-text)` |
| `$colorTextSecondary` | `var(--color-text-secondary)` |
| `$spacingSm` | `var(--spacing-sm)` |
| `$spacingMd` | `var(--spacing-md)` |
| `$spacingLg` | `var(--spacing-lg)` |
| `$radiusSm` | `var(--radius-sm)` |
| `$radiusMd` | `var(--radius-md)` |

## Workflow: от макета к компоненту

1. Прочитать макет через MCP (`batch_get`)
2. Определить компонентную структуру (какие `frame` → какие React-компоненты)
3. Маппить Pencil-переменные на CSS-токены проекта
4. Использовать shared/ui для стандартных элементов (кнопки, инпуты, карточки)
5. Создать компонент по FSD-правилам (через `/create-feature` или `/create-entity`)
