import { Wrench, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Wrench className="h-8 w-8" />
              <h3 className="text-2xl font-bold">СантехПро</h3>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Профессиональные сантехнические услуги в Москве и Московской области. 
              Быстро, качественно, с гарантией.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Контакты</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5" />
                <a href="tel:+7999123456" className="hover:text-accent transition-colors">
                  +7 (999) 123-45-67
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5" />
                <a href="mailto:info@santehpro.ru" className="hover:text-accent transition-colors">
                  info@santehpro.ru
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5" />
                <span>Москва и МО</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Услуги</h4>
            <div className="space-y-2 text-primary-foreground/80">
              <div>Устранение протечек</div>
              <div>Замена сантехники</div>
              <div>Прочистка засоров</div>
              <div>Монтаж водопровода</div>
              <div>Аварийный вызов 24/7</div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
          <p>&copy; 2024 СантехПро. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;