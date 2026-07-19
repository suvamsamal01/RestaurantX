/**
 * RestaurantX - Core JavaScript Logic
 * Premium, production-ready landing page interactions
 */

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all features
  initLoader();
  initTheme();
  initCursorGlow();
  initScrollProgress();
  initAOS();
  initNavbar();
  initMobileMenu();
  initMenuFilters();
  initReservation();
  initCarousel();
  initLightbox();
  initCounters();
  initToasts();
  initLiveClock();
  initScrollToTop();
});

/* ==========================================================================
   1. Loader Screen
   ========================================================================== */
function initLoader() {
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
      }, 500); // Small delay for smooth exit
    });
  }
}

/* ==========================================================================
   2. Theme Toggle (Dark / Light Mode)
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    htmlElement.classList.add('dark');
    updateThemeIcon(true);
  } else {
    htmlElement.classList.remove('dark');
    updateThemeIcon(false);
  }

  // Toggle Event Listener
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isDark = htmlElement.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      updateThemeIcon(isDark);
      showToast(`Switched to ${isDark ? 'Dark' : 'Light'} Mode`, 'info');
    });
  }
}

function updateThemeIcon(isDark) {
  const moonIcon = document.getElementById('theme-toggle-moon');
  const sunIcon = document.getElementById('theme-toggle-sun');
  if (moonIcon && sunIcon) {
    if (isDark) {
      moonIcon.classList.add('hidden');
      sunIcon.classList.remove('hidden');
    } else {
      moonIcon.classList.remove('hidden');
      sunIcon.classList.add('hidden');
    }
  }
}

/* ==========================================================================
   3. Cursor Glow Effect
   ========================================================================== */
function initCursorGlow() {
  const glow = document.querySelector('.cursor-glow');
  if (!glow) return;

  // Track mouse coordinates
  window.addEventListener('mousemove', (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  });
}

/* ==========================================================================
   4. Scroll Progress Indicator & Sticky Navigation shadow
   ========================================================================== */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    const windowScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (windowScroll / height) * 100;

    if (progressBar) {
      progressBar.style.width = `${scrolled}%`;
    }

    if (navbar) {
      if (windowScroll > 20) {
        navbar.classList.add('glass-panel', 'shadow-md', 'py-3');
        navbar.classList.remove('py-5', 'bg-transparent');
      } else {
        navbar.classList.remove('glass-panel', 'shadow-md', 'py-3');
        navbar.classList.add('py-5', 'bg-transparent');
      }
    }
  });
}

/* ==========================================================================
   5. Custom AOS (Animate On Scroll) using Intersection Observer
   ========================================================================== */
function initAOS() {
  const animatedElements = document.querySelectorAll('.aos-item, .aos-fade-in, .aos-slide-left, .aos-slide-right, .aos-zoom-in');

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1 // Triggers when 10% of element is in view
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        obs.unobserve(entry.target); // Stop observing after animate
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   6. Active Link on Scroll (Scrollspy)
   ========================================================================== */
function initNavbar() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });
}

/* ==========================================================================
   7. Mobile Navigation Hamburger Menu
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const menuOverlay = document.getElementById('mobile-menu-overlay');
  const closeBtn = document.getElementById('mobile-menu-close');
  const links = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !menuOverlay) return;

  const toggleMenu = (open) => {
    if (open) {
      menuOverlay.classList.remove('translate-x-full');
      document.body.style.overflow = 'hidden'; // Stop background scrolling
    } else {
      menuOverlay.classList.add('translate-x-full');
      document.body.style.overflow = '';
    }
  };

  menuBtn.addEventListener('click', () => toggleMenu(true));
  if (closeBtn) closeBtn.addEventListener('click', () => toggleMenu(false));

  links.forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });
}

/* ==========================================================================
   8. Menu Filters, Live Search, Sort, and Cart mock
   ========================================================================== */
