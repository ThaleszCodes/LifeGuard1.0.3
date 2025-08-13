
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CourseBenefits from './components/CourseBenefits';
import Scenario from './components/MembersAreaPreview';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  const paymentLink = 'https://pay.kiwify.com.br/jZT9SdZ';

  return (
    <div className="bg-white text-gray-800">
      <Header paymentLink={paymentLink} />
      <main>
        <Hero paymentLink={paymentLink} />
        <CourseBenefits />
        <Scenario />
        <Pricing paymentLink={paymentLink} />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;