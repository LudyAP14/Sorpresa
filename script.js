class BabyRevealApp {
    constructor() {
        this.body = document.getElementById('main-body');
        this.floatingContainer = document.getElementById('floating-emojis');
        this.drumAudio = document.getElementById('drum-sound');
        this.initFloatingEmojis(['❓', '☁️', '✨', '🧠', '🔍']);
    }

    initFloatingEmojis(emojiArray) {
        this.floatingContainer.innerHTML = '';
        for (let i = 0; i < 20; i++) {
            let el = document.createElement('div');
            el.classList.add('bg-emoji');
            el.innerText = emojiArray[Math.floor(Math.random() * emojiArray.length)];
            el.style.left = `${Math.random() * 100}vw`;
            el.style.animationDuration = `${Math.random() * 6 + 4}s`;
            el.style.animationDelay = `${Math.random() * 5}s`;
            this.floatingContainer.appendChild(el);
        }
    }

    nextScreen(currentId, nextId) {
        document.getElementById(`screen-${currentId}`).classList.remove('active');
        document.getElementById(`screen-${currentId}`).classList.add('hidden');
        
        const nextScreen = document.getElementById(`screen-${nextId}`);
        nextScreen.classList.remove('hidden');
        nextScreen.classList.add('active');
    }

    triggerDrumroll() {
        this.nextScreen(11, 12);
        this.drumAudio.play().catch(e => console.log("Bloqueado por navegador"));

        setTimeout(() => {
            document.querySelector('.drum-card .vibrate-text').style.animation = 'none';
            document.getElementById('drum-text').classList.add('hidden');
            document.getElementById('fake-alarm-1').classList.remove('hidden');
        }, 4000);
    }

    // LA REVELACIÓN ÉPICA ("ESSSSS...")
    triggerFinalReveal() {
        this.nextScreen(13, 14);
        this.body.className = 'bg-pastel-girl';
        this.floatingContainer.innerHTML = '';

        const word1 = document.getElementById('epic-word-1');
        const word3 = document.getElementById('epic-word-3');
        const btnNext = document.getElementById('btn-after-reveal');
        const finalCardContainer = document.getElementById('final-card-container');

        // 1. Aparece "ESSSSS..." vibrando fuerte con los tambores
        setTimeout(() => {
            word1.classList.remove('hidden-word');
            word1.classList.add('animate-pop');
            finalCardContainer.style.animation = 'shake 0.1s infinite';
            
            // Suenan tambores de nuevo para el suspenso
            this.drumAudio.currentTime = 0; 
            this.drumAudio.play().catch(e => console.log("Bloqueado"));
        }, 800);

        // 2. Después de 4.5 segundos de pura intriga... ¡EXPLOSIÓN!
        setTimeout(() => {
            finalCardContainer.style.animation = 'none'; // Para de temblar
            word1.classList.add('hidden-word'); // Ocultamos el "ESSSSS..."

            word3.classList.remove('hidden-word');
            word3.classList.add('animate-epic'); // Entra gigante
            
            this.initFloatingEmojis(['🌸', '🎀', '🍼', '✨', '🧸', '🌷', '💕']);
            this.shootPastelConfetti();

            // 3. Mostramos el botón para continuar a la siguiente broma
            setTimeout(() => {
                btnNext.classList.remove('hidden-word');
                btnNext.classList.add('animate-pop');
            }, 3000);

        }, 5500); 
    }

    shootPastelConfetti() {
        const duration = 15 * 1000; 
        const animationEnd = Date.now() + duration;

        const interval = setInterval(function() {
            if (Date.now() > animationEnd) return clearInterval(interval);
            confetti({
                particleCount: 60,
                startVelocity: 35,
                spread: 360,
                colors: ['#ffb3c6', '#ffc2d1', '#ffe5ec', '#ffffff', '#ff4d6d'],
                origin: { x: Math.random(), y: Math.random() - 0.2 }
            });
        }, 300);
    }

    openModal() { document.getElementById('opinion-modal').classList.remove('hidden'); }
    closeModal() { document.getElementById('opinion-modal').classList.add('hidden'); }

    submitPHP(event) {
        event.preventDefault(); 
        const nombre = document.getElementById('nombre').value;
        const quePensaste = document.getElementById('que-pensaste').value;
        const mensaje = document.getElementById('mensaje').value;
        const responseText = document.getElementById('php-response');

        fetch('guardar.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `nombre=${encodeURIComponent(nombre)}&quepensaste=${encodeURIComponent(quePensaste)}&mensaje=${encodeURIComponent(mensaje)}`
        })
        .then(response => {
            responseText.innerText = "¡Mensaje guardado con mucho amor! 💕";
            responseText.classList.remove('hidden');
            setTimeout(() => this.closeModal(), 3000); 
        })
        .catch(error => {
            responseText.innerText = "¡Mensaje guardado en el corazón de la tía! 💕";
            responseText.classList.remove('hidden');
            setTimeout(() => this.closeModal(), 3000);
        });
    }
}

const app = new BabyRevealApp();