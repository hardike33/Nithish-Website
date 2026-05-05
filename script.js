/* ============================================
   SHOP Department Store — script.js
   Full Interactive JavaScript
   ============================================ */

'use strict';

// ===== DATA =====
const products = [
  { id:1,  name:'Premium Basmati Rice Bag',   category:'groceries',   price:349,  oldPrice:499,  emoji:'🌾', rating:4.5, reviews:128, badge:'SALE', desc:'Long grain premium basmati rice, aromatic and perfect for biryani. 5kg pack.' },
  { id:2,  name:'Pure Sunflower Cooking Oil', category:'groceries',   price:189,  oldPrice:240,  emoji:'🫙', rating:4.3, reviews:87,  badge:'SALE', desc:'Cold-pressed, cholesterol-free sunflower oil. Ideal for deep frying and cooking. 1L.' },
  { id:3,  name:'Soft Drink Party Pack',      category:'beverages',   price:299,  oldPrice:350,  emoji:'🥤', rating:4.6, reviews:215, badge:'HOT',  desc:'6-pack assorted cold drinks — Cola, Lime, Orange. 300ml cans each.' },
  { id:4,  name:'Herbal Shampoo & Conditioner',category:'beauty',     price:449,  oldPrice:599,  emoji:'🧴', rating:4.7, reviews:342, badge:'BOGO', desc:'Enriched with neem, amla and coconut. Reduces hair fall. 400ml each.' },
  { id:5,  name:'Wireless Noise-Cancel Headphones',category:'electronics',price:2499,oldPrice:3999,emoji:'🎧',rating:4.8,reviews:519,badge:'DEAL',desc:'40hr battery, active noise cancellation, premium sound. Foldable design.' },
  { id:6,  name:'Men\'s Premium Polo T-Shirt', category:'fashion',    price:599,  oldPrice:999,  emoji:'👕', rating:4.4, reviews:196, badge:'SALE', desc:'100% cotton breathable polo. Available in 12 colours. M, L, XL, XXL.' },
  { id:7,  name:'Assorted Snack Combo Pack',  category:'snacks',      price:249,  oldPrice:320,  emoji:'🍿', rating:4.5, reviews:143, badge:'NEW',  desc:'Mix of chips, popcorn, crackers and nuts. Party-ready combo box.' },
  { id:8,  name:'Mango Alphonso Juice 1L',    category:'beverages',   price:99,   oldPrice:130,  emoji:'🥭', rating:4.6, reviews:88,  badge:'NEW',  desc:'100% natural Alphonso mango juice, no added sugar or preservatives. 1L.' },
  { id:9,  name:'Bluetooth Smart Speaker',    category:'electronics', price:1299, oldPrice:1999, emoji:'🔊', rating:4.7, reviews:277, badge:'HOT',  desc:'360° surround sound, 12hr battery, IPX5 waterproof. Compact & portable.' },
  { id:10, name:'Women\'s Kurta Set',         category:'fashion',     price:799,  oldPrice:1299, emoji:'👘', rating:4.6, reviews:311, badge:'SALE', desc:'Printed cotton kurta with palazzo. Festive & casual wear. Sizes XS–XXL.' },
  { id:11, name:'Organic Turmeric Powder',    category:'groceries',   price:79,   oldPrice:110,  emoji:'🫚', rating:4.8, reviews:64,  badge:'ORG',  desc:'Pure organic turmeric sourced from farms in Erode, 200g airtight pack.' },
  { id:12, name:'Green Tea (25 bags)',         category:'beverages',   price:149,  oldPrice:199,  emoji:'🍵', rating:4.5, reviews:127, badge:'NEW',  desc:'Antioxidant-rich green tea. Assorted variants — Tulsi, Ginger, Mint.' },
];