// Static menu items array representing luxurious dishes
const menuItems = [
  // Existing items
  { id: 1, name: 'Truffle Mushroom Pizza', category: 'pizza', price: 799, rating: 4.9, image: 'assets/images/pizza.jpg', isVeg: true },
  { id: 2, name: 'RestaurantX Wagyu Burger', category: 'burger', price: 999, rating: 4.8, image: 'assets/images/burger.jpg', isVeg: false },
  { id: 3, name: 'Szechuan Glazed Dumplings', category: 'chinese', price: 599, rating: 4.7, image: 'assets/images/chinese.jpg', isVeg: false },
  { id: 4, name: 'Royal Butter Chicken & Naan', category: 'indian', price: 899, rating: 4.9, image: 'assets/images/indian.jpg', isVeg: false },
  { id: 5, name: 'Rosemary Smash Mocktail', category: 'drinks', price: 399, rating: 4.6, image: 'assets/images/drink.jpg', isVeg: true },
  { id: 6, name: 'Decadent Chocolate Lava', category: 'desserts', price: 499, rating: 4.9, image: 'assets/images/dessert.jpg', isVeg: true },
  { id: 7, name: 'Spiced Paneer Tikka', category: 'indian', price: 699, rating: 4.7, image: 'assets/images/paneer.jpg', isVeg: true },
  { id: 8, name: 'Crispy Avocado Burger', category: 'burger', price: 649, rating: 4.5, image: 'assets/images/avocado_burger.jpg', isVeg: true },
  { id: 9, name: 'Burrata Margherita Pizza', category: 'pizza', price: 699, rating: 4.8, image: 'assets/images/margherita.jpg', isVeg: true },
  // New Indian Dishes
  { id: 10, name: 'Grand Veg Thali', category: 'indian', price: 549, rating: 4.8, image: 'assets/images/veg_thali.jpg', isVeg: true },
  { id: 11, name: 'Dum Veg Biryani', category: 'indian', price: 449, rating: 4.7, image: 'assets/images/veg_biryani.jpg', isVeg: true },
  { id: 12, name: 'Hyderabadi Chicken Biryani', category: 'indian', price: 649, rating: 4.9, image: 'assets/images/chicken_biryani.jpg', isVeg: false },
  { id: 13, name: 'Mutton Dum Biryani', category: 'indian', price: 799, rating: 4.8, image: 'assets/images/mutton_biryani.jpg', isVeg: false },
  { id: 14, name: 'Dal Makhani', category: 'indian', price: 349, rating: 4.7, image: 'assets/images/dal_makhani.jpg', isVeg: true },
  { id: 15, name: 'Palak Paneer', category: 'indian', price: 399, rating: 4.6, image: 'assets/images/palak_paneer.jpg', isVeg: true },
  { id: 16, name: 'Kadai Chicken Curry', category: 'indian', price: 549, rating: 4.8, image: 'assets/images/kadai_chicken.jpg', isVeg: false },
  { id: 17, name: 'Shahi Paneer Curry', category: 'indian', price: 449, rating: 4.7, image: 'assets/images/shahi_paneer.jpg', isVeg: true },
  { id: 18, name: 'Mutton Rogan Josh', category: 'indian', price: 699, rating: 4.9, image: 'assets/images/rogan_josh.jpg', isVeg: false },
  // Cold Drinks
  { id: 19, name: 'Chilled Mango Lassi', category: 'cold-drinks', price: 99, rating: 4.8, image: 'assets/images/mango_lassi.jpg', isVeg: true },
  { id: 20, name: 'Masala Nimbu Pani', category: 'cold-drinks', price: 59, rating: 4.7, image: 'assets/images/nimbu_pani.jpg', isVeg: true },
  { id: 21, name: 'Fresh Watermelon Juice', category: 'cold-drinks', price: 79, rating: 4.6, image: 'assets/images/watermelon_juice.jpg', isVeg: true },
  { id: 22, name: 'Choco Oreo Milkshake', category: 'cold-drinks', price: 149, rating: 4.8, image: 'assets/images/milkshake.jpg', isVeg: true },
  { id: 23, name: 'Cold Coffee with Ice Cream', category: 'cold-drinks', price: 129, rating: 4.9, image: 'assets/images/cold_coffee.jpg', isVeg: true },
  { id: 24, name: 'Virgin Mojito', category: 'cold-drinks', price: 89, rating: 4.6, image: 'assets/images/mojito.jpg', isVeg: true },
  // Snacks
  { id: 25, name: 'Crispy Samosa (4 pcs)', category: 'snacks', price: 49, rating: 4.7, image: 'assets/images/samosa.jpg', isVeg: true },
  { id: 26, name: 'Masala Papad', category: 'snacks', price: 39, rating: 4.5, image: 'assets/images/papad.jpg', isVeg: true },
  { id: 27, name: 'Pav Bhaji', category: 'snacks', price: 129, rating: 4.8, image: 'assets/images/pav_bhaji.jpg', isVeg: true },
  { id: 28, name: 'Veg Spring Rolls (6 pcs)', category: 'snacks', price: 149, rating: 4.6, image: 'assets/images/spring_rolls.jpg', isVeg: true },
  { id: 29, name: 'Chicken Seekh Kebab', category: 'snacks', price: 249, rating: 4.8, image: 'assets/images/seekh_kebab.jpg', isVeg: false },
  { id: 30, name: 'Onion Bhajiya', category: 'snacks', price: 69, rating: 4.6, image: 'assets/images/bhajiya.jpg', isVeg: true },
  // Rice
  { id: 31, name: 'Steamed Plain Rice', category: 'rice', price: 99, rating: 4.5, image: 'assets/images/plain_rice.jpg', isVeg: true },
  { id: 32, name: 'Jeera Rice', category: 'rice', price: 149, rating: 4.7, image: 'assets/images/jeera_rice.jpg', isVeg: true },
  { id: 33, name: 'Ghee Rice', category: 'rice', price: 179, rating: 4.8, image: 'assets/images/ghee_rice.jpg', isVeg: true },
  { id: 34, name: 'Egg Fried Rice', category: 'rice', price: 199, rating: 4.7, image: 'assets/images/egg_fried_rice.jpg', isVeg: false },
  { id: 35, name: 'Curd Rice', category: 'rice', price: 129, rating: 4.6, image: 'assets/images/curd_rice.jpg', isVeg: true }
];

