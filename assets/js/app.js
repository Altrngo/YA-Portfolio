/* ============================================================
   Portfolio Yoann Anthony — i18n + rendu du contenu
   Tout le contenu textuel (FR/EN) vit dans CONTENT ci-dessous.
   Pour modifier un texte : éditer les deux langues ici uniquement.
   ============================================================ */
"use strict";

const CONTENT = {
  fr: {
    "brand.name": "Yoann Anthony",
    "nav.journey": "Parcours",
    "nav.projects": "Projets",
    "nav.skills": "Compétences",
    "nav.contact": "Contact",
    "nav.cv": "CV",

    "hero.eyebrow": "Lausanne, Suisse · Ouvert aux opportunités",
    "hero.title": "Je fais le pont entre la Supply Chain et l'IT",
    "hero.sub": "10 ans de supply chain internationale, 3 ans en conseil tech chez EY (SAP S/4HANA, Master Data Management), formation Le Wagon. Aujourd'hui je conçois, code et déploie mes propres applications.",
    "hero.roles": "Business Analyst · Master Data Specialist · Consultant fonctionnel IT",
    "hero.ctaProjects": "Voir mes projets",
    "hero.ctaContact": "Me contacter",

    "stats": [
      { value: "10 ans", label: "de supply chain internationale" },
      { value: "3 ans", label: "en conseil tech chez EY" },
      { value: "4 apps", label: "Rails 8 en production" },
    ],

    "journey.kicker": "Parcours",
    "journey.title": "De la supply chain au code, sans rupture",
    "journey.intro": "Dix ans à piloter des flux internationaux, puis le conseil tech, puis le développement. Chaque étape a ajouté une brique à la même compétence : relier le business et la technique.",
    "timeline": [
      {
        period: "Nov. 2022 – Août 2025",
        role: "Senior Consultant — Master Data Management",
        org: "Ernst & Young (EY) · Technology Consulting",
        place: "Lausanne / Renens, Suisse",
        bullets: [
          "Programmes de transformation SAP S/4HANA pour grands comptes : du cadrage au go-live.",
          "Stratégie Master Data : profiling, stratégie de cleansing, mapping de champs SAP, gouvernance.",
          "Sélection d'un outil MDM pour un client majeur : analyse des besoins, benchmark éditeurs, recommandation.",
          "Monitoring et résolution d'erreurs d'interfaces IDoc ; migration de données vers des prestataires 3PL.",
          "Modélisation et optimisation de processus métier avec SAP Signavio ; administration de l'outil de congés de l'équipe (Power Automate).",
        ],
        note: "Reconnu par EY pour son expertise technique étendue — départ volontaire, regretté. Lettre de référence disponible.",
        tags: ["SAP S/4HANA", "SAP ECC", "Informatica MDM Hub", "Signavio", "IDoc", "SQL"],
      },
      {
        period: "2020 – 2022",
        role: "Transition digitale — formation & projets",
        org: "Le Wagon Lausanne (batch #580) + autodidaxie",
        place: "Lausanne, Suisse",
        bullets: [
          "Formation Full Stack Web Developer : Ruby on Rails, JavaScript ES6, SQL/PostgreSQL, HTML/CSS, Git.",
          "Projets d'équipe déployés en production : clone AirBnB et prototype d'application mobile Rails.",
          "Approfondissement en cybersécurité (Kali Linux, ethical hacking), architecture Linux et self-hosting (Docker, NAS).",
        ],
        tags: ["Ruby on Rails", "JavaScript", "Docker", "Linux"],
      },
      {
        period: "Fév. 2017 – Déc. 2020",
        role: "Supply Planning & Logistics Operations Coordinator",
        org: "JT International (JTI) · Customer Service",
        place: "Genève, Suisse",
        bullets: [
          "Planification mensuelle du réseau supply (SAP APO-SNP) : analyse des écarts de forecast, paramètres SNP, niveaux de stock.",
          "Lien entre les marchés et les usines ; monitoring proactif des risques de rupture.",
          "Coordination des opérations logistiques internationales ; gestion de la documentation export.",
          "Acteur clé du projet de transformation Customer Service (relocalisation internationale en contexte COVID) — décrit comme « facteur crucial du succès du projet » dans l'attestation employeur.",
        ],
        tags: ["SAP APO-SNP", "SAP ECC (MM/SD)", "Forecast", "Import/Export"],
      },
      {
        period: "Mai 2015 – Fév. 2017",
        role: "GSC Global Forecasting & Inventory Associate",
        org: "JT International (JTI)",
        place: "Genève, Suisse",
        bullets: [
          "Administration de l'outil de planification SAP BW : architecture, maintenance, chaîne de processus.",
          "Réconciliation mensuelle et analyse des données d'inventaire globales ; reporting à la Direction et à la Finance.",
          "Support quotidien, formation et communication avec les marchés et les régions.",
        ],
        tags: ["SAP BW", "Reporting", "Excel avancé"],
      },
      {
        period: "Juin 2013 – Avr. 2015",
        role: "Logistics & Procurement Manager",
        org: "Orphan Europe (pharma — médicaments orphelins)",
        place: "Paris-La Défense, France",
        bullets: [
          "Approvisionnement d'un environnement critique : médicaments orphelins, dont 4 médicaments d'urgence où tout retard peut avoir des conséquences graves pour des patients.",
          "Initiation et design du processus de prévision de la demande et de planification de la production avec les Directeurs généraux des filiales.",
          "Gestion des licences d'import/export en interaction directe avec l'ANSM.",
        ],
        tags: ["Procurement", "Forecast", "Import/Export"],
      },
    ],

    "projects.kicker": "Projets",
    "projects.title": "Des applications que j'écris, dockerise et administre",
    "projects.intro": "Applications construites en Ruby on Rails 8, déployées avec Docker et auto-hébergées sur mon NAS Synology. La preuve que mon côté IT est réel, pas déclaratif.",
    "projects.demo": "Démo",
    "projects.code": "Code",
    "projects.production": "En production",
    "projects.prev": "Image précédente",
    "projects.next": "Image suivante",
    "projects.shot": "Capture",
    "projects.goTo": "Aller à la capture",
    "projects.bootcampTitle": "Bootcamp Le Wagon — 2021",
    "projects.bootcampIntro": "Formation Full Stack Web Developer (batch #580). Projets d'équipe déployés en production :",
    "projects": [
      {
        name: "Aroma Bliss",
        tagline: "Gestion de préparations à base d'huiles essentielles",
        desc: "Application de gestion de recettes et de préparations : formulaires, historiques, suivi des lots. Conçue et administrée de bout en bout.",
        stack: ["Rails 8", "Docker", "PostgreSQL", "Self-hosted NAS"],
      },
      {
        name: "KidTracker",
        tagline: "Application familiale de suivi du comportement",
        desc: "Outil de suivi du comportement des enfants : journal, tendances, visualisations. Premier projet construit intégralement en Rails 8.",
        stack: ["Rails 8", "Docker", "PostgreSQL"],
      },
      {
        name: "FamilyHub",
        tagline: "Organisation familiale : calendrier, repas, santé, budget",
        desc: "Application centralisée d'organisation familiale avec Hotwire (SPA-like sans rechargement complet). Modélisation de données orientée multi-utilisateurs.",
        stack: ["Rails 8", "Hotwire", "Docker", "PostgreSQL"],
      },
      {
        name: "RoadTripper",
        tagline: "Planification de sorties motorisées et humaines, avec GPS",
        desc: "Application communautaire de planification d'outings : planificateur d'itinéraires, suivi GPS, partage entre membres.",
        stack: ["Rails 8", "Docker", "PostgreSQL"],
      },
    ],
    "bootcamp": [
      {
        name: "Rails Mister Cocktail",
        tagline: "Gestion de cocktails — projet de bootcamp",
        desc: "Application Rails de gestion de recettes de cocktails : upload de photos, recherche, pagination.",
        stack: ["Rails", "PostgreSQL"],
        img: "assets/img/mister-cocktail.webp",
        note: "Hébergé sur Heroku en 2021 — lien mort (Heroku free tier supprimé).",
      },
      {
        name: "Kodomo",
        tagline: "Application mobile pour parents de tout-petits",
        desc: "Projet final du bootcamp : application pensée pour l'affichage mobile, travail en équipe.",
        stack: ["Rails", "Mobile-first"],
        img: "assets/img/kodomo.webp",
        note: "Hébergé sur Heroku en 2021 — lien mort.",
      },
      {
        name: "Set Sails!",
        tagline: "Clone d'AirBnB — intégration d'API",
        desc: "Clone d'AirBnB construit pour tester l'intégration d'APIs tierces.",
        stack: ["Rails", "APIs"],
        img: "assets/img/setsails.webp",
        note: "Hébergé sur Heroku en 2021 — lien mort.",
      },
      {
        name: "Pig Game",
        tagline: "Jeu de dé en JavaScript vanilla — démo en ligne",
        desc: "Jeu de dé développé pendant le bootcamp, hébergé sur GitHub Pages. Une vraie démo fonctionnelle, à essayer soi-même :",
        stack: ["JavaScript", "GitHub Pages"],
        img: "assets/img/dice.webp",
        demo: "https://altrngo.github.io/js-dice-game/",
        code: "https://github.com/Altrngo/js-dice-game",
      },
    ],

    "skills.kicker": "Compétences",
    "skills.title": "Deux compétences, une passerelle",
    "skills.intro": "Ma valeur ajoutée : comprendre un besoin métier de supply chain ET le traduire en solution technique.",
    "skills": [
      {
        title: "Supply Chain & ERP",
        items: [
          "SAP S/4HANA & ECC (MM, SD, TM, APO-SNP, BW)",
          "Stratégie Master Data & Informatica MDM Hub",
          "SAP Signavio — modélisation de processus",
          "Interfaces IDoc & migration de données",
          "Planning SNP, forecasting, gestion des stocks",
          "Data profiling & cleansing",
          "Import / export, documentation douanière",
          "Power BI & Power Automate, Excel avancé",
        ],
      },
      {
        title: "IT & Développement",
        items: [
          "Ruby on Rails 8 & Hotwire",
          "JavaScript ES6, HTML/CSS",
          "Docker & self-hosting (Synology NAS)",
          "PostgreSQL & SQL",
          "Linux, Git/GitHub",
          "Bases cybersécurité (Kali, ethical hacking)",
        ],
      },
    ],

    "contact.title": "Parlons de votre projet",
    "contact.intro": "Postes à la croisée supply chain / IT : business analyst, master data, consultant fonctionnel, chef de projet IT. Basé à Lausanne, disponible.",
    "contact.emailBtn": "m'envoyer un email",
    "contact.linkedinBtn": "LinkedIn",
    "contact.githubBtn": "GitHub",
    "contact.location": "📍 Lausanne, Suisse · Permis C · Bilingue FR/EN",

    "footer.rights": "© 2026 Yoann Anthony — Site statique, sans tracker.",
    "footer.built": "Construit en HTML / CSS / JavaScript vanilla.",
  },

  en: {
    "brand.name": "Yoann Anthony",
    "nav.journey": "Journey",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "nav.cv": "CV",

    "hero.eyebrow": "Lausanne, Switzerland · Open to opportunities",
    "hero.title": "I bridge Supply Chain and IT",
    "hero.sub": "10 years in international supply chain, 3 years in tech consulting at EY (SAP S/4HANA, Master Data Management), Le Wagon graduate. Today I design, build and deploy my own applications.",
    "hero.roles": "Business Analyst · Master Data Specialist · IT Functional Consultant",
    "hero.ctaProjects": "View my projects",
    "hero.ctaContact": "Get in touch",

    "stats": [
      { value: "10 yrs", label: "in international supply chain" },
      { value: "3 yrs", label: "tech consulting at EY" },
      { value: "4 apps", label: "Rails 8 in production" },
    ],

    "journey.kicker": "Journey",
    "journey.title": "From supply chain to code, without a break",
    "journey.intro": "Ten years running international flows, then tech consulting, then development. Each step added a brick to the same skill: connecting business and technology.",
    "timeline": [
      {
        period: "Nov. 2022 – Aug. 2025",
        role: "Senior Consultant — Master Data Management",
        org: "Ernst & Young (EY) · Technology Consulting",
        place: "Lausanne / Renens, Switzerland",
        bullets: [
          "SAP S/4HANA transformation programs for major corporate clients, from scoping to go-live.",
          "Master Data strategy: data profiling, cleansing strategy, SAP field mapping, governance.",
          "MDM tool selection for a major client: needs analysis, vendor benchmarking, recommendation.",
          "IDoc interface monitoring and error resolution; data migration to 3PL providers.",
          "Business process modelling and optimisation with SAP Signavio; administered the team's leave-planning tool (Power Automate).",
        ],
        note: "Recognised by EY for wide-ranging technical expertise — voluntary departure, regretted. Reference letter available.",
        tags: ["SAP S/4HANA", "SAP ECC", "Informatica MDM Hub", "Signavio", "IDoc", "SQL"],
      },
      {
        period: "2020 – 2022",
        role: "Digital transition — training & projects",
        org: "Le Wagon Lausanne (batch #580) + self-directed learning",
        place: "Lausanne, Switzerland",
        bullets: [
          "Full Stack Web Developer training: Ruby on Rails, JavaScript ES6, SQL/PostgreSQL, HTML/CSS, Git.",
          "Team projects deployed to production: an AirBnB clone and a Rails mobile app prototype.",
          "Deep dive into cybersecurity (Kali Linux, ethical hacking), Linux architecture and self-hosting (Docker, NAS).",
        ],
        tags: ["Ruby on Rails", "JavaScript", "Docker", "Linux"],
      },
      {
        period: "Feb. 2017 – Dec. 2020",
        role: "Supply Planning & Logistics Operations Coordinator",
        org: "JT International (JTI) · Customer Service",
        place: "Geneva, Switzerland",
        bullets: [
          "Monthly supply network planning (SAP APO-SNP): forecast variance analysis, SNP parameters, stock levels.",
          "Liaison between markets and factories; proactive monitoring of shortage / out-of-stock risks.",
          "Coordinated international logistics operations; managed export documentation.",
          "Key contributor to the JTI Customer Service Transformation Project (international relocation in a pandemic context) — described as a “crucial factor for the success of the project” in the employer certificate.",
        ],
        tags: ["SAP APO-SNP", "SAP ECC (MM/SD)", "Forecasting", "Import/Export"],
      },
      {
        period: "May 2015 – Feb. 2017",
        role: "GSC Global Forecasting & Inventory Associate",
        org: "JT International (JTI)",
        place: "Geneva, Switzerland",
        bullets: [
          "Administered the SAP BW planning tool: architecture, maintenance, process chain.",
          "Monthly reconciliation and analysis of global inventory data; reporting to Management and Finance.",
          "Daily support, training and communication with markets and regions.",
        ],
        tags: ["SAP BW", "Reporting", "Advanced Excel"],
      },
      {
        period: "Jun. 2013 – Apr. 2015",
        role: "Logistics & Procurement Manager",
        org: "Orphan Europe (pharma — orphan drugs)",
        place: "Paris-La Défense, France",
        bullets: [
          "Supplied a critical environment: orphan drugs, including 4 emergency medicines where any delay can have severe consequences for patients.",
          "Initiated and designed the demand forecasting and production planning process with subsidiary General Managers.",
          "Managed import/export licences in direct interaction with the French medicines agency (ANSM).",
        ],
        tags: ["Procurement", "Forecasting", "Import/Export"],
      },
    ],

    "projects.kicker": "Projects",
    "projects.title": "Applications I write, dockerise and administer",
    "projects.intro": "Applications built with Ruby on Rails 8, deployed with Docker and self-hosted on my Synology NAS. Proof that my IT side is real, not just claimed.",
    "projects.demo": "Demo",
    "projects.code": "Code",
    "projects.production": "In production",
    "projects.prev": "Previous image",
    "projects.next": "Next image",
    "projects.shot": "Screenshot",
    "projects.goTo": "Go to screenshot",
    "projects.bootcampTitle": "Le Wagon Bootcamp — 2021",
    "projects.bootcampIntro": "Full Stack Web Developer training (batch #580). Team projects deployed to production:",
    "projects": [
      {
        name: "Aroma Bliss",
        tagline: "Managing essential-oil-based preparations",
        desc: "Application to manage recipes and preparations: forms, history, batch tracking. Designed and administered end to end.",
        stack: ["Rails 8", "Docker", "PostgreSQL", "Self-hosted NAS"],
      },
      {
        name: "KidTracker",
        tagline: "Family app for tracking children's behaviour",
        desc: "Behaviour tracking tool: journal, trends, visualisations. First project built entirely in Rails 8.",
        stack: ["Rails 8", "Docker", "PostgreSQL"],
      },
      {
        name: "FamilyHub",
        tagline: "Family organisation: calendar, meals, health, budget",
        desc: "Centralised family organisation app with Hotwire (SPA-like without full reloads). Multi-user data modelling.",
        stack: ["Rails 8", "Hotwire", "Docker", "PostgreSQL"],
      },
      {
        name: "RoadTripper",
        tagline: "Planning motorised and human-powered outings, with GPS",
        desc: "Community app for planning outings: route planner, GPS tracking, member sharing.",
        stack: ["Rails 8", "Docker", "PostgreSQL"],
      },
    ],
    "bootcamp": [
      {
        name: "Rails Mister Cocktail",
        tagline: "Cocktail management — bootcamp project",
        desc: "Rails app for managing cocktail recipes: photo upload, search, pagination.",
        stack: ["Rails", "PostgreSQL"],
        img: "assets/img/mister-cocktail.webp",
        note: "Hosted on Heroku in 2021 — link dead (Heroku free tier removed).",
      },
      {
        name: "Kodomo",
        tagline: "Mobile app for toddlers' parents",
        desc: "Bootcamp final project: mobile-first application, teamwork.",
        stack: ["Rails", "Mobile-first"],
        img: "assets/img/kodomo.webp",
        note: "Hosted on Heroku in 2021 — link dead.",
      },
      {
        name: "Set Sails!",
        tagline: "AirBnB clone — API integration",
        desc: "AirBnB clone built to test third-party API integration.",
        stack: ["Rails", "APIs"],
        img: "assets/img/setsails.webp",
        note: "Hosted on Heroku in 2021 — link dead.",
      },
      {
        name: "Pig Game",
        tagline: "Dice game in vanilla JavaScript — live demo",
        desc: "Dice game built during the bootcamp, hosted on GitHub Pages. A real working demo — try it yourself:",
        stack: ["JavaScript", "GitHub Pages"],
        img: "assets/img/dice.webp",
        demo: "https://altrngo.github.io/js-dice-game/",
        code: "https://github.com/Altrngo/js-dice-game",
      },
    ],

    "skills.kicker": "Skills",
    "skills.title": "Two skill sets, one bridge",
    "skills.intro": "My added value: understanding a supply chain business need AND translating it into a technical solution.",
    "skills": [
      {
        title: "Supply Chain & ERP",
        items: [
          "SAP S/4HANA & ECC (MM, SD, TM, APO-SNP, BW)",
          "Master Data strategy & Informatica MDM Hub",
          "SAP Signavio — process modelling",
          "IDoc interfaces & data migration",
          "SNP planning, forecasting, inventory management",
          "Data profiling & cleansing",
          "Import / export, customs documentation",
          "Power BI & Power Automate, advanced Excel",
        ],
      },
      {
        title: "IT & Development",
        items: [
          "Ruby on Rails 8 & Hotwire",
          "JavaScript ES6, HTML/CSS",
          "Docker & self-hosting (Synology NAS)",
          "PostgreSQL & SQL",
          "Linux, Git/GitHub",
          "Cybersecurity basics (Kali, ethical hacking)",
        ],
      },
    ],

    "contact.title": "Let's talk about your project",
    "contact.intro": "Roles at the crossroads of supply chain / IT: business analyst, master data, functional consultant, IT project manager. Based in Lausanne, available.",
    "contact.emailBtn": "email me",
    "contact.linkedinBtn": "LinkedIn",
    "contact.githubBtn": "GitHub",
    "contact.location": "📍 Lausanne, Switzerland · Permit C · Bilingual FR/EN",

    "footer.rights": "© 2026 Yoann Anthony — Static site, no trackers.",
    "footer.built": "Built with vanilla HTML / CSS / JavaScript.",
  },
};