const reviews = [
  { name:'Priya Sharma',  initial:'P', rating:5, role:'Regular Customer',  text:'SHOP has completely transformed my grocery routine. The quality of fresh produce is outstanding and delivery is always on time. Highly recommended!' },
  { name:'Arjun Mehta',   initial:'A', rating:5, role:'Electronics Buyer', text:'Bought headphones and a speaker from SHOP. Genuine products, great prices and the customer service team is super helpful. 5 stars!' },
  { name:'Sunita Devi',   initial:'S', rating:4, role:'Fashion Lover',     text:'I love shopping here for kurtas and ethnic wear. The quality is impressive for the price and returns are hassle-free. Will keep coming back!' },
  { name:'Rajesh Kumar',  initial:'R', rating:5, role:'Family Shopper',    text:'One-stop shop for my entire family\'s needs. Groceries, electronics, clothes — all under one roof. Weekend offers are always fantastic!' },
  { name:'Ananya Patel',  initial:'A', rating:4, role:'Beauty Enthusiast', text:'The beauty section has really improved. Found my favourite brands at a discount. The BOGO offers are unbeatable value for money.' },
  { name:'Vikram Singh',  initial:'V', rating:5, role:'Tech Enthusiast',   text:'Got my Bluetooth speaker here for almost 35% off. Authentic product, sealed box, fast delivery. SHOP has earned my trust for electronics.' },
];

const chatResponses = {
  'track my order':   '📦 Please visit the "Order Tracking" section or share your order ID and I\'ll help you track it right away!',
  'today\'s offers':  '🔥 Today\'s top deals: 50% OFF Electronics, BOGO on Beauty, ₹200 OFF with code WEEKEND200. Check the Offers section!',
  'return policy':    '↩️ We offer hassle-free 7-day returns on all products. Items must be unused and in original packaging. No questions asked!',
  'delivery':         '🚚 Free delivery on orders above ₹999. Same-day delivery available in select pin codes. Express delivery in 2-3 hours!',
  'payment':          '💳 We accept all major cards, UPI, Net Banking, Wallets and EMI options. 100% secure payment gateway.',
  default:            '🤖 Thanks for reaching out! Our team will get back to you within 24 hours. Meanwhile, you can browse our FAQs or call us at +91 98765 43210.'
};

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('shopCart') || '[]');
let wishlist = new Set(JSON.parse(localStorage.getItem('shopWishlist') || '[]'));
let currentFilter = 'all';
let currentPrice  = 'all';
let currentSort   = 'default';
let reviewIndex   = 0;
let isDark        = localStorage.getItem('shopDark') === 'true';
let modalQty      = 1;
let modalProduct  = null;

// ===== DOM HELPERS =====
const $  = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => [...ctx.querySelectorAll(sel)];
const show  = el => { if(el){ el.classList.add('show'); el.classList.add('open'); } };
const hide  = el => { if(el){ el.classList.remove('show'); el.classList.remove('open'); } };

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initDark();
  renderProducts();
  renderReviews();
  updateCartUI();
  initNavbar();
  initScrollReveal();
  initFilters();
  initCarousel();
  startCountdown();
  initEvents();
});

// ===== DARK MODE =====
function initDark() {
  if (isDark) document.body.classList.add('dark');
  updateDarkIcon();
}
function updateDarkIcon() {
  const btn = $('#darkToggle');
  if (btn) btn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}
$('#darkToggle')?.addEventListener('click', () => {
  isDark = !isDark;
  document.body.classList.toggle('dark', isDark);
  localStorage.setItem('shopDark', isDark);
  updateDarkIcon();
});

