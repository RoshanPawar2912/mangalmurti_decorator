import { waLink, defaultWaMessage } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

// Persistent WhatsApp button — the primary conversion action on mobile.
export function FloatingWhatsApp() {
  return (
    <a
      href={waLink(defaultWaMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[color:var(--whatsapp)] py-3.5 pl-3.5 pr-4 text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 active:scale-95 md:bottom-6 md:right-6"
    >
      <WhatsAppIcon width={26} height={26} />
      <span className="hidden text-sm font-semibold sm:inline">Chat with us</span>
    </a>
  );
}
