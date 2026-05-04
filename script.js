// ========================================
// DATOS DEL CATÁLOGO
// ========================================
const catalogData = [
    {
        id: 'caja-22k',
        folder: '22k sencilla',
        price: 22000,
        name: 'Caja Sencilla',
        emoji: '🧇',
        description: 'Una opción económica y delicada para disfrutar al instante. Perfecta para un detalle rápido lleno de sabor. El domicilio tiene un costo adicional según tu ubicación.',
        items: [
            { name: 'Waffles', icon: '🧇' }
        ],
    },
    {
        id: 'caja-45k',
        folder: '45k',
        price: 45000,
        name: 'Caja Clásica',
        emoji: '🍓',
        description: 'Combinación balanceada con frutas frescas, jugo natural y un sánduche delicioso. Ideal para consentir a alguien especial. El domicilio tiene un costo adicional según tu ubicación.',
        items: [
            { name: 'Frutas', icon: '🍓' },
            { name: 'Jugo', icon: '🧃' },
            { name: 'Sánduche', icon: '🥪' },
        ],
    },
    {
        id: 'caja-55k',
        folder: '55k',
        price: 55000,
        name: 'Caja Especial',
        emoji: '🎁',
        description: 'Una selección premium con variedad de productos frescos y deliciosos. Perfecta para regalar o darte un gustito. El domicilio tiene un costo adicional según tu ubicación.',
        items: [
            { name: 'Waffles', icon: '🧇' },
            { name: 'Frutas', icon: '🍓' },
            { name: 'Jugo', icon: '🧃' },
            { name: 'Malteada', icon: '🥤' },
        ],
    },
    {
        id: 'caja-55k-hombre',
        folder: '55k hombre',
        price: 55000,
        name: 'Caja Hombre',
        emoji: '🧇',
        description: 'Caja especial con porciones generosas, incluye sánduche completo y bebidas refrescantes. Ideal para un almuerzo completo. El domicilio tiene un costo adicional según tu ubicación.',
        items: [
            { name: 'Waffles', icon: '🧇' },
            { name: 'Jugo', icon: '🧃' },
            { name: 'Malteada', icon: '🥤' },
        ],
    },
    {
        id: 'caja-55k-sanduche',
        folder: '55k sanduche',
        price: 55000,
        name: 'Caja Sánduche',
        emoji: '🥪',
        description: 'Delicioso sánduche artesanal acompañado de frutas frescas y jugo natural. Una combinación perfecta para cualquier momento. El domicilio tiene un costo adicional según tu ubicación.',
        items: [
            { name: 'Sánduche', icon: '🥪' },
            { name: 'Frutas', icon: '🍓' },
            { name: 'Jugo', icon: '🧃' },
        ],
    },
    {
        id: 'caja-60k',
        folder: '60k',
        price: 60000,
        name: 'Caja Premium',
        emoji: '✨',
        description: 'La caja más completa con variedad de productos premium: waffles, frutas, jugos, malteadas y sánduche. El regalo perfecto para sorprender. El domicilio tiene un costo adicional según tu ubicación.',
        items: [
            { name: 'Waffles', icon: '🧇' },
            { name: 'Frutas', icon: '🍓' },
            { name: 'Jugo', icon: '🧃' },
            { name: 'Malteada', icon: '🥤' },
            { name: 'Sánduche', icon: '🥪' },
        ],
    },
    {
        id: 'caja-60k-chocolatina',
        folder: '60k chocolatina',
        price: 60000,
        name: 'Caja Chocolatina',
        emoji: '🍫',
        description: 'Caja especial que incluye una deliciosa chocolatina además de una selección completa de alimentos. Un detalle dulce e inolvidable. El domicilio tiene un costo adicional según tu ubicación.',
        items: [
            { name: 'Waffles', icon: '🧇' },
            { name: 'Frutas', icon: '🍓' },
            { name: 'Jugo', icon: '🧃' },
            { name: 'Chocolatina', icon: '🍫' },
            { name: 'Malteada', icon: '🥤' },
        ],
    },
];

// ========================================
// CONFIGURACIÓN
// ========================================
const WHATSAPP_NUMBER = '573225938620';
const IMG_BASE_PATH = './imgs';

// ========================================
// FUNCIONES AUXILIARES
// ========================================

function formatPrice(price) {
    return '$' + price.toLocaleString('es-CO') + ' COP';
}

