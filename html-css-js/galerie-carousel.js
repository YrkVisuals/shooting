(() => {
    const carousel = document.querySelector('.galerie-carousel');
    if (!carousel) return;

    const slides = [...carousel.querySelectorAll('.galerie-slide')];
    const dots = carousel.querySelector('.carousel-dots');
    const status = carousel.querySelector('.carousel-status');
    const isEnglish = document.documentElement.lang.startsWith('en');
    if (!slides.length || !dots) return;

    let current = Math.max(0, slides.findIndex(slide => slide.classList.contains('is-active')));
    let previous = current;

    const show = index => {
        const next = (index + slides.length) % slides.length;
        const direction = next === current ? 0 : (next > current || (current === slides.length - 1 && next === 0) ? 1 : -1);
        previous = current;
        current = next;
        slides.forEach((slide, i) => {
            const active = i === current;
            slide.classList.toggle('is-active', active);
            slide.setAttribute('aria-hidden', String(!active));
            slide.style.setProperty('--slide-offset', active ? '0px' : `${(i < current ? -1 : 1) * 100}%`);
        });
        if (direction && slides[previous] !== slides[current]) {
            slides[previous].style.setProperty('--slide-offset', `${direction * -100}%`);
        }
        [...dots.children].forEach((dot, i) => {
            const active = i === current;
            dot.classList.toggle('is-active', active);
            dot.setAttribute('aria-current', active ? 'true' : 'false');
        });
        if (status) status.textContent = isEnglish
            ? `Photo ${current + 1} of ${slides.length}`
            : `Photo ${current + 1} sur ${slides.length}`;
    };

    slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot';
        dot.setAttribute('aria-label', isEnglish ? `Show photo ${i + 1}` : `Afficher la photo ${i + 1}`);
        dot.addEventListener('click', () => show(i));
        dots.append(dot);
    });

    carousel.querySelector('.carousel-prev')?.addEventListener('click', () => show(current - 1));
    carousel.querySelector('.carousel-next')?.addEventListener('click', () => show(current + 1));
    carousel.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') show(current - 1);
        if (event.key === 'ArrowRight') show(current + 1);
    });

    let touchStartX = null;
    carousel.addEventListener('touchstart', event => {
        touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });
    carousel.addEventListener('touchend', event => {
        if (touchStartX === null) return;
        const distance = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(distance) > 45) show(current + (distance < 0 ? 1 : -1));
        touchStartX = null;
    }, { passive: true });

    show(current);
})();
