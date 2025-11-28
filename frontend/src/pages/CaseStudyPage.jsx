import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Calendar, User, Ruler } from 'lucide-react';
import ReactCompareImage from 'react-compare-image';
import { Button } from '../components/ui/button';
import { caseStudy } from '../mock';

const CaseStudyPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-8"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Projects
        </Button>
      </div>

      {/* Hero Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative h-[60vh] mb-16"
      >
        <img
          src={caseStudy.images[0]}
          alt={caseStudy.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Project Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-display font-semibold text-foreground mb-8">
            {caseStudy.title}
          </h1>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-[hsl(var(--primary))] mt-1" />
              <div>
                <p className="text-sm text-muted-foreground mb-1">Location</p>
                <p className="font-medium text-foreground">{caseStudy.location}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Ruler className="h-5 w-5 text-[hsl(var(--primary))] mt-1" />
              <div>
                <p className="text-sm text-muted-foreground mb-1">Area</p>
                <p className="font-medium text-foreground">{caseStudy.area}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Calendar className="h-5 w-5 text-[hsl(var(--primary))] mt-1" />
              <div>
                <p className="text-sm text-muted-foreground mb-1">Year</p>
                <p className="font-medium text-foreground">{caseStudy.year}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <User className="h-5 w-5 text-[hsl(var(--primary))] mt-1" />
              <div>
                <p className="text-sm text-muted-foreground mb-1">Client</p>
                <p className="font-medium text-foreground">{caseStudy.client}</p>
              </div>
            </div>
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl">
            {caseStudy.description}
          </p>
        </motion.div>

        {/* Before/After Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-display font-semibold text-foreground mb-8">
            Before & After
          </h2>
          <div className="rounded-lg overflow-hidden shadow-2xl">
            <ReactCompareImage
              leftImage={caseStudy.beforeImage}
              rightImage={caseStudy.afterImage}
              sliderLineColor="hsl(var(--primary))"
              sliderLineWidth={3}
              handleSize={40}
            />
          </div>
        </motion.div>

        {/* Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-display font-semibold text-foreground mb-8">
            Project Gallery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {caseStudy.images.slice(1).map((image, index) => (
              <div key={index} className="aspect-[4/3] overflow-hidden rounded-lg shadow-lg">
                <img
                  src={image}
                  alt={`Project image ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Materials Used */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-display font-semibold text-foreground mb-8">
            Materials & Finishes
          </h2>
          <div className="bg-card p-8 rounded-lg shadow-lg">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {caseStudy.materials.map((material, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--primary))]" />
                  <span className="text-foreground">{material}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Video Walkthrough */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <h2 className="text-3xl font-display font-semibold text-foreground mb-8">
            Video Walkthrough
          </h2>
          <div className="aspect-video rounded-lg overflow-hidden shadow-2xl bg-muted">
            <iframe
              width="100%"
              height="100%"
              src={caseStudy.videoUrl}
              title="Project Walkthrough"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CaseStudyPage;