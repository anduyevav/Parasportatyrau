import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, CENTER_INFO } from '../data/paraSportsData';

export function WhatsAppFloatingButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Быстрый переход в WhatsApp ${CENTER_INFO.phoneDisplay}`}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 px-4 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-full shadow-lg border border-emerald-600/30 transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15803D] min-h-[48px]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">
        WhatsApp <span className="hidden sm:inline tabular-nums">· {CENTER_INFO.phoneDisplay}</span>
      </span>
    </a>
  );
}
