document.addEventListener("DOMContentLoaded", function() {
    // Obtener la referencia a la div
    var div = document.getElementById('box-about');

    // Agregar un event listener al hacer clic en la div
    div.addEventListener('click', function() {
        // Redireccionar a la página web deseada (en este caso, Google)
        window.location.href = '/about.html';
    });
});


document.addEventListener("DOMContentLoaded", function() {
    // Obtener la referencia a la div
    var div = document.getElementById('box-services');

    // Agregar un event listener al hacer clic en la div
    div.addEventListener('click', function() {
        // Redireccionar a la página web deseada (en este caso, Google)
        window.location.href = '/careServices.html';
    });
});

document.addEventListener("DOMContentLoaded", function() {
    // Obtener la referencia a la div
    var div = document.getElementById('box-contact');

    // Agregar un event listener al hacer clic en la div
    div.addEventListener('click', function() {
        // Redireccionar a la página web deseada (en este caso, Google)
        window.location.href = '/contact.html';
    });
});

