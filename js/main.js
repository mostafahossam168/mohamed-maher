/* =============================================
   Header: glass effect on scroll
   ============================================= */
const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(10, 10, 10, 0.85)';
        header.style.backdropFilter = 'blur(12px)';
        header.style.WebkitBackdropFilter = 'blur(12px)';
        header.style.borderBottom = '1px solid rgba(53, 53, 52, 0.5)';
    } else {
        header.style.backgroundColor = 'transparent';
        header.style.backdropFilter = '';
        header.style.WebkitBackdropFilter = '';
        header.style.borderBottom = '';
    }
});

/* =============================================
   Mobile Menu Toggle
   ============================================= */
const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
}

/* =============================================
   On DOM Ready
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {

    /* Stats pulse on scroll into view */
    const stats = document.querySelectorAll('.stat-number');
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-pulse');
                setTimeout(() => entry.target.classList.remove('animate-pulse'), 800);
            }
        });
    }, { threshold: 0.5 });
    stats.forEach(s => statObserver.observe(s));

    /* Contact form: submit feedback */
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const original = btn.innerHTML;
            btn.innerHTML = 'Message Sent ✓';
            btn.style.backgroundColor = '#2a2a2a';
            btn.disabled = true;
            setTimeout(() => {
                btn.innerHTML = original;
                btn.style.backgroundColor = '';
                btn.disabled = false;
                form.reset();
            }, 3500);
        });
    }
});