let cartCount = 0;
const favorites = new Set();

function initMenuFilters() {
  const menuGrid = document.getElementById('menu-grid');
  if (!menuGrid) return;

  const categoryBtns = document.querySelectorAll('.category-btn');
  const searchInput = document.getElementById('menu-search');
  const priceRange = document.getElementById('price-range');
  const priceValue = document.getElementById('price-value');
  const sortBySelect = document.getElementById('sort-by');

  let currentCategory = 'all';
  let searchQuery = '';
  let maxPrice = 1200;
  let currentSort = 'rating-desc';

  // Render initial menu cards
  const renderMenu = () => {
    // Filter
    let filtered = menuItems.filter(item => {
      const matchCategory = currentCategory === 'all' || item.category === currentCategory;
      const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchPrice = item.price <= maxPrice;
      return matchCategory && matchSearch && matchPrice;
    });

    // Sort
    if (currentSort === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'rating-desc') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    // HTML Output
    if (filtered.length === 0) {
      menuGrid.innerHTML = `
        <div class="col-span-full text-center py-12 text-stone-500 dark:text-stone-400">
          <p class="text-xl font-display font-medium mb-2">No culinary items found</p>
          <p class="text-sm">Try adjusting your filters, price range, or search criteria.</p>
        </div>
      `;
      return;
    }

    menuGrid.innerHTML = filtered.map(item => `
      <div class="glass-card rounded-2xl overflow-hidden flex flex-col h-full group" data-id="${item.id}">
        <div class="relative overflow-hidden aspect-[4/3] bg-stone-900">
          <img src="${item.image}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
          <div class="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
            <span class="px-3 py-1 text-xs font-semibold rounded-full glass-panel text-stone-900 dark:text-stone-100 uppercase tracking-wider">
              ${item.category}
            </span>
            <span class="px-3 py-1 text-xs font-semibold rounded-full flex items-center gap-1 ${item.isVeg ? 'bg-emerald-500/80 text-white' : 'bg-rose-500/80 text-white'}">
              <span class="w-1.5 h-1.5 rounded-full bg-white"></span>
              ${item.isVeg ? 'Veg' : 'Non-Veg'}
            </span>
          </div>
          <button class="favorite-btn absolute top-4 right-4 z-10 w-9 h-9 rounded-full glass-panel flex items-center justify-center text-rose-500 hover:scale-110 transition-transform" aria-label="Favorite item">
            <svg class="w-5 h-5 ${favorites.has(item.id) ? 'fill-rose-500' : 'fill-none stroke-current'}" stroke-width="2" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </button>
        </div>
        <div class="p-6 flex flex-col flex-grow">
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-1.5 text-amber-500">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
              </svg>
              <span class="text-sm font-semibold">${item.rating}</span>
            </div>
            <span class="text-lg font-bold font-display text-orange-600 dark:text-orange-400">₹${item.price}</span>
          </div>
          <h3 class="text-lg font-semibold font-display mb-4 text-stone-900 dark:text-stone-100 flex-grow group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
            ${item.name}
          </h3>
          <button class="add-to-cart-btn w-full py-2.5 rounded-xl border border-orange-600 dark:border-orange-500 text-orange-600 dark:text-orange-400 font-semibold text-sm transition-all duration-300 hover:bg-orange-600 dark:hover:bg-orange-500 hover:text-white flex items-center justify-center gap-2 cursor-pointer">
            <svg class="w-4 h-4 fill-none stroke-current" stroke-width="2" viewBox="0 0 24 24">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            Add to Cart
          </button>
        </div>
      </div>
    `).join('');

    // Attach Event Listeners to rendered elements
    document.querySelectorAll('.favorite-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const card = e.currentTarget.closest('[data-id]');
        const itemId = parseInt(card.getAttribute('data-id'));
        const item = menuItems.find(i => i.id === itemId);

        if (favorites.has(itemId)) {
          favorites.delete(itemId);
          e.currentTarget.querySelector('svg').classList.remove('fill-rose-500');
          e.currentTarget.querySelector('svg').classList.add('fill-none');
          showToast(`Removed ${item.name} from favorites`, 'warning');
        } else {
          favorites.add(itemId);
          e.currentTarget.querySelector('svg').classList.add('fill-rose-500');
          e.currentTarget.querySelector('svg').classList.remove('fill-none');
          showToast(`Added ${item.name} to favorites`, 'success');
        }
      });
    });

    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const card = e.currentTarget.closest('[data-id]');
        const itemId = parseInt(card.getAttribute('data-id'));
        const item = menuItems.find(i => i.id === itemId);

        cartCount++;
        const cartBadge = document.getElementById('cart-badge');
        if (cartBadge) {
          cartBadge.textContent = cartCount;
          cartBadge.classList.remove('hidden');
          // Simple pulse pop animation
          cartBadge.classList.add('scale-125');
          setTimeout(() => cartBadge.classList.remove('scale-125'), 200);
        }

        showToast(`Added ${item.name} to Cart!`, 'success');
      });
    });
  };

  // Category filter handlers
  categoryBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      categoryBtns.forEach(b => b.classList.remove('bg-orange-600', 'text-white'));
      categoryBtns.forEach(b => b.classList.add('glass-panel', 'text-stone-700', 'dark:text-stone-300'));

      e.currentTarget.classList.remove('glass-panel', 'text-stone-700', 'dark:text-stone-300');
      e.currentTarget.classList.add('bg-orange-600', 'text-white');

      currentCategory = e.currentTarget.getAttribute('data-category');
      renderMenu();
    });
  });

  // Search input handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderMenu();
    });
  }

  // Price Range input handler
  if (priceRange && priceValue) {
    priceRange.addEventListener('input', (e) => {
      maxPrice = parseFloat(e.target.value);
      priceValue.textContent = `₹${maxPrice}`;
      renderMenu();
    });
  }

  // Sorting Handler
  if (sortBySelect) {
    sortBySelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderMenu();
    });
  }

  // Initial render call
  renderMenu();
}

