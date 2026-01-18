
    // === Карусель ===
    const carouselItems = document.querySelectorAll('.carousel-item');
    let currentIndex = 0;

    function showNextItem() {
        carouselItems[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % carouselItems.length;
    carouselItems[currentIndex].classList.add('active');
    }
    setInterval(showNextItem, 4000);

    // === Фильтры ===
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });

    // === Смена изображения на разрез при наведении ===
    document.querySelectorAll('.cake-image').forEach(img => {
        const originalSrc = img.src;
    const cutSrc = img.dataset.cut;

    if (!cutSrc) return; // если нет data-cut — пропускаем

        img.addEventListener('mouseenter', () => {
        img.src = cutSrc;
        });

        img.addEventListener('mouseleave', () => {
        img.src = originalSrc;
        });
    });
