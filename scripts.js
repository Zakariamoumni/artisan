// Ensure the DOM is fully loaded before running scripts
document.addEventListener('DOMContentLoaded', () => {

    // Smooth scrolling for anchor links
    document.querySelectorAll('a.nav-link[href^="#"], a.btn-cta[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 56, // Adjust for fixed navbar height
                    behavior: 'smooth'
                });
            }
        });
    });

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const contactModal = new bootstrap.Modal(document.getElementById('contactModal'));
            contactModal.show();
            contactForm.reset();
        });
    }

    // Dark Mode Toggle
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    const moonIcon = document.querySelector('#darkModeToggle + label i');

    darkModeToggle.addEventListener('change', () => {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            moonIcon.classList.remove('fa-moon');
            moonIcon.classList.add('fa-sun');
        } else {
            moonIcon.classList.remove('fa-sun');
            moonIcon.classList.add('fa-moon');
        }
    });

    // Chat Widget
    const chatWidget = document.querySelector('.chat-widget');
    const closeChatButton = document.getElementById('close-chat');

    // Add a button to open the chat
    const openChatButton = document.createElement('button');
    openChatButton.classList.add('chat-open-button');
    openChatButton.innerHTML = '<i class="fas fa-comment-dots"></i>';
    body.appendChild(openChatButton);

    openChatButton.addEventListener('click', () => {
        chatWidget.style.display = 'block';
        openChatButton.style.display = 'none';
    });

    if (closeChatButton) {
        closeChatButton.addEventListener('click', () => {
            chatWidget.style.display = 'none';
            openChatButton.style.display = 'block';
        });
    }

    // Initialize AOS for scroll animations
    AOS.init({
        duration: 800, // animation duration in ms
        once: true, // whether animation should happen only once - while scrolling down
    });

});
