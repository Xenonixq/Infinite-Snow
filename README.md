<div align="center">
  <img src="icon.png" width="128" alt="Infinite Snow">
  <h1>❄️ Infinite Snow</h1>
  <p><b>Бесконечный снегопад на всех секторах Serpulo</b></p>
  <p>
    <a href="https://github.com/Xenonixq/Infinite-Snow/releases">
      <img src="https://img.shields.io/badge/Скачать-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Releases">
    </a>
    <a href="https://github.com/Xenonixq/Infinite-Snow">
      <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
    </a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/Версия-1.0-brightgreen?style=flat-square" alt="Version">
    <img src="https://img.shields.io/badge/Mindustry-146+-blue?style=flat-square" alt="Mindustry">
    <img src="https://img.shields.io/badge/Погода-100%25%20снег-9cf?style=flat-square" alt="Weather">
    <img src="https://img.shields.io/badge/Тип-JavaScript%20мод-yellow?style=flat-square" alt="Type">
  </p>
</div>

**Infinite Snow** — это небольшой мод для [Mindustry](https://github.com/Anuken/Mindustry), который делает снегопад **постоянным** на всех секторах планеты **Serpulo**. При загрузке сектора мод удаляет всю остальную погоду (дождь, бури и т.д.) и включает бесконечный снег максимальной интенсивности.

## Содержание

- [Установка](#установка)
- [Как это работает](#как-это-работает)
- [Возможности](#возможности)
- [Параметры снега](#параметры-снега)
- [Структура мода](#структура-мода)
- [Ограничения](#ограничения)
- [Поддержка](#поддержка)
- [Лицензия](#лицензия)

## Установка

### Вручную

1. Скачайте последнюю версию мода со страницы [релизов](https://github.com/Xenonixq/Infinite-Snow/releases)
2. Скопируйте папку в `Mindustry/saves/mods/Infinite Snow`
3. Запустите игру
4. Откройте меню **Mods** и включите мод

### Через GitHub

1. В игре выберите **Mods** → **Import Mod** → **GitHub**
2. Введите ссылку: `Xenonixq/Infinite-Snow`

## Как это работает

Мод написан на JavaScript и не требует перекомпиляции игры. Основная логика находится в [`scripts/main.js`](scripts/main.js):

- Скрипт подписывается на события [`WorldLoadEndEvent`](scripts/main.js:20) (загрузка сохранения сектора) и [`SectorLaunchEvent`](scripts/main.js:25) (первая высадка на новый сектор).
- В [`applyInfiniteSnow()`](scripts/main.js:1) проверяется, что игра запущена в кампании на планете Serpulo.
- Список погоды `Vars.state.rules.weather` полностью очищается, после чего добавляется запись снега с `always = true` и `intensity = 1.0`.
- Если снег ещё не идёт, он принудительно запускается через `Weathers.snow.create(1.0)`.

Сама погода описана в [`content/weathers/snow.hjson`](content/weathers/snow.hjson) как `ParticleWeather` с длительностью `999999` тиков.

## Возможности

- ✅ **Бесконечный снег** — снегопад никогда не заканчивается
- ✅ **Только снег** — вся остальная погода удаляется автоматически
- ✅ **Все секторы Serpulo** — работает и в сохранениях, и при новой высадке
- ✅ **Максимальная интенсивность** — `intensity = 1.0`
- ✅ **Автозапуск** — снег стартует сразу после загрузки, без ожидания
- ✅ **Лёгкий мод** — без Java, только один скрипт и один файл погоды
- ✅ **Совместимость** — Mindustry 146 и новее

## Параметры снега

| Параметр | Значение | Описание |
|----------|----------|----------|
| `color` | `e8f4ff` | Цвет частиц снега |
| `particleRegion` | `particle` | Текстура снежинки |
| `sizeMin` / `sizeMax` | `3` / `8` | Минимальный и максимальный размер |
| `maxAlpha` | `0.8` | Максимальная прозрачность |
| `density` | `900` | Плотность частиц |
| `baseSpeed` | `2.2` | Базовая скорость падения |
| `force` | `0.08` | Сила влияния ветра |
| `sound` / `soundVol` | `wind` / `0.6` | Звук ветра и его громкость |
| `duration` | `999999` | Длительность (практически бесконечная) |

## Структура мода

```text
Infinite Snow/
├── mod.hjson                 # Метаданные мода
├── icon.png                  # Иконка мода
├── scripts/
│   └── main.js               # Логика бесконечного снега
└── content/
    └── weathers/
        └── snow.hjson        # Описание погоды «снег»
```

## Ограничения

- Снег включается **только на Serpulo** — на Erekir и других планетах погода не меняется.
- Мод не трогает геймплей: это чисто визуальная и звуковая погода.

## Поддержка

Если нашли ошибку или есть предложение по улучшению:

- Сообщите в [GitHub Issues](https://github.com/Xenonixq/Infinite-Snow/issues)
- Отправьте Pull Request

## Лицензия

Мод распространяется свободно. Это неофициальный мод для Mindustry и не связан с разработчиками игры.
