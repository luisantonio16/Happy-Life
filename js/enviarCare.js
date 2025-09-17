document.addEventListener('DOMContentLoaded', function () {
    var formulario = document.getElementById('formulario-contact');
    var checkbox = document.getElementById('contact-check');
  
    // Verificar si está marcado
  
    formulario.addEventListener('submit', function (event) {
      event.preventDefault(); // Evitar que el formulario se envíe automáticamente
  
      // Obtener los datos del formulario
      var datos = new FormData(formulario);
  
  
      if (checkbox.checked) {
      // Enviar los datos mediante una petición AJAX
      fetch('/careForm.php', {
        method: 'POST',
        body: datos
      })
        .then(response => response.text())
        .then(data => {
          formulario.reset();
          window.location.href  = "/alert.html" // Limpiar el formulario después del envío
        })
        .catch(error => {
          console.error('Error:', error);
        });
       
      } else {
         alert('Por favor, comprobar que eres humano');
      }
  
     
  
    });
  });
  