export const contact = {
  name: 'Курбанов Абдулла',
  phone: '+79288658474',
  displayPhone: '+7 (928) 865-84-74',
  telegram: 'https://t.me/Abdula_Therapy',
  instagram: 'https://www.instagram.com/abdulla_therapy/',
  street: 'Казбекова, 187',
  address: 'Россия, Махачкала, посёлок Семендер, Казбекова, 187',
  landmarks: 'Напротив выпечки «Белочка», рядом небольшая мечеть.',
  mapEmbedUrl: '', // Вставьте ссылку на виджет только после подтверждения точки кабинета.
  mapCoordinates: null, // Подтверждённая точка в формате [широта, долгота].
  timeZone: 'Europe/Moscow',
  opens: '08:00',
  closes: '23:00',
  closedWeekday: 5,
  closedText: 'кроме пятницы',
};

export const categories = [
  {id: 'all', label: 'Все процедуры'},
  {id: 'massage', label: 'Массаж'},
  {id: 'cupping', label: 'Хиджама и вакуумная терапия'},
  {id: 'laser', label: 'Лазерная эпиляция'},
  {id: 'extra', label: 'Дополнительные процедуры'},
];

// Время в минутах. Верхняя граница определяет самое позднее начало приёма.
export const services = [
  {id:'hijama', category:'cupping', name:'Хиджама', price:2000, duration:[40,60], image:'hijama.webp', alt:'Стеклянные банки на подносе', illustrative:true},
  {id:'classic', category:'massage', name:'Классический массаж', price:2000, duration:[40], image:'classic.webp', alt:'Массажное масло и полотенце', illustrative:true},
  {id:'sport', category:'massage', name:'Спортивный массаж', price:2000, duration:[40,60], image:'sport.webp', alt:'Массажные ролики и полотенце', illustrative:true},
  {id:'stones', category:'extra', name:'Стоун-терапия', price:1500, duration:[60], image:'stones.webp', alt:'Базальтовые камни на полотенце', illustrative:true},
  {id:'blanket', category:'extra', name:'Термоодеяло', price:800, duration:[30,40], image:'blanket.webp', alt:'Сложенное термоодеяло', illustrative:true},
  {id:'honey', category:'massage', name:'Медовый массаж', price:1000, duration:[30,40], image:'honey.webp', alt:'Мёд в чаше', illustrative:true},
  {id:'vacuum', category:'cupping', name:'Вакуумная терапия', price:1500, duration:[30,40], image:'vacuum.webp', alt:'Банка для вакуумной терапии', illustrative:true},
  {id:'laser-underarms', category:'laser', name:'Лазер — подмышки', price:2000, duration:[15,30], image:'laser.webp', alt:'Насадка для лазерной эпиляции', illustrative:true},
  {id:'laser-beard', category:'laser', name:'Лазер — борода', price:1500, duration:[15,30], image:'laser.webp', alt:'Насадка для лазерной эпиляции', illustrative:true},
  {id:'laser-neck', category:'laser', name:'Лазер — шея', price:1000, duration:[15,30], image:'laser.webp', alt:'Насадка для лазерной эпиляции', illustrative:true},
];

export const showcase = {
  portrait: {image:'portrait.webp', alt:'Мастер готовит массажный стол', illustrative:true},
  about: {image:'practice.webp', alt:'Подготовка стола к процедуре', illustrative:true},
};

export const gallery = [
  {image:'studio.webp', label:'Кабинет', alt:'Массажный стол в комнате с оливковыми стенами', illustrative:true},
  {image:'workspace.webp', label:'Рабочее место', alt:'Сложенные полотенца и флакон масла', illustrative:true},
  {image:'practice.webp', label:'Подготовка к приёму', alt:'Руки мастера при подготовке массажного стола', illustrative:true},
];

export const certificates = []; // Элементы вида {image:'certificate.webp', label:'Название документа'}.
export const imageBase = 'assets/images/';
export const whatsapp = `https://wa.me/${contact.phone.replace(/\D/g, '')}`;
export const priceText = price => `${new Intl.NumberFormat('ru-RU').format(price)} ₽`;
export const durationText = duration => `${duration.join('–')} мин.`;
