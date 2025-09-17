var routes = {
    '/': function() {
        window.location.href = '/index.html'; // Redirigir a la página de inicio
    },
    '/about': function() {
        window.location.href = '/about.html'; // Redirigir a la página Acerca de
    },
    '/contact': function() {
        window.location.href = '/contact.html'; // Redirigir a la página de contacto
    }
};

function router() {
    var path = window.location.pathname;
    if (routes[path]) {
        routes[path]();
    } else {
        document.getElementById('contenido').innerHTML = '<h1>Ruta no encontrada</h1>';
    }
}

window.addEventListener('popstate', router);

router(); // Llama al enrutador por primera vez

// Prevenir comportamiento predeterminado de los enlaces
document.querySelectorAll('nav a').forEach(function(enlace) {
    enlace.addEventListener('click', function(evento) {
        evento.preventDefault(); // Evitar la navegación predeterminada
        var ruta = this.getAttribute('href'); // Obtener la ruta del enlace
        history.pushState(null, null, ruta); // Cambiar la URL sin recargar la página
        router(); // Llamar al enrutador para manejar la nueva ruta
    });
});