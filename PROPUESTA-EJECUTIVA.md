# Propuesta Ejecutiva de Rediseño y Optimización CRO — `domus-es.com` (v2)

**Elaborado por:** Joha IA Studio  
**Cliente / Proyecto:** Domus España (`domus-es.com`) — Home Multipropósito y Sistema de Plantilla Base de Landing Adaptable (**Brasa** y **BabyNap**)  
**Propósito:** Diagnóstico técnico-comercial, demostración interactiva navegable (*Antes vs. Después*) y hoja de ruta de implementación sobre la infraestructura actual de WordPress + Breakdance para recuperar conversión y mejorar el ROAS.

---

## 1. Resumen Ejecutivo

Actualmente, `domus-es.com` y sus landings de producto (**Brasa** y **BabyNap**) están sufriendo fugas directas de conversión en el tráfico pagado y orgánico debido a fricciones de diseño, inconsistencias comerciales, errores críticos de contenido y sobrecarga técnica. Los visitantes que llegan desde anuncios o navegan a la página principal encuentran señales contradictorias (plazos de envío incompatibles, precios incoherentes por unidad frente a pack, acordeones con texto de otro producto, modismos lingüísticos ajenos al mercado español y fallos visibles en móvil) que erosionan la confianza justo antes de pulsar el botón de compra.

Esta propuesta v2 presenta un **rediseño integral enfocado en negocio y ROAS**, acompañado de una **demo interactiva navegable en vivo**, que conserva al 100 % la identidad de Domus como **tienda multipropósito en España con pago contra reembolso (COD)**:
* **Home Multipropósito en Blanco y Negro Editorial** para convivir armónicamente con productos de cualquier gama cromática.
* **Sistema de Plantilla Base de Landing Adaptable por Color**, demostrado en vivo sobre dos verticales reales (`Brasa` en Naranja Brasa y `BabyNap` en Salvia/Arena), preparado para replicarse directamente sobre WordPress + WooCommerce + Breakdance.

---

## 2. Diagnóstico Verificado (Estado Actual — *Antes*)

### Stack tecnológico detectado
* **CMS y E-commerce:** WordPress + WooCommerce.
* **Maquetador visual:** Breakdance v3.0.1.
* **Flujo de compra / carrito:** Instantio / WooInstant Pro.

### Fugas críticas en la Home (`domus-es.com/`)
1. **Ausencia de catálogo visible:** La portada no expone productos reales ni categorías explorables en primera pantalla, obligando al usuario a buscar o adivinar qué vende la tienda.
2. **Texto incrustado en imagen generada por IA:** El mensaje principal depende de texto rasterizado dentro de la imagen hero, perdiendo nitidez en pantallas móviles, indexación SEO y accesibilidad.
3. **Menú saturado en 2 filas:** Barra superior con **11 ítems repartidos en 2 filas** (las 10 categorías de la tienda más el enlace de contacto/dudas), lo que añade ruido visual y dificulta la navegación por departamentos.
4. **Buscador inutilizable en móvil:** En resoluciones móviles el campo de búsqueda aparece cortado literalmente como **`"Bu"`**, transmitiendo sensación de sitio inacabado.
5. **Desconexión visual con las landings:** La estética de la Home no guarda coherencia estructural con las landings de campaña, generando ruptura de marca cuando el usuario navega desde un anuncio hacia la tienda.
6. **Contradicción en promesas de envío:** Conviven mensajes contradictorios entre entrega en **48/72 horas** y entrega **"al día siguiente"**, debilitando la credibilidad logística del pago contra reembolso.

### Fugas críticas en la Landing de Producto — Brasa
1. **Jerarquía SEO y semántica rota:** Presencia de **9 etiquetas `<h1>`** en una misma página, diluyendo la relevancia temática y afectando el posicionamiento.
2. **Precios tachados incoherentes en el pack de 2 unidades:** La relación entre el precio original tachado y la oferta del pack de 2 unidades presenta inconsistencias matemáticas frente a la unidad individual, lo que genera desconfianza inmediata al comparar opciones.
3. **Iconografía despareja:** Iconos de beneficios y garantías con tamaños dispares que oscilan entre **19 px y 39 px**, rompiendo el ritmo visual de la lectura.
4. **Reseñas estáticas en PNG y copy no localizado:** Las valoraciones están insertadas como imágenes PNG estáticas (sin sistema real de reseñas estructuradas) y emplean **copy con expresiones LATAM** en una tienda dirigida al comprador de España.
5. **Contenedores multimedia rotos:** Presencia de **5 etiquetas `<video>` vacías**, generando huecos o cargas fallidas en el recorrido comercial.
6. **Sobrecarga de librerías y fuentes:** Carga simultánea y redundante de **2 instancias de Swiper + Owl Carousel + 3 versiones/cargas de Font Awesome + 6 Google Fonts**, penalizando la velocidad de carga y el rendimiento en tráfico móvil.
7. **Footer sin respaldo legal ni confianza:** Pie de página carente de datos fiscales visibles y elementos claros de confianza para respaldar compras contra reembolso o digitales.

