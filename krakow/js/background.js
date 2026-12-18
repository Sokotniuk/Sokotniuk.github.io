// фон с горами
const scene = document.querySelector(".bg-scene");
// если в системе выключена анимация — фон не двигаем
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (scene && !reducedMotion) {

    // мышь: -1..1 → CSS-переменные --px, --py
    window.addEventListener("pointermove", event => {
        const px = event.clientX / window.innerWidth * 2 - 1;
        const py = event.clientY / window.innerHeight * 2 - 1;
        scene.style.setProperty("--px", px.toFixed(3));
        scene.style.setProperty("--py", py.toFixed(3));
    });

    // прокрутка: 0..1 → --scroll
    window.addEventListener("scroll", () => {
        const scroll = Math.min(window.scrollY / 1000, 1);
        scene.style.setProperty("--scroll", scroll.toFixed(3));
    }, { passive: true });
}

