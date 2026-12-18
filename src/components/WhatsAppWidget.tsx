import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, siteConfig } from '@/data/siteConfig';

export function WhatsAppWidget() {
  return (
    <a
      id="whatsapp-floating-btn"
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${siteConfig.brand.name} on WhatsApp`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#15803d] px-4 py-3 text-sm font-semibold text-white shadow-elevated transition-all hover:-translate-y-0.5 hover:bg-[#166534] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Desk</span>
    </a>
  );
}
