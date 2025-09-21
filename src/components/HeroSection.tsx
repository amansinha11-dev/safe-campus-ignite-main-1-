import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Shield, Users, Award } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import heroImage from '@/assets/hero-disaster-prep.jpg';

const HeroSection = () => {
  const { toast } = useToast();

  const handleStartLearning = () => {
    const modulesSection = document.getElementById('modules');
    modulesSection?.scrollIntoView({ behavior: 'smooth' });
    toast({
      title: "Welcome to SafeLearn! 🎓",
      description: "Explore our disaster preparedness modules below",
    });
  };

  const handleWatchDemo = () => {
    toast({
      title: "Demo Video",
      description: "Demo video player will be implemented here",
    });
  };

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-primary/5 via-background to-safety/5">
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <Shield className="h-4 w-4" />
                <span>Approved by NDMA & Education Ministry</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                Disaster
                <span className="block text-primary">Preparedness</span>
                Education System
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed">
                Empower students and staff with life-saving knowledge through interactive learning modules, 
                virtual drills, and real-time emergency response training.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="group" onClick={handleStartLearning}>
                Start Learning
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="group" onClick={handleWatchDemo}>
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>
            
            <div className="flex items-center space-x-8 pt-8">
              <div className="flex items-center space-x-2">
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">10,000+</div>
                  <div className="text-sm text-muted-foreground">Students Trained</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="h-12 w-12 bg-safety/10 rounded-lg flex items-center justify-center">
                  <Award className="h-6 w-6 text-safety" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">500+</div>
                  <div className="text-sm text-muted-foreground">Schools Connected</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={heroImage} 
                alt="Students learning disaster preparedness" 
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            
            {/* Floating cards */}
            <div className="absolute -top-4 -left-4 bg-card p-4 rounded-xl shadow-lg border">
              <div className="flex items-center space-x-2">
                <div className="h-3 w-3 bg-safety rounded-full animate-pulse" />
                <span className="text-sm font-medium">Live Emergency Drill</span>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -right-4 bg-card p-4 rounded-xl shadow-lg border">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">98%</div>
                <div className="text-xs text-muted-foreground">Preparedness Score</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;