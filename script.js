/* ============================================================
   G PRIME BEBIDAS — SCRIPT
   ============================================================ */

// ---- NAVBAR SCROLL ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('backTop').classList.toggle('visible', window.scrollY > 400);
});

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Close menu on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity = '';
    });
  });
});

// ---- SMOOTH SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 75;
    const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ---- BACK TO TOP ----
document.getElementById('backTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- SCROLL REVEAL ----
const revealElements = () => {
  const reveals = document.querySelectorAll(
    '.cat-card, .feature-card, .depo-card, .contato-item, .sobre-num'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Section headers
  document.querySelectorAll('.section-header, .sobre-content, .sobre-visual, .contato-info, .contato-form-wrap')
    .forEach(el => {
      el.classList.add('reveal');
      observer.observe(el);
    });
};

// ---- CONTACT FORM ----
const form = document.getElementById('contactForm');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose   = document.getElementById('modalClose');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nome     = document.getElementById('nome').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const pedido   = document.getElementById('pedido').value;
  const msg      = document.getElementById('msg').value.trim();

  const categorias = {
    cervejas: 'Cervejas', destilados: 'Destilados', vinhos: 'Vinhos',
    espumantes: 'Espumantes', combo: 'Montar Combo', outro: 'Outro', '': ''
  };

  let texto = `Olá! Vim pelo site da G Prime Bebidas.\n\n`;
  texto += `*Nome:* ${nome}\n`;
  texto += `*Telefone:* ${telefone}\n`;
  if (pedido) texto += `*Categoria:* ${categorias[pedido]}\n`;
  if (msg)    texto += `*Mensagem:* ${msg}\n`;

  window.open(`https://wa.me/558699283614?text=${encodeURIComponent(texto)}`, '_blank');

  form.reset();
});

modalClose.addEventListener('click', () => {
  modalOverlay.classList.remove('active');
});

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) modalOverlay.classList.remove('active');
});

