document.addEventListener('DOMContentLoaded', () => {
    // ── Scroll Reveal Logic ────────────────────────────────
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Unobserve after reveal
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ── Scroll Progress & Navbar Transition ────────────────
    const progressBar = document.getElementById('progress-bar');
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollFraction = scrollTop / scrollHeight;

        // Update progress bar
        if (progressBar) {
            progressBar.style.width = `${scrollFraction * 100}%`;
        }

        // Toggle navbar scrolled state
        if (scrollTop > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, { passive: true });

    // ── Handle Curtain Removal (Optional cleanup) ──────────
    const curtain = document.getElementById('curtain');
    if (curtain) {
        // The animation in CSS takes 1.4s + 0.3s delay
        setTimeout(() => {
            curtain.style.display = 'none';
        }, 2000);
    }

    // ── Smooth scroll for anchor links ─────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
