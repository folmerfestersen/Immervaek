{
  // Kunder vi har lavet indhold for. Logoerne ligger i assets/logoer.
  const clients = [
    { name: "TV Syd", logo: "assets/logoer/tv-syd.png" },
    { name: "TV 2", logo: "assets/logoer/tv2.png" },
    { name: "DR", logo: "assets/logoer/dr.png" },
    { name: "P3 TV", logo: "assets/logoer/p3.png" },
    { name: "24syv", logo: "assets/logoer/24syv.png" },
    { name: "Forlaget Cobolt", logo: "assets/logoer/cobolt.png" },
  ];

  // Projekter. "type" bestemmer om de vises under TV eller Branded content.
  // Læg rigtige stills i assets/projekter og ret "img" til fx .jpg.
  const projects = [
    { title: "Æ spritte", channel: "TV Syd", type: "tv", img: "assets/projekter/ae-spritte.jpg", logo: "assets/projekter/ae-spritte-logo.png", url: "https://play.tv2.dk/serie/ae-spritte-et-flydende-faellesskab-tvsyd", cta: "Se serien" },
    { title: "Boksen", channel: "TV 2", type: "tv", img: "assets/projekter/boksen.jpg", url: "https://underholdning.tv2.dk/2026-11-26-boksen-vender-tilbage-her-er-de-nye-deltagere", cta: "Læs om sæsonen" },
    { title: "Først til verdens ende", channel: "TV 2", type: "tv", img: "assets/projekter/forst-til-verdens-ende.jpg", url: "https://play.tv2.dk/serie/foerst-til-verdens-ende-tv2/6", cta: "Se sæson 6" },
    { title: "Korpset", channel: "TV 2", type: "tv", img: "assets/projekter/korpset.jpg", url: "https://play.tv2.dk/serie/korpset-tv2echo/9", cta: "Se serien" },
    { title: "En særlig samtale", channel: "DR", type: "tv", img: "assets/projekter/en-saerlig-samtale.jpg", logo: "assets/projekter/en-saerlig-samtale-titel.png", ovs: "width:36%;left:4%;right:auto;margin:0;bottom:5%", url: "https://www.dr.dk/drtv/se/en-saerlig-samtale_-kasper-hjulmand_454058", cta: "Se afsnittet" },
    { title: "KLAM", channel: "P3 TV", type: "tv", img: "assets/projekter/klam.jpg", url: "https://www.dr.dk/drtv/serie/klam_494237", cta: "Se serien" },
    { title: "Hvad giver en by sjæl?", channel: "Skabelonloftet", type: "branded", img: "assets/projekter/skabelonloftet-by-sjael.jpg", url: "https://vimeo.com/1029267544" },
    { title: "Film om stedet", channel: "Skabelonloftet", type: "branded", img: "assets/projekter/skabelonloftet-film.jpg", url: "https://vimeo.com/1036407353" },
  ];

  const team = [
    { name: "Mikkel", initial: "M", photo: "assets/team/mikkel.jpg", role: "Tilrettelægger og medstifter", text: "Kort tekst om Mikkel: baggrund, uddannelse og de historier, han helst vil fortælle." },
    { name: "Tobias", initial: "T", photo: "assets/team/tobias.jpg", role: "Tilrettelægger og medstifter", text: "Kort tekst om Tobias: baggrund, uddannelse og de historier, han helst vil fortælle." },
  ];

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const card = p => p.url ? `
    <a class="card" href="${esc(p.url)}" target="_blank" rel="noopener">${cardInner(p)}<span class="play">${esc(p.cta || "Se videoen")}</span></a>` : `
    <article class="card">${cardInner(p)}</article>`;

  const cardInner = p => `
      <div class="pic"><img src="${esc(p.img)}" alt="Still fra ${esc(p.title)}" loading="lazy">${p.logo ? `<img class="ov" src="${esc(p.logo)}" alt=""${p.ovs ? ` style="${esc(p.ovs)}"` : ""}>` : ""}</div>
      ${p.channel ? `<span class="ch">${esc(p.channel)}</span>` : `<span class="ch">&nbsp;</span>`}
      <span class="t">${esc(p.title)}</span>`;

  document.getElementById("logo-list").innerHTML = clients
    .map(c => `<li><img src="${esc(c.logo)}" alt="${esc(c.name)}"></li>`).join("");

  document.getElementById("tv-grid").innerHTML = projects
    .filter(p => p.type === "tv").map(card).join("");

  document.getElementById("branded-grid").innerHTML = projects
    .filter(p => p.type === "branded").map(card).join("") + `
    <a class="card ask" href="#kontakt">
      <div class="pic">Jeres historie her</div>
      <span class="ch">Næste projekt</span>
      <span class="t">Skriv til os</span>
    </a>`;

  document.getElementById("people").innerHTML = team.map(m => `
    <div class="person">
      ${m.photo ? `<img class="ph" src="${esc(m.photo)}" alt="${esc(m.name)}">` : `<div class="ph" aria-hidden="true">${esc(m.initial)}</div>`}
      <h3>${esc(m.name)}</h3>
      <p class="role">${esc(m.role)}</p>
      <p>${esc(m.text)}</p>
    </div>`).join("");

  // Fluebenet i logoet tegner sig selv ved indlæsning og igen ved hover.
  const brand = document.querySelector(".brand");
  const redraw = () => { brand.classList.remove("draw"); void brand.offsetWidth; brand.classList.add("draw"); };
  brand.addEventListener("mouseenter", redraw);
}
