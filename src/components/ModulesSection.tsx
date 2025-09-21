import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Clock, Users, Award, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import earthquakeIcon from '@/assets/earthquake-icon.jpg';
import floodIcon from '@/assets/flood-icon.jpg';
import fireIcon from '@/assets/fire-icon.jpg';

const ModulesSection = () => {
  const { toast } = useToast();

  const handleStartModule = (moduleTitle: string) => {
    toast({
      title: `Starting ${moduleTitle}`,
      description: "Module player will be implemented here",
    });
  };

  const handleViewAllModules = () => {
    toast({
      title: "All Modules",
      description: "Complete modules library will be shown here",
    });
  };

  const modules = [
    {
      id: 'earthquake',
      title: 'Earthquake Safety',
      description: 'Learn essential earthquake preparedness, drop-cover-hold techniques, and post-earthquake safety protocols.',
      image: earthquakeIcon,
      duration: '45 mins',
      participants: '2,500',
      progress: 75,
      difficulty: 'Beginner',
      color: 'bg-primary/10 text-primary',
    },
    {
      id: 'flood',
      title: 'Flood Response',
      description: 'Understanding flood warnings, evacuation procedures, and water safety measures for different flood scenarios.',
      image: floodIcon,
      duration: '35 mins',
      participants: '1,800',
      progress: 60,
      difficulty: 'Intermediate',
      color: 'bg-safety/10 text-safety',
    },
    {
      id: 'fire',
      title: 'Fire Safety & Evacuation',
      description: 'Fire prevention, escape planning, and proper use of fire safety equipment in educational institutions.',
      image: fireIcon,
      duration: '40 mins',
      participants: '3,200',
      progress: 90,
      difficulty: 'Beginner',
      color: 'bg-emergency/10 text-emergency',
    },
  ];

  return (
    <section id="modules" className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Interactive Learning
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Disaster Preparedness Modules
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive, region-specific training modules designed for Indian schools and colleges
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {modules.map((module) => (
            <Card key={module.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
              <CardHeader className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={module.image} 
                    alt={module.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className={module.color}>
                      {module.difficulty}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-6">
                <CardTitle className="text-xl mb-2">{module.title}</CardTitle>
                <CardDescription className="text-muted-foreground mb-4 line-clamp-2">
                  {module.description}
                </CardDescription>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{module.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{module.participants}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{module.progress}%</span>
                    </div>
                    <Progress value={module.progress} className="h-2" />
                  </div>
                  
                  <Button className="w-full group" onClick={() => handleStartModule(module.title)}>
                    Start Module
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" onClick={handleViewAllModules}>
            View All Modules
            <Award className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ModulesSection;