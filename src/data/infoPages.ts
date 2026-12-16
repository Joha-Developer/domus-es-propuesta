import { AppRoute } from '../context/RouterContext';

export type InfoPageCategory = 'Ayuda al cliente' | 'Información legal';

export interface InfoPageHighlight {
  label: string;
  value: string;
}

export interface InfoPageSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
}

export interface InfoPageConfig {
  slug: string;
  route: AppRoute;
  category: InfoPageCategory;
  title: string;
  seoTitle: string;
  lead: string;
  updatedLabel: string;
  highlights: InfoPageHighlight[];
  sections: InfoPageSection[];
  hasContactForm?: boolean;
}

export const INFO_PAGES_LIST: InfoPageConfig[] = [
  {
    slug: 'atencion-al-cliente',
    route: '/atencion-al-cliente',
    category: 'Ayuda al cliente',
    title: 'Atención al cliente',
    seoTitle: 'Atención al cliente | Domus-ES',
    lead: 'Resolvemos cualquier consulta sobre tu pedido, seguimiento de envío, pago contra reembolso o garantía desde nuestro equipo de soporte en España.',
    updatedLabel: 'Soporte directo en España · Respuesta < 24 h laborables',
    hasContactForm: true,
    highlights: [
      { label: 'Horario de atención', value: 'Lunes a viernes · 9:00 a 19:00 h' },
      { label: 'Plazo medio de respuesta', value: 'Menos de 24 h laborables' },
      { label: 'Canales de contacto', value: 'Email y WhatsApp de soporte' },
    ],
    sections: [
      {
        id: 'canales-contacto',
        title: '1. Canales directos de atención',
        paragraphs: [
          'Nuestro equipo de atención al cliente atiende en castellano todas las dudas previas a la compra y el seguimiento posventa de los pedidos realizados en **Domus-ES**.',
          'Para agilizar cualquier gestión sobre un envío en curso, indica siempre el **número de pedido** o el **correo electrónico** utilizado al confirmar la compra.',
        ],
        bullets: [
          '**Correo electrónico de soporte:** soporte@domus-es.com (atención prioritaria para pedidos, cambios y garantías).',
          '**WhatsApp de atención al cliente (Demo):** +34 600 000 000 · Solo mensajes escritos en horario comercial.',
          '**Horario de cobertura:** De lunes a viernes laborables, de **09:00 a 19:00 h (CET/CEST)**, excluyendo festivos nacionales y de la Comunidad de Madrid.',
        ],
      },
      {
        id: 'plazos-respuesta',
        title: '2. Plazos de respuesta y seguimiento',
        paragraphs: [
          'Todas las consultas recibidas por correo electrónico o a través del formulario de esta página reciben respuesta en un plazo máximo inferior a **24 horas laborables**.',
          'Si nos escribes en fin de semana o festivo, tu solicitud quedará registrada por orden de llegada y será atendida a primera hora del siguiente día hábil.',
        ],
        callout:
          'Consejo rápido: si necesitas modificar la dirección de entrega antes de que salga el paquete del almacén, escríbenos durante las primeras 4 horas tras confirmar el pedido.',
      },
      {
        id: 'gestiones-habituales',
        title: '3. Gestiones que puedes resolver desde aquí',
        paragraphs: [
          'Centralizamos en un único punto de contacto tanto el soporte informativo como las solicitudes posventa para evitar esperas innecesarias.',
        ],
        bullets: [
          'Consulta de estado y enlace de **seguimiento del envío 48–72 h**.',
          'Modificación puntual de franja o datos de contacto para pedidos **contra reembolso**.',
          'Solicitud de **devolución dentro de los 30 días de prueba** o cambio de unidad.',
          'Tramitación de **garantía legal de 3 años** adjuntando fotografía o vídeo breve de la incidencia.',
        ],
      },
    ],
  },
  {
    slug: 'envios-y-entregas',
    route: '/envios-y-entregas',
    category: 'Ayuda al cliente',
    title: 'Envíos y entregas',
    seoTitle: 'Envíos y entregas 48–72 h | Domus-ES',
    lead: 'Despachamos los pedidos directamente desde almacén en España con envío gratuito para Península y Baleares y entrega estimada en 48–72 horas laborables.',
    updatedLabel: 'Logística nacional · Envío gratuito sin pedido mínimo',
    highlights: [
      { label: 'Preparación en almacén', value: 'En menos de 24 h laborables' },
      { label: 'Entrega estimada', value: '48–72 h Península y Baleares' },
      { label: 'Coste de envío estándar', value: '0,00 € (Gratis)' },
    ],
    sections: [
      {
        id: 'zonas-y-costes',
        title: '1. Ámbito de entrega y gastos de envío',
        paragraphs: [
          'Todos los productos del catálogo de **Domus-ES** se envían con **envío gratuito (0,00 €)** en **España peninsular e Islas Baleares**, sin importe mínimo de compra ni recargos ocultos al finalizar el pedido.',
          'Actualmente las entregas a **Canarias, Ceuta y Melilla** están sujetas a confirmación previa según volumen y despacho aduanero; si deseas consultar disponibilidad, escríbenos a soporte@domus-es.com.',
        ],
      },
      {
        id: 'preparacion-y-plazos',
        title: '2. Preparación y plazos de entrega (48–72 h)',
        paragraphs: [
          'Los pedidos confirmados antes de las **14:00 h** en días laborables se preparan y salen de almacén dentro de las primeras **24 horas laborables**.',
          'El plazo habitual de entrega a domicilio es de **48 a 72 horas laborables** desde la salida del almacén. En campañas puntuales (Black Friday, Navidad o festivos autonómicos), la mensajería puede ampliar el margen en 24 horas adicionales.',
        ],
        bullets: [
          '**Día 0–1 laborable:** Verificación del pedido, embalaje protector y entrega al operador logístico.',
          '**Día 1–2 laborables:** Envío del código de seguimiento por correo electrónico o SMS.',
          '**Día 2–3 laborables:** Reparto en domicilio en horario habitual de mensajería.',
        ],
      },
      {
        id: 'seguimiento-y-ausencia',
        title: '3. Seguimiento y qué ocurre si no estás en casa',
        paragraphs: [
          'En cuanto la agencia de transporte admite tu paquete, recibirás un correo con tu **número de seguimiento** para conocer en todo momento en qué fase se encuentra el reparto.',
          'Si el mensajero acude a tu domicilio y no hay nadie para recibir el paquete, la agencia realizará un **segundo intento de entrega gratuito** o te contactará para acordar una nueva franja o depósito en punto de conveniencia cercano.',
        ],
        callout:
          'Importante en pedidos contra reembolso: ten preparado el importe exacto en efectivo para agilizar la entrega en puerta. El mensajero puede verificar tu nombre y teléfono antes de entregar el paquete.',
      },
    ],
  },
  {
    slug: 'devoluciones-y-reembolsos',
    route: '/devoluciones-y-reembolsos',
    category: 'Ayuda al cliente',
    title: 'Política de devoluciones y reembolsos',
    seoTitle: 'Devoluciones y reembolsos (30 días) | Domus-ES',
    lead: 'Dispones de 30 días naturales desde la recepción del pedido para probar tu producto en casa y solicitar la devolución de forma clara y sin complicaciones.',
    updatedLabel: '30 días de prueba · Desistimiento y devolución en España',
    highlights: [
      { label: 'Plazo de prueba y devolución', value: '30 días naturales desde entrega' },
      { label: 'Reembolso tarjeta / Bizum', value: '3 a 5 días laborables' },
      { label: 'Reembolso contra reembolso', value: 'Transferencia SEPA (IBAN)' },
    ],
    sections: [
      {
        id: 'plazo-y-condiciones',
        title: '1. Plazo de 30 días y estado del producto',
        paragraphs: [
          'En **Domus-ES** ampliamos el derecho legal de desistimiento de 14 días hasta ofrecerte **30 días naturales de prueba** desde que recibes tu pedido en casa.',
          'Para aceptar la devolución, el artículo debe devolverse limpio, sin daños por mal uso y, en la medida de lo posible, con su **embalaje original y todos sus accesorios o manuales**.',
        ],
        bullets: [
          'Por motivos de higiene y salud, los artículos de **cuidado personal** o **contacto directo** desprecintados solo admiten devolución si presentan defecto de fábrica o anomalía previa.',
          'Si el producto llegó golpeado o incompleto durante el transporte, notifícalo en las primeras **48 horas** con fotografías para gestionar una sustitución inmediata sin coste.',
        ],
      },
      {
        id: 'como-solicitar-recogida',
        title: '2. Cómo solicitar la recogida paso a paso',
        paragraphs: [
          'El procedimiento se tramita íntegramente por correo electrónico sin formularios complejos ni llamadas interminables.',
        ],
        bullets: [
          '**Paso 1:** Escríbenos a **soporte@domus-es.com** indicando tu número de pedido y el motivo de la devolución.',
          '**Paso 2:** En menos de 24 h laborables recibirás la confirmación con la etiqueta o la franja de **recogida a domicilio** en España.',
          '**Paso 3:** Protege el paquete en su caja original o una caja exterior cerrada y entrégalo al mensajero.',
          '**Paso 4:** Una vez recibido y verificado en nuestro almacén, activamos el reembolso automáticamente.',
        ],
      },
      {
        id: 'plazos-reembolso',
        title: '3. Plazos y modalidad de reembolso según método de pago',
        paragraphs: [
          'Tras la inspección del artículo en almacén (habitualmente en **24–48 h laborables** desde su llegada), emitimos el abono por el importe íntegro correspondiente a través de la misma vía de compra o por transferencia bancaria cuando el pago fue en efectivo.',
        ],
        bullets: [
          '**Pago con tarjeta (Visa / Mastercard):** Abono directo en la misma tarjeta en **3 a 5 días laborables**, según los tiempos de tu entidad bancaria.',
          '**Pago con Bizum:** Reembolso inmediato o en un máximo de **24 a 72 horas laborables** al mismo número asociado.',
          '**Pago contra reembolso:** Al haberse abonado en efectivo al transportista, te solicitaremos un **número IBAN español** para realizar el ingreso mediante **transferencia bancaria SEPA** en 3 a 5 días laborables.',
        ],
      },
    ],
  },
  {
    slug: 'garantias',
    route: '/garantias',
    category: 'Ayuda al cliente',
    title: 'Información sobre las garantías',
    seoTitle: 'Garantía legal de 3 años en España | Domus-ES',
    lead: 'Todos los artículos vendidos en Domus-ES cuentan con 3 años de garantía legal de conformidad en España conforme al Texto Refundido de la Ley General para la Defensa de los Consumidores y Usuarios (TRLGDCU).',
    updatedLabel: 'Normativa española vigente · Real Decreto-ley 7/2021 (TRLGDCU)',
    highlights: [
      { label: 'Duración de la garantía', value: '3 años desde la entrega' },
      { label: 'Presunción legal de falta de conformidad', value: 'Primeros 2 años' },
      { label: 'Tramitación', value: 'Reparación, sustitución o abono' },
    ],
    sections: [
      {
        id: 'cobertura-legal',
        title: '1. Qué cubre la garantía legal de 3 años',
        paragraphs: [
          'Conforme a la normativa española de protección al consumidor (**TRLGDCU**), respondemos de las faltas de conformidad que se manifiesten durante un plazo de **3 años** desde la fecha de entrega del producto.',
          'La garantía cubre **defectos de fabricación, fallos eléctricos o electrónicos de origen, anomalías en materiales o funcionamiento no acorde** con las especificaciones descritas en la ficha de producto.',
        ],
        bullets: [
          'Durante los **2 primeros años** desde la entrega, se presume salvo prueba en contrario que la falta de conformidad ya existía cuando se entregó el bien.',
          'El consumidor puede elegir entre la **reparación o la sustitución** del producto sin coste alguno (incluida recogida y nuevo envío), salvo que una opción resulte objetivamente imposible o desproporcionada.',
        ],
      },
      {
        id: 'como-tramitar',
        title: '2. Cómo tramitar la garantía con foto o vídeo',
        paragraphs: [
          'Para ofrecer una solución ágil sin obligarte a enviar el producto antes de valorar el caso, realiza una primera verificación visual con nuestro equipo técnico.',
        ],
        bullets: [
          'Envía un correo a **soporte@domus-es.com** con el asunto **Garantía + Nº de pedido**.',
          'Adjunta **2 o 3 fotografías claras** o un **vídeo corto (10–20 segundos)** donde se aprecie el fallo o defecto de funcionamiento.',
          'Nuestro equipo confirmará la cobertura en menos de **24 h laborables** y organizará la recogida, el envío de una unidad nueva o la resolución correspondiente.',
        ],
      },
      {
        id: 'exclusiones',
        title: '3. Supuestos excluidos de la garantía',
        paragraphs: [
          'La garantía legal no cubre incidencias derivadas de causas ajenas a la fabricación o al uso doméstico previsto del artículo.',
        ],
        bullets: [
          'Golpes, caídas, roturas por impacto, exposición indebida a líquidos en productos no sumergibles o sobrecargas eléctricas externas.',
          'Desgaste natural por uso habitual de piezas consumibles (baterías tras su ciclo de vida normal, juntas, cepillos o filtros).',
          'Manipulación interna, desmontaje o reparaciones realizadas por servicios técnicos no autorizados.',
          'Incumplimiento grave de las instrucciones de montaje, limpieza o seguridad incluidas en el manual.',
        ],
      },
    ],
  },
  {
    slug: 'terminos-de-servicio',
    route: '/terminos-de-servicio',
    category: 'Información legal',
    title: 'Términos de servicio',
    seoTitle: 'Términos de servicio | Domus-ES',
    lead: 'Condiciones que regulan el acceso, la navegación y la utilización de la tienda online Domus-ES por parte de los usuarios en España.',
    updatedLabel: 'Plantilla legal demo · Adaptable con [Razón Social / NIF Demo]',
    highlights: [
      { label: 'Precios mostrados', value: 'En euros (€) con IVA incluido' },
      { label: 'Titular plantilla', value: '[Razón Social / NIF Demo]' },
      { label: 'Legislación aplicable', value: 'Derecho español' },
    ],
    sections: [
      {
        id: 'uso-del-sitio',
        title: '1. Objeto y uso correcto del sitio web',
        paragraphs: [
          'Los presentes Términos de Servicio regulan el acceso y uso del sitio web **Domus-ES**, operado bajo plantilla demostrativa por **[Razón Social / NIF Demo]** (*Domus-ES Comercio Digital S.L. — Pendiente de datos fiscales oficiales*).',
          'El usuario se compromete a utilizar la tienda online de forma lícita, diligente y veraz, absteniéndose de introducir pedidos fraudulentos, automatizaciones abusivas o datos de terceros sin autorización.',
        ],
      },
      {
        id: 'productos-precios-iva',
        title: '2. Precios, impuestos y disponibilidad',
        paragraphs: [
          'Todos los precios publicados en el catálogo aparecen expresados en **euros (€) e incluyen el IVA legalmente aplicable** en España en el momento de la compra.',
          'Los gastos de envío estándar a Península y Baleares son **gratuitos (0,00 €)** salvo indicación expresa en contrario antes de confirmar el pedido.',
        ],
        bullets: [
          'Nos reservamos el derecho a actualizar precios, promociones por tiempo limitado o packs de ahorro sin carácter retroactivo sobre pedidos ya confirmados.',
          'En caso de rotura puntual de stock tras la compra, notificaremos al cliente en menos de 24 h laborables para ofrecer entrega alternativa o cancelación con reembolso íntegro inmediato.',
        ],
      },
      {
        id: 'propiedad-intelectual',
        title: '3. Propiedad intelectual e industrial',
        paragraphs: [
          'El diseño editorial, logotipos, código fuente, textos comerciales, diagramas técnicos y material gráfico de **Domus-ES** pertenecen a su titular o cuentan con licencia de uso.',
          'Queda prohibida la reproducción total o parcial, distribución o explotación comercial de los contenidos de este sitio web sin autorización previa y por escrito del titular.',
        ],
      },
      {
        id: 'modificaciones-y-responsabilidad',
        title: '4. Limitación de responsabilidad y actualizaciones',
        paragraphs: [
          'Trabajamos para mantener la disponibilidad continua del sitio y la exactitud de las fichas técnicas. No obstante, no podemos garantizar la ausencia absoluta de interrupciones temporales por mantenimiento técnico o fallos de red ajenos.',
          'Podemos actualizar estos Términos de Servicio para adaptarlos a cambios normativos o mejoras operativas, aplicándose la versión publicada en la fecha de realización de cada pedido.',
        ],
      },
    ],
  },
  {
    slug: 'condiciones-de-contratacion',
    route: '/condiciones-de-contratacion',
    category: 'Información legal',
    title: 'Condiciones generales de contratación',
    seoTitle: 'Condiciones generales de contratación | Domus-ES',
    lead: 'Información precontractual y contractual sobre el proceso de compra, los métodos de pago aceptados, el derecho de desistimiento y la resolución de conflictos.',
    updatedLabel: 'Contratación electrónica (LSSI-CE y TRLGDCU) · Plantilla Demo',
    highlights: [
      { label: 'Métodos de pago', value: 'Contra reembolso, Bizum y Tarjeta' },
      { label: 'Idioma del contrato', value: 'Español (castellano)' },
      { label: 'Desistimiento', value: '30 días naturales ampliados' },
    ],
    sections: [
      {
        id: 'proceso-de-compra',
        title: '1. Proceso de compra y perfección del contrato',
        paragraphs: [
          'El usuario puede seleccionar uno o varios productos del catálogo, elegir formato o pack de unidades y tramitar su compra a través del carrito o del formulario de pedido rápido.',
          'Antes de finalizar, se muestran de forma transparente el **desglose de artículos, el precio total con IVA incluido, el envío gratuito (0,00 €) y el método de pago elegido**. El contrato queda formalizado en el momento en que el cliente confirma el pedido y recibe el número de referencia.',
        ],
      },
      {
        id: 'metodos-de-pago',
        title: '2. Métodos de pago aceptados y seguridad',
        paragraphs: [
          'Para adaptarnos a cada preferencia de compra en España, ofrecemos tres modalidades de pago sin comisiones ni recargos añadidos:',
        ],
        bullets: [
          '**Pago contra reembolso:** El cliente realiza el pedido sin introducir datos bancarios y abona el importe exacto en efectivo al mensajero en el momento de la entrega.',
          '**Bizum:** Pago instantáneo desde la aplicación bancaria del usuario mediante validación segura PSD2 / SCA.',
          '**Tarjeta bancaria (Visa / Mastercard):** Transacción procesada a través de pasarela cifrada SSL/TLS con autenticación reforzada.',
        ],
      },
      {
        id: 'confirmacion-y-factura',
        title: '3. Confirmación del pedido y factura',
        paragraphs: [
          'Tras confirmar la compra, el sistema genera un resumen del pedido con su código identificativo. El cliente puede solicitar su factura simplificada o completa escribiendo a **soporte@domus-es.com** con sus datos fiscales dentro del mismo ejercicio.',
          'La entidad vendedora figurará en la documentación oficial conforme a los datos definitivos de **[Razón Social / NIF Demo]** una vez completado el alta mercantil de la tienda.',
        ],
      },
      {
        id: 'desistimiento-y-litigios',
        title: '4. Derecho de desistimiento y resolución de litigios',
        paragraphs: [
          'El consumidor dispone de **30 días naturales** (superiores al mínimo legal de 14 días) para desistir del contrato sin necesidad de justificación, siguiendo nuestra Política de Devoluciones y Reembolsos.',
          'Para cualquier reclamación amistosa, el comprador puede dirigirse a **soporte@domus-es.com**. Asimismo, conforme al Reglamento (UE) 524/2013, se informa de la existencia de la plataforma europea de resolución de litigios en línea y del sometimiento a los juzgados y tribunales del domicilio del consumidor en España.',
        ],
      },
    ],
  },
  {
    slug: 'politica-de-privacidad',
    route: '/politica-de-privacidad',
    category: 'Información legal',
    title: 'Política de privacidad',
    seoTitle: 'Política de privacidad (RGPD y LOPDGDD) | Domus-ES',
    lead: 'Tratamiento transparente de tus datos personales conforme al Reglamento General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).',
    updatedLabel: 'RGPD (UE) 2016/679 · LOPDGDD · Plantilla informativa',
    highlights: [
      { label: 'Responsable (Demo)', value: '[Razón Social / NIF Demo]' },
      { label: 'Base jurídica', value: 'Ejecución de contrato y consentimiento' },
      { label: 'Derechos', value: 'Acceso, rectificación, supresión y otros' },
    ],
    sections: [
      {
        id: 'responsable-tratamiento',
        title: '1. Responsable del tratamiento',
        paragraphs: [
          'De conformidad con el RGPD y la LOPDGDD, los datos personales facilitados a través de **Domus-ES** serán tratados por **[Razón Social / NIF Demo]** (*Domus-ES Comercio Digital S.L., Pendiente de datos fiscales oficiales*), con domicilio de referencia en **Madrid, España** y correo electrónico de contacto **soporte@domus-es.com**.',
        ],
      },
      {
        id: 'finalidad-y-legitimacion',
        title: '2. Finalidad, datos tratados y legitimación',
        paragraphs: [
          'Únicamente recabamos los datos estrictamente necesarios para tramitar tu compra, entregar el paquete y atender consultas posventa.',
        ],
        bullets: [
          '**Gestión de pedidos y entregas:** Nombre completo, teléfono de contacto para el mensajero, dirección postal completa en España y correo electrónico. *Legitimación: ejecución del contrato de compraventa.*',
          '**Facturación y obligaciones fiscales:** Datos identificativos requeridos por la normativa tributaria española. *Legitimación: cumplimiento de obligación legal.*',
          '**Atención al cliente y garantías:** Historial de incidencias o consultas enviadas a soporte. *Legitimación: ejecución contractual e interés legítimo en mejorar el servicio.*',
          '**Comunicaciones comerciales (si aplica):** Solo en caso de aceptación expresa previa mediante casilla específica. *Legitimación: consentimiento revocable en cualquier momento.*',
        ],
      },
      {
        id: 'conservacion-y-destinatarios',
        title: '3. Conservación y cesión a terceros',
        paragraphs: [
          'Los datos de compra se conservarán durante el tiempo necesario para gestionar el pedido, el periodo de **garantía legal de 3 años** y los plazos fiscales/mercantiles obligatorios en España (habitualmente entre 4 y 6 años).',
          'No vendemos ni cedemos datos a terceros con fines publicitarios. Solo tienen acceso necesario los **operadores logísticos de transporte** (para efectuar la entrega) y las **entidades de pago/pasarela** cuando eliges tarjeta o Bizum.',
        ],
      },
      {
        id: 'derechos-arsulipo',
        title: '4. Derechos ARSULIPO y reclamación ante la AEPD',
        paragraphs: [
          'Puedes ejercer gratuitamente en cualquier momento tus derechos de **Acceso, Rectificación, Supresión, Limitación del tratamiento, Portabilidad y Oposición (ARSULIPO)** enviando un mensaje a **soporte@domus-es.com** indicando el derecho que deseas ejercitar.',
          'Si consideras que el tratamiento no se ajusta a la normativa vigente, tienes derecho a presentar una reclamación ante la **Agencia Española de Protección de Datos (www.aepd.es)**.',
        ],
      },
    ],
  },
  {
    slug: 'politica-de-cookies',
    route: '/politica-de-cookies',
    category: 'Información legal',
    title: 'Política de cookies',
    seoTitle: 'Política de cookies | Domus-ES',
    lead: 'Explicación clara sobre qué son las cookies y tecnologías de almacenamiento local, cuáles utilizamos en Domus-ES y cómo puedes gestionarlas o bloquearlas en tu navegador.',
    updatedLabel: 'LSSI-CE y Guía de Cookies AEPD · Plantilla Demo',
    highlights: [
      { label: 'Cookies técnicas', value: 'Necesarias para carrito y navegación' },
      { label: 'Cookies analíticas', value: 'Opcionales y sujetas a configuración' },
      { label: 'Control total', value: 'Configurable desde el navegador' },
    ],
    sections: [
      {
        id: 'que-son-cookies',
        title: '1. Qué son las cookies y el almacenamiento local',
        paragraphs: [
          'Una cookie es un pequeño archivo de texto que un sitio web guarda en tu navegador para recordar información técnica durante tu visita, como los artículos añadidos al carrito o la navegación entre secciones.',
          'En esta propuesta web, además de cookies técnicas estándar, se utiliza almacenamiento local del navegador (*localStorage*) exclusivamente para conservar los productos que añades a tu carrito mientras navegas.',
        ],
      },
      {
        id: 'tipos-de-cookies',
        title: '2. Categorías de cookies que pueden utilizarse',
        paragraphs: [
          'Clasificamos las cookies según su finalidad técnica o analítica conforme a las directrices de la Agencia Española de Protección de Datos (AEPD):',
        ],
        bullets: [
          '**Cookies técnicas o estrictamente necesarias (Exentas de consentimiento):** Permiten el funcionamiento básico de la tienda, el mantenimiento del carrito de compra, la selección de variante de producto y la seguridad de la sesión.',
          '**Cookies de preferencias o personalización:** Recuerdan elecciones básicas del usuario (por ejemplo, filtros de categoría activos) para evitar repetir acciones en cada pantalla.',
          '**Cookies analíticas o de medición (Opcionales):** En entornos de producción con consentimiento previo, permiten medir de forma agregada páginas visitadas, velocidad de carga y conversión sin identificar directamente al comprador.',
        ],
      },
      {
        id: 'como-gestionarlas',
        title: '3. Cómo desactivar o eliminar cookies desde tu navegador',
        paragraphs: [
          'Puedes permitir, bloquear o eliminar las cookies instaladas en tu equipo en cualquier momento configurando las opciones del navegador que utilices:',
        ],
        bullets: [
          '**Google Chrome:** Configuración → Privacidad y seguridad → Cookies y otros datos de sitios.',
          '**Mozilla Firefox:** Ajustes → Privacidad y seguridad → Cookies y datos del sitio.',
          '**Safari (macOS / iOS):** Ajustes → Safari → Privacidad y seguridad.',
          '**Microsoft Edge:** Configuración → Cookies y permisos de sitio → Administrar y eliminar cookies.',
        ],
        callout:
          'Nota técnica: si bloqueas por completo el almacenamiento local y las cookies técnicas esenciales, funciones como conservar artículos en el carrito entre recargas pueden dejar de operar con normalidad.',
      },
    ],
  },
  {
    slug: 'aviso-legal',
    route: '/aviso-legal',
    category: 'Información legal',
    title: 'Aviso legal',
    seoTitle: 'Aviso legal | Domus-ES',
    lead: 'Información general identificativa del titular del sitio web conforme al artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE).',
    updatedLabel: 'Artículo 10 LSSI-CE · Plantilla lista para completar',
    highlights: [
      { label: 'Titular (Demo)', value: 'Domus-ES Comercio Digital S.L.' },
      { label: 'NIF / CIF', value: '[Razón Social / NIF Demo]' },
      { label: 'Contacto oficial', value: 'soporte@domus-es.com' },
    ],
    sections: [
      {
        id: 'datos-identificativos',
        title: '1. Datos identificativos del titular (Plantilla Demo)',
        paragraphs: [
          'En cumplimiento del deber de información previsto en la Ley 34/2002 (LSSI-CE), se ponen a disposición los campos identificativos del titular del sitio web, actualmente cumplimentados como **datos demostrativos** pendientes de inserción de los registros fiscales definitivos:',
        ],
        bullets: [
          '**Denominación social:** Domus-ES Comercio Digital S.L. *(Pendiente de datos fiscales oficiales)*',
          '**NIF / CIF:** [Razón Social / NIF Demo — Pendiente de asignación definitiva]',
          '**Domicilio social (Demo):** Calle de ejemplo / Domicilio fiscal pendiente, Madrid, España',
          '**Correo electrónico de contacto:** soporte@domus-es.com',
          '**Datos registrales:** [Pendiente de inscripción en el Registro Mercantil correspondiente]',
        ],
      },
      {
        id: 'condiciones-acceso',
        title: '2. Condiciones generales de acceso',
        paragraphs: [
          'El acceso a **Domus-ES** tiene carácter gratuito para el usuario, salvo en lo relativo al coste de la conexión a través de la red de telecomunicaciones contratada por el propio visitante.',
          'La navegación por este sitio atribuye la condición de usuario e implica la aceptación de las disposiciones recogidas en este Aviso Legal, los Términos de Servicio y la Política de Privacidad vigentes en cada momento.',
        ],
      },
      {
        id: 'normativa-y-jurisdiccion',
        title: '3. Normativa aplicable y jurisdicción',
        paragraphs: [
          'El presente Aviso Legal se rige íntegramente por la legislación española vigente, en particular por la **LSSI-CE**, el **TRLGDCU**, el **RGPD** y la **LOPDGDD**.',
          'Para cualquier controversia que pudiera derivarse del acceso o uso del sitio web por parte de consumidores residentes en España, serán competentes los Juzgados y Tribunales del domicilio del usuario consumidor.',
        ],
      },
    ],
  },
];

export const INFO_PAGES_MAP: Record<string, InfoPageConfig> = Object.fromEntries(
  INFO_PAGES_LIST.map((page) => [page.slug, page]),
);

export function getInfoPageByRoute(rawPath: string): InfoPageConfig | null {
  const clean = rawPath.split('?')[0].replace(/\/+$/, '') || '/';
  if (clean === '/') return null;
  const slug = clean.startsWith('/') ? clean.slice(1) : clean;
  if (!slug || slug.includes('/')) return null;
  return INFO_PAGES_MAP[slug] ?? null;
}
