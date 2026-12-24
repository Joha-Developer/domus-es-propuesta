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
import { Reveal } from '../components/Reveal';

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
        <strong key={index} className="font-semibold text-[#1C1917]">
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
    <main className="bg-[#FAF8F4] text-[#1C1917]">
      {/* Cabecera editorial cálida */}
      <section className="border-b border-[#E5DDD2] bg-[#F1ECE4] pt-8 pb-10 sm:pt-10 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href={assetUrl('/')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#E5DDD2] bg-[#FFFFFF] px-4 text-sm font-medium text-[#1C1917] transition-colors hover:border-[#1B3B5A] hover:text-[#1B3B5A]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Volver a la tienda</span>
            </a>

            <span className="inline-flex min-h-9 items-center rounded-full border border-[#E5DDD2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#57534E]">
              {config.category}
            </span>
          </div>

          <div className="dm-hero-fade mt-7 max-w-3xl">
            <p className="text-xs font-medium text-[#57534E]">
              {config.updatedLabel}
            </p>
            <h1 className="dm-display mt-2 text-4xl font-medium text-[#1C1917] sm:text-5xl">
              {config.title}
            </h1>
            <p className="dm-body mt-4 text-base text-[#57534E] sm:text-lg">
              {config.lead}
            </p>
          </div>

          {/* 3 tarjetas resumen */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {config.highlights.map((item, idx) => (
              <Reveal key={item.label} scale={false} delay={idx * 75}>
                <div className="h-full rounded-xl border border-[#E5DDD2] bg-[#FFFFFF] px-5 py-4">
                  <p className="text-xs font-medium text-[#57534E]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#1C1917]">
                    {item.value}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contenido + Sidebar índice */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-24">
              {/* Índice rápido */}
              <Reveal scale={false}>
                <nav
                  aria-label="Índice de secciones"
                  className="overflow-hidden rounded-xl border border-[#E5DDD2] bg-[#FFFFFF]"
                >
                <p className="border-b border-[#E5DDD2] bg-[#F1ECE4]/70 px-4 py-3 text-xs font-semibold uppercase tracking-[0.06em] text-[#57534E]">
                  Índice rápido
                </p>
                <ul className="divide-y divide-[#E5DDD2]">
                  {config.sections.map((section) => (
                    <li key={section.id}>
                      <button
                        type="button"
                        onClick={() => scrollToId(section.id)}
                        className="flex min-h-11 w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-sm font-medium text-[#1C1917] transition-colors hover:bg-[#F1ECE4] hover:text-[#1B3B5A]"
                      >
                        <span className="truncate">{section.title}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#57534E]" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                  {config.hasContactForm && (
                    <li>
                      <button
                        type="button"
                        onClick={() => scrollToId('formulario-contacto')}
                        className="flex min-h-11 w-full items-center justify-between gap-2 bg-[#1B3B5A] px-4 py-2.5 text-left text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132B42]"
                      >
                        <span>Enviar consulta ahora</span>
                        <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </button>
                    </li>
                  )}
                </ul>
              </nav>
              </Reveal>

              {/* Páginas relacionadas */}
              <Reveal scale={false} delay={75}>
              <div className="rounded-xl border border-[#E5DDD2] bg-[#FFFFFF] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#57534E]">
                  Más en {config.category}
                </p>
                <ul className="mt-3 divide-y divide-[#E5DDD2] border-t border-[#E5DDD2]">
                  {relatedPages.map((page) => (
                    <li key={page.slug}>
                      <a
                        href={assetUrl(page.route)}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(page.route);
                        }}
                        className="flex min-h-11 items-center justify-between py-2 text-sm font-medium text-[#1C1917] transition-colors hover:text-[#1B3B5A]"
                      >
                        <span>{page.title}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#57534E]" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 border-t border-[#E5DDD2] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#57534E]">
                    Otros enlaces útiles
                  </p>
                  <ul className="mt-2 space-y-1">
                    {otherCategoryPages.map((page) => (
                      <li key={page.slug}>
                        <a
                          href={assetUrl(page.route)}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(page.route);
                          }}
                          className="inline-flex min-h-11 items-center text-xs font-semibold text-[#57534E] underline decoration-[#CFC4B4] underline-offset-4 transition-colors hover:text-[#1B3B5A]"
                        >
                          {page.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              </Reveal>

              {/* Tarjeta soporte */}
              <Reveal scale={false} delay={150}>
              <div className="rounded-xl bg-[#1B3B5A] p-5 text-[#FAF8F4]">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#FAF8F4]/75">
                  Soporte Domus-ES
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#FAF8F4]/90">
                  Atención en castellano de lunes a viernes en menos de 24 h laborables.
                </p>
                <a
                  href="mailto:soporte@domus-es.com"
                  className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#FAF8F4] px-4 text-xs font-semibold text-[#1B3B5A] transition-colors hover:bg-[#F1ECE4]"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>soporte@domus-es.com</span>
                </a>
              </div>
              </Reveal>
            </div>
          </aside>

          {/* Secciones documentales */}
          <div className="space-y-6 lg:col-span-8">
            {config.sections.map((section) => (
              <Reveal key={section.id} scale={false}>
                <article
                  id={section.id}
                  className="scroll-mt-24 rounded-xl border border-[#E5DDD2] bg-[#FFFFFF] p-6 sm:p-8"
                >
                  <h2 className="dm-display text-2xl font-medium text-[#1C1917] sm:text-3xl">
                    {section.title}
                  </h2>

                  <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#57534E] sm:text-base">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{renderFormattedText(paragraph)}</p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-5 space-y-2.5 border-t border-[#E5DDD2] pt-5">
                      {section.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#57534E]"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B3B5A]"
                            aria-hidden="true"
                          />
                          <span>{renderFormattedText(bullet)}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.callout && (
                    <div className="mt-5 rounded-xl border border-[#E5DDD2] border-l-4 border-l-[#1B3B5A] bg-[#F1ECE4]/70 px-4 py-3.5 text-sm leading-relaxed text-[#1C1917]">
                      {section.callout}
                    </div>
                  )}
                </article>
              </Reveal>
            ))}

            {/* Formulario de contacto en /atencion-al-cliente */}
            {config.hasContactForm && (
              <Reveal scale={false}>
                <section
                  id="formulario-contacto"
                  aria-labelledby="contact-form-heading"
                  className="scroll-mt-24 rounded-xl border border-[#E5DDD2] bg-[#F1ECE4] p-6 sm:p-8"
                >
                <div>
                  <h2
                    id="contact-form-heading"
                    className="dm-display text-2xl font-medium text-[#1C1917] sm:text-3xl"
                  >
                    Formulario de consulta directa
                  </h2>
                  <p className="mt-1.5 text-sm text-[#57534E]">
                    Atención en castellano en menos de 24 horas laborables.
                  </p>
                </div>

                {submittedTicket ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-6 rounded-xl border border-[#E5DDD2] bg-[#FFFFFF] p-6 text-[#1C1917]"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#1B3B5A]">
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Consulta registrada correctamente</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                      Gracias, <strong className="text-[#1C1917]">{submittedTicket.name}</strong>.
                      Hemos registrado tu mensaje sobre{' '}
                      <strong className="text-[#1C1917]">{submittedTicket.topic}</strong> con la
                      referencia{' '}
                      <span className="inline-block rounded-md border border-[#E5DDD2] bg-[#F1ECE4] px-2 py-0.5 text-xs font-semibold text-[#1C1917]">
                        {submittedTicket.ticketId}
                      </span>
                      .
                    </p>
                    <p className="mt-1.5 text-xs text-[#57534E]">
                      Recibirás respuesta en{' '}
                      <strong className="text-[#1C1917]">{submittedTicket.email}</strong> en menos
                      de 24 horas laborables.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedTicket(null)}
                      className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#1B3B5A] px-5 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132B42]"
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
                          className="mb-1.5 block text-xs font-semibold text-[#1C1917]"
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
                          className="min-h-12 w-full rounded-lg border border-[#CFC4B4] bg-[#FFFFFF] px-3.5 text-base text-[#1C1917] placeholder:text-[#57534E]/75 focus:border-[#1B3B5A] focus:outline-none sm:text-sm"
                        />
                        {touched.fullName && errors.fullName && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-1.5 text-xs font-semibold text-[#A63F18]"
                          >
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-semibold text-[#1C1917]"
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
                          className="min-h-12 w-full rounded-lg border border-[#CFC4B4] bg-[#FFFFFF] px-3.5 text-base text-[#1C1917] placeholder:text-[#57534E]/75 focus:border-[#1B3B5A] focus:outline-none sm:text-sm"
                        />
                        {touched.email && errors.email && (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="mt-1.5 text-xs font-semibold text-[#A63F18]"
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
                          className="mb-1.5 block text-xs font-semibold text-[#1C1917]"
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
                          className="min-h-12 w-full rounded-lg border border-[#CFC4B4] bg-[#FFFFFF] px-3.5 text-base text-[#1C1917] placeholder:text-[#57534E]/75 focus:border-[#1B3B5A] focus:outline-none sm:text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="mb-1.5 block text-xs font-semibold text-[#1C1917]"
                        >
                          Motivo de la consulta
                        </label>
                        <select
                          id="contact-topic"
                          name="topic"
                          value={formValues.topic}
                          onChange={(e) => handleFieldChange('topic', e.target.value)}
                          className="min-h-12 w-full rounded-lg border border-[#CFC4B4] bg-[#FFFFFF] px-3.5 text-base text-[#1C1917] focus:border-[#1B3B5A] focus:outline-none sm:text-sm"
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
                        className="mb-1.5 block text-xs font-semibold text-[#1C1917]"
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
                            : undefined
                        }
                        placeholder="Cuéntanos en qué podemos ayudarte..."
                        className="w-full rounded-lg border border-[#CFC4B4] bg-[#FFFFFF] p-3.5 text-base text-[#1C1917] placeholder:text-[#57534E]/75 focus:border-[#1B3B5A] focus:outline-none sm:text-sm"
                      />
                      {touched.message && errors.message && (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-1 text-xs font-semibold text-[#A63F18]"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="flex min-h-11 items-center gap-3">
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
                          className="h-5 w-5 shrink-0 rounded border-[#CFC4B4] accent-[#1B3B5A]"
                        />
                        <label htmlFor="contact-privacy" className="text-xs leading-relaxed text-[#57534E]">
                          He leído y acepto la{' '}
                          <button
                            type="button"
                            onClick={() => navigate('/politica-de-privacidad')}
                            className="inline-flex min-h-11 items-center font-semibold text-[#1B3B5A] underline underline-offset-2 hover:text-[#132B42]"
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
                          className="mt-1 text-xs font-semibold text-[#A63F18]"
                        >
                          {errors.acceptedPrivacy}
                        </p>
                      )}
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        type="submit"
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#1B3B5A] px-7 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#132B42]"
                      >
                        <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Enviar consulta</span>
                      </button>
                    </div>
                  </form>
                )}
                </section>
              </Reveal>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};
