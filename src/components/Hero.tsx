import { Button } from "@/components/ui/button";
import { Phone, Clock, Shield, Star } from "lucide-react";
import heroImage from "@/assets/plumber-hero.jpg";

const Hero = () => {
  return (
    <section className="bg-service-gradient py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                Профессиональные
                <span className="text-primary block">сантехнические</span>
                <span className="text-accent">услуги</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Быстро, качественно и надежно решаем любые проблемы с сантехникой. 
                Работаем 24/7 по всему городу.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-background/50 rounded-lg px-4 py-2 shadow-soft">
                <Clock className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Выезд за 30 минут</span>
              </div>
              <div className="flex items-center gap-2 bg-background/50 rounded-lg px-4 py-2 shadow-soft">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Гарантия 2 года</span>
              </div>
              <div className="flex items-center gap-2 bg-background/50 rounded-lg px-4 py-2 shadow-soft">
                <Star className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium">500+ довольных клиентов</span>
              </div>
            </div>


            <div className="text-center sm:text-left">
              <a href="tel:+7999123456" className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors">
                +7 (999) 123-45-67
              </a>
              <p className="text-sm text-muted-foreground">Звонки принимаем круглосуточно</p>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-strong">
              <img 
                src={heroImage} 
                alt="Профессиональный сантехник за работой" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;