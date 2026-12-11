const demoItems = [
  { id: 1, title: "Horizonte", type: "Película", year: "2025", tag: "DESTACADO", description: "Una aventura ficticia sobre nuevos comienzos y lugares por descubrir.", a: "#4d548f", b: "#18223e", category: "movies", popular: true },
  { id: 2, title: "Código Lunar", type: "Serie", year: "2024", tag: "SERIE", description: "Un misterio de ciencia ficción creado para mostrar el diseño de la biblioteca.", a: "#235d70", b: "#152b42", category: "series", popular: true },
  { id: 3, title: "Última Frontera", type: "Película", year: "2025", tag: "NOVEDAD", description: "Una historia de exploración en un mundo imaginario.", a: "#8a563d", b: "#39233c", category: "movies", popular: false },
  { id: 4, title: "Frecuencia Cero", type: "Serie", year: "2023", tag: "SERIE", description: "Una serie ficticia sobre señales, tecnología y secretos.", a: "#376c5c", b: "#192e3a", category: "series", popular: true },
  { id: 5, title: "Planeta Azul", type: "Película", year: "2024", tag: "CINE", description: "Un viaje visual por un planeta inventado.", a: "#286b94", b: "#192746", category: "movies", popular: false },
  { id: 6, title: "Distrito 9", type: "Serie", year: "2025", tag: "NOVEDAD", description: "Relatos de una ciudad ficticia en constante cambio.", a: "#76518a", b: "#302340", category: "series", popular: false },
  { id: 7, title: "La Gran Ruta", type: "Película", year: "2022", tag: "CINE", description: "Una aventura ficticia para toda la familia.", a: "#8a7040", b: "#3b3540", category: "movies", popular: true },
  { id: 8, title: "Archivo 404", type: "Serie", year: "2024", tag: "SERIE", description: "Un equipo intenta resolver enigmas digitales.", a: "#485c91", b: "#24243f", category: "series", popular: false }
];

const favorites = new Set();
const history = [];
let currentPage = "home";
let currentItem = null;
let currentFilter = "all";
let toastTimer;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function posterMarkup(item, large = false) {
  const saved = favorites.has(item.id);
  return `<article class="media-card" data-item="${item.id}">
    <div class="poster" style="--poster-a:${item.a};--poster-b:${item.b}">
      <span class="poster-badge">${item.tag}</span>
      <button class="favorite-toggle ${saved ? "saved" : ""}" data-favorite="${item.id}" aria-label="Añadir o quitar de mi lista">${saved ? "♥" : "♡"}</button>
      <span class="poster-word">${item.title.toUpperCase()}</span>
    </div>
    <div class="media-info"><strong>${item.title}</strong><small>${item.type} <span>·</span> ${item.year}</small></div>
  </article>`;
}

function renderFeatured() {
  $("#featured-grid").innerHTML = demoItems.slice(0, 4).map(item => posterMarkup(item)).join("");
}

function renderLibrary() {
  let items = demoItems;
  if (currentPage === "movies") items = items.filter(item => item.category === "movies");
  if (currentPage === "series") items = items.filter(item => item.category === "series");
  if (currentPage === "favorites") items = items.filter(item => favorites.has(item.id));
  if (currentPage === "history") items = items.filter(item => history.includes(item.id));
  const query = $("#search-input").value.trim().toLowerCase();
  if (query) items = items.filter(item => item.title.toLowerCase().includes(query) || item.type.toLowerCase().includes(query));
  if (currentFilter === "popular") items = items.filter(item => item.popular);
  if (currentFilter === "recent") items = [...items].sort((a, b) => Number(b.year) - Number(a.year));
  $("#library-grid").innerHTML = items.map(item => posterMarkup(item, true)).join("");
  $("#result-count").textContent = `${items.length} ${items.length === 1 ? "TÍTULO" : "TÍTULOS"}`;
  $("#empty-state").classList.toggle("hidden", items.length > 0);
  $("#library-grid").classList.toggle("hidden", items.length === 0);
}

function pageTitle(page) {
  return ({ home: "Inicio", live: "TV en vivo", movies: "Películas", series: "Series", favorites: "Mi lista", history: "Vistos recientemente", settings: "Configuración" })[page] || "Inicio";
}

