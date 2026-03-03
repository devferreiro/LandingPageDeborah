import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import Services from "../../components/Services";
import PortfolioSneakPeek from "../../components/PortfolioSneakPeek";
import ContactForm from "../../components/ContactForm";
import WhatsAppButton from "../../components/WhatsAppButton";
import Footer from "../../components/Footer";
import { getDictionary } from "../../config/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params;
    const { global } = getDictionary(lang);
    return {
        title: `${global.companyName} | ${lang === 'en' ? 'Tactical Solutions' : 'Soluções em TI'}`,
        description: global.companyDescription || "Software sob medida focado em eficiência e escalabilidade.",
    };
}

export async function generateStaticParams() {
    return [{ lang: 'pt' }, { lang: 'en' }];
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params;
    const dict = getDictionary(lang);

    return (
        <div className="bg-background text-foreground transition-colors duration-300">
            <Navbar lang={lang} dict={dict.global} />
            <main className="min-h-screen flex flex-col pt-20">
                <Hero dict={dict.home} />
                <Services dict={dict.home} />
                <PortfolioSneakPeek dict={dict.home} />

                {/* Contact Section */}
                <section id="contato" className="py-24 bg-background text-foreground border-t border-border-muted">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-3xl mx-auto text-center mb-16">
                            <h2 className="text-4xl font-bold mb-4 uppercase">
                                {lang === 'en' ? 'Start your Project' : 'Inicie seu Projeto'}
                            </h2>
                            <p className="text-foreground/60">
                                {lang === 'en' ? 'We are ready to transform your vision into tactical reality.' : 'Estamos prontos para transformar sua visão em realidade tática.'}
                            </p>
                        </div>
                        <ContactForm lang={lang} />
                    </div>
                </section>

            </main>
            <Footer lang={lang} dict={dict.global} />
            <WhatsAppButton dict={dict.global} />
        </div>
    );
}
