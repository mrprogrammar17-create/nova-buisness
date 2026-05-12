import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO at FinTech Flow',
      content: 'Nova transformed our complex financial dashboard into something our users actually love to use. Their attention to detail is unmatched.',
      avatar: 'https://i.pravatar.cc/150?u=sarah'
    },
    {
      name: 'Michael Chen',
      role: 'Founder of StyleLabs',
      content: 'Working with Nova was the best decision for our rebranding. They captured our essence perfectly and delivered beyond expectations.',
      avatar: 'https://i.pravatar.cc/150?u=michael'
    },
    {
      name: 'Elena Rodriguez',
      role: 'Marketing Director',
      content: 'The SEO results we saw within just 3 months were incredible. Our organic traffic doubled and leads are more qualified than ever.',
      avatar: 'https://i.pravatar.cc/150?u=elena'
    }
  ];

  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            What Our <span className="text-gradient">Clients</span> Say
          </motion.h2>
          <div className="flex items-center justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
            ))}
            <span className="ml-2 text-slate-400 font-medium font-display">Average 4.9/5 Rating</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-[32px] relative"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-white/5" />
              <p className="text-slate-300 italic mb-8 relative z-10 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full border-2 border-brand-primary"
                />
                <div>
                  <div className="text-white font-bold">{testimonial.name}</div>
                  <div className="text-slate-500 text-xs font-medium uppercase tracking-widest">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
