# Manual interno para Claudio — FINANCO Planos 3D

## Qué es
FINANCO Planos 3D es una app web aparte (no está dentro del Hub de FINANCO) que muestra en plano y en maqueta 3D las tipologías de vivienda de FINANCO Cooperativa de Vivienda. Usa el motor de DOMino Planos 3D con los colores de FINANCO. La desarrolló The DOM Studio Web.

- Dirección: https://thedomstudioweb.github.io/financo-planos/
- Para quién: por ahora, la comisión directiva. Más adelante puede abrirse a asociados o vendedores.
- Acceso: PIN de 4 dígitos (inicial 2611). Se pide una vez por sesión del navegador.

## Modelos
- **Dúplex 80 m²**: dos plantas. Abajo living, comedor y cocina, toilette y escalera recta. Arriba dos dormitorios, baño, pasillo y balcón con baranda de vidrio. Techo de losa plana. Cada edificio reúne 4 dúplex.
- **Dúplex Carmener**: dos plantas con un ala a 45°. Abajo estar y comedor (29,4 m²), cocina (6,1 m²), lavandería (3,1 m²), toilette (1,2 m²) y escalera en U. Arriba dormitorio principal, dormitorio 2 en el ala, baño y pasillo. Techo de tejas a cuatro aguas que sigue la forma de la planta alta (incluida el ala a 45°). Todavía sin la «proyección dormitorio».
- **Proyecto en blanco**: para dibujar desde cero.

Todos son **esquemas aproximados** armados con las láminas de la carpeta de ventas. Las medidas se ajustan con los planos de obra. No reemplazan la documentación del arquitecto.

## Cómo se usa (pantalla nueva, 26/11/2026)
1. Entrar con el PIN. La primera vez se abre el menú con los modelos.
2. **Cambiar de modelo:** tocar el nombre arriba o el botón ☰. Ahí están Dúplex 80 m², Dúplex Carmener y Proyecto en blanco, con su descripción y el aviso de esquema aproximado.
3. **Plano:** ocupa toda la pantalla, con fondo crema y verde FINANCO. Se arrastra para mover y se pellizca para acercar.
4. **Plantas:** píldoras arriba a la izquierda (Planta alta, Planta baja). El «+» abre las opciones de plantas.
5. **2D · 3D · Recorrer:** arriba a la derecha. Recorrer permite caminar la casa y subir por la escalera.
6. **Dock de abajo, por categorías:** Editar (seleccionar, mover, girar, borrar), Construir (pared, curvar, recortar, escalera), Aberturas (puerta, ventana, balcón, baranda), Interior (ambientes y muebles) y Techo.
7. **Al tocar algo** con Seleccionar, aparece una hoja blanca abajo con sus medidas y opciones. La X la cierra.
8. **En 3D:** abajo están Techo, Todas las plantas, 3/4, Superior y pantalla completa. El fondo de la maqueta es verde claro.
9. **Menú ☰:** modelos, plantas, exportar (PDF, imagen del plano, imagen 3D), superficies por ambiente y obra gruesa (ladrillo tradicional, sin precios).
10. Los botones que flotan sobre el plano son de vidrio translúcido. Al arrastrar se vuelven más opacos para que el teléfono no se trabe.

## Maqueta realista, recorrido automático y video (26/11/2026)
- La maqueta 3D tiene luz de sol con sombras, cielo, pasto, vereda y árboles; materiales con textura y relieve (porcelanato, cerámico, madera, revoque); marcos y vidrios en las aberturas; muebles con detalle.
- **Recorrido automático:** botón «Recorrido automático» en la barra de la maqueta o menú ☰ → «Ver recorrido». Entra por la puerta, pasa por cada ambiente (en cada uno gira 360° para mostrarlo entero), sube la escalera, recorre la planta alta y sale al balcón. Dura alrededor de 1 minuto y medio.
- **Video:** menú ☰ → «Video del recorrido» → vertical (celular y redes) u horizontal. Se descarga en MP4, con el nombre del modelo al principio y al final y el nombre de cada ambiente.
- **Calidad:** se elige sola según el equipo; se puede fijar en el menú ☰.

## Techos que siguen la forma de la casa (27/11/2026)
- «Techar toda la casa» sigue el contorno real de las paredes (en L, con alas a 45°, etc.) y, si hay planta arriba, techa solo lo que queda descubierto abajo.
- Con el techo elegido: arrastrar los cuadrados de las esquinas para mover límites, tocar el + de un borde para agregar un punto, «Borrar este punto» para sacarlo.
- Tocar un borde del techo para darle voladizo (0 a 8 m): por ejemplo para cubrir una galería o una cochera, o ponerlo en 0 para sacar un voladizo que sobra.
- Si ya habías abierto el Carmener antes, tocá «Volver al modelo original» en el menú para ver el techo nuevo.

## Guardado
Los cambios se guardan solos en el teléfono o computadora de quien los hace. No se comparten entre personas. «Volver al modelo original» (pide confirmar con un segundo toque) borra los cambios de ese modelo. Para mandar un plano: exportar PDF o imagen.

## Preguntas frecuentes
- *¿Las medidas son exactas?* No. Son aproximadas hasta cargar los PDF de obra.
- *¿Puedo romper el modelo?* No: siempre se puede volver al original.
- *¿Cómo cambio el PIN?* Lo cambia The DOM Studio Web (o Daniel) en `financo-config.js`.
- *¿Muestra precios?* No. Solo superficies y cantidades de materiales de obra gruesa, que todavía requieren doble chequeo.

## Contacto
The DOM Studio Web · WhatsApp 261-3431216 · thedomstudioweb@gmail.com

## Plano medido con Cinta Interior (15/12/2026)
- Desde Cinta Interior (pestaña Plano), el botón «🏠 Abrir en Planos 3D» abre esta app con el plano medido como modelo **«Medido con Cinta»**, primero en la lista de modelos.
- Paredes de 15 cm por su eje, paredes compartidas entre ambientes unidas en una sola, puertas y ventanas donde se marcaron y el nombre de cada ambiente. Muestra la fecha de la medición y la superficie sin paredes.
- Se edita, amuebla, recorre y exporta igual que cualquier modelo. Los cambios se guardan en el celular; una medición nueva desde Cinta reemplaza la anterior.
- Funciona en el mismo celular y navegador donde se midió (el plano pasa por el almacenamiento del navegador).
- También se puede abrir desde un archivo: en el menú, sección **Plano medido**, «Abrir plano medido con Cinta» con el archivo que baja Cinta en «⬇ Para Planos 3D». Sirve si se midió en otro celular.
