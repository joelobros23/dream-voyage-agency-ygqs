document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('nav-open');
            menuToggle.classList.toggle('is-active'); // For animated hamburger icon
            document.body.classList.toggle('no-scroll'); // Prevent body scroll when menu is open
        });

        // Close nav when a link is clicked (for single-page apps)
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) { // Adjust breakpoint as needed
                    mainNav.classList.remove('nav-open');
                    menuToggle.classList.remove('is-active');
                    document.body.classList.remove('no-scroll');
                }
            });
        });
    }

    // 2. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Adjust scroll position for fixed header
                const headerOffset = document.getElementById('main-header') ? document.getElementById('main-header').offsetHeight : 0;
                const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                const offsetPosition = elementPosition - headerOffset - 20; // Add some padding

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Scroll-to-reveal Animations
    const animateOnScrollElements = document.querySelectorAll('.animate-on-scroll');

    if (animateOnScrollElements.length > 0) {
        const observerOptions = {
            root: null, // viewport
            rootMargin: '0px',
            threshold: 0.1 // 10% of the item must be visible
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target); // Stop observing once revealed
                }
            });
        }, observerOptions);

        animateOnScrollElements.forEach(el => {
            observer.observe(el);
        });
    }

    // 4. Sticky Header on Scroll
    const mainHeader = document.getElementById('main-header');
    if (mainHeader) {
        const headerOffset = mainHeader.offsetTop;

        const stickyHeader = () => {
            if (window.scrollY > headerOffset) {
                mainHeader.classList.add('sticky');
            } else {
                mainHeader.classList.remove('sticky');
            }
        };

        window.addEventListener('scroll', stickyHeader);
        // Also call on load to check initial position
        stickyHeader();
    }


    // 5. Form Handling for Dream Voyage Booking
    const dreamVoyageForm = document.getElementById('dream-voyage-form');
    const formMessage = document.getElementById('form-message');

    if (dreamVoyageForm && formMessage) {
        dreamVoyageForm.addEventListener('submit', function (e) {
            e.preventDefault(); // Prevent default form submission

            formMessage.textContent = ''; // Clear previous messages
            formMessage.classList.remove('success', 'error'); // Clear previous styles

            const name = document.getElementById('dream-name').value.trim();
            const email = document.getElementById('dream-email').value.trim();
            const dreamType = document.getElementById('dream-type').value; // Assuming a select input
            const details = document.getElementById('dream-details').value.trim();
            const consent = document.getElementById('privacy-consent') ? document.getElementById('privacy-consent').checked : true; // Optional consent checkbox

            // Basic Client-side Validation
            if (!name || !email || dreamType === '' || !details) {
                formMessage.textContent = 'Please fill in all required fields.';
                formMessage.classList.add('error');
                return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                formMessage.textContent = 'Please enter a valid email address.';
                formMessage.classList.add('error');
                return;
            }

            if (!consent) {
                formMessage.textContent = 'Please agree to the privacy policy.';
                formMessage.classList.add('error');
                return;
            }

            // Simulate API call
            formMessage.textContent = 'Sending your dream request...';
            formMessage.classList.add('sending'); // Add a temporary class for styling (e.g., spinner)

            setTimeout(() => {
                // In a real application, you would send this data to a server
                // using fetch() or XMLHttpRequest.
                console.log('Dream Request Submitted:', { name, email, dreamType, details });

                const success = Math.random() > 0.1; // Simulate 90% success rate

                formMessage.classList.remove('sending'); // Remove sending state

                if (success) {
                    formMessage.textContent = 'Thank you! Your dream voyage request has been received. We will contact you shortly.';
                    formMessage.classList.add('success');
                    dreamVoyageForm.reset(); // Clear the form
                } else {
                    formMessage.textContent = 'Oops! Something went wrong. Please try again later or contact us directly.';
                    formMessage.classList.add('error');
                }
            }, 2000); // Simulate network latency
        });
    }

    // 6. Simple Hero Parallax Effect (Optional, subtle)
    const heroSection = document.getElementById('hero');
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrollPosition = window.scrollY;
            heroSection.style.backgroundPositionY = -scrollPosition * 0.3 + 'px'; // Adjust parallax speed
        });
    }

});