/* ============================================================
   Rotaract@Work — Rotary District 9216
   script.js — minimal vanilla JS, no dependencies
   ------------------------------------------------------------
   1. Helpers
   2. Sticky nav blur on scroll
   3. Mobile menu
   4. Scroll reveal (IntersectionObserver)
   5. Animated stat counters
   6. Active nav link (scroll spy)
   7. FAQ accordion
   8. Mouse parallax (hero art)
   9. Scroll-to-top button
   10. Contact form (client-side validation)
   11. Footer year
   ============================================================ */

(function () {
  'use strict';

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 2. Sticky nav blur ---------- */
  const nav = $('#nav');
  const onScrollNav = () => {
    if (window.scrollY > 12) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive: true });

  /* ---------- 3. Mobile menu ---------- */
  const toggle = $('#navToggle');
  const menu = $('#mobileMenu');
  const setMenu = (open) => {
    toggle.classList.toggle('is-open', open);
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  $$('.mobile-menu__link, .mobile-menu__cta', menu).forEach(a =>
    a.addEventListener('click', () => setMenu(false))
  );
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false);
  });

  /* ---------- 4. Scroll reveal ---------- */
  const reveals = $$('.reveal');
  if (prefersReduced || !('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(el => io.observe(el));
  }

  /* ---------- 5. Animated stat counters ---------- */
  const counters = $$('[data-count]');
  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    if (prefersReduced) { el.textContent = target.toLocaleString() + suffix; return; }
    const duration = 1600;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      el.textContent = Math.round(target * eased).toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { animateCount(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(el => co.observe(el));
  } else {
    counters.forEach(animateCount);
  }

  /* ---------- 6. Active nav link (scroll spy) ---------- */
  const sections = $$('main section[id]');
  const navLinks = $$('.nav__link');
  const linkFor = (id) => navLinks.find(a => a.getAttribute('href') === '#' + id);
  if ('IntersectionObserver' in window) {
    const so = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(a => a.classList.remove('is-active'));
          const link = linkFor(entry.target.id);
          if (link) link.classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => so.observe(s));
  }

  /* ---------- 7. FAQ accordion ---------- */
  $$('.faq__item').forEach(item => {
    const btn = $('.faq__q', item);
    btn.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      $$('.faq__item').forEach(other => {
        other.classList.remove('is-open');
        $('.faq__q', other).setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- 8. Mouse parallax (hero art) ---------- */
  const stage = $('#artStage');
  if (stage && !prefersReduced && window.matchMedia('(hover: hover)').matches) {
    const layers = $$('.parallax', stage);
    let raf = null;
    stage.addEventListener('mousemove', (e) => {
      const rect = stage.getBoundingClientRect();
      const cx = (e.clientX - rect.left) / rect.width - 0.5;
      const cy = (e.clientY - rect.top) / rect.height - 0.5;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        layers.forEach(l => {
          const d = parseFloat(l.dataset.depth) || 0.1;
          l.style.transform = `translate(${cx * d * 60}px, ${cy * d * 60}px)`;
        });
      });
    });
    stage.addEventListener('mouseleave', () => {
      layers.forEach(l => { l.style.transform = ''; });
    });
  }

  /* ---------- 9. Scroll-to-top ---------- */
  const toTop = $('#toTop');
  const onScrollTop = () => toTop.classList.toggle('is-visible', window.scrollY > 600);
  onScrollTop();
  window.addEventListener('scroll', onScrollTop, { passive: true });
  toTop.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
  );

  /* ---------- 10. Contact form ---------- */
  const form = $('#joinForm');
  const note = $('#formNote');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#name');
      const email = $('#email');
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

      if (!name.value.trim() || !emailOk) {
        note.textContent = 'Please add your name and a valid email address.';
        note.classList.add('is-error');
        (!name.value.trim() ? name : email).focus();
        return;
      }
      note.classList.remove('is-error');
      note.textContent = `Thanks, ${name.value.trim().split(' ')[0]}! A coordinator will be in touch soon.`;
      form.reset();
    });
  }

  /* ---------- 11. Footer year ---------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
