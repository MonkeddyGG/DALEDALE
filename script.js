document.addEventListener('DOMContentLoaded', () => {
    // Año actual en el footer
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Header con efecto al hacer scroll
    const header = document.getElementById('header');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // Menú móvil
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link, .nav-cta');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            const icon = navToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-xmark');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                const icon = navToggle.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-xmark');
            });
        });
    }

    // Animación de aparición al hacer scroll (Reveal)
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.14 }
    );

    revealElements.forEach(el => observer.observe(el));

    // Filtros de galería
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    // Lightbox para ver imágenes de la galería en grande
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightbox.classList.add('open');
        });
    });

    const closeLightbox = () => lightbox.classList.remove('open');
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) {
        lightbox.addEventListener('click', e => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    // Envío del formulario de cotización hacia WhatsApp
    const quoteForm = document.getElementById('quoteForm');
    const formNote = document.getElementById('formNote');

    if (quoteForm) {
        quoteForm.addEventListener('submit', e => {
            e.preventDefault();

            const nombre = document.getElementById('nombre').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const fecha = document.getElementById('fecha').value;
            const invitados = document.getElementById('invitados').value;
            const tematica = document.getElementById('tematica').value.trim() || 'Por definir';
            const mensaje = document.getElementById('mensaje').value.trim() || 'Sin comentarios adicionales';

            const textoWhatsApp =
                `¡Hola Dale Dale Salón de fiestas infantiles! 🎉\n` +
                `Quiero cotizar un evento:\n` +
                `• Nombre: ${nombre}\n` +
                `• Teléfono: ${telefono}\n` +
                `• Fecha deseada: ${fecha}\n` +
                `• Invitados: ${invitados}\n` +
                `• Temática: ${tematica}\n` +
                `• Detalles: ${mensaje}`;

            // Reemplaza el número por el WhatsApp oficial del salón (código 52 + 10 dígitos)
            const numeroDestino = '526140000000';
            const url = `https://wa.me/${numeroDestino}?text=${encodeURIComponent(textoWhatsApp)}`;

            formNote.textContent = '¡Listo! Abriendo WhatsApp para enviar tu cotización...';
            window.open(url, '_blank', 'noopener');
            quoteForm.reset();
        });
    }
});