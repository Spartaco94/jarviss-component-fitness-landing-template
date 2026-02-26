function loadComponents() {
    const components = [
        { id: 'hero-section', src: 'components/hero-section.html' },
        { id: 'services-section', src: 'components/services-section.html' },
        { id: 'stats-section', src: 'components/stats-section.html' },
        { id: 'testimonials-section', src: 'components/testimonials-section.html' },
        { id: 'contact-form', src: 'components/contact-form.html' }
    ];

    components.forEach(async (component) => {
        try {
            const response = await fetch(component.src);
            const html = await response.text();
            document.getElementById(component.id).innerHTML = html;
        } catch (error) {
            console.error(`Errore caricamento ${component.id}:`, error);
        }
    });
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        // Logica invio form
        console.log('Form inviato');
    });
}