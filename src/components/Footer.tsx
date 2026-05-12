import { motion } from 'motion/react';
import { Rocket, Facebook, Twitter, Instagram, Linkedin, Github } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-slate-950 border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-brand-primary to-brand-secondary flex items-center justify-center p-2">
                <Rocket className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-display font-bold tracking-tight text-white">
                NOVA
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              We are a team of passionate digital craftsmen dedicated to building premium digital experiences that push boundaries.
            </p>
            <div className="flex gap-4">
              {[Twitter, Instagram, Linkedin, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-brand-primary hover:text-white transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-4">
              {['Web Design', 'Development', 'Mobile Apps', 'Branding', 'SEO'].map(link => (
                <li key={link}>
                  <a href="#" className="text-slate-400 hover:text-brand-primary text-sm transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Our Work', 'Testimonials', 'Careers', 'Contact'].map(link => (
                <li key={link}>
                  <a href="#" className="text-slate-400 hover:text-brand-primary text-sm transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-6">Stay updated with our latest news and project releases.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="email@example.com"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary w-full"
              />
              <button className="bg-brand-primary p-3 rounded-xl hover:bg-brand-secondary transition-colors">
                <Github className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-500 text-xs">
            © {currentYear} Nova Digital Agency. All rights reserved.
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-slate-500 hover:text-white text-xs">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-white text-xs">Terms of Service</a>
            <a href="#" className="text-slate-500 hover:text-white text-xs">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
