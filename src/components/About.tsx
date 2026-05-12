import { motion } from 'motion/react';
import { Target, Eye, Users, Palette } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10 rounded-[48px] overflow-hidden aspect-square"
            >
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                alt="Our Team"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-brand-primary/10 mix-blend-overlay" />
            </motion.div>
            
            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-8 -right-8 glass p-8 rounded-3xl z-20 max-w-[280px] hidden sm:block"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-brand-primary/20 flex items-center justify-center text-brand-primary">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-2xl font-bold text-white">45+</span>
                  <span className="text-xs text-slate-400 font-medium">Experts</span>
                </div>
              </div>
              <p className="text-sm text-slate-400">Our multicultural team brings diverse perspectives to every challenge.</p>
            </motion.div>

            {/* Decorative circles */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-primary/30 rounded-full blur-3xl opacity-20" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-secondary/30 rounded-full blur-3xl opacity-20" />
          </div>

          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-8"
            >
              Who We <span className="text-gradient">Are</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-slate-400 mb-12 leading-relaxed"
            >
              Nova is more than just a digital agency. We are a collective of designers, developers, and strategists who believe that technology should be as beautiful as it is functional. Since 2018, we've been helping companies of all sizes redefine their digital presence.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                {
                  icon: <Target className="w-6 h-6" />,
                  title: 'Our Mission',
                  desc: 'To bridge the gap between complex technology and human-centric design, creating experiences that resonate.'
                },
                {
                  icon: <Eye className="w-6 h-6" />,
                  title: 'Our Vision',
                  desc: 'To become the global benchmark for digital innovation and aesthetic excellence in the creative industry.'
                }
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-brand-primary">{item.icon}</div>
                    <h3 className="text-xl font-bold">{item.title}</h3>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
