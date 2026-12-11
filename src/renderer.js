const demoItems = [
  {id:1,title:"Horizonte",type:"Película",year:"2025",tag:"DESTACADO",description:"Una aventura ficticia sobre nuevos comienzos y lugares por descubrir.",a:"#4d548f",b:"#18223e",category:"movies",popular:true},
  {id:2,title:"Código Lunar",type:"Serie",year:"2024",tag:"SERIE",description:"Un misterio de ciencia ficción creado para mostrar el diseño de la biblioteca.",a:"#235d70",b:"#152b42",category:"series",popular:true},
  {id:3,title:"Última Frontera",type:"Película",year:"2025",tag:"NOVEDAD",description:"Una historia de exploración en un mundo imaginario.",a:"#8a563d",b:"#39233c",category:"movies",popular:false},
  {id:4,title:"Frecuencia Cero",type:"Serie",year:"2023",tag:"SERIE",description:"Una serie ficticia sobre señales, tecnología y secretos.",a:"#376c5c",b:"#192e3a",category:"series",popular:true},
  {id:5,title:"Planeta Azul",type:"Película",year:"2024",tag:"CINE",description:"Un viaje visual por un planeta inventado.",a:"#286b94",b:"#192746",category:"movies",popular:false},
  {id:6,title:"Distrito 9",type:"Serie",year:"2025",tag:"NOVEDAD",description:"Relatos de una ciudad ficticia en constante cambio.",a:"#76518a",b:"#302340",category:"series",popular:false},
  {id:7,title:"La Gran Ruta",type:"Película",year:"2022",tag:"CINE",description:"Una aventura ficticia para toda la familia.",a:"#8a7040",b:"#3b3540",category:"movies",popular:true},
  {id:8,title:"Archivo 404",type:"Serie",year:"2024",tag:"SERIE",description:"Un equipo intenta resolver enigmas digitales.",a:"#485c91",b:"#24243f",category:"series",popular:false}
];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const loadSet=key=>{try{return new Set(JSON.parse(localStorage.getItem(key)||"[]"))}catch{return new Set()}};
const favorites=loadSet("wity-favorites"), history=loadSet("wity-history");
let currentPage="home",currentItem=null,currentFilter="all",toastTimer;
const tvChannels=[
 {id:"espn3",name:"ESPN 3 Central HD+",category:"Deportes",initials:"E3",color:"#c52d35",description:"Vista previa de ESPN 3 Central HD+ · Canal de demostración."},
 {id:"sports",name:"WITY Deportes",category:"Deportes",initials:"WD",color:"#167e86",description:"Canal deportivo de demostración."},
 {id:"news",name:"WITY Noticias",category:"Noticias",initials:"WN",color:"#6e59c7",description:"Canal informativo de demostración."},
 {id:"cinema",name:"WITY Cine",category:"Cine",initials:"WC",color:"#a65b42",description:"Canal de cine de demostración."},
 {id:"music",name:"WITY Música",category:"Música",initials:"WM",color:"#9b4e91",description:"Canal musical de demostración."}
];
let selectedTvChannel="espn3";let tvChannelIndex=0;
function renderTv(){
 $("#tv-channel-count").textContent=tvChannels.length+" canales";
 $("#tv-channel-list").innerHTML=tvChannels.map((channel,index)=>`<button class="tv-channel ${selectedTvChannel===channel.id?"selected":""}" data-tv-channel="${channel.id}" data-tv-index="${index}" style="--channel-color:${channel.color}" tabindex="0"><span class="tv-channel-logo">${channel.initials}</span><span class="tv-channel-copy"><strong>${channel.name}</strong><small>${channel.category}</small></span><span class="tv-channel-arrow">›</span></button>`).join("");
 if(selectedTvChannel) updateTvPlayer();
}
function updateTvPlayer(){
 const channel=tvChannels.find(item=>item.id===selectedTvChannel);if(!channel)return;tvChannelIndex=tvChannels.indexOf(channel);
 $("#tv-playing-title").textContent=channel.name;
 $("#tv-screen-title").textContent=channel.name;
 $("#tv-screen-description").textContent=channel.description;
 $("#tv-detail-name").textContent=channel.name;
 $("#tv-detail-status").textContent="Seleccionado · Demo";
 $("#tv-screen").style.setProperty("--screen-accent",channel.color);
 $("#tv-screen").classList.add("has-channel");
}

