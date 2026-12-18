const fs = require("node:fs");
const read = (name) => fs.readFileSync(name + ".html", "utf8");
const layout = read("layout"),
  home = read("home"),
  booking = read("booking");
const card = require("./menu.cjs");
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
const cta = (slug, label) =>
  '<a class="cta" href="' + slug + '.html">' + label + arrow + "</a>";
const link = (slug, label) =>
  '<a class="link" href="' + slug + '.html">' + label + arrow + "</a>";
function page(slug, title, body, section = slug) {
  let doc = layout
    .replace("{{body}}", body)
    .replace("{{class}}", slug)
    .replace("{{title}}", title + " — Sapore di Mare")
    .replaceAll(
      'href="' + section + '.html"',
      'aria-current="page" href="' + section + '.html"'
    );
  if (slug === "contatti" || slug === "prenota" || slug === "richiesta-evento")
    doc = doc.replace(
      /<footer[^>]*>[\s\S]*?<div class="line fine">/,
      '<footer class="compact"><div class="wrap"><div class="line fine">'
    );
  fs.writeFileSync("site/" + slug + ".html", doc);
}
page("index", "Ristorante e pizzeria a Rivarolo Canavese", home);
const photo = (name, alt) => '<img src="' + name + '.webp" alt="' + alt + '">';
const feature = (title, desc, img, alt, action) =>
  `<section class="feature wrap"><div><h1>${title}</h1><p>${desc}</p>${action}</div>${photo(
    img,
    alt
  )}</section>`;
page(
  "cucina",
  "Cucina",
  `<div class="wrap directory"><h1>La cucina.</h1>
${[
  [
    "menu",
    "Di mare",
    "spaghetti",
    "Dai paccheri ai crostacei agli spaghetti allo scoglio. Per il secondo scegli il fritto misto o la grigliata di pesce.",
  ],
  [
    "terra",
    "Di terra",
    "griglia",
    "Battuta di Fassona, pasta ai porcini e tagliata di manzo con rucola e grana.",
  ],
  [
    "pizze",
    "Dal forno",
    "pizza",
    "Il forno a legna è al centro della sala. Dalla Margherita alla pizza con calamari e gamberetti fritti.",
  ],
  [
    "bevande",
    "Al bar",
    "bar",
    "Una birra alla spina, un quarto di vino da dividere o il caffè a fine pasto.",
  ],
]
  .map(
    ([id, t, img, d]) =>
      `<article>${photo(img, t)}<div><h2>${t}</h2><p>${d}</p>${link(
        id,
        "Sfoglia la carta"
      )}</div></article>`
  )
  .join("")}</div>`
);
page(
  "ristorante",
  "Il ristorante",
  venueHero(
    "Il ristorante.",
    "Siamo in Corso Re Arduino, a Rivarolo Canavese. Dietro al banco trovi il forno a legna. Accanto alle finestre, i tavoli della sala.",
    "bancone",
    "Banco della pizzeria e forno in mattoni",
    cta("prenota", "Prenota un tavolo")
  ) +
    home
      .match(/<section class="venue"[\s\S]*?<\/section>/)[0]
      .replace(
        /<h2>[\s\S]*?<div class="line pager">/,
        '<h2>Dentro<br><em>e fuori.</em></h2><p>Sfoglia le foto della sala, dei tavoli all’aperto e di alcuni dei nostri piatti.</p><div class="line pager">'
      )
);
function venueHero(title, desc, img, alt, action) {
  return `<section class="hero venue-hero">
    <picture>${photo(img, alt)}</picture>
    <div class="wrap"><h1>${title}</h1><p>${desc}</p>${action}</div>
  </section>`;
}
page(
  "eventi",
  "Eventi",
  feature(
    "La tua festa.",
    "Un pranzo di famiglia, una cena con i colleghi o un compleanno. Dicci la data, quanti siete e che cosa vorreste trovare a tavola.",
    "eventi",
    "Un brindisi tra amici",
    cta("richiesta-evento", "Richiedi un preventivo")
  ) +
    `<section class="venue"><div class="wrap story"><div><h2>Una sala<br><em>per ritrovarsi.</em></h2><p>Per cerimonie e cene aziendali possiamo concordare insieme le portate. Se nel gruppo ci sono bambini o persone con esigenze alimentari particolari, segnalacelo nella richiesta.</p>${link(
      "ristorante",
      "Visita il ristorante"
    )}</div>${photo(
      "sala",
      "Tavoli della sala di Sapore di Mare"
    )}</div></section>`
);
const contacts = layout
  .match(/<div class="contacts">[\s\S]*?<div class="line fine">/)[0]
  .split('<div class="line fine">')[0];
page(
  "contatti",
  "Contatti",
  feature(
    "Dove siamo.",
    "Corso Re Arduino, 2 · Rivarolo Canavese (TO). Cerca l’insegna blu con l’aragosta sopra l’ingresso.",
    "ingresso",
    "Facciata e ingresso del ristorante in Corso Re Arduino 2",
    cta("prenota", "Prenota un tavolo")
  ) +
    '<div class="wrap">' +
    contacts +
    "</div>"
);
for (const event of [false, true]) {
  const title = event ? "Il tuo evento" : "Prenota un tavolo";
  page(
    event ? "richiesta-evento" : "prenota",
    title,
    `<div class="wrap booking">${photo(
      event ? "eventi" : "sala",
      event ? "Brindisi" : "La sala del ristorante"
    )}${
      event
        ? booking
            .replace("Prenota un tavolo", title)
            .replace(
              "Il tavolo è riservato solo dopo la conferma del ristorante.",
              "Il locale ti ricontatterà per il preventivo."
            )
            .replace(
              "Esigenze particolari o ricorrenza",
              "Occasione, preferenze per il menù e altre esigenze"
            )
        : booking
    }</div>`
  );
}
function course([heading, items]) {
  return `<section class="course"><h3>${heading}</h3><dl>${items
    .map(
      ([name, price, details]) =>
        `<div><dt>${name}</dt><dd>${price.toFixed(2).replace(".", ",")} €</dd>${
          details ? '<dd class="ingredients">' + details + "</dd>" : ""
        }</div>`
    )
    .join("")}</dl></section>`;
}
card.forEach(({ slug, title, sections }, i) => {
  const right = sections.length === 4 ? 2 : 1;
  const prev = card[(i + 3) % 4],
    next = card[(i + 1) % 4];
  page(
    slug,
    "Menù · " + title,
    `<div class="wrap carta">
 <div class="indexline"><h1>Il menù</h1><div class="categories">${card
   .map(
     (c) =>
       `<a href="${c.slug}.html" ${slug === c.slug ? 'class="selected"' : ""}>${
         c.title
       }</a>`
   )
   .join("")}</div></div>
 <p class="edition">Selezione dalla carta di luglio 2023 · Prezzi da riconfermare</p>
 <article class="spread">
 <div class="paper"><div class="stamp">${photo(
   "aragosta",
   ""
 )}<span>Sapore di Mare</span></div><h2>${title}</h2>
 ${sections.slice(0, right).map(course).join("")}<small>0${
      2 * i + 1
    }</small></div>
 <div class="paper">${sections.slice(right).map(course).join("")}<small>0${
      2 * i + 2
    }</small></div>
 </article>
 <div class="turn"><a href="${prev.slug}.html">${arrow}${prev.title}</a><span>${
      i + 1
    } / 4</span><a href="${next.slug}.html">${next.title}${arrow}</a></div>
 <p class="note">Per informazioni su allergeni, prodotti surgelati e disponibilità chiedi al personale.</p></div>`,
    "menu"
  );
});
