// Función para mostrar el mensaje secreto al hacer clic en el botón
function mostrarMensaje() {
    const mensajeDiv = document.getElementById('mensaje-secreto');
    // Si está oculto, lo muestra con un efecto de fade
    if (mensajeDiv.style.display === 'none') {
        mensajeDiv.style.opacity = 0; // Para el efecto fade-in
        mensajeDiv.style.display = 'block';
        setTimeout(() => {
            mensajeDiv.style.transition = 'opacity 1s ease-in-out';
            mensajeDiv.style.opacity = 1;
        }, 10);
    }
}

// Generador de Corazones Flotantes
const heartContainer = document.querySelector('.heart-container');
const heartsCount = 30; // La cantidad de corazones que deseas

function createHeart() {
    const heart = document.createElement('i');
    heart.classList.add('fas', 'fa-heart', 'heart'); // Usamos el icono de Font Awesome
    
    // Posición inicial aleatoria en el eje X
    heart.style.left = Math.random() * 100 + 'vw';
    
    // Tamaño aleatorio
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';

    // Duración de la animación aleatoria
    heart.style.animationDuration = Math.random() * 10 + 5 + 's'; 

    // Retraso de la animación para que aparezcan escalonadamente
    heart.style.animationDelay = Math.random() * 5 + 's'; 

    heartContainer.appendChild(heart);

    // Opcional: Eliminar el corazón después de su animación para no sobrecargar el DOM
    setTimeout(() => {
        heart.remove();
    }, 15000); // 15s es la duración máxima de la animación
}

// Crea corazones de forma continua
for (let i = 0; i < heartsCount; i++) {
    setTimeout(createHeart, i * 500); // Crea un nuevo corazón cada 0.5 segundos al inicio
}
// Puedes añadir un intervalo para que siga generando más si quieres un flujo constante
// setInterval(createHeart, 2000);