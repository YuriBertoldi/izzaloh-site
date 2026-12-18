"use client";

import { useId, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { contactMessage, validateContact, whatsappUrl, type ContactMessage } from "@/lib/whatsapp";

const subjects = ["Dúvida sobre produto", "Pedido / compra", "Troca ou devolução", "Peça personalizada (HOME)", "Outro assunto"];

/** Formulário sem servidor: valida, monta a mensagem e abre o WhatsApp. Nada é armazenado. */
export function ContactForm() {
  const id = useId();
  const [values, setValues] = useState<ContactMessage>({ name: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactMessage, string>>>({});

  function update(field: keyof ContactMessage, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as (keyof ContactMessage)[])[0];
    if (firstInvalid) {
      document.getElementById(`${id}-${firstInvalid}`)?.focus();
      return;
    }
    window.open(whatsappUrl(contactMessage(values)), "_blank", "noopener,noreferrer");
  }

  const fieldClass =
    "mt-2 block w-full rounded-xl border border-line bg-paper px-4 py-3 text-base outline-none focus:border-ink aria-[invalid=true]:border-[#B3261E]";

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div>
        <label htmlFor={`${id}-name`} className="font-label text-sm tracking-wide">
          Seu nome
        </label>
        <input
          id={`${id}-name`}
          name="name"
          autoComplete="given-name"
          value={values.name}
          onChange={(event) => update("name", event.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${id}-name-error` : undefined}
          className={fieldClass}
        />
        {errors.name && (
          <p id={`${id}-name-error`} className="mt-1 text-sm text-[#B3261E]">
            {errors.name}
          </p>
        )}
      </div>
      <div>
        <label htmlFor={`${id}-subject`} className="font-label text-sm tracking-wide">
          Assunto
        </label>
        <select
          id={`${id}-subject`}
          name="subject"
          value={values.subject}
          onChange={(event) => update("subject", event.target.value)}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? `${id}-subject-error` : undefined}
          className={fieldClass}
        >
          <option value="">Selecione…</option>
          {subjects.map((subject) => (
            <option key={subject}>{subject}</option>
          ))}
        </select>
        {errors.subject && (
          <p id={`${id}-subject-error`} className="mt-1 text-sm text-[#B3261E]">
            {errors.subject}
          </p>
        )}
      </div>
      <div>
        <label htmlFor={`${id}-message`} className="font-label text-sm tracking-wide">
          Mensagem
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={5}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${id}-message-error` : undefined}
          className={fieldClass}
        />
        {errors.message && (
          <p id={`${id}-message-error`} className="mt-1 text-sm text-[#B3261E]">
            {errors.message}
          </p>
        )}
      </div>
      <button
        type="submit"
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 font-label text-sm font-medium tracking-[0.12em] text-paper uppercase hover:brightness-110 sm:w-auto"
      >
        <Send className="size-4" aria-hidden="true" /> Enviar pelo WhatsApp
      </button>
      <p className="text-xs text-stone">Ao enviar, abrimos o WhatsApp com a sua mensagem pronta. Nada fica salvo neste site.</p>
    </form>
  );
}
