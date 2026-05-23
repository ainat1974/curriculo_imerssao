/* =========================================================
   UTILS
========================================================= */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* =========================================================
   THEME TOGGLE — alterna entre claro/escuro e persiste em localStorage
========================================================= */
const themeToggle = $('#themeToggle');
const themeIcon   = themeToggle?.querySelector('i');

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeIcon) {
        themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
    localStorage.setItem('cv-theme', theme);
}

const savedTheme = localStorage.getItem('cv-theme')
    || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(savedTheme);

themeToggle?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
});

/* =========================================================
   ANIMAÇÃO DAS BARRAS DE IDIOMAS
   Lê o atributo data-level e anima a largura suavemente
========================================================= */
function animateLangBars() {
    $$('.lang-fill').forEach(bar => {
        const level = bar.dataset.level;
        setTimeout(() => { bar.style.width = level + '%'; }, 100);
    });
}

/* =========================================================
   INIT
========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(animateLangBars, 400);
});
