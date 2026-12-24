import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  Send,
} from 'lucide-react';
import { INFO_PAGES_LIST, InfoPageConfig } from '../data/infoPages';
import { useRouter } from '../context/RouterContext';
import { useLenis } from '../context/LenisContext';
import { assetUrl } from '../utils/format';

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
        <strong key={index} className="font-semibold text-[#0C0C0C]">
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

  return (
    <main className="bg-[#FAFAFA] text-[#0C0C0C]">
      {/* Cabecera suiza */}
      <section className="border-b border-[#0C0C0C] bg-[#F2F2F0] pt-8 pb-10 sm:pt-10 sm:pb-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href={assetUrl('/')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-none border border-[#0C0C0C] bg-[#FAFAFA] px-4 text-xs font-semibold uppercase tracking-[0.06em] text-[#0C0C0C] transition-colors hover:bg-[#0C0C0C] hover:text-[#FAFAFA]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Volver a Domus-ES</span>
            </a>

            <span className="dm-mono inline-flex min-h-11 items-center border border-[#0C0C0C] bg-[#FAFAFA] px-3.5 text-[11px] uppercase tracking-[0.1em] text-[#0C0C0C]">
              {config.category}
            </span>
          </div>

          <div className="mt-8 max-w-3xl">
            <p className="dm-mono text-[11px] uppercase tracking-[0.12em] text-[#52524E]">
              {config.updatedLabel}
            </p>
            <h1 className="dm-display mt-2 text-4xl font-bold text-[#0C0C0C] sm:text-5xl">
              {config.title}
            </h1>
            <p className="dm-body mt-4 text-base text-[#52524E] sm:text-lg">
              {config.lead}
            </p>
          </div>

          {/* 3 celdas de resumen en retícula 1px */}
          <div className="mt-8 grid grid-cols-1 border-t border-l border-[#0C0C0C] sm:grid-cols-3">
            {config.highlights.map((item) => (
              <div
                key={item.label}
                className="border-r border-b border-[#0C0C0C] bg-[#FAFAFA] px-4 py-4"
              >
                <p className="dm-mono text-[11px] uppercase tracking-[0.1em] text-[#52524E]">
                  {item.label}
                </p>
                <p className="mt-1.5 text-sm font-bold text-[#0C0C0C]">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contenido + Sidebar índice */}
      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-24">
              {/* Índice rápido */}
              <nav
                aria-label="Índice de secciones"
                className="border border-[#0C0C0C] bg-[#FAFAFA]"
              >
                <p className="dm-mono border-b border-[#0C0C0C] bg-[#F2F2F0] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0C0C0C]">
                  Índice rápido
                </p>
                <ul className="divide-y divide-[#D4D4CE]">
                  {config.sections.map((section) => (
                    <li key={section.id}>
                      <button
                        type="button"
                        onClick={() => scrollToId(section.id)}
                        className="flex min-h-11 w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-sm font-medium text-[#0C0C0C] transition-colors hover:bg-[#0C0C0C] hover:text-[#FAFAFA]"
                      >
                        <span className="truncate">{section.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                  {config.hasContactForm && (
                    <li>
                      <button
                        type="button"
                        onClick={() => scrollToId('formulario-contacto')}
                        className="flex min-h-11 w-full items-center justify-between gap-2 bg-[#0C0C0C] px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-[0.06em] text-[#FAFAFA] hover:bg-[#262624]"
                      >
                        <span>Enviar consulta ahora</span>
                        <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    </li>
                  )}
                </ul>
              </nav>

              {/* Páginas relacionadas */}
              <div className="border border-[#D4D4CE] bg-[#FAFAFA] p-5">
                <p className="dm-mono text-[11px] uppercase tracking-[0.1em] text-[#52524E]">
                  Más en {config.category}
                </p>
                <ul className="mt-3 divide-y divide-[#D4D4CE] border-t border-[#D4D4CE]">
                  {relatedPages.map((page) => (
                    <li key={page.slug}>
                      <a
                        href={assetUrl(page.route)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(page.route);
                        }}
                        className="flex min-h-11 items-center justify-between py-2 text-sm font-medium text-[#0C0C0C] hover:underline"
                      >
                        <span>{page.title}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#52524E]" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 border-t border-[#0C0C0C] pt-4">
                  <p className="dm-mono text-[11px] uppercase tracking-[0.1em] text-[#52524E]">
                    Otros enlaces útiles
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {otherCategoryPages.map((page) => (
                      <li key={page.slug}>
                        <a
                          href={assetUrl(page.route)}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(page.route);
                          }}
                          className="inline-flex min-h-9 items-center text-xs font-semibold text-[#52524E] underline decoration-[#D4D4CE] underline-offset-4 hover:text-[#0C0C0C]"
                        >
                          {page.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tarjeta soporte */}
              <div className="border border-[#0C0C0C] bg-[#0C0C0C] p-5 text-[#FAFAFA]">
                <p className="dm-mono text-[11px] uppercase tracking-[0.12em] text-[#A3A39E]">
                  Soporte Domus-ES
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#FAFAFA]">
                  Atención en castellano de lunes a viernes en menos de 24 h laborables.
                </p>
                <a
                  href="mailto:soporte@domus-es.com"
                  className="dm-mono mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-none bg-[#FAFAFA] px-4 text-xs font-semibold text-[#0C0C0C] hover:bg-[#F2F2F0]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>soporte@domus-es.com</span>
                </a>
              </div>
            </div>
          </aside>

          {/* Secciones documentales */}
          <div className="space-y-6 lg:col-span-8">
            {config.sections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-24 border border-[#0C0C0C] bg-[#FAFAFA] p-6 sm:p-8"
              >
                <h2 className="dm-display text-2xl font-bold text-[#0C0C0C] sm:text-3xl">
                  {section.title}
                </h2>

                <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#52524E] sm:text-base">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{renderFormattedText(paragraph)}</p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-5 space-y-2.5 border-t border-[#D4D4CE] pt-5">
                    {section.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#52524E]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0C0C0C]"
                          aria-hidden="true"
                        />
                        <span>{renderFormattedText(bullet)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.callout && (
                  <div className="mt-5 border border-[#0C0C0C] border-l-4 bg-[#F2F2F0] px-4 py-3.5 text-sm leading-relaxed text-[#0C0C0C]">
                    {section.callout}
                  </div>
                )}
              </article>
            ))}

            {/* Formulario de contacto interactivo */}
            {config.hasContactForm && (
              <section
                id="formulario-contacto"
                aria-labelledby="contact-form-heading"
                className="scroll-mt-24 border border-[#0C0C0C] bg-[#F2F2F0] p-6 sm:p-8"
              >
                <div>
                  <p className="dm-mono text-[11px] uppercase tracking-[0.12em] text-[#52524E]">
                    Soporte directo
                  </p>
                  <h2
                    id="contact-form-heading"
                    className="dm-display mt-1 text-2xl font-bold text-[#0C0C0C] sm:text-3xl"
                  >
                    Formulario de consulta directa
                  </h2>
                  <p className="mt-1.5 text-sm text-[#52524E]">
                    Envíanos tu consulta (simulación interactiva con confirmación inmediata de
                    registro).
                  </p>
                </div>

                {submittedTicket ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-6 border border-[#0C0C0C] bg-[#FAFAFA] p-6 text-[#0C0C0C]"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0C0C0C]">
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Consulta registrada correctamente</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#52524E]">
                      Gracias, <strong className="text-[#0C0C0C]">{submittedTicket.name}</strong>.
                      Hemos registrado tu mensaje sobre{' '}
                      <strong className="text-[#0C0C0C]">{submittedTicket.topic}</strong> con la
                      referencia{' '}
                      <span className="dm-mono border border-[#0C0C0C] bg-[#F2F2F0] px-2 py-0.5 text-xs font-bold text-[#0C0C0C]">
                        {submittedTicket.ticketId}
                      </span>
                      .
                    </p>
                    <p className="mt-1.5 text-xs text-[#52524E]">
                      En entorno real recibirías respuesta en{' '}
                      <strong className="text-[#0C0C0C]">{submittedTicket.email}</strong> en menos
                      de 24 horas laborables.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedTicket(null)}
                      className="mt-5 inline-flex min-h-11 items-center justify-center rounded-none bg-[#0C0C0C] px-5 text-xs font-semibold uppercase tracking-[0.06em] text-[#FAFAFA] hover:bg-[#262624]"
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
                          className="dm-mono mb-1.5 block text-[11px] uppercase tracking-[0.08em] text-[#0C0C0C]"
                        >
                          Nombre completo <span aria-hidden="true">*</span>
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
                          className="min-h-12 w-full rounded-none border border-[#0C0C0C] bg-[#FAFAFA] px-3.5 text-base text-[#0C0C0C] placeholder:text-[#52524E] focus:outline-none sm:text-sm"
                        />
                        {touched.fullName && errors.fullName && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-1.5 text-xs font-semibold text-[#9E2A2B]"
                          >
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="dm-mono mb-1.5 block text-[11px] uppercase tracking-[0.08em] text-[#0C0C0C]"
                        >
                          Correo electrónico <span aria-hidden="true">*</span>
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
                          className="min-h-12 w-full rounded-none border border-[#0C0C0C] bg-[#FAFAFA] px-3.5 text-base text-[#0C0C0C] placeholder:text-[#52524E] focus:outline-none sm:text-sm"
                        />
                        {touched.email && errors.email && (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="mt-1.5 text-xs font-semibold text-[#9E2A2B]"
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
                          className="dm-mono mb-1.5 block text-[11px] uppercase tracking-[0.08em] text-[#0C0C0C]"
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
                          className="min-h-12 w-full rounded-none border border-[#0C0C0C] bg-[#FAFAFA] px-3.5 text-base text-[#0C0C0C] placeholder:text-[#52524E] focus:outline-none sm:text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="dm-mono mb-1.5 block text-[11px] uppercase tracking-[0.08em] text-[#0C0C0C]"
                        >
                          Motivo de la consulta
                        </label>
                        <select
                          id="contact-topic"
                          name="topic"
                          value={formValues.topic}
                          onChange={(e) => handleFieldChange('topic', e.target.value)}
                          className="min-h-12 w-full rounded-none border border-[#0C0C0C] bg-[#FAFAFA] px-3.5 text-base text-[#0C0C0C] focus:outline-none sm:text-sm"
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
                        className="dm-mono mb-1.5 block text-[11px] uppercase tracking-[0.08em] text-[#0C0C0C]"
                      >
                        Mensaje <span aria-hidden="true">*</span>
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
                        className="w-full rounded-none border border-[#0C0C0C] bg-[#FAFAFA] p-3.5 text-base text-[#0C0C0C] placeholder:text-[#52524E] focus:outline-none sm:text-sm"
                      />
                      <p id="contact-message-help" className="mt-1 text-[11px] text-[#52524E]">
                        Mínimo 10 caracteres. No incluyas datos bancarios ni contraseñas.
                      </p>
                      {touched.message && errors.message && (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-1 text-xs font-semibold text-[#9E2A2B]"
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
                          className="mt-0.5 h-5 w-5 shrink-0 rounded-none border-[#0C0C0C] accent-[#0C0C0C]"
                        />
                        <label htmlFor="contact-privacy" className="text-xs leading-relaxed text-[#52524E]">
                          He leído y acepto la{' '}
                          <button
                            type="button"
                            onClick={() => navigate('/politica-de-privacidad')}
                            className="font-semibold text-[#0C0C0C] underline underline-offset-2"
                          >
                            Política de privacidad
                          </button>{' '}
                          para atender mi consulta. <span aria-hidden="true">*</span>
                        </label>
                      </div>
                      {touched.acceptedPrivacy && errors.acceptedPrivacy && (
                        <p
                          id="contact-privacy-error"
                          role="alert"
                          className="mt-1.5 text-xs font-semibold text-[#9E2A2B]"
                        >
                          {errors.acceptedPrivacy}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <p className="dm-mono text-xs text-[#52524E]">
                        Respuesta en menos de 24 h laborables.
                      </p>
                      <button
                        type="submit"
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-none bg-[#0C0C0C] px-7 text-xs font-semibold uppercase tracking-[0.06em] text-[#FAFAFA] transition-colors hover:bg-[#262624]"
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
