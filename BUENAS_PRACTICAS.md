# Buenas Prácticas - Desarrollo Frontend con Bootstrap 5

Proyecto: Centro de Negocios Santiago SERCOTEC
Evaluación: Unidad 3 - Desarrollo Frontend - IPSS

---

## 1. Nombres de clases en kebab-case

Usar nombres descriptivos separados con guiones. Evitar nombres cortos o sin sentido.

Bien:
```css
.tarjeta-servicio { }
.hero-seccion { }
.btn-verde { }
```

Mal:
```css
.ts { }
.h1 { }
.boton2 { }
```

---

## 2. Separar el HTML, CSS y JS en archivos distintos

No mezclar estilos o scripts dentro del HTML. Cada archivo tiene su responsabilidad.

- `index.html` → solo estructura
- `css/estilos.css` → solo apariencia
- `js/main.js` → solo comportamiento
- `js/datos.js` → solo datos

---

## 3. Separar los datos de la lógica

Los textos, listas y contenidos van en `datos.js`, no mezclados con el código. Así es más fácil actualizar el sitio sin tocar la lógica.

```javascript
// datos.js
var datosServicios = [
  { titulo: "Asesoría Preventiva", ... }
];

// main.js
for (var i = 0; i < datosServicios.length; i++) {
  // generar tarjeta...
}
```

---

## 4. Usar addEventListener dentro de DOMContentLoaded

Siempre esperar a que el HTML esté cargado antes de ejecutar el JavaScript.

Bien:
```javascript
document.addEventListener('DOMContentLoaded', function () {
  var btn = document.getElementById('mi-boton');
  btn.addEventListener('click', function () { ... });
});
```

Mal:
```html
<button onclick="hacerAlgo()">Click</button>
```

---

## 5. Componentes reutilizables

Crear funciones que generen elementos del DOM. Si necesito varias tarjetas iguales, uso una función y la llamo con distintos datos.

```javascript
function crearTarjeta(servicio) {
  var col = document.createElement('div');
  col.innerHTML = '...';
  return col;
}
```

---

## 6. Validar formularios con Bootstrap

Usar `novalidate` en el form y `checkValidity()` para controlar cuándo mostrar los errores.

```javascript
form.addEventListener('submit', function (e) {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    return;
  }
  // procesar...
});
```

---

## 7. Accesibilidad básica

Agregar texto alternativo en imágenes, usar etiquetas semánticas (`nav`, `section`, `footer`) y asegurarse de que el formulario tenga `label` para cada campo.

```html
<label for="nombre">Nombre</label>
<input type="text" id="nombre" required />
```

---

## 8. Imágenes optimizadas

Comprimir imágenes antes de subirlas. Usar atributo `loading="lazy"` para que se carguen solo cuando el usuario llega a ellas.

```html
<img src="foto.jpg" alt="descripción" loading="lazy" />
```

---

## 9. Colores consistentes

Definir los colores principales del proyecto y usarlos siempre igual. En este proyecto el verde principal es `#1a5c38`.

---

## 10. Comentarios útiles en el código

Comentar las partes importantes del JS para que cualquier persona del equipo entienda qué hace cada bloque.

```javascript
// cargo las tarjetas de servicio desde datos.js
for (var k = 0; k < datosServicios.length; k++) {
  contenedorServicios.appendChild(crearTarjeta(datosServicios[k]));
}
```
