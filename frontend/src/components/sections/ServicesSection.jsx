import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Compass, Building2, Maximize2, Hammer, Sofa } from 'lucide-react';
import { services } from '../../mock';

const serviceIcons = {
  'Interior Design': Compass,
  'Architecture': Building2,
  'Space Planning': Maximize2,
  'Renovation & Construction': Hammer,
  'Furniture Design': Sofa
};

const ServicesSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 space-y-4"
        >
          <span className="text-[hsl(var(--primary))] uppercase tracking-wider text-sm font-semibold">
            Our Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-semibold text-foreground">
            Comprehensive Design
            <span className="block text-[hsl(var(--primary))]">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From concept to completion, we offer a full spectrum of design services tailored to your vision
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.title];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-lg bg-card hover:shadow-2xl transition-all duration-500"
              >
                {/* Image Background */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--charcoal))] via-[hsl(var(--charcoal))]/60 to-transparent" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[hsl(var(--beige))] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {Icon && <Icon className="h-6 w-6 text-[hsl(var(--charcoal))]" />}
                  </div>
                  <h3 className="text-2xl font-display font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;