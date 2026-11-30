/* ==========================================================
   Matteo Durant Service Auto — script.js
   Pour modifier le catalogue : éditez le tableau VEHICULES.
   - Ajouter une annonce : copiez un bloc { ... } et changez les valeurs.
   - Supprimer : retirez le bloc.
   - exemple: true  -> affiche le badge « Exemple » (annonce non réelle).
     Passez à false (ou supprimez la ligne) pour une annonce réelle.
   - image : chemin vers votre photo, ex. "images/qashqai.jpg".
     Si le fichier est absent, une illustration de remplacement s'affiche.
   ========================================================== */

const WHATSAPP_NUMBER = "33786924383";
const PHONE_LINK = "tel:+33786924383";

const VEHICULES = [
  { modele: "Qashqai",   version: "1.3 DIG-T MHEV Tekna",     annee: 2023, km: 18500, energie: "Hybride léger (essence)", boite: "Manuelle",    prix: 27900, etat: "Occasion", image: "images/qashqai.jpg",   exemple: true },
  { modele: "Juke",      version: "1.0 DIG-T N-Connecta",     annee: 2022, km: 31200, energie: "Essence",                 boite: "Automatique", prix: 18500, etat: "Occasion", image: "images/juke.jpg",      exemple: true },
  { modele: "X-Trail",   version: "e-POWER Tekna",            annee: 2024, km: 6800,  energie: "Hybride e-POWER",         boite: "Automatique", prix: 41900, etat: "Occasion", image: "images/xtrail.jpg",    exemple: true },
  { modele: "Micra",     version: "1.0 IG-T Acenta",          annee: 2023, km: 12400, energie: "Essence",                 boite: "Manuelle",    prix: 15900, etat: "Occasion", image: "images/micra.jpg",     exemple: true },
  { modele: "Ariya",     version: "Evolve 87 kWh",            annee: 2024, km: 9100,  energie: "100 % électrique",        boite: "Automatique", prix: 44900, etat: "Occasion", image: "images/ariya.jpg",     exemple: true },
  { modele: "Leaf",      version: "e+ 59 kWh Tekna",          annee: 2022, km: 27800, energie: "100 % électrique",        boite: "Automatique", prix: 21900, etat: "Occasion", image: "images/leaf.jpg",      exemple: true },
  { modele: "Navara",    version: "2.3 dCi Double Cab N-Guard", annee: 2021, km: 58000, energie: "Diesel",                boite: "Manuelle",    prix: 29900, etat: "Occasion", image: "images/navara.jpg",    exemple: true },
  { modele: "Townstar",  version: "Fourgon L1 Acenta",        annee: 2023, km: 22000, energie: "Essence",                 boite: "Manuelle",    prix: 23900, etat: "Occasion", image: "images/townstar.jpg",  exemple: true },
  { modele: "Pathfinder",version: "3.5 V6 SL",                annee: 2021, km: 46000, energie: "Essence",                 boite: "Automatique", prix: 38900, etat: "Occasion", image: "images/pathfinder.jpg",exemple: true },
  { modele: "Patrol",    version: "5.6 V8 Platinum",          annee: 2022, km: 35000, energie: "Essence",                 boite: "Automatique", prix: 62900, etat: "Occasion", image: "images/patrol.jpg",    exemple: true }
];

/* Photos de secours : fichiers libres de Wikimedia Commons (auteur et licence sur la page du fichier).
   Ordre d'affichage : 1) votre photo dans images/  2) la photo Commons ci-dessous  3) illustration de remplacement.
   Modèles sans entrée ici (Navara, Townstar, Pathfinder) : ajoutez vos photos dans images/. */
const COMMONS = {
  "Qashqai": "Nissan Qashqai (III) – h 25042024.jpg",
  "Juke": "2019 Nissan Juke Tekna - 1598cc 1.6 (110PS) Petrol - Black - 02-2024, Front.jpg",
  "X-Trail": "2014 Nissan X-Trail (T32) ST 2WD wagon (2015-08-07) 01.jpg",
  "Micra": "2019 Nissan Micra au SIAM 2019.jpg",
  "Ariya": "Nissan Ariya e-4ORCE Evolve Pack – h 31122024.jpg",
  "Leaf": "2024 Nissan Leaf ZE1 EV in Pearl White, front left, 07-21-2024.jpg",
  "Patrol": "2015 Nissan Patrol 3.0 Super Safari 4XPRO, 06-07-2024.jpg"
};
const commonsUrl = nom => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(nom) + "?width=1200";
const commonsPage = nom => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(nom.replace(/ /g, "_"));

