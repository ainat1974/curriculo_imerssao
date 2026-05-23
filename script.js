/* =========================================================
   DADOS (fictícios) - área de tecnologia
========================================================= */
const skillsData = [
    { name: 'JavaScript', level: 95, icon: 'fa-brands fa-js' },
    { name: 'TypeScript', level: 90, icon: 'fa-solid fa-code' },
    { name: 'React / Next.js', level: 92, icon: 'fa-brands fa-react' },
    { name: 'Node.js', level: 88, icon: 'fa-brands fa-node-js' },
    { name: 'Python', level: 80, icon: 'fa-brands fa-python' },
    { name: 'PostgreSQL', level: 82, icon: 'fa-solid fa-database' },
    { name: 'AWS / Cloud', level: 78, icon: 'fa-brands fa-aws' },
    { name: 'Docker / K8s', level: 75, icon: 'fa-brands fa-docker' },
];

const donutData = [
    { label: 'Front-end', value: 35, color: '#6366f1' },
    { label: 'Back-end',  value: 30, color: '#8b5cf6' },
    { label: 'DevOps',    value: 15, color: '#06b6d4' },
    { label: 'Banco de Dados', value: 12, color: '#10b981' },
    { label: 'Mentoria',  value: 8,  color: '#f59e0b' },
];

const radarData = {
    labels: ['Front-end', 'Back-end', 'DevOps', 'UI/UX', 'Banco de Dados', 'Arquitetura', 'Soft Skills'],
    values: [92, 88, 75, 70, 82, 85, 90],
};

/* =========================================================
   UTILS
========================================================= */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* =========================================================
   THEME TOGGLE
========================================================= */
const themeToggle = $('#themeToggle');
const themeIcon = themeToggle.querySelector('i');

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    localStorage.setItem('cv-theme', theme);
}

const savedTheme = localStorage.getItem('cv-theme')
    || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
    // Redesenha os charts em canvas para refletir o novo tema
    drawDonut();
    drawRadar();
});

/* =========================================================
   BAR CHART - Skills técnicas (DOM)
========================================================= */
function renderBarChart() {
    const container = $('#barChart');
    container.innerHTML = skillsData.map(skill => `
        <div class="bar-item">
            <span class="skill-label"><i class="${skill.icon}"></i>${skill.name}</span>
            <div class="bar-track">
                <div class="bar-fill" data-level="${skill.level}"></div>
            </div>
            <span class="bar-percent">${skill.level}%</span>
        </div>
    `).join('');
}

/* =========================================================
   ANIMAÇÃO DE BARRAS (skills + idiomas)
========================================================= */
function animateBars() {
    $$('.bar-fill, .lang-fill').forEach(bar => {
        const level = bar.dataset.level;
        // pequeno delay aleatório para efeito cascata
        setTimeout(() => { bar.style.width = level + '%'; }, 100);
    });
}

/* =========================================================
   COUNTER - Estatísticas
========================================================= */
function animateCounter(el) {
    const target = +el.dataset.target;
    const duration = 1500;
    const startTime = performance.now();

    function step(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
    }
    requestAnimationFrame(step);
}

