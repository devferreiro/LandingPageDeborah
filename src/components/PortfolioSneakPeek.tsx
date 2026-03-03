import { ArrowRight } from 'lucide-react';

export default function PortfolioSneakPeek({ dict }: { dict: any }) {
    const { title, subtitle, items, viewAllText } = dict.portfolio;

    return (
        <section id="portfolio" className="py-24 bg-background/50 transition-colors duration-300 border-y border-border-muted">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground uppercase">{title}</h2>
                        <p className="text-foreground/60 mt-2">{subtitle}</p>
                    </div>
                    <a className="text-accent font-bold flex items-center gap-2 hover:gap-3 transition-all cursor-pointer" href="#">
                        {viewAllText} <ArrowRight className="w-5 h-5" />
                    </a>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {items.map((project: any, index: number) => (
                        <div key={index} className="space-y-6 group">
                            <div className="relative overflow-hidden rounded-2xl border border-border-muted aspect-video bg-surface">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
                            </div>
                            <div>
                                <h5 className="text-xl font-bold text-foreground">{project.title}</h5>
                                <p className="text-accent text-sm font-medium mt-1 uppercase">{project.category}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
