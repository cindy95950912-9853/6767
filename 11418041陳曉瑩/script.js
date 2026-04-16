document.addEventListener("DOMContentLoaded", () => {
    // Custom Cursor tracking
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.custom-cursor-follower');

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Instant cursor update
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
    });

    // Smooth follower using requestAnimationFrame
    function animateFollower() {
        // Linear interpolation for smooth trailing
        followerX += (mouseX - followerX) * 0.15;
        followerY += (mouseY - followerY) * 0.15;

        follower.style.left = `${followerX}px`;
        follower.style.top = `${followerY}px`;

        requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Hover state for interactive elements
    const interactables = document.querySelectorAll('a, button, .tag-box, .agenda-row');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
    });

    // Parallax Effect for Background Typography
    const parallaxText = document.getElementById('parallax-text');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;

        if (parallaxText) {
            parallaxText.style.transform = `translate(-50%, calc(-50% + ${scrolled * 0.4}px))`;
        }
    });

    // Register Button Click
    const ctaBtn = document.getElementById('header-cta');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', () => {
            alert('系統被入侵：立即報名程序啟動！[ERROR: TOO MUCH AESTHETICS]');
        });
    }

    // Scroll Animations (Intersection Observer for revealing elements)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -10% 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const agendaRows = document.querySelectorAll('.agenda-row, .stat-box');
    agendaRows.forEach((el, index) => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(40px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        revealObserver.observe(el);
    });
});
