[![Break Your Own App](assets/cover.jpg)](https://zeusgromx.github.io/break-your-own-app/?lang=ru)

# Быстрый старт

Форма сообщает об успешном сохранении, но сервер вернул ошибку. Находите ложные подтверждения, повторные запросы и выход содержимого за границы экрана.

**[Открыть лабораторию ↗](https://zeusgromx.github.io/break-your-own-app/?lang=ru)** · [English](../README.md)

Понадобятся Node.js 22.15 или новее и Chrome, Chromium или Edge. Устанавливать дополнительные пакеты не нужно.

```sh
git clone https://github.com/zeusgromx/break-your-own-app.git
cd break-your-own-app
node src/cli.js --demo --lang ru
```

Первый пример специально содержит три ошибки и завершается с кодом 1. В исправленной версии должны пройти все восемь проверок.

```sh
node src/cli.js --demo --fixed --lang ru
```

## Проверка своего приложения

Первая команда выполняет пять проверок. Укажите CSS-селекторы и путь запроса в [example.json](../example.json) для проверки ошибки сервера, обрыва связи и двойного клика.

```sh
node src/cli.js http://localhost:3000 --lang ru
node src/cli.js http://localhost:3000 --flow example.json --lang ru
```

Используйте локальную тестовую среду и вымышленные данные. Отчёты HTML, JSON и снимки экрана сохраняются в `byoa-reports`. Не публикуйте снимки с личными данными.

[CLI](../README.md#how-it-works) · [MIT](../LICENSE)
