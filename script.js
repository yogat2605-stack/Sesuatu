function openCard() {
    const music = document.getElementById('bgMusic');
    
    // Play music langsung saat klik
    music.play().catch(() => console.log("User must interact first"));

    // Transisi overlay
    document.getElementById('overlay').style.opacity = '0';
    document.getElementById('overlay').style.pointerEvents = 'none';

    setTimeout(() => {
        document.getElementById('mainCard').classList.add('main-show');
        triggerConfetti();
    }, 500);
}

function nextSlide() {
    document.getElementById('slide1').classList.replace('active-slide', 'slide-out-left');
    document.getElementById('slide2').classList.replace('hidden-slide', 'active-slide');
    
    // Efek kembang api kecil saat buka QRIS
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
}

function prevSlide() {
    document.getElementById('slide2').classList.replace('active-slide', 'hidden-slide');
    document.getElementById('slide1').classList.replace('slide-out-left', 'active-slide');
}

function toggleMusic() {
    const m = document.getElementById('bgMusic');
    const b = document.getElementById('musicBtn');
    if (m.paused) { m.play(); b.innerText = "⏸ Pause Music"; }
    else { m.pause(); b.innerText = "🎵 Play Music"; }
}

function triggerConfetti() {
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
}