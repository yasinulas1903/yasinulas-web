// Tailwind Configuration for the CDN version
if (window.tailwind) {
    tailwind.config = {
        theme: {
            extend: {
                colors: {
                    brand: '#3b82f6',
                    dark: '#0a0a0a',
                },
                fontFamily: {
                    sans: ['Inter', 'sans-serif'],
                },
            }
        }
    }
}

// Main logic once DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    // 1. Dynamic Year Update
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.innerText = new Date().getFullYear();
    }

    // 2. Scroll Reveal Animation Logic
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    // 3. Horizontal Scroll Progress Tracker
    const progressBar = document.getElementById("progress-bar");
    
    window.addEventListener("scroll", () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        if (progressBar) {
            progressBar.style.width = scrolled + "%";
        }
    });

    // 4. Subtle Parallax effect on Hero Section
    const heroText = document.querySelector('#about h1');
    window.addEventListener('mousemove', (e) => {
        if (heroText) {
            const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
            const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
            heroText.style.transform = `translate(${moveX}px, ${moveY}px)`;
        }
    });
});
