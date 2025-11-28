import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { studioInfo } from '../../mock';

const AboutSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-lg">
              <img
                src={studioInfo.image}
                alt="Studio workspace"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[hsl(var(--beige))] p-8 rounded-lg shadow-xl">
              <p className="text-4xl font-display font-bold text-[hsl(var(--charcoal))]">{studioInfo.yearEstablished}</p>
              <p className="text-sm font-medium text-[hsl(var(--charcoal))]/70">Est.</p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.span
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-[hsl(var(--primary))] uppercase tracking-wider text-sm font-semibold"
              >
                About Our Studio
              </motion.span>
              <h2 className="text-4xl md:text-5xl font-display font-semibold text-foreground">
                Where Vision Meets
                <span className="block text-[hsl(var(--primary))]">Craftsmanship</span>
              </h2>
            </div>

            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                {studioInfo.mission}
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                {studioInfo.philosophy}
              </p>
            </div>

            <div className="pt-6 border-t border-border">
              <p className="text-2xl font-display font-semibold text-foreground">
                {studioInfo.founder}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {studioInfo.founderTitle}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;