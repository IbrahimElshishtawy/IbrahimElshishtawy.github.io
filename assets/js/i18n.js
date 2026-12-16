/* ============================================================
   IBRAHIM ELSHISHTAWY — PORTFOLIO ENGINE
   Bilingual Internationalization (i18n.js)
   English (LTR default) & Arabic (RTL)
   ============================================================ */

'use strict';

const I18N_TRANSLATIONS = {
  en: {
    lang_toggle: "AR",
    nav_home: "Home",
    nav_about: "About",
    nav_experience: "Experience",
    nav_projects: "Projects",
    nav_skills: "Skills",
    nav_education: "Education",
    nav_contact: "Contact",
    nav_cv: "Download CV",

    hero_availability: "Tanta, Egypt · Open to Remote Opportunities & Relocation",
    hero_role: "Flutter Developer | Mobile Software Engineer | Full-Stack Developer",
    hero_statement: "Software engineer specializing in Flutter & Dart, Clean Architecture, scalable state management, REST API integration, and full-stack web & backend engineering with Node.js, PHP, and React.js.",
    hero_cta_work: "Explore My Work",
    hero_cta_cv: "Download My CV",

    about_kicker: "ABOUT ME · PROFESSIONAL SUMMARY",
    about_title: "Engineering Scalable Mobile, Web & Backend Software",
    about_lead: "Delivering production-quality applications across e-commerce, real estate, social platforms, and business systems.",

    exp_kicker: "CAREER PROGRESSION · EXPERIENCE",
    exp_title: "Professional Experience",
    exp_lead: "Verified engineering roles spanning full-stack software development, web delivery, freelance mobile architecture, technical instruction, and formal Flutter training.",

    projects_kicker: "FEATURED WORK · EDITORIAL SHOWCASE",
    projects_title: "Flagship & Featured Projects",
    projects_lead: "Selected mobile applications, multi-vendor platforms, and hardware-integrated systems with transparent development statuses and verified stacks.",

    web_kicker: "WEB DEVELOPMENT PORTFOLIO",
    web_title: "Live Business Websites & Platforms",
    web_lead: "Production websites delivered across business domains for ProSetup and Cyberwise, presented in interactive browser frames with direct live links.",

    other_kicker: "SECONDARY GALLERY",
    other_title: "Other Projects",
    other_lead: "Additional mobile and software builds across utility, social, healthcare, and interactive categories.",

    skills_kicker: "TECHNICAL CAPABILITIES",
    skills_title: "Technical Skills & Architecture",
    skills_lead: "Structured across languages, mobile & web frameworks, state management, architectural patterns, cloud databases, and engineering tools.",

    edu_kicker: "ACADEMIC & LANGUAGE PROFILE",
    edu_title: "Education & Languages",
    edu_lead: "Computer science foundation, intensive mobile engineering training, and bilingual communication proficiency.",

    contact_kicker: "GET IN TOUCH",
    contact_title: "Let's Build Something Reliable Together",
    contact_lead: "Open to international remote roles, relocation opportunities, and serious software engineering collaborations across mobile, web, and backend systems.",
    contact_email_btn: "Send Email",
    contact_copy_btn: "Copy Email",
    contact_cv_btn: "Download CV",
    contact_wa_btn: "WhatsApp",
    footer_rights: "© 2026 Ibrahim Elshishtawy · Flutter Developer | Mobile Software Engineer | Full-Stack Developer"
  },

  ar: {
    lang_toggle: "EN",
    nav_home: "الرئيسية",
    nav_about: "نبذة عني",
    nav_experience: "الخبرات",
    nav_projects: "المشاريع",
    nav_skills: "المهارات",
    nav_education: "التعليم",
    nav_contact: "تواصل معي",
    nav_cv: "السيرة الذاتية",

    hero_availability: "طنطا، مصر · متاح للعمل عن بُعد والانتقال",
    hero_role: "مطور فلاتر | مهندس برمجيات موبايل | مطور Full-Stack",
    hero_statement: "مهندس برمجيات متخصص في Flutter وDart، والمعمارية النظيفة (Clean Architecture)، وإدارة الحالة، وتكامل REST APIs، وتطوير الويب والباك إند باستخدام Node.js وPHP وReact.js.",
    hero_cta_work: "استكشف أعمالي",
    hero_cta_cv: "تحميل السيرة الذاتية",

    about_kicker: "نبذة مهنية",
    about_title: "هندسة تطبيقات الموبايل والويب والأنظمة القابلة للتوسع",
    about_lead: "تقديم حلول برمجية وتطبيقات عملية في قطاعات التجارة الإلكترونية، العقارات، المنصات الاجتماعية، وأنظمة الأعمال.",

    exp_kicker: "المسار المهني والخبرات",
    exp_title: "الخبرات العملية",
    exp_lead: "خبرات موثقة في تطوير البرمجيات المتكاملة، تطوير مواقع الويب، تطبيقات الموبايل المستقلة، التدريس التقني، والتدريب المتخصص.",

    projects_kicker: "أبرز المشاريع الهندسية",
    projects_title: "المشاريع الرئيسية والمميزة",
    projects_lead: "تطبيقات موبايل ومنصات متعددة البائعين وأنظمة متكاملة مع العتاد ببيانات وحالات تطوير دقيقة وموثقة.",

    web_kicker: "معرض تطوير الويب",
    web_title: "مواقع ومنصات الأعمال المنشورة",
    web_lead: "مواقع ويب فعلية منشورة عبر مجالات أعمال متنوعة لصالح ProSetup وCyberwise مع روابط مباشرة.",

    other_kicker: "معرض ثانوي",
    other_title: "مشاريع أخرى",
    other_lead: "مجموعة إضافية من التطبيقات البرمجية في مجالات الخدمات، المحادثات، الصحة، والتطبيقات التفاعلية.",

    skills_kicker: "القدرات التقنية",
    skills_title: "المهارات التقنية والمعمارية",
    skills_lead: "مقسمة بوضوح إلى لغات البرمجة، أطر الموبايل والويب، إدارة الحالة، المعمارية، قواعد البيانات والسحابة، والأدوات الهندسية.",

    edu_kicker: "التعليم واللغات",
    edu_title: "التعليم واللغات",
    edu_lead: "أساس أكاديمي في تكنولوجيا المعلومات، وتدريب مكثف في تطوير تطبيقات الموبايل، وإتقان للغتين العربية والإنجليزية.",

    contact_kicker: "تواصل معي",
    contact_title: "لنعمل معاً على بناء برمجيات عالية الجودة",
    contact_lead: "متاح لفرص العمل عن بُعد الدولية، والانتقال، ومشاريع هندسة البرمجيات عبر الموبايل والويب والباك إند.",
    contact_email_btn: "إرسال بريد إلكتروني",
    contact_copy_btn: "نسخ البريد",
    contact_cv_btn: "تحميل السيرة الذاتية",
    contact_wa_btn: "واتساب",
    footer_rights: "© 2026 إبراهيم الشيشتاوي · مطور فلاتر | مهندس برمجيات موبايل | مطور Full-Stack"
  }
};

