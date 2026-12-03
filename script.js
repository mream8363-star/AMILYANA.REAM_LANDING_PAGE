// CTA Button
document.getElementById('ctaButton').addEventListener('click', () => {
    alert('Welcome! Let’s get started.');
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href'))
            .scrollIntoView({
                behavior: 'smooth'
            });
    });
});
