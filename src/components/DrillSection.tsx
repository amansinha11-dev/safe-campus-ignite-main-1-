import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Clock, Users, Zap, Target, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const DrillSection = () => {
  const { toast } = useToast();

  const handleStartVirtualDrill = () => {
    toast({
      title: "Virtual Drill Starting",
      description: "VR drill simulator will be launched here",
    });
  };

  const handleJoinDrill = () => {
    toast({
      title: "Joining Drill",
      description: "Connecting to scheduled drill session...",
    });
  };

  return (
    <section id="drills" className="py-20 bg-gradient-to-r from-primary/5 to-safety/5">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                Virtual Reality Training
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
                Interactive Emergency Drills
              </h2>
              <p className="text-lg text-muted-foreground">
                Practice real-life emergency scenarios through immersive virtual drills that adapt to your school's layout and regional disaster risks.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">Scenario-Based</h3>
                <p className="text-sm text-muted-foreground">Realistic emergency situations tailored to your region</p>
              </div>
              
              <div className="space-y-2">
                <div className="h-12 w-12 bg-safety/10 rounded-lg flex items-center justify-center">
                  <Zap className="h-6 w-6 text-safety" />
                </div>
                <h3 className="font-semibold text-foreground">Real-time Feedback</h3>
                <p className="text-sm text-muted-foreground">Instant performance analysis and improvement tips</p>
              </div>
            </div>
            
            <Button size="lg" className="group" onClick={handleStartVirtualDrill}>
              <Play className="mr-2 h-5 w-5" />
              Start Virtual Drill
            </Button>
          </div>
          
          <div className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Earthquake Drill - Classroom</CardTitle>
                  <Badge className="bg-primary/10 text-primary">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Completed
                  </Badge>
                </div>
                <CardDescription>Drop, Cover, and Hold On protocol practice</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>3:45 completed</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>Class 8-A (28 students)</span>
                  </div>
                </div>
                <div className="text-lg font-semibold text-safety">Score: 92/100</div>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Fire Evacuation - Full Building</CardTitle>
                  <Badge variant="outline">
                    Scheduled
                  </Badge>
                </div>
                <CardDescription>Complete school evacuation simulation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>Next: Tomorrow 10:00 AM</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>All classes (450 participants)</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full" onClick={handleJoinDrill}>
                  Join Drill
                </Button>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Flood Response - Ground Floor</CardTitle>
                  <Badge variant="outline" className="bg-warning/10 text-warning">
                    In Progress
                  </Badge>
                </div>
                <CardDescription>Vertical evacuation and safe zone identification</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>2:30 remaining</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>Class 6-B (24 students)</span>
                  </div>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-warning h-2 rounded-full" style={{ width: '65%' }}></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DrillSection;