// ---- PARTICLES ----
const createParticles = () => {
  const container = document.getElementById('particles');
  const count = 18;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
      opacity: 0;
    `;
    container.appendChild(p);
  }
};

// ---- ACTIVE NAV HIGHLIGHT ----
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

const highlightNav = () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });

  navItems.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
};

// Add active nav style dynamically
const navStyle = document.createElement('style');
navStyle.textContent = `.nav-link.active { color: var(--gold) !important; }
.nav-link.active::after { left: 1rem !important; right: 1rem !important; }`;
document.head.appendChild(navStyle);

// ---- NUMBER COUNTER ANIMATION ----
const animateCounters = () => {
  const counters = document.querySelectorAll('.stat-num, .num');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const text = el.textContent;
      const match = text.match(/(\d+)/);
      if (!match) return;

      const target = parseInt(match[1]);
      const suffix = text.replace(/[\d]/g, '');
      let current = 0;
      const increment = target / 60;

      const timer = setInterval(() => {
        current = Math.min(current + increment, target);
        el.textContent = Math.floor(current) + suffix;
        if (current >= target) clearInterval(timer);
      }, 25);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
};

// ---- CAT CARD TILT EFFECT ----
document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-8px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ---- PHONE MASK ----
const telInput = document.getElementById('telefone');
if (telInput) {
  telInput.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (v.length >= 11)      v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
    else if (v.length >= 7)  v = `(${v.slice(0,2)}) ${v.slice(2,6)}-${v.slice(6)}`;
    else if (v.length >= 3)  v = `(${v.slice(0,2)}) ${v.slice(2)}`;
    e.target.value = v;
  });
}

// ---- CARDÁPIO TABS ----
const initTabs = () => {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const content = document.getElementById(`tab-${target}`);
      if (content) content.classList.add('active');
    });
  });
};

// ---- PRODUTO CARDS ----
const produtos = {
  cervejas: {
    '1 Litro': [
      { nome: 'Brahma 1L', preco: '8,99' },
      { nome: 'Budweiser 1L', preco: '9,99' },
      { nome: 'Skol 1L', preco: '8,99' },
    ],
    '600ml': [
      { nome: 'Brahma 600', preco: '8,50' },
      { nome: 'Budweiser 600', preco: '8,99' },
      { nome: 'Heineken 600', preco: '11,75', destaque: true },
      { nome: 'Império 600', preco: '8,99' },
      { nome: 'Original 600', preco: '9,49' },
      { nome: 'Skol 600', preco: '8,00', destaque: true },
      { nome: 'Stella Artois', preco: '9,99' },
    ],
    'Long Neck': [
      { nome: 'Amstel', preco: '6,49' },
      { nome: 'Budweiser long', preco: '6,99' },
      { nome: 'Corona', preco: '8,99' },
      { nome: 'Coronita', preco: '7,49' },
      { nome: 'Eisenbahn', preco: '8,49' },
      { nome: 'Heineken long', preco: '7,99' },
      { nome: 'Império long', preco: '6,49' },
      { nome: 'Michelob', preco: '7,99' },
      { nome: 'Spaten long', preco: '7,49' },
      { nome: 'Stella Gold long', preco: '7,99' },
      { nome: 'Stella long', preco: '7,99' },
    ],
    'Lata': [
      { nome: 'Brahma lata', preco: '4,99' },
      { nome: 'Budweiser 0 álcool', preco: '5,49' },
      { nome: 'Corona lata', preco: '7,49' },
      { nome: 'Império branca', preco: '3,99' },
      { nome: 'Império latão', preco: '4,99' },
      { nome: 'Império ultra', preco: '5,99' },
      { nome: 'Império verde', preco: '4,99' },
      { nome: 'Império verde latão', preco: '5,49' },
      { nome: 'Puro malte 350', preco: '3,99' },
      { nome: 'Puro malte latão', preco: '4,99' },
      { nome: 'Skol 300', preco: '4,49' },
      { nome: 'Skol lata', preco: '4,99' },
      { nome: 'Spaten lata', preco: '5,99' },
      { nome: 'Stella Gold lata', preco: '6,49' },
      { nome: 'Stella lata', preco: '5,99' },
    ],
  },
  refri: [
    { nome: 'Baly 2L', preco: '17,99' },
    { nome: 'Beats', preco: '8,99' },
    { nome: 'Coca-Cola 1,5L', preco: '9,99' },
    { nome: 'Coca-Cola 2L', preco: '13,99' },
    { nome: 'Coca lata', preco: '4,99' },
    { nome: 'Coca café', preco: '3,99' },
    { nome: 'Coca retornável', preco: '6,49' },
    { nome: 'Fanta 2L', preco: '11,49' },
    { nome: 'Fanta 220', preco: '3,49' },
    { nome: 'Fanta pet', preco: '3,49' },
    { nome: 'Gatorade', preco: '7,49' },
    { nome: 'Guaraná Antarctica 1L', preco: '6,49' },
    { nome: 'Guaraná 2L', preco: '10,99' },
    { nome: 'Monster', preco: '12,99', destaque: true },
    { nome: 'Red Bull', preco: '10,99', destaque: true },
    { nome: 'Sprite 2L', preco: '11,49' },
    { nome: 'Sprite Absolut', preco: '9,99' },
    { nome: 'Sukita lata', preco: '3,99' },
  ],
  destilados: [
    { nome: 'Campari', preco: '69,99', destaque: true },
    { nome: 'Gin Eternity', preco: '25,99' },
    { nome: 'Gin Invictus', preco: '24,99' },
    { nome: 'Tanqueray', preco: '139,99', destaque: true },
    { nome: '51 Ice', preco: '6,99' },
    { nome: 'Mansão Maromba', preco: '17,99' },
  ],
  copoes: [
    { nome: 'Copão Cavalo Branco', preco: '27,99' },
    { nome: 'Copão Eternity', preco: '17,99', destaque: true },
    { nome: 'Copão Absolut', preco: '32,99' },
    { nome: 'Copão Red Label', preco: '29,99' },
    { nome: 'Copão Old Parr', preco: '39,99' },
    { nome: 'Copão Tanqueray', preco: '39,99' },
    { nome: 'Copão Gin Invictus', preco: '18,99' },
  ],
  snacks: [
    { nome: "Lay's 52g", preco: '7,99' },
    { nome: 'Sour cream 35g', preco: '4,99' },
    { nome: 'Ruffles churrasco 33g', preco: '4,99' },
    { nome: 'Batata churrasco 68g', preco: '7,99' },
    { nome: 'Cebolitos', preco: '8,99' },
    { nome: 'Salgadinho Cebolitos', preco: '4,99' },
    { nome: 'Cheetos 60g', preco: '5,99' },
    { nome: 'Cheetos 105g', preco: '9,99' },
    { nome: 'Doritos', preco: '8,99' },
    { nome: 'Doritos 32g', preco: '4,99' },
    { nome: 'Fandangos', preco: '4,99' },
  ],
  outros: [
    { nome: 'Vinho Quinta', preco: '17,99' },
    { nome: 'Carvão', preco: '7,99' },
    { nome: 'Copo americano', preco: '2,99' },
    { nome: 'Gelo coco leve', preco: '3,99' },
    { nome: 'Gelo polar', preco: '5,49' },
    { nome: 'Isopor 600', preco: '4,99' },
    { nome: 'Cigarro Dunhill', preco: '19,99' },
    { nome: 'Cigarro Lucky Strike', preco: '16,99' },
    { nome: 'Cigarro Marlboro', preco: '11,99' },
    { nome: 'Cigarro Rothmans', preco: '10,99' },
  ],
};

const catIcons = {
  cervejas:   'fa-beer',
  refri:      'fa-glass-water',
  destilados: 'fa-wine-bottle',
  copoes:     'fa-martini-glass-citrus',
  snacks:     'fa-cookie-bite',
  outros:     'fa-boxes-stacked',
};

const renderCard = (p, tab) => `
  <div class="produto-card${p.destaque ? ' destaque' : ''}">
    ${p.destaque ? '<span class="produto-badge">Destaque</span>' : ''}
    <div class="produto-icon cat-${tab}"><i class="fas ${catIcons[tab]}"></i></div>
    <div class="produto-body">
      <span class="produto-nome">${p.nome}</span>
      <span class="produto-preco">R$ ${p.preco}</span>
      <button class="produto-btn" data-produto="${p.nome}" data-preco="${p.preco}">
        <i class="fab fa-whatsapp"></i> Pedir
      </button>
    </div>
  </div>
`;

const renderProdutos = () => {
  Object.entries(produtos).forEach(([tab, items]) => {
    const grid = document.querySelector(`#tab-${tab} .produto-grid`);
    if (!grid) return;

    if (Array.isArray(items)) {
      grid.innerHTML = items.map(p => renderCard(p, tab)).join('');
    } else {
      let html = '';
      Object.entries(items).forEach(([subcat, subcatItems]) => {
        html += `<div class="subcat-header"><i class="fas ${catIcons[tab]}"></i> ${subcat}</div>`;
        html += subcatItems.map(p => renderCard(p, tab)).join('');
      });
      grid.innerHTML = html;
    }
  });
};

// Delegated click for produto buttons
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.produto-btn');
  if (!btn) return;
  const msg = `Olá! Vim pelo site da G Prime Bebidas e quero pedir:\n\n*Produto:* ${btn.dataset.produto}\n*Preço:* R$ ${btn.dataset.preco}`;
  window.open(`https://wa.me/558699283614?text=${encodeURIComponent(msg)}`, '_blank');
});

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  renderProdutos();
  revealElements();
  animateCounters();
  initTabs();
  window.addEventListener('scroll', highlightNav, { passive: true });
});
