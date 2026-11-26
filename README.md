# FINANCO · Planos 3D

Herramienta aparte (no es parte del Hub) para que la comisión directiva de FINANCO Cooperativa de Vivienda Ltda. vea y ajuste en 3D las tipologías de vivienda.

- **Dirección:** https://thedomstudioweb.github.io/financo-planos/
- **Acceso:** PIN (por defecto `2611`).
- **Modelos cargados:** Dúplex 80 m², Dúplex Carmener y Proyecto en blanco.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | El editor DOMino Planos 3D con los colores de FINANCO (se genera desde el motor de DOMino). |
| `modelos.js` | Las tipologías. Cada modelo arma sus plantas, ambientes, escalera, balcón y techo. |
| `financo-host.js` | Encabezado, selector de modelos, guardado en el dispositivo y pantalla de PIN. |
| `financo-config.js` | Configuración: el hash del PIN. |
| `img/financo-logo-blanco.png` | Logo blanco del encabezado. |

## Cambiar el PIN

1. Abrí la app, en la consola del navegador ejecutá `__financoHash('NUEVO_PIN')`.
2. Copiá el resultado en `financo-config.js` → `pinHash`.
3. Subí el cambio. El PIN es una barrera simple, no una seguridad fuerte: no cargar datos confidenciales.

## Guardado

Cada modelo se guarda solo en el navegador de quien lo usa (localStorage). «Volver al modelo original» descarta los cambios de ese modelo. Para compartir un plano modificado: exportar PDF o imagen.

## Pendientes

- Ajustar los modelos con los PDF de obra de cada tipología (hoy son esquemas a partir de las láminas de la carpeta de ventas).
- Dúplex Carmener: falta el techo y la «proyección dormitorio».
- Cantidades de obra gruesa: pendiente doble chequeo con FINANCO o el constructor.

---
Desarrollado por The DOM Studio Web · WhatsApp 261-3431216 · thedomstudioweb@gmail.com
