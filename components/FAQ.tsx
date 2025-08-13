import React, { useState } from 'react';

interface AccordionItemProps {
    title: string;
    children: React.ReactNode;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ title, children }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full text-left py-4 px-2 flex justify-between items-center hover:bg-gray-50 focus:outline-none"
            >
                <span className="text-lg font-semibold text-gray-800">{title}</span>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </span>
            </button>
            <div className={`overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                <div className="p-4 bg-gray-50 text-gray-700">
                    {children}
                </div>
            </div>
        </div>
    );
};

const FAQ: React.FC = () => {
    return (
        <section className="py-20 bg-gray-100">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8">Dúvidas? <span className="text-brand-red">Nós respondemos.</span></h2>
                <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg">
                    <AccordionItem title="Por quanto tempo terei acesso ao curso?">
                        O acesso é vitalício! Você paga uma única vez e pode rever as aulas sempre que quiser, para sempre. Inclusive todas as futuras atualizações.
                    </AccordionItem>
                    <AccordionItem title="Vou receber um certificado?">
                        Sim! Ao concluir 100% do curso, você poderá emitir seu certificado de conclusão diretamente da plataforma, sem custo adicional.
                    </AccordionItem>
                    <AccordionItem title="Preciso de algum conhecimento prévio?">
                        O curso é explicado de forma mais simples o possível a fim de ajudar você a memorizar as técnicas através de ilustrações que facilitam o aprendizado!
                    </AccordionItem>
                    <AccordionItem title="Como receberei o acesso?">
                        O acesso é imediato após a confirmação do pagamento. Você receberá um e-mail da plataforma Kiwify com seu link de acesso, login e senha para entrar na área de membros.
                    </AccordionItem>
                </div>
            </div>
        </section>
    );
};

export default FAQ;