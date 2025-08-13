
import React from 'react';

const BenefitCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-brand-red transform hover:-translate-y-2 transition-transform duration-300">
        <div className="flex justify-center items-center h-16 w-16 rounded-full bg-red-100 mx-auto mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-center text-gray-800">{title}</h3>
        <p className="mt-2 text-center text-gray-600">{description}</p>
    </div>
);

const CourseBenefits: React.FC = () => {
    const benefits = [
        {
            icon: <HeartIcon />,
            title: "RCP de Alto Impacto",
            description: "Aprenda a Ressuscitação Cardiopulmonar que pode dobrar as chances de sobrevivência."
        },
        {
            icon: <ChokeIcon />,
            title: "Manobras de Desengasgo",
            description: "Domine a Manobra de Heimlich em adultos, crianças e bebês. Não congele na hora H."
        },
        {
            icon: <BleedIcon />,
            title: "Controle de Hemorragias",
            description: "Saiba como parar sangramentos severos que podem levar à morte em minutos."
        },
        {
            icon: <BurnIcon />,
            title: "Queimaduras e Choques",
            description: "Primeiras ações cruciais em acidentes com queimaduras e choques elétricos."
        },
        {
            icon: <BrainIcon />,
            title: "Reconhecimento de AVC",
            description: "Identifique os sinais de um Acidente Vascular Cerebral e ganhe tempo precioso."
        },
        {
            icon: <KitIcon />,
            title: "Kit de Primeiros Socorros",
            description: "Descubra o que é essencial ter em seu kit para estar sempre pronto para agir."
        }
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900">O que você vai <span className="text-brand-red">DOMINAR</span> no curso?</h2>
                <p className="text-center mt-4 max-w-2xl mx-auto text-lg text-gray-600">Conhecimento que transforma pânico em ação. Veja o arsenal de técnicas que você terá.</p>
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => (
                        <BenefitCard key={index} {...benefit} />
                    ))}
                </div>
            </div>
        </section>
    );
};

// SVG Icons
const HeartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
);
const ChokeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);
const BleedIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-red" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 9a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" opacity="0.4"/>
    </svg>
);
const BurnIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7.C14.5 5 16.5 8 16.5 10c0 1-1.5 3-5.5 3-1 0-2-1-2-1" />
    </svg>
);
const BrainIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.5 7a.5.5 0 00-1 0V8.2A5.13 5.13 0 0012 5a5.13 5.13 0 00-4.5 3.2V7a.5.5 0 00-1 0v4.2A5.13 5.13 0 0011 19v-2.5a.5.5 0 00-1 0V19a5.13 5.13 0 004.5-3.2V19a.5.5 0 001 0v-2.8A5.13 5.13 0 0017.5 13z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14a2 2 0 100-4 2 2 0 000 4z" />
    </svg>
);
const KitIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
    </svg>
);

export default CourseBenefits;
