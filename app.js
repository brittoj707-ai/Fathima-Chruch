/* ============================================================
   OUR LADY OF FATIMA SHRINE — MAIN APPLICATION JAVASCRIPT
   ============================================================ */

'use strict';

// ============================================================
// DEFAULT DATA (editable via Admin Dashboard)
// ============================================================

const DEFAULT_DATA = {

  // ---------- HISTORY: St. Ignatius of Loyola ----------
  historyIgnatius: [
    { year: '1786', title: 'British Conquest & First Chapel', text: 'British conquest of Baramahal region. Early Catholic settlers from Elathagiri and Veppanahalli established a small chapel dedicated to St. Ignatius of Loyola.' },
    { year: '1832', title: 'Larger Church Structure', text: 'A larger church structure was built to accommodate the growing Catholic population in Krishnagiri.' },
    { year: '1925', title: 'Present St. Ignatius Church Built', text: 'Construction of the present St. Ignatius Church was completed, marking a new era for the Catholic community.' },
    { year: '17 July 1925', title: 'First Holy Mass Celebrated', text: 'First Holy Mass was celebrated in the newly constructed St. Ignatius Church, a historic milestone for the parish.' },
    { year: '1930', title: 'Parish Under Diocese of Salem', text: 'Krishnagiri became a parish under the newly formed Diocese of Salem, establishing formal ecclesiastical governance.' },
    { year: '1972', title: 'Shift to Fatima Church', text: 'Parish activities shifted to the newly constructed Fatima Church, marking the beginning of a new chapter for the community.' },
    { year: '2017', title: 'Historic Church Renovated', text: 'The historic St. Ignatius Church was renovated and reopened for public worship, preserving its rich heritage for future generations.' }
  ],

  // ---------- HISTORY: Our Lady of Fatima Shrine ----------
  historyFatima: [
    { year: '1930', title: 'Land Purchased', text: 'Land was purchased for future parish development, laying the foundation for the Our Lady of Fatima Shrine.' },
    { year: '1940', title: 'Parish Priest Residence', text: 'Parish Priest Residence was constructed, establishing a permanent pastoral presence in Krishnagiri.' },
    { year: '1950s', title: 'Plans for Larger Church', text: 'Plans were initiated for a larger church due to the rapidly increasing Catholic population in Krishnagiri and surrounding areas.' },
    { year: '1963', title: 'Construction Continued', text: 'Construction continued after the passing of Rev. Fr. Kulandhai Nadhar, with the community persevering in faith to complete the shrine.' },
    { year: '11 Sep 1972', title: 'First Holy Mass in New Church', text: 'First Holy Mass was celebrated in the new Fatima Church — a momentous occasion marking the birth of the shrine as it stands today.' },
    { year: '1997', title: 'Diocese of Dharmapuri', text: 'The church became part of the newly established Diocese of Dharmapuri, deepening its ecclesiastical identity and pastoral mission.' },
    { year: '2020–2023', title: 'Major Renovation Project', text: 'Major renovation project completed despite challenges caused by the COVID-19 pandemic, through the faith and generosity of the community.' },
    { year: '13 May 2023', title: 'Grand Reopening', text: 'Church reopened after complete renovation on 13 May 2023 — the Feast of Our Lady of Fatima — with great joy and celebration.' }
  ],

  // ---------- PARISH PRIESTS HISTORY ----------
  priestsHistory: [
    { serial: 1, name: 'Rev. Fr. Kulandhai Nadhar', period: '1930 – 1963', duration: '~33 years' },
    { serial: 2, name: 'Rev. Fr. (Name to be updated)', period: '1963 – 1972', duration: '~9 years' },
    { serial: 3, name: 'Rev. Fr. (Name to be updated)', period: '1972 – 1980', duration: '~8 years' },
    { serial: 4, name: 'Rev. Fr. (Name to be updated)', period: '1980 – 1990', duration: '~10 years' },
    { serial: 5, name: 'Rev. Fr. (Name to be updated)', period: '1990 – 1997', duration: '~7 years' },
    { serial: 6, name: 'Rev. Fr. (Name to be updated)', period: '1997 – 2005', duration: '~8 years' },
    { serial: 7, name: 'Rev. Fr. (Name to be updated)', period: '2005 – 2012', duration: '~7 years' },
    { serial: 8, name: 'Rev. Fr. (Name to be updated)', period: '2012 – 2018', duration: '~6 years' },
    { serial: 9, name: 'Rev. Fr. (Name to be updated)', period: '2018 – 2025', duration: '~7 years' },
    { serial: 10, name: 'Rev. Fr. R. Arulraj', period: '2025 – Present', duration: 'Current', isCurrent: true }
  ],

  // ---------- PRIESTS FROM THE PARISH ----------
  parishPriests: [
    { name: 'Rev. Fr. (Name)', ordination: 'Date to be updated', diocese: 'Diocese / Congregation', parents: 'Parents to be updated', congregation: 'To be updated' },
    { name: 'Rev. Fr. (Name)', ordination: 'Date to be updated', diocese: 'Diocese / Congregation', parents: 'Parents to be updated', congregation: 'To be updated' },
    { name: 'Rev. Fr. (Name)', ordination: 'Date to be updated', diocese: 'Diocese / Congregation', parents: 'Parents to be updated', congregation: 'To be updated' }
  ],

  // ---------- SISTERS FROM THE PARISH ----------
  parishSisters: [
    { name: 'Sr. (Name)', firstVow: 'Date to be updated', finalVow: 'Date to be updated', congregation: 'Congregation to be updated' },
    { name: 'Sr. (Name)', firstVow: 'Date to be updated', finalVow: 'Date to be updated', congregation: 'Congregation to be updated' },
    { name: 'Sr. (Name)', firstVow: 'Date to be updated', finalVow: 'Date to be updated', congregation: 'Congregation to be updated' }
  ],

  // ---------- MASS TIMINGS ----------
  massTimings: [
    {
      icon: '🌅',
      title: 'Sunday Mass',
      schedule: [
        { time: '6:00 AM', lang: 'Tamil' },
        { time: '8:30 AM', lang: 'Tamil' },
        { time: '11:00 AM', lang: 'English / Tamil' }
      ]
    },
    {
      icon: '📿',
      title: 'Weekday Mass',
      schedule: [
        { time: '6:30 AM', lang: 'Tamil' },
        { time: '7:00 PM', lang: 'Tamil' }
      ]
    },
    {
      icon: '✨',
      title: 'Saturday Mass',
      schedule: [
        { time: '6:30 AM', lang: 'Tamil' },
        { time: '5:30 PM', lang: 'Tamil' }
      ]
    },
    {
      icon: '⭐',
      title: 'Special Feast Mass',
      schedule: [
        { time: 'As announced', lang: 'Special Schedule' }
      ]
    },
    {
      icon: '🕯️',
      title: 'Adoration',
      schedule: [
        { time: 'Friday 6:00 PM', lang: 'Weekly Adoration' },
        { time: 'First Friday', lang: 'Special Adoration' }
      ]
    },
    {
      icon: '🙏',
      title: 'Confession',
      schedule: [
        { time: 'Before Morning Mass', lang: 'Daily' },
        { time: 'Saturday 4:30 PM', lang: 'Saturday Evening' },
        { time: 'By Appointment', lang: 'Contact Parish Office' }
      ]
    }
  ],

  // ---------- MINISTRIES ----------
  ministries: [
    {
      icon: '⚡',
      title: 'Youth Ministry',
      desc: 'Empowering young Catholics through faith formation, retreats, community service, and dynamic spiritual programs that ignite a passion for God.',
      color: '#4F46E5'
    },
    {
      icon: '🌟',
      title: "Children's Ministry",
      desc: 'Nurturing the faith of our youngest parishioners through Bible stories, crafts, worship, and joyful learning experiences rooted in Catholic tradition.',
      color: '#F59E0B'
    },
    {
      icon: '🌸',
      title: "Women's Fellowship",
      desc: 'A community of faith-filled women who gather for prayer, Scripture study, fellowship, and charitable works to grow together in Christ.',
      color: '#EC4899'
    },
    {
      icon: '🛡️',
      title: "Men's Fellowship",
      desc: 'Building strong Catholic men through brotherhood, accountability, prayer, and service — called to be spiritual leaders in home and parish.',
      color: '#0891B2'
    },
    {
      icon: '🎵',
      title: 'Choir Ministry',
      desc: 'Lifting hearts to God through sacred music, the choir enriches every liturgy with beautiful hymns, chants, and praise that inspire the faithful.',
      color: '#7C3AED'
    },
    {
      icon: '📖',
      title: 'Catechism Ministry',
      desc: 'Providing comprehensive faith education for children, youth, and adults — teaching the fullness of the Catholic faith with clarity and devotion.',
      color: '#059669'
    }
  ],

  // ---------- GALLERY ----------
  gallery: [
    { cat: 'church', label: 'Church Exterior', emoji: '⛪' },
    { cat: 'church', label: 'Church Interior', emoji: '🕯️' },
    { cat: 'liturgy', label: 'Holy Mass', emoji: '✝️' },
    { cat: 'liturgy', label: 'Adoration', emoji: '☀️' },
    { cat: 'feast', label: 'Fatima Feast', emoji: '🌹' },
    { cat: 'feast', label: 'Procession', emoji: '🕊️' },
    { cat: 'youth', label: 'Youth Retreat', emoji: '⚡' },
    { cat: 'youth', label: 'Youth Day', emoji: '🌟' },
    { cat: 'community', label: 'Community Service', emoji: '❤️' },
    { cat: 'community', label: 'Charity Work', emoji: '🤲' },
    { cat: 'events', label: 'Christmas', emoji: '⭐' },
    { cat: 'events', label: 'Easter', emoji: '✨' }
  ],

  // ---------- EVENTS ----------
  events: {
    upcoming: [
      {
        day: '13', month: 'May', year: '2026',
        type: 'Annual Feast',
        title: 'Feast of Our Lady of Fatima',
        time: '6:00 AM – 9:00 PM',
        venue: 'Our Lady of Fatima Shrine, Krishnagiri',
        desc: 'Join us for the grand annual feast celebration of Our Lady of Fatima. A day of prayer, procession, and community gathering.'
      },
      {
        day: '25', month: 'Dec', year: '2025',
        type: 'Liturgy',
        title: 'Christmas Midnight Mass',
        time: '12:00 Midnight',
        venue: 'Main Church',
        desc: 'Celebrate the birth of our Lord Jesus Christ with the solemn and joyful Midnight Mass. All are welcome.'
      },
      {
        day: '15', month: 'Aug', year: '2025',
        type: 'Feast Day',
        title: 'Feast of the Assumption',
        time: '8:00 AM',
        venue: 'Our Lady of Fatima Shrine',
        desc: "Celebrating the Solemnity of the Assumption of the Blessed Virgin Mary — a Holy Day of Obligation for all Catholics."
      }
    ],
    past: [
      {
        day: '13', month: 'May', year: '2025',
        type: 'Annual Feast',
        title: 'Feast of Our Lady of Fatima 2025',
        time: '6:00 AM – 9:00 PM',
        venue: 'Our Lady of Fatima Shrine, Krishnagiri',
        desc: 'A glorious celebration of the annual feast with thousands of devotees from across Tamil Nadu.'
      },
      {
        day: '31', month: 'Dec', year: '2024',
        type: 'Liturgy',
        title: 'New Year Thanksgiving Mass',
        time: '11:00 PM',
        venue: 'Main Church',
        desc: 'Welcoming the New Year 2025 with a thanksgiving Mass and Adoration through the night.'
      }
    ],
    feast: [
      {
        day: '13', month: 'May', year: '2026',
        type: 'Main Feast',
        title: 'Our Lady of Fatima — Annual Parish Feast',
        time: 'Full Day Celebration',
        venue: 'Our Lady of Fatima Shrine, Krishnagiri',
        desc: 'The grandest celebration of the year! Novena prayers, solemn Mass, candlelight procession, cultural programs and community feast. Join thousands of devotees in honoring Our Lady.'
      }
    ]
  },

  // ---------- SOCIAL MEDIA LINKS ----------
  socialLinks: {
    whatsapp: '',
    facebook: '',
    instagram: '',
    youtube: '',
    telegram: '',
    twitter: '',
    linkedin: '',
    email: 'mailto:fathimashrine.kgri@gmail.com'
  }
};

