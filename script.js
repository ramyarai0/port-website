const themeSelect = document.getElementById("theme-select");

function applyTheme(theme) {
    document.body.classList.remove("light-mode", "dark-mode", "system-mode");

    if (theme === "light") {
        document.body.classList.add("light-mode");
    } 
    
    else if (theme === "dark") {
        document.body.classList.add("dark-mode");
    } 
    
    else {
        // SYSTEM MODE
        document.body.classList.add("system-mode");

        const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

        if (isDark) {
            document.body.classList.add("dark-mode");
        } else {
            document.body.classList.add("light-mode");
        }
    }

    localStorage.setItem("theme", theme);
}

// LOAD SAVED THEME (DEFAULT = system)
const savedTheme = localStorage.getItem("theme") || "system";
applyTheme(savedTheme);
themeSelect.value = savedTheme;

// ON CHANGE
themeSelect.addEventListener("change", (e) => {
    applyTheme(e.target.value);
});

// AUTO UPDATE WHEN SYSTEM THEME CHANGES
window.matchMedia("(prefers-color-scheme: dark)")
.addEventListener("change", () => {
    if (localStorage.getItem("theme") === "system") {
        applyTheme("system");
    }
});