const user = "Vimaya353";
const pages = "https://vimaya353.github.io/";

// [repo name, title, group, description, live link, tags]
const projects = [
  ["odin-book", "Odin-Book", "Full stack", "A social media app with user accounts.", "https://odin-book-fzjb.onrender.com/login", "Express, EJS, Prisma, PostgreSQL, Passport"],
  ["messaging-app", "Messaging App", "Full stack", "An app for sending messages between users.", "", "React, Node, Express, Prisma, JWT"],
  ["file-uploader", "File Uploader", "Full stack", "A simple cloud storage app for uploading and organising files.", "https://file-uploader-j1pv.onrender.com/", "Express, EJS, Prisma, Passport, Multer, Cloudinary"],
  ["members-only", "Members Only", "Full stack", "A private clubhouse with sign-up and member permissions.", "", "Express, EJS, PostgreSQL, Passport"],
  ["inventory-app", "Inventory App", "Full stack", "An app to manage items and categories in a store.", "", "Express, EJS, PostgreSQL"],
  ["whereswaldo", "Where's Waldo", "Full stack", "A photo tagging game: find the hidden characters.", "https://whereswaldo-0dmv.onrender.com/", "Node, Express, Prisma"],
  ["shopping-cart", "Shopping Cart", "Front end", "An online shop with a working cart.", "https://vimaya-shopping-cart.vercel.app/", "React, React Router, Vitest"],
  ["memory-card", "Memory Card", "Front end", "A game that tests your memory: never click a card twice.", pages + "memory-card/", "React, Vite, CSS"],
  ["cv-application", "CV Builder", "Front end", "Fill in your details and preview your CV.", "https://cv-application-vert-beta.vercel.app", "React, Vite"],
  ["Project-Weather-App", "Weather App", "Front end", "Search a place and see its weather.", pages + "Project-Weather-App/", "JavaScript, Webpack"],
  ["Project-Todo-list", "Todo List", "Front end", "A todo list that saves your tasks in the browser.", pages + "Project-Todo-list/", "JavaScript, Webpack"],
  ["Project-Homepage", "Homepage", "Front end", "A responsive personal homepage layout.", pages + "Project-Homepage/", "HTML, CSS"],
  ["Battleship", "Battleship", "Front end", "The classic ship-sinking strategy game.", "", "JavaScript, Webpack, Jest"],
  ["Project-Restaurant-Page", "Restaurant Page", "Front end", "A restaurant website built with JavaScript.", pages + "Project-Restaurant-Page/", "JavaScript"],
  ["Project-Tic-Tac-Toe", "Tic Tac Toe", "Basics", "The classic three-in-a-row game.", "", "JavaScript"],
  ["Project-Library", "Library", "Basics", "Keep track of the books you read.", "", "JavaScript, CSS"],
  ["Project-Calculator", "Calculator", "Basics", "A calculator that runs in the browser.", "", "JavaScript"],
  ["Project-Etch-a-Sketch", "Etch-a-Sketch", "Basics", "Draw on a grid with your mouse.", "", "JavaScript"],
  ["Project-Rock-Paper-Scissors", "Rock Paper Scissors", "Basics", "Play against the computer.", "", "JavaScript"],
  ["Landing-page", "Landing Page", "Basics", "A landing page layout.", pages + "Landing-page/", "HTML, CSS"],
  ["odin-recipes", "Recipes", "Basics", "A small collection of recipes.", pages + "odin-recipes/", "HTML"],
];

