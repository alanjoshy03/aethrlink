document.addEventListener('DOMContentLoaded', () => {
    // Splash screen fade out
    const splash = document.querySelector('.splash-screen');
    if (splash) {
        setTimeout(() => {
            splash.classList.add('splash-hidden');
            // Remove from DOM after transition
            setTimeout(() => {
                splash.style.display = 'none';
            }, 800);
        }, 1000);
    }

    // Data simulation for schematics and readouts
    const readout1 = document.querySelector('.readout-1');
    setInterval(() => {
        if (readout1) {
            const flow = Math.floor(Math.random() * (100 - 95 + 1) + 95); // 95 to 100%
            readout1.innerText = `FLOW: ${flow}%`;
        }
    }, 2000);

    // Intersection Observer for scroll animations (reveal effect)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Apply reveal class to sections
    const sections = document.querySelectorAll('.hero-content, .hero-visual, .product-card, .philosophy-text, .philosophy-visual, .spec-item');
    sections.forEach(sec => {
        sec.classList.add('reveal-hidden');
        observer.observe(sec);
    });

    // Product Carousel logic (only if on products page)
    const carouselTrack = document.getElementById('productCarousel');
    const items = document.querySelectorAll('.carousel-item');

    if (carouselTrack && items.length > 0) {
        let scrollPos = 0;
        const speed = 0.5; // Pixels per frame (slower, smoother)
        let animFrame;

        function scrollAuto() {
            scrollPos += speed;

            // Revert back to dynamic calculation since CSS variables and borders
            // can cause browser rounding variations.
            // Dynamically calculate reset point based on exactly half the items (originals)
            const originalCount = items.length / 2;
            const resetPoint = (items[0].offsetWidth + 32) * originalCount;

            if (scrollPos >= resetPoint) {
                // Seamlessly pull scroll position back without any visual jump
                scrollPos -= resetPoint;
            }
            carouselTrack.style.transform = `translateX(-${scrollPos}px)`;
            animFrame = requestAnimationFrame(scrollAuto);
        }

        // Start scrolling
        scrollAuto();

        // Pause on hover
        carouselTrack.addEventListener('mouseenter', () => cancelAnimationFrame(animFrame));
        carouselTrack.addEventListener('mouseleave', () => scrollAuto());


        // Handle item clicks
        const detailTag = document.getElementById('detail-tag');
        const detailTitle = document.getElementById('detail-title');
        const detailDesc = document.getElementById('detail-desc');
        const configPanel = document.getElementById('config-panel');
        const priceVal = document.getElementById('price-val');
        const qty = document.getElementById('quantity');
        const model = document.getElementById('model-select');

        const productData = {
            'node-01': { tag: 'NODE_01 [CTRL]', title: 'Intelligent Dashboard (The Command Console)', desc: '4.3" high-contrast interface. Real-time telemetry monitoring and manual override capabilities for the modern estate.', basePrice: 850 },
            'node-02': { tag: 'NODE_02 [SENS]', title: 'Remote Tank Sensor (The Estate Observatory)', desc: 'High-precision detection. Continuous atmospheric and fluid feedback with deep structural penetration.', basePrice: 420 },
            'node-03': { tag: 'NODE_03 [ACTN]', title: 'High-Capacity Relay (The Silent Actuator)', desc: 'Industrial-grade actuation. Designed to handle severe inductive loads with zero cross-talk, ensuring absolute silence.', basePrice: 1200 },
        };

        function updatePrice() {
            const currentId = carouselTrack.dataset.activeId;
            if (!currentId) return;
            const data = productData[currentId];
            let multiplier = model.value === 'pro' ? 1.5 : 1;
            let total = data.basePrice * multiplier * parseInt(qty.value || 1);
            priceVal.innerText = `$${total.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}`;
        }

        if (qty) qty.addEventListener('input', updatePrice);
        if (model) model.addEventListener('change', updatePrice);

        items.forEach(item => {
            item.addEventListener('click', () => {
                let id = item.dataset.id.replace('-clone', '');

                items.forEach(i => i.classList.remove('selected-item'));
                item.classList.add('selected-item');

                const data = productData[id];
                if (data) {
                    detailTag.innerText = `[${data.tag}]`;
                    detailTitle.innerText = data.title;
                    detailDesc.innerText = data.desc;
                    configPanel.style.display = 'block';
                    carouselTrack.dataset.activeId = id;
                    qty.value = 1;
                    model.value = 'standard';
                    updatePrice();

                    document.getElementById('product-detail').scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            });
        });
    }
});
