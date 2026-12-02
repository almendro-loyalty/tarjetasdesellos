export const SITE = 'https://tarjetasdesellos.com';
export const DOMINIO = 'tarjetasdesellos.com';
export const NOMBRE = 'Pliego';
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia. ruta: slug de la página («home» para «/»).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '') || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=tarjetasdesellos.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const NAV = [
  { href: '/plantillas-tarjetas-de-sellos/', label: 'Plantillas' },
  { href: '/tarjetas-de-sellos-para-cafeteria/', label: 'Cafetería' },
  { href: '/tarjetas-de-sellos-para-barberia/', label: 'Barbería' },
  { href: '/medidas-tarjeta-de-sellos/', label: 'Medidas' },
  { href: '/tarjeta-de-sellos-digital/', label: 'Digital' },
];

export const PAGINAS = [
  { href: '/plantillas-tarjetas-de-sellos/', t: 'Plantillas de tarjetas de sellos', d: 'El pliego completo: 12 diseños por oficio, cada uno con su ficha y su archivo editable.' },
  { href: '/tarjetas-de-sellos-para-cafeteria/', t: 'Tarjetas de sellos para cafetería', d: 'Tres diseños y lo que conviene sellar en una barra de café.' },
  { href: '/tarjetas-de-sellos-para-barberia/', t: 'Tarjetas de sellos para barbería', d: 'Tres diseños pensados para visitas cada pocas semanas.' },
  { href: '/medidas-tarjeta-de-sellos/', t: 'Medidas de tarjeta de sellos', d: 'Tamaño final, sangrado, zona segura y cuántas caben en tu hoja.' },
  { href: '/tarjeta-de-sellos-digital/', t: 'Tarjeta de sellos digital', d: 'El mismo diseño, en el celular de tu cliente: qué cambia y qué no.' },
];

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NOMBRE,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
  email: `hola@${DOMINIO}`,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NOMBRE,
  url: `${SITE}/`,
  inLanguage: 'es',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE}${it.path}`,
  })),
});

export const faqLd = (qs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: qs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

export const howToLd = (name: string, steps: { name: string; text: string }[]) => ({
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
});
