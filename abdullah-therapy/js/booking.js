import {contact, durationText, priceText, services, whatsapp} from './site-data.js';

const dialog = document.querySelector('#booking');
const form = document.querySelector('#booking-form');
const serviceField = form.elements.service;
const nameField = form.elements.name;
const dateField = form.elements.date;
const timeField = form.elements.time;
const summary = document.querySelector('#booking-summary');
const status = document.querySelector('#booking-status');
const fallback = document.querySelector('#booking-fallback');
const timeNote = document.querySelector('#time-note');
const dateNote = document.querySelector('#date-note');
const serviceIndex = new Map(services.map(service => [service.id, service]));
const clinicClock = new Intl.DateTimeFormat('en-GB', {
  timeZone:contact.timeZone, year:'numeric', month:'2-digit', day:'2-digit',
  hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23',
});

for (const service of services) serviceField.add(new Option(service.name, service.id));

function minutes(time) {
  const [hours, mins] = time.split(':').map(Number);
  return hours * 60 + mins;
}

function timeText(value) {
  const hours = String(Math.floor(value / 60)).padStart(2, '0');
  const mins = String(value % 60).padStart(2, '0');
  return `${hours}:${mins}`;
}

function clinicNow() {
  const parts = Object.fromEntries(clinicClock.formatToParts(new Date()).map(part => [part.type, part.value]));
  return {
    date:`${parts.year}-${parts.month}-${parts.day}`,
    minute:minutes(`${parts.hour}:${parts.minute}`) + (Number(parts.second) > 0 ? 1 : 0),
  };
}

function weekday(date) {
  return new Date(`${date}T12:00:00Z`).getUTCDay();
}

function message(text = '', error = false) {
  status.hidden = !text;
  status.textContent = text;
  status.toggleAttribute('data-error', error);
}

function refreshFields() {
  const now = clinicNow();
  const service = serviceIndex.get(serviceField.value);
  dateField.min = now.date;
  const date = dateField.value;
  const dateError = date && (date < now.date ? 'Выберите сегодняшнюю или будущую дату.' : weekday(date) === contact.closedWeekday ? 'В пятницу приёма нет. Выберите другой день.' : '');
  dateField.setCustomValidity(dateError || '');
  dateField.toggleAttribute('aria-invalid', Boolean(dateError));
  dateNote.textContent = dateError || 'Пятница — выходной.';

  summary.hidden = !service;
  summary.textContent = service ? `${priceText(service.price)} · ${durationText(service.duration)}` : '';
  const earliest = date === now.date ? Math.max(minutes(contact.opens), now.minute) : minutes(contact.opens);
  const latest = service ? minutes(contact.closes) - (service.duration ? Math.max(...service.duration) : 1) : 0;
  const hasWindow = Boolean(date && !dateError && service && earliest <= latest);

  timeField.disabled = !hasWindow;
  timeField.min = hasWindow ? timeText(earliest) : '';
  timeField.max = hasWindow ? timeText(latest) : '';
  timeField.setCustomValidity('');
  if (!hasWindow) {
    timeField.value = '';
    timeNote.textContent = date && !dateError && service ? 'На сегодня слишком поздно. Выберите другую дату.' : 'Сначала выберите процедуру и дату.';
  } else {
    timeNote.textContent = service.duration ? `${timeField.min}–${timeField.max}, МСК.` : `${timeField.min}–${timeField.max}, МСК. Длительность и время уточнит мастер.`;
    if (timeField.value && (timeField.value < timeField.min || timeField.value > timeField.max)) {
      timeField.setCustomValidity('Выберите время в указанном диапазоне.');
    }
  }
  timeField.toggleAttribute('aria-invalid', Boolean(timeField.validity.customError));
  return hasWindow;
}

function resetFeedback() {
  message();
  fallback.hidden = true;
  fallback.removeAttribute('href');
}

document.addEventListener('click', event => {
  const trigger = event.target.closest('button[data-book]');
  if (!trigger || dialog.open) return;
  if (serviceIndex.has(trigger.dataset.book)) serviceField.value = trigger.dataset.book;
  resetFeedback();
  refreshFields();
  dialog.showModal();
  document.body.classList.add('modal-open');
  (trigger.dataset.book ? nameField : serviceField).focus();
});

form.addEventListener('input', () => {
  resetFeedback();
  const onlySpaces = nameField.value && !nameField.value.trim();
  nameField.setCustomValidity(onlySpaces ? 'Укажите ваше имя.' : '');
  refreshFields();
});
form.addEventListener('change', refreshFields);

form.addEventListener('submit', event => {
  event.preventDefault();
  resetFeedback();
  const hasWindow = refreshFields();
  const name = nameField.value.trim();
  nameField.setCustomValidity(name ? '' : 'Укажите ваше имя.');
  if (!form.reportValidity()) return;
  if (!hasWindow) {
    message('Выберите другую желаемую дату.', true);
    dateField.focus();
    return;
  }

  const service = serviceIndex.get(serviceField.value);
  const date = dateField.value.split('-').reverse().join('.');
  const text = [
    'Здравствуйте! Хочу записаться на процедуру в Abdullah Therapy.',
    `Имя: ${name}`,
    `Процедура: ${service.name}`,
    `Стоимость: ${priceText(service.price)}`,
    `Продолжительность: ${durationText(service.duration)}`,
    `Желаемые дата и время: ${date}, ${timeField.value} (МСК)`,
    'Подскажите, пожалуйста, сможете ли принять в это время?',
  ].join('\n');
  const href = `${whatsapp}?${new URLSearchParams({text})}`;
  fallback.href = href;
  fallback.hidden = false;
  message('Сообщение подготовлено. Проверьте и отправьте его в WhatsApp.');
  window.open(href, '_blank', 'noopener,noreferrer');
});
