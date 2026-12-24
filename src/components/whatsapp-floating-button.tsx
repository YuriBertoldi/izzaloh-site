import { WhatsAppIcon } from "@/components/icons";
import { whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppFloatingButton() {
  return (
    <a
      href={whatsappUrl("Olá! Vim pelo site da IZZALOH e gostaria de atendimento.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp (abre em nova aba)"
      className="fixed right-4 bottom-4 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-whatsapp px-5 text-paper shadow-lg shadow-ink/20 transition-transform hover:scale-105 md:right-6 md:bottom-6"
    >
      <WhatsAppIcon className="size-6" aria-hidden="true" />
      <span className="hidden font-label text-sm font-medium tracking-wide sm:inline">WhatsApp</span>
    </a>
  );
}
