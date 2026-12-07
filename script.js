// ==========================================================================
// Garam Masala Restaurant — Interactive Functionality
// ==========================================================================

const MENU_ITEMS = [
  {
    name: 'Half Mandi Rice + Half Al Faham',
    category: 'arabian',
    price: '₹504',
    diet: 'Non-Veg',
    description: 'Charcoal-grilled Al Faham chicken served over fragrant spiced Arabian mandi rice.'
  },
  {
    name: 'Half Mandi Rice + Half Shawaya',
    category: 'arabian',
    price: '₹550',
    diet: 'Non-Veg',
    description: 'Slow-rotisserie spiced chicken paired with aromatic mandi rice.'
  },
  {
    name: 'Kerala Chicken Roast',
    category: 'kerala',
    price: '₹247',
    diet: 'Non-Veg',
    description: 'Tender chicken sautéed in ghee with hand-pounded Malabar masala and curry leaves.'
  },
  {
    name: 'Beef Roast',
    category: 'kerala',
    price: '₹235',
    diet: 'Non-Veg',
    description: 'Slow-cooked Kerala-style spiced roast tossed with shallots, black pepper, and coconut slivers.'
  },
  {
    name: 'Butter Chicken Masala',
    category: 'kerala',
    price: '₹280',
    diet: 'Non-Veg',
    description: 'Classic creamy tomato, butter, and cashew gravy with tender tandoori chicken.'
  },
  {
    name: 'Chilli Chicken (Dry)',
    category: 'kerala',
    price: '₹286',
    diet: 'Non-Veg',
    description: 'Crispy marinated chicken tossed with bell peppers, onions, and Indo-Chinese aromatics.'
  },
  {
    name: 'Paneer Butter Masala',
    category: 'veg',
    price: '₹234',
    diet: 'Vegetarian',
    description: 'Soft cottage cheese cubes simmered in a velvety tomato, butter, and cashew sauce.'
  },
  {
    name: 'Paneer Kadai',
    category: 'veg',
    price: '₹292',
    diet: 'Vegetarian',
    description: 'Cottage cheese and crisp bell peppers cooked in freshly ground kadai spices.'
  },
  {
    name: 'Hyderabadi Chicken Biryani',
    category: 'biryani',
    price: '₹260',
    diet: 'Non-Veg',
    description: 'Dum-cooked fragrant basmati rice layered with marinated chicken and herbs, served with raita.'
  },
  {
    name: 'Veg Fried Rice',
    category: 'biryani',
    price: '₹155',
    diet: 'Vegetarian',
    description: 'Wok-tossed aromatic rice with crisp garden vegetables and delicate seasoning.'
  },
  {
    name: 'Kerala Porotta',
    category: 'breads',
    price: '₹25',
    diet: 'Vegetarian',
    description: 'Flaky, golden-layered Malabar flatbread cooked on a hot griddle.'
  },
  {
    name: 'Wheat Parotta',
    category: 'breads',
    price: '₹27',
    diet: 'Vegetarian',
    description: 'Whole-wheat layered flatbread griddled crisp and light.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Sticky Header Scroll State
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 3. Mobile Navigation Drawer
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  menuToggle.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  });

  document.querySelectorAll('.mobile-drawer a').forEach(link => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // 4. Interactive Menu Rendering & Filtering
  const menuGrid = document.getElementById('menu-grid');
  const tabButtons = document.querySelectorAll('.tab-btn');

  function renderMenu(category = 'all') {
    const filtered = category === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter(item => item.category === category);

    menuGrid.innerHTML = filtered
      .map(
        item => `
        <article class="menu-item">
          <div class="menu-item-top">
            <h3 class="menu-item-title">${item.name}</h3>
            <span class="menu-item-price">${item.price}</span>
          </div>
          <p class="menu-item-desc">${item.description}</p>
          <span class="diet-badge">${item.diet}</span>
        </article>
      `
      )
      .join('');
  }

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMenu(btn.dataset.category);
    });
  });

  renderMenu('all');

  // 5. Scroll Reveal Animations
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // 6. Gallery Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = item.dataset.caption || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  // 7. Reservation Form Handling
  const form = document.getElementById('reservation-form');
  const feedback = document.getElementById('form-feedback');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('guest-name').value.trim();
    const guests = document.getElementById('guest-count').value;
    const date = document.getElementById('res-date').value;
    const time = document.getElementById('res-time').value;

    feedback.textContent = `Thank you, ${name}. Your table request for ${guests} on ${date} at ${time} is noted. For immediate confirmation, please call +91 471 401 2333.`;
    form.reset();
  });
});