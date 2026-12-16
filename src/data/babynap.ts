import { ProductLandingConfig } from './landingTypes';

export const BABYNAP_LANDING_CONFIG: ProductLandingConfig = {
  id: 'babynap',
  seoTitle: 'BabyNap — Cojín ergonómico antirreflujo para bebés | Domus-ES',
  productLabel: 'BabyNap',
  visualKey: 'babynap',
  cartImage: '/images/original/babynap/babynap-1.jpg',
  theme: {
    accent: '#3F7D6B',
    accentHover: '#316354',
    accentSoft: '#ECF5F2',
    pastelBg: '#F1F7F4',
    bgTint: '#FAF9F6',
    bgSubtle: '#F2EFE9',
    darkBg: '#18221E',
    darkSurface: '#22302B',
  },
  galleryBadge: '100% algodón · 0 a 12 meses',
  gallerySlides: [
    {
      id: 'bn-orig-1',
      src: '/images/original/babynap/babynap-1.jpg',
      label: 'Vista principal',
      alt: 'Cojín ergonómico BabyNap para bebés en algodón hipoalergénico',
    },
    {
      id: 'bn-orig-2',
      src: '/images/original/babynap/babynap-2.jpg',
      label: 'Efecto abrazo',
      alt: 'Bebé descansando cómodamente con el soporte envolvente BabyNap',
    },
    {
      id: 'bn-orig-3',
      src: '/images/original/babynap/babynap-3.jpg',
      label: 'Tejido algodón',
      alt: 'Detalle del tejido 100% algodón transpirable de BabyNap',
    },
    {
      id: 'bn-orig-4',
      src: '/images/original/babynap/babynap-4.jpg',
      label: 'Soporte postural',
      alt: 'Diseño ergonómico evolutivo BabyNap de 0 a 12 meses',
    },
    {
      id: 'bn-orig-5',
      src: '/images/original/babynap/babynap-5.jpg',
      label: 'Funda lavable',
      alt: 'Funda extraíble y fácil de lavar del cojín BabyNap',
    },
    {
      id: 'bn-orig-6',
      src: '/images/original/babynap/babynap-6.jpg',
      label: 'Portátil',
      alt: 'Cojín BabyNap ligero y portátil para cualquier estancia del hogar',
    },
  ],
  rating: '4,9',
  reviewsCount: '642',
  ratingBars: [
    { stars: 5, pct: 89 },
    { stars: 4, pct: 9 },
    { stars: 3, pct: 2 },
    { stars: 2, pct: 0 },
    { stars: 1, pct: 0 },
  ],
  headline: 'Cojín nido ergonómico para el descanso tranquilo de tu bebé',
  subtitleSegments: [
    { text: 'Diseñado desde el primer día: ' },
    { text: '100% algodón hipoalergénico', bold: true },
    { text: ' con ' },
    { text: 'efecto abrazo antirreflujo', bold: true },
    { text: ' que calma tras cada toma y se lava en lavadora.' },
  ],
  bullets: [
    {
      icon: 'feather',
      lead: '100% algodón hipoalergénico:',
      text: 'tejido suave y transpirable para la piel sensible del recién nacido.',
    },
    {
      icon: 'heart',
      lead: 'Efecto abrazo antirreflujo:',
      text: 'acogida envolvente con inclinación suave tras cada toma.',
    },
    {
      icon: 'shield',
      lead: 'Evolutivo (0 a 12 meses):',
      text: 'se adapta al crecimiento durante todo su primer año.',
    },
    {
      icon: 'sparkles',
      lead: 'Portátil y funda lavable:',
      text: 'cremallera oculta para lavar en frío en minutos.',
    },
  ],
  packs: [
    {
      id: 'bn-pack-1',
      cartProductId: 'babynap-single',
      title: '1 × Cojín BabyNap',
      price: 36.99,
      compareAt: 56.99,
      savingsText: '-35% · Ahorra 20,00 €',
      units: 1,
    },
    {
      id: 'bn-pack-2',
      cartProductId: 'babynap-pack-2',
      title: 'Pack 2 × Cojín BabyNap',
      price: 49.99,
      compareAt: 113.98,
      savingsText: '-56% · Ahorra 63,99 €',
      units: 2,
    },
  ],
  storyBlocks: [
    {
      id: 'babynap-story-1',
      eyebrow: 'Efecto abrazo',
      title: 'El descanso que tu bebé (y tú) necesitáis',
      body: 'Su contorno acogedor simula el abrazo contenedor de mamá y papá, aportando **calma inmediata** y reduciendo los sobresaltos para disfrutar de siestas más serenas.',
      highlights: [
        'Efecto abrazo que calma al instante',
        'Reduce sobresaltos durante la siesta',
        'Ideal desde los primeros días en casa',
      ],
      image: '/images/original/babynap/babynap-2.jpg',
      imageAlt: 'Bebé descansando serenamente con el efecto abrazo envolvente de BabyNap',
    },
    {
      id: 'babynap-story-2',
      eyebrow: 'Bienestar postural',
      title: 'Postura cómoda y algodón 100% hipoalergénico',
      body: 'Diseño ergonómico **antirreflujo** de **0 a 12 meses**, confeccionado en **algodón puro transpirable** muy suave y respetuoso con la piel del recién nacido.',
      highlights: [
        'Diseño postural ergonómico antirreflujo',
        'Algodón 100% hipoalergénico y transpirable',
        'Apto de 0 a 12 meses',
      ],
      image: '/images/original/babynap/babynap-3.jpg',
      imageAlt: 'Detalle de postura cómoda y tejido 100% algodón hipoalergénico de BabyNap',
    },
    {
      id: 'babynap-story-3',
      eyebrow: 'Portátil y lavable',
      title: 'Descanso cómodo en cualquier estancia o viaje',
      body: 'Con menos de **1 kg** de peso, puedes moverlo entre el salón, la habitación o llevarlo de viaje, y lavar su funda en lavadora en ciclo suave cuando lo necesites.',
      highlights: [
        'Ultraligero para llevar de viaje',
        'Funda suave lavable en agua fría',
        'Mantiene su forma lavado tras lavado',
      ],
      image: '/images/original/babynap/babynap-4.jpg',
      imageAlt: 'Cojín nido BabyNap portátil y lavable listo para cualquier estancia',
    },
  ],
  demoSection: {
    eyebrow: 'Uso diario en casa',
    heading: 'Así se integra BabyNap en tu rutina diaria',
    chapters: [
      {
        id: 'bn-ch-1',
        time: '0:00',
        title: 'Tras la toma',
        subtitle:
          'Recuesta al bebé sobre el núcleo ergonómico tras comer para favorecer una postura serena.',
        caption: 'Momento 1 · Efecto abrazo suave y apoyo postural tras las tomas.',
        image: '/images/original/babynap/babynap-2.jpg',
        progressPct: 33,
      },
      {
        id: 'bn-ch-2',
        time: '0:15',
        title: 'Siestas supervisadas',
        subtitle:
          'Ten al bebé siempre cerca en el salón o habitación sobre algodón fresco y transpirable.',
        caption: 'Momento 2 · Tejido 100% algodón hipoalergénico para pieles sensibles.',
        image: '/images/original/babynap/babynap-4.jpg',
        progressPct: 68,
      },
      {
        id: 'bn-ch-3',
        time: '0:35',
        title: 'Lavado y transporte',
        subtitle:
          'Desenfunda la cubierta con cremallera oculta para lavarla en ciclo suave o llévalo contigo.',
        caption: 'Momento 3 · Ligero, portátil y lavable en lavadora a 30 °C.',
        image: '/images/original/babynap/babynap-6.jpg',
        progressPct: 100,
      },
    ],
  },
  specsSection: {
    eyebrow: 'Especificaciones reales de BabyNap',
    heading: 'Ficha técnica y cuidados del cojín BabyNap',
    specs: [
      { label: 'Edad recomendada', value: '0 a 12 meses (diseño evolutivo)' },
      { label: 'Tejido exterior', value: '100% algodón hipoalergénico transpirable' },
      { label: 'Relleno interior', value: 'Fibra hueca siliconada hipoalergénica' },
      { label: 'Ergonomía', value: 'Contorno efecto abrazo con apoyo antirreflujo' },
      { label: 'Lavado', value: 'Funda extraíble con cremallera oculta (ciclo suave 30 °C)' },
      { label: 'Peso y transporte', value: 'Ultraligero (< 1 kg), fácil de mover o llevar de viaje' },
      { label: 'Seguridad de uso', value: 'Uso recomendado siempre bajo supervisión adulta' },
    ],
    boxTitle: 'Listo para usar desde que abres la caja',
    boxSubtitle: 'Enviado en embalaje higiénico sellado desde nuestro almacén en España.',
    boxItems: [
      'Cojín nido ergonómico BabyNap con relleno transpirable integrado',
      'Funda exterior 100% algodón hipoalergénico con cremallera oculta',
      'Bolsa protectora reutilizable para almacenaje o viaje',
      'Guía rápida de uso, postura y lavado en español',
    ],
  },
  reviewsSection: {
    heading: 'Opiniones de madres y padres en España',
    categories: ['Todas', 'Recién nacido (0–3 m)', 'Antirreflujo', 'Viajes y lavado'],
    reviews: [
      {
        id: 'bn-r-1',
        author: 'Laura P.',
        city: 'Madrid',
        category: 'Recién nacido (0–3 m)',
        rating: 5,
        date: 'Hace 3 días',
        title: 'Nuestro mejor aliado desde la primera semana',
        comment:
          'Nuestra hija se despertaba enseguida al pasarla de brazos al sofá. Con BabyNap se queda recogida y tranquila mientras comemos. El algodón es súper suave.',
        packBought: '1 × Cojín BabyNap',
      },
      {
        id: 'bn-r-2',
        author: 'Beatriz y Raúl',
        city: 'Valencia',
        category: 'Antirreflujo',
        rating: 5,
        date: 'Hace 1 semana',
        title: 'Se nota muchísimo tras las tomas',
        comment:
          'Nuestro peque regurgitaba bastante después de mamar y tenerlo recostado aquí unos minutos le ayuda un montón. Pedimos el pack de 2 para casa de los abuelos.',
        packBought: 'Pack 2 × Cojín BabyNap',
      },
      {
        id: 'bn-r-3',
        author: 'Sofía M.',
        city: 'Sevilla',
        category: 'Viajes y lavado',
        rating: 5,
        date: 'Hace 2 semanas',
        title: 'Funda fácil de quitar y perfecta tras lavar',
        comment:
          'Lo hemos lavado ya cuatro veces a 30 grados y la tela sigue igual de mullida y sin bolitas. Pesa poquísimo para llevarlo el fin de semana.',
        packBought: '1 × Cojín BabyNap',
      },
      {
        id: 'bn-r-4',
        author: 'Elena G.',
        city: 'Bilbao',
        category: 'Viajes y lavado',
        rating: 5,
        date: 'Hace 3 semanas',
        title: 'Envío en 48 h pagado contra reembolso',
        comment:
          'Nos dio confianza pagarlo al mensajero al llegar a casa. Vino perfectamente precintado y tal cual las fotos.',
        packBought: 'Pack 2 × Cojín BabyNap',
      },
    ],
  },
  faqsSection: {
    eyebrow: 'Dudas de madres y padres',
    heading: 'Preguntas frecuentes sobre BabyNap',
    faqs: [
      {
        id: 'bn-faq-1',
        question: '¿Hasta qué edad se puede utilizar BabyNap?',
        answer:
          'Acompaña al bebé desde el nacimiento (0 meses) hasta los 12 meses aproximadamente, adaptándose a su crecimiento.',
      },
      {
        id: 'bn-faq-2',
        question: '¿Cómo se lava la funda?',
        answer:
          'La funda exterior de algodón 100% tiene una cremallera oculta para extraerla en segundos y lavarla a máquina en agua fría o ciclo suave a 30 °C.',
      },
      {
        id: 'bn-faq-3',
        question: '¿Da calor o irrita la piel del recién nacido?',
        answer:
          'No. Tanto la funda de algodón hipoalergénico como el relleno interior son altamente transpirables para evitar exceso de sudoración.',
      },
      {
        id: 'bn-faq-4',
        question: '¿Dónde se recomienda colocar el cojín?',
        answer:
          'Sobre una superficie plana, firme y estable bajo supervisión adulta. No sustituye al colchón firme reglamentario para el sueño nocturno sin vigilancia.',
      },
      {
        id: 'bn-faq-5',
        question: '¿Puedo pagarlo contra reembolso o devolverlo?',
        answer:
          'Sí. Ofrecemos pago contra reembolso, Bizum y tarjeta, con envío gratis en 48–72 h en España y 30 días de prueba para devolverlo sin complicaciones.',
      },
    ],
  },
};
