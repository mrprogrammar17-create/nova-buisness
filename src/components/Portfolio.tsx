import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { ProjectModal } from './ProjectModal';

interface Project {
  title: string;
  category: string;
  image: string;
  description: string;
  longDescription: string;
  tech: string[];
  url: string;
}

export function Portfolio({ onGetStarted }: { onGetStarted: () => void }) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: 'Cloud Accounting System',
      category: 'Enterprise Solution',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800',
      description: 'Professional cloud-based accounting solution for modern businesses.',
      longDescription: 'A robust financial management platform designed to streamline complex accounting workflows. It features automated invoicing, secure expense tracking, and real-time financial analytics with bank-grade encryption.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'Financial APIs'],
      url: 'https://accounting-app-a9zhvxqlvnsocswucz3q3u.streamlit.app/'
    },
    {
      title: 'SaaS Dashboard',
      category: 'UI/UX Design',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
      description: 'Intuitive management interface for a cloud infrastructure provider.',
      longDescription: 'Designed from the ground up to handle massive data streams. This dashboard simplifies complex cloud infrastructure monitoring into actionable visual insights for site reliability engineers.',
      tech: ['React', 'D3.js', 'Framer Motion', 'GraphQL'],
      url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200'
    },
    {
      title: 'E-commerce Modern Experience',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800',
      description: 'A cutting-edge retail experience with fluid animations and secure checkout.',
      longDescription: 'An editorial-style web experience that balances high-impact typography with fluid web animations. This e-commerce solution focuses on conversion and premium user journey mapping.',
      tech: ['React', 'Tailwind CSS', 'Redux', 'Stripe'],
      url: 'https://e-commerce-flow--kamrakhan292.replit.app'
    }
  ];

  return (
    <section id="portfolio" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Selected <span className="text-gradient">Masterpieces</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-slate-400 text-lg"
            >
              Explore our latest projects where creativity meets technical excellence. We turn complex ideas into elegant digital realities.
            </motion.p>
          </div>
          <motion.button 
            onClick={onGetStarted}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="btn-secondary"
          >
            Start Your Project
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="group relative overflow-hidden rounded-3xl aspect-4/3 bg-slate-900 cursor-pointer"
            >
              <img 
                src={project.image} 
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-transparent to-transparent opacity-100 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="text-brand-primary text-xs font-bold uppercase tracking-wider mb-2">{project.category}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">
                  {project.description}
                </p>
                <div className="mt-4 flex items-center gap-2 text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>View Details</span>
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
}