function getImages(folder) {
    const imageMap = {
        '22k sencilla': [
            'WhatsApp Image 2026-05-03 at 5.34.43 PM (1).jpeg',
            'WhatsApp Image 2026-05-03 at 5.34.43 PM (2).jpeg',
        ],
        '45k': [
            'WhatsApp Image 2026-05-03 at 5.34.42 PM.jpeg',
        ],
        '55k hombre': [
            'WhatsApp Image 2026-05-03 at 5.34.42 PM (2).jpeg',
        ],
        '55k sanduche': [
            'WhatsApp Image 2026-05-03 at 5.34.43 PM (4).jpeg',
        ],
        '55k': [
            'WhatsApp Image 2026-05-03 at 5.34.42 PM (1).jpeg',
            'WhatsApp Image 2026-05-03 at 5.34.43 PM (3).jpeg',
        ],
        '60k chocolatina': [
            'WhatsApp Image 2026-05-03 at 5.34.43 PM.jpeg',
        ],
        '60k': [
            'WhatsApp Image 2026-05-03 at 5.34.43 PM (5).jpeg',
            'WhatsApp Image 2026-05-03 at 5.34.43 PM (6).jpeg',
            'WhatsApp Image 2026-05-03 at 5.34.44 PM (1).jpeg',
            'WhatsApp Image 2026-05-03 at 5.34.44 PM.jpeg',
        ],
    };

    const images = imageMap[folder] || [];
    return images.map(img => `${IMG_BASE_PATH}/${folder}/${img}`);
}

function getWhatsAppMessage(box, deliveryMethod) {
    const deliveryText = deliveryMethod === 'domicilio'
        ? '🛵 Domicilio (costo adicional según ubicación)'
        : '🏪 Recojo en tienda';

    const itemsList = box.items.map(item => `• ${item.name}`).join('\n');

    const message = `¡Hola! 💕 Quiero hacer un pedido:

🎁 *${box.name}*
💰 Precio: ${formatPrice(box.price)}

📦 *Incluye:*
${itemsList}

📍 *Entrega:* ${deliveryText}

¡Gracias! 🌸`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// ========================================
// RENDERIZADO DEL CATÁLOGO
// ========================================

function createCard(box) {
    const images = getImages(box.folder);
    const mainImage = images[0] || '';
    const fallbackSVG = encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">` +
        `<defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">` +
        `<stop offset="0%" style="stop-color:#fce7f3"/>` +
        `<stop offset="100%" style="stop-color:#f3e8ff"/>` +
        `</linearGradient></defs>` +
        `<rect fill="url(#g)" width="300" height="200" rx="0"/>` +
        `<text x="150" y="110" text-anchor="middle" font-size="50">${box.emoji}</text>` +
        `</svg>`
    );

    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.price = box.price;
    card.dataset.id = box.id;

    const itemTags = box.items.map(item =>
        `<span class="card-item-tag">${item.icon} ${item.name}</span>`
    ).join('');

    card.innerHTML = `
        <div class="card-image-wrapper">
            <span class="card-badge">${formatPrice(box.price)}</span>
            <img class="card-image" src="${mainImage}" alt="${box.name}" loading="lazy"
                 onerror="this.src='data:image/svg+xml,${fallbackSVG}'">
            <div class="card-overlay"></div>
            <button class="card-view-btn">Ver detalles ✨</button>
        </div>
        <div class="card-content">
            <span class="card-emoji">${box.emoji}</span>
            <h3 class="card-title">${box.name}</h3>
            <p class="card-price">${formatPrice(box.price)}</p>
            <div class="card-items">${itemTags}</div>
        </div>
    `;

    card.addEventListener('click', () => openModal(box));

    return card;
}

function renderCatalog(filter = 'all') {
    const catalog = document.getElementById('catalog');
    catalog.innerHTML = '';

    const filtered = filter === 'all'
        ? catalogData
        : catalogData.filter(box => box.price === parseInt(filter));

    filtered.forEach((box, index) => {
        const card = createCard(box);
        card.style.animationDelay = `${index * 0.08}s`;
        catalog.appendChild(card);
    });

    // Re-aplicar animación de entrada
    observeCards();
}

// ========================================
// ANIMACIONES DE SCROLL (Intersection Observer)
// ========================================

function observeCards() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, i * 80);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.card:not(.animate-in)').forEach(card => {
        observer.observe(card);
    });
}

// ========================================
// FILTROS
// ========================================

function initFilters() {
    const chips = document.querySelectorAll('.filter-chip');

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(b => b.classList.remove('active'));
            chip.classList.add('active');
            renderCatalog(chip.dataset.filter);
        });
    });
}

// ========================================
// MODAL
// ========================================

let currentBox = null;

