document.addEventListener('DOMContentLoaded', () => {

    // --- LOGIC 1: MOBILE HAMBURGER MENU ---
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('open');
        
        // Toggle look of hamburger bars
        const bars = hamburger.querySelectorAll('.bar');
        if(hamburger.classList.contains('active')) {
            bars[0].style.transform = 'rotate(-45deg) translate(-6px, 6px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(45deg) translate(-6px, -6px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });

    // Close menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('open');
            hamburger.querySelectorAll('.bar').forEach(bar => bar.style.transform = 'none');
            hamburger.querySelectorAll('.bar')[1].style.opacity = '1';
        });
    });


    // --- LOGIC 2: ACTIVE LINK ON SCROLL ---
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            
            if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector('.nav-menu a[href*=' + sectionId + ']')?.classList.add('active');
            } else {
                document.querySelector('.nav-menu a[href*=' + sectionId + ']')?.classList.remove('active');
            }
        });
    });


    // --- LOGIC 3: SCROLL REVEAL ANIMATION (Intersection Observer) ---
    const revealItems = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Trigger animation once
            }
        });
    }, { threshold: 0.15 });

    revealItems.forEach(item => revealObserver.observe(item));


    // --- LOGIC 4: ANIMATED COUNTERS ---
    const counters = document.querySelectorAll('.counter');
    const countObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000; // 2 seconds total animation time
                const stepTime = Math.max(Math.floor(duration / target), 15);
                let startTime = null;

                const animateCount = (timestamp) => {
                    if (!startTime) startTime = timestamp;
                    const progress = timestamp - startTime;
                    const currentCount = Math.min(Math.floor((progress / duration) * target), target);
                    
                    // Format output (add commas or plus symbols)
                    if(target >= 1000) {
                        counter.innerText = (currentCount / 1000).toFixed(1).replace('.0', '') + 'k+';
                    } else {
                        counter.innerText = currentCount + '+';
                    }

                    if (currentCount < target) {
                        requestAnimationFrame(animateCount);
                    }
                };
                
                requestAnimationFrame(animateCount);
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => countObserver.observe(counter));


    // --- LOGIC 5: TESTIMONIAL CAROUSEL SLIDER ---
    const track = document.getElementById('carouselTrack');
    const slides = Array.from(track.children);
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    let currentIndex = 0;

    const updateSlidePosition = () => {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
    };

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex === slides.length - 1) ? 0 : currentIndex + 1;
        updateSlidePosition();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex === 0) ? slides.length - 1 : currentIndex - 1;
        updateSlidePosition();
    });

    // Auto loop slide entry every 8 seconds
    setInterval(() => {
        currentIndex = (currentIndex === slides.length - 1) ? 0 : currentIndex + 1;
        updateSlidePosition();
    }, 8000);


    // --- LOGIC 6: DYNAMIC PRICING TOGGLE ---
    const billingToggle = document.getElementById('billingToggle');
    const priceElements = document.querySelectorAll('.price-val');

    billingToggle.addEventListener('change', () => {
        priceElements.forEach(price => {
            if(billingToggle.checked) {
                // Annual setting
                price.innerText = price.getAttribute('data-annual');
                price.nextElementSibling.innerText = '/yr';
            } else {
                // Monthly setting
                price.innerText = price.getAttribute('data-monthly');
                price.nextElementSibling.innerText = '/mo';
            }
        });
    });


    // --- LOGIC 7: CONTACT FORM VALIDATION ---
    const contactForm = document.getElementById('contactForm');
    const successBanner = document.getElementById('successBanner');

    // Realtime inline validator hooks
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if(input.checkValidity()) {
                input.parentElement.classList.remove('invalid');
            }
        });
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isFormValid = true;

        // Custom validation check runs
        const name = document.getElementById('name');
        if(name.value.trim().length < 3) {
            name.parentElement.classList.add('invalid');
            isFormValid = false;
        } else {
            name.parentElement.classList.remove('invalid');
        }

        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email.value.trim())) {
            email.parentElement.classList.add('invalid');
            isFormValid = false;
        } else {
            email.parentElement.classList.remove('invalid');
        }

        const message = document.getElementById('message');
        if(message.value.trim() === '') {
            message.parentElement.classList.add('invalid');
            isFormValid = false;
        } else {
            message.parentElement.classList.remove('invalid');
        }

        if(isFormValid) {
            // Display alert banner
            successBanner.style.display = 'flex';
            contactForm.reset();
            
            // Auto hide notice banner after 5 seconds
            setTimeout(() => {
                successBanner.style.display = 'none';
            }, 5000);
        }
    });
});