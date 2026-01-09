document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for Timeline Animation
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        observer.observe(item);
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Glitch effect enhancement (Optional: randomizing glitch timing)
    const glitchElement = document.querySelector('.glitch');
    if (glitchElement) {
        setInterval(() => {
            glitchElement.style.textShadow = `
                ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px var(--accent),
                ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px blue
            `;
            setTimeout(() => {
                glitchElement.style.textShadow = '2px 2px var(--accent)';
            }, 100);
        }, 3000);
    }
});
