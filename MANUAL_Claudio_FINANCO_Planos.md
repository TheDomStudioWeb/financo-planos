# Manual interno para Claudio — FINANCO Planos 3D

## Qué es
FINANCO Planos 3D es una app web aparte (no está dentro del Hub de FINANCO) que muestra en plano y en maqueta 3D las tipologías de vivienda de FINANCO Cooperativa de Vivienda. Usa el motor de DOMino Planos 3D con los colores de FINANCO. La desarrolló The DOM Studio Web.

- Dirección: https://thedomstudioweb.github.io/financo-planos/
- Para quién: por ahora, la comisión directiva. Más adelante puede abrirse a asociados o vendedores.
- Acceso: PIN de 4 dígitos (inicial 2611). Se pide una vez por sesión del navegador.

## Modelos
- **Dúplex 80 m²**: dos plantas. Abajo living, comedor y cocina, toilette y escalera recta. Arriba dos dormitorios, baño, pasillo y balcón con baranda de vidrio. Techo de losa plana. Cada edificio reúne 4 dúplex.
- **Dúplex Carmener**: dos plantas con un ala a 45°. Abajo estar y comedor (29,4 m²), cocina (6,1 m²), lavandería (3,1 m²), toilette (1,2 m²) y escalera en U. Arriba dormitorio principal, dormitorio 2 en el ala, baño y pasillo. Todavía sin techo ni «proyección dormitorio».
- **Proyecto en blanco**: para dibujar desde cero.

Todos son **esquemas aproximados** armados con las láminas de la carpeta de ventas. Las medidas se ajustan con los planos de obra. No reemplazan la documentación del arquitecto.

## Cómo se usa
1. Entrar con el PIN.
2. Elegir el modelo arriba.
3. Plano: tocar y arrastrar para mover, pellizcar para acercar. Herramientas: Pared, Curvar, Puerta, Ventana, Ambiente, Mueble, Mover, Girar, Editar, Baranda, Balcón, Techo, Escalera, Recortar tramo, Borrar, Deshacer.
4. Plantas: botones Planta baja / Planta alta, «+ Planta arriba» y «+ Sótano».
5. Maqueta 3D: arrastrar para girar. Botones Recorrer (caminar adentro, se sube por la escalera), Techo (mostrar u ocultar), Todas las plantas, Superior, 3/4 y Pantalla completa.
6. Exportar: PDF (una página por planta), imagen del plano o imagen 3D.
7. Debajo: superficies por ambiente y cantidades de obra gruesa (ladrillo tradicional, sin precios).

## Guardado
Los cambios se guardan solos en el teléfono o computadora de quien los hace. No se comparten entre personas. «Volver al modelo original» (pide confirmar con un segundo toque) borra los cambios de ese modelo. Para mandar un plano: exportar PDF o imagen.

## Preguntas frecuentes
- *¿Las medidas son exactas?* No. Son aproximadas hasta cargar los PDF de obra.
- *¿Puedo romper el modelo?* No: siempre se puede volver al original.
- *¿Cómo cambio el PIN?* Lo cambia The DOM Studio Web (o Daniel) en `financo-config.js`.
- *¿Muestra precios?* No. Solo superficies y cantidades de materiales de obra gruesa, que todavía requieren doble chequeo.

## Contacto
The DOM Studio Web · WhatsApp 261-3431216 · thedomstudioweb@gmail.com