function openModal(box) {
    currentBox = box;
    const overlay = document.getElementById('modalOverlay');
    const images = getImages(box.folder);

    document.getElementById('modalTitle').textContent = box.name;
    document.getElementById('modalPrice').textContent = formatPrice(box.price);
    document.getElementById('modalDescription').textContent = box.description;
    document.getElementById('modalEmoji').textContent = box.emoji;

    const itemsGrid = document.getElementById('modalItemsGrid');
    itemsGrid.innerHTML = box.items.map(item => `
        <div class="modal-item-card">
            <span class="modal-item-icon">${item.icon}</span>
            <span class="modal-item-name">${item.name}</span>
        </div>
    `).join('');

    updateWhatsAppLink();

    // Reset delivery selection
    document.querySelector('input[name="delivery"][value="domicilio"]').checked = true;

    initCarousel(images);

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const overlay = document.getElementById('modalOverlay');
    overlay.classList.remove('active');
    document.body.style.overflow = '';

    if (autoplayInterval) {
        clearInterval(autoplayInterval);
        autoplayInterval = null;
    }
}

function updateWhatsAppLink() {
    if (!currentBox) return;
    const deliveryMethod = document.querySelector('input[name="delivery"]:checked').value;
    const whatsappBtn = document.getElementById('whatsappBtn');
    whatsappBtn.href = getWhatsAppMessage(currentBox, deliveryMethod);
}

// ========================================
// CARRUSEL
// ========================================

let currentSlide = 0;
let totalSlides = 0;
let autoplayInterval = null;
let currentImages = [];

