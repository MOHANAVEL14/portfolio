document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Mobile Navigation & Drawer Toggle
       ========================================================================== */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const header = document.querySelector('.header');

    const toggleMenu = () => {
        mobileMenuBtn.classList.toggle('open');
        mobileNavDrawer.classList.toggle('open');
        document.body.classList.toggle('overflow-hidden');
    };

    mobileMenuBtn.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileNavDrawer.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    /* Sticky Navbar Scroll Effect */
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       2. Scroll Progress Indicator & Back to Top Button
       ========================================================================== */
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (totalHeight > 0) {
            const progress = (window.pageYOffset / totalHeight) * 100;
            scrollProgress.style.width = `${progress}%`;
        }

        // Show back to top button
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ==========================================================================
       3. Typewriter Typing Effect
       ========================================================================== */
    const typingText = document.querySelector('.typing-text');
    const roles = [
        'Problem Solver',
        'Data Structures Enthusiast',
        'Web Developer',
        'Java Developer'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const typeEffect = () => {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            // Delete characters
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            // Add characters
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Normal typing speed
        }

        // Handle word completions and delay timers
        if (!isDeleting && charIndex === currentRole.length) {
            // Pause at full word
            isDeleting = true;
            typingSpeed = 2000; // Pause duration
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Small break before typing next word
        }

        setTimeout(typeEffect, typingSpeed);
    };

    if (typingText) {
        setTimeout(typeEffect, 1000);
    }

    /* ==========================================================================
       4. Active Nav Link Tracking (Intersection Observer)
       ========================================================================== */
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const activeNavObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        rootMargin: '-30% 0px -60% 0px' // Trigger active when section occupies middle viewport
    });

    sections.forEach(section => {
        activeNavObserver.observe(section);
    });

    /* ==========================================================================
       5. Scroll Reveal System (Fade-ins)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal-fade');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve once revealed to keep layout simple and performant
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* ==========================================================================
       6. Stats Counting Animation
       ========================================================================== */
    const statsSection = document.querySelector('.about-stats-container');
    const statNumbers = document.querySelectorAll('.stat-number');
    const statPercent = document.querySelector('.stat-number-percent');
    let statsAnimated = false;

    const animateStats = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            let count = 0;
            const duration = 1500; // 1.5 seconds
            const stepTime = Math.max(Math.floor(duration / target), 15);
            
            const timer = setInterval(() => {
                count += Math.ceil(target / 100);
                if (count >= target) {
                    stat.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    stat.textContent = count;
                }
            }, stepTime);
        });

        if (statPercent) {
            const target = parseInt(statPercent.getAttribute('data-target'));
            let count = 0;
            const duration = 1500;
            const stepTime = Math.max(Math.floor(duration / target), 15);

            const timer = setInterval(() => {
                count += 2;
                if (count >= target) {
                    statPercent.textContent = target;
                    clearInterval(timer);
                } else {
                    statPercent.textContent = count;
                }
            }, stepTime);
        }
    };

    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !statsAnimated) {
                    animateStats();
                    statsAnimated = true;
                    statsObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2
        });

        statsObserver.observe(statsSection);
    }

    /* ==========================================================================
       7. Skill Progress Bars Filling
       ========================================================================== */
    const skillsSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    let skillsAnimated = false;

    const animateSkills = () => {
        skillBars.forEach(bar => {
            const percent = bar.style.getPropertyValue('--percent');
            bar.style.width = percent;
        });
    };

    if (skillsSection) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !skillsAnimated) {
                    animateSkills();
                    skillsAnimated = true;
                    skillsObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15
        });

        skillsObserver.observe(skillsSection);
    }

    /* ==========================================================================
       8. Contact Form Handling
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnHtml = submitBtn.innerHTML;
            
            // Disable button during processing
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';
            
            // Collect form data
            const formData = new FormData(contactForm);
            
            try {
                // Send data to Web3Forms
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });
                
                const result = await response.json();
                
                if (result.success) {
                    submitBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Message Sent!';
                    submitBtn.style.background = 'linear-gradient(135deg, #10B981 0%, #059669 100%)'; // Green success glow
                    submitBtn.style.boxShadow = '0 0 20px rgba(16, 185, 129, 0.45)';
                    
                    // Clear the form fields
                    contactForm.reset();
                } else {
                    submitBtn.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> Failed to Send';
                    submitBtn.style.background = 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)'; // Red error glow
                }
            } catch (error) {
                submitBtn.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> Error occurred';
                submitBtn.style.background = 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)'; 
            }
            
            // Reset form button after some time
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;
                submitBtn.style.background = '';
                submitBtn.style.boxShadow = '';
            }, 4000);
        });
    }

});
