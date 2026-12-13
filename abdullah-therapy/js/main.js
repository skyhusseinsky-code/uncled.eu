import {categories, certificates, contact, durationText, gallery, imageBase, priceText, reviews, services, showcase, whatsapp} from './site-data.js';

const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktop = window.matchMedia('(min-width: 970px)');
const select = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];

function renderContact() {
  const fields = {
    hours: `Ежедневно ${contact.opens}–${contact.closes}, ${contact.closedText}`,
    phone: contact.displayPhone,
    street: contact.street,
    address: contact.address,
    landmarks: contact.landmarks,
  };
  for (const [name, value] of Object.entries(fields)) {
    all(`[data-${name}]`).forEach(element => { element.textContent = value; });
  }
  all('[data-phone-link]').forEach(link => { link.href = `tel:${contact.phone}`; });
  const socials = [['WhatsApp', whatsapp], ['Telegram', contact.telegram], ['Instagram', contact.instagram]];
  for (const container of all('[data-social-links]')) {
    for (const [name, href] of socials) {
      const link = document.createElement('a');
      Object.assign(link, {textContent:name, href, target:'_blank', rel:'noopener noreferrer'});
      container.append(link);
    }
  }

  const point = contact.mapCoordinates?.join(',') || contact.address;
  const mapBase = 'https://yandex.ru/maps/?';
  select('#map-search').href = mapBase + new URLSearchParams({text:point});
  select('#map-route').href = mapBase + new URLSearchParams({rtext:`~${point}`, rtt:'auto'});
  if (contact.mapCoordinates && contact.mapEmbedUrl) {
    const map = select('#location-map');
    map.src = contact.mapEmbedUrl;
    map.hidden = false;
    select('#map-note').textContent = 'Постройте маршрут до кабинета.';
  }
}

function renderServices() {
  const list = select('#service-list');
  const filters = select('#filters');
  const status = select('#filter-status');
  const cards = new Map();
  for (const [index, service] of services.entries()) {
    const card = document.createElement('article');
    card.className = 'service-card';
    card.innerHTML = `
      <div class="service-photo"><img width="640" height="430" decoding="async"><span class="photo-tag">Иллюстрация</span></div>
      <div class="service-content">
        <h3></h3>
        <div class="service-meta"><strong></strong><span><i class="icon icon-clock" aria-hidden="true"></i><span></span></span></div>
        <button class="button button-outline" type="button" data-book>Записаться</button>
      </div>`;
    const image = card.querySelector('img');
    image.loading = index < 3 ? 'eager' : 'lazy';
    if (service.image) {
      image.src = imageBase + service.image;
      image.alt = service.illustrative ? `Иллюстрация: ${service.alt}` : service.alt;
      card.querySelector('.photo-tag').hidden = !service.illustrative;
    } else {
      card.classList.add('service-card-text');
      image.parentElement.remove();
    }
    card.querySelector('h3').textContent = service.name;
    card.querySelector('strong').textContent = priceText(service.price);
    card.querySelector('.service-meta span span').textContent = durationText(service.duration);
    const book = card.querySelector('button');
    book.dataset.book = service.id;
    book.setAttribute('aria-label', `Записаться: ${service.name}`);
    cards.set(service.id, card);
    list.append(card);
  }

  for (const category of categories) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter';
    button.textContent = category.label;
    button.dataset.category = category.id;
    button.setAttribute('aria-controls', list.id);
    button.setAttribute('aria-pressed', String(category.id === 'all'));
    filters.append(button);
  }
  let filterAnimation;
  filters.addEventListener('click', event => {
    const chosen = event.target.closest('button[data-category]');
    if (!chosen || chosen.getAttribute('aria-pressed') === 'true') return;
    filterAnimation?.revert();
    for (const button of filters.children) button.setAttribute('aria-pressed', String(button === chosen));
    const visible = [];
    for (const service of services) {
      const card = cards.get(service.id);
      card.hidden = chosen.dataset.category !== 'all' && service.category !== chosen.dataset.category;
      if (!card.hidden) visible.push(card);
    }
    status.textContent = `${chosen.textContent}. Найдено процедур: ${visible.length}.`;
    if (window.gsap && !motion.matches) {
      filterAnimation = window.gsap.from(visible, {opacity:0, y:8, duration:.3, stagger:.045, clearProps:'opacity,transform'});
    }
    requestAnimationFrame(() => window.ScrollTrigger?.refresh());
  });
  motion.addEventListener('change', () => filterAnimation?.revert());
}

function renderPhotos() {
  for (const [name, photo] of Object.entries(showcase)) {
    const image = select(`[data-photo="${name}"]`);
    image.src = imageBase + photo.image;
    image.alt = photo.illustrative ? `Иллюстрация: ${photo.alt}` : photo.alt;
    const tag = image.closest('figure').querySelector('.photo-tag');
    if (tag) tag.hidden = !photo.illustrative;
  }
  if (!certificates.length) return;
  const list = select('#certificate-list');
  list.replaceChildren();
  list.classList.add('certificate-images');
  for (const certificate of certificates) {
    const link = document.createElement('a');
    const image = document.createElement('img');
    Object.assign(link, {href:imageBase + certificate.image, target:'_blank', rel:'noopener noreferrer'});
    Object.assign(image, {src:link.href, loading:'lazy', alt:''});
    const label = document.createElement('span');
    label.textContent = certificate.label;
    link.append(image, label);
    list.append(link);
  }
}

function openDialog(dialog) {
  if (!dialog.open) dialog.showModal();
}

