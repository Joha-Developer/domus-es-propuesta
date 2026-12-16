export interface ComparisonPoint {
  id: string;
  area: string;
  before: string;
  after: string;
  impact: string;
}

export const BEFORE_AFTER_ITEMS: ComparisonPoint[] = [
  {
    id: 'cmp-1',
    area: 'Catálogo y 10 categorías reales en Home',
    before: 'Portada sin productos reales visibles ni filtros accionables; el usuario debe adivinar qué vende la tienda.',
    after: 'Home en blanco y negro editorial con las 10 categorías originales de Domus-ES, megamenú estilo cristal y catálogo filtrable.',
    impact: '+ Descubrimiento inmediato',
  },
  {
    id: 'cmp-2',
    area: 'Plantilla base adaptable por color',
    before: 'Landings aisladas con estilos dispares, textos inconsistentes y alto coste de mantenimiento al lanzar nuevos productos.',
    after: 'ProductLandingTemplate única controlada por variables CSS: Brasa en Naranja (#C84B28) y BabyNap en Salvia (#3F7D6B) sobre la misma base.',
    impact: 'Escalabilidad 10x más rápida',
  },
  {
    id: 'cmp-3',
    area: 'Corrección crítica de copy en BabyNap',
    before: 'En la ficha real de BabyNap, las especificaciones y FAQs mostraban texto copiado de otro producto distinto («MimoBack»).',
    after: 'Copy, ficha técnica (0–12 meses, algodón hipoalergénico, lavado 30 °C) y 5 FAQs 100% reales de BabyNap en ES-ES.',
    impact: 'Confianza y cero incoherencias',
  },
  {
    id: 'cmp-4',
    area: 'Coherencia matemática de precios y packs',
    before: 'Descuentos y packs con cifras incoherentes frente al precio unitario y sin desglose claro de ahorro.',
    after: 'Brasa (39,99 € / Pack 2 × 64,99 €) y BabyNap (36,99 € / Pack 2 × 49,99 €, -56%) con cálculos exactos y tabular-nums.',
    impact: 'Credibilidad y ticket medio',
  },
  {
    id: 'cmp-5',
    area: 'Header cristal (Glassmorphism) y móvil',
    before: 'Menú saturado que rompe en dos líneas y buscador recortado o inaccesible en pantallas de 375 px.',
    after: 'Header efecto cristal estilo iOS en 1 sola fila con megamenú de 10 categorías + drawer móvil táctil (44×44 px) y buscador completo.',
    impact: 'Navegación fluida sin cortes',
  },
  {
    id: 'cmp-6',
    area: 'Jerarquía semántica (SEO / A11y)',
    before: 'Hasta 9 etiquetas <h1> dispersas en una sola vista, diluyendo el foco semántico para buscadores y lectores de pantalla.',
    after: 'Exactamente 1 único <h1> en Home (/), Brasa (/brasa) y BabyNap (/babynap), con tipografía estricta (2 fuentes + negritas clave).',
    impact: 'SEO técnico y accesibilidad AA',
  },
  {
    id: 'cmp-7',
    area: 'Conversión dual: Contra Reembolso + Digital',
    before: 'Flujo rígido que fuerza un único método de pago o desacredita opciones digitales para justificar el reembolso.',
    after: 'Pago dual equilibrado: CTA directo Contra Reembolso (sin adelanto) + Carrito global con Bizum y Tarjeta 100% seguros.',
    impact: 'Máxima captura de pedidos',
  },
  {
    id: 'cmp-8',
    area: 'Rendimiento, Lenis y componentes nativos',
    before: 'Scripts heredados pesados, sliders lentos, CLS al cargar banners y botones pegajosos superpuestos al footer.',
    after: 'Imágenes locales fiables, Lenis Smooth Scroll con bloqueo en modales (<dialog>), acordeones nativos (<details>) y Sticky CTA inteligente.',
    impact: 'Core Web Vitals optimizados',
  },
];
