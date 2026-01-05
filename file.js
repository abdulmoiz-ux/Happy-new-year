// Particles & Fireworks
function createParticle(x, y, vx, vy, color) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed'; particle.style.left = x + 'px'; particle.style.top = y + 'px';
    particle.style.width = '4px'; particle.style.height = '4px'; particle.style.background = color;
    particle.style.borderRadius = '50%'; particle.style.pointerEvents = 'none'; particle.style.zIndex = '10';
    document.querySelector('.fireworks').appendChild(particle);
    
    let vx2 = vx, vy2 = vy;
    const anim = () => {
        vx2 *= 0.98; vy2 *= 0.98;
        x += vx2; y += vy2;
        particle.style.left = x + 'px'; particle.style.top = y + 'px';
        particle.style.opacity = particle.style.opacity - 0.02 || 1;
        if (parseFloat(particle.style.opacity) > 0) requestAnimationFrame(anim);
        else particle.remove();
    };
    anim();
}

// Celebrate function
function celebrate() {
    for (let i = 0; i < 50; i++) {
        const angle = (Math.PI * 2 * i) / 50;
        const vx = Math.cos(angle) * 10; const vy = Math.sin(angle) * 10;
        createParticle(innerWidth/2, innerHeight/2, vx, vy, `hsl(${Math.random()*60 + 50}, 100%, 50%)`);
    }
    confetti();
}

// Simple confetti
function confetti() {
    for (let i = 0; i < 100; i++) {
        createParticle(Math.random()*innerWidth, innerHeight, (Math.random()-0.5)*10, -Math.random()*10 - 5, `hsl(${Math.random()*360}, 100%, 50%)`);
    }
}

// Countdown
function updateCountdown() {
    const now = new Date();
    const nextYear = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
    const diff = nextYear - now;
    const days = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
    const minutes = Math.floor((diff % (1000*60*60)) / (1000*60));
    const seconds = Math.floor((diff % (1000*60)) / 1000);
    document.getElementById('time').textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}
setInterval(updateCountdown, 1000); updateCountdown();

// Share functions
function shareWhatsApp() {
    window.open(`https://wa.me/?text=🎉 Happy New Year Maham! Check this out: ${window.location.href}`);
}
function shareFacebook() {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`);
}

// Auto celebrate on load
window.onload = () => { setTimeout(celebrate, 1000); };
