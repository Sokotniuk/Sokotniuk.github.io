// кнопка ☾ / ☀
const themeButton = document.getElementById("btTheme");

// включает / выключает класс dark на <body>
function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    themeButton.textContent = dark ? "☀" : "☾";
    themeButton.setAttribute("aria-label", dark ? "Svetlý režim" : "Tmavý režim");
}

// сохранённый выбор из localStorage
let savedTheme = null;
try {
    savedTheme = localStorage.theme;
} catch (e) {
}

// если выбора нет — как в системе
const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme ? savedTheme === "dark" : systemDark);

// клик: переключить и запомнить
themeButton.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    applyTheme(dark);
    try {
        localStorage.theme = dark ? "dark" : "light";
    } catch (e) {

    }
});