/* ===================== Logique ===================== */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function t(key) {
  const lang = document.documentElement.lang === "en" ? "en" : "fr";
  return CONTENT[lang][key] ?? CONTENT.fr[key] ?? key;
}

function applyStaticI18n() {
  $$("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (typeof val === "string") el.textContent = val;
  });
}

function renderStats() {
  const stats = t("stats");
  $("#heroStats").innerHTML = stats
    .map(
      (s) => `<li class="stat"><span class="stat-value">${s.value}</span><span class="stat-label">${s.label}</span></li>`
    )
    .join("");
}

function renderTimeline() {
  const items = t("timeline");
  $("#timeline").innerHTML = items
    .map(
      (item) => `
      <article class="tl-entry reveal">
        <div class="tl-dot" aria-hidden="true"></div>
        <div class="tl-card">
          <p class="tl-period">${item.period}</p>
          <h3 class="tl-role">${item.role}</h3>
          <p class="tl-org">${item.org} — ${item.place}</p>
          <ul class="tl-bullets">${item.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
          ${item.note ? `<p class="tl-note">${item.note}</p>` : ""}
          ${item.tags ? `<div class="chips">${item.tags.map((tag) => `<span class="chip">${tag}</span>`).join("")}</div>` : ""}
        </div>
      </article>`
    )
    .join("");
}