### Fallo crítico en la Landing de Producto — BabyNap (`domus-es.com/babynap-cojin-para-bebes/`)
1. **Contenido erróneo de otro producto en especificaciones y FAQs:** Los **7 acordeones de especificaciones y preguntas frecuentes (FAQs)** de BabyNap contienen texto copiado por error de otro producto distinto (**MimoBack**), destruyendo la credibilidad del comprador en una categoría especialmente sensible como puericultura/bebés.
2. **Falta de sistema visual propio replicable:** Ausencia de una plantilla base estandarizada que permita adaptar paleta de color, packs y contenidos por producto sin arrastrar errores de clonación manual en Breakdance.

---

## 3. La Propuesta v2 (*Después* — Demo Interactiva Navegable)

Para evaluar el impacto real antes de intervenir producción, **Joha IA Studio** ha construido una **demo interactiva navegable** que permite experimentar la Home y dos landings en vivo construidas sobre una misma **plantilla base adaptable por color**.

### Comparativa Antes vs. Después

| Área de impacto | Antes (Estado actual verificado) | Después (Propuesta v2 — Joha IA Studio) |
| :--- | :--- | :--- |
| **Identidad de la Home** | Sin catálogo visible; texto incrustado en imagen IA | **Home Multipropósito en Blanco y Negro Editorial**, neutra para convivir con productos de distintos colores |
| **Header y Navegación** | Menú de 11 ítems en 2 filas; buscador cortado como `"Bu"` | **Header con efecto cristal estilo iPhone (glassmorphism)**, **Megamenú** con las **10 categorías originales** + `¿Tienes alguna duda?` y buscador móvil funcional |
| **Tipografía y Scroll** | Exceso de **6 Google Fonts** y scroll estándar rígido | Solo **2 tipografías** (`Instrument Serif` + `Plus Jakarta Sans` con énfasis en negrita) y **Lenis Smooth Scroll** |
| **Arquitectura de Landings** | Landings inconexas con errores de clonación manual | **Sistema de Plantilla Base de Landing Adaptable por Color** demostrado en 2 demos en vivo (`Brasa` y `BabyNap`) |
| **Brasa (`/brasa`)** | 9 `<h1>`, precios incoherentes en pack 2 uds., copy LATAM | Tema **Naranja Brasa (`#C84B28`)**, imágenes originales + mejora lifestyle, precios coherentes (**`39,99 €` / `Pack 2 × 64,99 €`**) y 1 único `<h1>` |
| **BabyNap (`/babynap`)** | 7 acordeones de especificaciones y FAQs con texto copiado de *MimoBack* | Misma plantilla base con tema **Salvia/Arena (`#3F7D6B` / `#FAF9F6`)**, imágenes originales armonizadas, precios coherentes (**`36,99 €` / `Pack 2 × 49,99 €`**) y **corrección integral de los 7 acordeones** |
| **Promesa logística y Checkout** | Contradicción entre 48/72h y "al día siguiente"; flujo rígido | **Timeline dinámico España**, **carrito global sincronizado**, modal dual (**COD + Tarjeta/Bizum**) y footer completo |
| **Multimedia y rendimiento** | 5 `<video>` vacíos, 2 Swipers + Owl + 3 Font Awesome + 6 fuentes | Activos limpios sin nodos vacíos y carga ligera sin librerías duplicadas |

### Qué se puede probar en vivo dentro de la demo

1. **Home Multipropósito en Blanco y Negro Editorial (`/`):**
   * Estética editorial en blanco y negro diseñada para mantener la identidad original de Domus-ES y convivir con productos de cualquier paleta cromática.
   * **Header con efecto cristal estilo iPhone (glassmorphism)** y **Megamenú** organizado con las **10 categorías originales** (`Hogar`, `Salud`, `Para ella`, `Semillas`, `Tecnología`, `Para tu vehículo`, `Cuidado Personal`, `Calzado Ortopédico`, `Para tu mascota`, `Juguetes`) + `¿Tienes alguna duda?`.
   * **Lenis Smooth Scroll** y sistema tipográfico depurado a únicamente **2 tipografías** (`Instrument Serif` + `Plus Jakarta Sans` con énfasis en negrita).
2. **Sistema de Plantilla Base de Landing Adaptable por Color (2 demos en vivo):**
   * **Brasa (`/brasa`):** Tema **Naranja Brasa (`#C84B28`)**, imágenes originales de Brasa combinadas con mejora lifestyle, estructura semántica limpia (`1` único `<h1>`), iconografía uniforme, copy ES-ES y precios coherentes (**`39,99 €`** unidad / **`Pack 2 × 64,99 €`**).
   * **BabyNap (`/babynap`):** Exactamente la **misma estructura base** adaptada al tema **Salvia/Arena (`#3F7D6B` / `#FAF9F6`)** armonizado con sus imágenes originales, precios coherentes (**`36,99 €`** unidad / **`Pack 2 × 49,99 €`**) y **corrección del fallo crítico** detectado en `domus-es.com/babynap-cojin-para-bebes/` reemplazando el texto erróneo de *MimoBack* en los **7 acordeones de especificaciones y FAQs** por contenido real y verificado de BabyNap.