// ===== NAVBAR =====
function initNavbar() {
  const navbar = $('#navbar');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 60);
    const btt = $('#backToTop');
    btt?.classList.toggle('show', window.scrollY > 400);
  });

  // Hamburger
  $('#hamburger')?.addEventListener('click', () => {
    $('#navLinks')?.classList.toggle('open');
  });

  // Active nav link on scroll
  const sections = $$('section[id]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        $$('.nav-link').forEach(a => a.classList.remove('active'));
        const link = $(`.nav-link[href="#${entry.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => observer.observe(s));

  // Close nav on link click (mobile)
  $$('.nav-link').forEach(l => l.addEventListener('click', () => {
    $('#navLinks')?.classList.remove('open');
  }));
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const items = $$('.cat-card, .product-card, .offer-card, .review-card, .info-card');
  items.forEach(el => el.classList.add('fade-in'));
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 60);
      }
    });
  }, { threshold: 0.1 });
  items.forEach(el => obs.observe(el));
}

// ===== SEARCH =====
$('#searchBtn')?.addEventListener('click', doSearch);
$('#searchInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });

function doSearch() {
  const q = $('#searchInput')?.value?.trim().toLowerCase();
  if (!q) return;
  const matched = products.filter(p => p.name.toLowerCase().includes(q) || p.category.includes(q));
  renderProductCards(matched);
  document.querySelector('#products')?.scrollIntoView({ behavior:'smooth' });
  showToast(`Showing ${matched.length} result(s) for "${q}"`);
}

// ===== FILTERS =====
function initFilters() {
  $$('.pill').forEach(btn => btn.addEventListener('click', () => {
    $$('.pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    applyFilters();
  }));
  $('#priceFilter')?.addEventListener('change', e => { currentPrice = e.target.value; applyFilters(); });
  $('#sortFilter')?.addEventListener('change', e => { currentSort = e.target.value; applyFilters(); });
}

function applyFilters() {
  let filtered = [...products];
  if (currentFilter !== 'all') filtered = filtered.filter(p => p.category === currentFilter);
  if (currentPrice === 'low')  filtered = filtered.filter(p => p.price < 500);
  if (currentPrice === 'mid')  filtered = filtered.filter(p => p.price >= 500 && p.price <= 2000);
  if (currentPrice === 'high') filtered = filtered.filter(p => p.price > 2000);
  if (currentSort === 'price-low')  filtered.sort((a,b) => a.price - b.price);
  if (currentSort === 'price-high') filtered.sort((a,b) => b.price - a.price);
  if (currentSort === 'rating')     filtered.sort((a,b) => b.rating - a.rating);
  renderProductCards(filtered);
}

// ===== RENDER PRODUCTS =====
function renderProducts() { renderProductCards(products); }

function renderProductCards(list) {
  const grid = $('#productsGrid');
  if (!grid) return;
  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-muted)">
      <i class="fas fa-search" style="font-size:3rem;margin-bottom:16px;display:block;opacity:0.3"></i>
      <p style="font-size:1.1rem;font-weight:600">No products found</p>
      <p style="margin-top:8px">Try different filters or search terms</p>
    </div>`;
    return;
  }
  grid.innerHTML = list.map(p => productCard(p)).join('');

  // Re-observe new cards
  $$('.product-card').forEach(el => {
    el.classList.add('fade-in');
    setTimeout(() => el.classList.add('visible'), 100);
  });
  bindProductEvents();
}

function stars(rating) {
  let html = '';
  for (let i=1; i<=5; i++) {
    if (i <= Math.floor(rating)) html += '<i class="fas fa-star"></i>';
    else if (i - rating < 1) html += '<i class="fas fa-star-half-alt"></i>';
    else html += '<i class="far fa-star"></i>';
  }
  return html;
}

