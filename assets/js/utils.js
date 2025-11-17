// Utilities and Cart management (localStorage)
window.Cart = (function () {
  const KEY = 'comicverse_cart_v1';
  const get = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
  };
  const set = (cart) => {
    localStorage.setItem(KEY, JSON.stringify(cart));
    window.dispatchEvent(new Event('cart:updated'));
  };
  const add = (comic, qty = 1) => {
    const cart = get();
    const idx = cart.findIndex(i => i.id === comic.id);
    if (idx >= 0) cart[idx].quantity += qty;
    else cart.push({ id: comic.id, title: comic.title, price: comic.price, image: comic.image, quantity: qty });
    set(cart);
  };
  const updateQty = (id, qty) => {
    const cart = get();
    const idx = cart.findIndex(i => i.id === id);
    if (idx >= 0) {
      cart[idx].quantity = Math.max(1, qty);
      set(cart);
    }
  };
  const remove = (id) => {
    const cart = get().filter(i => i.id !== id);
    set(cart);
  };
  const clear = () => set([]);
  return { get, set, add, updateQty, remove, clear };
})();

// Toast utility
window.Toast = (function () {
  let timer;
  const el = document.getElementById('toast');
  const show = (msg) => {
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove('show'), 1800);
  };
  return { show };
})();

// Intersection observer for card entrance animations
window.observeEntrance = function (selector = '.card') {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(selector).forEach(el => io.observe(el));
};

// Helper: query param
window.getParam = function (key) {
  const params = new URLSearchParams(window.location.search);
  return params.get(key);
};