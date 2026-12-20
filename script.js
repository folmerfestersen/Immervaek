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

  const projects = window.IMMERVAEK.projects;

  const team = [
    { name: "Mikkel", initial: "M", photo: "assets/team/mikkel.jpg", role: "Tilrettelægger og medstifter", text: "Kort tekst om Mikkel: baggrund, uddannelse og de historier, der betyder mest." },
    { name: "Tobias", initial: "T", photo: "assets/team/tobias.jpg", role: "Tilrettelægger og medstifter", text: "Kort tekst om Tobias: baggrund, uddannelse og de historier, der betyder mest." },
  ];

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const card = p => `
    <a class="card" href="projekt.html#${esc(p.slug)}">${cardInner(p)}</a>`;

  const cardInner = p => `
      <div class="pic"><img src="${esc(p.img)}" alt="" width="1600" height="900" loading="lazy">${p.logo ? `<img class="ov" src="${esc(p.logo)}" alt="" loading="lazy"${p.ovs ? ` style="${esc(p.ovs)}"` : ""}>` : ""}</div>
      ${p.channel ? `<span class="ch">${esc(p.channel)}</span>` : `<span class="ch">&nbsp;</span>`}
      <span class="t">${esc(p.card || p.title)}</span>`;

  document.getElementById("logo-list").innerHTML = clients
    .map(c => `<li><img src="${esc(c.logo)}" alt="${esc(c.name)}" width="96" height="96" loading="lazy"></li>`).join("");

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
      ${m.photo ? `<img class="ph" src="${esc(m.photo)}" alt="${esc(m.name)}" width="800" height="800" loading="lazy">` : `<div class="ph" aria-hidden="true">${esc(m.initial)}</div>`}
      <h3>${esc(m.name)}</h3>
      <p class="role">${esc(m.role)}</p>
      <p>${esc(m.text)}</p>
    </div>`).join("");

  // Fluebenet i logoet tegner sig selv ved indlæsning og igen ved hover.
  const brand = document.querySelector(".brand");
  const redraw = () => { brand.classList.remove("draw"); void brand.offsetWidth; brand.classList.add("draw"); };
  brand.addEventListener("mouseenter", redraw);
}
