const user = "Vimaya353";

// [repo name, title, group, description, live link, tags]
const projects = [
  ["messaging-app", "Messaging App", "Full stack", "An app for sending messages between users.", "", "React, Node, Express, Prisma, JWT"],
  ["file-uploader", "File Uploader", "Full stack", "A simple cloud storage app for uploading and organising files.", "", "Express, EJS, Prisma, Passport, Multer, Cloudinary"],
  ["members-only", "Members Only", "Full stack", "A private clubhouse with sign-up and member permissions.", "", "Express, EJS, PostgreSQL, Passport"],
  ["inventory-app", "Inventory App", "Full stack", "An app to manage items and categories in a store.", "", "Express, EJS, PostgreSQL"],
  ["whereswaldo", "Where's Waldo", "Full stack", "A photo tagging game: find the hidden characters.", "", "Node, Express, Prisma"],
  ["shopping-cart", "Shopping Cart", "Front end", "An online shop with a working cart.", "", "React, React Router, Vitest"],
  ["memory-card", "Memory Card", "Front end", "A game that tests your memory: never click a card twice.", "https://vimaya353.github.io/memory-card/", "React, Vite, CSS"],
  ["cv-application", "CV Builder", "Front end", "Fill in your details and preview your CV.", "https://cv-application-vert-beta.vercel.app", "React, Vite"],
  ["Project-Weather-App", "Weather App", "Front end", "Search a place and see its weather.", "https://vimaya353.github.io/Project-Weather-App/", "JavaScript, Webpack"],
  ["Project-Todo-list", "Todo List", "Front end", "A todo list that saves your tasks in the browser.", "https://vimaya353.github.io/Project-Todo-list/", "JavaScript, Webpack"],
  ["Battleship", "Battleship", "Front end", "The classic ship-sinking strategy game.", "", "JavaScript, Webpack, Jest"],
];

const list = document.querySelector("#project-list");

function makeLink(text, url) {
  const link = document.createElement("a");
  link.textContent = text;
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener";
  return link;
}

function showProjects(group) {
  list.textContent = "";

    for (const [repo, title, type, description, live, tags] of projects) {
    if (group !== "All" && group !== type) continue;

    const card = document.createElement("article");
    card.className = "card";

    const heading = document.createElement("h3");
    heading.textContent = title;

    const text = document.createElement("p");
    text.textContent = description;

        const image = document.createElement("img");
    image.src = `images/${repo}.png`;
    image.alt = `Screenshot of ${title}`;
    image.onerror = () => image.remove();
    card.append(image);

    const tagLine = document.createElement("p");
    tagLine.className = "tags";
    tagLine.textContent = tags;

    if (repo === "messaging-app" || repo === "file-uploader") {
      card.classList.add("featured");
    }

    card.append(heading, text, makeLink("Code", `https://github.com/${user}/${repo}`));
    if (live) card.append(makeLink("Live demo", live));
    list.append(card);
  }
}

const filters = document.createElement("div");
filters.className = "filters";

for (const group of ["All", "Full stack", "Front end"]) {
  const button = document.createElement("button");
  button.textContent = group;
  button.addEventListener("click", () => showProjects(group));
  filters.append(button);
}

list.before(filters);
showProjects("All");