function loadConfig() {
    const logo = document.getElementById("site-logo");
    if (logo && Array.isArray(config.site)) {
        logo.innerHTML = `${config.site[0]}<span class="logo-ucv">${config.site[1]}</span>${config.site[2]}`;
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

function initIndex() {
    loadConfig();
}

document.addEventListener("DOMContentLoaded", initIndex);
