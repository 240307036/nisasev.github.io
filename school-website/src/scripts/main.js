// This file contains JavaScript code for interactive features of the website, such as form validation and dynamic content loading.

document.addEventListener('DOMContentLoaded', () => {
    // Example of form validation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            if (!name || !email) {
                event.preventDefault();
                alert('Please fill in all required fields.');
            }
        });
    }

    // Example of dynamic content loading
    const loadContentButton = document.getElementById('load-content');
    if (loadContentButton) {
        loadContentButton.addEventListener('click', () => {
            const contentArea = document.getElementById('content-area');
            contentArea.innerHTML = '<p>Loading content...</p>';
            setTimeout(() => {
                contentArea.innerHTML = '<p>This is the dynamically loaded content!</p>';
            }, 1000);
        });
    }
});