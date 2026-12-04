import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/brand';

export default function WhatsAppFloat() {
  return (
    <a
      href={BRAND.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Dashy Digital on WhatsApp"
      className="fixed bottom-5 right-5 z-50 group flex items-center gap-2.5 rounded-full bg-[#24117F] pl-4 pr-5 py-3.5 text-white shadow-[0_12px_30px_rgba(36,17,127,0.35)] ring-2 ring-white transition-all duration-300 hover:bg-[#17143D] hover:-translate-y-1"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8BFFF] opacity-40" />
        <MessageCircle className="relative h-5 w-5 text-white" aria-hidden="true" />
      </span>
      <span className="text-sm font-semibold tracking-tight hidden sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
}
