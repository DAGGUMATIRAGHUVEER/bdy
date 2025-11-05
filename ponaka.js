document.addEventListener('DOMContentLoaded', function() {
    const confettiContainer = document.getElementById('confetti-container');

    function createConfetti() {
        const confetti = document.createElement('div');
        const emojis = ['🎉', '🎊', '✨', '�', '🎈', '🎁', '🌟'];
        confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.fontSize = (Math.random() * 1.5 + 1) + 'em';
        confetti.style.color = ['#ff1493', '#FFD700', '#00ff80', '#ffa800', '#ff4500'][Math.floor(Math.random() * 5)];
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confettiContainer.appendChild(confetti);

        setTimeout(() => {
            if (confetti && confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 5000);
    }

    function startConfetti() {
        // Create initial burst of confetti
        for(let i = 0; i < 30; i++) {
            setTimeout(createConfetti, i * 50);
        }

        // Continue with regular intervals
        let confettiInterval = setInterval(createConfetti, 300);

        // Stop after 10 seconds
        setTimeout(() => {
            clearInterval(confettiInterval);
        }, 10000);
    }

    // Start the confetti when page loads
    startConfetti();

    // Restart confetti when clicked anywhere on the page
    document.body.addEventListener('click', startConfetti);
});
