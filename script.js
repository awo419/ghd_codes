
document.addEventListener('DOMContentLoaded', () => {
    // --- CORE FUNCTIONALITY ---

    // Dynamic Year in Footer
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileBtn.textContent = '☰';
            });
        });
    }

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Typing Effect
    const typingElement = document.querySelector('.typing-text');
    const words = ["Digital Experiences.", "Robust APIs.", "Modern UIs.", "Scalable Systems.", "GHDCODES."];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        if (!typingElement) return;

        const currentWord = words[wordIndex];

        if (isDeleting) {
            typingElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typingElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Pause before next word
        }

        setTimeout(type, typeSpeed);
    }

    if (typingElement) {
        // Add cursor
        const cursor = document.createElement('span');
        cursor.className = 'typing-cursor';
        if (typingElement.parentNode) {
            typingElement.parentNode.insertBefore(cursor, typingElement.nextSibling);
        }
        type();
    }

    // 3D Tilt Effect for Cards
    document.addEventListener('mousemove', (e) => {
        document.querySelectorAll('.card[data-tilt]').forEach(card => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -10; // Max tilt deg
                const rotateY = ((x - centerX) / centerX) * 10;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
            } else {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            }
        });
    });

    // Reset tilt on mouse leave
    document.querySelectorAll('.card[data-tilt]').forEach(card => {
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });

    // Intersection Observer for Fade-in Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation class to sections and cards
    document.querySelectorAll('section, .card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // Add visible class styles dynamically for simplicity
    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    /* --- NEW FEATURES --- */

    // 1. Scroll Progress Bar
    const scrollProgress = document.getElementById('scrollProgressBar');

    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (scrollTop / scrollHeight) * 100;

        if (scrollProgress) {
            scrollProgress.style.width = scrolled + '%';
        }

        // Handle Back to Top and Active Nav
        handleScrollUpdates();
    });

    // 2. Back to Top Button
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 3. Active Navigation Highlighting
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    function handleScrollUpdates() {
        const scrollY = window.scrollY;

        // Back to Top Visibility
        if (backToTopBtn) {
            if (scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }

        // Active Nav Link
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // Offset for header height (approx 150px safety margin)
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').includes(current)) {
                item.classList.add('active');
            }
        });
    }

    // 4. Contact Form Handling (Simulation)
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simulate sending
            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;

            btn.textContent = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = 'Message Sent!';
                btn.style.backgroundColor = '#00D2D3';

                if (formMessage) {
                    formMessage.textContent = "Thanks for reaching out! I'll get back to you soon.";
                    formMessage.className = 'form-message success';
                }

                contactForm.reset();

                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.disabled = false;
                    btn.style.backgroundColor = '';
                    if (formMessage) {
                        formMessage.textContent = '';
                        formMessage.className = 'form-message';
                    }
                }, 5000);
            }, 1500);
        });
    }

    // 5. Staggered Animations for Grids
    // Add staggered delays to grid children
    document.querySelectorAll('.grid').forEach(grid => {
        const children = grid.children;
        Array.from(children).forEach((child, index) => {
            // Add delay class based on index (modulo 4 to reset every row roughly)
            const delay = (index % 4) * 100;
            child.style.transitionDelay = `${delay}ms`;
        });
    });

    // 6. Resume Download Handing
    const resumeBtn = document.getElementById('resumeBtn');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', () => {
            // Simulate download or link to actual file
            const link = document.createElement('a');
            link.href = '#'; // Replace with actual resume file path
            link.download = 'GHDCODES_Resume.pdf';
            alert('Resume download started! (Demo)');
        });
    }

    // 7. Theme Switcher Logic
    const themeSwitcher = document.querySelector('.theme-switcher');
    const themeToggleBtn = document.querySelector('.theme-toggle-btn');
    const colorBtns = document.querySelectorAll('.color-btn');
    const root = document.documentElement;

    if (themeSwitcher && themeToggleBtn) {
        themeToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent document click from immediately closing it
            themeSwitcher.classList.toggle('open');
        });

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (themeSwitcher.classList.contains('open') && !themeSwitcher.contains(e.target)) {
                themeSwitcher.classList.remove('open');
            }
        });

        // Color Selection
        colorBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const color = btn.getAttribute('data-color');
                root.style.setProperty('--primary-accent', color);
                localStorage.setItem('theme-color', color);
            });
        });

        // Load saved preference
        const savedColor = localStorage.getItem('theme-color');
        if (savedColor) {
            root.style.setProperty('--primary-accent', savedColor);
        }
    }

    // 8. Image Modal Logic
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById("modalImage");
    const captionText = document.getElementById("caption");
    const projectImages = document.querySelectorAll('.project-image');
    const closeModal = document.querySelector('.close-modal');

    if (modal && modalImg && projectImages.length > 0) {
        projectImages.forEach(container => {
            container.style.cursor = 'zoom-in';
            container.addEventListener('click', (e) => {
                // Try to find the title in the parent element
                const parent = container.closest('.project-item');
                let title = "Project View";
                if (parent) {
                    const titleEl = parent.querySelector('.project-title');
                    if (titleEl) title = titleEl.textContent;
                }

                modal.style.display = "flex";

                // Get the actual image source
                const img = container.querySelector('img');
                if (img) {
                    modalImg.src = img.src;
                } else {
                    // Fallback if no image found
                    modalImg.src = "https://via.placeholder.com/1200x800.png?text=" + encodeURIComponent(title);
                }
                modalImg.alt = title;

                if (captionText) {
                    captionText.innerHTML = `<h3>${title}</h3><p>Click outside to close</p>`;
                }
            });
        });

        if (closeModal) {
            closeModal.addEventListener('click', () => {
                modal.style.display = "none";
            });
        }

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        });
    }
});