/* ---- Carrousels : captures d'écran des apps en production ---- */
const SHOT_COUNT = { "Aroma Bliss": 9, KidTracker: 7, FamilyHub: 13, RoadTripper: 9 };
const CHEV_PREV =
  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CHEV_NEXT =
  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function shotsFor(name) {
  const n = SHOT_COUNT[name];
  if (!n) return null;
  const key = name.toLowerCase().split(" ")[0];
  return Array.from({ length: n }, (_, i) => `assets/img/apps/${key}-${String(i + 1).padStart(2, "0")}.webp`);
}

function carouselHTML(p) {
  const shots = shotsFor(p.name);
  if (!shots) return "";
  const n = shots.length;
  return `
    <div class="carousel">
      <div class="car-view">
        <div class="car-track" tabindex="0" role="group" aria-roledescription="carousel" aria-label="${p.name}">
          ${shots
            .map(
              (src, i) =>
                `<figure class="car-slide"><img src="${src}" alt="${p.name} — ${t("projects.shot")} ${i + 1} / ${n}" loading="lazy" decoding="async" /></figure>`
            )
            .join("")}
        </div>
        <button class="car-btn car-prev" type="button" aria-label="${t("projects.prev")}">${CHEV_PREV}</button>
        <button class="car-btn car-next" type="button" aria-label="${t("projects.next")}">${CHEV_NEXT}</button>
      </div>
      <div class="car-meta">
        <span class="car-count">1 / ${n}</span>
        <div class="car-dots">
          ${shots
            .map(
              (_, i) =>
                `<button class="car-dot${i === 0 ? " is-active" : ""}" type="button" aria-label="${t("projects.goTo")} ${i + 1}" data-i="${i}"></button>`
            )
            .join("")}
        </div>
      </div>
    </div>`;
}