function navigate(page) {
  currentPage = page;
  $$(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.page === page));
  $("#page-label").textContent = pageTitle(page);
  $("#home-page").classList.toggle("hidden", page !== "home");
  $("#library-page").classList.toggle("hidden", !["live", "movies", "series", "favorites", "history"].includes(page));
  $("#settings-page").classList.toggle("hidden", page !== "settings");

  if (page === "settings") return;
  if (page === "home") return;
  const labels = {
    live: ["TELEVISIÓN", "TV en vivo", "Aquí aparecerán los canales de tus fuentes autorizadas cuando se configure la conexión."],
    movies: ["TU BIBLIOTECA", "Películas", "Explora títulos de demostración y organiza tus favoritos."],
    series: ["TU BIBLIOTECA", "Series", "Encuentra tus series y guarda las que quieras ver después."],
    favorites: ["TU COLECCIÓN", "Mi lista", "Tus títulos guardados aparecerán aquí."],
    history: ["TU ACTIVIDAD", "Vistos recientemente", "Consulta los títulos que has abierto en esta sesión."]
  };
  const [eyebrow, title, description] = labels[page];
  $("#library-eyebrow").textContent = eyebrow;
  $("#library-title").textContent = title;
  $("#library-description").textContent = description;
  currentFilter = "all";
  $$(".filter-pill").forEach(button => button.classList.toggle("selected", button.dataset.filter === "all"));
  if (page === "live") {
    $("#library-grid").innerHTML = "";
    $("#result-count").textContent = "PRÓXIMAMENTE";
    $("#empty-state").classList.remove("hidden");
    $("#library-grid").classList.add("hidden");
    $("#empty-state h3").textContent = "TV en vivo estará disponible más adelante";
    $("#empty-state p").textContent = "Esta primera versión contiene solo la interfaz. La conexión de canales se añadirá en una etapa posterior.";
  } else {
    $("#empty-state h3").textContent = "Aún no hay contenido aquí";
    $("#empty-state p").textContent = "Cuando conectes una fuente autorizada, tu biblioteca aparecerá en esta sección.";
    renderLibrary();
  }
}

function toggleFavorite(id) {
  if (favorites.has(id)) {
    favorites.delete(id);
    showToast("Se quitó de Mi lista");
  } else {
    favorites.add(id);
    showToast("Añadido a Mi lista");
  }
  if (currentItem && currentItem.id === id) updateModalFavorite();
  renderFeatured();
  if (["favorites", "movies", "series", "history"].includes(currentPage)) renderLibrary();
}

function updateModalFavorite() {
  const saved = favorites.has(currentItem.id);
  $("#modal-favorite").textContent = saved ? "♥ En mi lista" : "♡ Añadir a mi lista";
}

function openDetail(id) {
  const item = demoItems.find(entry => entry.id === id);
  if (!item) return;
  currentItem = item;
  if (!history.includes(id)) history.unshift(id);
  $("#modal-title").textContent = item.title;
  $("#modal-description").textContent = item.description;
  $("#modal-meta").textContent = `${item.type}  ·  ${item.year}  ·  Contenido de demostración`;
  $("#modal-art").style.background = `linear-gradient(145deg,${item.a},${item.b})`;
  $("#modal-art span").textContent = item.title.slice(0, 1).toUpperCase();
  updateModalFavorite();
  $("#detail-modal").classList.remove("hidden");
}

document.addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) {
    event.preventDefault();
    navigate(pageButton.dataset.page);
  }
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    event.stopPropagation();
    toggleFavorite(Number(favoriteButton.dataset.favorite));
    return;
  }
  const card = event.target.closest("[data-item]");
  if (card) openDetail(Number(card.dataset.item));
});

$("#modal-close").addEventListener("click", () => $("#detail-modal").classList.add("hidden"));
$("#detail-modal").addEventListener("click", event => {
  if (event.target.id === "detail-modal") $("#detail-modal").classList.add("hidden");
});
$("#modal-favorite").addEventListener("click", () => {
  if (currentItem) toggleFavorite(currentItem.id);
});
$("#search-input").addEventListener("input", () => {
  if (currentPage === "home" && $("#search-input").value.trim()) navigate("movies");
  else if (["movies", "series", "favorites", "history"].includes(currentPage)) renderLibrary();
});
$$(".filter-pill").forEach(button => button.addEventListener("click", () => {
  currentFilter = button.dataset.filter;
  $$(".filter-pill").forEach(pill => pill.classList.toggle("selected", pill === button));
  renderLibrary();
}));
$("#notification-button").addEventListener("click", () => showToast("No tienes notificaciones nuevas."));
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    $("#search-input").focus();
  }
  if (event.key === "Escape") $("#detail-modal").classList.add("hidden");
});

const today = new Intl.DateTimeFormat("es", { day: "2-digit", month: "short", year: "numeric" }).format(new Date()).toUpperCase();
$("#today-date").textContent = today;
renderFeatured();
