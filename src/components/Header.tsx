import React from 'react';
import { Button } from '@/components/ui/button';
import { Shield, Menu, User, UserPlus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Header = () => {
  const { toast } = useToast();

  const handleLogin = () => {
    toast({
      title: "Login",
      description: "Login functionality will be implemented here",
    });
  };

  const handleRegister = () => {
    toast({
      title: "Register", 
      description: "Registration functionality will be implemented here",
    });
  };

  const handleMenuToggle = () => {
    toast({
      title: "Menu",
      description: "Mobile menu will be implemented here",
    });
  };

  return (
    <header className="bg-card/80 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-xl font-bold text-foreground">SafeLearn</h1>
              <p className="text-sm text-muted-foreground">Disaster Preparedness Education</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#modules" className="text-foreground hover:text-primary transition-colors">
              Learning Modules
            </a>
            <a href="#drills" className="text-foreground hover:text-primary transition-colors">
              Virtual Drills
            </a>
            <a href="#dashboard" className="text-foreground hover:text-primary transition-colors">
              Dashboard
            </a>
            <a href="#emergency" className="text-foreground hover:text-primary transition-colors">
              Emergency Contacts
            </a>
          </nav>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" className="hidden md:flex" onClick={handleRegister}>
              <UserPlus className="h-4 w-4 mr-2" />
              Register
            </Button>
            <Button variant="ghost" size="sm" className="hidden md:flex" onClick={handleLogin}>
              <User className="h-4 w-4 mr-2" />
              Login
            </Button>
            <Button variant="outline" size="sm" className="md:hidden" onClick={handleMenuToggle}>
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;