/* ==========================================================================
   9. Reservation Form Logic (Date constraints, validator & modal popup)
   ========================================================================== */
function initReservation() {
  const reservationForm = document.getElementById('reservation-form');
  const dateInput = document.getElementById('res-date');
  const successModal = document.getElementById('reservation-success-modal');
  const closeModalBtn = document.getElementById('close-success-modal');

  if (!reservationForm) return;

  // Set min date of reservation to today
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    let mm = today.getMonth() + 1; // Months start at 0
    let dd = today.getDate();

    if (mm < 10) mm = `0${mm}`;
    if (dd < 10) dd = `0${dd}`;

    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Form inputs
    const name = document.getElementById('res-name').value.trim();
    const phone = document.getElementById('res-phone').value.trim();
    const email = document.getElementById('res-email').value.trim();
    const date = dateInput.value;
    const time = document.getElementById('res-time').value;
    const guests = document.getElementById('res-guests').value;
    const requests = document.getElementById('res-requests').value.trim();

    // Validation
    if (!name || !phone || !email || !date || !time || !guests) {
      showToast('Please fill out all mandatory fields.', 'error');
      return;
    }

    // Phone format checker
    const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    if (!phoneRegex.test(phone)) {
      showToast('Please enter a valid telephone number.', 'error');
      return;
    }

    // Email format checker
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    // Fill the success modal placeholders
    document.getElementById('modal-guest-count').textContent = guests;
    document.getElementById('modal-date-time').textContent = `${date} at ${time}`;

    // Display modal
    if (successModal) {
      successModal.classList.remove('hidden');
      successModal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }

    // Reset Form
    reservationForm.reset();
    showToast('Reservation booked successfully!', 'success');
  });

  // Close modal handler
  if (closeModalBtn && successModal) {
    closeModalBtn.addEventListener('click', () => {
      successModal.classList.add('hidden');
      successModal.classList.remove('flex');
      document.body.style.overflow = '';
    });
  }
}

