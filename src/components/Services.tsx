import { Zap, Terminal, Layout } from 'lucide-react';

const iconMap: Record<string, any> = {
    Zap,
    Terminal,
    Layout
};

export default function Services({ dict }: { dict: any }) {
    const { sectionBadge, title, items } = dict.services;

    return (
        <section id="servicos" className="py-24 bg-background transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-16">
                    <h2 className="text-accent font-bold tracking-widest uppercase text-sm mb-4">{sectionBadge}</h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-foreground">{title}</h3>
                    <div className="h-1.5 w-20 bg-accent mt-6 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {items.map((item: any, index: number) => {
                        const IconComponent = iconMap[item.icon] || Zap;
                        return (
                            <div
                                key={index}
                                className="group p-8 rounded-2xl border border-border-muted bg-surface/30 hover:bg-surface/50 transition-all hover:border-accent/50"
                            >
                                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                                    <IconComponent className="text-accent w-8 h-8" />
                                </div>
                                <h4 className="text-xl font-bold text-foreground mb-3">{item.title}</h4>
                                <p className="text-foreground/60 leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
