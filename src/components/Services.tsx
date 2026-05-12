import { motion } from 'motion/react';
import { Code, Palette, Search, Megaphone, CheckCircle2 } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: <Code className="w-6 h-6" />,
      title: 'Web Development',
      description: 'Building fast, responsive, and scalable web applications using the latest technologies and frameworks.',
      features: ['React & Next.js', 'E-commerce', 'CMS Integration']
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: 'UI/UX Design',
      description: 'Crafting intuitive and visually stunning user interfaces that provide exceptional user experiences.',
      features: ['User Research', 'Wireframing', 'Prototyping']
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: 'SEO Optimization',
      description: 'Optimizing your digital presence to rank higher in search results and drive more organic traffic.',
      features: ['Keyword Research', 'On-page SEO', 'Technical Audit']
    },
    {
      icon: <Megaphone className="w-6 h-6" />,
      title: 'Digital Marketing',
      description: 'Creating comprehensive marketing strategies that help you reach your target audience and grow your brand.',
      features: ['Social Media', 'Content Strategy', 'PPC Campaigns']
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Our <span className="text-gradient">Specialized</span> Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 text-lg"
          >
            We offer a comprehensive suite of digital services designed to help your business thrive in the modern online landscape.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-3xl group"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/20 text-brand-primary flex items-center justify-center mb-6 group-hover:bg-brand-primary group-hover:text-white transition-all">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-3">
                {service.features.map(feature => (
                  <li key={feature} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-brand-secondary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
