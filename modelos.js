/* Modelos de FINANCO precargados en el editor.
   IMPORTANTE: son esquemas APROXIMADOS, armados a partir de las láminas ilustrativas de la carpeta de ventas
   (renders y plantas generadas con IA). Las medidas se ajustan cuando estén los planos de obra.
   Coordenadas en metros: x hacia la derecha, y hacia abajo. Cada modelo tiene dos plantas (fls). */
(function () {
  var V = function (p) { return p; };
  function planta(n, h, data) { return Object.assign({ n: n, h: h, walls: [], items: [], rooms: [], rails: [], balc: [], roofs: [], stairs: [] }, data); }

  // ── Dúplex 80 m² (una unidad: unos 41 m² por planta) ──────────────────────────
  var d80pb = planta('Planta baja', 2.6, {
    walls: [
      { a: [0, 0], b: [5, 0], o: [{ t: 'win', p: 3.4, w: 1.2, a: 0.9 }] },
      { a: [5, 0], b: [5, 8.2], o: [] },
      { a: [5, 8.2], b: [0, 8.2], o: [{ t: 'win', p: 1.2, w: 1.8, a: 2.15 }, { t: 'door', p: 3.6, w: 0.9 }] },
      { a: [0, 8.2], b: [0, 0], o: [] },
      { a: [1.5, 0], b: [1.5, 1.5], o: [] },
      { a: [1.5, 1.5], b: [0, 1.5], o: [{ t: 'door', p: 0.75, w: 0.7 }] }
    ],
    rooms: [
      { x: 3, y: 4.5, n: 'Living, comedor y cocina', f: 'porcelanato' },
      { x: 0.75, y: 0.75, n: 'Toilette', f: 'ceramico' }
    ],
    items: [
      { k: 'mesada', x: 3.6, y: 0.4, r: 0 }, { k: 'heladera', x: 1.95, y: 0.45, r: 0 },
      { k: 'mesa', x: 3.3, y: 3.0, r: 0 }, { k: 'silla', x: 2.9, y: 2.4, r: 0 }, { k: 'silla', x: 3.7, y: 2.4, r: 0 },
      { k: 'silla', x: 2.9, y: 3.6, r: 180 }, { k: 'silla', x: 3.7, y: 3.6, r: 180 },
      { k: 'sofa', x: 3.2, y: 7.5, r: 180 }, { k: 'planta', x: 4.6, y: 7.8, r: 0 }, { k: 'inodoro', x: 0.5, y: 0.4, r: 0 }
    ],
    stairs: [{ a: [0.55, 7.7], b: [0.55, 3.5], w: 0.9, t: 'recta', turn: 'R', rk: 'barrotes', rh: 0.9 }]
  });
  var d80pa = planta('Planta alta', 2.6, {
    walls: [
      { a: [0, 0], b: [5, 0], o: [{ t: 'win', p: 3.4, w: 1.2, a: 1.2 }] },
      { a: [5, 0], b: [5, 8.2], o: [] },
      { a: [5, 8.2], b: [0, 8.2], o: [{ t: 'door', p: 2.5, w: 1.2 }] },
      { a: [0, 8.2], b: [0, 0], o: [] },
      { a: [1, 8.2], b: [1, 4.6], o: [] },
      { a: [1, 4.6], b: [5, 4.6], o: [{ t: 'door', p: 0.6, w: 0.8 }] },
      { a: [0, 3], b: [5, 3], o: [{ t: 'door', p: 1.6, w: 0.8 }] },
      { a: [2.6, 3], b: [2.6, 4.6], o: [{ t: 'door', p: 0.8, w: 0.7 }] }
    ],
    rooms: [
      { x: 3.3, y: 6.4, n: 'Dormitorio principal', f: 'madera' },
      { x: 3, y: 1.5, n: 'Dormitorio 2', f: 'madera' },
      { x: 3.8, y: 3.8, n: 'Baño', f: 'ceramico' },
      { x: 1.8, y: 3.8, n: 'Paso', f: 'madera' }
    ],
    items: [
      { k: 'cama', x: 3.2, y: 6.5, r: 0 }, { k: 'placard', x: 4.65, y: 6.4, r: 90 },
      { k: 'cama', x: 3.2, y: 1.3, r: 0, w: 1.0, d: 1.9 }, { k: 'placard', x: 4.65, y: 1.5, r: 90 },
      { k: 'inodoro', x: 4.6, y: 3.35, r: 0 }, { k: 'ducha', x: 3.1, y: 4.1, r: 0 }
    ],
    balc: [{ x0: 0, y0: 8.2, x1: 5, y1: 9.4, roof: 0, rk: 'vidrio', h: 1.0, f: 'ceramico' }],
    roofs: [{ x0: 0, y0: 0, x1: 5, y1: 8.2, t: 'plano', ax: 'x', dir: 'S', p: 5, e: 0, m: 'losa', r: 'semi' }]
  });

  // ── Dúplex Carmener (dos plantas en L, con un ala a 45°) ─────────────────────
  var Q1 = [3.85, 0.4], Q2 = [5.95, 2.5], Q3 = [8.55, -0.1], Q4 = [6.45, -2.2], O6 = [3.85, 4.6];
  var cpb = planta('Planta baja', 2.6, {
    walls: [
      { a: [0, 0], b: [3.85, 0], o: [{ t: 'win', p: 2.6, w: 0.6, a: 0.6 }] },
      { a: [3.85, 0], b: Q1, o: [] },
      { a: Q1, b: Q4, o: [{ t: 'win', p: 1.8, w: 1.2, a: 1.2 }] },
      { a: Q4, b: Q3, o: [{ t: 'win', p: 1.48, w: 0.6, a: 0.6 }] },
      { a: Q3, b: Q2, o: [{ t: 'win', p: 2.5, w: 1.2, a: 1.2 }] },
      { a: Q2, b: O6, o: [{ t: 'win', p: 1.5, w: 1.8, a: 2.15 }] },
      { a: O6, b: [3.85, 7.6], o: [{ t: 'win', p: 1.5, w: 1.2, a: 1.2 }] },
      { a: [3.85, 7.6], b: [0, 7.6], o: [{ t: 'win', p: 1.2, w: 1.5, a: 2.15 }, { t: 'door', p: 2.9, w: 0.9 }] },
      { a: [0, 7.6], b: [0, 0], o: [] },
      // cocina integrada al comedor (vano libre) y lavandería en la punta del ala
      { a: Q1, b: Q2, o: [{ t: 'door', p: 1.48, w: 1.5, v: 1 }] },
      { a: [5.533, -1.283], b: [7.633, 0.817], o: [{ t: 'door', p: 1.5, w: 0.8 }] },
      // toilette
      { a: [2, 0], b: [2, 1.4], o: [] }, { a: [2, 1.4], b: [3.2, 1.4], o: [{ t: 'door', p: 0.6, w: 0.7 }] }, { a: [3.2, 1.4], b: [3.2, 0], o: [] }
    ],
    rooms: [
      { x: 1.8, y: 6.0, n: 'Estar y comedor', f: 'porcelanato' },
      { x: 6.4, y: 0.2, n: 'Cocina', f: 'ceramico' },
      { x: 7.03, y: -0.66, n: 'Lavandería', f: 'ceramico' },
      { x: 2.6, y: 0.7, n: 'Toilette', f: 'ceramico' }
    ],
    items: [
      { k: 'mesa', x: 4.4, y: 2.5, r: 0 }, { k: 'silla', x: 4.0, y: 1.95, r: 0 }, { k: 'silla', x: 4.8, y: 1.95, r: 0 },
      { k: 'silla', x: 4.0, y: 3.05, r: 180 }, { k: 'silla', x: 4.8, y: 3.05, r: 180 },
      { k: 'sofa', x: 2.0, y: 6.9, r: 180 }, { k: 'inodoro', x: 2.6, y: 0.35, r: 0 }
    ],
    stairs: [{ a: [0.55, 3.7], b: [0.55, 1.6], w: 0.9, t: 'U', turn: 'R', rk: 'madera', rh: 0.9 }]
  });
  var cpa = planta('Planta alta', 2.6, {
    // techo a cuatro aguas que sigue la forma de la planta alta (incluye el ala a 45°)
    roofs: [{ poly: [[6.45,-2.31],[8.66,-0.1],[3.92,4.63],[3.92,7.67],[-0.07,7.67],[-0.07,-0.07],[3.9,-0.07],[4.07,0.07]], ex: [0,0,0,0,0,0,0,0], x0: -0.07, y0: -2.31, x1: 8.66, y1: 7.67, t: 'cuatro', ax: 'y', dir: 'S', p: 30, e: 0.3, m: 'teja', r: 'semi' }],
    walls: [
      { a: [0, 0], b: [3.85, 0], o: [{ t: 'win', p: 2.9, w: 0.6, a: 0.6 }] },
      { a: [3.85, 0], b: Q1, o: [] },
      { a: Q1, b: Q4, o: [{ t: 'win', p: 1.8, w: 1.2, a: 1.2 }] },
      { a: Q4, b: Q3, o: [] },
      { a: Q3, b: Q2, o: [{ t: 'win', p: 1.8, w: 1.5, a: 1.2 }] },
      { a: Q2, b: O6, o: [{ t: 'win', p: 1.5, w: 1.5, a: 1.2 }] },
      { a: O6, b: [3.85, 7.6], o: [{ t: 'win', p: 1.5, w: 1.2, a: 1.2 }] },
      { a: [3.85, 7.6], b: [0, 7.6], o: [{ t: 'win', p: 1.9, w: 1.5, a: 1.2 }] },
      { a: [0, 7.6], b: [0, 0], o: [] },
      { a: Q1, b: Q2, o: [{ t: 'door', p: 0.7, w: 0.8 }] },
      { a: [0, 4.6], b: [3.85, 4.6], o: [{ t: 'door', p: 2.9, w: 0.8 }] },
      { a: [2, 0], b: [2, 1.6], o: [] }, { a: [2, 1.6], b: [3.85, 1.6], o: [{ t: 'door', p: 0.5, w: 0.7 }] }, { a: [3.85, 1.6], b: Q1, o: [] }
    ],
    rooms: [
      { x: 2.0, y: 6.1, n: 'Dormitorio principal', f: 'madera' },
      { x: 6.6, y: 0.0, n: 'Dormitorio 2', f: 'madera' },
      { x: 2.9, y: 0.8, n: 'Baño', f: 'ceramico' },
      { x: 3.0, y: 3.0, n: 'Paso', f: 'madera' }
    ],
    items: [
      { k: 'cama', x: 2.0, y: 6.2, r: 0 }, { k: 'cama', x: 6.6, y: 0.0, r: 0, w: 1.0, d: 1.9 },
      { k: 'inodoro', x: 3.4, y: 0.35, r: 0 }, { k: 'ducha', x: 2.5, y: 0.5, r: 0 }
    ]
  });

  function modelo(fls) { // arma el estado del editor con la planta baja activa
    var pb = JSON.parse(JSON.stringify(fls[0]));
    return { fls: JSON.parse(JSON.stringify(fls)), pb: 0, cf: 0, walls: pb.walls, items: pb.items, rooms: pb.rooms, rails: pb.rails, balc: pb.balc, roofs: pb.roofs, stairs: pb.stairs, cfg: { slab: 0.2 } };
  }

  window.FINANCO_MODELOS = [
    { id: 'duplex80', n: 'Dúplex 80 m²', d: 'Dos plantas: living, comedor y cocina abajo; dos dormitorios y baño arriba, con balcón. Cada edificio reúne 4 dúplex.', data: function () { return modelo([d80pb, d80pa]); } },
    { id: 'carmener', n: 'Dúplex Carmener', d: 'Dos plantas con distribución en L y un ala a 45°: estar, comedor, cocina, lavandería y toilette abajo; dos dormitorios y baño arriba.', data: function () { return modelo([cpb, cpa]); } },
    { id: 'blanco', n: 'Proyecto en blanco', d: 'Para dibujar una variante o un modelo nuevo desde cero.', data: function () { return { walls: [], items: [], rooms: [], cfg: { slab: 0.2 } }; } }
  ];
})();
