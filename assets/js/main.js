const body = document.body;
const header = document.querySelector('.site-header');
const progressBar = document.querySelector('.site-progress span');
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');
const navLinks = Array.from(document.querySelectorAll('.main-nav a'));
const revealItems = document.querySelectorAll('.reveal');
const yearEl = document.getElementById('year');
const form = document.getElementById('leadForm');
const filterButtons = document.querySelectorAll('[data-filter]');
const projectCards = document.querySelectorAll('.project-card');

const whatsappNumber = '201000019616';

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

function updateScrollState() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  const progress = max > 0 ? (window.scrollY / max) * 100 : 0;

  if (progressBar) progressBar.style.width = `${progress}%`;
  if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
}

window.addEventListener('scroll', updateScrollState, { passive: true });
updateScrollState();

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = body.classList.toggle('menu-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      body.classList.remove('menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16, rootMargin: '0px 0px -40px 0px' });

revealItems.forEach((item) => revealObserver.observe(item));

const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { threshold: 0.35 });

sections.forEach((section) => navObserver.observe(section));

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.toggle('active', btn === button));

    projectCards.forEach((card) => {
      const isVisible = selected === 'all' || card.dataset.category === selected;
      card.classList.toggle('is-hidden', !isVisible);
      if (isVisible) {
        requestAnimationFrame(() => card.classList.add('in-view'));
      }
    });
  });
});

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get('name')?.trim() || 'عميل جديد';
    const phone = data.get('phone')?.trim() || 'غير محدد';
    const project = data.get('project')?.trim() || 'غير محدد';
    const message = data.get('message')?.trim() || 'لا يوجد تفاصيل إضافية';

    const lines = [
      'مرحبًا O Plus، محتاج استشارة بخصوص مشروع تشطيب / تصميم.',
      `الاسم: ${name}`,
      `رقم الهاتف: ${phone}`,
      `نوع المشروع: ${project}`,
      `التفاصيل: ${message}`
    ];

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
  });
}