function setupDialogs() {
  for (const dialog of all('dialog')) {
    let pointerOnBackdrop = false;
    dialog.addEventListener('pointerdown', event => { pointerOnBackdrop = event.target === dialog; });
    dialog.addEventListener('click', event => {
      if (pointerOnBackdrop && event.target === dialog) dialog.close();
      pointerOnBackdrop = false;
    });
    dialog.addEventListener('close', () => document.body.classList.toggle('modal-open', Boolean(select('dialog[open]'))));
  }
  select('#privacy-open').addEventListener('click', () => {
    openDialog(select('#privacy'));
    document.body.classList.add('modal-open');
  });
}

function renderGallery() {
  const list = select('#gallery-list');
  const dialog = select('#lightbox');
  const photo = select('#lightbox-image');
  const title = select('#lightbox-title');
  select('#gallery-note').hidden = gallery.every(item => !item.illustrative);
  let current = 0;

  function show(index) {
    current = (index + gallery.length) % gallery.length;
    const item = gallery[current];
    photo.src = imageBase + item.image;
    photo.alt = item.alt;
    title.textContent = `${item.label}${item.illustrative ? ' · иллюстрация' : ''} · ${current + 1} из ${gallery.length}`;
  }

  for (const [index, item] of gallery.entries()) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-button';
    button.innerHTML = `<span class="gallery-picture"><img width="640" height="430" loading="lazy" decoding="async" alt=""><i class="icon icon-expand" aria-hidden="true"></i></span><span class="gallery-label"></span>`;
    button.querySelector('img').src = imageBase + item.image;
    button.querySelector('.gallery-label').textContent = item.label;
    button.setAttribute('aria-label', `Открыть фото: ${item.label}${item.illustrative ? ', иллюстрация' : ''}`);
    button.addEventListener('click', () => {
      show(index);
      openDialog(dialog);
      document.body.classList.add('modal-open');
    });
    list.append(button);
  }
  select('.lightbox-prev').addEventListener('click', () => show(current - 1));
  select('.lightbox-next').addEventListener('click', () => show(current + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
}

function renderReviews() {
  const list = select('#review-list');
  for (const review of reviews) {
    const card = document.createElement('article');
    card.className = 'review-card';
    const title = document.createElement('h3');
    title.textContent = review.label;
    const video = document.createElement('video');
    Object.assign(video, {controls:true, playsInline:true, preload:'none', poster:imageBase + review.poster});
    video.setAttribute('aria-label', review.label);
    video.src = `assets/video/${review.video}`;
    video.addEventListener('play', () => {
      for (const other of list.querySelectorAll('video')) {
        if (other !== video) other.pause();
      }
    });
    card.append(video, title);
    list.append(card);
  }
}

function setupNavigation() {
  const button = select('.menu-toggle');
  const nav = select('#main-nav');
  const anchors = [...nav.querySelectorAll('a')];
  const targets = anchors.map(link => select(link.hash));
  const progress = select('.scroll-progress');
  const header = select('.topbar');

  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    button.querySelector('span').textContent = open ? 'Закрыть меню' : 'Открыть меню';
    nav.classList.toggle('is-open', open);
  }

  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') === 'false'));
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!desktop.matches && link) {
      setOpen(false);
      const target = select(link.hash);
      target.setAttribute('tabindex', '-1');
      target.focus({preventScroll:true});
    }
    if (!desktop.matches && event.target.closest('[data-book]')) {
      setOpen(false);
      button.focus({preventScroll:true});
    }
  });
  desktop.addEventListener('change', () => setOpen(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open') && !select('dialog[open]')) {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener('pointerdown', event => {
    if (nav.classList.contains('is-open') && !header.contains(event.target)) setOpen(false);
  });

  let queued = false;
  function syncScroll() {
    queued = false;
    const root = document.documentElement;
    const total = root.scrollHeight - root.clientHeight;
    const fraction = Math.max(0, Math.min(1, total ? window.scrollY / total : 0));
    progress.style.transform = `scaleX(${fraction})`;
    const current = fraction === 1 ? targets.length - 1 : targets.findLastIndex(section => section.getBoundingClientRect().top <= header.offsetHeight + 50);
    anchors.forEach((link, index) => {
      if (index === Math.max(0, current)) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function scheduleScroll() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(syncScroll);
  }
  addEventListener('scroll', scheduleScroll, {passive:true});
  addEventListener('resize', scheduleScroll);
  new ResizeObserver(scheduleScroll).observe(document.body);
  syncScroll();
}

function setupMotion() {
  const {gsap, ScrollTrigger} = window;
  if (!gsap || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('.hero-reveal', {opacity:0, y:16, duration:.65, stagger:.09, ease:'power2.out', clearProps:'opacity,transform'});
    gsap.from('[data-hero-photo]', {opacity:0, y:18, duration:.85, ease:'power2.out', clearProps:'opacity,transform'});
    for (const element of all('[data-reveal]')) {
      gsap.from(element, {opacity:.72, y:13, duration:.55, ease:'power2.out', clearProps:'opacity,transform', scrollTrigger:{trigger:element, start:'top 94%', once:true}});
    }
  });
  media.add('(prefers-reduced-motion: no-preference) and (min-width: 970px)', () => {
    gsap.fromTo('.hero-image img', {scale:1.04, yPercent:0}, {yPercent:1.8, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
  });
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}

renderContact();
renderServices();
renderPhotos();
setupDialogs();
renderGallery();
renderReviews();
setupNavigation();
setupMotion();
select('#year').textContent = new Date().getFullYear();
