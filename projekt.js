{
  const all = window.IMMERVAEK.projects;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const main = document.getElementById("p");

  const render = (e) => {
    const slug = location.hash.slice(1);
    const i = all.findIndex(p => p.slug === slug);
    if (i < 0) { location.replace("index.html"); return; }
    const p = all[i];
    // Forrige/næste inden for samme kategori, så TV og branded content holdes adskilt.
    const same = all.filter(x => x.type === p.type);
    const j = same.indexOf(p);
    const prev = same[(j - 1 + same.length) % same.length];
    const next = same[(j + 1) % same.length];
    const section = p.type === "tv" ? "tv" : "branded";
    const sectionName = p.type === "tv" ? "TV" : "branded content";

    document.title = `${p.title} · Immervæk`;

    const media = p.videos && p.videos.length
      ? p.videos.map(v => `
          <figure>
            <div class="frame"><iframe src="${esc(v.src)}" title="${esc(v.title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>
            <figcaption>${esc(v.title)}</figcaption>
          </figure>`).join("")
      : `<div class="case-pic"><img src="${esc(p.img)}" alt="${esc(p.title)}" width="1600" height="900" fetchpriority="high">${p.logo ? `<img class="ov" src="${esc(p.logo)}" alt=""${p.ovs ? ` style="${esc(p.ovs)}"` : ""}>` : ""}</div>`;

    main.innerHTML = `
      <section class="case-hero ${section}">
        <div class="wrap">
          <a class="back" href="index.html#${section}">← Tilbage til ${sectionName}</a>
          <p class="kicker">${esc(p.channel)}</p>
          <h1 tabindex="-1">${esc(p.title)}</h1>
          ${p.roles && p.roles.length ? `<dl class="roles">${p.roles.map(r => `<div><dt>${esc(r.who)}</dt><dd>${esc(r.role)}</dd></div>`).join("")}</dl>` : ""}
        </div>
      </section>
      <section class="case-body">
        <div class="wrap">
          <div class="case-media">${media}</div>
          <div class="case-text">
            ${p.text && p.text.length ? p.text.map(t => `<p>${esc(t)}</p>`).join("") : `<p class="note">Tekst om projektet kommer.</p>`}
            ${p.links && p.links.length ? `<div class="case-links">${p.links.map(l => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} →</a>`).join("")}</div>` : ""}
          </div>
          <nav class="case-nav" aria-label="Andre projekter">
            <a href="#${esc(prev.slug)}"><small>Forrige</small>${esc(prev.card || prev.title)}</a>
            <a href="#${esc(next.slug)}"><small>Næste</small>${esc(next.card || next.title)}</a>
          </nav>
        </div>
      </section>`;
    window.scrollTo(0, 0);
    // Ved skift mellem projekter flyttes fokus til overskriften, så skærmlæsere hører det nye projekt.
    if (e) main.querySelector("h1").focus({ preventScroll: true });
  };

  addEventListener("hashchange", render);
  render();

  const brand = document.querySelector(".brand");
  brand.addEventListener("mouseenter", () => { brand.classList.remove("draw"); void brand.offsetWidth; brand.classList.add("draw"); });
}
