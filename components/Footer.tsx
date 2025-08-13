
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="container mx-auto px-6 py-10 text-center">
                <div className="mb-6">
                    <h3 className="font-bold text-xl mb-2">Contato e Suporte</h3>
                    <p className="text-gray-400">Tamires Alves</p>
                    <p className="text-gray-400">Email: tamiresoficialalves@gmail.com</p>
                    <p className="text-gray-400">Telefone/WhatsApp: (53) 99115-2051</p>
                </div>
                <div className="border-t border-gray-700 pt-6 text-sm text-gray-500">
                    <p className="mb-2">
                        &copy; {new Date().getFullYear()} Curso Primeiros Socorros. Todos os direitos reservados.
                    </p>
                    <p>
                        Aviso Legal: Este produto não substitui o parecer profissional. Sempre consulte um profissional da saúde para tratar de assuntos relativos à saúde. As técnicas de primeiros socorros devem ser aplicadas com responsabilidade e conforme a situação.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
