// Update this page (the content is just a fallback if you fail to update the page)

import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ModulesSection from "@/components/ModulesSection";
import DrillSection from "@/components/DrillSection";
import DashboardSection from "@/components/DashboardSection";
import EmergencySection from "@/components/EmergencySection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ModulesSection />
        <DrillSection />
        <DashboardSection />
        <EmergencySection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
