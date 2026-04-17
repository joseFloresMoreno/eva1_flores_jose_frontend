// Sistema de tema día/noche con Bootstrap
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Cargar tema guardado
const savedTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-bs-theme', savedTheme);
updateThemeIcon(savedTheme);

// Cambiar tema al hacer clic
themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-bs-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    htmlElement.setAttribute('data-bs-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('bi-moon');
        icon.classList.add('bi-sun');
    } else {
        icon.classList.remove('bi-sun');
        icon.classList.add('bi-moon');
    }
}

// Validación nativa de formulario
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validar solo los campos requeridos
        const camposRequeridos = contactForm.querySelectorAll('[required]');
        let esValido = true;

        camposRequeridos.forEach(campo => {
            if (!campo.value.trim()) {
                campo.classList.add('is-invalid');
                esValido = false;
            } else {
                campo.classList.remove('is-invalid');
            }
        });

        if (!esValido) {
            contactForm.classList.add('was-validated');
            return;
        }

        // Enviar datos a la consola
        console.log('Formulario enviado:');
        console.log({
            nombre: document.getElementById('nombre').value.trim(),
            email: document.getElementById('email').value.trim(),
            telefono: document.getElementById('telefono').value.trim(),
            empresa: document.getElementById('empresa').value.trim(),
            asunto: document.getElementById('asunto').value.trim(),
            servicio: document.getElementById('servicio').value,
            mensaje: document.getElementById('mensaje').value.trim()
        });

        // Mensaje de éxito y reset
        alert('¡Gracias por tu mensaje! Pronto nos pondremos en contacto.');
        contactForm.reset();
        contactForm.classList.remove('was-validated');
    });
}


