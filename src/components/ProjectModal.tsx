import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, CheckCircle2, Layout, Database, Smartphone } from 'lucide-react';

interface Project {
  title: string;
  category: string;
  image: string;
  description: string;
  longDescription: string;
  tech: string[];
  url: string;
}

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 40 }}
          className="relative w-full max-w-4xl glass rounded-[40px] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col md:flex-row"
        >
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-slate-900/50 hover:bg-white/10 text-white transition-all z-20 backdrop-blur-sm"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
            <div className="mb-8">
              <span className="text-brand-primary text-xs font-bold uppercase tracking-widest mb-2 block">
                {project.category}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{project.title}</h2>
              <p className="text-slate-400 leading-relaxed italic">
                {project.description}
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                  <Layout className="w-4 h-4 text-brand-secondary" />
                  Project Overview
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {project.longDescription}
                </p>
              </div>

              <div>
                <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                  <Database className="w-4 h-4 text-brand-secondary" />
                  Core Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-slate-300 font-medium whitespace-nowrap">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-white/5 flex gap-4">
                <a 
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  Visit Project
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button 
                    onClick={onClose}
                    className="btn-secondary flex-1"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
