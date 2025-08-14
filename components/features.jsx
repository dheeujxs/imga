"use client";

import { useIntersectionObserver } from "@/hooks/use-landing-hooks";
import { useState } from "react";

// Feature Card Component (updated for side-by-side layout)
const FeatureCard = ({ icon, title, description, position = 'left', delay = 0 }) => {
  const [ref, isVisible] = useIntersectionObserver();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      ref={ref}
      className={`backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-8 transition-all duration-700 cursor-pointer ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${isHovered ? "transform scale-105 shadow-2xl" : ""}`}
      style={{ 
        transitionDelay: `${delay}ms`,
        textAlign: position === 'left' ? 'right' : 'left'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`flex ${position === 'left' ? 'justify-end' : 'justify-start'}`}>
        <div className="text-4xl mb-4">{icon}</div>
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-300 leading-relaxed">{description}</p>
    </div>
  );
};

// Features Section Component with vertical line
const FeaturesSection = () => {
  const features = [
    {
      icon: "✂️",
      title: "Smart Crop & Resize",
      description: "Interactive cropping with aspect ratio constraints and intelligent resizing.",
      position: 'left'
    },
    {
      icon: "🎨",
      title: "Color Adjustment",
      description: "Professional-grade brightness, contrast, and saturation controls.",
      position: 'right'
    },
    {
      icon: "🤖",
      title: "AI Background Removal",
      description: "Remove or replace backgrounds instantly using advanced AI.",
      position: 'left'
    },
    {
      icon: "🔧",
      title: "AI Content Editor",
      description: "Edit images with natural language prompts using generative AI.",
      position: 'right'
    },
    {
      icon: "📏",
      title: "Image Extender",
      description: "Expand your canvas with AI-powered generative fill.",
      position: 'left'
    },
    {
      icon: "⬆️",
      title: "AI Upscaler",
      description: "Enhance image resolution up to 4x using AI technology.",
      position: 'right'
    },
  ];

  return (
    <section className="py-20 relative" id="features">
      {/* Vertical center line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent hidden lg:block"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-6">
            Powerful AI Features
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Everything you need to create, edit, and enhance images with AI.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left column */}
          <div className="space-y-16 lg:pr-16">
            {features.filter(f => f.position === 'left').map((feature, index) => (
              <FeatureCard 
                key={`left-${index}`} 
                {...feature} 
                delay={index * 100} 
              />
            ))}
          </div>
          
          {/* Right column */}
          <div className="space-y-16 lg:pl-16 lg:mt-32">
            {features.filter(f => f.position === 'right').map((feature, index) => (
              <FeatureCard 
                key={`right-${index}`} 
                {...feature} 
                delay={index * 100} 
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}; 

export default FeaturesSection;