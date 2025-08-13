
import React from 'react';
import { CTAButton } from './CTAButton';

interface HeroProps {
    paymentLink: string;
}

const Hero: React.FC<HeroProps> = ({ paymentLink }) => {
    return (
        <section className="bg-white pt-20 pb-24 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-red-600 opacity-10" style={{clipPath: 'polygon(0 0, 100% 0, 100% 70%, 0 100%)'}}></div>
            <div className="container mx-auto px-6 relative z-10">
                <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 uppercase tracking-tighter">
                    Você está preparado para <span className="text-brand-red">salvar uma vida?</span>
                </h2>
                <h3 className="mt-4 text-5xl md:text-7xl font-black text-brand-red animate-pulse-fast uppercase">
                    A Morte Não Espera.
                </h3>
                <p className="mt-8 max-w-3xl mx-auto text-lg md:text-xl text-gray-700 font-medium">
                    Domine as técnicas de primeiros socorros que separam heróis de espectadores. Em uma emergência, cada segundo conta. Aja antes que seja tarde demais.
                </p>
                <div className="mt-12">
                    <CTAButton href={paymentLink}>
                        Quero Salvar Vidas AGORA!
                    </CTAButton>
                </div>
                <p className="mt-4 text-sm text-gray-600">Acesso imediato por apenas R$29,90</p>
            </div>
        </section>
    );
};

export default Hero;
