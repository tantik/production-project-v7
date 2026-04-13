# Production Project v7.2.1

Ручной-first AI sales workflow для Японии.  
Цель: **находить лучшие салоны/клиники, готовить тебе персонализированные сообщения и вести лида дальше после ответа**.

## Что делает проект сейчас

Проект уже умеет:

- собирать лидов в **manual send queue**
- искать лидов через:
  - **Google Maps API** (если есть `GOOGLE_MAPS_API_KEY`)
  - **Yahoo! Japan query generator** для ручного поиска
  - **website enrichment** (email / Instagram / LINE / contact page)
- фильтровать лидов по приоритетным нишам:
  - маникюр
  - ресницы
  - косметология
  - небольшие клиники красоты
  - парикмахерские
- работать по приоритетным городам/районам:
  - Tokyo
  - Shibuya
  - Shinjuku
  - Ikebukuro
  - Yokohama
- оценивать лида по score
- готовить:
  - лучший канал контакта
  - текст первого сообщения
  - backup message
- показывать всё в **dashboard с русскими кнопками**
- давать тебе список:
  - кого открыть
  - куда писать
  - какой текст копировать
- принимать ответ клиента вручную
- предлагать следующий ответ
- переводить лида по стадиям

## Почему manual-first

На старте это самый безопасный и практичный режим:

- система делает всю тяжёлую работу
- ты сам отправляешь первое сообщение руками
- меньше риск блокировок
- проще тестировать
- проще выйти на реальные сделки

## Что проект НЕ делает полностью автоматически

Пока это не fully automated outbound system:

- не отправляет Instagram DM автоматически
- не отправляет через website form автоматически
- не парсит все сайты/каталоги идеально
- Yahoo! Japan сейчас используется как **бесплатный ручной discovery layer**
- Instagram используется как **enrichment/contact channel**, а не как массовый source of truth

## Основные экраны dashboard

### 1. Лиды на отправку
Показывает:
- бизнес
- район
- нишу
- score
- лучший канал
- Instagram / сайт / LINE / email
- текст сообщения

Кнопки:
- **Скопировать сообщение**
- **Открыть Instagram**
- **Открыть сайт**
- **Отметить: отправил**
- **Пропустить**
- **Не писать**

### 2. Ответы клиентов
Ты вставляешь ответ клиента вручную.  
Система:
- классифицирует ответ
- предлагает следующий reply
- переводит стадию

## Стадии лида

- `new`
- `captured`
- `ready_for_manual_send`
- `sent_manual`
- `replied`
- `qualified`
- `proposal_preparing`
- `proposal_sent`
- `contract_preparing`
- `contract_sent`
- `won`
- `lost`
- `suppressed`

## Бесплатный вариант поиска лидов

На старте самый практичный способ такой:

1. **Google Maps API** — основной structured source
2. **Yahoo! Japan query links** — для ручного бесплатного добора
3. **website enrichment** — вытаскиваем email / Instagram / LINE / contact page
4. **manual review** — оставляем только лучшие 100–300 лидов в день

## Команды

### 1. Инициализация
```bash
npm run init
```
Создаёт папки/файлы данных.

### 2. Проверка env
```bash
npm run env:check
```
Показывает, видит ли проект ключи.

### 3. Основной запуск
```bash
npm run start
```
Готовит manual queue из demo/реальных данных.

### 4. Захват лидов по Tokyo
```bash
npm run capture:tokyo
```
Запускает capture по целевым нишам и районам.
Если нет `GOOGLE_MAPS_API_KEY`, создаёт только Yahoo queries + demo fallback.

### 5. Dashboard
```bash
npm run server
```
Запускает локальный dashboard на `http://localhost:3000`

### 6. Экспорт CSV для ручной отправки
```bash
npm run export:manual
```
Создаёт `data/manual-send-queue.csv`

### 7. Demo данные
```bash
npm run seed:demo
```
Заполняет систему demo-лидами.

## `.env`

В архив уже включён `.env` для теста.  
Перед реальным использованием замени ключи на новые.

Поддерживаемые переменные:

```env
OPENAI_API_KEY=...
GOOGLE_MAPS_API_KEY=
PORT=3000
MAX_MANUAL_LEADS_PER_DAY=150
MIN_LEAD_SCORE=75
```

## Что нужно для реального production lead capture

### Google Maps
Нужно:
- Google Cloud project
- Places API
- `GOOGLE_MAPS_API_KEY`

### Yahoo! Japan
Сейчас используется бесплатный ручной режим:
- система генерирует поисковые запросы
- ты открываешь query links
- добираешь сайты/Instagram
- добавляешь лидов в queue

### Instagram / Website / LINE
На этом этапе приоритет каналов такой:
1. Instagram
2. Website contact
3. LINE (если явно найден)
4. Email как backup

## Структура проекта

```txt
config/                  рынки, ниши, районы, лимиты
lib/                     env, файловое хранилище, util
connectors/              Google Maps, Yahoo, websites
capture/                 захват/нормализация/фильтрация лидов
scoring/                 score engine
outreach/                генерация сообщений
operator/                manual send queue
crm/                     reply intake и стадии
public/                  dashboard UI
scripts/                 служебные команды
data/                    лиды, очередь, ответы, csv
```

## Как работать каждый день

1. `npm run capture:tokyo`
2. открыть dashboard
3. отправить руками лучшим лидам
4. отметить `Отправил`
5. если клиент ответил — вставить ответ в карточку
6. скопировать следующий reply
7. двигать лида до proposal / contract
