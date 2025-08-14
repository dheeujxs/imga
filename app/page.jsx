"use client";

import FeaturesSection from "@/components/features";
import InteractiveStats from "@/components/interactive-stats";
import { Ripple } from "@/components/magicui/ripple";
import PricingSection from "@/components/pricing";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React, { useState, useEffect } from "react";

// Hero Section Component
const HeroSection = () => {
  const [textVisible, setTextVisible] = useState(false);
  const [demoHovered, setDemoHovered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setTextVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Floating gradient elements */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-900/20 rounded-full filter blur-3xl translate-x-1/2 translate-y-1/2"></div>
      <Ripple />
      <div className="text-center z-10 px-6 w-full max-w-7xl">
        <div
          className={`transition-all duration-700 ease-out ${textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="mb-8">
            <span className="inline-block px-4 py-2 bg-white/5 backdrop-blur-md rounded-full border border-white/10 text-sm text-cyan-400 font-medium">
              AI-Powered Creativity
            </span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-bold mb-6 tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
              Transform
            </span>
            <br />
            <span className="text-white">Your Visual Content</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            The next generation of image editing powered by AI. Automate tedious tasks, 
            enhance creativity, and produce professional results in seconds.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link href="/dashboard">
              <Button 
                variant="primary" 
                size="xl"
                className="group transition-all hover:shadow-lg hover:shadow-blue-500/30"
              >
                <span className="group-hover:translate-x-1 transition-transform">
                  Get Started →
                </span>
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="xl"
              className="border-white/20 hover:bg-white/5 hover:border-white/30"
            >
              Explore Features
            </Button>
          </div>
        </div>

        {/* Modern Demo Interface */}
        <div
          className={`relative max-w-5xl mx-auto transition-all duration-700 ease-out ${
            textVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-20"
          } ${demoHovered ? "transform scale-[1.02]" : ""}`}
          onMouseEnter={() => setDemoHovered(true)}
          onMouseLeave={() => setDemoHovered(false)}
        >
          <div className="relative">
            {/* Floating card effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl blur-md opacity-30"></div>
            
            <div className="relative backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/15 rounded-3xl overflow-hidden">
              {/* Window controls */}
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="text-sm font-medium bg-white/5 px-3 py-1 rounded-full text-white/80">
                  imga Editor
                </div>
                <div className="w-8"></div>
              </div>
              
              {/* Toolbar */}
              <div className="p-4 flex justify-between items-center">
                <div className="flex space-x-2">
                  {['Select', 'Crop', 'Adjust', 'Filters', 'AI Tools'].map((item, i) => (
                    <button 
                      key={i}
                      className="px-3 py-1.5 text-sm rounded-md bg-white/5 hover:bg-white/10 transition-colors text-white/80"
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-md text-white font-medium text-sm">
                  Export
                </button>
              </div>
              
              {/* Main canvas area */}
              <div className="p-6">
                <div className="relative h-80 w-full rounded-xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 via-purple-600/30 to-cyan-600/30"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <div className="absolute -inset-4 bg-blue-500 rounded-full blur-xl opacity-20"></div>
                      <div className="relative w-32 h-32 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                        Your Canvas
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating elements */}
                  <div className="absolute top-8 left-8 w-16 h-16 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                    <span className="text-2xl">✨</span>
                  </div>
                  <div className="absolute bottom-8 right-8 w-16 h-16 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                    <span className="text-2xl">🎨</span>
                  </div>
                </div>
              </div>
              
              {/* Status bar */}
              <div className="p-3 bg-white/5 text-xs text-white/60 flex justify-between items-center">
                <div>AI Model: v2.4.1</div>
                <div>Ready</div>
                <div>100%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main App Component
const App = () => {
  return (
    <div className="pt-36">
      <HeroSection />
      <InteractiveStats />
      <FeaturesSection />
      <PricingSection />

      {/* Final CTA Section */}
      <section className="py-20 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold mb-6">
            Ready to{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Create Something Amazing?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of creators who are already using AI to transform
            their images and bring their vision to life.
          </p>
          <Link href="/dashboard">
            <Button variant="primary" size="xl">
              🌟 Start Creating Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default App;