3. **Barra de presentación `Joha IA Studio`:**
   * Navegación directa en **1 clic** entre **`Home (B/N)`**, **`Brasa`**, **`BabyNap`** y apertura del **modal `Antes vs. Después`** para contrastar cada hallazgo frente a la solución implementada.
4. **Carrito global sincronizado, Modal Dual (COD + Tarjeta/Bizum) y Timeline dinámico España:**
   * Estado del carrito compartido entre la Home y ambas landings, simulación de pago contra reembolso junto con Tarjeta/Bizum y ventana de entrega unificada para España.

### Cómo arrancar la demo localmente
Desde la carpeta raíz del proyecto de la demo, ejecutar en terminal cualquiera de los dos comandos estándar:

```bash
npm run dev
```

O bien, para servir la compilación de producción:

```bash
npm run preview
```

*(Una vez iniciado, abrir en el navegador la URL local que muestre la terminal y utilizar la barra de presentación **Joha IA Studio** para cambiar en 1 clic entre `Home (B/N)` (`/`), `Brasa` (`/brasa`), `BabyNap` (`/babynap`) y el modal `Antes vs. Después`.)*

---

## 4. Plan de Implementación Real sobre WordPress / Breakdance

La transición desde la demo hacia el entorno real de `domus-es.com` está estructurada en **3 fases progresivas** directamente sobre **WordPress + WooCommerce + Breakdance v3.0.1 + Instantio/WooInstant Pro**, sin migraciones traumáticas ni pérdida de datos:

### Fase 1 — Quick Wins y Correcciones Críticas (48–72 horas)
* **Corrección urgente en BabyNap:** Sustitución inmediata del texto de *MimoBack* en los **7 acordeones de especificaciones y FAQs** de `domus-es.com/babynap-cojin-para-bebes/` y alineación de precios (`36,99 €` / `Pack 2 × 49,99 €`).
* **Corrección inmediata en Brasa:** Ajuste de precios y descuentos tachados coherentes (`39,99 €` / `Pack 2 × 64,99 €`), normalización a **1 único `<h1>`** y eliminación de los 5 `<video>` vacíos.
* **Reestructuración del Header:** Consolidación en una sola fila con **Megamenú** para las **10 categorías originales** + `¿Tienes alguna duda?` y reparación del buscador en versión móvil.
* **Unificación ES-ES y limpieza técnica:** Adaptación de todo el copy a España, promesa logística única y eliminación de librerías duplicadas (instancias redundantes de Swiper, Owl Carousel, cargas extra de Font Awesome y reducción de 6 Google Fonts a 2 tipografías).

### Fase 2 — Rediseño Core y Plantilla Base en Breakdance
* Implementación de la **Home Multipropósito en Blanco y Negro Editorial** con header **glassmorphism estilo iPhone**, **Lenis Smooth Scroll** y el sistema tipográfico **`Instrument Serif` + `Plus Jakarta Sans`**.
* Creación de la **Plantilla Base de Landing Adaptable por Color en Breakdance** mediante variables globales de tema (ej. Naranja Brasa `#C84B28` para Brasa; Salvia/Arena `#3F7D6B` / `#FAF9F6` para BabyNap), garantizando despliegue rápido de nuevas campañas sin errores de copia entre productos.

### Fase 3 — CRO, Confianza y Rendimiento
* Sustitución de los PNG estáticos de reseñas por un sistema real de reseñas estructuradas conectado a WooCommerce.
* Configuración del flujo de compra dual integrando **Pago Contra Reembolso (COD)** junto con **Bizum y Tarjeta** para maximizar tasa de finalización y reducir devoluciones por impulso.
* Incorporación de datos fiscales, políticas claras y sellos de confianza en el footer global.
* Optimización final de **Core Web Vitals** (LCP, CLS e INP) sobre Breakdance y activos multimedia.

---

## 5. Validación QA (Estándar Joha IA Studio)

La demo propuesta v2 ha sido sometida a verificación técnica en resoluciones reales de **desktop (`1440×900`)** y **móvil (`390×844`)**, cumpliendo los siguientes criterios verificados:

* **`0` errores de consola:** Ejecución limpia sin excepciones de JavaScript ni advertencias críticas en tiempo de ejecución.
* **`0` peticiones fallidas:** Todos los recursos, rutas y activos cargados correctamente sin códigos de error de red.
* **`0` overflow horizontal:** Ajuste exacto al ancho de pantalla tanto en `1440×900` como en `390×844`, eliminando cortes de elementos como el buscador en móvil.
* **`1` único `<h1>` por vista:** Jerarquía de encabezados validada en `/`, `/brasa` y `/babynap`.
* **Flujos interactivos validados:** Navegación en 1 clic desde la barra de presentación **Joha IA Studio** (`Home (B/N)`, `Brasa`, `BabyNap` y modal `Antes vs. Después`), megamenú de 10 categorías + `¿Tienes alguna duda?`, sincronización del carrito global, modal COD + Tarjeta/Bizum y timeline dinámico España operativos de extremo a extremo.

---

*Documento preparado por **Joha IA Studio** para presentación ejecutiva interna sobre `domus-es.com`.*
