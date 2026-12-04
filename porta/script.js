// 1. Menú hamburguesa para dispositivos móviles
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Cerrar el menú automáticamente al hacer clic en un enlace
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// 2. Botón para copiar correo electrónico al portapapeles
const copyBtn = document.getElementById('copy-btn');
const emailText = document.getElementById('email-text').textContent;

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(emailText).then(() => {
    copyBtn.textContent = '¡Copiado!';
    setTimeout(() => {
      copyBtn.textContent = 'Copiar';
    }, 2000);
  });
});

// 3. Actualizar año automáticamente en el footer
document.getElementById('year').textContent = new Date().getFullYear();