function productCard(p) {
  const disc = Math.round((1 - p.price/p.oldPrice)*100);
  const inWish = wishlist.has(p.id);
  const badgeClass = p.badge === 'NEW' || p.badge === 'ORG' ? 'new' : '';
  return `
    <div class="product-card" data-id="${p.id}">
      <div class="prod-img-wrap">
        <div class="prod-img">${p.emoji}</div>
        <span class="prod-badge ${badgeClass}">-${disc}%</span>
        <button class="wishlist-btn ${inWish?'active':''}" data-id="${p.id}" title="Add to Wishlist">
          <i class="${inWish?'fas':'far'} fa-heart"></i>
        </button>
        <button class="quick-view-btn" data-id="${p.id}">
          <i class="fas fa-eye"></i> Quick View
        </button>
      </div>
      <div class="prod-info">
        <span class="prod-category">${p.category}</span>
        <h3 class="prod-name">${p.name}</h3>
        <div class="prod-rating">
          <span class="stars">${stars(p.rating)}</span>
          <span class="rating-count">${p.rating} (${p.reviews})</span>
        </div>
        <div class="prod-price">
          <span class="price-new">₹${p.price}</span>
          <span class="price-old">₹${p.oldPrice}</span>
          <span class="price-save">${disc}% OFF</span>
        </div>
        <button class="add-to-cart" data-id="${p.id}">
          <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
      </div>
    </div>`;
}

function bindProductEvents() {
  $$('.add-to-cart').forEach(btn => btn.addEventListener('click', (e) => {
    const id = +btn.dataset.id;
    addToCart(id);
    btn.classList.add('added');
    btn.innerHTML = '<i class="fas fa-check"></i> Added!';
    setTimeout(() => {
      btn.classList.remove('added');
      btn.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart';
    }, 1500);
  }));

  $$('.wishlist-btn').forEach(btn => btn.addEventListener('click', () => {
    const id = +btn.dataset.id;
    if (wishlist.has(id)) {
      wishlist.delete(id);
      btn.classList.remove('active');
      btn.querySelector('i').className = 'far fa-heart';
      showToast('Removed from wishlist');
    } else {
      wishlist.add(id);
      btn.classList.add('active');
      btn.querySelector('i').className = 'fas fa-heart';
      showToast('Added to wishlist ❤️');
    }
    localStorage.setItem('shopWishlist', JSON.stringify([...wishlist]));
  }));

  $$('.quick-view-btn').forEach(btn => btn.addEventListener('click', () => {
    openProductModal(+btn.dataset.id);
  }));
}

// ===== CART =====
function addToCart(id, qty=1) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(x => x.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id, qty });
  saveCart();
  updateCartUI();
  bumpCount();
  showToast(`"${p.name}" added to cart 🛒`);
}

function saveCart() { localStorage.setItem('shopCart', JSON.stringify(cart)); }

