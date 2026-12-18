const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const gallery = [
  ["sala", "La sala"],
  ["portico", "I tavoli esterni"],
  ["bar", "Il bar"],
  ["ostriche", "Le ostriche"],
  ["spaghetti", "La pasta di mare"],
  ["tonno", "Il tonno"],
  ["griglia", "La griglia"],
  ["dolce", "Il dolce"],
];
let index = 0;
function showPhoto(delta) {
  index = (index + delta + gallery.length) % gallery.length;
  const [file, label] = gallery[index],
    img = $("#photo");
  img.src = file + ".webp";
  img.alt = label + " · Sapore di Mare";
  $("#caption").textContent =
    label + "  /  " + (index + 1) + " di " + gallery.length;
  if (delta && !matchMedia("(prefers-reduced-motion: reduce)").matches)
    img.animate(
      [
        { opacity: 0.55, transform: "scale(1.03)" },
        { opacity: 1, transform: "scale(1)" },
      ],
      { duration: 420 }
    );
}
if ($("#photo")) {
  showPhoto(0);
  $(".prev").onclick = () => showPhoto(-1);
  $(".next").onclick = () => showPhoto(1);
  let start;
  $("#photo").ontouchstart = (e) => (start = e.touches[0].clientX);
  $("#photo").ontouchend = (e) => {
    const d = start - e.changedTouches[0].clientX;
    if (Math.abs(d) > 65) showPhoto(Math.sign(d));
  };
}
const navigation = $("#navigation");
$("#burger").onclick = () => {
  navigation.showModal();
  navigation.scrollTop = 0;
};
async function dismissNavigation(destination) {
  if (!navigation.open || navigation.classList.contains("closing")) return;
  navigation.classList.add("closing");
  await Promise.allSettled(navigation.getAnimations().map(a => a.finished));
  navigation.close();
  navigation.classList.remove("closing");
  if (destination) location.assign(destination);
}
navigation.oncancel = event => {
  event.preventDefault();
  dismissNavigation();
};
navigation.onclick = event => {
  if (event.target.closest(".close")) return dismissNavigation();
  const link = event.target.closest("a");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  dismissNavigation(link.href);
};
matchMedia("(min-width: 851px)").onchange = e => {
  if (e.matches) dismissNavigation();
};
if ($("#book")) {
  const form = $("form"),
    summary = $("#summary"),
    fields = form.elements;
  const eventMode = document.body.classList.contains("richiesta-evento");
  function today() {
    return new Intl.DateTimeFormat("sv-SE", {
      timeZone: "Europe/Rome",
      dateStyle: "short",
      timeStyle: "short",
    }).format(new Date());
  }
  function times() {
    const now = today(),
      old = fields.time.value;
    fields.date.min = now.slice(0, 10);
    fields.time.replaceChildren(new Option("Scegli", ""));
    for (let i = 24; i <= 46; i++) {
      if (i > 28 && i < 38) continue;
      const t = Math.floor(i / 2) + ":" + (i % 2 ? "30" : "00");
      if (fields.date.value + " " + t > now) fields.time.add(new Option(t, t));
    }
    if ([...fields.time.options].some((o) => o.value === old))
      fields.time.value = old;
    fields.date.setCustomValidity(
      fields.time.length === 1
        ? "Nessun orario disponibile. Scegli un altro giorno."
        : ""
    );
  }
  fields.date.oninput = times;
  function edit() {
    form.hidden = false;
    summary.hidden = true;
    if (document.activeElement?.id === "edit") fields.date.focus();
  }
  $("#edit").onclick = edit;
  const current = today(),
    date = new Date(current.slice(0, 10) + "T12:00Z");
  if (current.slice(-5) >= "23:00") date.setUTCDate(date.getUTCDate() + 1);
  if (!fields.date.value || fields.date.value < date.toISOString().slice(0, 10))
    fields.date.value = date.toISOString().slice(0, 10);
  times();
  edit();
  form.onsubmit = (e) => {
    e.preventDefault();
    if (fields.date.value + " " + fields.time.value <= today()) {
      times();
      form.reportValidity();
      return;
    }
    const { guest, count, date, time, notes } = Object.fromEntries(
      new FormData(form)
    );
    const subject = eventMode ? "Richiesta evento" : "Richiesta tavolo";
    const body =
      "Buongiorno, sono " +
      guest.trim() +
      ".\nVorrei chiedere disponibilità per " +
      (eventMode ? "un evento" : "un tavolo") +
      " il " +
      date.split("-").reverse().join("/") +
      " alle " +
      time +
      " per " +
      count +
      (count === "1" ? " persona." : " persone.") +
      (notes.trim() ? "\n" + notes.trim() : "") +
      "\nGrazie!";
    $("#summary p").textContent = body;
    $("#summary .cta").href =
      "mailto:ristorantesaporedimare01@gmail.com?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    form.hidden = true;
    summary.hidden = false;
    $("#edit").focus();
    if (document.activeElement?.id === "edit") fields.date.focus();
  };
}
const header = $("header"),
  hero = $(".hero picture"),
  eventsPhoto = $(".events > img");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let busy = false;
function paint() {
  busy = false;
  header.classList.toggle("solid", scrollY > 35);
  if (reducedMotion.matches) {
    hero?.style.removeProperty("translate");
    eventsPhoto?.style.removeProperty("translate");
    return;
  }
  const mobile = innerWidth <= 700;
  const box = eventsPhoto?.parentElement.getBoundingClientRect();
  if (hero) {
    const offset = Math.min(Math.max(0, scrollY), hero.offsetHeight) * (mobile ? 0.13 : 0.23);
    hero.style.translate = "0 " + offset.toFixed(2) + "px";
  }
  if (box && box.bottom > 0 && box.top < innerHeight) {
    // Centre the photo halfway through the section and stay within the overscan.
    const progress = (innerHeight - box.top - box.bottom) / (innerHeight + box.height);
    const drift = progress * box.height * (mobile ? 0.075 : 0.115);
    eventsPhoto.style.translate = "0 " + drift.toFixed(2) + "px";
  }
}
reducedMotion.addEventListener("change", paint);
addEventListener("resize", paint);
addEventListener("pageshow", paint);
addEventListener(
  "scroll",
  () => {
    if (!busy) {
      busy = true;
      requestAnimationFrame(paint);
    }
  },
  { passive: true }
);
paint();