function persist(){try{localStorage.setItem("wity-favorites",JSON.stringify([...favorites]));localStorage.setItem("wity-history",JSON.stringify([...history]))}catch{}}
function showToast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2400)}
function posterMarkup(item){const saved=favorites.has(item.id);return `<article class="media-card" data-item="${item.id}" tabindex="0" role="button" aria-label="Ver detalles de ${item.title}"><div class="poster" style="--poster-a:${item.a};--poster-b:${item.b}"><span class="poster-badge">${item.tag}</span><button class="favorite-toggle ${saved?"saved":""}" data-favorite="${item.id}" aria-label="${saved?"Quitar de":"Añadir a"} mi lista">${saved?"♥":"♡"}</button><span class="poster-word">${item.title.toUpperCase()}</span></div><div class="media-info"><strong>${item.title}</strong><small>${item.type} · ${item.year}</small></div></article>`}
function renderFeatured(){$("#featured-grid").innerHTML=demoItems.slice(0,4).map(posterMarkup).join("")}
function renderLibrary(){
 let items=[...demoItems];
 if(currentPage==="movies")items=items.filter(x=>x.category==="movies");
 if(currentPage==="series")items=items.filter(x=>x.category==="series");
 if(currentPage==="favorites")items=items.filter(x=>favorites.has(x.id));
 if(currentPage==="history")items=items.filter(x=>history.has(x.id));
 const q=$("#search-input").value.trim().toLocaleLowerCase("es");
 if(q)items=items.filter(x=>(x.title+" "+x.type+" "+x.year).toLocaleLowerCase("es").includes(q));
 if(currentFilter==="popular")items=items.filter(x=>x.popular);
 if(currentFilter==="recent")items.sort((a,b)=>Number(b.year)-Number(a.year));
 $("#library-grid").innerHTML=items.map(posterMarkup).join("");
 $("#result-count").textContent=`${items.length} ${items.length===1?"TÍTULO":"TÍTULOS"}`;
 $("#empty-state").classList.toggle("hidden",items.length>0);
 $("#library-grid").classList.toggle("hidden",items.length===0);
}
const titles={home:"Inicio",live:"TV en vivo",movies:"Películas",series:"Series",favorites:"Mi lista",history:"Vistos recientemente",settings:"Configuración"};
function navigate(page){
 if(!titles[page])return;currentPage=page;document.body.classList.toggle("tv-mode",page==="live");
 $$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
 $("#page-label").textContent=titles[page];
 $("#home-page").classList.toggle("hidden",page!=="home");
 $("#library-page").classList.toggle("hidden",!["live","movies","series","favorites","history"].includes(page));
 $("#settings-page").classList.toggle("hidden",page!=="settings");
 $("#tv-page").classList.toggle("hidden",page!=="live");
 if(page==="home"||page==="settings")return;
 if(page==="live"){renderTv();return;}
 const labels={live:["TELEVISIÓN","TV en vivo","Tu espacio de canales estará listo cuando conectes una fuente autorizada."],movies:["TU BIBLIOTECA","Películas","Explora títulos de demostración y organiza tus favoritos."],series:["TU BIBLIOTECA","Series","Encuentra tus series y guarda las que quieras ver después."],favorites:["TU COLECCIÓN","Mi lista","Tus títulos guardados aparecerán aquí."],history:["TU ACTIVIDAD","Vistos recientemente","Consulta los títulos que has abierto."]};
 const [eyebrow,title,description]=labels[page];$("#library-eyebrow").textContent=eyebrow;$("#library-title").textContent=title;$("#library-description").textContent=description;
 currentFilter="all";$$(".filter-pill").forEach(b=>b.classList.toggle("selected",b.dataset.filter==="all"));
 if(page==="live"){$("#library-grid").innerHTML="";$("#result-count").textContent="PRÓXIMAMENTE";$("#empty-state").classList.remove("hidden");$("#library-grid").classList.add("hidden");$("#empty-state h3").textContent="Prepara tu experiencia de TV";$("#empty-state p").textContent="Esta versión muestra el diseño de la sección. Los canales y la programación se añadirán cuando configuremos tu fuente autorizada."}
 else{$("#empty-state h3").textContent=page==="favorites"?"Tu lista está esperando":"Aún no hay contenido aquí";$("#empty-state p").textContent=page==="favorites"?"Guarda títulos con el corazón para encontrarlos fácilmente.":"Los elementos de demostración aparecerán aquí mientras diseñamos tu biblioteca.";renderLibrary()}
}
function toggleFavorite(id){favorites.has(id)?(favorites.delete(id),showToast("Se quitó de Mi lista")):(favorites.add(id),showToast("Añadido a Mi lista"));persist();if(currentItem?.id===id)updateModalFavorite();renderFeatured();if(["favorites","movies","series","history"].includes(currentPage))renderLibrary()}
function updateModalFavorite(){const saved=favorites.has(currentItem.id);$("#modal-favorite").textContent=saved?"♥ En mi lista":"♡ Añadir a mi lista"}
function openDetail(id){const item=demoItems.find(x=>x.id===id);if(!item)return;currentItem=item;history.delete(id);history.add(id);persist();$("#modal-title").textContent=item.title;$("#modal-description").textContent=item.description;$("#modal-meta").textContent=`${item.type} · ${item.year} · Contenido de demostración`;$("#modal-art").style.background=`linear-gradient(145deg,${item.a},${item.b})`;$("#modal-art span").textContent=item.title.slice(0,1).toUpperCase();updateModalFavorite();$("#detail-modal").classList.remove("hidden");$("#modal-close").focus()}
function closeModal(){$("#detail-modal").classList.add("hidden");currentItem=null}
document.addEventListener("click",e=>{
 const tvChannel=e.target.closest("[data-tv-channel]");if(tvChannel){selectedTvChannel=tvChannel.dataset.tvChannel;renderTv();return;}
 const tvAction=e.target.closest("[data-tv-action]");if(tvAction){$(".tv-action-btn").forEach(b=>b.classList.toggle("focused",b===tvAction));if(tvAction.dataset.tvAction==="favorites")showToast("Tus canales favoritos aparecerán aquí.");else showToast("Categorías de TV de demostración.");return;}
 const page=e.target.closest("[data-page]");if(page){e.preventDefault();navigate(page.dataset.page);return}
 const fav=e.target.closest("[data-favorite]");if(fav){e.stopPropagation();toggleFavorite(Number(fav.dataset.favorite));return}
 const card=e.target.closest("[data-item]");if(card)openDetail(Number(card.dataset.item));
});
document.addEventListener("keydown",e=>{
 if(currentPage==="live"&&["ArrowDown","ArrowUp"].includes(e.key)){e.preventDefault();tvChannelIndex=(tvChannelIndex+(e.key==="ArrowDown"?1:-1)+tvChannels.length)%tvChannels.length;selectedTvChannel=tvChannels[tvChannelIndex].id;renderTv();$("#tv-channel-list").querySelectorAll(".tv-channel")[tvChannelIndex]?.focus();return;}
 if(currentPage==="live"&&e.key==="ArrowLeft"){e.preventDefault();$("#tv-screen").focus();return;}
 if(currentPage==="live"&&e.key==="ArrowRight"){e.preventDefault();$("#tv-channel-list").querySelectorAll(".tv-channel")[tvChannelIndex]?.focus();return;}
 const card=e.target.closest("[data-item]");if(card&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openDetail(Number(card.dataset.item))}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#search-input").focus()}if(e.key==="Escape")closeModal()});
$("#modal-close").addEventListener("click",closeModal);
$("#detail-modal").addEventListener("click",e=>{if(e.target.id==="detail-modal")closeModal()});
$("#modal-favorite").addEventListener("click",()=>{if(currentItem)toggleFavorite(currentItem.id)});
$("#search-input").addEventListener("input",()=>{const q=$("#search-input").value.trim();if(q&&currentPage==="home")navigate("movies");else if(["movies","series","favorites","history"].includes(currentPage))renderLibrary();else if(!q&&currentPage==="movies")renderLibrary()});
$$(".filter-pill").forEach(button=>button.addEventListener("click",()=>{currentFilter=button.dataset.filter;$$(".filter-pill").forEach(p=>p.classList.toggle("selected",p===button));renderLibrary()}));
$("#notification-button").addEventListener("click",()=>showToast("No tienes notificaciones nuevas."));
const today=new Intl.DateTimeFormat("es",{day:"2-digit",month:"short",year:"numeric"}).format(new Date()).toUpperCase();$("#today-date").textContent=today;
renderFeatured();

$("#tv-search-button")?.addEventListener("click",()=>{$("#search-input").focus();showToast("Escribe para buscar contenido.");});
$("#tv-search-action")?.addEventListener("click",()=>{$("#tv-search-button").click();});
$("#tv-filter-button")?.addEventListener("click",()=>showToast("Filtros de canales próximamente."));
$("#notification-button-tv")?.addEventListener("click",()=>showToast("No tienes notificaciones nuevas."));
$("#tv-vip-button")?.addEventListener("click",()=>showToast("La sección VIP estará disponible próximamente."));
$("#tv-fullscreen")?.addEventListener("click",()=>{const screen=$("#tv-screen");if(!document.fullscreenElement)screen.requestFullscreen?.().catch(()=>showToast("Pantalla completa no disponible."));else document.exitFullscreen?.();});
const updateTvClock=()=>{const now=new Date();$("#tv-clock").textContent=now.toLocaleTimeString("es-HN",{hour:"2-digit",minute:"2-digit",hour12:false});};
updateTvClock();setInterval(updateTvClock,30000);