// ============================================================
// DATA MANAGER — Reads from localStorage or falls back to defaults
// ============================================================

const DataManager = {
  get(key) {
    try {
      const stored = localStorage.getItem(`shrine_${key}`);
      return stored ? JSON.parse(stored) : DEFAULT_DATA[key];
    } catch {
      return DEFAULT_DATA[key];
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(`shrine_${key}`, JSON.stringify(value));
    } catch (e) {
      console.warn('LocalStorage unavailable:', e);
    }
  }
};

// ============================================================
// THEME MANAGER
// ============================================================

const ThemeManager = {
  init() {
    const saved = localStorage.getItem('shrine_theme') || 'dark';
    this.apply(saved);
    document.getElementById('theme-toggle').addEventListener('click', () => this.toggle());
  },
  apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('theme-icon');
    if (icon) {
      icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
    localStorage.setItem('shrine_theme', theme);
  },
  toggle() {
    const current = document.documentElement.getAttribute('data-theme');
    this.apply(current === 'dark' ? 'light' : 'dark');
  }
};

// ============================================================
// NAVIGATION MANAGER
// ============================================================

const NavManager = {
  init() {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileClose = document.getElementById('mobile-close');

    // Scroll effect
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    // Mobile menu
    menuToggle?.addEventListener('click', () => {
      mobileMenu.classList.add('open');
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    });

    mobileClose?.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });

    // Close mobile menu on link click
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Active link highlighting
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
          const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
          activeLink?.classList.add('active');
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(s => observer.observe(s));
  }
};

