document.addEventListener('DOMContentLoaded', () => {
    const trigger = document.querySelector('.email-trigger');
    const dropdown = document.querySelector('.contact-dropdown');

    // Toggle menu visibility
    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', !isExpanded);
        dropdown.classList.toggle('hidden');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target) && e.target !== trigger) {
            dropdown.classList.add('hidden');
            trigger.setAttribute('aria-expanded', 'false');
        }
    });
});

// Clipboard function with temporary feedback text
function copyEmail(email, buttonElement) {
    navigator.clipboard.writeText(email).then(() => {
        const originalText = buttonElement.innerHTML;
        buttonElement.innerHTML = `<span class="icon">✅</span> Copied!`;
        buttonElement.disabled = true;

        setTimeout(() => {
            buttonElement.innerHTML = originalText;
            buttonElement.disabled = false;
        }, 2000);
    }).catch(err => {
        console.error('Could not copy text: ', err);
    });
}
