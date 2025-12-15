function togglePassword(id) {
    const input = document.getElementById(id);
    const container = input.parentElement.querySelector('.toggle-password');
    const openEye = container.querySelector('.open');
    const closedEye = container.querySelector('.closed');

    if (input.type === "password") {
        input.type = "text";
        openEye.style.opacity = "0";
        closedEye.style.opacity = "1";
    } else {
        input.type = "password";
        openEye.style.opacity = "1";
        closedEye.style.opacity = "0";
    }
}

function login() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!email || !password) {
        alert('Por favor, completa todos los campos');
        return;
    }

    // Enviar datos al backend PHP (MySQL)
    fetch('api/login.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: email, password: password })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Error en la conexión con el servidor');
        }
        return response.json();
    })
    .then(data => {
        if (data.success) {
            // Guardar usuario en sesión
            localStorage.setItem('currentUser', JSON.stringify(data.user));
            alert('¡Bienvenido de vuelta!');
            location.href = 'index.html';
        } else {
            alert(data.message || 'Correo o contraseña incorrectos');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error de conexión con el servidor. Verifica que XAMPP esté encendido.');
    });
}