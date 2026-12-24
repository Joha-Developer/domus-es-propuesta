import { AppRoute } from '../context/RouterContext';

export type DepartmentId =
  | 'Hogar'
  | 'Salud'
  | 'Para ella'
  | 'Semillas'
  | 'Tecnología'
  | 'Para tu vehículo'
  | 'Cuidado Personal'
  | 'Calzado Ortopédico'
  | 'Para tu mascota'
  | 'Juguetes';

export interface DepartmentMeta {
  id: DepartmentId;
  slug: string;
  label: string;
  tagline: string;
  group: 'Casa y Exterior' | 'Bienestar y Estilo' | 'Uso Diario y Familia';
}

export const DEPARTMENTS: DepartmentMeta[] = [
  {
    id: 'Hogar',
    slug: 'hogar',
    label: 'Hogar',
    tagline: 'Cocina sin humo e iluminación práctica',
    group: 'Casa y Exterior',
  },
  {
    id: 'Salud',
    slug: 'salud',
    label: 'Salud',
    tagline: 'Descanso infantil y alivio muscular',
    group: 'Bienestar y Estilo',
  },
  {
    id: 'Para ella',
    slug: 'para-ella',
    label: 'Para ella',
    tagline: 'Organización y accesorios de diario',
    group: 'Bienestar y Estilo',
  },
  {
    id: 'Semillas',
    slug: 'semillas',
    label: 'Semillas',
    tagline: 'Cultivo doméstico en balcón o cocina',
    group: 'Casa y Exterior',
  },
  {
    id: 'Tecnología',
    slug: 'tecnologia',
    label: 'Tecnología',
    tagline: 'Carga inalámbrica y orden sin cables',
    group: 'Uso Diario y Familia',
  },
  {
    id: 'Para tu vehículo',
    slug: 'para-tu-vehiculo',
    label: 'Para tu vehículo',
    tagline: 'Compresores portátiles y seguridad vial',
    group: 'Uso Diario y Familia',
  },
  {
    id: 'Cuidado Personal',
    slug: 'cuidado-personal',
    label: 'Cuidado Personal',
    tagline: 'Peinado iónico rápido y rutina diaria',
    group: 'Bienestar y Estilo',
  },
  {
    id: 'Calzado Ortopédico',
    slug: 'calzado-ortopedico',
    label: 'Calzado Ortopédico',
    tagline: 'Pisada anatómica y descarga plantar',
    group: 'Bienestar y Estilo',
  },
  {
    id: 'Para tu mascota',
    slug: 'para-tu-mascota',
    label: 'Para tu mascota',
    tagline: 'Bebederos filtrados y descanso animal',
    group: 'Uso Diario y Familia',
  },
  {
    id: 'Juguetes',
    slug: 'juguetes',
    label: 'Juguetes',
    tagline: 'Juego creativo sin pantallas en casa',
    group: 'Uso Diario y Familia',
  },
];

export function getDepartmentBySlug(slug: string): DepartmentMeta | null {
  const normalized = slug.trim().toLowerCase();
  if (!normalized) return null;
  return DEPARTMENTS.find((dept) => dept.slug === normalized) ?? null;
}

export function getDepartmentRoute(deptName: DepartmentId | string): AppRoute {
  const normalized = deptName.trim().toLowerCase();
  const match = DEPARTMENTS.find(
    (dept) =>
      dept.id.toLowerCase() === normalized ||
      dept.label.toLowerCase() === normalized ||
      dept.slug === normalized
  );
  return match ? `/categoria/${match.slug}` : '/';
}

export type ProductVisualKey =
  | 'brasa'
  | 'babynap'
  | 'mandaled'
  | 'joy'
  | 'feura'
  | 'coversoft'
  | 'blackberry'
  | 'bikeaura'
  | 'carheat'
  | 'core'
  | 'amparo'
  | 'comfybots'
  | 'barkstop'
  | 'artbundle'
  | 'cutterpro'
  | 'buzzoff'
  | 'easysmile'
  | 'eyeprint';

export interface Product {
  id: string;
  visualKey: ProductVisualKey;
  name: string;
  shortTitle: string;
  subtitle: string;
  department: DepartmentId;
  price: number;
  compareAt: number;
  discountPct: number;
  rating: string;
  reviewsCount: string;
  accentHex: string;
  image: string;
  route: AppRoute;
}

