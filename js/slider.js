document.addEventListener("DOMContentLoaded", function () {
    const slider = document.querySelector('.slider');
    let slideIndex = 0;

    function nextSlide() {
        slideIndex = (slideIndex + 1) % document.querySelectorAll('.slide').length;
        updateSlider();
    }

    function updateSlider() {
        const translateValue = -slideIndex * 100 + '%';
        slider.style.transform = 'translateX(' + translateValue + ')';
    }

    setInterval(nextSlide, 4000); // Cambia de slide cada 3 segundos (ajusta según sea necesario)
});