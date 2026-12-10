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

    const semesterTitle = document.getElementById("semester-title");
    if (semesterTitle) {
        semesterTitle.textContent = config.semester;
    }

    const footer = document.getElementById("footer-text");
    if (footer) {
        footer.textContent = config.copyRight;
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

function initIndex() {
    const lang = getLangFromUrl();
    const configScript = document.createElement("script");
    configScript.type = "text/javascript";
    configScript.src = `conf/config${lang}.json`;
    configScript.onload = () => {
        loadConfig(lang);
        if (typeof profiles !== "undefined" && Array.isArray(profiles)) {
            renderProfiles(profiles, lang);
        }
    };
    document.head.appendChild(configScript);
}

document.addEventListener("DOMContentLoaded", initIndex);
