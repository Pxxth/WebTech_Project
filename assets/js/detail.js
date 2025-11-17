// Comic detail: read id from URL, render content, and add-to-cart animation
(function () {
  if (!window.COMICS) return;
  const id = window.getParam('id');
  const comic = window.COMICS.find(c => String(c.id) === String(id));
  if (!comic) return;

  const imgEl = document.getElementById('detailImage');
  const titleEl = document.getElementById('detailTitle');
  const priceEl = document.getElementById('detailPrice');
  const pubEl = document.getElementById('detailPublisher');
  const relEl = document.getElementById('detailRelease');
  const tagsEl = document.getElementById('detailTags');
  const descEl = document.getElementById('detailDescription');
  const creatorsEl = document.getElementById('detailCreators');
  const btn = document.getElementById('addToCartBtn');

  imgEl.src = comic.image; imgEl.alt = `${comic.title} cover`;
  titleEl.textContent = comic.title;
  priceEl.textContent = `$${comic.price.toFixed(2)}`;
  pubEl.textContent = `Publisher: ${comic.publisher}`;
  relEl.textContent = `Release: ${new Date(comic.releaseDate).toLocaleDateString()}`;
  tagsEl.innerHTML = [...comic.genres, ...comic.characters].slice(0,5).map(t => `<span class="chip">${t}</span>`).join('');
  descEl.textContent = comic.description;
  creatorsEl.innerHTML = comic.creators.map(cr => `<li>${cr}</li>`).join('');

  // Add to cart + animation
  btn.addEventListener('click', () => {
    window.Cart.add(comic, 1);
    window.Toast.show('Added to cart');
    flyToCart(imgEl);
  });

  function flyToCart(sourceImg) {
    const cartIcon = document.getElementById('navCartIcon');
    if (!cartIcon || !sourceImg) return;
    const clone = sourceImg.cloneNode(true);
    const rect = sourceImg.getBoundingClientRect();
    clone.style.position = 'fixed';
    clone.style.left = rect.left + 'px';
    clone.style.top = rect.top + 'px';
    clone.style.width = rect.width + 'px';
    clone.style.height = rect.height + 'px';
    clone.style.zIndex = 9999;
    clone.style.transition = 'transform .6s ease, opacity .6s ease';
    document.body.appendChild(clone);
    const target = cartIcon.getBoundingClientRect();
    const dx = target.left - rect.left;
    const dy = target.top - rect.top;
    requestAnimationFrame(() => {
      clone.style.transform = `translate(${dx}px, ${dy}px) scale(0.1)`;
      clone.style.opacity = '0.2';
    });
    setTimeout(() => clone.remove(), 650);
  }
})();