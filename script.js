// ===== PARTICLES =====
function createParticles() {
    const container = document.getElementById('particles');
    const colors = ['#ffd700', '#ff6f00', '#ffc107', '#7b1fa2', '#e53935', '#2e7d32'];

    for (let i = 0; i < 40; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const size = Math.random() * 6 + 2;
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${Math.random() * 100}%;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            animation-duration: ${Math.random() * 8 + 6}s;
            animation-delay: ${Math.random() * 5}s;
            box-shadow: 0 0 ${size * 2}px ${colors[Math.floor(Math.random() * colors.length)]};
        `;
        container.appendChild(particle);
    }
}

// ===== GIFT BOX INTERACTION =====
const giftBox = document.getElementById('giftBox');
const giftWrapper = document.getElementById('giftWrapper');
const giftStage = document.getElementById('giftStage');
const celebrationStage = document.getElementById('celebrationStage');
const replayBtn = document.getElementById('replayBtn');

let isOpened = false;

giftWrapper.addEventListener('click', () => {
    if (isOpened) return;
    isOpened = true;

    // Open the lid
    giftBox.classList.add('opened');

    // Stop floating animation
    giftWrapper.style.animation = 'none';

    // Transition to celebration after lid opens
    setTimeout(() => {
        giftStage.classList.add('fade-out');
    }, 800);

    setTimeout(() => {
        giftStage.style.display = 'none';
        celebrationStage.classList.remove('hidden');
        launchCelebration();
    }, 1500);
});

// ===== REPLAY =====
replayBtn.addEventListener('click', () => {
    // Reset everything
    celebrationStage.classList.add('hidden');
    giftStage.style.display = '';
    giftStage.classList.remove('fade-out');
    giftBox.classList.remove('opened');
    giftWrapper.style.animation = '';
    isOpened = false;

    // Clear confetti & fireworks
    document.getElementById('confettiContainer').innerHTML = '';
    document.getElementById('fireworksCanvas').innerHTML = '';
});

// ===== CONFETTI =====
function launchConfetti() {
    const container = document.getElementById('confettiContainer');
    const colors = [
        '#ffd700', '#ff6f00', '#ffc107', '#7b1fa2',
        '#e53935', '#2e7d32', '#fff', '#ff4081',
        '#00e5ff', '#76ff03'
    ];
    const shapes = ['square', 'circle'];

    for (let i = 0; i < 120; i++) {
        setTimeout(() => {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            const color = colors[Math.floor(Math.random() * colors.length)];
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            const size = Math.random() * 10 + 6;

            piece.style.cssText = `
                left: ${Math.random() * 100}%;
                width: ${size}px;
                height: ${shape === 'circle' ? size : size * 1.5}px;
                background: ${color};
                border-radius: ${shape === 'circle' ? '50%' : '2px'};
                animation-duration: ${Math.random() * 2 + 2}s;
                animation-delay: ${Math.random() * 0.5}s;
                box-shadow: 0 0 4px ${color};
            `;

            container.appendChild(piece);

            // Clean up after animation
            setTimeout(() => piece.remove(), 4500);
        }, i * 30);
    }
}

// ===== FIREWORKS =====
function launchFirework(x, y) {
    const canvas = document.getElementById('fireworksCanvas');
    const colors = ['#ffd700', '#ff6f00', '#e53935', '#7b1fa2', '#00e5ff', '#76ff03', '#ff4081'];
    const numDots = 30;

    for (let i = 0; i < numDots; i++) {
        const dot = document.createElement('div');
        dot.className = 'firework-dot';
        const angle = (Math.PI * 2 * i) / numDots;
        const distance = Math.random() * 120 + 60;
        const color = colors[Math.floor(Math.random() * colors.length)];

        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;

        dot.style.cssText = `
            left: ${x}px;
            top: ${y}px;
            background: ${color};
            box-shadow: 0 0 8px ${color}, 0 0 15px ${color};
            animation-name: fireworkBurst;
        `;

        // Override the animation with custom end position
        dot.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0.3)`, opacity: 0 }
        ], {
            duration: 1200 + Math.random() * 500,
            easing: 'cubic-bezier(0, 0.9, 0.3, 1)',
            fill: 'forwards'
        });

        canvas.appendChild(dot);
        setTimeout(() => dot.remove(), 2000);
    }
}

function launchFireworks() {
    const w = window.innerWidth;
    const h = window.innerHeight;

    // Initial burst
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            launchFirework(
                Math.random() * w * 0.8 + w * 0.1,
                Math.random() * h * 0.5 + h * 0.1
            );
        }, i * 400);
    }

    // Continued bursts
    let count = 0;
    const interval = setInterval(() => {
        launchFirework(
            Math.random() * w * 0.8 + w * 0.1,
            Math.random() * h * 0.5 + h * 0.1
        );
        count++;
        if (count > 10) clearInterval(interval);
    }, 800);
}

// ===== CELEBRATION LAUNCHER =====
function launchCelebration() {
    launchConfetti();
    launchFireworks();

    // Add leaf stagger animation
    document.querySelectorAll('.mango-leaves-top span, .mango-leaves-bottom span').forEach((leaf, i) => {
        leaf.style.animationDelay = `${i * 0.1}s`;
    });
}

// ===== INIT =====
createParticles();
