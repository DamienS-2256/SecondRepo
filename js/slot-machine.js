
// SuperStar Slots decorative animations
// This script only affects the new project page.

document.addEventListener("DOMContentLoaded", () => {
    const symbols = document.querySelectorAll(".slot-symbol");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    symbols.forEach((symbol, index) => {
        const duration = 4.5 + Math.random() * 2.5;
        const delay = Math.random() * -5;

        symbol.style.animationDuration = `${duration}s`;
        symbol.style.animationDelay = `${delay}s`;
    });
});