function initCarousel(images) {
    const track = document.getElementById('carouselTrack');
    const dotsContainer = document.getElementById('carouselDots');
    const counter = document.getElementById('carouselCounter');
    const thumbnailsContainer = document.getElementById('carouselThumbnails');

    track.innerHTML = '';
    dotsContainer.innerHTML = '';
    thumbnailsContainer.innerHTML = '';
    currentSlide = 0;
    currentImages = images;

    const fallbackSVG = encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340">` +
        `<defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">` +
        `<stop offset="0%" style="stop-color:#fce7f3"/>` +
        `<stop offset="100%" style="stop-color:#f3e8ff"/>` +
        `</linearGradient></defs>` +
        `<rect fill="url(#g)" width="600" height="340" rx="0"/>` +
        `<text x="300" y="180" text-anchor="middle" font-size="60">📷</text>` +
        `</svg>`
    );

    if (images.length === 0) {
        track.innerHTML = `<div class="carousel-slide"><img src="data:image/svg+xml,${fallbackSVG}" alt="Sin imagen"></div>`;
        totalSlides = 1;
        counter.textContent = '1 / 1';
        hideCarouselControls();
        thumbnailsContainer.style.display = 'none';
        return;
    }

    thumbnailsContainer.style.display = 'flex';

    images.forEach((img, index) => {
        // Slide principal
        const slide = document.createElement('div');
        slide.className = 'carousel-slide';
        slide.innerHTML = `<img src="${img}" alt="Imagen ${index + 1}"
            onerror="this.src='data:image/svg+xml,${fallbackSVG}'">`;
        // Click en imagen para abrir lightbox
        slide.querySelector('img').addEventListener('click', () => openLightbox(index));
        track.appendChild(slide);

        // Punto indicador
        const dot = document.createElement('button');
        dot.className = 'carousel-dot' + (index === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Ir a imagen ${index + 1}`);
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);

        // Miniatura
        const thumb = document.createElement('div');
        thumb.className = 'carousel-thumb' + (index === 0 ? ' active' : '');
        thumb.innerHTML = `<img src="${img}" alt="Miniatura ${index + 1}"
            onerror="this.src='data:image/svg+xml,${fallbackSVG}'">`;
        thumb.addEventListener('click', (e) => {
            e.stopPropagation();
            goToSlide(index);
        });
        thumbnailsContainer.appendChild(thumb);
    });

    totalSlides = images.length;
    counter.textContent = `1 / ${totalSlides}`;

    if (totalSlides <= 1) {
        hideCarouselControls();
        document.getElementById('carouselZoom').style.display = 'none';
    } else {
        showCarouselControls();
        document.getElementById('carouselZoom').style.display = 'flex';
    }

    updateCarousel();
    startAutoplay();
}

function hideCarouselControls() {
    document.getElementById('carouselPrev').style.display = 'none';
    document.getElementById('carouselNext').style.display = 'none';
}

function showCarouselControls() {
    document.getElementById('carouselPrev').style.display = 'flex';
    document.getElementById('carouselNext').style.display = 'flex';
}

function goToSlide(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    currentSlide = index;
    updateCarousel();
}

function updateCarousel() {
    const track = document.getElementById('carouselTrack');
    const counter = document.getElementById('carouselCounter');

    track.style.transform = `translateX(-${currentSlide * 100}%)`;

    const dots = document.querySelectorAll('.carousel-dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });

    const thumbs = document.querySelectorAll('.carousel-thumb');
    thumbs.forEach((thumb, index) => {
        thumb.classList.toggle('active', index === currentSlide);
    });

    // Scroll la miniatura activa a la vista
    const activeThumb = document.querySelector('.carousel-thumb.active');
    if (activeThumb) {
        activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }

    counter.textContent = `${currentSlide + 1} / ${totalSlides}`;
}

function startAutoplay() {
    if (autoplayInterval) clearInterval(autoplayInterval);
    if (totalSlides > 1) {
        autoplayInterval = setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 4000);
    }
}

// ========================================
// LIGHTBOX (IMAGEN COMPLETA)
// ========================================

let lightboxIndex = 0;

function openLightbox(index) {
    if (!currentImages || currentImages.length === 0) return;
    lightboxIndex = index;
    const overlay = document.getElementById('lightboxOverlay');
    updateLightboxImage();
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const overlay = document.getElementById('lightboxOverlay');
    overlay.classList.remove('active');
    // Restaurar overflow solo si el modal no está abierto
    if (!document.getElementById('modalOverlay').classList.contains('active')) {
        document.body.style.overflow = '';
    }
}

function updateLightboxImage() {
    const img = document.getElementById('lightboxImage');
    const counter = document.getElementById('lightboxCounter');

    img.src = currentImages[lightboxIndex];
    counter.textContent = `${lightboxIndex + 1} / ${currentImages.length}`;

    const fallbackSVG = encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">` +
        `<defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">` +
        `<stop offset="0%" style="stop-color:#fce7f3"/>` +
        `<stop offset="100%" style="stop-color:#f3e8ff"/>` +
        `</linearGradient></defs>` +
        `<rect fill="url(#g)" width="800" height="600" rx="12"/>` +
        `<text x="400" y="310" text-anchor="middle" font-size="80">📷</text>` +
        `</svg>`
    );
    img.onerror = function() { this.src = `data:image/svg+xml,${fallbackSVG}`; };

    // Mostrar/ocultar botones de navegación
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    if (currentImages.length <= 1) {
        prevBtn.style.display = 'none';
        nextBtn.style.display = 'none';
    } else {
        prevBtn.style.display = 'flex';
        nextBtn.style.display = 'flex';
    }
}

function navigateLightbox(direction) {
    lightboxIndex += direction;
    if (lightboxIndex < 0) lightboxIndex = currentImages.length - 1;
    if (lightboxIndex >= currentImages.length) lightboxIndex = 0;
    updateLightboxImage();
}

// ========================================
// INICIALIZACIÓN
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();
    initFilters();

    // Cerrar modal
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('modalOverlay').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeModal();
    });

    // Carrusel
    document.getElementById('carouselPrev').addEventListener('click', () => {
        goToSlide(currentSlide - 1);
        startAutoplay();
    });
    document.getElementById('carouselNext').addEventListener('click', () => {
        goToSlide(currentSlide + 1);
        startAutoplay();
    });

    // Cambio de opción de entrega actualiza WhatsApp
    document.querySelectorAll('input[name="delivery"]').forEach(radio => {
        radio.addEventListener('change', updateWhatsAppLink);
    });

    // Teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Swipe táctil del carrusel
    let touchStartX = 0;
    let touchEndX = 0;
    const carousel = document.querySelector('.carousel');

    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                goToSlide(currentSlide + 1);
            } else {
                goToSlide(currentSlide - 1);
            }
            startAutoplay();
        }
    }, { passive: true });

    // Botón zoom abre lightbox
    document.getElementById('carouselZoom').addEventListener('click', (e) => {
        e.stopPropagation();
        openLightbox(currentSlide);
    });

    // Lightbox
    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    document.getElementById('lightboxOverlay').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeLightbox();
    });
    document.getElementById('lightboxPrev').addEventListener('click', () => navigateLightbox(-1));
    document.getElementById('lightboxNext').addEventListener('click', () => navigateLightbox(1));

    // Teclado para lightbox
    document.addEventListener('keydown', (e) => {
        const lightboxOpen = document.getElementById('lightboxOverlay').classList.contains('active');
        const modalOpen = document.getElementById('modalOverlay').classList.contains('active');

        if (e.key === 'Escape') {
            if (lightboxOpen) {
                closeLightbox();
            } else if (modalOpen) {
                closeModal();
            }
        }

        if (lightboxOpen) {
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'ArrowRight') navigateLightbox(1);
        }
    });

    // Swipe táctil del lightbox
    let lbTouchStartX = 0;
    const lightboxEl = document.querySelector('.lightbox');

    lightboxEl.addEventListener('touchstart', (e) => {
        lbTouchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightboxEl.addEventListener('touchend', (e) => {
        const diff = lbTouchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) navigateLightbox(1);
            else navigateLightbox(-1);
        }
    }, { passive: true });
});