/* ==========================================================================
   10. Auto sliding customer carousel with manual & touch controls
   ========================================================================== */
function initCarousel() {
  const track = document.getElementById('carousel-track');
  const slides = document.querySelectorAll('.carousel-slide');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const dotsContainer = document.getElementById('carousel-dots');

  if (!track || slides.length === 0) return;

  let currentIdx = 0;
  let autoplayInterval;
  const slideCount = slides.length;

  // Render dots
  if (dotsContainer) {
    dotsContainer.innerHTML = Array.from({ length: slideCount })
      .map((_, i) => `<button class="w-3 h-3 rounded-full cursor-pointer transition-colors ${i === 0 ? 'bg-orange-600' : 'bg-stone-300 dark:bg-stone-700'}" data-slide="${i}" aria-label="Go to slide ${i + 1}"></button>`)
      .join('');
  }

  const dots = dotsContainer ? dotsContainer.querySelectorAll('button') : [];

  const updateCarousel = (index) => {
    currentIdx = (index + slideCount) % slideCount;

    // Shift track
    track.style.transform = `translateX(-${currentIdx * 100}%)`;

    // Active Dot update
    dots.forEach((dot, idx) => {
      if (idx === currentIdx) {
        dot.classList.remove('bg-stone-300', 'dark:bg-stone-700');
        dot.classList.add('bg-orange-600');
      } else {
        dot.classList.remove('bg-orange-600');
        dot.classList.add('bg-stone-300', 'dark:bg-stone-700');
      }
    });
  };

  const nextSlide = () => updateCarousel(currentIdx + 1);
  const prevSlide = () => updateCarousel(currentIdx - 1);

  // Buttons Event Listeners
  if (nextBtn) nextBtn.addEventListener('click', () => { resetAutoplay(); nextSlide(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { resetAutoplay(); prevSlide(); });

  // Dots Action
  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      resetAutoplay();
      const targetIdx = parseInt(e.currentTarget.getAttribute('data-slide'));
      updateCarousel(targetIdx);
    });
  });

  // Autoplay functionality
  const startAutoplay = () => {
    autoplayInterval = setInterval(nextSlide, 5000); // Shift every 5s
  };

  const resetAutoplay = () => {
    clearInterval(autoplayInterval);
    startAutoplay();
  };

  startAutoplay();

  // Pause autoplay on mouse hover
  track.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
  track.addEventListener('mouseleave', startAutoplay);

  // Swipe / Touch Support
  let touchStartX = 0;
  let touchEndX = 0;

  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  const handleSwipe = () => {
    const swipeThreshold = 50;
    if (touchStartX - touchEndX > swipeThreshold) {
      // Swiped Left -> Next Slide
      resetAutoplay();
      nextSlide();
    } else if (touchEndX - touchStartX > swipeThreshold) {
      // Swiped Right -> Prev Slide
      resetAutoplay();
      prevSlide();
    }
  };
}

