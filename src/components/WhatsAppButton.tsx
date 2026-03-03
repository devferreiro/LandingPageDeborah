import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton({ dict }: { dict: any }) {
    const { number, message } = dict.whatsapp;

    // Create wa.me link
    const waLink = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

    return (
        <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-[0_0_20px_rgba(37,211,102,0.5)] hover:bg-[#20bd5a] hover:scale-110 transition-all duration-300"
            aria-label="Falar no WhatsApp"
        >
            <MessageCircle className="w-8 h-8 fill-current" />
        </a>
    );
}
