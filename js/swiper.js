document.addEventListener('DOMContentLoaded', function () {
    var mySwiper = new Swiper('.swiper-container', {
      // Opciones de configuración
      loop: true, // Permite el desplazamiento infinito
      autoplay: {
        delay: 6000, // Tiempo entre cada slide en milisegundos
        disableOnInteraction: false, // No detener el autoplay cuando el usuario interactúa
      },
      navigation: {
        nextEl: '.swiper-button-next', // Selector del botón de siguiente
        prevEl: '.swiper-button-prev', // Selector del botón de anterior
      },
    });
  });


