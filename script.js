document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // If the meter is in view, animate it
                if (entry.target.classList.contains('vision-text')) {
                    const meterFill = entry.target.querySelector('.meter-fill');
                    if (meterFill) {
                        meterFill.style.width = '90%';
                    }
                }
            }
        });
    }, observerOptions);

    const scrollElements = document.querySelectorAll('[data-scroll]');
    scrollElements.forEach(el => observer.observe(el));

    // 2. Typing Effect for Subtitle
    const typingText = document.querySelector('.typing-effect');
    if (typingText) {
        const text = typingText.innerHTML;
        typingText.innerHTML = '';
        let i = 0;
        
        const type = () => {
            if (i < text.length) {
                typingText.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, 50);
            }
        };
        
        // Start typing after a small delay
        setTimeout(type, 1000);
    }

    // 3. Subtle Parallax for Hero Avatar
    const avatar = document.getElementById('siy-avatar');
    if (avatar) {
        document.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 40;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 40;
            avatar.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });
    }

    // 4. Console Log Signature
    console.log(
        "%cSIY.dev %cInitializing system...",
        "color: #D97757; font-size: 20px; font-weight: bold; font-family: 'Press Start 2P';",
        "color: #64748B; font-size: 14px;"
    );
});
