"use client";

import React, { useState } from 'react';

export default function ContactForm({ lang }: { lang: string }) {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('loading');

        setTimeout(() => {
            setStatus('success');
        }, 1000);
    };

    const labels = {
        pt: {
            name: "Seu Nome",
            email: "Seu E-mail",
            message: "Como podemos te ajudar taticamente?",
            button: "Falar com Especialista",
            loading: "Enviando Plano...",
            success: "Mensagem tática enviada com sucesso!",
            error: "Infelizmente houve um erro. Tente via WhatsApp."
        },
        en: {
            name: "Your Name",
            email: "Your E-mail",
            message: "How can we help you tactically?",
            button: "Talk to an Expert",
            loading: "Sending Plan...",
            success: "Tactical message sent successfully!",
            error: "Unfortunately, there was an error. Try via WhatsApp."
        }
    };

    const currentLabels = lang === 'en' ? labels.en : labels.pt;

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md mx-auto w-full">
            <input
                type="text"
                name="name"
                placeholder={currentLabels.name}
                required
                className="p-3 rounded-md bg-surface border border-border-muted text-foreground placeholder:text-foreground/40 focus:outline-accent"
            />
            <input
                type="email"
                name="email"
                placeholder={currentLabels.email}
                required
                className="p-3 rounded-md bg-surface border border-border-muted text-foreground placeholder:text-foreground/40 focus:outline-accent"
            />
            <textarea
                name="message"
                placeholder={currentLabels.message}
                required
                rows={4}
                className="p-3 rounded-md bg-surface border border-border-muted text-foreground placeholder:text-foreground/40 focus:outline-accent"
            ></textarea>

            <button
                type="submit"
                disabled={status === 'loading'}
                className="bg-accent text-[#1A0B2E] px-8 py-4 rounded-lg font-bold disabled:opacity-75 hover:brightness-110 transition-all w-full border-none"
            >
                {status === 'loading' ? currentLabels.loading : currentLabels.button}
            </button>

            {status === 'success' && <p className="text-green-500 font-semibold mt-2 text-center">{currentLabels.success}</p>}
            {status === 'error' && <p className="text-red-500 font-semibold mt-2 text-center">{currentLabels.error}</p>}
        </form>
    );
}