function updateCartUI() {
  const count = cart.reduce((s,i) => s+i.qty, 0);
  $$('.cart-count, #cartItemCount').forEach(el => el.textContent = count);

  const items = $('#cartItems');
  const footer = $('#cartFooter');
  if (!items) return;

  if (!cart.length) {
    items.innerHTML = `<div class="empty-cart">
      <i class="fas fa-shopping-cart"></i>
      <p>Your cart is empty</p>
      <a href="#products" class="btn btn-primary" onclick="closeCartSidebar()">Start Shopping</a>
    </div>`;
    if (footer) footer.style.display = 'none';
    return;
  }

  items.innerHTML = cart.map(item => {
    const p = products.find(x => x.id === item.id);
    if (!p) return '';
    return `<div class="cart-item" data-id="${p.id}">
      <div class="cart-item-img">${p.emoji}</div>
      <div class="cart-item-details">
        <div class="cart-item-name">${p.name}</div>
        <div class="cart-item-price">₹${(p.price * item.qty).toLocaleString('en-IN')}</div>
        <div class="cart-qty-row">
          <button class="qty-btn" onclick="changeQty(${p.id},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${p.id},1)">+</button>
        </div>
      </div>
      <button class="remove-item" onclick="removeFromCart(${p.id})"><i class="fas fa-trash"></i></button>
    </div>`;
  }).join('');

  if (footer) footer.style.display = 'block';
  const subtotal = cart.reduce((s,i) => {
    const p = products.find(x=>x.id===i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);
  const el1 = $('#cartSubtotal'), el2 = $('#cartTotal');
  if (el1) el1.textContent = '₹' + subtotal.toLocaleString('en-IN');
  if (el2) el2.textContent = '₹' + subtotal.toLocaleString('en-IN');
}

function changeQty(id, delta) {
  const item = cart.find(x=>x.id===id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else { saveCart(); updateCartUI(); }
}

function removeFromCart(id) {
  cart = cart.filter(x=>x.id!==id);
  saveCart(); updateCartUI();
  showToast('Item removed from cart');
}

function clearCart() {
  cart = []; saveCart(); updateCartUI();
  showToast('Cart cleared');
}

function checkout() {
  showToast('🎉 Order placed successfully! Thank you for shopping with SHOP!');
  cart = []; saveCart(); updateCartUI();
  closeCartSidebar();
}

function bumpCount() {
  const el = $('#cartCount');
  if (!el) return;
  el.classList.add('bump');
  setTimeout(() => el.classList.remove('bump'), 300);
}

// ===== CART SIDEBAR EVENTS =====
function initEvents() {
  $('#cartBtn')?.addEventListener('click', openCartSidebar);
  $('#closeCart')?.addEventListener('click', closeCartSidebar);
  $('#cartOverlay')?.addEventListener('click', closeCartSidebar);
  $('#loginBtn')?.addEventListener('click', openLogin);
  $('#closeLogin')?.addEventListener('click', closeLogin);
  $('#loginOverlay')?.addEventListener('click', closeLogin);
  $('#closeModal')?.addEventListener('click', closeProductModal);
  $('#modalOverlay')?.addEventListener('click', closeProductModal);
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCartSidebar(); closeLogin(); closeProductModal(); }
  });
}

