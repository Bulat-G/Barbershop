# Кастомная тема Mantine

## Структура

```
src/
  app/
    theme-provider/
      theme-provider.tsx    # Провайдер темы (аналог router-provider)
  shared/
    configs/
      theme/
        theme.config.ts      # Конфигурация темы
        index.ts             # Экспорт темы
```

## Настройка темы

Все настройки темы находятся в файле `src/shared/configs/theme/theme.config.ts`:

### Основные параметры:

- **primaryColor** - основной цвет приложения
- **colors** - кастомная цветовая палитра
- **fontFamily** - шрифты
- **defaultRadius** - радиус скругления по умолчанию
- **shadows** - настройка теней
- **spacing** - отступы
- **components** - настройки компонентов по умолчанию

### Пример изменения цветовой схемы:

```typescript
// Измените в theme.config.ts
const primaryColor: MantineColorsTuple = [
  '#ffe3f2', // lightest
  '#ffc9e1',
  '#ff93c3',
  '#ff5aa3',
  '#ff2e87',
  '#ff1176', // main
  '#ff006e',
  '#e4005e',
  '#cc0053',
  '#b50047' // darkest
]
```

### Добавление новых цветов:

```typescript
export const theme = createTheme({
  colors: {
    primary: primaryColor,
    secondary: secondaryColor
    // добавьте свои цвета здесь
  }
})
```

## Документация Mantine

Подробная документация по настройке темы: https://mantine.dev/theming/theme-object/

## URL для API-бэкенда задается переменной окружения:

```shell
VITE_API_BASE_URL=http://localhost:3000
```
