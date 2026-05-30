# Retrospectiva del Equipo - Evaluación U3

Proyecto: Centro de Negocios Santiago SERCOTEC
Fecha: Mayo 2025
Integrante: Mauricio Sepúlveda Medina

---

## ¿Qué salió bien?

- Separar los datos en `datos.js` hizo que el código fuera mucho más ordenado y fácil de actualizar
- Bootstrap ahorró mucho tiempo con el responsive y los componentes base
- El carrusel de testimonios quedó funcionando bien en móvil y escritorio
- El formulario con validación de Bootstrap es fácil de implementar y se ve bien visualmente

## ¿Qué costó más?

- Generar el carrusel dinámicamente desde un arreglo fue más difícil de lo esperado, especialmente marcar el primer slide como activo
- El accordion de FAQ también tuvo un par de errores al principio porque los IDs dinámicos no estaban bien enlazados con los `data-bs-target`

## ¿Qué aprendí?

- Que separar datos y lógica es una buena práctica incluso en proyectos pequeños
- Que `createElement` y `appendChild` me dan más control que solo `innerHTML` cuando necesito agregar eventos a cada elemento
- Que Bootstrap `was-validated` funciona bien si primero se agrega la clase y luego se chequea

## Plan de mejora para la siguiente entrega

| Mejora | Prioridad |
|---|---|
| Reemplazar datos.js por una API real con json-server | Alta |
| Agregar animación de conteo en las estadísticas | Media |
| Implementar modo oscuro | Media |
| Agregar mapa de Google Maps con la dirección | Baja |
| Comprimir imágenes con herramienta online | Alta |