function openCartSidebar() {
  $('#cartSidebar')?.classList.add('open');
  $('#cartOverlay')?.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeCartSidebar() {
  $('#cartSidebar')?.classList.remove('open');
  $('#cartOverlay')?.classList.remove('show');
  document.body.style.overflow = '';
}

// ===== PRODUCT MODAL =====
function openProductModal(id) {
  const p = products.find(x=>x.id===id);
  if (!p) return;
  modalProduct = p; modalQty = 1;
  const disc = Math.round((1-p.price/p.oldPrice)*100);
  const mc = $('#modalContent');
  if (mc) mc.innerHTML = `
    <div class="modal-inner">
      <div class="modal-img">${p.emoji}</div>
      <div class="modal-details">
        <span class="prod-category">${p.category}</span>
        <h2>${p.name}</h2>
        <div class="modal-stars">${stars(p.rating)} <span style="color:var(--text-muted);font-size:0.9rem">(${p.reviews} reviews)</span></div>
        <div class="modal-price-row">
          <span class="modal-price">₹${p.price}</span>
          <span class="modal-old">₹${p.oldPrice}</span>
          <span class="price-save" style="background:rgba(16,185,129,0.12);padding:4px 12px;border-radius:50px">${disc}% OFF</span>
        </div>
        <p class="modal-desc">${p.desc}</p>
        <div class="modal-qty-row">
          <button class="qty-btn" onclick="changeModalQty(-1)">−</button>
          <span class="qty-num" id="modalQtyDisplay">1</span>
          <button class="qty-btn" onclick="changeModalQty(1)">+</button>
          <span style="color:var(--text-muted);font-size:0.85rem;margin-left:8px">in stock</span>
        </div>
        <button class="btn btn-primary" style="width:100%;margin-bottom:10px" onclick="addToCartFromModal()">
          <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
        <button class="btn btn-outline" style="width:100%" onclick="toggleWishlistModal(${p.id})">
          <i class="${wishlist.has(p.id)?'fas':'far'} fa-heart"></i> Wishlist
        </button>
      </div>
    </div>`;
  $('#productModal')?.classList.add('show');
  $('#modalOverlay')?.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function changeModalQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  const el = $('#modalQtyDisplay');
  if (el) el.textContent = modalQty;
}

function addToCartFromModal() {
  if (!modalProduct) return;
  addToCart(modalProduct.id, modalQty);
  closeProductModal();
}

function toggleWishlistModal(id) {
  if (wishlist.has(id)) wishlist.delete(id);
  else wishlist.add(id);
  localStorage.setItem('shopWishlist', JSON.stringify([...wishlist]));
  showToast(wishlist.has(id) ? 'Added to wishlist ❤️' : 'Removed from wishlist');
  renderProducts();
}

function closeProductModal() {
  $('#productModal')?.classList.remove('show');
  $('#modalOverlay')?.classList.remove('show');
  document.body.style.overflow = '';
}

// ===== LOGIN MODAL =====
function openLogin() {
  $('#loginModal')?.classList.add('show');
  $('#loginOverlay')?.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeLogin() {
  $('#loginModal')?.classList.remove('show');
  $('#loginOverlay')?.classList.remove('show');
  document.body.style.overflow = '';
}
function switchTab(tab) {
  const loginForm    = $('#loginForm');
  const registerForm = $('#registerForm');
  const loginTab     = $('#loginTab');
  const registerTab  = $('#registerTab');
  const title        = $('#authTitle');
  const sub          = $('#authSub');
  if (tab === 'login') {
    loginForm.style.display = 'flex'; registerForm.style.display = 'none';
    loginTab.classList.add('active'); registerTab.classList.remove('active');
    title.textContent = 'Welcome Back!'; sub.textContent = 'Login to your SHOP account';
  } else {
    registerForm.style.display = 'flex'; loginForm.style.display = 'none';
    registerTab.classList.add('active'); loginTab.classList.remove('active');
    title.textContent = 'Create Account'; sub.textContent = 'Join the SHOP family today!';
  }
}

function handleAuth(e) {
  e.preventDefault();
  showToast('🎉 Login successful! Welcome to SHOP!');
  closeLogin();
  $('#loginBtn').innerHTML = '<i class="fas fa-user-check"></i> My Account';
}

// ===== REVIEWS CAROUSEL =====
function renderReviews() {
  const carousel = $('#reviewsCarousel');
  const dots = $('#revDots');
  if (!carousel) return;

  carousel.innerHTML = reviews.map(r => `
    <div class="review-card">
      <div class="review-quote">"</div>
      <div class="review-stars">${stars(r.rating)}</div>
      <p class="review-text">"${r.text}"</p>
      <div class="reviewer">
        <div class="reviewer-avatar">${r.initial}</div>
        <div>
          <div class="reviewer-name">${r.name}</div>
          <div class="reviewer-tag">${r.role}</div>
        </div>
      </div>
    </div>`).join('');

  if (dots) dots.innerHTML = reviews.map((_,i) => `<span class="dot ${i===0?'active':''}" data-i="${i}"></span>`).join('');
  $$('.dot').forEach(d => d.addEventListener('click', () => goToReview(+d.dataset.i)));

  $('#revPrev')?.addEventListener('click', () => goToReview((reviewIndex - 1 + reviews.length) % reviews.length));
  $('#revNext')?.addEventListener('click', () => goToReview((reviewIndex + 1) % reviews.length));

  // Auto-play
  setInterval(() => goToReview((reviewIndex + 1) % reviews.length), 5000);
  initScrollReveal();
}

function goToReview(i) {
  reviewIndex = i;
  const carousel = $('#reviewsCarousel');
  const cardWidth = carousel?.querySelector('.review-card')?.offsetWidth + 24 || 0;
  if (carousel) carousel.style.transform = `translateX(-${i * cardWidth}px)`;
  $$('.dot').forEach((d,idx) => d.classList.toggle('active', idx===i));
}

function initCarousel() {
  // Touch swipe for reviews
  let startX = 0;
  const carousel = $('#reviewsCarousel');
  carousel?.addEventListener('touchstart', e => startX = e.touches[0].clientX);
  carousel?.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) goToReview(dx > 0
      ? (reviewIndex - 1 + reviews.length) % reviews.length
      : (reviewIndex + 1) % reviews.length);
  });
}

