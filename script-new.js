
/* --- NEW JS FEATURES --- */

// 7. Theme Switcher Logic
const themeSwitcher = document.querySelector('.theme-switcher');
const themeToggleBtn = document.querySelector('.theme-toggle-btn');
const colorBtns = document.querySelectorAll('.color-btn');
const root = document.documentElement;

if (themeSwitcher && themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        if (themeSwitcher.style.transform === 'translateX(0px)') {
            themeSwitcher.style.transform = 'translateX(100%)';
        } else {
            themeSwitcher.style.transform = 'translateX(0px)';
        }
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (!themeSwitcher.contains(e.target) && themeSwitcher.style.transform === 'translateX(0px)') {
            themeSwitcher.style.transform = 'translateX(100%)';
        }
    });

    // Color Selection
    colorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const color = btn.getAttribute('data-color');
            root.style.setProperty('--primary-accent', color);

            // Calculate a complementary or variation for secondary
            // for simplicity, we just use the same or a fixed variation
            // Ideally, we could use HSL to shift hue.

            // Save preference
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

if (modal && modalImg && projectImages) {
    projectImages.forEach(container => {
        container.style.cursor = 'zoom-in';
        container.addEventListener('click', () => {
            // Find image inside or use placeholder background
            const img = container.querySelector('img');
            const title = container.parentElement.querySelector('.project-title').textContent;

            modal.style.display = "flex";
            // Since we used placeholders, we might not have a real src. 
            // Let's use a placeholder url if no img tag exists
            modalImg.src = "https://via.placeholder.com/1200x800.png?text=Project+Detail+View"; // Fallback

            captionText.innerHTML = `<h3>${title}</h3><p>Click outside to close</p>`;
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
