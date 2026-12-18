import { site } from "@/data/site";
import type { Product } from "@/data/catalog";

export function whatsappUrl(message: string, number: string = site.whatsappNumber): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function productInquiryMessage(product: Product): string {
  return `Olá! Vi no site da IZZALOH e tenho interesse em: ${product.name} (código ${product.code}). Está disponível?`;
}

export interface ContactMessage {
  name: string;
  subject: string;
  message: string;
}

/** Monta a mensagem do formulário de contato. Nada é enviado a servidor: abre o WhatsApp. */
export function contactMessage({ name, subject, message }: ContactMessage): string {
  return [`Olá! Meu nome é ${name.trim()}.`, `Assunto: ${subject.trim()}`, "", message.trim()].join("\n");
}

export function validateContact(input: ContactMessage): Partial<Record<keyof ContactMessage, string>> {
  const errors: Partial<Record<keyof ContactMessage, string>> = {};
  if (input.name.trim().length < 2) errors.name = "Informe seu nome.";
  if (!input.subject.trim()) errors.subject = "Escolha um assunto.";
  if (input.message.trim().length < 5) errors.message = "Escreva sua mensagem.";
  return errors;
}
