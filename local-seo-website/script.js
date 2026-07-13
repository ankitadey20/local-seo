function toggleFAQ(element) {
    const content = element.querySelector('.faq-content');
    const icon = element.querySelector('.faq-icon');
    const isActive = element.classList.contains('active');

    // Close all other items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.faq-content').style.display = 'none';
        item.querySelector('.faq-icon').textContent = '→';
    });

    // Open clicked item if it wasn't already active
    if (!isActive) {
        element.classList.add('active');
        content.style.display = 'block';
        icon.textContent = '↓';
    }
}