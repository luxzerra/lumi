const content = document.querySelector('.lumi-content');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function flicker() {
    const delay = 2000 + Math.random() * 8000;

    setTimeout(() => {
        if (!reducedMotion.matches) {
            content.classList.add('flicker');

            setTimeout(() => {
                content.classList.remove('flicker');
            }, 120);
        }

        flicker();
    }, delay);
}

if (content) {
    flicker();
}