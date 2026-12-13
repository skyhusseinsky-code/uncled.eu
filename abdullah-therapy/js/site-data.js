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
  {id:'classic', category:'massage', name:'Классический массаж', price:2000, duration:[40], image:'massage-real.webp', alt:'Сеанс массажа', illustrative:false},
  {id:'sport', category:'massage', name:'Спортивный массаж', price:2500, duration:[40,60], image:'sport.webp', alt:'Массажные ролики и полотенце', illustrative:true},
  {id:'full-body', category:'massage', name:'Массаж всего тела', price:3500, duration:null, image:'massage-real.webp', alt:'Сеанс массажа', illustrative:false},
  {id:'acupuncture', category:'extra', name:'Иглоукалывание', price:2000, duration:null},
  {id:'stones', category:'extra', name:'Стоун-терапия', price:800, duration:[60], image:'stones.webp', alt:'Базальтовые камни на полотенце', illustrative:true},
  {id:'blanket', category:'extra', name:'Термоодеяло', price:800, duration:[30,40], image:'blanket.webp', alt:'Сложенное термоодеяло', illustrative:true},
  {id:'honey', category:'massage', name:'Медовый массаж', price:800, duration:[30,40], image:'honey.webp', alt:'Мёд в чаше', illustrative:true},
  {id:'vacuum', category:'cupping', name:'Вакуумная терапия', price:800, duration:[30,40], image:'vacuum.webp', alt:'Банка для вакуумной терапии', illustrative:true},
  {id:'laser-underarms', category:'laser', name:'Лазер — подмышки', price:2000, duration:[15,30], image:'laser.webp', alt:'Насадка для лазерной эпиляции', illustrative:true},
  {id:'laser-beard', category:'laser', name:'Лазер — борода', price:1500, duration:[15,30], image:'laser.webp', alt:'Насадка для лазерной эпиляции', illustrative:true},
  {id:'laser-neck', category:'laser', name:'Лазер — шея', price:1000, duration:[15,30], image:'laser.webp', alt:'Насадка для лазерной эпиляции', illustrative:true},
];

export const showcase = {
  portrait: {image:'massage-real.webp', alt:'Абдулла Курбанов проводит массаж', illustrative:false},
  about: {image:'abdullah-about.webp', alt:'Абдулла Курбанов', illustrative:false},
};

export const gallery = [
  {image:'room-real.webp', label:'Кабинет', alt:'Массажный стол в кабинете', illustrative:false},
  {image:'table-real.webp', label:'Рабочее место', alt:'Стол и оборудование кабинета', illustrative:false},
  {image:'massage-real.webp', label:'Сеанс массажа', alt:'Абдулла Курбанов проводит массаж', illustrative:false},
  {image:'bodywork-3.webp', label:'После баночной процедуры', alt:'Следы от банок на спине', illustrative:false},
  {image:'bodywork-15.webp', label:'После баночной процедуры', alt:'Следы от банок в верхней части спины', illustrative:false},
  {image:'bodywork-20.webp', label:'После баночной процедуры', alt:'Следы от банок на спине после сеанса', illustrative:false},
];

export const reviews = [
  {video:'review-1.mp4', poster:'review-1.webp', label:'О визите к мастеру'},
  {video:'review-2.mp4', poster:'review-2.webp', label:'Впечатления после сеанса'},
  {video:'review-3.mp4', poster:'review-3.webp', label:'Массаж и вакуумная терапия'},
  {video:'review-4.mp4', poster:'review-4.webp', label:'После спортивных сборов'},
];

export const certificates = [
  {image:'certificate-movement.webp', label:'Основы безопасного движения'},
  {image:'certificate-cupping.webp', label:'Хиджама и вакуумная терапия'},
  {image:'certificate-massage.webp', label:'Классический массаж'},
];
export const imageBase = 'assets/images/';
export const whatsapp = `https://wa.me/${contact.phone.replace(/\D/g, '')}`;
export const priceText = price => `${new Intl.NumberFormat('ru-RU').format(price)} ₽`;
export const durationText = duration => duration ? `${duration.join('–')} мин.` : 'Уточняется при записи';
