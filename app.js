// Registro real del Service Worker para convertir tu sitio en PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(registration => console.log('SW registrado con éxito:', registration.scope))
            .catch(error => console.log('Error registrando el SW:', error));
    });
}

// Lógica de la barra de progreso al hacer scroll
window.addEventListener('scroll', () => {
    const s = window.scrollY, t = document.documentElement.scrollHeight - innerHeight;
    document.getElementById('prog').style.width = (s / t * 100) + '%';
    document.getElementById('nb').classList.toggle('scrolled', s > 50);
});

// Menú hamburguesa
document.getElementById('hbg').onclick = () => document.getElementById('mm').classList.toggle('open');
function cm() { document.getElementById('mm').classList.remove('open'); }

// Acordeón de Preguntas Frecuentes
function tf(btn) {
    const item = btn.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.fq.open').forEach(e => e.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
}

// Modal de Videos
function om(title) {
    document.getElementById('vtitle').textContent = title;
    document.getElementById('modal').classList.add('open');
    document.body.style.overflow = 'hidden'; // Evita el scroll detrás del modal
}
function cm2() {
    document.getElementById('modal').classList.remove('open');
    document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') cm2(); });

// Alerta de formulario enviado (Toast)
function hs() {
    const t = document.getElementById('toast');
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3500);
}

// Animaciones al hacer scroll (Intersection Observer)
const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('vis');
            obs.unobserve(e.target);
        }
    });
}, { threshold: 0.1 });
document.querySelectorAll('.fi').forEach(el => obs.observe(el));

/* --- FUNCIONALIDADES DE ACCESIBILIDAD --- */

// 1. Alternar Menú
function toggleA11yMenu() {
    document.getElementById('a11yMenu').classList.toggle('open');
}

// 2. Modo Oscuro con persistencia
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
}

// 3. Control de Tamaño de Fuente
let currentFontPercent = 100;
function changeFontSize(direction) {
    currentFontPercent += (direction * 10);
    // Límites para no romper el diseño
    if (currentFontPercent < 80) currentFontPercent = 80;
    if (currentFontPercent > 130) currentFontPercent = 130;
    document.documentElement.style.fontSize = currentFontPercent + '%';
}

// 4. Lectura en Voz Alta (Text-to-Speech)
let msg = new SpeechSynthesisUtterance();
let isReading = false;

function toggleTTS() {
    const btn = document.getElementById('ttsBtn');

    if (isReading) {
        window.speechSynthesis.cancel();
        isReading = false;
        btn.querySelector('span').innerText = "Lectura";
        btn.style.backgroundColor = "transparent";
    } else {
        // Seleccionamos los textos principales (Hero, Servicios, Nosotros)
        const content = document.querySelectorAll('h1, h2, h3, p');
        let fullText = "";
        content.forEach(el => fullText += el.innerText + ". ");

        msg.text = fullText;
        msg.lang = 'es-ES';
        msg.rate = 1;

        msg.onend = () => {
            isReading = false;
            btn.querySelector('span').innerText = "Lectura";
        };

        window.speechSynthesis.speak(msg);
        isReading = true;
        btn.querySelector('span').innerText = "Detener";
        btn.style.backgroundColor = "rgba(230,57,70,0.1)";
    }
}

// 5. Botón de Subir (Lógica de scroll)
window.addEventListener('scroll', () => {
    const scrollBtn = document.getElementById('scrollToTop');
    if (window.pageYOffset > 400) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
});

function goToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 6. Cargar configuración guardada al iniciar
window.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
    }
});