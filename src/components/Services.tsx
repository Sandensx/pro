import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Wrench, 
  Droplets, 
  Zap, 
  Home, 
  AlertTriangle, 
  Settings,
  Phone
} from "lucide-react";

const services = [
  {
    icon: Droplets,
    title: "Устранение протечек",
    description: "Быстрое устранение протечек труб, кранов, соединений. Работаем с любыми типами труб.",
    price: "от 800 ₽"
  },
  {
    icon: Wrench,
    title: "Замена сантехники",
    description: "Установка и замена унитазов, раковин, смесителей, ванн. Качественный монтаж.",
    price: "от 1500 ₽"
  },
  {
    icon: Settings,
    title: "Прочистка засоров",
    description: "Устранение засоров в трубах, раковинах, унитазах. Используем профессиональное оборудование.",
    price: "от 1200 ₽"
  },
  {
    icon: Home,
    title: "Монтаж водопровода",
    description: "Проектирование и монтаж систем водоснабжения и канализации в квартирах и домах.",
    price: "от 2500 ₽"
  },
  {
    icon: Zap,
    title: "Аварийный вызов",
    description: "Круглосуточное устранение аварийных ситуаций. Выезд в течение 30 минут.",
    price: "от 1000 ₽"
  },
  {
    icon: AlertTriangle,
    title: "Диагностика",
    description: "Профессиональная диагностика сантехнических систем и выявление скрытых проблем.",
    price: "от 500 ₽"
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Наши услуги
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Полный спектр сантехнических работ для дома и офиса. 
            Все работы выполняются качественно с гарантией.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="hover:shadow-medium transition-all duration-300 hover:-translate-y-1 border-0 shadow-soft">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="text-muted-foreground">{service.description}</p>
                  <div className="text-2xl font-bold text-accent">{service.price}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Services;