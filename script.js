/* Настройки проекта: вставьте ссылку на диалог сообщества VK после того, как узнаете адрес группы. */
const SITE_CONFIG = {
  studioName: 'Nail Studio',
  vkMessageUrl: '', // пример: 'https://vk.me/your_community'
  vkPublicUrl: ''   // публичная ссылка на группу, если есть
};

const form = document.getElementById('booking-form');
const result = document.getElementById('booking-result');
const preview = document.getElementById('booking-message-preview');
const copyButton = document.getElementById('copy-message');
const openVk = document.getElementById('open-vk');
const hint = document.getElementById('result-hint');

function buildBookingMessage(data) {
  const lines = [
    `Здравствуйте! Хочу записаться на маникюр в ${SITE_CONFIG.studioName}.`,
    data.name ? `Меня зовут: ${data.name}.` : '',
    `Интересует: ${data.service}.`,
    data.date ? `Удобное время: ${data.date}.` : '',
    data.message ? `Пожелания: ${data.message}` : '',
    'Подскажите, пожалуйста, свободное время и стоимость.'
  ].filter(Boolean);
  return lines.join('\n');
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  if (!data.service) return;

  const message = buildBookingMessage(data);
  preview.value = message;
  result.hidden = false;
  hint.textContent = SITE_CONFIG.vkMessageUrl
    ? 'Скопируйте текст и отправьте его в открывшемся диалоге VK.'
    : 'Демо-режим: добавьте ссылку vk.me/ваше_сообщество в SITE_CONFIG в файле script.js, чтобы подключить переход в VK.';
  openVk.hidden = !SITE_CONFIG.vkMessageUrl;
  if (SITE_CONFIG.vkMessageUrl) openVk.href = SITE_CONFIG.vkMessageUrl;
  result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  // Open VK directly in the user gesture, before awaiting clipboard permission.
  if (SITE_CONFIG.vkMessageUrl) window.open(SITE_CONFIG.vkMessageUrl, '_blank', 'noopener,noreferrer');

  try {
    await navigator.clipboard.writeText(message);
    hint.textContent = SITE_CONFIG.vkMessageUrl
      ? 'Текст скопирован. Откройте диалог VK и вставьте сообщение.'
      : 'Текст заявки скопирован. Когда появится группа, подключим переход в VK.';
  } catch (_) {
    // В некоторых браузерах копирование доступно только по отдельному нажатию кнопки.
  }
});

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(preview.value);
    hint.textContent = 'Скопировано. Теперь можно вставить сообщение в VK.';
  } catch (_) {
    preview.focus();
    preview.select();
    hint.textContent = 'Выделите текст и скопируйте его сочетанием клавиш.';
  }
});

// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Portfolio lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxTitle = document.getElementById('lightbox-title');
const closeLightbox = () => {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
};
document.querySelectorAll('.portfolio-card').forEach((card) => card.addEventListener('click', () => {
  lightboxImage.src = card.dataset.image;
  lightboxImage.alt = card.dataset.title;
  lightboxTitle.textContent = card.dataset.title + ' · демонстрационный пример';
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
}));
document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeLightbox(); });

document.getElementById('year').textContent = new Date().getFullYear();