function initCarousels() {
  $$(".carousel").forEach((root) => {
    const track = root.querySelector(".car-track");
    const prev = root.querySelector(".car-prev");
    const next = root.querySelector(".car-next");
    const count = root.querySelector(".car-count");
    const dots = [...root.querySelectorAll(".car-dot")];
    const n = dots.length;
    let raf = 0;
    const current = () => Math.min(n - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));
    const sync = () => {
      const i = current();
      count.textContent = `${i + 1} / ${n}`;
      dots.forEach((d, j) => d.classList.toggle("is-active", j === i));
      prev.disabled = i === 0;
      next.disabled = i === n - 1;
    };
    const goTo = (i) => {
      const idx = Math.max(0, Math.min(n - 1, i));
      track.scrollTo({ left: idx * track.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
    };
    track.addEventListener("scroll", () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(sync);
    }, { passive: true });
    prev.addEventListener("click", () => goTo(current() - 1));
    next.addEventListener("click", () => goTo(current() + 1));
    dots.forEach((d) => d.addEventListener("click", () => goTo(+d.dataset.i)));
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(current() + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current() - 1); }
    });
    sync();
  });
}

function projectCard(p, small = false) {
  const note = p.note ? `<p class="proj-note">${p.note}</p>` : "";
  const thumb = p.img
    ? `<img class="proj-thumb" src="${p.img}" alt="Capture d'écran de ${p.name}" loading="lazy" />`
    : carouselHTML(p);
  const links = p.demo
    ? `<div class="proj-links">
         <a class="btn btn-sm btn-primary" href="${p.demo}" target="_blank" rel="noopener">${t("projects.demo")}</a>
         <a class="btn btn-sm btn-outline" href="${p.code}" target="_blank" rel="noopener">${t("projects.code")}</a>
       </div>`
    : "";
  return `
    <article class="proj-card reveal ${small ? "proj-card-sm" : ""}">
      <div class="proj-head">
        <h3 class="proj-name">${p.name}</h3>
        ${!small ? `<span class="badge">${t("projects.production")}</span>` : ""}
      </div>
      ${thumb}
      <p class="proj-tagline">${p.tagline}</p>
      <p class="proj-desc">${p.desc}</p>
      ${note}
      <div class="chips">${p.stack.map((s) => `<span class="chip">${s}</span>`).join("")}</div>
      ${links}
    </article>`;
}

