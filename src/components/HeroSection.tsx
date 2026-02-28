import heroBg from "@/assets/hero-community.png";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Users } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="Fiarahamonina tanora" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-hero opacity-80" />
      </div>
      <div className="relative container py-24 md:py-36">
        <div className="max-w-2xl animate-fade-up">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 text-gold text-sm font-medium mb-6">
            <Users className="w-4 h-4" />
            Birao Nasionaly
          </span>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-primary-foreground mb-6 leading-tight">
            Miantsoa hanao ady masina. Préparez la geurre
            <br />
            <span className="text-gradient-gold">Joela 4:9, Joel 4:9 (Louis Segond).</span>
          </h1>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-lg font-body">
            Sehatra iombonana ho an'ny SMK FPVM. Mifandray, mizara, ary mitombo miaraka.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/feed">
              <Button variant="hero" size="xl">
                Midira amin'ny fiarahamonina
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/entities">
              <Button
                variant="outline"
                size="xl"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              >
                Jereo ny sampana
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