// ===== COUNTDOWN TIMER =====
function startCountdown() {
  const end = new Date();
  end.setHours(end.getHours() + 5, end.getMinutes() + 30, 0, 0);

  function tick() {
    const diff = end - new Date();
    if (diff <= 0) { end.setTime(end.getTime() + 6*60*60*1000); }
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const pad = n => String(n).padStart(2,'0');
    const el1 = $('#cd-hours'), el2 = $('#cd-mins'), el3 = $('#cd-secs');
    if (el1) el1.textContent = pad(h);
    if (el2) el2.textContent = pad(m);
    if (el3) el3.textContent = pad(s);
  }
  tick();
  setInterval(tick, 1000);
}

// ===== CATEGORY FILTER ON CLICK =====
$$('.cat-card').forEach(card => card.addEventListener('click', () => {
  const cat = card.dataset.cat;
  $$('.pill').forEach(b => b.classList.remove('active'));
  const pill = $(`.pill[data-filter="${cat}"]`);
  if (pill) { pill.classList.add('active'); currentFilter = cat; applyFilters(); }
  document.querySelector('#products')?.scrollIntoView({ behavior:'smooth' });
}));

// ===== NEWSLETTER =====
function subscribeNewsletter(e) {
  e.preventDefault();
  showToast('🎉 You\'re subscribed! Get ready for exclusive offers!');
  e.target.reset();
}

// ===== CONTACT FORM =====
function submitContact(e) {
  e.preventDefault();
  showToast('✅ Message sent! We\'ll respond within 24 hours.');
  e.target.reset();
}

// ===== COPY CODE =====
function copyCode(code) {
  navigator.clipboard?.writeText(code).catch(()=>{});
  showToast(`Coupon code "${code}" copied! 🎉`);
}

// ===== CHATBOT =====
function toggleChatbot() {
  const box = $('#chatbotBox');
  box?.classList.toggle('open');
}

function quickChat(msg) {
  const input = $('#chatInput');
  if (input) input.value = msg;
  sendChatMsgText(msg);
}

function sendChatMsg(e) {
  e.preventDefault();
  const input = $('#chatInput');
  const msg = input?.value?.trim();
  if (!msg) return;
  sendChatMsgText(msg);
  if (input) input.value = '';
}

function sendChatMsgText(msg) {
  const msgs = $('#chatbotMsgs');
  if (!msgs) return;

  const userDiv = document.createElement('div');
  userDiv.className = 'user-msg';
  userDiv.textContent = msg;
  msgs.appendChild(userDiv);

  const key = Object.keys(chatResponses).find(k => msg.toLowerCase().includes(k));
  const reply = chatResponses[key || 'default'];

  setTimeout(() => {
    const botDiv = document.createElement('div');
    botDiv.className = 'bot-msg';
    botDiv.textContent = reply;
    msgs.appendChild(botDiv);
    msgs.scrollTop = msgs.scrollHeight;
  }, 600);

  msgs.scrollTop = msgs.scrollHeight;
}

// ===== TOAST =====
function showToast(msg, duration=3000) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ===== BACK TO TOP =====
function scrollToTop() { window.scrollTo({ top: 0, behavior:'smooth' }); }

// ===== SMOOTH SCROLL FOR NAV LINKS =====
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const target = document.querySelector(a.getAttribute('href'));
  if (target) { e.preventDefault(); target.scrollIntoView({ behavior:'smooth' }); }
}));

// ===== WINDOW RESIZE: CAROUSEL RECALC =====
window.addEventListener('resize', () => goToReview(reviewIndex));