// Creates an element, with optional class and text
function make(tag, className = "", text = "") {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function makeLink(text, url) {
  const link = make("a", "", text);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener";
  return link;
}

function makeCard([repo, title, group, description, live, tags], index) {
  const card = make("article", "card");
    card.dataset.group = group;
  card.dataset.live = live && group !== "Basics" ? "1" : "";
  const number = String(index + 1).padStart(2, "0");

  const preview = make("div", "preview");
  const image = make("img");
  image.src = `images/${repo}.png`;
  image.alt = `Screenshot of ${title}`;
  image.onerror = () => {
    preview.remove();
    card.classList.add("no-image");
  };
  preview.append(image);

  const tagList = make("ul", "tags");
  for (const tag of tags.split(", ")) tagList.append(make("li", "", tag));

  const links = make("div", "links");
    if (live && group !== "Basics") links.append(makeLink("Live demo", live));
  links.append(makeLink("Source code", `https://github.com/${user}/${repo}`));

  const body = make("div", "body");
  body.append(make("span", "group", `${number} · ${group}`), make("h3", "", title), make("p", "", description), tagList, links);

  card.append(preview, body);
  return card;
}

const list = document.querySelector("#project-list");
const filters = make("div", "filters");

function showProjects(group) {
  const chosen = projects.filter((p) => group === "All" || p[2] === group);
  list.replaceChildren(...chosen.map(makeCard));
  for (const button of filters.children) {
    button.classList.toggle("active", button.textContent === group);
  }
}

for (const group of ["All", "Full stack", "Front end", "Basics"]) {
  const button = make("button", "", group);
  button.addEventListener("click", () => showProjects(group));
  filters.append(button);
}
list.before(filters);
showProjects("All");

// Numbers strip. Hover a box: arrows fall and the matching cards light up
const stats = [
  ["Projects built", projects.length, () => true],
  ["Full-stack apps", projects.filter((p) => p[2] === "Full stack").length, (card) => card.dataset.group === "Full stack"],
  ["Live demos", projects.filter((p) => p[4] && p[2] !== "Basics").length, (card) => card.dataset.live === "1"],
];

function dropArrows(box) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < 7; i++) {
    const arrow = make("span", "arrow", "↓");
    arrow.style.left = `${8 + i * 13}%`;
    arrow.style.animationDelay = `${i * 0.09}s`;
    arrow.addEventListener("animationend", () => arrow.remove());
    box.append(arrow);
  }
}

function lightUp(matcher, on) {
  for (const card of list.children) {
    card.classList.toggle("related", on && matcher(card));
  }
}

for (const [label, value, matcher] of stats) {
  const box = make("a", "stat", label);
  box.href = "#projects";
  box.append(make("strong", "", value));
  box.addEventListener("mouseenter", () => { dropArrows(box); lightUp(matcher, true); });
  box.addEventListener("mouseleave", () => lightUp(matcher, false));
  box.addEventListener("focus", () => lightUp(matcher, true));
  box.addEventListener("blur", () => lightUp(matcher, false));
  document.querySelector("#stats").append(box);
}

// Light and dark mode
const themeButton = document.querySelector("#theme");
themeButton.addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  themeButton.textContent = dark ? "Light mode" : "Dark mode";
});

// ---------- Extra effects (switched off for "reduce motion") ----------
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasMouse = window.matchMedia("(hover: hover)").matches;

if (!reduceMotion && hasMouse) {
  // Soft stars and bubbles that follow the mouse
  const sparkleColors = ["#ffb3c7", "#a9c8ff", "#a8e6c3", "#ffe08a", "#cdb4ff"];
  let lastSparkle = 0;

  document.addEventListener("mousemove", (event) => {
    const now = Date.now();
    if (now - lastSparkle < 60) return;
    lastSparkle = now;

    const sparkle = make("span", Math.random() < 0.5 ? "sparkle bubble" : "sparkle star");
    const size = 8 + Math.random() * 14;
    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;
    sparkle.style.left = `${event.clientX}px`;
    sparkle.style.top = `${event.clientY}px`;
    sparkle.style.setProperty("--c", sparkleColors[Math.floor(Math.random() * sparkleColors.length)]);
    sparkle.style.setProperty("--dx", `${Math.round(Math.random() * 60 - 30)}px`);
    sparkle.addEventListener("animationend", () => sparkle.remove());
    document.body.append(sparkle);
  });

  // Project cards lean towards the mouse
  let tiltedCard = null;

  list.addEventListener("mousemove", (event) => {
    const card = event.target.closest(".card");
    if (tiltedCard && tiltedCard !== card) tiltedCard.style.transform = "";
    tiltedCard = card;
    if (!card) return;

    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    card.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-6px)`;
  });

  list.addEventListener("mouseleave", () => {
    if (tiltedCard) tiltedCard.style.transform = "";
    tiltedCard = null;
  });

  // The big headline tilts gently
  const hero = document.querySelector(".hero");
  const title = document.querySelector(".hero h1");

  hero.addEventListener("mousemove", (event) => {
    const box = hero.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    title.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 6}deg)`;
  });

  hero.addEventListener("mouseleave", () => {
    title.style.transform = "";
  });
}