export const PRODUCTS: Product[] = [
  {
    id: 'brasa-single',
    visualKey: 'brasa',
    name: 'Brasa · Barbacoa portátil de carbón',
    shortTitle: 'Brasa',
    subtitle: 'Carbón activo en 4 min exclusivamente al aire libre: terraza, jardín, balcón ventilado o camping.',
    department: 'Hogar',
    price: 39.99,
    compareAt: 59.99,
    discountPct: 33,
    rating: '4,8',
    reviewsCount: '1.210',
    accentHex: '#C84B28',
    image: '/images/original/brasa/brasa-1.webp',
    route: '/brasa',
  },
  {
    id: 'babynap-single',
    visualKey: 'babynap',
    name: 'BabyNap — Cojín para Bebés',
    shortTitle: 'BabyNap',
    subtitle: '100% algodón hipoalergénico con efecto abrazo antirreflujo (0–12 meses).',
    department: 'Salud',
    price: 36.99,
    compareAt: 56.99,
    discountPct: 35,
    rating: '4,9',
    reviewsCount: '642',
    accentHex: '#3F7D6B',
    image: '/images/original/babynap/babynap-1.jpg',
    route: '/babynap',
  },
  {
    id: 'mandaled-single',
    visualKey: 'mandaled',
    name: 'MandaLed — Lámpara Solar Mandala IP65',
    shortTitle: 'MandaLed',
    subtitle: 'Proyección mandala cálida de 8–12 h con sensor nocturno automático para jardín o terraza.',
    department: 'Hogar',
    price: 29.99,
    compareAt: 39.99,
    discountPct: 25,
    rating: '4,9',
    reviewsCount: '418',
    accentHex: '#B47B15',
    image: '/images/original/mandaled/mandaled-1.webp',
    route: '/mandaled',
  },
  {
    id: 'joy-single',
    visualKey: 'joy',
    name: 'Joy — Cubierta Navideña para Puertas',
    shortTitle: 'Joy',
    subtitle: 'Tejido elástico impermeable (91×203 cm) que se coloca sin pegamento ni clavos.',
    department: 'Hogar',
    price: 29.99,
    compareAt: 39.99,
    discountPct: 25,
    rating: '4,8',
    reviewsCount: '312',
    accentHex: '#B83B3B',
    image: '/images/original/joy/joy-1.jpg',
    route: '/joy',
  },
  {
    id: 'feura-single',
    visualKey: 'feura',
    name: 'Feura — Sartén Mini Wok Hierro Forjado',
    shortTitle: 'Feura',
    subtitle: 'Hierro forjado de 22 cm con superficie antiadherente sin teflón y tapa de madera.',
    department: 'Hogar',
    price: 39.99,
    compareAt: 49.99,
    discountPct: 20,
    rating: '4,9',
    reviewsCount: '528',
    accentHex: '#B85414',
    image: '/images/original/feura/feura-1.webp',
    route: '/feura',
  },
  {
    id: 'coversoft-single',
    visualKey: 'coversoft',
    name: 'CoverSoft — Funda Acolchada de Sofá',
    shortTitle: 'CoverSoft',
    subtitle: 'Tacto borreguito con reverso antideslizante, apta para mascotas y lavado a 30 °C.',
    department: 'Hogar',
    price: 39.99,
    compareAt: 59.99,
    discountPct: 33,
    rating: '4,9',
    reviewsCount: '734',
    accentHex: '#87603B',
    image: '/images/original/coversoft/coversoft-1.webp',
    route: '/coversoft',
  },
  {
    id: 'blackberry-single',
    visualKey: 'blackberry',
    name: 'BlackBerry — Semillas Frambuesa Negra',
    shortTitle: 'BlackBerry',
    subtitle: 'Semillas cosecha 2026 de pulpa dulce para cultivo en maceta, balcón o huerto.',
    department: 'Semillas',
    price: 24.99,
    compareAt: 34.99,
    discountPct: 29,
    rating: '4,8',
    reviewsCount: '289',
    accentHex: '#4D7C0F',
    image: '/images/original/blackberry/blackberry-1.webp',
    route: '/blackberry',
  },
  {
    id: 'bikeaura-single',
    visualKey: 'bikeaura',
    name: 'BikeAura — Luz Trasera LED + Láser',
    shortTitle: 'BikeAura',
    subtitle: '50 lm con proyección de carril láser 6 en 1 recargable por USB e IPX5.',
    department: 'Tecnología',
    price: 39.99,
    compareAt: 59.99,
    discountPct: 33,
    rating: '4,9',
    reviewsCount: '461',
    accentHex: '#C81E2B',
    image: '/images/original/bikeaura/bikeaura-1.webp',
    route: '/bikeaura',
  },
  {
    id: 'carheat-single',
    visualKey: 'carheat',
    name: 'CarHeat — Calentador Ventilador 12V 360°',
    shortTitle: 'CarHeat',
    subtitle: 'Desempañado rápido de parabrisas y doble modo calor/aire para 4 estaciones.',
    department: 'Para tu vehículo',
    price: 34.99,
    compareAt: 54.99,
    discountPct: 36,
    rating: '4,8',
    reviewsCount: '395',
    accentHex: '#C2410C',
    image: '/images/original/carheat/carheat-1.webp',
    route: '/carheat',
  },
  {
    id: 'core-single',
    visualKey: 'core',
    name: 'Core™ — Cojín Ortopédico Coxis y Lumbar',
    shortTitle: 'Core™',
    subtitle: 'Descompresión en «U» de espuma viscoelástica de alta densidad para oficina y coche.',
    department: 'Cuidado Personal',
    price: 39.99,
    compareAt: 59.99,
    discountPct: 33,
    rating: '4,9',
    reviewsCount: '819',
    accentHex: '#27272A',
    image: '/images/original/core/core-1.jpg',
    route: '/core',
  },
  {
    id: 'amparo-single',
    visualKey: 'amparo',
    name: 'Amparo™ — Zapatillas Ortopédicas Mujer',
    shortTitle: 'Amparo™',
    subtitle: 'Ante suave con puntera ancha para juanetes y cierre de velcro regulable.',
    department: 'Calzado Ortopédico',
    price: 36.99,
    compareAt: 49.99,
    discountPct: 26,
    rating: '4,9',
    reviewsCount: '684',
    accentHex: '#18181B',
    image: '/images/original/amparo/amparo-1.avif',
    route: '/amparo',
  },
  {
    id: 'comfybots-single',
    visualKey: 'comfybots',
    name: 'ComfyBots — Botas Polares Impermeables',
    shortTitle: 'ComfyBots',
    subtitle: 'Cuero impermeable, forro polar térmico, plantilla ortopédica y suela antideslizante.',
    department: 'Calzado Ortopédico',
    price: 39.99,
    compareAt: 69.99,
    discountPct: 43,
    rating: '4,9',
    reviewsCount: '547',
    accentHex: '#7A1C24',
    image: '/images/original/comfybots/comfybots-1.webp',
    route: '/comfybots',
  },
  {
    id: 'barkstop-single',
    visualKey: 'barkstop',
    name: 'BarkStop — Tranquilizador Antiladridos USB',
    shortTitle: 'BarkStop',
    subtitle: 'Educación canina por ultrasonido seguro (90 g) con 12 días de autonomía USB.',
    department: 'Para tu mascota',
    price: 34.99,
    compareAt: 54.99,
    discountPct: 36,
    rating: '4,8',
    reviewsCount: '472',
    accentHex: '#D9531E',
    image: '/images/original/barkstop/barkstop-1.webp',
    route: '/barkstop',
  },
  {
    id: 'artbundle-single',
    visualKey: 'artbundle',
    name: 'ArtBundle — Rotuladores Pincel Acrílicos',
    shortTitle: 'ArtBundle',
    subtitle: 'Pintura acrílica Free-Ink multisuperficie base agua no tóxica (Pack 12 o 36).',
    department: 'Juguetes',
    price: 32.99,
    compareAt: 42.99,
    discountPct: 23,
    rating: '4,9',
    reviewsCount: '615',
    accentHex: '#1D3557',
    image: '/images/original/artbundle/artbundle-1.webp',
    route: '/artbundle',
  },
  {
    id: 'cutterpro-single',
    visualKey: 'cutterpro',
    name: 'CutterPro — Cortador de Precisión para Taladro',
    shortTitle: 'CutterPro',
    subtitle: 'Cabezal de doble rueda en acero endurecido con accesorios de montaje para taladro.',
    department: 'Hogar',
    price: 34.99,
    compareAt: 54.99,
    discountPct: 36,
    rating: '4,9',
    reviewsCount: '514',
    accentHex: '#1E4D3B',
    image: '/images/original/cutterpro/cutterpro-1.webp',
    route: '/cutterpro',
  },
  {
    id: 'buzzoff-single',
    visualKey: 'buzzoff',
    name: 'BuzzOff™ — Repelente Eléctrico Ultrasónico',
    shortTitle: 'BuzzOff™',
    subtitle: 'Cobertura ultrasónica de hasta 120 m² sin químicos, seguro para niños y mascotas.',
    department: 'Hogar',
    price: 27.99,
    compareAt: 39.99,
    discountPct: 30,
    rating: '4,8',
    reviewsCount: '489',
    accentHex: '#1D63D8',
    image: '/images/original/buzzoff/buzzoff-1.webp',
    route: '/buzzoff',
  },
  {
    id: 'easysmile-single',
    visualKey: 'easysmile',
    name: 'EasySmile — Carillas Dentales Adaptables',
    shortTitle: 'EasySmile',
    subtitle: 'Carillas estéticas termomoldeables con acabado blanco natural y estuche higiénico.',
    department: 'Salud',
    price: 29.99,
    compareAt: 49.99,
    discountPct: 40,
    rating: '4,8',
    reviewsCount: '637',
    accentHex: '#2E7299',
    image: '/images/original/easysmile/easysmile-1.webp',
    route: '/easysmile',
  },
  {
    id: 'eyeprint-single',
    visualKey: 'eyeprint',
    name: 'EyePrint™ — Delineador dual con sello y punta fina',
    shortTitle: 'EyePrint™',
    subtitle: 'Punta fina flexible y sello angular para un trazo simétrico resistente al agua y al sudor.',
    department: 'Para ella',
    price: 29.99,
    compareAt: 39.99,
    discountPct: 25,
    rating: '4,9',
    reviewsCount: '742',
    accentHex: '#C23B73',
    image: '/images/original/eyeprint/eyeprint-1.webp',
    route: '/eyeprint',
  },
];

