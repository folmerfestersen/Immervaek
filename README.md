# Immervæk – testhjemmeside

Statisk hjemmeside (HTML, CSS og lidt JavaScript) for produktionsselskabet Immervæk. Ingen build-step.

## Se siden lokalt
Åbn `index.html` i en browser, eller kør `python3 -m http.server` i mappen og gå til http://localhost:8000.

## Ret indhold
- **Projekter** (titel, kanal, rolle, tekst, links, videoer) ligger i `data.js`. Hvert projekt får automatisk en underside på `projekt.html#slug`.
- **Kundelogoer og team** ligger som lister øverst i `script.js`.
- **Projektbilleder:** læg stills i `assets/projekter/` (fx `boksen.jpg`, 16:9) og ret `img` i `script.js`. De nuværende SVG'er er pladsholdere.
- **Kundelogoer:** ligger i `assets/logoer/` som kvadratiske PNG-filer.
- **Tekster** til forside, "Historien kommer altid først" og kontakt står i `index.html`.
- **Farver og skrift** styres af variablerne øverst i `style.css`.

## Udgivelse
Siden kan udgives gratis med fx Netlify eller Cloudflare Pages ved at pege dem på dette repo (GitHub Pages kræver et offentligt repo eller et betalt GitHub-abonnement).
