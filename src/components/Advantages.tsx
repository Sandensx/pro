import { Card, CardContent } from "@/components/ui/card";
import { 
  Clock, 
  Shield, 
  Star, 
  Award, 
  Users, 
  Banknote 
} from "lucide-react";

const advantages = [
  {
    icon: Clock,
    title: "Быстрый выезд",
    description: "Приезжаем к вам в течение 30 минут после звонка, работаем без выходных 24/7"
  },
  {
    icon: Shield,
    title: "Гарантия качества",
    description: "Предоставляем гарантию на все виды работ до 2 лет, используем качественные материалы"
  },
  {
    icon: Star,
    title: "Опыт и профессионализм",
    description: "Более 10 лет опыта, сертифицированные мастера, постоянное повышение квалификации"
  },
  {
    icon: Award,
    title: "Лицензии и сертификаты",
    description: "Все необходимые лицензии и допуски, страхование ответственности"
  },
  {
    icon: Users,
    title: "500+ довольных клиентов",
    description: "Высокие оценки клиентов, множество положительных отзывов и рекомендаций"
  },
  {
    icon: Banknote,
    title: "Честные цены",
    description: "Фиксированные расценки, никаких скрытых доплат, бесплатная диагностика при заказе ремонта"
  }
];

const Advantages = () => {
  return (
    <section id="advantages" className="py-20 bg-service-gradient">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Почему выбирают нас
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Мы работаем для того, чтобы вы были довольны результатом и рекомендовали нас друзьям
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon;
            return (
              <Card key={index} className="text-center hover:shadow-medium transition-all duration-300 hover:-translate-y-1 border-0 shadow-soft bg-background/70 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-foreground">
                    {advantage.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {advantage.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Advantages;