/* ── DEFAULT TO ENGLISH FOR INTERNATIONAL ENGINEERING PORTFOLIO ── */
let currentLang = localStorage.getItem('portfolio_lang') || 'en';

function applyLanguage(lang) {
  currentLang = lang === 'ar' ? 'ar' : 'en';
  localStorage.setItem('portfolio_lang', currentLang);

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

  const t = I18N_TRANSLATIONS[currentLang];
  if (!t) return;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      el.innerHTML = t[key];
    }
  });

  document.querySelectorAll('#lang-label, .lang-label').forEach(label => {
    label.textContent = t.lang_toggle;
  });

  document.body.classList.toggle('rtl-mode', currentLang === 'ar');

  // Re-render active case study overlay if open
  const overlay = document.getElementById('case-study-overlay');
  if (overlay && overlay.classList.contains('active') && typeof renderCaseStudy === 'function') {
    const activeId = window.currentActiveCaseStudyId;
    if (activeId && typeof PROJECTS_DATA !== 'undefined' && PROJECTS_DATA[activeId]) {
      renderCaseStudy(PROJECTS_DATA[activeId]);
    }
  }
}

function initLanguageSwitcher() {
  document.querySelectorAll('#lang-toggle-btn, .lang-toggle-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      applyLanguage(currentLang === 'en' ? 'ar' : 'en');
    });
  });

  applyLanguage(currentLang);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLanguageSwitcher);
} else {
  initLanguageSwitcher();
}

window.applyLanguage = applyLanguage;
window.I18N_TRANSLATIONS = I18N_TRANSLATIONS;
