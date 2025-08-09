// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navActions = document.querySelector('.nav-actions');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        navActions.classList.toggle('active');
    });
}

// Smooth scrolling for navigation links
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

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Active navigation highlighting
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Contact form handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Simple form validation
        if (!data.name || !data.email || !data.message) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Simulate form submission
        const button = this.querySelector('button[type="submit"]');
        const originalText = button.textContent;
        button.textContent = 'Sending...';
        button.disabled = true;
        
        setTimeout(() => {
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
            button.textContent = originalText;
            button.disabled = false;
        }, 2000);
    });
}

// Language selector
document.querySelectorAll('.lang-btn').forEach(button => {
    button.addEventListener('click', function() {
        document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        
        // Here you would implement actual language switching
        const language = this.textContent;
        console.log(`Switching to ${language}`);
    });
});

// Animated counter for stats
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = formatNumber(target);
            clearInterval(timer);
        } else {
            element.textContent = formatNumber(Math.floor(current));
        }
    }, 16);
}

function formatNumber(num) {
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            
            // Animate counters when stats section comes into view
            if (entry.target.classList.contains('hero-stats')) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach((stat, index) => {
                    const text = stat.textContent;
                    let target = parseInt(text);
                    
                    if (text.includes('%')) {
                        target = parseFloat(text);
                        setTimeout(() => {
                            animateCounter(stat, target, 2000);
                            stat.textContent = target + '%';
                        }, index * 200);
                    } else {
                        setTimeout(() => {
                            animateCounter(stat, target, 2000);
                        }, index * 200);
                    }
                });
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.service-card, .tech-item, .about-card, .pricing-card, .hero-stats').forEach(el => {
    observer.observe(el);
});

// Demo booking functionality
document.querySelectorAll('button').forEach(button => {
    if (button.textContent.includes('Book a Demo') || button.textContent.includes('Book Demo')) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create a simple modal for demo booking
            const modal = document.createElement('div');
            modal.className = 'demo-modal';
            modal.innerHTML = `
                <div class="demo-modal-content">
                    <div class="demo-modal-header">
                        <h3>Book a Demo</h3>
                        <span class="close-modal">&times;</span>
                    </div>
                    <form class="demo-form">
                        <div class="form-group">
                            <label for="demo-name">Full Name</label>
                            <input type="text" id="demo-name" name="name" required>
                        </div>
                        <div class="form-group">
                            <label for="demo-email">Email</label>
                            <input type="email" id="demo-email" name="email" required>
                        </div>
                        <div class="form-group">
                            <label for="demo-company">Company</label>
                            <input type="text" id="demo-company" name="company" required>
                        </div>
                        <div class="form-group">
                            <label for="demo-employees">Number of Employees</label>
                            <select id="demo-employees" name="employees" required>
                                <option value="">Select range</option>
                                <option value="1-10">1-10 employees</option>
                                <option value="11-50">11-50 employees</option>
                                <option value="51-100">51-100 employees</option>
                                <option value="100+">100+ employees</option>
                            </select>
                        </div>
                        <button type="submit" class="btn-primary btn-full">Schedule Demo</button>
                    </form>
                </div>
            `;
            
            // Add modal styles
            const modalStyles = document.createElement('style');
            modalStyles.textContent = `
                .demo-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.5);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10000;
                    animation: fadeIn 0.3s ease;
                }
                
                .demo-modal-content {
                    background: white;
                    padding: 32px;
                    border-radius: 16px;
                    max-width: 500px;
                    width: 90%;
                    max-height: 90vh;
                    overflow-y: auto;
                    animation: slideIn 0.3s ease;
                }
                
                .demo-modal-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 24px;
                }
                
                .close-modal {
                    font-size: 24px;
                    cursor: pointer;
                    color: #9ca3af;
                }
                
                .close-modal:hover {
                    color: #374151;
                }
                
                .demo-form select {
                    padding: 12px 16px;
                    border: 2px solid var(--neutral-200);
                    border-radius: 8px;
                    font-size: 16px;
                    width: 100%;
                    font-family: inherit;
                }
                
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                
                @keyframes slideIn {
                    from { transform: translateY(-50px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
            `;
            
            document.head.appendChild(modalStyles);
            document.body.appendChild(modal);
            document.body.style.overflow = 'hidden';
            
            // Close modal functionality
            modal.querySelector('.close-modal').addEventListener('click', () => {
                document.body.removeChild(modal);
                document.head.removeChild(modalStyles);
                document.body.style.overflow = 'auto';
            });
            
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    document.body.removeChild(modal);
                    document.head.removeChild(modalStyles);
                    document.body.style.overflow = 'auto';
                }
            });
            
            // Handle demo form submission
            modal.querySelector('.demo-form').addEventListener('submit', (e) => {
                e.preventDefault();
                const button = modal.querySelector('button[type="submit"]');
                button.textContent = 'Scheduling...';
                button.disabled = true;
                
                setTimeout(() => {
                    alert('Demo scheduled! We will contact you within 24 hours to confirm the time.');
                    document.body.removeChild(modal);
                    document.head.removeChild(modalStyles);
                    document.body.style.overflow = 'auto';
                }, 2000);
            });
        });
    }
});

// Add CSS for active nav links
const navStyles = document.createElement('style');
navStyles.textContent = `
    .nav-link.active {
        color: var(--primary-blue);
        font-weight: 600;
    }
    
    @media (max-width: 768px) {
        .nav-menu.active,
        .nav-actions.active {
            display: flex;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            flex-direction: column;
            padding: 20px 24px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            gap: 20px;
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease-out forwards;
    }
`;

document.head.appendChild(navStyles);

// Add some interactive micro-animations
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Add scroll progress indicator
const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
scrollProgress.innerHTML = '<div class="scroll-progress-bar"></div>';

const progressStyles = document.createElement('style');
progressStyles.textContent = `
    .scroll-progress {
        position: fixed;
        top: 72px;
        left: 0;
        width: 100%;
        height: 3px;
        background: var(--neutral-200);
        z-index: 999;
    }
    
    .scroll-progress-bar {
        height: 100%;
        background: var(--gradient-primary);
        width: 0%;
        transition: width 0.1s ease;
    }
`;

document.head.appendChild(progressStyles);
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = window.scrollY;
    const progress = (scrolled / scrollHeight) * 100;
    
    scrollProgress.querySelector('.scroll-progress-bar').style.width = progress + '%';
});

console.log('Ganacsi360 website loaded successfully! 🚀');