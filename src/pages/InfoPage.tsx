import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  LifeBuoy,
  Mail,
  MessageSquare,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { INFO_PAGES_LIST, InfoPageConfig } from '../data/infoPages';
import { useRouter } from '../context/RouterContext';
import { useLenis } from '../context/LenisContext';

interface InfoPageProps {
  config: InfoPageConfig;
}

interface ContactFormValues {
  fullName: string;
  email: string;
  orderNumber: string;
  topic: string;
  message: string;
  acceptedPrivacy: boolean;
}

type ContactFieldName = keyof ContactFormValues;

const INITIAL_FORM: ContactFormValues = {
  fullName: '',
  email: '',
  orderNumber: '',
  topic: 'Consulta sobre un pedido o envío',
  message: '',
  acceptedPrivacy: false,
};

function renderFormattedText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-[#0E0E10]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

function validateContactField(
  name: ContactFieldName,
  values: ContactFormValues,
): string {
  switch (name) {
    case 'fullName':
      return values.fullName.trim().length >= 2
        ? ''
        : 'Introduce tu nombre y apellidos para poder dirigirnos a ti.';
    case 'email': {
      const email = values.email.trim();
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? ''
        : 'Introduce un correo electrónico válido (por ejemplo, nombre@correo.es).';
    }
    case 'message':
      return values.message.trim().length >= 10
        ? ''
        : 'Describe brevemente tu consulta (mínimo 10 caracteres).';
    case 'acceptedPrivacy':
      return values.acceptedPrivacy
        ? ''
        : 'Debes aceptar el tratamiento de datos para enviar la consulta.';
    default:
      return '';
  }
}

export const InfoPage: React.FC<InfoPageProps> = ({ config }) => {
  const { navigate } = useRouter();
  const { scrollToId } = useLenis();

  const [formValues, setFormValues] = useState<ContactFormValues>(INITIAL_FORM);
  const [touched, setTouched] = useState<Partial<Record<ContactFieldName, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<ContactFieldName, string>>>({});
  const [submittedTicket, setSubmittedTicket] = useState<{
    ticketId: string;
    name: string;
    email: string;
    topic: string;
  } | null>(null);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const privacyRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setFormValues(INITIAL_FORM);
    setTouched({});
    setErrors({});
    setSubmittedTicket(null);
  }, [config.slug]);

  const relatedPages = INFO_PAGES_LIST.filter(
    (item) => item.category === config.category && item.slug !== config.slug,
  );
  const otherCategoryPages = INFO_PAGES_LIST.filter(
    (item) => item.category !== config.category,
  ).slice(0, 3);

  const handleFieldChange = <K extends ContactFieldName>(
    field: K,
    value: ContactFormValues[K],
  ) => {
    const nextValues = { ...formValues, [field]: value };
    setFormValues(nextValues);
    // Clear existing error immediately once the user fixes the value
    if (errors[field]) {
      const nextErr = validateContactField(field, nextValues);
      if (!nextErr) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[field];
          return copy;
        });
      }
    }
  };

  const handleFieldBlur = (field: ContactFieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateContactField(field, formValues);
    setErrors((prev) => {
      if (!err) {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      }
      return { ...prev, [field]: err };
    });
  };

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fieldsToCheck: ContactFieldName[] = [
      'fullName',
      'email',
      'message',
      'acceptedPrivacy',
    ];
    const nextErrors: Partial<Record<ContactFieldName, string>> = {};
    const nextTouched: Partial<Record<ContactFieldName, boolean>> = {};

    for (const field of fieldsToCheck) {
      nextTouched[field] = true;
      const err = validateContactField(field, formValues);
      if (err) nextErrors[field] = err;
    }

    setTouched((prev) => ({ ...prev, ...nextTouched }));
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.fullName) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      else if (nextErrors.acceptedPrivacy) privacyRef.current?.focus();
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedTicket({
      ticketId: `DOM-2026-${randomCode}`,
      name: formValues.fullName.trim(),
      email: formValues.email.trim(),
      topic: formValues.topic,
    });
    setFormValues(INITIAL_FORM);
    setTouched({});
    setErrors({});
  };

  const isLegal = config.category === 'Información legal';

  return (
    <main className="bg-[#FFFFFF] text-[#0E0E10]">
      {/* Editorial Top Band */}
      <section className="border-b border-[#E4E4E7] bg-[#F6F6F7] pt-8 pb-10 sm:pt-10 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-4 text-xs font-bold text-[#0E0E10] transition-colors hover:border-[#0E0E10] hover:bg-[#0E0E10] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Volver a Domus-ES</span>
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#52525B]">
              {isLegal ? (
                <FileText className="h-3.5 w-3.5 text-[#0E0E10]" aria-hidden="true" />
              ) : (
                <LifeBuoy className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
              )}
              <span>{config.category}</span>
            </span>
          </div>

          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#71717A]">
              {config.updatedLabel}
            </p>
            <h1 className="font-editorial mt-2 text-4xl leading-[1.06] tracking-[-0.015em] text-[#0E0E10] sm:text-5xl">
              {config.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#52525B] sm:text-lg">
              {config.lead}
            </p>
          </div>

          {/* 3 Quick Highlight Cards */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {config.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#E4E4E7] border-t-2 border-t-[#0E0E10] bg-[#FFFFFF] px-4 py-3.5"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#71717A]">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-bold text-[#0E0E10]">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content + Desktop Quick Index Sidebar */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Desktop Table of Contents + Related Links */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-5">
              {/* Índice rápido */}
              <nav
                aria-label="Índice de secciones"
                className="rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7] p-5"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#0E0E10]">
                  Índice rápido
                </p>
                <ul className="mt-3 space-y-1.5">
                  {config.sections.map((section) => (
                    <li key={section.id}>
                      <button
                        type="button"
                        onClick={() => scrollToId(section.id)}
                        className="group flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-[#52525B] transition-colors hover:bg-[#FFFFFF] hover:text-[#0E0E10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
                      >
                        <span className="truncate">{section.title}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                  {config.hasContactForm && (
                    <li>
                      <button
                        type="button"
                        onClick={() => scrollToId('formulario-contacto')}
                        className="group flex w-full items-center justify-between gap-2 rounded-xl bg-[#0E0E10] px-3 py-2 text-left text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#18181B]"
                      >
                        <span>Enviar consulta ahora</span>
                        <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    </li>
                  )}
                </ul>
              </nav>

              {/* Related pages in same category */}
              <div className="rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#71717A]">
                  Más en {config.category}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {relatedPages.map((page) => (
                    <li key={page.slug}>
                      <button
                        type="button"
                        onClick={() => navigate(page.route)}
                        className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-sm font-medium text-[#0E0E10] transition-colors hover:bg-[#F6F6F7]"
                      >
                        <span>{page.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#71717A]" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 border-t border-[#E4E4E7] pt-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#71717A]">
                    Otros enlaces útiles
                  </p>
                  <ul className="mt-2 space-y-1">
                    {otherCategoryPages.map((page) => (
                      <li key={page.slug}>
                        <button
                          type="button"
                          onClick={() => navigate(page.route)}
                          className="text-left text-xs font-semibold text-[#52525B] underline decoration-[#D4D4D8] underline-offset-4 transition-colors hover:text-[#0E0E10]"
                        >
                          {page.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Direct Support Card */}
              <div className="rounded-2xl border border-[#27272A] bg-[#0E0E10] p-5 text-[#FFFFFF]">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4ADE80]">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Soporte Domus-ES</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                  ¿Prefieres escribir directamente? Atendemos en castellano de lunes a viernes en menos de 24 h laborables.
                </p>
                <a
                  href="mailto:soporte@domus-es.com"
                  className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#FFFFFF] px-4 text-xs font-bold text-[#0E0E10] transition-colors hover:bg-[#F4F4F5]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>soporte@domus-es.com</span>
                </a>
              </div>
            </div>
          </aside>

          {/* Main Editorial Document Sections */}
          <div className="space-y-8 lg:col-span-8">
            {config.sections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-28 rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-6 sm:p-8"
              >
                <h2 className="font-editorial text-2xl text-[#0E0E10] sm:text-3xl">
                  {section.title}
                </h2>

                <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#52525B] sm:text-base">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{renderFormattedText(paragraph)}</p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-5 space-y-2.5 border-t border-[#E4E4E7] pt-5">
                    {section.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#52525B]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E0E10]"
                          aria-hidden="true"
                        />
                        <span>{renderFormattedText(bullet)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.callout && (
                  <div className="mt-5 rounded-xl border border-[#E4E4E7] border-l-4 border-l-[#0E0E10] bg-[#F6F6F7] px-4 py-3.5 text-sm leading-relaxed text-[#0E0E10]">
                    {section.callout}
                  </div>
                )}
              </article>
            ))}

            {/* Interactive Simulated Contact Form on /atencion-al-cliente */}
            {config.hasContactForm && (
              <section
                id="formulario-contacto"
                aria-labelledby="contact-form-heading"
                className="scroll-mt-28 rounded-3xl border border-[#E4E4E7] border-t-[3px] border-t-[#0E0E10] bg-[#F6F6F7] p-6 sm:p-8"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0E0E10] text-[#FFFFFF]">
                    <MessageSquare className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2
                      id="contact-form-heading"
                      className="font-editorial text-2xl text-[#0E0E10] sm:text-3xl"
                    >
                      Formulario de consulta directa
                    </h2>
                    <p className="mt-1 text-sm text-[#52525B]">
                      Envíanos tu consulta (simulación interactiva con confirmación inmediata de registro).
                    </p>
                  </div>
                </div>

                {submittedTicket ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-6 rounded-2xl border border-[#15803D]/25 bg-[#ECFDF5] p-6 text-[#0E0E10]"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-[#15803D]">
                      <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>Consulta registrada correctamente</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#0E0E10]">
                      Gracias, <strong>{submittedTicket.name}</strong>. Hemos simulado el envío de tu mensaje sobre{' '}
                      <strong>{submittedTicket.topic}</strong> con el número de referencia{' '}
                      <span className="tabular-nums rounded bg-[#FFFFFF] px-2 py-0.5 font-mono text-xs font-bold text-[#0E0E10]">
                        {submittedTicket.ticketId}
                      </span>
                      .
                    </p>
                    <p className="mt-1.5 text-xs text-[#52525B]">
                      En entorno real recibirías respuesta en <strong>{submittedTicket.email}</strong> en menos de 24 horas laborables.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedTicket(null)}
                      className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#0E0E10] px-5 text-xs font-bold text-[#FFFFFF] transition-colors hover:bg-[#18181B]"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                ) : (
                  <form
                    noValidate
                    onSubmit={handleContactSubmit}
                    aria-labelledby="contact-form-heading"
                    className="mt-6 space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-full-name"
                          className="mb-1.5 block text-xs font-bold text-[#0E0E10]"
                        >
                          Nombre completo <span aria-hidden="true" className="text-[#15803D]">*</span>
                        </label>
                        <input
                          ref={nameRef}
                          id="contact-full-name"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          enterKeyHint="next"
                          value={formValues.fullName}
                          onChange={(e) => handleFieldChange('fullName', e.target.value)}
                          onBlur={() => handleFieldBlur('fullName')}
                          aria-invalid={Boolean(touched.fullName && errors.fullName)}
                          aria-describedby={
                            touched.fullName && errors.fullName ? 'contact-name-error' : undefined
                          }
                          placeholder="Ej. Laura García"
                          className="min-h-12 w-full rounded-xl border border-[#D4D4D8] bg-[#FFFFFF] px-3.5 text-base text-[#0E0E10] placeholder:text-[#71717A] focus:border-[#0E0E10] focus:outline-2 focus:outline-offset-1 focus:outline-[#0E0E10] sm:text-sm"
                        />
                        {touched.fullName && errors.fullName && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-1.5 text-xs font-semibold text-[#B91C1C]"
                          >
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-bold text-[#0E0E10]"
                        >
                          Correo electrónico <span aria-hidden="true" className="text-[#15803D]">*</span>
                        </label>
                        <input
                          ref={emailRef}
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          enterKeyHint="next"
                          value={formValues.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          onBlur={() => handleFieldBlur('email')}
                          aria-invalid={Boolean(touched.email && errors.email)}
                          aria-describedby={
                            touched.email && errors.email ? 'contact-email-error' : undefined
                          }
                          placeholder="tu@correo.es"
                          className="min-h-12 w-full rounded-xl border border-[#D4D4D8] bg-[#FFFFFF] px-3.5 text-base text-[#0E0E10] placeholder:text-[#71717A] focus:border-[#0E0E10] focus:outline-2 focus:outline-offset-1 focus:outline-[#0E0E10] sm:text-sm"
                        />
                        {touched.email && errors.email && (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="mt-1.5 text-xs font-semibold text-[#B91C1C]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-order"
                          className="mb-1.5 block text-xs font-bold text-[#0E0E10]"
                        >
                          Nº de pedido (opcional)
                        </label>
                        <input
                          id="contact-order"
                          name="orderNumber"
                          type="text"
                          autoCorrect="off"
                          autoCapitalize="characters"
                          spellCheck={false}
                          enterKeyHint="next"
                          value={formValues.orderNumber}
                          onChange={(e) => handleFieldChange('orderNumber', e.target.value)}
                          placeholder="Ej. DOM-10482"
                          className="min-h-12 w-full rounded-xl border border-[#D4D4D8] bg-[#FFFFFF] px-3.5 text-base text-[#0E0E10] placeholder:text-[#71717A] focus:border-[#0E0E10] focus:outline-2 focus:outline-offset-1 focus:outline-[#0E0E10] sm:text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="mb-1.5 block text-xs font-bold text-[#0E0E10]"
                        >
                          Motivo de la consulta
                        </label>
                        <select
                          id="contact-topic"
                          name="topic"
                          value={formValues.topic}
                          onChange={(e) => handleFieldChange('topic', e.target.value)}
                          className="min-h-12 w-full rounded-xl border border-[#D4D4D8] bg-[#FFFFFF] px-3.5 text-base text-[#0E0E10] focus:border-[#0E0E10] focus:outline-2 focus:outline-offset-1 focus:outline-[#0E0E10] sm:text-sm"
                        >
                          <option value="Consulta sobre un pedido o envío">
                            Consulta sobre un pedido o envío
                          </option>
                          <option value="Pago contra reembolso, Bizum o tarjeta">
                            Pago contra reembolso, Bizum o tarjeta
                          </option>
                          <option value="Devolución o cambio (30 días de prueba)">
                            Devolución o cambio (30 días de prueba)
                          </option>
                          <option value="Garantía legal de 3 años">
                            Garantía legal de 3 años
                          </option>
                          <option value="Duda previa sobre un producto">
                            Duda previa sobre un producto
                          </option>
                          <option value="Privacidad o protección de datos">
                            Privacidad o protección de datos
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs font-bold text-[#0E0E10]"
                      >
                        Mensaje <span aria-hidden="true" className="text-[#15803D]">*</span>
                      </label>
                      <textarea
                        ref={messageRef}
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        minLength={10}
                        enterKeyHint="done"
                        value={formValues.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        onBlur={() => handleFieldBlur('message')}
                        aria-invalid={Boolean(touched.message && errors.message)}
                        aria-describedby={
                          touched.message && errors.message
                            ? 'contact-message-error'
                            : 'contact-message-help'
                        }
                        placeholder="Cuéntanos en qué podemos ayudarte..."
                        className="w-full rounded-xl border border-[#D4D4D8] bg-[#FFFFFF] p-3.5 text-base text-[#0E0E10] placeholder:text-[#71717A] focus:border-[#0E0E10] focus:outline-2 focus:outline-offset-1 focus:outline-[#0E0E10] sm:text-sm"
                      />
                      <p id="contact-message-help" className="mt-1 text-[11px] text-[#71717A]">
                        Mínimo 10 caracteres. No incluyas datos bancarios ni contraseñas.
                      </p>
                      {touched.message && errors.message && (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-1 text-xs font-semibold text-[#B91C1C]"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="flex items-start gap-2.5">
                        <input
                          ref={privacyRef}
                          id="contact-privacy"
                          name="acceptedPrivacy"
                          type="checkbox"
                          required
                          checked={formValues.acceptedPrivacy}
                          onChange={(e) => handleFieldChange('acceptedPrivacy', e.target.checked)}
                          onBlur={() => handleFieldBlur('acceptedPrivacy')}
                          aria-invalid={Boolean(touched.acceptedPrivacy && errors.acceptedPrivacy)}
                          aria-describedby={
                            touched.acceptedPrivacy && errors.acceptedPrivacy
                              ? 'contact-privacy-error'
                              : undefined
                          }
                          className="mt-0.5 h-5 w-5 shrink-0 rounded border-[#D4D4D8] accent-[#0E0E10]"
                        />
                        <label htmlFor="contact-privacy" className="text-xs leading-relaxed text-[#52525B]">
                          He leído y acepto la{' '}
                          <button
                            type="button"
                            onClick={() => navigate('/politica-de-privacidad')}
                            className="font-semibold text-[#0E0E10] underline underline-offset-2"
                          >
                            Política de privacidad
                          </button>{' '}
                          para atender mi consulta. <span aria-hidden="true" className="text-[#15803D]">*</span>
                        </label>
                      </div>
                      {touched.acceptedPrivacy && errors.acceptedPrivacy && (
                        <p
                          id="contact-privacy-error"
                          role="alert"
                          className="mt-1.5 text-xs font-semibold text-[#B91C1C]"
                        >
                          {errors.acceptedPrivacy}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <p className="text-xs text-[#71717A]">
                        Respuesta habitual en menos de 24 h laborables.
                      </p>
                      <button
                        type="submit"
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0E0E10] px-7 text-sm font-bold text-[#FFFFFF] transition-colors hover:bg-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E10]"
                      >
                        <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Enviar consulta</span>
                      </button>
                    </div>
                  </form>
                )}
              </section>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};