/* =========================================================
   DONUT CHART (Canvas)
========================================================= */
function drawDonut() {
    const canvas = $('#donutChart');
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const size = 260;

    canvas.width  = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width  = size + 'px';
    canvas.style.height = size + 'px';
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2;
    const outerR = 110;
    const innerR = 70;
    const total = donutData.reduce((s, d) => s + d.value, 0);

    let progress = 0;
    const duration = 1200;
    const startTime = performance.now();

    function frame(now) {
        progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        ctx.clearRect(0, 0, size, size);

        let startAngle = -Math.PI / 2;
        donutData.forEach(slice => {
            const sliceAngle = (slice.value / total) * Math.PI * 2 * eased;
            const endAngle = startAngle + sliceAngle;

            ctx.beginPath();
            ctx.arc(cx, cy, outerR, startAngle, endAngle);
            ctx.arc(cx, cy, innerR, endAngle, startAngle, true);
            ctx.closePath();
            ctx.fillStyle = slice.color;
            ctx.fill();

            startAngle = endAngle;
        });

        // Texto central
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        ctx.fillStyle = isDark ? '#e5e7eb' : '#1f2937';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        ctx.font = '700 32px Inter, sans-serif';
        ctx.fillText(Math.round(100 * eased) + '%', cx, cy - 6);

        ctx.font = '500 11px Inter, sans-serif';
        ctx.fillStyle = isDark ? '#94a3b8' : '#6b7280';
        ctx.fillText('Dedicação', cx, cy + 16);

        if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    renderDonutLegend();
}

function renderDonutLegend() {
    const legend = $('#donutLegend');
    legend.innerHTML = donutData.map(d => `
        <li>
            <span class="dot" style="background:${d.color}"></span>
            ${d.label}
            <span class="leg-pct">${d.value}%</span>
        </li>
    `).join('');
}

/* =========================================================
   RADAR CHART (Canvas)
========================================================= */
function drawRadar() {
    const canvas = $('#radarChart');
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const w = 520;
    const h = 360;

    canvas.width  = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width  = w + 'px';
    canvas.style.height = h + 'px';
    ctx.scale(dpr, dpr);

    const cx = w / 2;
    const cy = h / 2 + 6;
    const radius = 130;
    const sides = radarData.labels.length;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    const gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(31,41,55,0.10)';
    const axisColor = isDark ? 'rgba(255,255,255,0.15)' : 'rgba(31,41,55,0.20)';
    const labelColor = isDark ? '#cbd5e1' : '#4b5563';

    let progress = 0;
    const duration = 1300;
    const startTime = performance.now();

    function pointAt(angle, r) {
        return { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r };
    }

    function frame(now) {
        progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        ctx.clearRect(0, 0, w, h);

        // Grid concêntrico (5 níveis)
        for (let lvl = 1; lvl <= 5; lvl++) {
            const r = (radius / 5) * lvl;
            ctx.beginPath();
            for (let i = 0; i < sides; i++) {
                const angle = -Math.PI / 2 + (Math.PI * 2 * i) / sides;
                const p = pointAt(angle, r);
                if (i === 0) ctx.moveTo(p.x, p.y);
                else ctx.lineTo(p.x, p.y);
            }
            ctx.closePath();
            ctx.strokeStyle = gridColor;
            ctx.lineWidth = 1;
            ctx.stroke();
        }

        // Eixos
        for (let i = 0; i < sides; i++) {
            const angle = -Math.PI / 2 + (Math.PI * 2 * i) / sides;
            const p = pointAt(angle, radius);
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = axisColor;
            ctx.stroke();
        }

        // Polígono dos dados
        const points = radarData.values.map((val, i) => {
            const angle = -Math.PI / 2 + (Math.PI * 2 * i) / sides;
            const r = (val / 100) * radius * eased;
            return pointAt(angle, r);
        });

        // Preenchimento com gradiente
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, 'rgba(99, 102, 241, 0.55)');
        grad.addColorStop(0.6, 'rgba(139, 92, 246, 0.35)');
        grad.addColorStop(1, 'rgba(6, 182, 212, 0.18)');

        ctx.beginPath();
        points.forEach((p, i) => {
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
        });
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.strokeStyle = '#6366f1';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Pontos nos vértices
        points.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
            ctx.fillStyle = '#fff';
            ctx.fill();
            ctx.strokeStyle = '#6366f1';
            ctx.lineWidth = 2;
            ctx.stroke();
        });

        // Labels
        ctx.fillStyle = labelColor;
        ctx.font = '600 12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        radarData.labels.forEach((label, i) => {
            const angle = -Math.PI / 2 + (Math.PI * 2 * i) / sides;
            const p = pointAt(angle, radius + 24);
            ctx.fillText(label, p.x, p.y);
        });

        if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}

/* =========================================================
   INTERSECTION OBSERVER - dispara animações quando vê
========================================================= */
function setupObservers() {
    // Stats
    const statsObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                animateCounter(e.target);
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.4 });
    $$('.stat-num').forEach(el => statsObserver.observe(el));

    // Skills bars
    const barsBlock = $('#barChart');
    const barObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                animateBars();
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.2 });
    barObserver.observe(barsBlock);

    // Donut + Radar
    const chartObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                if (e.target.id === 'donutChart') drawDonut();
                if (e.target.id === 'radarChart') drawRadar();
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.25 });
    chartObserver.observe($('#donutChart'));
    chartObserver.observe($('#radarChart'));
}

/* =========================================================
   INIT
========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    renderBarChart();
    // Idiomas começam imediatamente (já estão visíveis na sidebar)
    setTimeout(animateBars, 400);
    setupObservers();
});

// Redesenha quando a janela é redimensionada
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        drawDonut();
        drawRadar();
    }, 200);
});
