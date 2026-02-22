// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Semester switching functionality
const semesterButtons = document.querySelectorAll('.semester-btn');
const semesterContents = document.querySelectorAll('.semester-content');

semesterButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove active class from all buttons
        semesterButtons.forEach(btn => btn.classList.remove('active'));

        // Add active class to clicked button
        this.classList.add('active');

        // Hide all semester contents
        semesterContents.forEach(content => content.classList.remove('active'));

        // Show selected semester content
        const semesterName = this.getAttribute('data-semester');
        const targetContent = document.getElementById(semesterName);
        if (targetContent) {
            targetContent.classList.add('active');
        }

        // Re-attach handlers when switching semesters
        setTimeout(attachDocumentHandlers, 100);
    });
});

// Navbar background on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    } else {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Fade-in animation for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe project cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Add hover effect to project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Mobile menu toggle (if needed in future)
const createMobileMenu = () => {
    const navMenu = document.querySelector('.nav-menu');
    const navContainer = document.querySelector('.nav-container');
    
    if (window.innerWidth <= 768) {
        // Mobile menu logic can be added here if needed
        console.log('Mobile view detected');
    }
};

window.addEventListener('resize', createMobileMenu);
window.addEventListener('load', createMobileMenu);

// Document Modal Viewer
const modal = document.getElementById('documentModal');
const documentFrame = document.getElementById('documentFrame');
const documentTitle = document.getElementById('documentTitle');
const closeModalBtn = document.querySelector('.close-modal');

// Function to open document
function openDocument(docPath, docTitleText) {
    console.log('Opening document:', docPath);
    documentFrame.src = docPath;
    documentTitle.textContent = docTitleText;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Function to attach click handlers
function attachDocumentHandlers() {
    // Make project cards clickable
    document.querySelectorAll('.project-card').forEach(card => {
        const docPath = card.getAttribute('data-doc');
        const docTitleText = card.getAttribute('data-title');

        if (docPath && docTitleText) {
            card.style.cursor = 'pointer';
            // Remove old listener if exists
            card.replaceWith(card.cloneNode(true));
        }
    });

    // Re-select after cloning
    document.querySelectorAll('.project-card').forEach(card => {
        const docPath = card.getAttribute('data-doc');
        const docTitleText = card.getAttribute('data-title');

        if (docPath && docTitleText) {
            card.style.cursor = 'pointer';
            card.addEventListener('click', function(e) {
                // Don't open modal if clicking on video controls
                if (e.target.tagName === 'VIDEO' || e.target.closest('video')) {
                    return;
                }
                e.preventDefault();
                console.log('Card clicked:', docPath);
                openDocument(docPath, docTitleText);
            });
        }
    });

    // Make clickable sections (logbook, reflections) clickable
    document.querySelectorAll('.clickable-section').forEach(section => {
        const docPath = section.getAttribute('data-doc');
        const docTitleText = section.getAttribute('data-title');

        if (docPath && docTitleText) {
            section.style.cursor = 'pointer';
            section.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('Section clicked:', docPath);
                openDocument(docPath, docTitleText);
            });
        }
    });
}

// Call on page load
attachDocumentHandlers();

// Close modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    // Clear iframe after animation completes
    setTimeout(() => {
        if (!modal.classList.contains('active')) {
            documentFrame.src = '';
        }
    }, 300);
}

closeModalBtn.addEventListener('click', closeModal);

// Close modal when clicking outside
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// Easter egg - console message
console.log('%c Welcome to Yixuan Zhu\'s Portfolio! ',
    'background: #d4a574; color: #ffffff; padding: 10px 20px; font-size: 14px; border-radius: 3px;');
console.log('%c Designed with ☕ and ✨ ',
    'color: #6b6b6b; font-size: 12px; padding: 5px;');
