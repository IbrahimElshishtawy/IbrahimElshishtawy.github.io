/* ============================================================
   IBRAHIM ELSHISHTAWY — PORTFOLIO ENGINE v4.0
   Instant-Load Application Bootstrapper (No Blocking Splash)
   ============================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initProjectCards();
  initCaseStudyOverlay();
  initScrollTimeline();
  initScrollHeader();
  initActiveNavObserver();
  initCopyEmailButton();
  initMobileModeToggle();
  initImageSkeletons();
  initContactInquiryForm();

  // Initialize lightweight scroll-triggered reveals immediately (no splash delay)
  if (typeof setupScrollTriggers === 'function') {
    setupScrollTriggers();
  }
});

/* ── MOBILE MENU TOGGLE ─────────────────────────────────────── */
function closeMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const btn = document.getElementById('mobile-menu-btn');
  if (!menu || !btn) return;
  menu.classList.remove('active');
  btn.setAttribute('aria-expanded', 'false');
}
window.closeMobileMenu = closeMobileMenu;

const mobBtn = document.getElementById('mobile-menu-btn');
if (mobBtn) {
  mobBtn.addEventListener('click', function () {
    const menu = document.getElementById('mobile-menu');
    if (!menu) return;
    const isOpen = menu.classList.toggle('active');
    this.setAttribute('aria-expanded', isOpen.toString());
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMobileMenu();
    if (typeof closeCaseStudy === 'function') closeCaseStudy();
  }
});

/* ── PROJECT CASE-STUDY TRIGGERS ────────────────────────────── */
function initProjectCards() {
  document.querySelectorAll('.project-card[data-project]').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      if (typeof openCaseStudy === 'function') openCaseStudy(card);
    });
    card.addEventListener('keydown', (e) => {
      if (e.target.closest('a')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (typeof openCaseStudy === 'function') openCaseStudy(card);
      }
    });
  });
}

function initCaseStudyOverlay() {
  const closeBtn = document.getElementById('close-overlay-btn');
  if (closeBtn && typeof closeCaseStudy === 'function') {
    closeBtn.addEventListener('click', closeCaseStudy);
  }
  const overlay = document.getElementById('case-study-overlay');
  if (overlay && typeof closeCaseStudy === 'function') {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeCaseStudy();
    });
  }
}

/* ── SKELETON IMAGE LOADING (ZERO LAYOUT SHIFT) ─────────────── */
function initImageSkeletons() {
  document.querySelectorAll('.img-skeleton').forEach(wrapper => {
    const img = wrapper.querySelector('img');
    if (!img) {
      wrapper.classList.add('is-loaded');
      return;
    }
    const markLoaded = () => wrapper.classList.add('is-loaded');
    if (img.complete && img.naturalWidth > 0) {
      markLoaded();
    } else {
      img.addEventListener('load', markLoaded, { once: true });
      img.addEventListener('error', markLoaded, { once: true });
    }
  });
}

