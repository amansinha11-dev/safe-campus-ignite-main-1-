import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { 
  Phone, 
  MapPin, 
  Clock, 
  AlertTriangle, 
  Shield, 
  Hospital, 
  Truck,
  Radio,
  ExternalLink
} from 'lucide-react';

const EmergencySection = () => {
  const { toast } = useToast();

  const handleViewStatus = () => {
    toast({
      title: "Emergency Status",
      description: "Real-time emergency status dashboard will be shown here",
    });
  };

  const handleCall = (name: string, phone: string) => {
    toast({
      title: `Calling ${name}`,
      description: `Initiating call to ${phone}`,
    });
  };

  const handleReportEmergency = () => {
    toast({
      title: "Emergency Report",
      description: "Emergency reporting form will be opened here",
      variant: "destructive",
    });
  };

  const handleViewMaps = () => {
    toast({
      title: "Evacuation Maps",
      description: "Interactive evacuation routes will be displayed here",
    });
  };

  const handleJoinNetwork = () => {
    toast({
      title: "Communication Network",
      description: "Connecting to emergency communication hub...",
    });
  };

  const emergencyContacts = [
    {
      service: 'National Emergency',
      number: '112',
      description: 'All-in-one emergency number',
      icon: Shield,
      type: 'primary',
      available: '24/7'
    },
    {
      service: 'Fire Brigade',
      number: '101',
      description: 'Fire emergency services',
      icon: Truck,
      type: 'emergency',
      available: '24/7'
    },
    {
      service: 'Police',
      number: '100',
      description: 'Law enforcement',
      icon: Shield,
      type: 'primary',
      available: '24/7'
    },
    {
      service: 'Medical Emergency',
      number: '108',
      description: 'Ambulance services',
      icon: Hospital,
      type: 'safety',
      available: '24/7'
    }
  ];

  const localContacts = [
    {
      role: 'School Emergency Coordinator',
      name: 'Dr. Priya Sharma',
      phone: '+91 98765 43210',
      location: 'Main Office, Block A'
    },
    {
      role: 'Fire Safety Officer',
      name: 'Mr. Rajesh Kumar',
      phone: '+91 98765 43211',
      location: 'Security Office'
    },
    {
      role: 'Medical Officer',
      name: 'Dr. Anita Verma',
      phone: '+91 98765 43212',
      location: 'Medical Room, Ground Floor'
    },
    {
      role: 'Local Disaster Management',
      name: 'District Collector Office',
      phone: '+91 98765 43213',
      location: 'Sector 15, Administrative Block'
    }
  ];

  return (
    <section id="emergency" className="py-20 bg-gradient-to-b from-emergency/5 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 bg-emergency/10 text-emergency border-emergency/20">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Emergency Response
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Emergency Contact Directory
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Quick access to essential emergency contacts and real-time communication tools
          </p>
        </div>

        {/* Emergency Alert */}
        <Card className="mb-12 border-emergency/20 bg-emergency/5">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 bg-emergency/10 rounded-full flex items-center justify-center">
                <Radio className="h-6 w-6 text-emergency animate-pulse" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">Emergency Alert System Active</h3>
                <p className="text-muted-foreground">
                  No active emergencies. System monitoring 24/7 for regional disaster warnings.
                </p>
              </div>
              <Button variant="emergency" size="sm" onClick={handleViewStatus}>
                View Status
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* National Emergency Numbers */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Phone className="h-5 w-5" />
                <span>National Emergency Numbers</span>
              </CardTitle>
              <CardDescription>
                Essential emergency services available across India
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {emergencyContacts.map((contact, index) => {
                const IconComponent = contact.icon;
                return (
                  <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                        contact.type === 'primary' ? 'bg-primary/10' :
                        contact.type === 'emergency' ? 'bg-emergency/10' :
                        'bg-safety/10'
                      }`}>
                        <IconComponent className={`h-5 w-5 ${
                          contact.type === 'primary' ? 'text-primary' :
                          contact.type === 'emergency' ? 'text-emergency' :
                          'text-safety'
                        }`} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{contact.service}</h4>
                        <p className="text-sm text-muted-foreground">{contact.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">{contact.number}</div>
                      <div className="text-xs text-muted-foreground flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {contact.available}
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Local Emergency Contacts */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <span>Local Emergency Contacts</span>
              </CardTitle>
              <CardDescription>
                School and regional emergency coordinators
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {localContacts.map((contact, index) => (
                <div key={index} className="p-4 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-foreground">{contact.role}</h4>
                      <p className="text-sm text-primary">{contact.name}</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => handleCall(contact.name, contact.phone)}>
                      <Phone className="h-3 w-3 mr-1" />
                      Call
                    </Button>
                  </div>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Phone className="h-3 w-3" />
                      <span>{contact.phone}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-3 w-3" />
                      <span>{contact.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <div className="h-16 w-16 bg-emergency/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="h-8 w-8 text-emergency" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Report Emergency</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Immediately report any emergency situation
              </p>
              <Button variant="emergency" size="sm" className="w-full" onClick={handleReportEmergency}>
                Report Now
              </Button>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Evacuation Routes</h3>
              <p className="text-sm text-muted-foreground mb-4">
                View interactive school evacuation maps
              </p>
              <Button variant="outline" size="sm" className="w-full" onClick={handleViewMaps}>
                <ExternalLink className="h-3 w-3 mr-1" />
                View Maps
              </Button>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <div className="h-16 w-16 bg-safety/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Radio className="h-8 w-8 text-safety" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Communication Hub</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Access real-time emergency communications
              </p>
              <Button variant="safety" size="sm" className="w-full" onClick={handleJoinNetwork}>
                Join Network
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default EmergencySection;