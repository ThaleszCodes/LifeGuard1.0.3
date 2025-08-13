
import React from 'react';
import { CTAButton } from './CTAButton';

interface PricingProps {
    paymentLink: string;
}

const Pricing: React.FC<PricingProps> = ({ paymentLink }) => {
    return (
        <section className="py-20 bg-white" style={{background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(243,244,246,1) 100%)'}}>
            <div className="container mx-auto px-6">
                <div className="max-w-2xl mx-auto text-center bg-white p-10 rounded-2xl shadow-2xl border-2 border-red-500 animate-glow">
                    <h2 className="text-2xl font-bold uppercase text-gray-700">Acesso Imediato e Vitalício</h2>
                    <p className="text-lg mt-2 text-gray-600">O conhecimento para salvar uma vida não tem preço. Mas seu acesso a ele tem uma condição imperdível.</p>
                    
                    <div className="my-6">
                        <p className="line-through text-2xl text-gray-500">DE R$ 197,00</p>
                        <p className="text-lg font-semibold text-gray-800">POR APENAS:</p>
                        <p className="text-7xl font-black text-brand-red my-2">
                            R$29<span className="text-5xl align-top">,90</span>
                        </p>
                        <p className="font-semibold text-gray-800">Pagamento Único</p>
                    </div>

                    <CTAButton href={paymentLink} className="w-full">
                        SIM, QUERO MEU ACESSO AGORA!
                    </CTAButton>
                    
                    <div className="mt-6 text-sm text-gray-600">
                        <p className="font-bold">✓ Pagamento 100% Seguro</p>
                        <p className="font-bold">✓ Acesso Liberado na Hora</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;