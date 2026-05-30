// main.js - logica principal del sitio

document.addEventListener('DOMContentLoaded', function () {

  // año en el footer
  document.getElementById('anio').textContent = new Date().getFullYear();

  // ---- NOSOTROS ----
  // cargo los parrafos desde datos.js
  var divTexto = document.getElementById('texto-nosotros');
  var htmlParrafos = '';
  for (var i = 0; i < datosNosotros.parrafos.length; i++) {
    htmlParrafos += '<p class="text-muted">' + datosNosotros.parrafos[i] + '</p>';
  }
  divTexto.innerHTML = htmlParrafos;

  // cargo las estadisticas
  var divEstad = document.getElementById('estadisticas-nosotros');
  var htmlEstad = '';
  for (var j = 0; j < datosNosotros.estadisticas.length; j++) {
    var e = datosNosotros.estadisticas[j];
    htmlEstad += '<div class="col-6">' +
      '<div class="card-estadistica">' +
      '<div class="numero">' + e.numero + '</div>' +
      '<div class="etiqueta">' + e.etiqueta + '</div>' +
      '</div></div>';
  }
  divEstad.innerHTML = htmlEstad;


  // ---- SERVICIOS ----
  // funcion para crear una tarjeta de servicio (componente reutilizable)
  function crearTarjeta(servicio) {
    var col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4';

    col.innerHTML =
      '<div class="card tarjeta-servicio">' +
        '<div class="card-body">' +
          '<i class="bi ' + servicio.icono + ' icono-servicio"></i>' +
          '<h5 class="card-title">' + servicio.titulo + '</h5>' +
          '<p class="card-text">' + servicio.descripcion + '</p>' +
          '<button class="btn btn-servicio" data-slug="' + servicio.slug + '">Contáctanos</button>' +
        '</div>' +
      '</div>';

    // al hacer click en contáctanos, selecciona el servicio en el formulario y baja
    var btn = col.querySelector('.btn-servicio');
    btn.addEventListener('click', function () {
      var slug = this.getAttribute('data-slug');
      document.getElementById('servicio').value = slug;
      document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
    });

    return col;
  }

  var contenedorServicios = document.getElementById('contenedor-servicios');
  for (var k = 0; k < datosServicios.length; k++) {
    contenedorServicios.appendChild(crearTarjeta(datosServicios[k]));
  }


  // ---- CARRUSEL DE TESTIMONIOS ----
  var innerCarrusel = document.getElementById('items-carrusel');
  var htmlCarrusel = '';
  for (var t = 0; t < datosTestimonios.length; t++) {
    var activo = (t === 0) ? ' active' : '';
    var test = datosTestimonios[t];
    htmlCarrusel +=
      '<div class="carousel-item' + activo + '">' +
        '<div class="caja-testimonio">' +
          '<p>"' + test.texto + '"</p>' +
          '<p class="nombre">' + test.nombre + '</p>' +
          '<p class="empresa">' + test.empresa + '</p>' +
        '</div>' +
      '</div>';
  }
  innerCarrusel.innerHTML = htmlCarrusel;


  // ---- FAQ ----
  var acordeon = document.getElementById('acordeon-faq');
  var htmlFaq = '';
  for (var f = 0; f < datosFaq.length; f++) {
    var faq = datosFaq[f];
    var idItem = 'faq-' + f;
    var abierto = (f === 0) ? '' : ' collapsed';
    var mostrar = (f === 0) ? ' show' : '';

    htmlFaq +=
      '<div class="accordion-item">' +
        '<h2 class="accordion-header">' +
          '<button class="accordion-button' + abierto + '" type="button" data-bs-toggle="collapse" data-bs-target="#' + idItem + '">' +
            faq.pregunta +
          '</button>' +
        '</h2>' +
        '<div id="' + idItem + '" class="accordion-collapse collapse' + mostrar + '" data-bs-parent="#acordeon-faq">' +
          '<div class="accordion-body">' + faq.respuesta + '</div>' +
        '</div>' +
      '</div>';
  }
  acordeon.innerHTML = htmlFaq;


  // ---- FORMULARIO ----
  var form = document.getElementById('form-contacto');
  var txtMensaje = document.getElementById('mensaje');
  var contador = document.getElementById('contador');
  var resultado = document.getElementById('mensaje-resultado');

  // contador de caracteres
  txtMensaje.addEventListener('input', function () {
    contador.textContent = this.value.length;
  });

  // envío del formulario
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // validacion con bootstrap
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    form.classList.add('was-validated');

    // simulo el envío
    resultado.className = 'alert alert-success';
    resultado.textContent = 'Mensaje enviado. Nos comunicaremos pronto contigo.';
    resultado.classList.remove('d-none');

    form.reset();
    form.classList.remove('was-validated');
    contador.textContent = '0';
  });


  // ---- NAVBAR: resaltar enlace activo al hacer scroll ----
  var secciones = ['inicio', 'nosotros', 'servicios', 'testimonios', 'faq', 'contacto'];

  window.addEventListener('scroll', function () {
    var scrollY = window.scrollY;

    for (var s = 0; s < secciones.length; s++) {
      var sec = document.getElementById(secciones[s]);
      var enlace = document.querySelector('a[href="#' + secciones[s] + '"]');
      if (!sec || !enlace) continue;

      var top = sec.offsetTop - 90;
      var bottom = top + sec.offsetHeight;

      if (scrollY >= top && scrollY < bottom) {
        document.querySelectorAll('.nav-link').forEach(function (a) {
          a.classList.remove('active');
        });
        enlace.classList.add('active');
      }
    }
  });

});
