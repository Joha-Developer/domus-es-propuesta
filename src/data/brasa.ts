import { ProductLandingConfig } from './landingTypes';

export const BRASA_LANDING_CONFIG: ProductLandingConfig = {
  id: 'brasa',
  seoTitle: 'Brasa · Barbacoa portátil de carbón | Domus-ES',
  productLabel: 'Brasa',
  visualKey: 'brasa',
  cartImage: '/images/original/brasa/brasa-1.webp',
  theme: {
    accent: '#C84B28',
    accentHover: '#A93B1D',
    accentSoft: '#FDF1ED',
    pastelBg: '#FFF4EE',
    bgTint: '#FAF8F5',
    bgSubtle: '#F3EFE9',
    darkBg: '#141413',
    darkSurface: '#1F1E1C',
  },
  galleryBadge: '95% menos humo · 31 cm inox',
  gallerySlides: [
    {
      id: 'brasa-orig-1',
      src: '/images/original/brasa/brasa-1.webp',
      label: 'Vista principal',
      alt: 'Barbacoa de carbón sin humo Brasa vista principal',
    },
    {
      id: 'brasa-orig-5',
      src: '/images/original/brasa/brasa-5.jpg',
      label: 'Mesa exterior',
      alt: 'Barbacoa Brasa cocinando sobre mesa exterior sin humo',
    },
    {
      id: 'brasa-orig-tlp-5',
      src: '/images/original/brasa/brasa-tlp-5.webp',
      label: 'Uso en terraza',
      alt: 'Barbacoa Brasa cocinando carne y verduras en terraza',
    },
    {
      id: 'brasa-orig-3',
      src: '/images/original/brasa/brasa-3.webp',
      label: 'Parrilla inox',
      alt: 'Parrilla inoxidable con elevador sobre las brasas de Brasa',
    },
    {
      id: 'brasa-orig-infog',
      src: '/images/original/brasa/brasa-infog.webp',
      label: 'Resumen visual',
      alt: 'Resumen de características y limpieza de la barbacoa Brasa',
    },
    {
      id: 'brasa-orig-6',
      src: '/images/original/brasa/brasa-6.webp',
      label: 'Medidas y piezas',
      alt: 'Medidas exactas de la barbacoa Brasa y sus piezas desmontables',
    },
  ],
  rating: '4,8',
  reviewsCount: '1.210',
  ratingBars: [
    { stars: 5, pct: 86 },
    { stars: 4, pct: 11 },
    { stars: 3, pct: 2 },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 0 },
  ],
  headline: 'Brasa · Barbacoa portátil de carbón',
  subtitleSegments: [
    { text: 'Diseñada ' },
    { text: 'exclusivamente para uso al aire libre', bold: true },
    { text: ' (terraza, jardín, balcón ventilado o camping). Brasa ' },
    { text: 'separa la grasa del carbón ardiente', bold: true },
    { text: ' y enciende con aire forzado: ' },
    { text: 'lista en 4 minutos', bold: true },
    { text: ' y apta para lavavajillas.' },
  ],
  bullets: [
    {
      icon: 'flame',
      lead: '95% menos humo al aire libre:',
      text: 'depósito de carbón sellado y cuenco recoge-grasas sin goteo.',
    },
    {
      icon: 'wind',
      lead: 'Encendido en 4 minutos:',
      text: 'flujo de aire regulable con 4 pilas AA o cable USB.',
    },
    {
      icon: 'shield',
      lead: 'Carcasa toque frío:',
      text: 'doble pared segura sobre mesas de exterior en terraza, jardín o camping.',
    },
    {
      icon: 'sparkles',
      lead: 'Acero inox desmontable:',
      text: 'parrilla y cubeta listas para limpiar en lavavajillas.',
    },
  ],
  packs: [
    {
      id: 'pack-1',
      cartProductId: 'brasa-single',
      title: '1 × Barbacoa Brasa',
      price: 39.99,
      compareAt: 59.99,
      savingsText: '-33% · Ahorra 20,00 €',
      units: 1,
    },
    {
      id: 'pack-2',
      cartProductId: 'brasa-pack-2',
      title: 'Pack 2 × Barbacoa Brasa',
      price: 64.99,
      compareAt: 119.98,
      savingsText: '-46% · Ahorra 54,99 €',
      units: 2,
    },
  ],
  storyBlocks: [
    {
      id: 'brasa-story-1',
      eyebrow: 'Tecnología antihumo',
      title: 'Menos humo, todo el sabor de la brasa',
      body: 'Su depósito central cerrado evita que la grasa caiga sobre el carbón ardiente (hasta **95% menos humo**). Asa únicamente al aire libre en **terraza, jardín, balcón ventilado o camping** sin molestias.',
      highlights: [
        'Hasta un 95% menos humo visible',
        'Sabor real a carbón vegetal',
        'Exclusiva para uso al aire libre: terraza, jardín, balcón ventilado o camping',
      ],
      image: '/images/original/brasa/brasa-tlp-5.webp',
      imageAlt: 'Barbacoa de carbón sin humo Brasa cocinando en mesa de terraza',
    },
    {
      id: 'brasa-story-2',
      eyebrow: 'Encendido y seguridad',
      title: 'Brasas listas en 4 minutos y carcasa toque frío',
      body: 'El ventilador regulable funciona con **4 pilas AA o USB** para avivar el carbón al instante, mientras su **doble pared térmica** mantiene el exterior templado.',
      highlights: [
        'Alimentación con USB o 4 pilas AA',
        'Doble pared exterior toque frío',
        'Hasta 60 minutos de brasa constante',
      ],
      image: '/images/original/brasa/brasa-infog.webp',
      imageAlt: 'Infografía de encendido rápido, portabilidad y limpieza de Brasa',
    },
    {
      id: 'brasa-story-3',
      eyebrow: 'Diseño portátil y limpieza',
      title: 'Compacta para llevar y fácil de limpiar',
      body: 'Pesa **3,4 kg** e incluye bolsa de transporte para llevarla a cualquier escapada. Al terminar, su cubeta y parrilla de **acero inoxidable** se desmontan en segundos.',
      highlights: [
        'Parrilla y cubeta inox aptas para lavavajillas',
        'Incluye elevador de parrilla y bolsa de transporte',
        'Tamaño compacto ideal para 2 a 4 personas',
      ],
      image: '/images/original/brasa/brasa-4.webp',
      imageAlt: 'Cuerpo y cuenca de carbón en acero inoxidable desmontables de Brasa',
    },
  ],
  demoSection: {
    eyebrow: 'Demostración paso a paso',
    heading: 'Del encendido al lavavajillas en 3 momentos',
    chapters: [
      {
        id: 'ch-1',
        time: '0:00',
        title: 'Montaje y encendido en 4 min',
        subtitle:
          'Añade agua en la base, coloca la cuenca con carbón encendido y ajusta el regulador.',
        caption: 'Paso 1 · Flujo de aire forzado: brasa lista en 4 minutos sin abanicar.',
        image: '/images/original/brasa/brasa-2.webp',
        progressPct: 33,
      },
      {
        id: 'ch-2',
        time: '0:15',
        title: 'Cocina sin goteo ni humareda',
        subtitle:
          'Calor uniforme con elevador de parrilla para reponer carbón cómodamente en cualquier momento.',
        caption: 'Paso 2 · Cero goteo sobre el carbón: cocina carne, verduras o marisco al aire libre.',
        image: '/images/original/brasa/brasa-3.webp',
        progressPct: 68,
      },
      {
        id: 'ch-3',
        time: '0:35',
        title: 'Desmontaje y lavado rápido',
        subtitle:
          'Al enfriar, retira la parrilla y el cuenco de acero inoxidable y lávalos sin esfuerzo.',
        caption: 'Paso 3 · Acero inoxidable desmontable apto para lavavajillas.',
        image: '/images/original/brasa/brasa-4.webp',
        progressPct: 100,
      },
    ],
  },
  specsSection: {
    eyebrow: 'Especificaciones reales',
    heading: 'Ficha técnica de Barbacoa Brasa',
    specs: [
      { label: 'Dimensiones totales', value: '31 cm diámetro × 9,5 cm alto compacto portátil' },
      { label: 'Uso recomendado', value: 'Únicamente al aire libre (terraza, jardín, balcón ventilado o camping)' },
      { label: 'Parrilla y cuenca', value: 'Parrilla 26,5 cm · Cuenca interior 28 cm · Elevador 19 cm' },
      { label: 'Peso neto', value: '3,4 kg (portátil con bolsa incluida)' },
      { label: 'Capacidad recomendada', value: '2 a 4 comensales por carga' },
      { label: 'Materiales', value: 'Acero inoxidable (parrilla y cuba) + carcasa doble pared' },
      { label: 'Ventilador integrado', value: '4 pilas AA o cable USB (compatible powerbank)' },
      { label: 'Combustible compatible', value: 'Carbón vegetal estándar (gel o pastilla)' },
    ],
    boxTitle: 'Todo listo para estrenar en tu caja',
    boxSubtitle: 'Solo necesitas carbón vegetal convencional y 4 pilas AA o una powerbank USB.',
    boxItems: [
      'Parrilla superior de acero inoxidable + elevador metálico',
      'Cestillo perforado de carbón con tapa difusora antigoteo',
      'Cuenco interior recoge-grasas apto para lavavajillas',
      'Cuerpo doble pared con ventilador regulable + cable USB',
      'Bolsa de transporte con asa y manual en español',
    ],
  },
  reviewsSection: {
    heading: 'Cómo la usan en terrazas, balcones ventilados y escapadas',
    categories: ['Todas', 'Balcón ventilado', 'Terraza', 'Camping / Escapada'],
    reviews: [
      {
        id: 'br-1',
        author: 'Alejandro V.',
        city: 'Barcelona',
        category: 'Balcón ventilado',
        rating: 5,
        date: 'Hace 4 días',
        title: 'Cenas en el balcón sin humo ni quejas',
        comment:
          'Vivimos en un piso en el Eixample con balcón estrecho. Al encender suelta un hilo mínimo dos minutos y luego cero humo. Los laterales no queman y se limpia en el lavavajillas.',
        packBought: '1 × Barbacoa Brasa',
      },
      {
        id: 'br-2',
        author: 'Patricia S.',
        city: 'Zaragoza',
        category: 'Terraza',
        rating: 5,
        date: 'Hace 1 semana',
        title: 'Compramos el pack de 2 y lo amortizamos cada domingo',
        comment:
          'Pones una en cada punta de la mesa cuando viene familia y todo el mundo come recién hecho. Llegó en 48 h y lo pagamos al mensajero contra reembolso.',
        packBought: 'Pack 2 × Barbacoa Brasa',
      },
      {
        id: 'br-3',
        author: 'Diego L.',
        city: 'Málaga',
        category: 'Camping / Escapada',
        rating: 5,
        date: 'Hace 2 semanas',
        title: 'Perfecta para la furgoneta con powerbank USB',
        comment:
          'La llevamos de escapada usando una batería externa por USB en lugar de pilas. Pesa poco y en cuatro minutos tienes brasa fuerte.',
        packBought: '1 × Barbacoa Brasa',
      },
      {
        id: 'br-4',
        author: 'Nuria F.',
        city: 'A Coruña',
        category: 'Balcón ventilado',
        rating: 4,
        date: 'Hace 3 semanas',
        title: 'Sabor a carbón real sin olor impregnado',
        comment:
          'Dudaba si tendría fuerza para chuletones o verduras gruesas y calienta muchísimo regulando el dial al máximo.',
        packBought: '1 × Barbacoa Brasa',
      },
    ],
  },
  faqsSection: {
    eyebrow: 'Resuelve tus dudas',
    heading: 'Preguntas frecuentes sobre Brasa',
    faqs: [
      {
        id: 'b-faq-1',
        question: '¿Puedo usarla en interiores o es únicamente para uso al aire libre?',
        answer:
          'Debe usarse únicamente al aire libre (terraza, jardín, balcón ventilado o camping). Aunque reduce el humo visible hasta un 95% porque la grasa no cae sobre el carbón ardiente, toda barbacoa de carbón genera monóxido de carbono y nunca debe utilizarse en estancias cerradas ni en interiores.',
      },
      {
        id: 'b-faq-2',
        question: '¿Funciona con carbón normal de supermercado?',
        answer:
          'Sí. Puedes usar carbón vegetal estándar de encina o quebracho en trozos medianos. Una carga de unos 200–250 g ofrece entre 45 y 60 minutos de brasa constante.',
      },
      {
        id: 'b-faq-3',
        question: '¿Necesita enchufe eléctrico para el ventilador?',
        answer:
          'No. Funciona con 4 pilas AA estándar o conectando el cable USB incluido a cualquier powerbank portátil.',
      },
      {
        id: 'b-faq-4',
        question: '¿Cómo se limpia después de cenar?',
        answer:
          'Cuando se enfría (unos 20 minutos tras apagar el ventilador), la parrilla y el cuenco interior de acero inoxidable salen en segundos y van directos al lavavajillas.',
      },
      {
        id: 'b-faq-5',
        question: '¿Puedo pagarla contra reembolso al recibirla?',
        answer:
          'Sí. Pulsa «Pedir ahora contra reembolso», indica tu dirección en España en 20 segundos y paga al repartidor al recibir el paquete en 48–72 h laborables.',
      },
      {
        id: 'b-faq-6',
        question: '¿Qué garantía y devolución tiene?',
        answer:
          'Dispones de 30 días de prueba y devolución desde la entrega, además de 3 años de garantía legal en España.',
      },
    ],
  },
};
