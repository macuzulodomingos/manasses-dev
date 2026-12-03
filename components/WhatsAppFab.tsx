import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site-config";
import type { Dictionary } from "@/lib/i18n";

// Botão flutuante de WhatsApp — só no mobile, onde o canal principal deve estar sempre a um toque.
export default function WhatsAppFab({ dict }: { dict: Dictionary }) {
  return (
    <a
      href={whatsappLink(dict.common.whatsappDefaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.common.talkOnWhatsAppNewWindow}
      className="md:hidden fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-complementary text-white shadow-lg shadow-black/20 ring-4 ring-complementary/20 transition-transform active:scale-95"
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </a>
  );
}