/* ── CONTACT & PROJECT INQUIRY FORM ─────────────────────────── */
function initContactInquiryForm() {
  const form = document.getElementById('contact-inquiry-form');
  if (!form) return;

  const nameEl = document.getElementById('inq-name');
  const emailEl = document.getElementById('inq-email');
  const typeEl = document.getElementById('inq-type');
  const msgEl = document.getElementById('inq-message');
  const errName = document.getElementById('err-name');
  const errEmail = document.getElementById('err-email');
  const errMsg = document.getElementById('err-message');
  const feedback = document.getElementById('inquiry-feedback');
  const copyBtn = document.getElementById('copy-inquiry-btn');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validate() {
    let valid = true;

    const nameOk = (nameEl.value || '').trim().length >= 2;
    nameEl.classList.toggle('input-error', !nameOk);
    errName.classList.toggle('visible', !nameOk);
    if (!nameOk) valid = false;

    const emailOk = emailPattern.test((emailEl.value || '').trim());
    emailEl.classList.toggle('input-error', !emailOk);
    errEmail.classList.toggle('visible', !emailOk);
    if (!emailOk) valid = false;

    const msgOk = (msgEl.value || '').trim().length >= 15;
    msgEl.classList.toggle('input-error', !msgOk);
    errMsg.classList.toggle('visible', !msgOk);
    if (!msgOk) valid = false;

    return valid;
  }

  function buildPayload() {
    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const type = typeEl.value;
    const message = msgEl.value.trim();
    const subject = `[Portfolio Inquiry] ${type} — ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\nInquiry Type: ${type}\n\nMessage:\n${message}`;
    return { subject, body };
  }

  function showFeedback(html, isSuccess) {
    feedback.classList.remove('hidden');
    feedback.className = isSuccess
      ? 'p-4 rounded-xl text-xs leading-relaxed border bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
      : 'p-4 rounded-xl text-xs leading-relaxed border bg-rose-500/10 border-rose-500/30 text-rose-300';
    feedback.innerHTML = html;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) {
      showFeedback('Please fix the highlighted fields above before sending your inquiry.', false);
      return;
    }

    const { subject, body } = buildPayload();
    const mailtoUrl = `mailto:shishtawyhima@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;

    showFeedback(
      '<strong>Email client opened with your structured inquiry.</strong> If your browser did not open a mail app, click <em>Copy Formatted Inquiry</em> and send it directly to <code>shishtawyhima@gmail.com</code>.',
      true
    );
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!validate()) {
        showFeedback('Please complete the required fields first to copy your formatted inquiry.', false);
        return;
      }
      const { subject, body } = buildPayload();
      const fullText = `To: shishtawyhima@gmail.com\nSubject: ${subject}\n\n${body}`;
      try {
        await navigator.clipboard.writeText(fullText);
        showFeedback('<strong>Formatted inquiry copied to clipboard.</strong> Paste it into any email client and send to <code>shishtawyhima@gmail.com</code>.', true);
      } catch {
        showFeedback('Could not access clipboard automatically. Please use <em>Compose &amp; Send via Email</em> or email <code>shishtawyhima@gmail.com</code> directly.', false);
      }
    });
  }
}

/* ── TIMELINE SCROLL PROGRESS ───────────────────────────────── */
function initScrollTimeline() {
  const progress = document.querySelector('.timeline-progress');
  const track = document.querySelector('.timeline-track');
  if (!progress || !track) return;

  const update = () => {
    const r = track.getBoundingClientRect();
    const offset = window.innerHeight * 0.7;
    const start = r.top - offset;
    const pct = start < 0 ? (Math.abs(start) / r.height) * 100 : 0;
    progress.style.height = `${Math.max(0, Math.min(100, pct))}%`;
  };

  window.addEventListener('scroll', update, { passive: true });
}

/* ── FLOATING HEADER RESIZING ───────────────────────────────── */
function initScrollHeader() {
  const header = document.getElementById('main-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      header.style.paddingTop = '8px';
      header.style.paddingBottom = '8px';
    } else {
      header.style.paddingTop = '';
      header.style.paddingBottom = '';
    }
  }, { passive: true });
}

/* ── ACTIVE NAVIGATION SCROLL-SPY ───────────────────────────── */
function initActiveNavObserver() {
  const navLinks = document.querySelectorAll('header nav a[data-section]');
  if (!navLinks.length || !('IntersectionObserver' in window)) return;

  const sections = Array.from(navLinks)
    .map(link => document.getElementById(link.getAttribute('data-section')))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active-section', link.getAttribute('data-section') === id);
        });
      }
    });
  }, { rootMargin: '-28% 0px -55% 0px', threshold: 0.01 });

  sections.forEach(sec => observer.observe(sec));
}

/* ── ONE-CLICK COPY EMAIL ───────────────────────────────────── */
function initCopyEmailButton() {
  const btn = document.getElementById('copy-email-btn');
  const label = document.getElementById('copy-email-label');
  if (!btn || !label) return;

  btn.addEventListener('click', async () => {
    const email = btn.getAttribute('data-email') || 'shishtawyhima@gmail.com';
    const original = label.textContent;
    try {
      await navigator.clipboard.writeText(email);
      label.textContent = document.documentElement.lang === 'ar' ? 'تم النسخ ✓' : 'Copied ✓';
    } catch {
      label.textContent = email;
    }
    setTimeout(() => { label.textContent = original; }, 2200);
  });
}

/* ── MOBILE LIGHT/DARK MODE FORWARDING ──────────────────────── */
function initMobileModeToggle() {
  const mobileBtn = document.getElementById('mobile-mode-toggle-btn');
  const desktopBtn = document.getElementById('mode-toggle-btn');
  if (!mobileBtn || !desktopBtn) return;

  mobileBtn.addEventListener('click', () => {
    desktopBtn.click();
  });
}
