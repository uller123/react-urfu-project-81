# Генератор форм на Typescript

[![hexlet-check](https://github.com/uller123/react-urfu-project-81/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/uller123/react-urfu-project-81/actions)
[![Quality](https://github.com/uller123/react-urfu-project-81/actions/workflows/quality.yml/badge.svg?branch=main)](https://github.com/uller123/react-urfu-project-81/actions/workflows/quality.yml)

Библиотека, с помощью которой удобно создавать формы в шаблонах сайтов. Она заметно сокращает код описания формы за счет автоматической обработки ошибок и различных контролов.

Учебный проект Хекслета: https://ru.hexlet.io/
Как это должно работать: https://files.hexlet.app/a/100lcl

## Стек

- JavaScript

## Установка

<!-- Опишите установку: клонирование, зависимости, переменные окружения -->

```bash
git clone https://github.com/uller123/react-urfu-project-81.git
cd react-urfu-project-81
npm ci
```

## Использование

```typescript
import HexletCode from '@hexlet/code';

const template = { name: 'rob', job: 'hexlet', gender: 'm' };
const form = HexletCode.formFor(template, { url: '/users' }, (f) => {
  f.input('name', { class: 'user-input' });
  f.input('job', { as: 'textarea', rows: 5 });
  f.submit('Wow');
});

console.log(form);
```

```html
<form method="post" action="/users">
  <label for="name">Name</label>
  <input name="name" type="text" value="rob" class="user-input">
  <label for="job">Job</label>
  <textarea cols="20" rows="5" name="job">hexlet</textarea>
  <input type="submit" value="Wow">
</form>
```

<!-- Добавьте примеры запуска и запись asciinema — именно это смотрит работодатель -->

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
