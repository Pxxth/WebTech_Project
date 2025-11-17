// Shared site bootstrapping: footer year, nav cart count, toast utility
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Update nav cart count from localStorage
  const updateNavCartCount = () => {
    const countEl = document.getElementById('navCartCount');
    if (!countEl) return;
    const cart = window.Cart.get();
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    countEl.textContent = String(totalQty);
  };
  updateNavCartCount();
  window.addEventListener('storage', updateNavCartCount);
  window.addEventListener('cart:updated', updateNavCartCount);

  // Parallax subtle effect on hero bg
  const layer = document.querySelector('.hero-bg-layer');
  if (layer) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY * 0.15;
      layer.style.transform = `translateY(${y}px)`;
    }, { passive: true });
  }
})();