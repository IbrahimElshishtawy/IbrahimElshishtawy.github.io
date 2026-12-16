/* ============================================================
   IBRAHIM'S PORTFOLIO ASSISTANT — INTERACTIVE CONTACT CHATBOT
   Rule-based verified FAQ & recruiter/client routing assistant.
   Zero fabricated facts. Zero private leaks. Zero frontend keys.
   ============================================================ */

'use strict';

(function PortfolioChatbot() {
  const SESSION_KEY = 'ibrahim_assistant_history_v1';

  const LINKS = {
    cv: { label: 'Download CV (PDF)', url: 'https://drive.google.com/file/d/1OF0UQju78TaFkdQFEbPN2Ec816VPT_TN/view?usp=drive_link' },
    github: { label: 'GitHub Profile', url: 'https://github.com/IbrahimElshishtawy' },
    linkedin: { label: 'LinkedIn Profile', url: 'https://linkedin.com/in/ibrahim-el-shishtawy' },
    email: { label: 'Email Ibrahim', url: 'mailto:shishtawyhima@gmail.com' },
    whatsapp: { label: 'WhatsApp', url: 'https://wa.me/201223070571' },
    cyberwise: { label: 'Cyberwise', url: 'https://cyberwise-eg.com/' },
    prosetup: { label: 'ProSetup', url: 'https://pro-setup-platform.web.app/' },
    kitchenpro: { label: 'Kitchen Pro', url: 'https://kitchen-pro-eg.web.app/' },
    cobra: { label: 'Cobra A6508', url: 'https://cobra-a6508.web.app/' },
    aqar: { label: 'Aqar El Masryeen', url: 'https://aqar-el-masryeen-web.web.app/' },
    tosel: { label: 'Tosel', url: 'https://tosel.web.app/' }
  };

  const GREETING = {
    sender: 'bot',
    text: "Hello! I'm Ibrahim's virtual assistant. I can help you explore his projects, technical experience, services, and professional background. What would you like to know?",
    links: [LINKS.cv, LINKS.github, LINKS.linkedin, LINKS.email]
  };

  const SUGGESTIONS = [
    'About Ibrahim',
    'Flutter Development',
    'Full-Stack & Backend',
    'Featured Projects',
    'Experience',
    'Hiring & Contact',
    'Download CV'
  ];

  const INTENTS = [
    {
      id: 'cv',
      keywords: ['cv', 'resume', 'pdf', 'download', 'سيرة'],
      text: "You can view or download Ibrahim Elshishtawy's latest CV directly from Google Drive using the link below.",
      links: [LINKS.cv, LINKS.linkedin]
    },
    {
      id: 'contact',
      keywords: ['contact', 'email', 'phone', 'whatsapp', 'reach', 'call', 'location', 'tanta', 'تواصل'],
      text: "Ibrahim is based in Tanta, Egypt and is open to remote opportunities and relocation.\n\n• Email: shishtawyhima@gmail.com\n• Phone / WhatsApp: +20 1223070571\n• LinkedIn & GitHub linked below.",
      links: [LINKS.email, LINKS.whatsapp, LINKS.linkedin, LINKS.github]
    },
    {
      id: 'hiring',
      keywords: ['hire', 'hiring', 'collaborat', 'freelance', 'remote', 'relocat', 'available', 'service', 'work with', 'project inquiry'],
      text: "Ibrahim is open to international remote software engineering roles, relocation opportunities, and project collaborations across Flutter mobile apps, full-stack web platforms, and backend APIs. You can use the Project Inquiry form in the Contact section or email him directly.",
      links: [LINKS.email, LINKS.cv, LINKS.linkedin]
    },
    {
      id: 'flutter',
      keywords: ['flutter', 'dart', 'mobile', 'bloc', 'riverpod', 'redux', 'hive', 'sqlite', 'clean architecture', 'android', 'ios'],
      text: "Flutter & Dart mobile engineering is Ibrahim's core specialty. He builds cross-platform applications with Clean Architecture, SOLID principles, layered separation of concerns, BLoC / Cubit, Riverpod 2, Redux, Provider, GetX, REST APIs, Firebase (Auth, Firestore, FCM), Supabase, SQLite, and Hive. He has delivered 5+ freelance Flutter apps and scored 97% in NTI's 120+ hour Mobile App Development program.",
      links: [LINKS.github, LINKS.cv]
    },
    {
      id: 'backend',
      keywords: ['backend', 'node', 'express', 'php', 'laravel', 'mongodb', 'api', 'rest', 'websocket', 'database', 'supabase', 'firebase'],
      text: "On the backend, Ibrahim works with Node.js, Express.js, PHP, Laravel APIs, RESTful APIs, and WebSockets. For data and cloud services, he integrates MongoDB, SQLite, Hive, Firebase Authentication, Firestore, Firebase Cloud Messaging, Supabase, and Cloudinary.",
      links: [LINKS.github, LINKS.email]
    },
    {
      id: 'fullstack',
      keywords: ['full-stack', 'fullstack', 'web', 'react', 'website', 'prosetup', 'kitchen', 'cobra', 'aqar', 'tosel'],
      text: "Ibrahim develops full-stack web applications and business platforms using React.js, Node.js, and PHP. He has contributed to Cyberwise's official website and delivered five websites under ProSetup (ProSetup Platform, Kitchen Pro, Cobra A6508, Aqar El Masryeen, and Tosel).",
      links: [LINKS.prosetup, LINKS.cyberwise, LINKS.aqar, LINKS.kitchenpro, LINKS.cobra, LINKS.tosel]
    },
    {
      id: 'projects',
      keywords: ['project', 'deal one', 'cotoa', 'tolab', 'animal zone', 'bastan', 'portfolio', 'work', 'app', 'مشاريع'],
      text: "Key featured projects:\n\n• Deal One — Flagship multi-vendor marketplace (In Development, expected launch January 2027).\n• Cotoa — Hardware-integrated internet quota management system (Hardware Integration & Testing; internal details are private).\n• Tolab — Team collaboration suite (Flutter, Redux, Laravel APIs, WebSockets, FCM).\n• Animal Zone — Full-stack pet marketplace (Flutter, Node.js, Express, MongoDB, BLoC, JWT, Cloudinary).\n• Bastan — Offline-first Islamic companion app (Flutter, Hive, SQLite, FCM).\n• Live Web Portfolio — ProSetup, Cyberwise, Kitchen Pro, Cobra A6508, Aqar El Masryeen, Tosel.",
      links: [LINKS.github, LINKS.prosetup, LINKS.cyberwise]
    },
    {
      id: 'experience',
      keywords: ['experience', 'career', 'cyberwise', 'nti', 'instructor', 'python', 'mostaqbal', 'ittihad', 'history', 'job'],
      text: "Verified experience:\n\n• Cyberwise — Software Developer (June 2026 – Present): Flutter, Node.js, PHP, React.js, Cyberwise website, Gouna New (awaiting publication), internal attendance system (private), and Cotoa (hardware integration & testing).\n• ProSetup — Web Development & Digital Marketing (November 2026 – Present): Delivered 5 business websites.\n• Freelance Flutter Developer (June 2025 – Present, Remote): 5+ Flutter apps.\n• Technical Instructor — Mostaqbal Watan Party (Aug–Oct 2026) & Ittihad Bashabha (Nov 2026–Feb 2027): Python GUI lectures & workshops.\n• NTI — Mobile App Developer Trainee (Aug–Sep 2024): 120+ hours, 97% score.",
      links: [LINKS.cyberwise, LINKS.prosetup, LINKS.cv]
    },
    {
      id: 'about',
      keywords: ['about', 'who', 'ibrahim', 'education', 'university', 'tanta', 'degree', 'language', 'skill', 'summary'],
      text: "Ibrahim Elshishtawy is a Flutter Developer, Mobile Software Engineer, and Full-Stack Developer based in Tanta, Egypt. He holds a B.Sc. in Information Technology from the Faculty of Computers & Information, Tanta University (2026), speaks Arabic (Native) and English (Professional Working Proficiency), and builds scalable mobile, web, and backend software.",
      links: [LINKS.cv, LINKS.linkedin, LINKS.github]
    }
  ];

  function resolveAnswer(query) {
    const q = (query || '').toLowerCase().trim();
    if (!q) return null;

    // Check private/confidential project probes
    if (q.includes('attendance') && (q.includes('code') || q.includes('link') || q.includes('repo') || q.includes('access'))) {
      return {
        sender: 'bot',
        text: "The internal attendance and check-in/check-out management system developed at Cyberwise is a Private Internal Project and is not publicly released, so internal details cannot be shared.",
        links: [LINKS.email]
      };
    }

    for (const intent of INTENTS) {
      if (intent.keywords.some(kw => q.includes(kw))) {
        return { sender: 'bot', text: intent.text, links: intent.links };
      }
    }

    return {
      sender: 'bot',
      text: "I don't have verified information on that specific question. To get an accurate answer directly from Ibrahim, please send him an email or connect on LinkedIn.",
      links: [LINKS.email, LINKS.linkedin, LINKS.cv]
    };
  }

  function escapeHTML(str) {
    return str.replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function init() {
    const fab = document.getElementById('chatbot-fab');
    const panel = document.getElementById('chatbot-panel');
    const closeBtn = document.getElementById('chatbot-close-btn');
    const messagesEl = document.getElementById('chatbot-messages');
    const suggestionsEl = document.getElementById('chatbot-suggestions');
    const form = document.getElementById('chatbot-form');
    const input = document.getElementById('chatbot-input');

    if (!fab || !panel || !messagesEl || !form || !input) return;

    let history = [];
    try {
      const saved = sessionStorage.getItem(SESSION_KEY);
      history = saved ? JSON.parse(saved) : [];
    } catch {
      history = [];
    }

    if (!Array.isArray(history) || history.length === 0) {
      history = [GREETING];
    }

    function saveHistory() {
      try {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(history.slice(-30)));
      } catch { /* ignore storage quota */ }
    }

    function appendMessageDOM(msg) {
      const div = document.createElement('div');
      div.className = `chat-msg ${msg.sender === 'user' ? 'chat-msg-user' : 'chat-msg-bot'}`;

      const textHtml = escapeHTML(msg.text).replace(/\n/g, '<br>');
      let html = `<div>${textHtml}</div>`;

      if (msg.links && msg.links.length) {
        html += `<div class="chat-msg-links">${msg.links.map(l => `
          <a href="${l.url}" ${l.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="chat-link-chip">
            <span>${escapeHTML(l.label)}</span>
            <i class="fas fa-arrow-up-right-from-square text-[9px]" aria-hidden="true"></i>
          </a>
        `).join('')}</div>`;
      }

      div.innerHTML = html;
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function renderAll() {
      messagesEl.innerHTML = '';
      history.forEach(appendMessageDOM);
    }

    function showTyping() {
      const el = document.createElement('div');
      el.id = 'chatbot-typing';
      el.className = 'chat-msg chat-msg-bot';
      el.setAttribute('aria-label', 'Assistant is typing');
      el.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
      messagesEl.appendChild(el);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function hideTyping() {
      document.getElementById('chatbot-typing')?.remove();
    }

    function handleQuery(text) {
      const cleaned = text.trim();
      if (!cleaned) return;

      const userMsg = { sender: 'user', text: cleaned };
      history.push(userMsg);
      appendMessageDOM(userMsg);
      saveHistory();

      showTyping();
      setTimeout(() => {
        hideTyping();
        const reply = resolveAnswer(cleaned);
        if (reply) {
          history.push(reply);
          appendMessageDOM(reply);
          saveHistory();
        }
      }, 320);
    }

    // Populate quick suggestions
    if (suggestionsEl) {
      suggestionsEl.innerHTML = SUGGESTIONS.map(label => `
        <button type="button" class="chat-suggestion-btn" data-chat-prompt="${escapeHTML(label)}">${escapeHTML(label)}</button>
      `).join('');

      suggestionsEl.querySelectorAll('.chat-suggestion-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          handleQuery(btn.getAttribute('data-chat-prompt') || '');
        });
      });
    }

    renderAll();

    function openPanel() {
      panel.classList.add('open');
      panel.setAttribute('aria-hidden', 'false');
      fab.setAttribute('aria-expanded', 'true');
      setTimeout(() => input.focus(), 120);
    }

    function closePanel() {
      panel.classList.remove('open');
      panel.setAttribute('aria-hidden', 'true');
      fab.setAttribute('aria-expanded', 'false');
    }

    fab.addEventListener('click', () => {
      panel.classList.contains('open') ? closePanel() : openPanel();
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closePanel);
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && panel.classList.contains('open')) {
        closePanel();
        fab.focus();
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value;
      input.value = '';
      handleQuery(val);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
