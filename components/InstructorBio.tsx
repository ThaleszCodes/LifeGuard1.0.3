
import React from 'react';

const Guarantee: React.FC = () => {
    return (
        <section className="py-20 bg-gray-100">
            <div className="container mx-auto px-6">
                <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-2xl border-t-8 border-brand-red text-center">
                    <div className="flex justify-center items-center mb-6">
                         <ShieldCheckIcon className="h-20 w-20 text-brand-red" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 uppercase">
                        Seu Risco é <span className="text-brand-red">Absolutamente Zero</span>
                    </h2>
                    <p className="mt-6 text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
                        Você tem <strong>7 dias completos</strong> para mergulhar no curso. Se, por qualquer motivo, você não sentir que este é o conhecimento mais crucial que poderia adquirir, basta 1 clique para ter <strong>100% do seu dinheiro de volta.</strong>
                    </p>
                    <p className="mt-4 font-semibold text-gray-800">
                        Sem perguntas, sem burocracia, sem ressentimentos.
                    </p>
                    <div className="mt-8 border-t-2 border-dashed border-gray-300 pt-6">
                        <p className="text-gray-600 italic">Nossa confiança na transformação que este curso oferece é total. Por isso, assumimos todo o risco por você.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

const ShieldCheckIcon: React.FC<{className: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" d="M12.012 2.25c.495 0 .985.088 1.447.257a12.032 12.032 0 017.536 7.536c.17.462.257.952.257 1.447s-.088.985-.257 1.447a12.032 12.032 0 01-7.536 7.536 11.95 11.95 0 01-1.447.257c-.495 0-.985-.088-1.447-.257a12.032 12.032 0 01-7.536-7.536A11.95 11.95 0 012.25 12.012c0-.495.088-.985.257-1.447A12.032 12.032 0 0110.045 3.03 11.95 11.95 0 0112.012 2.25zm.28 14.75a.75.75 0 001.06-1.06l-4.25-4.25a.75.75 0 00-1.06 0l-2.25 2.25a.75.75 0 001.06 1.06l1.72-1.72 3.72 3.72z" clipRule="evenodd" />
    </svg>
);


export default Guarantee;
