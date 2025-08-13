
import React from 'react';

const Scenario: React.FC = () => {
    return (
        <section className="py-20 bg-gray-900 text-white">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-4xl font-extrabold">
                    Uma Emergência Acontece.
                </h2>
                <h3 className="text-4xl md:text-5xl font-black text-brand-red mt-2 uppercase animate-pulse-fast">
                    Qual dos dois será você?
                </h3>
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-4">
                    
                    {/* Card 1: SEM TREINAMENTO */}
                    <div className="bg-gray-800 p-8 rounded-lg border-2 border-red-700/50 shadow-lg flex flex-col items-center">
                        <CrossIcon className="h-16 w-16 text-red-500 mb-4" />
                        <h4 className="text-2xl font-bold uppercase text-red-500">Sem o Treinamento</h4>
                        <p className="mt-2 text-red-300 font-semibold text-lg">Pânico. Desespero. Impotência.</p>
                        <ul className="mt-6 space-y-3 text-left text-gray-300">
                            <li className="flex items-start"><span className="text-red-500 mr-3 font-bold">»</span>Paralisia pelo medo de piorar a situação.</li>
                            <li className="flex items-start"><span className="text-red-500 mr-3 font-bold">»</span>Segundos preciosos desperdiçados em hesitação.</li>
                            <li className="flex items-start"><span className="text-red-500 mr-3 font-bold">»</span>O arrependimento eterno de não saber o que fazer.</li>
                            <li className="flex items-start"><span className="text-red-500 mr-3 font-bold">»</span>Você se torna apenas mais um espectador do desastre.</li>
                        </ul>
                    </div>

                    {/* Card 2: COM TREINAMENTO */}
                    <div className="bg-white p-8 rounded-lg border-2 border-white/50 shadow-2xl flex flex-col items-center transform md:scale-110">
                         <ShieldIcon className="h-16 w-16 text-brand-red mb-4" />
                         <h4 className="text-2xl font-bold uppercase text-brand-red">Com o Treinamento</h4>
                         <p className="mt-2 text-gray-800 font-semibold text-lg">Ação. Controle. Esperança.</p>
                         <ul className="mt-6 space-y-3 text-left text-gray-700">
                            <li className="flex items-start"><span className="text-brand-red mr-3 font-bold">✓</span>Calma e clareza para avaliar e agir corretamente.</li>
                            <li className="flex items-start"><span className="text-brand-red mr-3 font-bold">✓</span>Confiança para executar as manobras que salvam.</li>
                            <li className="flex items-start"><span className="text-brand-red mr-3 font-bold">✓</span>Você se torna a ponte entre a vítima e a sobrevivência.</li>
                            <li className="flex items-start"><span className="text-brand-red mr-3 font-bold">✓</span>A paz de saber que você fez TUDO que era possível.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

// SVG Icons
const CrossIcon: React.FC<{className: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);
const ShieldIcon: React.FC<{className: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.417l5.611-1.548A12.001 12.001 0 0012 21.056a12.001 12.001 0 003.389-.537l5.611 1.548A12.02 12.02 0 0021 8.958a11.955 11.955 0 01-2.382-1.016z" />
    </svg>
);


export default Scenario;
