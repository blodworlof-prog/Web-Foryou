document.addEventListener('DOMContentLoaded', () => {
    const envelope = document.getElementById('envelope');
    const timeCounter = document.getElementById('time-counter');
    let isOpened = false;

    // FECHA REAL: 10 OCTUBRE 2024
    const START_DATE = new Date(2024, 9, 10, 0, 0, 0);

    envelope.addEventListener('click', () => {
        if (!isOpened) {
            // ABRIR
            envelope.classList.add('open');
            envelope.style.cursor = 'pointer'; // Mantenemos el cursor como puntero para indicar que es interactivo
            isOpened = true;
        } else {
            // CERRAR
            envelope.classList.remove('open');
            envelope.style.cursor = 'pointer';
            isOpened = false;
        }
    });

    /* ---- CONTADOR DE TIEMPO ---- */
    function updateCounter() {
        const now = new Date();
        const diff = now - START_DATE;

        if (diff < 0) {
            timeCounter.textContent = "Esperando el día en que te conocí...";
            return;
        }

        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        const secDisplay = seconds % 60;
        const minDisplay = minutes % 60;
        const hourDisplay = hours % 24;

        const format = n => String(n).padStart(2, '0');

        timeCounter.innerHTML = `
            El cariño por ti comenzó hace:<br>
            <span style="color:#d40022;">${days} días</span>, 
            <span style="color:#d40022;">${format(hourDisplay)} horas</span>, 
            <span style="color:#d40022;">${format(minDisplay)} minutos</span>, 
            <span style="color:#d40022;">${format(secDisplay)} segundos</span>
        `;
    }

    updateCounter();
    setInterval(updateCounter, 1000);
    

    /* ---- MUCHOS CORAZONES FLOTANTES ---- */
    const heartsContainer = document.querySelector(".hearts");

    function createHeart() {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.textContent = "❤️";

        heart.style.left = Math.random() * 100 + "vw";

        const size = Math.random() * 20 + 10;
        heart.style.fontSize = size + "px";

        heart.style.opacity = Math.random() * 0.4 + 0.6;

        heart.style.animationDuration = (Math.random() * 3 + 4) + "s";

        heartsContainer.appendChild(heart);

        setTimeout(() => heart.remove(), 7000);
    }

    setInterval(createHeart, 250);
});
