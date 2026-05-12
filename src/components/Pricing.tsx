import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { cn } from '../lib/utils';

export function Pricing({ onGetStarted }: { onGetStarted: () => void }) {
  const plans = [
    {
      name: 'Starter',
      price: '999',
      description: 'Perfect for small businesses and startups looking for a professional start.',
      features: [
        'Custom Design',
        '3 Page Website',
        'Mobile Responsive',
        'Basic SEO',
        '1 Month Support'
      ],
      notIncluded: [
        'E-commerce Support',
        'Custom Animations',
        'Marketing Strategy'
      ],
      popular: false
    },
    {
      name: 'Professional',
      price: '2499',
      description: 'Ideal for growing companies needing more powerful digital solutions.',
      features: [
        'Premium UI/UX Design',
        '10 Page Website',
        'CMS Integration',
        'Advanced SEO',
        'Performance Optimization',
        '3 Months Support'
      ],
      notIncluded: [
        'Marketing Strategy'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Tailored solutions for large-scale projects and complex business needs.',
      features: [
        'Full Digital Strategy',
        'Unlimited Pages',
        'Custom Software Dev',
        'Enterprise Security',
        'Dedicated Manager',
        'Priority 24/7 Support'
      ],
      notIncluded: [],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-900/30">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Simple <span className="text-gradient">Flexible</span> Pricing
          </motion.h2>
          <p className="text-slate-400">Choose the plan that fits your business needs. No hidden fees, just transparent value.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "p-8 rounded-[40px] flex flex-col relative",
                plan.popular ? "bg-slate-900 border-2 border-brand-primary shadow-2xl shadow-brand-primary/10" : "glass"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-white shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl font-display font-bold text-white">
                    {plan.price === 'Custom' ? '' : '$'}
                  </span>
                  <span className="text-5xl font-display font-bold text-white">
                    {plan.price}
                  </span>
                  {plan.price !== 'Custom' && <span className="text-slate-500 font-medium ml-1">/project</span>}
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {plan.features.map(feature => (
                  <div key={feature} className="flex items-center gap-3 text-sm">
                    <div className="w-5 h-5 rounded-full bg-brand-primary/20 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-brand-primary" />
                    </div>
                    <span className="text-slate-300">{feature}</span>
                  </div>
                ))}
                {plan.notIncluded.map(feature => (
                  <div key={feature} className="flex items-center gap-3 text-sm opacity-40 grayscale">
                    <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                      <X className="w-3 h-3 text-slate-500" />
                    </div>
                    <span className="text-slate-500 line-through">{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={onGetStarted}
                className={cn(
                  "w-full py-4 rounded-2xl font-bold transition-all text-center",
                  plan.popular ? "btn-primary" : "btn-secondary"
                )}
              >
                {plan.price === 'Custom' ? 'Contact Our Sales' : 'Get Started Now'}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
