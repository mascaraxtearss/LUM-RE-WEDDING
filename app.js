document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Navigation Scrolled State
    // ==========================================
    const navbar = document.querySelector('.navbar-container');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 2. Mobile Drawer Navigation
    // ==========================================
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const mobileDrawer = document.getElementById('mobile-nav-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const openDrawer = () => {
        mobileDrawer.classList.add('open');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    };

    const closeDrawer = () => {
        mobileDrawer.classList.remove('open');
        document.body.style.overflow = ''; // Restore background scrolling
    };

    mobileMenuToggle.addEventListener('click', openDrawer);
    mobileMenuClose.addEventListener('click', closeDrawer);

    // Close drawer when clicking any link
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeDrawer);
    });

    // ==========================================
    // 3. FAQ Accordion Toggle
    // ==========================================
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            const isActive = faqItem.classList.contains('active');

            // Collapse all other FAQ items for a neat accordion behavior
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                item.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Toggle active state for current item
            if (!isActive) {
                faqItem.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
                // Calculate real height of answer paragraph including padding
                const contentHeight = answer.scrollHeight;
                answer.style.maxHeight = contentHeight + 'px';
            }
        });
    });

    // ==========================================
    // 4. Checkout and QRIS Modal Flow
    // ==========================================
    const checkoutModal = document.getElementById('checkout-modal');
    const closeModalBtn = document.getElementById('btn-modal-close');
    const finishModalBtn = document.getElementById('btn-checkout-finish');
    const checkoutTriggers = document.querySelectorAll('.checkout-trigger-btn');
    
    // Modal steps
    const stepScan = document.getElementById('step-scan');
    const stepSuccess = document.getElementById('step-success');
    
    // Invoice details
    const summaryPackageName = document.getElementById('summary-package-name');
    const summaryPriceDisplay = document.getElementById('summary-price-display');
    const invoicePackageName = document.getElementById('invoice-package-name');
    const qrisTimer = document.getElementById('qris-timer');
    const simulateSuccessBtn = document.getElementById('btn-simulate-success');
    
    let timerInterval = null;
    let selectedPackage = "";

    // Open Modal and Start Flow
    const openCheckout = (packageName) => {
        selectedPackage = packageName;
        summaryPackageName.textContent = packageName;
        invoicePackageName.textContent = packageName;
        
        // As per academic project requirements, simulated digital price is always Rp 1,00 (One Rupiah)
        summaryPriceDisplay.textContent = 'Rp1,00';
        
        // Show scan step, hide success step
        stepScan.classList.remove('hidden');
        stepSuccess.classList.add('hidden');
        
        // Open Modal overlay
        checkoutModal.classList.add('open');
        document.body.style.overflow = 'hidden';
        
        // Start 5 minute QRIS expiry timer
        startCountdown(300); // 300 seconds = 5 minutes
    };

    const closeCheckout = () => {
        checkoutModal.classList.remove('open');
        document.body.style.overflow = '';
        clearInterval(timerInterval);
    };

    checkoutTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const packageName = trigger.getAttribute('data-package');
            openCheckout(packageName);
        });
    });

    closeModalBtn.addEventListener('click', closeCheckout);
    finishModalBtn.addEventListener('click', closeCheckout);

    // Close modal when clicking outside the card
    checkoutModal.addEventListener('click', (e) => {
        if (e.target === checkoutModal) {
            closeCheckout();
        }
    });

    // ==========================================
    // 5. QRIS Countdown Expiry Timer
    // ==========================================
    const startCountdown = (durationSeconds) => {
        clearInterval(timerInterval);
        let timeRemaining = durationSeconds;
        
        const updateTimerDisplay = () => {
            const minutes = Math.floor(timeRemaining / 60);
            const seconds = timeRemaining % 60;
            qrisTimer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        };

        updateTimerDisplay();

        timerInterval = setInterval(() => {
            timeRemaining--;
            if (timeRemaining < 0) {
                clearInterval(timerInterval);
                qrisTimer.textContent = "KADALUWARSA";
                qrisTimer.style.color = "#d13038";
                alert("Waktu transaksi simulasi Anda telah habis. Silakan pilih paket kembali untuk mengulang.");
                closeCheckout();
            } else {
                updateTimerDisplay();
            }
        }, 1000);
    };

    // ==========================================
    // 6. Simulated Payment Handler & Confetti
    // ==========================================
    simulateSuccessBtn.addEventListener('click', () => {
        // Stop timer
        clearInterval(timerInterval);
        
        // Swap steps
        stepScan.classList.add('hidden');
        stepSuccess.classList.remove('hidden');
        
        // Trigger celebration confetti
        launchConfetti();
    });

    // ==========================================
    // 7. Confetti Particle Animation
    // ==========================================
    const launchConfetti = () => {
        const container = document.getElementById('confetti-container');
        container.innerHTML = ''; // Clear old particles
        
        const colors = [
            '#c5a059', // Gold
            '#d08c82', // Blush Rose
            '#f2d5cd', // Soft Blush
            '#2a9d8f', // Forest Green
            '#e76f51', // Terracotta
            '#f4a261'  // Peach
        ];
        
        const particleCount = 100;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('confetti-particle');
            
            // Random properties
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            const randomX = Math.random() * 100; // Left offset %
            const randomScale = 0.5 + Math.random() * 1.2; // Scaling
            const randomDelay = Math.random() * 2; // Animation delay (s)
            const randomDuration = 2 + Math.random() * 2; // Fall duration (s)
            const randomRotation = Math.random() * 360; // Spawn rotation
            const randomShape = Math.random() > 0.5 ? '50%' : '0%'; // Round or Square
            
            // Apply styles
            particle.style.backgroundColor = randomColor;
            particle.style.left = `${randomX}%`;
            particle.style.transform = `scale(${randomScale}) rotate(${randomRotation}deg)`;
            particle.style.borderRadius = randomShape;
            particle.style.animationDelay = `${randomDelay}s`;
            particle.style.animationDuration = `${randomDuration}s`;
            
            container.appendChild(particle);
            
            // Remove element after fall finishes to prevent DOM bloat
            setTimeout(() => {
                particle.remove();
            }, (randomDelay + randomDuration) * 1000);
        }
    };
});
