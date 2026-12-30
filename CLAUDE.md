# Curso de Química: guía para agentes

Las reglas completas están en el `CLAUDE.md` del repositorio de la página principal (`<usuario>.github.io`, del mismo dueño que este). **Léelo antes de cambiar algo.** La hoja de ruta (`HOJA_DE_RUTA.md`) y el traspaso (`docs/TRASPASO.md`) están en ese mismo repositorio.

## Lo propio de este curso

- Contenido: `lecciones.js` (lecciones, seguridad y experimentos), `preguntas.js` (opción múltiple y clasificar) y `elementos.js` (los 118 elementos, sus usos y las moléculas). `aprender.js` explica más cada lección (ejemplos, ejercicios resueltos, errores y enlaces) y `dibujos.js` tiene un dibujo SVG por lección. `ejercicios.js` arma los ejercicios (los de números se calculan en `EXTRA`), `modelos.js` tiene la balanza de átomos y la escala de pH, `comun/v1/avance.js` de la página principal guarda el avance e `index.html` lo muestra e imprime.
- No hay niveles: el contenido es de 1.º de secundaria y lo ven todos, también primaria. No lo bloquees por curso y explica desde cero cada palabra nueva.
- Las lecciones con `mas:true` vienen del currículo de España y la pantalla lo dice. Cada experimento va con una lección (`l`).
- Una lección nueva lleva también su entrada en `aprender.js` y su dibujo. Los ejercicios resueltos son del mismo tipo que los de práctica: si agregas un tipo de ejercicio, agrega su ejemplo resuelto.
- Antes de poner un enlace, ábrelo y léelo: gratis, en español si se puede, apto para menores y sin experimentos peligrosos.
- La hoja de una lección se reparte sola en páginas (`mostrarBloques`).
- En las preguntas, la respuesta correcta va primero y solo una opción puede ser válida.
- La misma semilla debe dar la misma hoja. Si agregas o cambias preguntas, avisa que las hojas ya impresas con ese número pueden cambiar.
- Los experimentos son con cosas de la cocina, sin fuego, sin frascos cerrados con gas y con un adulto. Nunca uses productos de limpieza.
- El avance vive en `public.progress` con `course = "quimica"`, y en `localStorage` con el prefijo `quimica:`. Si agregas un dato, agrégalo también en `juntar` y `falta` de `comun/v1/avance.js`, y prueba los seis cursos que lo usan.
- El repaso usa las 5 cajas de Inglés. El símbolo del elemento es su nombre en la caja.
- `README.md` dice qué temas están en el plan oficial de Bolivia y cuáles son una propuesta.
- Las preguntas son públicas: sirven para practicar, no para certificados.
- `manual.html` es el manual para quien usa el curso (alumnos y papás); su estilo está en `comun/v1/manual.css` de la página principal. Si cambias un botón, una pantalla o una regla del curso, corrige también el manual. Cabe en dos hojas.

## Lo mínimo, si no puedes abrir las reglas completas

- Habla en español sencillo. "👨" marca lo que decide el papá.
- Este repositorio es público: sin claves secretas, contraseñas, nombres, correos ni datos de usuarios.
- Pregunta antes de cambiar la base de datos, borrar, instalar o publicar. Publica solo lo probado.
- Si aparece una herramienta nueva e importante, propone un material corto para `aprende/` en la página principal (máximo uno por fase).
