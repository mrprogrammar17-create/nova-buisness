import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, User, Mail, Briefcase, MessageSquare } from 'lucide-react';

interface DetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DetailsModal({ isOpen, onClose }: DetailsModalProps) {
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
        onClose();
        setIsSuccess(false);
        setStep(1);
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg glass rounded-[40px] shadow-2xl overflow-hidden"
        >
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 text-slate-400 transition-all z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-10">
            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-10"
              >
                <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Request Received!</h3>
                <p className="text-slate-400 font-display italic">We'll analyze your project details and contact you shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">Get Started</h3>
                  <p className="text-slate-400 text-sm">Tell us about your project vision.</p>
                </div>

                <div className="space-y-6">
                  {step === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest font-bold text-slate-500 flex items-center gap-2">
                          <User className="w-3 h-3" /> Full Name
                        </label>
                        <input required type="text" placeholder="Jane Cooper" className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-1 focus:ring-brand-primary" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest font-bold text-slate-500 flex items-center gap-2">
                          <Mail className="w-3 h-3" /> Email
                        </label>
                        <input required type="email" placeholder="jane@example.com" className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-1 focus:ring-brand-primary" />
                      </div>
                      <button type="button" onClick={nextStep} className="btn-primary w-full mt-4">Next Step</button>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4"
                    >
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest font-bold text-slate-500 flex items-center gap-2">
                          <Briefcase className="w-3 h-3" /> Project Type
                        </label>
                        <select className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-1 focus:ring-brand-primary appearance-none text-white">
                          <option className="bg-slate-900">Next-Gen Web App</option>
                          <option className="bg-slate-900">Premium Branding</option>
                          <option className="bg-slate-900">E-commerce Solution</option>
                          <option className="bg-slate-900">Custom UI/UX</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest font-bold text-slate-500 flex items-center gap-2">
                          <MessageSquare className="w-3 h-3" /> Brief Description
                        </label>
                        <textarea rows={3} placeholder="Tell us more..." className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-1 focus:ring-brand-primary resize-none" />
                      </div>
                      <div className="flex gap-4">
                        <button type="button" onClick={prevStep} className="btn-secondary flex-1">Back</button>
                        <button type="submit" className="btn-primary flex-[2]">Finalize Request</button>
                      </div>
                    </motion.div>
                  )}
                </div>

                <div className="mt-8 flex justify-center gap-2">
                  <div className={cn("w-2 h-2 rounded-full transition-all", step === 1 ? "bg-brand-primary w-6" : "bg-white/20")} />
                  <div className={cn("w-2 h-2 rounded-full transition-all", step === 2 ? "bg-brand-primary w-6" : "bg-white/20")} />
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// Helper function needed because this is a new file
function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(' ');
}
