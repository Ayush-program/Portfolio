import React from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Education } from '../components/Education';
import { Skills } from '../components/Skills';
import { FeaturedProjects } from '../components/FeaturedProjects';
import { Experience } from '../components/Experience';
import { Services } from '../components/Services';
import { Workflow } from '../components/Workflow';
import { Stats } from '../components/Stats';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { ChatWidget } from '../components/ChatWidget';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 relative">
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Skills />
      <FeaturedProjects />
      <Experience />
      <Services />
      <Workflow />
      <Stats />
      <ContactSection />
      <Footer />
      <ChatWidget />
    </main>
  );
}