function renderProjects() {
  $("#projectsGrid").innerHTML = t("projects").map((p) => projectCard(p)).join("");
  // Bootcamp Le Wagon : section masquée (déc. 2026) — grid commentée dans index.html,
  // données conservées dans t("bootcamp") pour réactivation future.
  const bg = $("#bootcampGrid");
  if (bg) bg.innerHTML = t("bootcamp").map((p) => projectCard(p, true)).join("");
  initCarousels();
}

function renderSkills() {
  $("#skillsGrid").innerHTML = t("skills")
    .map(
      (col) => `
      <div class="skill-col reveal">
        <h3 class="skill-col-title">${col.title}</h3>
        <ul class="skill-list">${col.items.map((i) => `<li>${i}</li>`).join("")}</ul>
      </div>`
    )
    .join("");
}

function renderAll() {
  renderStats();
  renderTimeline();
  renderProjects();
  renderSkills();
  applyStaticI18n();
  observeReveals();
  animateCounters();
  startTypewriter();
}

function setLang(lang) {
  document.documentElement.lang = lang;
  localStorage.setItem("ya-lang", lang);
  $("#btnFr").setAttribute("aria-pressed", String(lang === "fr"));
  $("#btnEn").setAttribute("aria-pressed", String(lang === "en"));
  const cv = $("#cvLink");
  if (cv) cv.href = lang === "fr" ? "assets/cv/CV-Yoann-Anthony-FR.pdf" : "assets/cv/CV-Yoann-Anthony-EN.pdf";
  renderAll();
}

