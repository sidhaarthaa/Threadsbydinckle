/* =========================================
   Threads by Dinckle - App JavaScript
   ========================================= */

(function () {
    'use strict';

    // ========== STATE ==========
    const state = {
        cart: [],
        currentFilter: 'all'
    };

    // ========== DOM REFERENCES ==========
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

    // ========== CART ==========
    function initCart() {
        const cartBtn = $("#cartBtn");
        const cartCloseBtns = $$('#cartClose, #cartCloseMobile');
        const cartOverlay = $('#cartOverlay');
        const cartDrawer = $('#cartDrawer');
        const brandLogo = $('.pill-nav__logo');
        let lastScrollY = window.scrollY;

        if (!cartBtn || !cartDrawer || !cartOverlay || !cartCloseBtns.length) return;

        function openCart() {
            lastScrollY = window.scrollY;
            cartOverlay.classList.add('active');
            cartDrawer.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeCart(options = {}) {
            const restoreScroll = options.restoreScroll === true;
            cartOverlay.classList.remove('active');
            cartDrawer.classList.remove('active');
            document.body.style.overflow = '';

            if (restoreScroll) {
                window.scrollTo({ top: lastScrollY, behavior: 'auto' });
            }
        }

        cartBtn.addEventListener('click', openCart);
        cartCloseBtns.forEach(btn => btn.addEventListener('click', () => closeCart()));
        cartOverlay.addEventListener('click', closeCart);

        if (brandLogo) {
            brandLogo.addEventListener('click', (e) => {
                if (!cartDrawer.classList.contains('active')) return;
                e.preventDefault();
                e.stopImmediatePropagation();
                closeCart({ restoreScroll: true });
            });
        }

        document.addEventListener('click', (e) => {
            const continueBtn = e.target.closest('#continueShopping');
            if (continueBtn) {
                e.preventDefault();
                closeCart();
                document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' });
                return;
            }

            const addBtn = e.target.closest('[data-add-to-cart]');
            if (!addBtn) return;

            const card = addBtn.closest('.product-card');
            if (!card) return;

            const id = card.dataset.id;
            const name = card.dataset.name;
            const price = parseFloat(card.dataset.price);
            const image = card.dataset.image;

            addToCart({ id, name, price, image });

            addBtn.textContent = 'Added!';
            addBtn.style.background = 'var(--color-champagne)';
            setTimeout(() => {
                addBtn.textContent = 'Add to Cart';
                addBtn.style.background = '';
            }, 1500);
        });

        window._openCart = openCart;
        window._closeCart = closeCart;
    }

    function addToCart(item) {
        const existing = state.cart.find(i => i.id === item.id);
        if (existing) {
            existing.qty += 1;
        } else {
            state.cart.push({ ...item, qty: 1 });
        }
        updateCartUI();
        window._openCart?.();
    }

    function removeFromCart(id) {
        state.cart = state.cart.filter(i => i.id !== id);
        updateCartUI();
    }

    function updateCartQty(id, delta) {
        const item = state.cart.find(i => i.id === id);
        if (!item) return;

        item.qty += delta;
        if (item.qty <= 0) {
            removeFromCart(id);
            return;
        }

        updateCartUI();
    }

    function updateCartUI() {
        const cartItems = $('#cartItems');
        const cartFooter = $('#cartFooter');
        const cartBadge = $('#cartBadge');
        const cartSubtotal = $('#cartSubtotal');

        if (!cartItems || !cartFooter || !cartSubtotal) return;

        const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);

        if (cartBadge) {
            cartBadge.textContent = totalQty;
            cartBadge.classList.toggle('visible', totalQty > 0);
        }

        if (state.cart.length === 0) {
            cartItems.innerHTML = '';
            cartItems.appendChild(createEmptyCartHTML());
            cartFooter.style.display = 'none';
            return;
        }

        cartFooter.style.display = 'block';

        let html = '';
        let subtotal = 0;

        state.cart.forEach(item => {
            subtotal += item.price * item.qty;
            html += `
        <div class="cart-item">
          <div class="cart-item__image">
            <img src="${item.image}" alt="${item.name}">
          </div>
          <div class="cart-item__details">
            <p class="cart-item__name">${item.name}</p>
            <p class="cart-item__variant">Silk - One Size</p>
            <div class="cart-item__bottom">
              <div class="cart-item__qty">
                <button onclick="window._updateCartQty('${item.id}', -1)" aria-label="Decrease">-</button>
                <span>${item.qty}</span>
                <button onclick="window._updateCartQty('${item.id}', 1)" aria-label="Increase">+</button>
              </div>
              <span class="cart-item__price">$${(item.price * item.qty).toFixed(2)}</span>
            </div>
          </div>
        </div>
      `;
        });

        cartItems.innerHTML = html;
        cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    }

    function createEmptyCartHTML() {
        const div = document.createElement('div');
        div.className = 'cart-drawer__empty';
        div.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
      <p>Your cart is empty</p>
      <a href="#products" class="lookbook__cta" id="continueShopping">Continue Shopping</a>
    `;
        return div;
    }

    window._updateCartQty = updateCartQty;

    // ========== PRODUCT FILTERS ==========
    function initProductFilters() {
        const filterBtns = $$('.filter-btn');
        const productCards = $$('.product-card');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                state.currentFilter = filter;

                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                productCards.forEach(card => {
                    const category = card.dataset.category;
                    if (filter === 'all' || category === filter) {
                        card.style.display = '';
                        card.style.animation = 'fadeUp 0.6s var(--ease-out) forwards';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // ========== QUICK VIEW ==========
    function initQuickView() {
        const overlay = $('#quickViewOverlay');
        const qvClose = $('#qvClose');
        const qvImage = $('#qvImage');
        const qvName = $('#qvName');
        const qvPrice = $('#qvPrice');
        const qvCartPrice = $('#qvCartPrice');
        const qvAddToCart = $('#qvAddToCart');

        if (!overlay || !qvClose || !qvImage || !qvName || !qvPrice || !qvCartPrice || !qvAddToCart) return;

        let currentProduct = null;

        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('.quick-view-trigger');
            if (!trigger) return;

            const card = trigger.closest('.product-card');
            if (!card) return;

            currentProduct = {
                id: card.dataset.id,
                name: card.dataset.name,
                price: parseFloat(card.dataset.price),
                image: card.dataset.image
            };

            qvImage.src = currentProduct.image;
            qvImage.alt = currentProduct.name;
            qvName.textContent = currentProduct.name;

            const originalPrice = card.dataset.original;
            if (originalPrice) {
                qvPrice.innerHTML = `$${currentProduct.price.toFixed(2)} <span class="original">$${parseFloat(originalPrice).toFixed(2)}</span>`;
            } else {
                qvPrice.textContent = `$${currentProduct.price.toFixed(2)}`;
            }

            qvCartPrice.textContent = `$${currentProduct.price.toFixed(2)}`;
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        function closeQuickView() {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
            currentProduct = null;
        }

        qvClose.addEventListener('click', closeQuickView);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeQuickView();
        });

        qvAddToCart.addEventListener('click', () => {
            if (currentProduct) {
                addToCart(currentProduct);
                closeQuickView();
            }
        });

        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('quick-view__color-opt')) {
                $$('.quick-view__color-opt').forEach(c => c.classList.remove('active'));
                e.target.classList.add('active');
            }
        });
    }

    // ========== SCROLL ANIMATIONS ==========
    function initScrollAnimations() {
        const reveals = $$('.reveal');
        if (!reveals.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(el => observer.observe(el));
    }

    // ========== SMOOTH SCROLL ==========
    function initSmoothScroll() {
        $$('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }

    // ========== NEWSLETTER FORM ==========
    function initNewsletter() {
        const form = $('#newsletterForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input');
            const btn = form.querySelector('button');

            btn.textContent = 'Subscribed!';
            btn.style.background = '#6B8F71';
            input.value = '';

            setTimeout(() => {
                btn.textContent = 'Subscribe';
                btn.style.background = '';
            }, 3000);
        });
    }

    // ========== COLOR SWATCH SELECTION ==========
    function initColorSwatches() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('product-card__color-swatch')) {
                const card = e.target.closest('.product-card');
                if (card) {
                    $$('.product-card__color-swatch', card).forEach(s => s.classList.remove('active'));
                    e.target.classList.add('active');
                }
            }
        });
    }

    // ========== KEYBOARD ACCESSIBILITY ==========
    function initKeyboard() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const cartDrawer = $('#cartDrawer');
                if (cartDrawer?.classList.contains('active')) {
                    window._closeCart?.();
                }

                const qvOverlay = $('#quickViewOverlay');
                if (qvOverlay?.classList.contains('active')) {
                    qvOverlay.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });
    }

    // ========== HERO PARALLAX ==========
    function initHeroParallax() {
        const heroImg = $('#heroImage');
        if (!heroImg || window.matchMedia('(max-width: 900px), (prefers-reduced-motion: reduce)').matches) return;

        let ticking = false;
        window.addEventListener('scroll', () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                const scrolled = window.scrollY;
                if (scrolled < window.innerHeight) {
                    heroImg.style.transform = `scale(1.05) translateY(${scrolled * 0.15}px)`;
                }
                ticking = false;
            });
        }, { passive: true });
    }

    // ========== PILL NAV ==========
    function initPillNav() {
        const pillNav = $('#pillNav');
        if (!pillNav) return;

        const pillLinks = $$('.pill-nav__link');
        const menuBtn = $('#pillMenuBtn');
        const mobilePanel = $('#pillMobileNav');
        const mobileLinks = $$('[data-pill-mobile-link]');
        const mobileCartBtn = $('#pillMobileCartBtn');
        const cartBtn = $('#cartBtn');
        const sections = ['collections', 'products', 'lookbook', 'about'];
        const sectionMap = {};

        sections.forEach(id => {
            const el = document.getElementById(id);
            if (el) sectionMap[id] = el;
        });

        function updateActiveLink() {
            const scrollY = window.scrollY + window.innerHeight / 3;
            let activeId = '';

            for (const id of sections) {
                if (sectionMap[id] && sectionMap[id].offsetTop <= scrollY) {
                    activeId = id;
                }
            }

            pillLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (href === `#${activeId}`) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }

        window.addEventListener('scroll', updateActiveLink, { passive: true });
        updateActiveLink();

        function closeMobileMenu() {
            if (!mobilePanel || !menuBtn) return;
            mobilePanel.classList.remove('active');
            menuBtn.setAttribute('aria-expanded', 'false');
        }

        if (menuBtn && mobilePanel) {
            menuBtn.addEventListener('click', () => {
                const willOpen = !mobilePanel.classList.contains('active');
                mobilePanel.classList.toggle('active', willOpen);
                menuBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
            });

            mobileLinks.forEach(link => {
                link.addEventListener('click', closeMobileMenu);
            });

            document.addEventListener('click', (e) => {
                const clickedInsideNav = e.target.closest('#pillNav') || e.target.closest('#pillMobileNav');
                if (!clickedInsideNav) {
                    closeMobileMenu();
                }
            });

            window.addEventListener('resize', () => {
                if (window.innerWidth > 900) {
                    closeMobileMenu();
                }
            });
        }

        if (mobileCartBtn && cartBtn) {
            mobileCartBtn.addEventListener('click', () => {
                closeMobileMenu();
                cartBtn.click();
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeMobileMenu();
            }
        });

        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                pillNav.style.background = 'rgba(255, 255, 255, 0.96)';
                pillNav.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1), 0 4px 24px rgba(0,0,0,0.08)';
            } else {
                pillNav.style.background = 'rgba(255, 255, 255, 0.92)';
                pillNav.style.boxShadow = '0 1px 3px rgba(0,0,0,0.08), 0 4px 20px rgba(0,0,0,0.06)';
            }
        }, { passive: true });
    }

    // ========== INIT ==========
    function init() {
        initCart();
        initProductFilters();
        initQuickView();
        initScrollAnimations();
        initSmoothScroll();
        initNewsletter();
        initColorSwatches();
        initKeyboard();
        initHeroParallax();
        initPillNav();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();


