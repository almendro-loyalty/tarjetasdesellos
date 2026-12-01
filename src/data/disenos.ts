// Galería por oficio. Cada diseño se dibuja en milímetros: 85 × 55 mm final, 3 mm de sangrado.
export const C = { papel: '#F1ECDD', negro: '#151515', azul: '#3B6E8F', naranja: '#E98A2C', gris: '#8F8C84', blanco: '#FFFFFF' };
export const NOMBRE_COLOR: Record<string, string> = {
  '#F1ECDD': 'Papel bond ahuesado', '#151515': 'Negro de registro', '#3B6E8F': 'Azul de plancha offset',
  '#E98A2C': 'Naranja de prueba de color', '#8F8C84': 'Gris de mantilla', '#FFFFFF': 'Blanco del papel',
};

export type Oficio = 'cafeteria' | 'barberia' | 'panaderia' | 'lavanderia' | 'heladeria' | 'estetica';
export const OFICIOS: Record<Oficio, string> = {
  cafeteria: 'Cafetería', barberia: 'Barbería', panaderia: 'Panadería',
  lavanderia: 'Lavandería', heladeria: 'Heladería', estetica: 'Estética',
};

export interface Diseno {
  id: string; oficio: Oficio; estilo: string; casillas: number;
  fondo: string; tinta: string; acento: string; marco: boolean; premio: string;
}

export const DISENOS: Diseno[] = [
  { id: 'caf-clasica', oficio: 'cafeteria', estilo: 'Clásica', casillas: 10, fondo: C.blanco, tinta: C.negro, acento: C.azul, marco: true, premio: 'Tu café número 10 va por la casa' },
  { id: 'caf-plancha', oficio: 'cafeteria', estilo: 'Plancha', casillas: 8, fondo: C.azul, tinta: C.papel, acento: C.naranja, marco: false, premio: 'Al completar: una bebida de regalo' },
  { id: 'caf-registro', oficio: 'cafeteria', estilo: 'Registro', casillas: 12, fondo: C.negro, tinta: C.papel, acento: C.naranja, marco: true, premio: 'Al completar: tu bebida favorita' },
  { id: 'bar-plancha', oficio: 'barberia', estilo: 'Plancha', casillas: 6, fondo: C.azul, tinta: C.papel, acento: C.naranja, marco: true, premio: 'Al sexto corte: arreglo de barba' },
  { id: 'bar-registro', oficio: 'barberia', estilo: 'Registro', casillas: 8, fondo: C.negro, tinta: C.papel, acento: C.naranja, marco: false, premio: 'Al completar: tu corte va por la casa' },
  { id: 'bar-clasica', oficio: 'barberia', estilo: 'Clásica', casillas: 10, fondo: C.blanco, tinta: C.negro, acento: C.azul, marco: true, premio: 'Al completar: un servicio de regalo' },
  { id: 'pan-prueba', oficio: 'panaderia', estilo: 'Prueba', casillas: 10, fondo: C.naranja, tinta: C.negro, acento: C.blanco, marco: true, premio: 'Al completar: una pieza de regalo' },
  { id: 'pan-papel', oficio: 'panaderia', estilo: 'Bond', casillas: 12, fondo: C.papel, tinta: C.negro, acento: C.naranja, marco: true, premio: 'Al completar: tu pan del día va por la casa' },
  { id: 'lav-registro', oficio: 'lavanderia', estilo: 'Registro', casillas: 10, fondo: C.negro, tinta: C.papel, acento: C.azul, marco: true, premio: 'Al completar: una carga de regalo' },
  { id: 'lav-plancha', oficio: 'lavanderia', estilo: 'Plancha', casillas: 8, fondo: C.azul, tinta: C.papel, acento: C.naranja, marco: false, premio: 'Al completar: planchado de regalo' },
  { id: 'hel-prueba', oficio: 'heladeria', estilo: 'Prueba', casillas: 8, fondo: C.naranja, tinta: C.negro, acento: C.blanco, marco: false, premio: 'Al completar: una bola de regalo' },
  { id: 'est-clasica', oficio: 'estetica', estilo: 'Clásica', casillas: 6, fondo: C.blanco, tinta: C.negro, acento: C.naranja, marco: true, premio: 'Al sexto servicio: uno de regalo' },
];

