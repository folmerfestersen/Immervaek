// Fælles data for forsiden og projektsiderne.
// "type" bestemmer om et projekt vises under TV eller Branded content.
// "roles" og "text" vises på projektets underside (projekt.html#slug).
window.IMMERVAEK = {
  projects: [
    {
      slug: "ae-spritte", title: "Æ Spritte - et flydende fællesskab", channel: "TV Syd", type: "tv",
      img: "assets/projekter/ae-spritte.jpg", logo: "assets/projekter/ae-spritte-logo.png",
      roles: [{ who: "Mikkel og Tobias", role: "Lavede serien sammen" }],
      text: ["Dokumentarserien om spritbådene i Sønderjylland, som Mikkel og Tobias lavede sammen. Serien blev sendt på TV Syd."],
      links: [
        { label: "Se serien på TV 2 Play", url: "https://play.tv2.dk/serie/ae-spritte-et-flydende-faellesskab-tvsyd" },
        { label: "Se serien på tvsyd.dk", url: "https://www.tvsyd.dk/et-flydende-faellesskab" },
      ],
    },
    {
      slug: "boksen", title: "Boksen, sæson 2", card: "Boksen", channel: "TV 2", type: "tv",
      img: "assets/projekter/boksen.jpg",
      roles: [{ who: "Mikkel", role: "Pointansvarlig og posttilrettelægger" }, { who: "Tobias", role: "Tilrettelægger" }],
      text: ["Under optagelserne af anden sæson af Boksen var Mikkel pointansvarlig og holdt styr på pointene i programmet.", "I efterproduktionen var Mikkel posttilrettelægger og fandt historierne i optagelserne, valgte hvad der skulle med og lavede grovklip af afsnittene.", "Tobias var tilrettelægger på sæsonen."],
      links: [{ label: "Læs om den nye sæson hos TV 2", url: "https://underholdning.tv2.dk/2026-11-26-boksen-vender-tilbage-her-er-de-nye-deltagere" }],
    },
    {
      slug: "forst-til-verdens-ende", title: "Først til verdens ende, sæson 6", card: "Først til verdens ende", channel: "TV 2", type: "tv",
      img: "assets/projekter/forst-til-verdens-ende.jpg",
      roles: [{ who: "Mikkel", role: "DIT og dronefotograf" }, { who: "Tobias", role: "Posttilrettelægger" }],
      text: ["Mikkel var med på turen som DIT og dronefotograf.", "Tobias var posttilrettelægger på sæsonen."],
      links: [{ label: "Se sæson 6 på TV 2 Play", url: "https://play.tv2.dk/serie/foerst-til-verdens-ende-tv2/6" }],
    },
    {
      slug: "korpset", title: "Korpset", channel: "TV 2", type: "tv",
      img: "assets/projekter/korpset.jpg", logo: "assets/projekter/korpset-titel.png",
      ovs: "width:34%;left:4%;right:auto;margin:0;top:6%;bottom:auto",
      roles: [{ who: "Tobias", role: "Tilrettelægger" }],
      text: ["Tobias var tilrettelægger på serien."],
      links: [{ label: "Se serien på TV 2 Play", url: "https://play.tv2.dk/serie/korpset-tv2echo/9" }],
    },
    {
      slug: "en-saerlig-samtale", title: "En særlig samtale", channel: "DR", type: "tv",
      img: "assets/projekter/en-saerlig-samtale.jpg", logo: "assets/projekter/en-saerlig-samtale-titel.png",
      ovs: "width:36%;left:4%;right:auto;margin:0;bottom:5%",
      roles: [{ who: "Tobias", role: "Posttilrettelægger" }],
      text: ["Tobias var posttilrettelægger på programmet."],
      links: [{ label: "Se afsnittet med Kasper Hjulmand på DRTV", url: "https://www.dr.dk/drtv/se/en-saerlig-samtale_-kasper-hjulmand_454058" }],
    },
    {
      slug: "klam", title: "KLAM", channel: "P3 TV", type: "tv",
      img: "assets/projekter/klam.jpg",
      roles: [{ who: "Mikkel", role: "Udvikling, tilrettelæggelse og foto" }],
      text: ["Projektet Mikkel udviklede, tilrettelagde og filmede på under sin tid på DR Ung."],
      links: [{ label: "Se KLAM på DRTV", url: "https://www.dr.dk/drtv/serie/klam_494237" }],
    },
    {
      slug: "skabelonloftet", title: "Skabelonloftet", channel: "Video for eventstedet", type: "branded",
      img: "assets/projekter/skabelonloftet.jpg",
      roles: [{ who: "Mikkel og Tobias", role: "Lavede filmene sammen" }],
      text: ["To film, vi har lavet for eventstedet Skabelonloftet i København."],
      videos: [
        { title: "Hvad giver en by sjæl?", src: "https://player.vimeo.com/video/1029267544?dnt=1" },
        { title: "Skabelonloftet", src: "https://player.vimeo.com/video/1036407353?dnt=1" },
      ],
      links: [],
    },
  ],
};
