# Скилл: Рефакторинг компонента по FSD

## Когда использовать

Когда существующий компонент нарушает правила FSD: неправильные импорты, смешение логики и UI, неправильный слой.

## Шаги

### 1. Диагностика

Проверь компонент на нарушения:
- [ ] Импортирует из слоя выше? (feature из feature, entity из entity)
- [ ] Бизнес-логика в UI-компоненте?
- [ ] Прямые импорты мимо public API (index.ts)?
- [ ] Хардкод стилей вместо токенов?
- [ ] Неправильное именование?

### 2. Вынеси бизнес-логику в хук

**До:**
```typescript
const UserProfile = () => {
  const [user, setUser] = useState(null);
  useEffect(() => {
    fetch('/api/user').then(r => r.json()).then(setUser);
  }, []);
  // ... рендеринг
};
```

**После:**
```typescript
// model/useUser.ts
export const useUser = () => {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    userApi.getCurrent().then(setUser);
  }, []);
  return { user };
};

// ui/UserProfile.tsx
const UserProfile = () => {
  const { user } = useUser();
  // ... только рендеринг
};
```

### 3. Исправь импорты

- Замени прямые импорты на импорты через public API
- Убери импорты из того же или верхнего слоя
- Используй path aliases (@/shared, @/entities, etc.)

### 4. Замени хардкод стилей на токены

```css
/* ❌ До */
color: #6C38CC;
padding: 16px;

/* ✅ После */
color: var(--color-primary);
padding: var(--spacing-md);
```

### 5. Используй shared/ui компоненты

Замени кастомные кнопки, инпуты, карточки на `Button`, `Input`, `Card` из `@/shared/ui`.

## Чеклист после рефакторинга

- [ ] Все импорты только из нижележащих слоёв
- [ ] Логика в хуках, UI — только рендеринг
- [ ] Стили через токены
- [ ] Экспорт через index.ts
- [ ] Именование по conventions