/* ---- Menu mobile ---- */
const burger = $("#burger");
burger.addEventListener("click", () => {
  const open = document.body.classList.toggle("nav-open");
  burger.setAttribute("aria-expanded", String(open));
});
$$("#navLinks a").forEach((a) =>
  a.addEventListener("click", () => {
    document.body.classList.remove("nav-open");
    burger.setAttribute("aria-expanded", "false");
  })
);

/* ---- Reveal au scroll (IntersectionObserver) ---- */
let observer;
function observeReveals() {
  if (observer) observer.disconnect();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const els = $$(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("revealed"));
    return;
  }
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("revealed");
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => {
    const sibs = Array.from(el.parentElement.children).filter((c) => c.classList.contains("reveal"));
    el.style.transitionDelay = `${Math.min(sibs.indexOf(el) * 80, 240)}ms`;
    observer.observe(el);
  });
}

/* ---- Préférence mouvement ---- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- Barre de progression de scroll ---- */
const scrollBar = document.createElement("div");
scrollBar.className = "scroll-progress";
scrollBar.setAttribute("aria-hidden", "true");
document.body.prepend(scrollBar);
const siteHeader = document.querySelector(".site-header");
let scrollTicking = false;
window.addEventListener("scroll", () => {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    scrollBar.style.transform = `scaleX(${max > 0 ? Math.min(1, doc.scrollTop / max) : 0})`;
    if (siteHeader) siteHeader.classList.toggle("scrolled", doc.scrollTop > 8);
    scrollTicking = false;
  });
}, { passive: true });