const ICONOS: Record<Oficio, string> = {
  cafeteria: '<path d="M1 3h6v4a2.6 2.6 0 0 1-2.6 2.6H3.6A2.6 2.6 0 0 1 1 7z"/><path d="M7 4h1.2a1.4 1.4 0 0 1 0 2.8H7"/><path d="M3 0.6c0 .8.8.8.8 1.6M5 0.6c0 .8.8.8.8 1.6"/>',
  barberia: '<circle cx="2.4" cy="7.6" r="1.6"/><circle cx="7.6" cy="7.6" r="1.6"/><path d="M3.6 6.4 8.6 0.6M6.4 6.4 1.4 0.6"/>',
  panaderia: '<path d="M0.8 7.6C0.8 3.4 9.2 3.4 9.2 7.6V9H0.8z"/><path d="M3.4 4.4l1 2.2M5.6 4.2l1 2.2"/>',
  lavanderia: '<rect x="1" y="0.6" width="8" height="8.8" rx=".8"/><circle cx="5" cy="5.6" r="2.4"/><path d="M2.4 2.2h1.6"/>',
  heladeria: '<circle cx="5" cy="3.4" r="2.8"/><path d="M2.4 4.6 5 9.6l2.6-5"/>',
  estetica: '<rect x="2.6" y="4" width="4.8" height="5.6" rx=".8"/><path d="M3.8 4V1h2.4v3"/>',
};

const r1 = (n: number) => Math.round(n * 10) / 10;
const estrella = (cx: number, cy: number, R: number) => Array.from({ length: 10 }, (_, k) => {
  const a = -Math.PI / 2 + (k * Math.PI) / 5, rr = k % 2 ? R * 0.42 : R;
  return `${r1(cx + rr * Math.cos(a))},${r1(cy + rr * Math.sin(a))}`;
}).join(' ');

export function geometria(n: number) {
  const filas = n <= 6 ? 1 : 2;
  const cols = Math.ceil(n / filas);
  const ancho = 71; // de x = 7 a x = 78 mm
  const celda = ancho / cols;
  const d = Math.min(r1(celda * (filas === 1 ? 0.8 : 0.74)), 9.5);
  return { filas, cols, celda, d };
}

/** SVG en milímetros con sangrado (viewBox -3 -3 91 61). */
export function tarjetaSVG(x: Diseno, opts: { recorte?: boolean; id?: string } = {}) {
  const { filas, cols, celda, d } = geometria(x.casillas);
  const r = d / 2;
  const ys = filas === 1 ? [34] : [29, 41];
  let cas = '';
  for (let i = 0; i < x.casillas; i++) {
    const fila = Math.floor(i / cols), col = i % cols;
    const cx = r1(7 + celda * col + celda / 2), cy = ys[fila];
    const ultima = i === x.casillas - 1;
    cas += `<circle cx="${cx}" cy="${cy}" r="${r1(r)}" fill="${ultima ? x.acento : 'none'}" stroke="${x.tinta}" stroke-width=".45"/>`;
    if (ultima) cas += `<polygon points="${estrella(cx, cy, r * .6)}" fill="${x.fondo === C.negro || x.fondo === C.azul ? C.negro : x.tinta}"/>`;
  }
  const vb = opts.recorte ? '0 0 85 55' : '-3 -3 91 61';
  const marco = x.marco ? `<rect x="4" y="4" width="77" height="47" fill="none" stroke="${x.tinta}" stroke-width=".3" stroke-dasharray="${x.fondo === C.blanco ? '0' : '1 .8'}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="85mm" height="55mm"${opts.id ? ` id="${opts.id}"` : ''} role="img" aria-label="Tarjeta de sellos ${OFICIOS[x.oficio]}, estilo ${x.estilo}, ${x.casillas} casillas">`
    + `<rect x="-3" y="-3" width="91" height="61" fill="${x.fondo}"/>${marco}`
    + `<g transform="translate(7 7.6) scale(1.05)" fill="none" stroke="${x.acento === C.blanco ? x.tinta : x.acento}" stroke-width=".7" stroke-linecap="round" stroke-linejoin="round">${ICONOS[x.oficio]}</g>`
    + `<text x="19" y="13.4" fill="${x.tinta}" font-family="'Bodoni Moda',Georgia,serif" font-size="6.4">TU NEGOCIO</text>`
    + `<text x="19.2" y="18" fill="${x.tinta}" font-family="'Overpass Mono',monospace" font-size="2.5" letter-spacing=".25">${OFICIOS[x.oficio].toUpperCase()} · TARJETA DE SELLOS</text>`
    + cas
    + `<text x="7" y="${filas === 1 ? 46 : 49.4}" fill="${x.tinta}" font-family="'Overpass Mono',monospace" font-size="2.4">${x.premio}</text>`
    + `</svg>`;
}

export function ficha(x: Diseno) {
  const { d } = geometria(x.casillas);
  const colores = [...new Set([x.fondo, x.tinta, x.acento])];
  return {
    medida: '85 × 55 mm',
    sangrado: '3 mm por lado (archivo de 91 × 61 mm)',
    segura: '4 mm hacia dentro del corte',
    casillas: `${x.casillas} de ${String(d).replace('.', ',')} mm`,
    colores: colores.map((c) => `${NOMBRE_COLOR[c]} ${c}`).join(' · '),
    fondo: x.fondo === C.blanco ? 'Sin fondo (blanco del papel)' : 'A sangre',
  };
}