/* ==========================================================================
   11. Photo Gallery Lightbox Overlay
   ========================================================================== */
function initLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');

  if (!lightbox || !lightboxImg) return;

  galleryItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const img = e.currentTarget.querySelector('img');
      const caption = e.currentTarget.getAttribute('data-caption') || img.alt;

      lightboxImg.src = img.src;
      if (lightboxCaption) lightboxCaption.textContent = caption;

      lightbox.classList.remove('hidden');
      lightbox.classList.add('flex');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // ESC Key to close lightbox
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
      closeLightbox();
    }
  });
}

/* ==========================================================================
   12. Stats Counters Animation (Intersection Observer)
   ========================================================================== */
function initCounters() {
  const counters = document.querySelectorAll('.stat-counter');
  if (counters.length === 0) return;

  const countUp = (el) => {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000; // 2 seconds animation duration
    const start = 0;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function (easeOutQuad)
      const ease = progress * (2 - progress);
      const currentVal = Math.floor(start + ease * (target - start));

      el.textContent = currentVal;

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        el.textContent = target; // Ensure perfect accuracy at completion
      }
    };

    requestAnimationFrame(animate);
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        obs.unobserve(entry.target); // Trigger count up once
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

/* ==========================================================================
   13. Toast Notification Alert Generator
   ========================================================================== */
let toastContainer;

function initToasts() {
  toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    // Dynamically insert container if it is not present in index.html
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-none';
    document.body.appendChild(toastContainer);
  }
}

function showToast(message, type = 'success') {
  if (!toastContainer) initToasts();

  const toast = document.createElement('div');
  toast.className = `glass-panel pointer-events-auto px-5 py-3.5 rounded-xl shadow-lg flex items-center gap-3 max-w-sm translate-y-6 opacity-0 transition-all duration-300 border-l-4`;

  // Style types
  let icon = '';
  if (type === 'success') {
    toast.classList.add('border-emerald-500');
    icon = `<svg class="w-5 h-5 text-emerald-500 fill-none stroke-current" stroke-width="2" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>`;
  } else if (type === 'error') {
    toast.classList.add('border-rose-500');
    icon = `<svg class="w-5 h-5 text-rose-500 fill-none stroke-current" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
  } else if (type === 'warning') {
    toast.classList.add('border-amber-500');
    icon = `<svg class="w-5 h-5 text-amber-500 fill-none stroke-current" stroke-width="2" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
  } else {
    toast.classList.add('border-blue-500');
    icon = `<svg class="w-5 h-5 text-blue-500 fill-none stroke-current" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
  }

  toast.innerHTML = `
    <div class="flex-shrink-0">${icon}</div>
    <p class="text-sm font-semibold font-display text-stone-850 dark:text-stone-150">${message}</p>
  `;

  toastContainer.appendChild(toast);

  // Trigger animations
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-6', 'opacity-0');
  });

  // Remove toast
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-[-12px]');
    toast.addEventListener('transitionend', () => toast.remove());
  }, 4000);
}

/* ==========================================================================
   14. Opening Status & Live Clock (Dynamic hours notification)
   ========================================================================== */
function initLiveClock() {
  const clockElement = document.getElementById('live-clock');
  const statusElement = document.getElementById('business-status');
  if (!clockElement) return;

  const updateClockAndStatus = () => {
    const now = new Date();
    // Format options
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
    clockElement.textContent = now.toLocaleTimeString('en-US', timeOptions);

    const currentHour = now.getHours();

    // Custom logic: Restaurant opens at 11 AM (11) and closes at 11 PM (23)
    if (currentHour >= 11 && currentHour < 23) {
      if (statusElement) {
        statusElement.innerHTML = `
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-350">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            We are Open Now
          </span>
        `;
      }
    } else {
      if (statusElement) {
        statusElement.innerHTML = `
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-350">
            <span class="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
            We are Closed Now
          </span>
        `;
      }
    }
  };

  updateClockAndStatus();
  setInterval(updateClockAndStatus, 1000); // update every second
}

/* ==========================================================================
   15. Scroll to Top Button Interactions
   ========================================================================== */
function initScrollToTop() {
  const btn = document.getElementById('scroll-top-btn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
    } else {
      btn.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
