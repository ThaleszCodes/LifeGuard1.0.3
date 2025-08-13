
import React from 'react';
import { CTAButton } from './CTAButton';

interface HeaderProps {
    paymentLink: string;
}

const Header: React.FC<HeaderProps> = ({ paymentLink }) => {
    return (
        <header className="bg-white/80 backdrop-blur-lg shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                <div className="flex items-center">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-red" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                    </svg>
                    <h1 className="font-bold text-xl ml-2 text-gray-800">Primeiros Socorros: Salve Vidas</h1>
                </div>
                <div className="hidden md:block">
                   <CTAButton href={paymentLink} size="sm">
                        INSCREVA-SE JÁ
                   </CTAButton>
                </div>
            </div>
        </header>
    );
};

export default Header;
