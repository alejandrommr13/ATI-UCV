const SUPPORTED_LANGS = ["ES", "EN", "PT"];

function getLangFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const raw = (params.get("lang") || params.get("idioma") || "ES").toUpperCase();
    return SUPPORTED_LANGS.includes(raw) ? raw : "ES";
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

    const footer = document.getElementById("footer-text");
    if (footer) {
        footer.textContent = config.copyRight;
    }
}

function setupProfileSearch(lang) {
    const searchForm = document.querySelector(".search-form");
    const searchInput = document.getElementById("search-input");
    if (!searchForm || !searchInput) return;

    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const query = searchInput.value.trim();
        const params = new URLSearchParams();
        if (query) {
            params.set("nombre", query);
        }
        if (lang !== "ES") {
            params.set("lang", lang);
        }
        const qs = params.toString();
        window.location.href = qs ? `index.html?${qs}` : "index.html";
    });
}

function formatListValue(value) {
    return Array.isArray(value) ? value.join(", ") : (value || "");
}

function pickLabel(labelConfig, value) {
    if (Array.isArray(labelConfig)) {
        const isPlural = Array.isArray(value) && value.length > 1;
        return `${isPlural ? labelConfig[1] : labelConfig[0]}:`;
    }
    return `${labelConfig}:`;
}

function renderProfile(p) {
    document.title = p.name;

    const source = document.getElementById("profile-source");
    if (source) {
        source.srcset = `${p.ci}/${p.ci}Big${p.image_ext}`;
    }

    const img = document.getElementById("profile-img");
    if (img) {
        img.src = `${p.ci}/${p.ci}Small${p.image_ext}`;
        img.alt = p.name;
    }

    document.getElementById("profile-name").textContent = p.name;
    document.getElementById("profile-description").textContent = p.description;

    document.getElementById("label-color").textContent = pickLabel(config.color, p.color);
    document.getElementById("value-color").textContent = formatListValue(p.color);

    document.getElementById("label-book").textContent = pickLabel(config.book, p.book);
    document.getElementById("value-book").textContent = formatListValue(p.book);

    document.getElementById("label-music").textContent = pickLabel(config.music, p.music);
    document.getElementById("value-music").textContent = formatListValue(p.music);

    document.getElementById("label-video-game").textContent = pickLabel(config.video_game, p.video_game);
    document.getElementById("value-video-game").textContent = formatListValue(p.video_game);

    document.getElementById("label-language").textContent = pickLabel(config.language, p.language);
    document.getElementById("value-language").textContent = formatListValue(p.language);

    const contactEl = document.getElementById("profile-contact");
    if (contactEl && typeof config.email === "string") {
        const parts = config.email.split("[email]");
        contactEl.innerHTML = "";
        contactEl.appendChild(document.createTextNode(parts[0].trimEnd()));
        contactEl.appendChild(document.createElement("br"));

        const link = document.createElement("a");
        link.id = "email-link";
        link.href = `mailto:${p.email}`;
        link.textContent = p.email;
        contactEl.appendChild(link);

        if (parts[1]) {
            contactEl.appendChild(document.createTextNode(parts[1]));
        }
    }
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

function initProfile() {
    const lang = getLangFromUrl();
    setupMenuToggle();
    const params = new URLSearchParams(window.location.search);
    const ci = params.get("ci") || "31398232";

    const configScript = document.createElement("script");
    configScript.type = "text/javascript";
    configScript.src = `conf/config${lang}.json`;
    configScript.onload = () => {
        loadConfig(lang);
        setupProfileSearch(lang);

        const profileScript = document.createElement("script");
        profileScript.type = "text/javascript";
        profileScript.src = `${ci}/profile.json`;
        profileScript.onload = () => {
            if (typeof profile !== "undefined") {
                renderProfile(profile);
            }
        };
        document.head.appendChild(profileScript);
    };
    document.head.appendChild(configScript);
}

document.addEventListener("DOMContentLoaded", initProfile);
