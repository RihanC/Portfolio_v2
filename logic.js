document.addEventListener('DOMContentLoaded', () => {
    /* -------- Theme Management -------- */
    const toggleBtn = document.getElementById('toggleTheme');
    const body = document.body;

    // Check for saved theme
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark');
    }

    toggleBtn.addEventListener('click', () => {
        body.classList.toggle('dark');
        const isDark = body.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

    /* -------- Scroll Reveal Animation -------- */
    const observerOptions = {
        threshold: 0.15
    };

    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // If it's the skills section, animate progress bars
                if (entry.target.id === 'about') {
                    animateSkills();
                }
            }
        });
    }, observerOptions);

    // Apply reveal classes to sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('reveal-on-scroll');
        revealOnScroll.observe(section);
    });

    function animateSkills() {
        document.querySelectorAll('.progress-fill').forEach(fill => {
            // Width is already set in HTML style attribute for modern approach
            // We just ensure the transition triggers
            fill.style.opacity = "1";
        });
    }

    /* -------- Smooth Scroll for Nav Links -------- */
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', e => {
            const href = link.getAttribute('href');
            if (href.startsWith("#")) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const elementPosition = target.offsetTop;
                    const offsetPosition = elementPosition - headerHeight;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    /* -------- Modern Form Handling -------- */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = this.querySelector('button[type="submit"]');
            const originalContent = submitBtn.innerHTML;

            // Basic validation
            const inputs = this.querySelectorAll('input, textarea');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) isValid = false;
            });

            if (!isValid) {
                showFeedback("Please fill in all fields", "error");
                return;
            }

            // Simulate sending
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending...';

            setTimeout(() => {
                showFeedback("Message sent successfully!", "success");
                this.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalContent;
            }, 1500);
        });
    }

    function showFeedback(message, type) {
        // Simple modern toast feedback
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerText = message;
        document.body.appendChild(toast);

        // Add styles dynamically for toast if not in CSS
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            padding: '1rem 2rem',
            borderRadius: '12px',
            backgroundColor: type === 'success' ? '#10b981' : '#ef4444',
            color: 'white',
            fontWeight: '600',
            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
            zIndex: 1001,
            transition: 'all 0.3s ease',
            opacity: '0',
            transform: 'translateY(1rem)'
        });

        setTimeout(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateY(0)';
        }, 10);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(1rem)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Skill Dropdowns Toggle
    document.querySelectorAll('.dropdown-header').forEach(button => {
        button.addEventListener('click', function() {
            const dropdown = this.closest('.skill-dropdown');
            
            // Close other dropdowns
            document.querySelectorAll('.skill-dropdown').forEach(item => {
                if (item !== dropdown) {
                    item.classList.remove('active');
                }
            });
            
            // Toggle current dropdown
            dropdown.classList.toggle('active');
        });
    });
});