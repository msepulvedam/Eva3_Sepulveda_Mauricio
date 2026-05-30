# Eva 3 - Centro de Negocios Santiago SERCOTEC

Evaluación Sumativa Unidad 3 · Desarrollo Frontend · IPSS

---

## Integrante

- Mauricio Sepúlveda Medina (@msepulvedam)

---

## Descripción

Rediseño de la landing page del Centro de Negocios Santiago de SERCOTEC usando Bootstrap 5, HTML, CSS y JavaScript.

---

## Estructura del proyecto

```
sercotec/
├── index.html
├── css/
│   └── estilos.css
├── js/
│   ├── datos.js       (datos del sitio / CMS interno)
│   └── main.js        (lógica y comportamiento)
└── README.md
```

---

## Cómo abrir el proyecto

No necesita servidor ni instalación. Solo:

1. Clonar el repositorio
2. Abrir `index.html` en el navegador

```bash
git clone https://github.com/msepulvedam/eva3_sepulveda_mauricio.git
```

---

## Componentes creados

### Tarjeta de servicio (reutilizable)

La función `crearTarjeta(servicio)` en `main.js` genera una tarjeta por cada servicio. Recibe un objeto con `titulo`, `descripcion`, `icono` y `slug`. El botón "Contáctanos" lleva directo al formulario con el servicio ya seleccionado.

Ejemplo:
```javascript
crearTarjeta({
  titulo: "Asesoría Preventiva",
  descripcion: "...",
  icono: "bi-shield-check",
  slug: "asesoria-preventiva"
});
```

### Carrusel de testimonios

Generado dinámicamente desde `datosTestimonios` en `datos.js` usando Bootstrap 5 Carousel. Funciona en móvil y escritorio.

### CMS interno (datos.js)

Los datos del sitio (nosotros, servicios, testimonios, faq) están separados en `datos.js` para simular una API. Cambiar el contenido no requiere tocar el HTML ni la lógica.

---

## Ramas utilizadas

- `main` — versión final
- `feature/tarjeta-servicio` — componente de tarjeta
- `feature/carrusel` — carrusel de testimonios
- `feature/formulario` — formulario con validaciones
- `feature/carga-dinamica` — secciones generadas desde datos.js

---

## Tecnologías

- HTML5
- CSS3
- Bootstrap 5.3.3
- Bootstrap Icons 1.11.3
- JavaScript (vanilla)
