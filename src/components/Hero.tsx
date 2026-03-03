import { MessageCircle } from 'lucide-react';

export default function Hero({ dict }: { dict: any }) {
    const { badge, title, subtitle, ctaText, secondaryCtaText, badgeStatus } = dict.hero;

    return (
        <section className="relative pt-32 pb-32 lg:pt-48 lg:pb-40 overflow-hidden bg-background text-foreground transition-colors duration-300">
            {/* Background Grain/Texture effect from proto */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#00E5FF 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-widest mb-8">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                    </span>
                    {badgeStatus}
                </div>

                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
                    {title}
                </h1>

                <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-foreground/60 mb-12 leading-relaxed">
                    {subtitle}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="flex items-center gap-3 bg-accent text-[#1A0B2E] px-8 py-4 rounded-xl font-bold text-lg hover:scale-[1.02] transition-all shadow-[0_0_30px_rgba(0,229,255,0.4)] border-none">
                        <MessageCircle className="w-6 h-6" />
                        {ctaText}
                    </button>
                    <button className="px-8 py-4 text-foreground font-semibold border border-foreground/10 rounded-xl hover:bg-foreground/5 transition-all">
                        {secondaryCtaText}
                    </button>
                </div>
            </div>
        </section>
    );
}
