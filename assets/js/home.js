// Homepage logic: hero carousel and section cards
(function () {
  if (!window.COMICS) return;
  const featured = window.COMICS.slice(0, 5);
  const newReleases = [...window.COMICS]
    .sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate))
    .slice(0, 8);
  const popular = [...window.COMICS].slice(4, 12);

  // Build hero carousel
  const track = document.getElementById("heroTrack");
  const dots = document.getElementById("heroDots");
  const prev = document.querySelector(".carousel-btn.prev");
  const next = document.querySelector(".carousel-btn.next");
  let idx = 0,
    timer;

  const renderSlides = () => {
    const f = featured[0];
    if (!f) return;
    track.innerHTML = `
      <div class="carousel-slide">
        <img src="assets/images/new-hero-img.jpeg" alt="${f.title} cover" loading="eager" />
        <div class="carousel-caption">
          <strong>${f.title}</strong>
          <div class="chip">${f.publisher}</div>
          <a class="btn" href="comic-detail.html?id=${encodeURIComponent(f.id)}">View</a>
        </div>
      </div>`;
    dots.innerHTML = "";
    prev.style.display = "none";
    next.style.display = "none";
    dots.style.display = "none";
  };
  const go = (i) => {
    idx = (i + featured.length) % featured.length;
    track.style.transform = `translate3d(-${idx * 100}%, 0, 0)`;
    dots
      .querySelectorAll(".dot")
      .forEach((d, di) => d.classList.toggle("active", di === idx));
  };
  const autoplay = () => {
    clearInterval(timer);
    timer = setInterval(() => go(idx + 1), 4000);
  };

  renderSlides();
  track.style.transform = `translate3d(0, 0, 0)`;

  // Render New Releases
  const nrGrid = document.getElementById("newReleasesGrid");
  nrGrid.innerHTML = newReleases.map((c) => cardHTML(c)).join("");

  // Render Popular Series
  const popGrid = document.getElementById("popularGrid");
  popGrid.innerHTML = popular.map((c) => cardHTML(c)).join("");

  // Render Publisher Spotlights
  const spotlightGrid = document.getElementById("spotlightGrid");
  const byPublisher = groupBy(window.COMICS, "publisher");
  const spots = Object.entries(byPublisher).slice(0, 6);
  spotlightGrid.innerHTML = spots
    .map(
      ([pub, list]) => `
    <div class="spotlight">
      <h3>${pub}</h3>
      <p>${list.length} titles</p>
      <a class="btn" href="browse.html#publishers">Explore</a>
    </div>
  `
    )
    .join("");

  window.observeEntrance(".card");

  function cardHTML(c) {
    return `
    <a class="card" href="comic-detail.html?id=${encodeURIComponent(
      c.id
    )}" aria-label="${c.title} details">
      <img src="${c.image}" alt="${c.title} cover" loading="lazy" />
      <div class="card-body">
        <div class="card-title">${c.title}</div>
        <div class="chip">${c.publisher}</div>
        <div class="price">$${c.price.toFixed(2)}</div>
      </div>
    </a>`;
  }
  function groupBy(arr, key) {
    return arr.reduce((acc, item) => {
      (acc[item[key]] ||= []).push(item);
      return acc;
    }, {});
  }
})();
