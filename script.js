function setVibe(vibeName) {
    document.body.setAttribute('data-vibe', vibeName);

    // Smooth transition effect for background
    document.body.style.opacity = '0.8';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 50);

    // Save preference to localStorage
    localStorage.setItem('preferredVibe', vibeName);
}

// Load preferred vibe on startup
window.onload = () => {
    const savedVibe = localStorage.getItem('preferredVibe');
    if (savedVibe) {
        setVibe(savedVibe);
    }
};

// Add subtle hover tracking for the card
const card = document.querySelector('.profile-card');
document.addEventListener('mousemove', (e) => {
    if (!card) return;

    const { clientX, clientY } = e;
    const { left, top, width, height } = card.getBoundingClientRect();

    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;

    const tiltX = y * 4; // Max 4 degrees tilt (Subtle)
    const tiltY = -x * 4;

    card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-5px)`;
});

document.addEventListener('mouseleave', () => {
    if (card) {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
    }
});
