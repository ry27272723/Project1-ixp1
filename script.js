// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    // Animate hamburger menu
    const spans = menuToggle.querySelectorAll('span');
    spans[0].style.transform = navLinks.classList.contains('active')
        ? 'rotate(45deg) translateY(10px)'
        : 'none';
    spans[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navLinks.classList.contains('active')
        ? 'rotate(-45deg) translateY(-10px)'
        : 'none';
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Speed Meter Animation
const speedIndicator = document.querySelector('.speed-indicator');
const speedText = document.querySelector('.speed-text');
const readyBtn = document.getElementById('readyBtn');

let currentSpeed = 0;
let targetSpeed = 0;
let animating = false;

function animateSpeedMeter() {
    if (!animating) return;

    if (currentSpeed < targetSpeed) {
        currentSpeed += 2;
        if (currentSpeed > targetSpeed) currentSpeed = targetSpeed;
    } else if (currentSpeed > targetSpeed) {
        currentSpeed -= 2;
        if (currentSpeed < targetSpeed) currentSpeed = targetSpeed;
    }

    const rotation = (currentSpeed / 350) * 270 - 135; // -135deg to 135deg
    speedIndicator.style.transform = `rotate(${rotation}deg)`;
    speedText.textContent = `${currentSpeed} KM/H`;

    if (currentSpeed !== targetSpeed || animating) {
        requestAnimationFrame(animateSpeedMeter);
    }
}

readyBtn.addEventListener('click', () => {
    if (!animating) {
        animating = true;
        targetSpeed = 328; // Max speed
        animateSpeedMeter();

        // Reset after animation
        setTimeout(() => {
            targetSpeed = 0;
            setTimeout(() => {
                animating = false;
            }, 3000);
        }, 3000);
    }
});

// Counter Animation for Stats
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
}

// Intersection Observer for Stats Animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                if (stat.textContent === '0') {
                    animateCounter(stat);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5
});

const aboutSection = document.querySelector('.about');
if (aboutSection) {
    statsObserver.observe(aboutSection);
}

// Parallax Effect on Hero Decorations
document.addEventListener('mousemove', (e) => {
    const circles = document.querySelectorAll('.circle-decoration');
    const squares = document.querySelectorAll('.square-decoration');

    const moveX = (e.clientX / window.innerWidth - 0.5) * 20;
    const moveY = (e.clientY / window.innerHeight - 0.5) * 20;

    circles.forEach((circle, index) => {
        const speed = (index + 1) * 0.5;
        circle.style.transform = `translate(${moveX * speed}px, ${moveY * speed}px)`;
    });

    squares.forEach((square, index) => {
        const speed = (index + 1) * 0.5;
        square.style.transform = `translate(${-moveX * speed}px, ${-moveY * speed}px)`;
    });
});

// Scroll Animation for Elements
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

// Apply scroll animation to sections
const animatedElements = document.querySelectorAll('.performance-card, .gallery-item, .about-content');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    scrollObserver.observe(el);
});

// Navbar Background on Scroll
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(255, 0, 128, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// Contact Form Handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;

        // Simple validation
        if (name && email && message) {
            // Show success message
            const submitBtn = contactForm.querySelector('.submit-button');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>MESSAGE SENT!</span>';
            submitBtn.style.background = 'var(--primary-color)';
            submitBtn.style.borderColor = 'var(--primary-color)';

            // Reset form
            contactForm.reset();

            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = 'transparent';
                submitBtn.style.borderColor = 'var(--primary-color)';
            }, 3000);
        }
    });
}

// Glitch Effect on Hero Title
const glitchText = document.querySelector('.glitch');
if (glitchText) {
    setInterval(() => {
        if (Math.random() > 0.95) {
            glitchText.style.transform = `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`;

            setTimeout(() => {
                glitchText.style.transform = 'translate(0, 0)';
            }, 50);
        }
    }, 100);
}

// Auto-start speed meter animation on page load
window.addEventListener('load', () => {
    setTimeout(() => {
        if (!animating) {
            animating = true;
            targetSpeed = 180;
            animateSpeedMeter();

            setTimeout(() => {
                targetSpeed = 0;
                setTimeout(() => {
                    animating = false;
                }, 2000);
            }, 2000);
        }
    }, 1000);
});

// Performance Card Hover Effect
const performanceCards = document.querySelectorAll('.performance-card');
performanceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        const icon = card.querySelector('.card-icon');
        icon.style.transform = 'scale(1.2) rotate(360deg)';
        icon.style.transition = 'transform 0.5s ease';
    });

    card.addEventListener('mouseleave', () => {
        const icon = card.querySelector('.card-icon');
        icon.style.transform = 'scale(1) rotate(0deg)';
    });
});

// Gallery Item Click Effect
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        // Create a flash effect
        item.style.filter = 'brightness(1.5)';
        setTimeout(() => {
            item.style.filter = 'brightness(1)';
        }, 200);
    });
});

// Typing Effect for Subtitle
const subtitle = document.querySelector('.subtitle');
if (subtitle) {
    const text = subtitle.textContent;
    subtitle.textContent = '';
    let charIndex = 0;

    function typeWriter() {
        if (charIndex < text.length) {
            subtitle.textContent += text.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 50);
        }
    }

    setTimeout(typeWriter, 500);
}

// Random Racing Lines Animation
setInterval(() => {
    const racingLines = document.querySelectorAll('.racing-line');
    racingLines.forEach(line => {
        if (Math.random() > 0.7) {
            line.style.opacity = Math.random() * 0.5 + 0.3;
        }
    });
}, 1000);

// Prevent right-click context menu on decorative elements (optional)
document.querySelectorAll('.circle-decoration, .square-decoration').forEach(el => {
    el.addEventListener('contextmenu', (e) => e.preventDefault());
});

// Add cursor trail effect
let trails = [];
const maxTrails = 20;

document.addEventListener('mousemove', (e) => {
    if (trails.length >= maxTrails) {
        const oldTrail = trails.shift();
        if (oldTrail && oldTrail.parentNode) {
            oldTrail.parentNode.removeChild(oldTrail);
        }
    }

    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.style.cssText = `
        position: fixed;
        width: 4px;
        height: 4px;
        background: var(--primary-color);
        border-radius: 50%;
        pointer-events: none;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        opacity: 0.6;
        z-index: 9999;
        animation: trailFade 0.5s ease-out forwards;
    `;

    document.body.appendChild(trail);
    trails.push(trail);
});

// Add trail fade animation
const style = document.createElement('style');
style.textContent = `
    @keyframes trailFade {
        to {
            opacity: 0;
            transform: scale(0);
        }
    }
`;
document.head.appendChild(style);

console.log('🏁 Alicia Jia Racing Website - Ready to Race! 🏁');
