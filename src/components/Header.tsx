import { Button } from "@/components/ui/button";
import { Phone, Wrench } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-background/95 backdrop-blur-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Wrench className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-primary">СантехПро</h1>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <a href="#services" className="text-foreground hover:text-primary transition-colors">
            Услуги
          </a>
          <a href="#advantages" className="text-foreground hover:text-primary transition-colors">
            Преимущества
          </a>
          <a href="#contact" className="text-foreground hover:text-primary transition-colors">
            Контакты
          </a>
        </nav>

      </div>
    </header>
  );
};

export default Header;