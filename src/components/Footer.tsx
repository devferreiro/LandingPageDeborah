import { Shield, Mail, MapPin } from 'lucide-react';

export default function Footer({ lang, dict }: { lang: string, dict: any }) {
    return (
        <footer className="bg-background border-t border-border-muted pt-20 pb-10 text-foreground transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <Shield className="w-8 h-8 text-accent" />
                            <span className="text-2xl font-bold uppercase tracking-widest">{dict.companyName}</span>
                        </div>
                        <p className="text-foreground/60 text-sm leading-relaxed">
                            {lang === 'en' ? 'Forging the future of software through tactical precision and high-performance design.' : 'Forjando o futuro do software através de precisão tática e design de alta performance.'}
                        </p>
                    </div>

                    <div>
                        <h6 className="text-foreground font-bold mb-6 uppercase tracking-wider">{lang === 'en' ? 'Services' : 'Serviços'}</h6>
                        <ul className="space-y-4 text-sm text-foreground/60">
                            <li><a className="hover:text-accent transition-colors" href="#">{lang === 'en' ? 'Web Development' : 'Desenvolvimento Web'}</a></li>
                            <li><a className="hover:text-accent transition-colors" href="#">{lang === 'en' ? 'Scalable Apps' : 'Apps Escaláveis'}</a></li>
                            <li><a className="hover:text-accent transition-colors" href="#">{lang === 'en' ? 'Digital Strategy' : 'Estratégia Digital'}</a></li>
                            <li><a className="hover:text-accent transition-colors" href="#">Cloud Solutions</a></li>
                        </ul>
                    </div>

                    <div>
                        <h6 className="text-foreground font-bold mb-6 uppercase tracking-wider">{lang === 'en' ? 'Company' : 'Empresa'}</h6>
                        <ul className="space-y-4 text-sm text-foreground/60">
                            <li><a className="hover:text-accent transition-colors" href="#">{lang === 'en' ? 'About Us' : 'Sobre Nós'}</a></li>
                            <li><a className="hover:text-accent transition-colors" href="#">{lang === 'en' ? 'Portfolio' : 'Portfólio'}</a></li>
                            <li><a className="hover:text-accent transition-colors" href="#">{lang === 'en' ? 'Process' : 'Processo'}</a></li>
                            <li><a className="hover:text-accent transition-colors" href="#">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h6 className="text-foreground font-bold mb-6 uppercase tracking-wider">{lang === 'en' ? 'Contact' : 'Contato'}</h6>
                        <ul className="space-y-4 text-sm text-foreground/60">
                            <li className="flex items-center gap-3">
                                <Mail className="w-4 h-4 text-accent" />
                                hello@tactit.software
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-accent mt-0.5" />
                                <span>{lang === 'en' ? 'Tech District, Level 14' : 'Tech District, Nível 14'}<br />Innovation Bay</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-border-muted flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-foreground/40 uppercase tracking-widest text-center">
                    <p>© {new Date().getFullYear()} {dict.companyName}. {lang === 'en' ? 'All tactical rights reserved.' : 'Todos os direitos táticos reservados.'}</p>
                    <div className="flex gap-8">
                        <a className="hover:text-foreground transition-colors" href="#">{lang === 'en' ? 'Privacy' : 'Privacidade'}</a>
                        <a className="hover:text-foreground transition-colors" href="#">{lang === 'en' ? 'Terms' : 'Termos'}</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
