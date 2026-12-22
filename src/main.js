import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const header = $('.site-header');
const menuToggle = $('.menu-toggle');
const mobileNav = $('#mobile-nav');
const bookingDialog = $('#booking-dialog');
const bookingForm = $('#booking-form');
const interestSelect = $('#contact-interest');
const bookingStatus = $('#booking-status');

// Actual contact published on the clinic's official Linktree, with Brazil's DDI.
const WHATSAPP = 'https://wa.me/5594992837000';

function setMenu(open, restoreFocus = false) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  mobileNav.classList.toggle('is-open', open);
  mobileNav.inert = !open;
  if (restoreFocus) menuToggle.focus();
}

menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  setMenu(open);
  if (open) $('a', mobileNav).focus({ preventScroll: true });
});

mobileNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false, true);
  }
});

document.addEventListener('click', (event) => {
  if (menuToggle.getAttribute('aria-expanded') === 'true' && !header.contains(event.target)) {
    setMenu(false);
  }
});

const mobileBreakpoint = window.matchMedia('(max-width: 760px)');
mobileBreakpoint.addEventListener('change', () => setMenu(false));

function openDialog(dialog, opener) {
  if (!dialog || dialog.open) return;
  setMenu(false);
  dialog._opener = opener?.closest('#mobile-nav') ? menuToggle : opener;
  document.body.classList.add('modal-open');
  dialog.showModal();
  if (!motionPreference.matches) {
    gsap.fromTo(dialog, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out', clearProps: 'transform,opacity' });
  }
}

$$('dialog').forEach((dialog) => {
  $('[data-close-dialog]', dialog).addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    // A click within empty dialog space must not be mistaken for its backdrop.
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    dialog._opener?.focus({ preventScroll: true });
  });
});

document.addEventListener('click', (event) => {
  const bookingLink = event.target.closest('[data-booking]');
  if (bookingLink && !event.ctrlKey && !event.metaKey && !event.shiftKey && event.button === 0) {
    event.preventDefault();
    const wanted = bookingLink.dataset.interest || 'Uma avaliação';
    interestSelect.value = [...interestSelect.options].some((option) => option.value === wanted) ? wanted : 'Uma avaliação';
    bookingStatus.textContent = '';
    openDialog(bookingDialog, bookingLink);
    return;
  }
  const dialogLink = event.target.closest('[data-open-dialog]');
  if (dialogLink) openDialog(document.getElementById(dialogLink.dataset.openDialog), dialogLink);
});

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const firstName = $('#contact-name').value.trim().slice(0, 80);
  const interest = interestSelect.value;
  const message = `Olá, equipe Somma!${firstName ? ` Meu nome é ${firstName}.` : ''} Gostaria de conversar sobre ${interest.toLocaleLowerCase('pt-BR')} e saber como marcar uma avaliação.`;
  const destination = `${WHATSAPP}?${new URLSearchParams({ text: message })}`;
  // A user gesture opens the chat composer. The website never sends a message.
  window.open(destination, '_blank', 'noopener,noreferrer');
  bookingStatus.replaceChildren();
  const text = document.createTextNode('Se o WhatsApp não abriu, ');
  const fallback = document.createElement('a');
  fallback.href = destination;
  fallback.target = '_blank';
  fallback.rel = 'noopener noreferrer';
  fallback.textContent = 'continue por este link.';
  bookingStatus.append(text, fallback);
});

const treatments = {
  cirurgia: {
    kicker: 'CUIDAR TAMBÉM É TRAZER TRANQUILIDADE',
    title: ['Mais clareza.', 'Menos apreensão.'],
    copy: 'Avaliação e planejamento para cirurgias da boca e extração dos sisos, com orientações para cada etapa. A clínica também oferece cirurgias com sedação, conforme avaliação e indicação profissional.',
    interest: 'Cirurgia e sisos',
    point: [331, 298],
  },
  dtm: {
    kicker: 'UM OLHAR ATENTO PARA O QUE VOCÊ SENTE',
    title: ['Sua dor merece', 'ser ouvida.'],
    copy: 'DTM, bruxismo e dores faciais fazem parte do cuidado da Somma. O ponto de partida é uma avaliação para entender a sua história e conversar sobre as possibilidades de acompanhamento.',
    interest: 'DTM e bruxismo',
    point: [216, 223],
  },
  implantes: {
    kicker: 'PLANEJAMENTO PARA CUIDAR DE CADA DETALHE',
    title: ['Seu sorriso.', 'Um olhar individual.'],
    copy: 'Os implantes dentários estão entre as áreas de atuação da Somma. Conheça, em uma avaliação, as possibilidades de reabilitação e o planejamento adequado às suas necessidades.',
    interest: 'Implantes',
    point: [348, 270],
  },
  face: {
    kicker: 'CONHECIMENTO DEDICADO À SAÚDE DA FACE',
    title: ['Cuidado que olha', 'para o todo.'],
    copy: 'Cirurgia bucomaxilofacial, traumatismos e implantes faciais integram as áreas divulgadas pela clínica. Converse com as especialistas para compreender a avaliação e as indicações para cada caso.',
    interest: 'Trauma e face',
    point: [296, 147],
  },
};

