'use strict';

const variantId = document.body.dataset.variant;
const apiBase = '/api/' + variantId;
const cards = document.querySelector('#cards');
const statusBox = document.querySelector('#status');
const totalCount = document.querySelector('#totalCount');
const shownCount = document.querySelector('#shownCount');
const loadButton = document.querySelector('#load');
const filterButton = document.querySelector('#filter');
const allButton = document.querySelector('#all');
const errorButton = document.querySelector('#error');

let records = [];

async function loadItems() {
  statusBox.textContent = 'Загрузка данных…';

  try {
    const response = await fetch(apiBase + '/items');
    if (!response.ok) {
      throw new Error('HTTP ' + response.status);
    }

    const data = await response.json();
    records = data.items;

    render(records);
    updateStats(records);
    statusBox.textContent = 'Данные загружены';
  } catch (error) {
    statusBox.textContent = 'Не удалось загрузить данные. ' + error.message;
  }
}

function render(list) {
  cards.replaceChildren();

  for (const record of list) {
    const card = document.createElement('article');
    card.className = 'card';

    const name = document.createElement('h3');
    name.textContent = record.name;
    card.append(name);

    const fields = [
      ['Категория', record.category],
      ['Статус', record.status],
      ['Значение', record.value],
    ];
    for (const [label, value] of fields) {
      const field = document.createElement('p');
      field.textContent = label + ': ' + value;
      card.append(field);
    }

    cards.append(card);
  }
}

function matchesCriterion(record) {
  return record.value >= 18;
}

function applyFilter() {
  const filtered = records.filter(matchesCriterion);
  render(filtered);
  updateStats(filtered);
  statusBox.textContent = 'Найдено записей: ' + filtered.length;
}

function updateStats(list) {
  totalCount.textContent = records.length;
  shownCount.textContent = list.length;
}

async function testError() {
  statusBox.textContent = 'Проверка ответа сервера…';

  try {
    const response = await fetch(apiBase + '/error');
    if (!response.ok) {
      throw new Error('HTTP ' + response.status);
    }

    statusBox.textContent = 'Сервер ответил HTTP ' + response.status;
  } catch (error) {
    statusBox.textContent = 'Ошибка запроса: ' + error.message;
  }
}

loadButton.addEventListener('click', loadItems);
filterButton.addEventListener('click', applyFilter);
allButton.addEventListener('click', () => {
  render(records);
  updateStats(records);
  statusBox.textContent = 'Показаны все записи';
});
errorButton.addEventListener('click', testError);
