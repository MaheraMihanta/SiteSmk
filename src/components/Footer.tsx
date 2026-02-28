import { Church } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-10">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gold flex items-center justify-center">
              <Church className="w-4 h-4 text-primary" />
            </div>
            <span className="font-heading font-bold">Sampana Miaramilan'i Kristy (SMK)</span>
          </div>
          <p className="text-sm text-primary-foreground/60">© 2026 SMK Foibe. Zo rehetra voatokana.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
