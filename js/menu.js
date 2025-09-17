
const imagenMenu = document.getElementById('open--menu');
const menu = document.getElementById('nav-menu');

var estadoOriginal = true;


imagenMenu.addEventListener('click', ()=>{
     // Cambiar la fuente de la imagen
    // imagenMenu.src = '/imagenes/cerrarMenu.png';

     if (estadoOriginal) {
        // Cambiar a la segunda imagen
        imagenMenu.src = '/imagenes/cerrarMenu.png';
        menu.classList.toggle('show');
       
      } else {
        // Volver a la imagen original
        imagenMenu.src = '/imagenes/Menu_100px.png';
        menu.classList.toggle('show');
        
      }
    
      // Invertir el estado para el próximo clic
      estadoOriginal = !estadoOriginal;



   
})

