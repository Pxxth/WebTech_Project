// Cart page: render items, handle quantity, removal, totals, and checkout modal
(function () {
  const itemsEl = document.getElementById('cartItems');
  const subtotalEl = document.getElementById('subtotal');
  const taxEl = document.getElementById('tax');
  const totalEl = document.getElementById('total');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const modal = document.getElementById('checkoutModal');
  const modalClose = document.getElementById('modalClose');
  const modalOk = document.getElementById('modalOk');

  function render() {
    const cart = window.Cart.get();
    if (!cart.length) {
      itemsEl.innerHTML = '<p>Your cart is empty.</p>';
      updateTotals(cart);
      return;
    }
    itemsEl.innerHTML = cart.map(item => itemHTML(item)).join('');
    bindEvents();
    updateTotals(cart);
  }

  function itemHTML(item) {
    return `
    <div class="cart-item" data-id="${item.id}">
      <div>
        <div><strong>${item.title}</strong></div>
        <div class="price">$${item.price.toFixed(2)}</div>
      </div>
      <div class="qty">
        <label for="qty-${item.id}" class="sr-only">Quantity</label>
        <input id="qty-${item.id}" type="number" min="1" value="${item.quantity}" aria-label="Quantity for ${item.title}" />
        <button class="remove" aria-label="Remove ${item.title}">Remove</button>
      </div>
    </div>`;
  }

  function bindEvents() {
    itemsEl.querySelectorAll('input[type="number"]').forEach(inp => {
      inp.addEventListener('change', () => {
        const id = inp.id.replace('qty-', '');
        const val = parseInt(inp.value, 10) || 1;
        window.Cart.updateQty(id, val);
        const itemEl = inp.closest('.cart-item');
        itemEl.classList.add('pulse');
        setTimeout(() => itemEl.classList.remove('pulse'), 180);
        render();
      });
    });
    itemsEl.querySelectorAll('.remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const itemEl = btn.closest('.cart-item');
        const id = itemEl.dataset.id;
        itemEl.classList.add('removing');
        setTimeout(() => { window.Cart.remove(id); render(); }, 250);
      });
    });
  }

  function updateTotals(cart) {
    const sub = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const tax = sub * 0.08;
    const tot = sub + tax;
    subtotalEl.textContent = `$${sub.toFixed(2)}`;
    taxEl.textContent = `$${tax.toFixed(2)}`;
    totalEl.textContent = `$${tot.toFixed(2)}`;
  }

  // Checkout modal
  const openModal = () => modal.classList.add('open');
  const closeModal = () => modal.classList.remove('open');
  checkoutBtn.addEventListener('click', () => openModal());
  modalClose.addEventListener('click', () => closeModal());
  modalOk.addEventListener('click', () => closeModal());

  render();
})();