/* ---- Nav : surlignage de la section visible ---- */
const navLinkMap = new Map();
$$("#navLinks a").forEach((a) => {
  const sec = document.getElementById(a.getAttribute("href").slice(1));
  if (sec) navLinkMap.set(sec, a);
});
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinkMap.forEach((a) => a.classList.remove("active"));
      const link = navLinkMap.get(e.target);
      if (link) link.classList.add("active");
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);
navLinkMap.forEach((_a, sec) => navObserver.observe(sec));

/* ---- Compteurs animés (stats du hero) ---- */
function animateCounters() {
  if (reduceMotion) return;
  $$("#heroStats .stat-value").forEach((el) => {
    const m = el.textContent.match(/^(\d+)(.*)$/);
    if (!m) return;
    const target = parseInt(m[1], 10);
    const suffix = m[2];
    const dur = 900;
    const t0 = performance.now();
    const frame = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });
}

/* ---- Effet machine à écrire sur la ligne de rôles ---- */
let typeTimer = null;
function startTypewriter() {
  const el = document.querySelector(".hero-roles");
  if (!el) return;
  clearTimeout(typeTimer);
  const full = t("hero.roles");
  el.classList.remove("typing");
  el.style.minHeight = "";
  if (reduceMotion || typeof full !== "string") { el.textContent = full; return; }
  const parts = full.split("·").map((s) => s.trim()).filter(Boolean);
  if (parts.length < 2) { el.textContent = full; return; }
  /* Réserve la hauteur du texte complet pour éviter tout saut de mise en page */
  el.textContent = full;
  el.style.minHeight = el.offsetHeight + "px";
  el.classList.add("typing");
  let pi = 0, ci = 0, deleting = false;
  const step = () => {
    const target = parts[pi];
    if (!deleting) {
      ci += 1;
      el.textContent = target.slice(0, ci);
      if (ci >= target.length) { deleting = true; typeTimer = setTimeout(step, 1500); return; }
      typeTimer = setTimeout(step, 50 + Math.random() * 45);
    } else {
      ci -= 1;
      el.textContent = target.slice(0, ci);
      if (ci <= 0) { deleting = false; pi = (pi + 1) % parts.length; typeTimer = setTimeout(step, 320); return; }
      typeTimer = setTimeout(step, 25);
    }
  };
  el.textContent = "";
  typeTimer = setTimeout(step, 500);
}

/* ---- Init ---- */
const saved = localStorage.getItem("ya-lang");
const browserLang = (navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en";
setLang(saved === "en" || saved === "fr" ? saved : browserLang);

$("#btnFr").addEventListener("click", () => setLang("fr"));
$("#btnEn").addEventListener("click", () => setLang("en"));