const tabs = $$('.treatment-tab');
const panel = $('#treatment-panel');
let activeTreatment = 'cirurgia';

function selectTreatment(tab, moveFocus = false) {
  const key = tab.dataset.treatment;
  const treatment = treatments[key];
  if (!treatment) return;
  tabs.forEach((item) => {
    const selected = item === tab;
    item.classList.toggle('is-active', selected);
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  if (moveFocus) tab.focus({ preventScroll: true });
  if (activeTreatment === key) return;
  activeTreatment = key;
  panel.setAttribute('aria-labelledby', tab.id);
  $('.treatment-kicker', panel).textContent = treatment.kicker;
  const title = $('h3', panel);
  title.replaceChildren(document.createTextNode(treatment.title[0]), document.createElement('br'), document.createTextNode(treatment.title[1]));
  $('p', panel).textContent = treatment.copy;
  $('[data-booking]', panel).dataset.interest = treatment.interest;
  const dot = $('.face-point');
  const ring = $('.face-point-ring');
  if (!motionPreference.matches) {
    gsap.killTweensOf(panel);
    gsap.fromTo(panel, { opacity: 0.3, y: 7 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out', clearProps: 'opacity,transform' });
    gsap.to([dot, ring], { attr: { cx: treatment.point[0], cy: treatment.point[1] }, duration: 0.5, ease: 'power2.inOut', overwrite: true });
  } else {
    [dot, ring].forEach((element) => {
      element.setAttribute('cx', treatment.point[0]);
      element.setAttribute('cy', treatment.point[1]);
    });
  }
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTreatment(tab));
  tab.addEventListener('keydown', (event) => {
    let next;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      selectTreatment(tabs[next], true);
    }
  });
});

// Ordinary anchors stay ordinary: no wheel interception, virtual scrolling or pinning.
const navigationLinks = $$('.desktop-nav a');
const sections = navigationLinks.map((link) => $(link.getAttribute('href'))).filter(Boolean);
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navigationLinks.forEach((link) => {
      const current = link.getAttribute('href') === `#${entry.target.id}`;
      link.classList.toggle('is-current', current);
      if (current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-18% 0px -52% 0px', threshold: 0 });
sections.forEach((section) => sectionObserver.observe(section));

let scrollFrame = 0;
function updateScrollUI() {
  scrollFrame = 0;
  header.classList.toggle('is-scrolled', window.scrollY > 24);
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  $('.reading-progress').style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / Math.max(1, maxScroll)))})`;
}
window.addEventListener('scroll', () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollUI);
}, { passive: true });
window.addEventListener('resize', updateScrollUI, { passive: true });
updateScrollUI();

const media = gsap.matchMedia();
media.add({ animate: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 761px)' }, (context) => {
  const { animate, desktop } = context.conditions;
  if (!animate) return;

  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro.from('.title-line > *', { yPercent: 110, opacity: 0.25, duration: 1.05, stagger: 0.09 }, 0.1)
    .from('.hero-enter', { opacity: 0, y: 14, duration: 0.75, stagger: 0.08, clearProps: 'opacity,transform' }, 0.25)
    .from('.hero-visual', { opacity: 0, duration: 1.0, clearProps: 'opacity' }, 0.1)
    .from('.hero-floating-card', { opacity: 0, duration: 0.8 }, 0.8);

  gsap.utils.toArray('.reveal').forEach((element) => {
    // Content remains visible without JS. Already-passed content isn't hidden
    // when opening a deep link or when the viewport changes.
    if (element.getBoundingClientRect().bottom < 0) return;
    gsap.from(element, {
      y: desktop ? 27 : 17,
      opacity: 0,
      duration: 0.72,
      ease: 'power2.out',
      clearProps: 'opacity,transform',
      scrollTrigger: { trigger: element, start: 'top 94%', once: true },
    });
  });

  if (desktop) {
    $$('[data-parallax]').forEach((element) => {
      const distance = Math.max(-25, Math.min(25, Number(element.dataset.parallax)));
      const trigger = element.closest('section');
      gsap.fromTo(element, { y: -distance / 2 }, {
        y: distance,
        ease: 'none',
        scrollTrigger: { trigger, start: 'top top', end: 'bottom top', scrub: 0.45 },
      });
    });
    gsap.fromTo('.face-scan', { y: -20 }, { y: 35, ease: 'none', scrollTrigger: { trigger: '.treatment-art', start: 'top 85%', end: 'bottom 15%', scrub: 0.6 } });
    gsap.fromTo('.manifesto-lines', { x: -10 }, { x: 35, ease: 'none', scrollTrigger: { trigger: '.manifesto', start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
  }

  return () => {
    // gsap.matchMedia restores created animations when breakpoints or the
    // operating system's reduced-motion preference change.
  };
});

// Refresh after fonts and decoded images settle; no permanent animation loop.
document.fonts.ready.then(() => ScrollTrigger.refresh());
$$('img').forEach((image) => {
  if (!image.complete) image.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
});
$$('details').forEach((details) => {
  details.addEventListener('toggle', () => {
    ScrollTrigger.refresh();
    updateScrollUI();
  });
});

// Keep the published concept's year explicit; do not depend on a visitor's clock.
$('#year').textContent = '2026';
