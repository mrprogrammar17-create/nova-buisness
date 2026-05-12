/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { DetailsModal } from './components/DetailsModal';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Navbar onGetStarted={openModal} />
      <main>
        <Hero onGetStarted={openModal} />
        <About />
        <Services />
        <Portfolio onGetStarted={openModal} />
        <Pricing onGetStarted={openModal} />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      
      <DetailsModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}

