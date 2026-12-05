// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const href = this.getAttribute('href');
        if (href === '#top') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Active section highlighting
function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.section-nav a');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightActiveSection);

// Image protection functions
function protectImages() {
    const profileImage = document.querySelector('.profile-img');
    const projectImages = document.querySelectorAll('.project-image img');
    
    function addImageProtection(img) {
        if (!img) return;
        
        // Disable right-click context menu
        img.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            return false;
        });
        
        // Disable dragging
        img.addEventListener('dragstart', function(e) {
            e.preventDefault();
            return false;
        });
        
        // Disable text selection
        img.addEventListener('selectstart', function(e) {
            e.preventDefault();
            return false;
        });
        
        // Disable common keyboard shortcuts
        img.addEventListener('keydown', function(e) {
            // Disable Ctrl+S (Save), Ctrl+A (Select All), etc.
            if (e.ctrlKey || e.metaKey) {
                if (e.key === 's' || e.key === 'a' || e.key === 'c') {
                    e.preventDefault();
                    return false;
                }
            }
        });
    }
    
    // Protect profile image
    if (profileImage) {
        addImageProtection(profileImage);
    }
    
    // Protect project images
    projectImages.forEach(img => {
        addImageProtection(img);
    });
}

// External link handling
function handleExternalLinks() {
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
        link.setAttribute('rel', 'noopener noreferrer');
    });
}

// Email protection functionality
function initEmailProtection() {
    const emailElements = document.querySelectorAll('.email-protected');
    
    emailElements.forEach(element => {
        element.style.cursor = 'pointer';
        element.style.textDecoration = 'underline';
        element.style.color = '#0066cc';
        
        element.addEventListener('click', function() {
            const email = this.getAttribute('data-email');
            if (email) {
                window.location.href = 'mailto:' + email;
            }
        });
        
        element.addEventListener('mouseenter', function() {
            this.style.opacity = '0.8';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.opacity = '1';
        });
    });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    protectImages();
    highlightActiveSection();
    handleExternalLinks();
    initEmailProtection();
});
