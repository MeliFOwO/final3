document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        let isValid = true;
        let errorMessage = '';

        if (name === '') {
            isValid = false;
            errorMessage += 'El nombre es obligatorio.\n';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            isValid = false;
            errorMessage += 'El correo electrónico es obligatorio.\n';
        } else if (!emailRegex.test(email)) {
            isValid = false;
            errorMessage += 'El formato del correo electrónico no es válido.\n';
        }

        if (message === '') {
            isValid = false;
            errorMessage += 'El mensaje es obligatorio.\n';
        }

        if (isValid) {
            alert('Mensaje enviado exitosamente. Gracias por contactarnos.');
            contactForm.reset();
        } else {
            alert('Errores en el formulario:\n' + errorMessage);
        }
    });
});
