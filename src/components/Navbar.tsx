"use client";

import Link from 'next/link';
import { Shield, Globe } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';

export default function Navbar({ lang, dict }: { lang: string, dict: any }) {
    const router = useRouter();
    const pathname = usePathname();

    const toggleLanguage = () => {
        const newLang = lang === 'pt' ? 'en' : 'pt';
        const newPath = pathname.replace(`/${lang}`, `/${newLang}`);
        router.push(newPath);
    };

    return (
        <nav className="fixed w-full top-0 z-50 glass-effect">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <div className="flex-shrink-0 flex items-center gap-2">
                        <Shield className="w-8 h-8 text-accent" />
                        <Link href={`/${lang}`}>
                            <span className="text-2xl font-bold text-foreground tracking-widest uppercase">{dict.companyName}</span>
                        </Link>
                    </div>
                    <div className="hidden md:flex items-center gap-8">
                        {dict.navigation.map((item: any) => (
                            <Link
                                key={item.path}
                                href={`/${lang}${item.path}`}
                                className="text-foreground/70 hover:text-accent transition-colors text-sm font-medium uppercase tracking-wide"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleLanguage}
                            className="flex items-center gap-2 text-foreground/70 hover:text-accent transition-colors text-xs font-bold uppercase"
                        >
                            <Globe className="w-4 h-4" />
                            {lang === 'pt' ? 'EN' : 'PT'}
                        </button>
                        <div className="hidden md:block">
                            <button className="bg-accent text-[#1A0B2E] px-6 py-2.5 rounded-lg font-bold text-sm tracking-wide hover:brightness-110 transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)] border-none">
                                {lang === 'en' ? 'Request Quote' : 'Solicitar Orçamento'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