// ============================================================
// HERO PARTICLES
// ============================================================

const ParticleManager = {
  init() {
    const container = document.getElementById('hero-particles');
    if (!container) return;

    const count = window.innerWidth < 768 ? 12 : 24;
    for (let i = 0; i < count; i++) {
      this.createParticle(container);
    }
  },
  createParticle(container) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 6 + 3;
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 10;

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      animation-duration: ${duration}s;
      animation-delay: -${delay}s;
      opacity: ${Math.random() * 0.6 + 0.2};
    `;
    container.appendChild(p);
  }
};

// ============================================================
// SCROLL REVEAL
// ============================================================

const ScrollReveal = {
  init() {
    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach(el => observer.observe(el));
  }
};

// ============================================================
// SCROLL TO TOP
// ============================================================

const ScrollTop = {
  init() {
    const btn = document.getElementById('scroll-top');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    });
    btn?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
};

// ============================================================
// TOAST NOTIFICATION
// ============================================================

const Toast = {
  show(message, duration = 3000) {
    const toast = document.getElementById('toast');
    const msg = document.getElementById('toast-message');
    if (!toast || !msg) return;
    msg.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), duration);
  }
};

// ============================================================
// HISTORY TIMELINES
// ============================================================

const HistoryRenderer = {
  render(data, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = data.map((item, i) => `
      <div class="timeline-item reveal">
        <div class="timeline-date-col">
          <div class="timeline-date-badge">${item.year}</div>
        </div>
        <div class="timeline-center">
          <div class="timeline-dot"></div>
        </div>
        <div class="timeline-content-col">
          <div class="timeline-card">
            <div class="timeline-card-title">${item.title}</div>
            <p class="timeline-card-text">${item.text}</p>
          </div>
        </div>
      </div>
    `).join('');

    // Re-observe newly added elements
    ScrollReveal.init();
  },

  init() {
    this.render(DataManager.get('historyIgnatius'), 'timeline-ignatius');
    this.render(DataManager.get('historyFatima'), 'timeline-fatima');
  }
};

// ============================================================
// PRIESTS HISTORY TABLE
// ============================================================

const PriestsHistoryRenderer = {
  init() {
    const tbody = document.getElementById('priests-history-tbody');
    if (!tbody) return;

    const data = DataManager.get('priestsHistory');
    tbody.innerHTML = data.map(p => `
      <tr class="${p.isCurrent ? 'current-row' : ''}">
        <td class="serial">${p.serial}</td>
        <td>
          ${p.name}
          ${p.isCurrent ? '<span class="current-badge">Current</span>' : ''}
        </td>
        <td>${p.period}</td>
        <td>${p.duration}</td>
      </tr>
    `).join('');
  }
};

// ============================================================
// PARISH PRIESTS CARDS
// ============================================================

const ParishPriestsRenderer = {
  init() {
    const grid = document.getElementById('parish-priests-grid');
    if (!grid) return;

    const data = DataManager.get('parishPriests');
    grid.innerHTML = data.map((p, i) => `
      <div class="person-card reveal" style="transition-delay:${i * 0.08}s">
        <div class="person-card-icon">⛪</div>
        <h3 class="person-card-name">${p.name}</h3>
        <p class="person-card-subtitle">Ordained Priest</p>
        <div class="person-card-details">
          <div class="person-detail">
            <span class="icon"><i class="fas fa-calendar-alt"></i></span>
            <span class="label">Ordination:</span>
            <span>${p.ordination}</span>
          </div>
          <div class="person-detail">
            <span class="icon"><i class="fas fa-church"></i></span>
            <span class="label">Diocese:</span>
            <span>${p.diocese}</span>
          </div>
          <div class="person-detail">
            <span class="icon"><i class="fas fa-users"></i></span>
            <span class="label">Parents:</span>
            <span>${p.parents}</span>
          </div>
        </div>
      </div>
    `).join('');

    ScrollReveal.init();
  }
};

// ============================================================
// SISTERS CARDS
// ============================================================

const SistersRenderer = {
  init() {
    const grid = document.getElementById('parish-sisters-grid');
    if (!grid) return;

    const data = DataManager.get('parishSisters');
    grid.innerHTML = data.map((s, i) => `
      <div class="person-card reveal" style="transition-delay:${i * 0.08}s">
        <div class="person-card-icon">🕊️</div>
        <h3 class="person-card-name">${s.name}</h3>
        <p class="person-card-subtitle">${s.congregation}</p>
        <div class="person-card-details">
          <div class="person-detail">
            <span class="icon"><i class="fas fa-dove"></i></span>
            <span class="label">First Vow:</span>
            <span>${s.firstVow}</span>
          </div>
          <div class="person-detail">
            <span class="icon"><i class="fas fa-ring"></i></span>
            <span class="label">Final Vow:</span>
            <span>${s.finalVow}</span>
          </div>
        </div>
      </div>
    `).join('');

    ScrollReveal.init();
  }
};

// ============================================================
// MASS TIMINGS
// ============================================================

const MassTimingsRenderer = {
  init() {
    const grid = document.getElementById('mass-timings-grid');
    if (!grid) return;

    const data = DataManager.get('massTimings');
    grid.innerHTML = data.map((m, i) => `
      <div class="timing-card reveal" style="transition-delay:${i * 0.08}s">
        <div class="timing-icon">${m.icon}</div>
        <h3 class="timing-title">${m.title}</h3>
        <div class="timing-schedule">
          ${m.schedule.map(s => `
            <div class="timing-entry">
              <span class="time">${s.time}</span>
              <span class="lang"> — ${s.lang}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');

    ScrollReveal.init();
  }
};

// ============================================================
// MINISTRIES
// ============================================================

const MinistriesRenderer = {
  init() {
    const grid = document.getElementById('ministries-grid');
    if (!grid) return;

    const data = DataManager.get('ministries');
    grid.innerHTML = data.map((m, i) => `
      <article class="ministry-card reveal" style="transition-delay:${i * 0.08}s">
        <div class="ministry-img" style="background: linear-gradient(135deg, ${m.color}33, ${m.color}11);">
          <span style="font-size:3.5rem; position:relative; z-index:1;">${m.icon}</span>
        </div>
        <div class="ministry-body">
          <h3 class="ministry-title">${m.title}</h3>
          <p class="ministry-desc">${m.desc}</p>
          <a href="#contact" class="ministry-contact">
            Join this ministry <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      </article>
    `).join('');

    ScrollReveal.init();
  }
};

// ============================================================
// GALLERY
// ============================================================

const GalleryManager = {
  currentFilter: 'all',
  lightboxOpen: false,

  init() {
    this.renderGallery();
    this.initFilters();
    this.initLightbox();
  },

  renderGallery() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;

    const data = DataManager.get('gallery');
    const adminPhotos = DataManager.get('adminPhotos') || [];
    const allItems = [...data, ...adminPhotos];

    const filtered = this.currentFilter === 'all'
      ? allItems
      : allItems.filter(item => item.cat === this.currentFilter);

    grid.innerHTML = filtered.map((item, i) => `
      <div class="gallery-item reveal" data-cat="${item.cat}" style="transition-delay:${(i % 6) * 0.06}s"
           onclick="GalleryManager.openLightbox('${item.src || ''}', '${item.label}', '${item.emoji || ''}')"
           role="button" tabindex="0" aria-label="View ${item.label}"
           onkeydown="if(event.key==='Enter') GalleryManager.openLightbox('${item.src || ''}', '${item.label}', '${item.emoji || ''}')">
        ${item.src
          ? `<img src="${item.src}" alt="${item.label}" loading="lazy" />`
          : `<div class="gallery-placeholder">
               <span>${item.emoji || '🖼️'}</span>
               <span>${item.label}</span>
             </div>`
        }
        <div class="gallery-item-overlay">
          <div class="gallery-item-cat">${this.getCatLabel(item.cat)}</div>
          <div class="gallery-item-label">${item.label}</div>
        </div>
      </div>
    `).join('');

    ScrollReveal.init();
  },

  getCatLabel(cat) {
    const labels = {
      church: 'Church Building',
      liturgy: 'Liturgical Celebrations',
      feast: 'Feast Celebrations',
      youth: 'Youth Activities',
      community: 'Community Service',
      events: 'Special Events'
    };
    return labels[cat] || cat;
  },

  initFilters() {
    document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.gallery-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentFilter = btn.dataset.filter;
        this.renderGallery();
      });
    });
  },

  initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const closeBtn = document.getElementById('lightbox-close');

    closeBtn?.addEventListener('click', () => this.closeLightbox());
    lightbox?.addEventListener('click', (e) => {
      if (e.target === lightbox) this.closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.lightboxOpen) this.closeLightbox();
    });
  },

  openLightbox(src, label, emoji) {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    if (!lightbox || !img) return;

    if (src) {
      img.src = src;
      img.alt = label;
      img.style.display = 'block';
    } else {
      img.style.display = 'none';
    }

    lightbox.classList.add('open');
    this.lightboxOpen = true;
    document.body.style.overflow = 'hidden';
  },

  closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox?.classList.remove('open');
    this.lightboxOpen = false;
    document.body.style.overflow = '';
  }
};

// ============================================================
// EVENTS
// ============================================================

const EventsManager = {
  currentTab: 'upcoming',

  init() {
    this.renderEvents();
    this.initTabs();
    this.initModal();
  },

  renderEvents() {
    const grid = document.getElementById('events-grid');
    if (!grid) return;

    const allEvents = DataManager.get('events');
    const adminEvents = DataManager.get('adminEvents') || {};
    const merged = {
      upcoming: [...(allEvents.upcoming || []), ...(adminEvents.upcoming || [])],
      past: [...(allEvents.past || []), ...(adminEvents.past || [])],
      feast: [...(allEvents.feast || []), ...(adminEvents.feast || [])]
    };

    const data = merged[this.currentTab] || [];

    if (data.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding:48px; color:var(--text-secondary);">
          <div style="font-size:3rem; margin-bottom:16px;">📅</div>
          <p>No events to display at this time. Check back soon!</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = data.map((ev, i) => `
      <article class="event-card reveal" style="transition-delay:${i * 0.1}s">
        <div class="event-card-header">
          <div class="event-date-block">
            <div class="event-date-day">${ev.day}</div>
            <div class="event-date-month">${ev.month}</div>
            <div class="event-date-year">${ev.year}</div>
          </div>
          <span class="event-type-badge">${ev.type}</span>
        </div>
        <div class="event-card-body">
          <h3 class="event-title">${ev.title}</h3>
          <div class="event-meta">
            <div class="event-meta-item">
              <i class="fas fa-clock icon"></i>
              <span>${ev.time}</span>
            </div>
            <div class="event-meta-item">
              <i class="fas fa-map-marker-alt icon"></i>
              <span>${ev.venue}</span>
            </div>
          </div>
          <p class="event-desc">${ev.desc}</p>
          ${this.currentTab === 'upcoming' || this.currentTab === 'feast' ? `
            <button class="btn btn-primary" onclick="EventsManager.openRegistration('${ev.title.replace(/'/g, "\\'")}')">
              <i class="fas fa-user-plus"></i> Register
            </button>
          ` : ''}
        </div>
      </article>
    `).join('');

    ScrollReveal.init();
  },

  initTabs() {
    document.querySelectorAll('.events-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.events-tab').forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        this.currentTab = tab.dataset.tab;
        this.renderEvents();
      });
    });
  },

  initModal() {
    const modal = document.getElementById('event-modal');
    const closeBtn = document.getElementById('event-modal-close');
    const form = document.getElementById('event-register-form');

    closeBtn?.addEventListener('click', () => {
      modal?.classList.remove('open');
      document.body.style.overflow = '';
    });

    modal?.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      modal.classList.remove('open');
      document.body.style.overflow = '';
      Toast.show('🎉 Registration submitted! We\'ll confirm soon.');
    });
  },

  openRegistration(title) {
    const modal = document.getElementById('event-modal');
    const subtitle = document.getElementById('event-modal-subtitle');
    if (subtitle) subtitle.textContent = `Registering for: ${title}`;
    modal?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
};

// ============================================================
// PRAYER FORM
// ============================================================

const PrayerManager = {
  init() {
    const form = document.getElementById('prayer-form');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const type = document.getElementById('prayer-type-select')?.value;
      const intention = document.getElementById('prayer-intention')?.value;

      if (!type || !intention.trim()) {
        Toast.show('⚠️ Please fill in all required fields.');
        return;
      }

      // Save to localStorage
      const requests = DataManager.get('prayerRequests') || [];
      const newRequest = {
        id: Date.now(),
        name: document.getElementById('prayer-name')?.value || 'Anonymous',
        type,
        intention,
        contact: document.getElementById('prayer-contact')?.value || '',
        anonymous: document.getElementById('prayer-anonymous')?.checked,
        massIntention: document.getElementById('prayer-mass-intention')?.checked,
        date: new Date().toLocaleDateString('en-IN'),
        status: 'pending'
      };
      requests.push(newRequest);
      DataManager.set('prayerRequests', requests);

      form.reset();
      Toast.show('🙏 Your prayer request has been submitted. We pray for you!');
    });
  }
};

// ============================================================
// SOCIAL LINKS MANAGER
// ============================================================

const SocialManager = {
  init() {
    const links = DataManager.get('socialLinks');
    const linkIds = ['whatsapp', 'facebook', 'instagram', 'youtube', 'telegram', 'twitter', 'linkedin'];

    linkIds.forEach(id => {
      const href = links[id];
      if (href) {
        const el = document.getElementById(`social-${id}`);
        if (el) el.href = href;

        const footerEl = document.getElementById(`footer-${id}`);
        if (footerEl) footerEl.href = href;
      }
    });
  }
};

// ============================================================
// FOOTER
// ============================================================

const FooterManager = {
  init() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }
};

// ============================================================
// APP INITIALIZER
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  ThemeManager.init();
  NavManager.init();
  ParticleManager.init();
  ScrollReveal.init();
  ScrollTop.init();
  HistoryRenderer.init();
  PriestsHistoryRenderer.init();
  ParishPriestsRenderer.init();
  SistersRenderer.init();
  MassTimingsRenderer.init();
  MinistriesRenderer.init();
  GalleryManager.init();
  EventsManager.init();
  PrayerManager.init();
  SocialManager.init();
  FooterManager.init();

  // Expose globally for inline handlers
  window.GalleryManager = GalleryManager;
  window.EventsManager = EventsManager;
});
