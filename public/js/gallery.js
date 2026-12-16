document.querySelectorAll('.city-gallery').forEach(gallery => {
    const track = gallery.querySelector('.gallery-track');
    gallery.querySelectorAll('[data-gallery-step]').forEach(button => {
        button.addEventListener('click', () => {
            const step = Number(button.dataset.galleryStep);
            const width = track.firstElementChild.getBoundingClientRect().width + 14;
            const max = track.scrollWidth - track.clientWidth;
            const next = step > 0 && track.scrollLeft >= max - 2 ? 0 : step < 0 && track.scrollLeft <= 2 ? max : track.scrollLeft + step * width;
            track.scrollTo({
                left: next,
                behavior: 'smooth'
            });
        });
    });
});
