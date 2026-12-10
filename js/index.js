const SUPPORTED_LANGS = ["ES", "EN", "PT"];

function getLangFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const raw = (params.get("lang") || params.get("idioma") || "ES").toUpperCase();
    return SUPPORTED_LANGS.includes(raw) ? raw : "ES";
}

function normalizeText(str) {
    return (str || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

function loadConfig(lang) {
    document.documentElement.lang = lang.toLowerCase();

    const logo = document.getElementById("site-logo");
    if (logo && Array.isArray(config.site)) {
        logo.innerHTML = `${config.site[0]}<span class="logo-ucv">${config.site[1]}</span>${config.site[2]}`;
        logo.href = lang === "ES" ? "index.html" : `index.html?lang=${encodeURIComponent(lang)}`;
    }

    const searchInput = document.getElementById("search-input");
    if (searchInput) {
        searchInput.placeholder = `${config.name}...`;
    }

    const searchButton = document.getElementById("search-button");
    if (searchButton) {
        searchButton.textContent = config.search;
    }

    const profileLabel = document.getElementById("user-profile-label");
    if (profileLabel) {
        profileLabel.textContent = config.profile;
    }

    const profileLink = document.getElementById("user-profile-link");
    if (profileLink) {
        const langParam = lang === "ES" ? "" : `&lang=${encodeURIComponent(lang)}`;
        profileLink.href = `profile.html?ci=31398232${langParam}`;
    }

    const semesterTitle = document.getElementById("semester-title");
    if (semesterTitle) {
        semesterTitle.textContent = config.semester;
    }

    const footer = document.getElementById("footer-text");
    if (footer) {
        footer.textContent = config.copyRight;
    }
}

function showNoResultsMessage(query) {
    const section = document.getElementById("students-section");
    if (!section) return;

    let msgEl = document.getElementById("no-results-msg");
    if (!msgEl) {
        msgEl = document.createElement("p");
        msgEl.id = "no-results-msg";
        msgEl.className = "no-results-msg";
        section.appendChild(msgEl);
    }

    const template = config.no_results || "No hay perfiles que tengan en su nombre: [query]";
    msgEl.textContent = template.replace("[query]", query);
    msgEl.style.display = "block";
}

function hideNoResultsMessage() {
    const msgEl = document.getElementById("no-results-msg");
    if (msgEl) {
        msgEl.style.display = "none";
    }
}

function renderProfiles(list, lang) {
    const grid = document.getElementById("students-grid");
    if (!grid) return;

    grid.innerHTML = "";

    list.forEach((student) => {
        const card = document.createElement("article");
        card.className = "student-card";

        const photoDiv = document.createElement("div");
        photoDiv.className = "card-photo";

        const picture = document.createElement("picture");
        const source = document.createElement("source");
        source.media = "(min-width: 769px)";
        source.srcset = `${student.ci}/${student.ci}Big${student.image_ext}`;

        const img = document.createElement("img");
        img.src = `${student.ci}/${student.ci}Small${student.image_ext}`;
        img.alt = student.name;

        picture.appendChild(source);
        picture.appendChild(img);
        photoDiv.appendChild(picture);

        const nameP = document.createElement("p");
        nameP.className = "card-name";
        nameP.textContent = student.name;

        card.appendChild(photoDiv);
        card.appendChild(nameP);

        card.addEventListener("click", () => {
            const langParam = lang === "ES" ? "" : `&lang=${encodeURIComponent(lang)}`;
            window.location.href = `profile.html?ci=${encodeURIComponent(student.ci)}${langParam}`;
        });

        grid.appendChild(card);
    });
}

function filterProfiles(query, lang) {
    if (typeof profiles === "undefined" || !Array.isArray(profiles)) return;

    const trimmed = query.trim();
    if (!trimmed) {
        hideNoResultsMessage();
        renderProfiles(profiles, lang);
        return;
    }

    const normalizedQuery = normalizeText(trimmed);
    const filtered = profiles.filter((student) =>
        normalizeText(student.name).includes(normalizedQuery)
    );

    renderProfiles(filtered, lang);

    if (filtered.length === 0) {
        showNoResultsMessage(trimmed);
    } else {
        hideNoResultsMessage();
    }
}

function setupSearch(lang) {
    const searchForm = document.querySelector(".search-form");
    const searchInput = document.getElementById("search-input");

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            filterProfiles(searchInput.value, lang);
        });
    }

    if (searchForm && searchInput) {
        searchForm.addEventListener("submit", (event) => {
            event.preventDefault();
            filterProfiles(searchInput.value, lang);
        });
    }

    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get("nombre") || params.get("q") || "";
    if (initialQuery && searchInput) {
        searchInput.value = initialQuery;
    }
    filterProfiles(initialQuery, lang);
}

function setupMenuToggle() {
    const menuBtn = document.getElementById("menu-btn");
    const nav = document.querySelector("header nav");
    if (!menuBtn || !nav) return;

    menuBtn.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("menu-open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
}

function initIndex() {
    const lang = getLangFromUrl();
    setupMenuToggle();
    const configScript = document.createElement("script");
    configScript.type = "text/javascript";
    configScript.src = `conf/config${lang}.json`;
    configScript.onload = () => {
        loadConfig(lang);
        setupSearch(lang);
    };
    document.head.appendChild(configScript);
}

document.addEventListener("DOMContentLoaded", initIndex);