export const CATALOG_PRODUCTS = PRODUCTS;

export interface HomeReview {
  id: string;
  author: string;
  city: string;
  product: string;
  rating: number;
  comment: string;
  paymentTag: string;
}

export const HOME_REVIEWS: HomeReview[] = [
  {
    id: 'hr-1',
    author: 'Carmen R.',
    city: 'Madrid',
    product: 'Brasa · Barbacoa portátil de carbón',
    rating: 5,
    comment:
      'La estrenamos en el balcón ventilado y apenas soltó un hilo de humo durante el encendido. El regulador de aire ayuda a mantener la brasa viva sin ensuciar la mesa.',
    paymentTag: 'Contra reembolso',
  },
  {
    id: 'hr-2',
    author: 'Marta B.',
    city: 'Valencia',
    product: 'BabyNap — Cojín para Bebés',
    rating: 5,
    comment:
      'El algodón se nota muy suave desde el primer uso y la funda se lava genial en la lavadora. Nos ha dado mucha tranquilidad en las siestas tras las tomas.',
    paymentTag: 'Bizum',
  },
  {
    id: 'hr-3',
    author: 'Javier M.',
    city: 'Sevilla',
    product: 'Brasa · Barbacoa portátil de carbón',
    rating: 5,
    comment:
      'Enciende rapidísimo con la turbina regulable y luego la parrilla va directa al lavavajillas. Para cenar en la terraza es comodísima.',
    paymentTag: 'Tarjeta',
  },
  {
    id: 'hr-4',
    author: 'Lucía G.',
    city: 'Bilbao',
    product: 'BabyNap — Cojín para Bebés',
    rating: 5,
    comment:
      'La forma ergonómica recoge muy bien a nuestro bebé y la inclinación suave ayuda muchísimo después de cada toma. Además, la funda se quita fácil para lavarla.',
    paymentTag: 'Contra reembolso',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    id: 'h-faq-1',
    question: '¿Cómo funciona el pago contra reembolso?',
    answer:
      'Realizas tu pedido sin introducir tarjeta ni pagar por adelantado. Cuando el mensajero llega a tu domicilio en España peninsular o Baleares, abonas el importe exacto en efectivo al recibir el paquete. Sin recargos ocultos.',
  },
  {
    id: 'h-faq-2',
    question: '¿Cuánto tarda el envío y desde dónde salen los pedidos?',
    answer:
      'Todos los artículos del catálogo salen desde almacén logístico en España en 24 horas laborables y se entregan en un plazo habitual de 48 a 72 horas laborables, con seguimiento por SMS y correo.',
  },
  {
    id: 'h-faq-3',
    question: '¿Puedo pagar con Bizum o Tarjeta si lo prefiero?',
    answer:
      'Sí. Puedes elegir libremente entre pagar contra reembolso al recibirlo, o abonar en el momento con Bizum, Visa o Mastercard mediante pasarela cifrada SSL sin comisiones adicionales.',
  },
  {
    id: 'h-faq-4',
    question: '¿Qué ocurre si el producto no me convence al probarlo?',
    answer:
      'Dispones de 30 días de prueba desde la entrega. Si no cumple tus expectativas, gestionamos la recogida y el reembolso íntegro escribiendo a soporte@domus-es.com.',
  },
  {
    id: 'h-faq-5',
    question: '¿Los precios mostrados incluyen IVA y envío?',
    answer:
      'Sí, todos los precios están expresados en euros con IVA incluido y envío estándar gratuito en España en todos los pedidos.',
  },
];