/* ---------- Utilitaires ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmtPrix = n => new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
const fmtKm = n => n === 0 ? "0 km" : new Intl.NumberFormat("fr-FR").format(n) + " km";
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* Illustration de remplacement si la photo est absente */
const PLACEHOLDER = "data:image/svg+xml;utf8," + encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 400'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#2a2a2a'/><stop offset='1' stop-color='#0f0f0f'/></linearGradient></defs>
    <rect width='640' height='400' fill='url(#g)'/>
    <path d='M110 270 L150 205 Q165 185 195 185 L400 185 Q430 185 450 205 L505 245 Q535 252 540 275 L540 290 L110 290 Z' fill='#3a3a3a'/>
    <circle cx='200' cy='292' r='34' fill='#111' stroke='#c3002f' stroke-width='6'/>
    <circle cx='445' cy='292' r='34' fill='#111' stroke='#c3002f' stroke-width='6'/>
    <text x='320' y='350' fill='#888' font-family='sans-serif' font-size='18' text-anchor='middle'>Photo à ajouter</text>
  </svg>`);

/* ---------- Catalogue ---------- */
const catalogue = $("#catalogue");
const filters = $("#filters");
let filtreActif = "Tous";

function lienWhatsApp(v) {
  const msg = `Bonjour Matteo Durant Service Auto, je suis intéressé(e) par ce véhicule Nissan (${v.modele} ${v.version}, ${v.annee}). Pourriez-vous me communiquer davantage d'informations ?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

function carte(v) {
  const badge = v.exemple ? `<span class="badge">Exemple</span>` : `<span class="badge new">${esc(v.etat)}</span>`;
  return `
  <article class="card reveal">
    <div class="card-img">
      <img src="${esc(v.image)}" alt="Nissan ${esc(v.modele)} ${esc(v.annee)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-modele="${esc(v.modele)}">
      ${badge}
      ${COMMONS[v.modele] ? `<a class="credit" href="${commonsPage(COMMONS[v.modele])}" target="_blank" rel="noopener">Crédit photo</a>` : ""}
    </div>
    <div class="card-body">
      <h3 class="card-title">Nissan ${esc(v.modele)}<small>${esc(v.version)}</small></h3>
      <div class="specs">
        <div>Année<b>${esc(v.annee)}</b></div>
        <div>Kilométrage<b>${fmtKm(v.km)}</b></div>
        <div>Motorisation<b>${esc(v.energie)}</b></div>
        <div>Boîte<b>${esc(v.boite)}</b></div>
      </div>
      <div class="price">${fmtPrix(v.prix)} <small>TTC</small></div>
      <div class="card-actions">
        <a class="btn btn-red" href="${lienWhatsApp(v)}" target="_blank" rel="noopener">Demander des informations</a>
        <a class="btn btn-icon" href="${lienWhatsApp(v)}" target="_blank" rel="noopener" aria-label="WhatsApp pour la Nissan ${esc(v.modele)}">
          <svg class="wa-ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#wa"/></svg>
        </a>
      </div>
    </div>
  </article>`;
}

function afficher() {
  const liste = filtreActif === "Tous" ? VEHICULES : VEHICULES.filter(v => v.modele === filtreActif);
  catalogue.innerHTML = liste.length ? liste.map(carte).join("") : `<p class="empty">Aucun véhicule pour ce modèle pour le moment. Contactez-nous.</p>`;
  gererImagesManquantes();
  observer(); // animations d'apparition
  $("#notice").hidden = !VEHICULES.some(v => v.exemple);
}

/* Remplace proprement toute image introuvable par l'illustration de secours */
function gererImagesManquantes() {
  $$(".card-img img").forEach(img => {
    const secours = () => {
      const nom = COMMONS[img.dataset.modele];
      if (nom && !img.dataset.etape) { img.dataset.etape = "commons"; img.src = commonsUrl(nom); return; }
      img.dataset.etape = "fin";
      img.src = PLACEHOLDER;
      const lien = img.parentElement.querySelector(".credit");
      if (lien) lien.remove();
    };
    img.addEventListener("error", () => { if (img.dataset.etape !== "fin") secours(); });
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) secours();
  });
}

function creerFiltres() {
  const modeles = ["Tous", ...new Set(VEHICULES.map(v => v.modele))];
  filters.innerHTML = modeles.map(m => `<button class="chip${m === filtreActif ? " active" : ""}" data-m="${esc(m)}">${esc(m)}</button>`).join("");
  filters.addEventListener("click", e => {
    const b = e.target.closest(".chip");
    if (!b) return;
    filtreActif = b.dataset.m;
    $$(".chip", filters).forEach(c => c.classList.toggle("active", c === b));
    afficher();
  });
}

/* ---------- Animations au défilement ---------- */
let io;
function observer() {
  if (!("IntersectionObserver" in window)) { $$(".reveal").forEach(e => e.classList.add("visible")); return; }
  io = io || new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
  }, { threshold: .12 });
  $$(".reveal:not(.visible)").forEach(el => io.observe(el));
}

/* ---------- Menu mobile & header ---------- */
const nav = $("#nav"), burger = $("#burger"), header = $("#header");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
$$("#nav a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }));
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 30);
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

/* ---------- Fenêtres légales ---------- */
const modal = $("#modal"), modalBody = $("#modal-body");
$$("[data-modal]").forEach(a => a.addEventListener("click", e => {
  e.preventDefault();
  modalBody.innerHTML = "";
  modalBody.appendChild($("#tpl-" + a.dataset.modal).content.cloneNode(true));
  modal.hidden = false;
}));
const fermer = () => { modal.hidden = true; };
$("#modal-close").addEventListener("click", fermer);
modal.addEventListener("click", e => { if (e.target === modal) fermer(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") fermer(); });

/* ---------- Initialisation ---------- */
$("#year").textContent = new Date().getFullYear();
creerFiltres();
afficher();
observer();
