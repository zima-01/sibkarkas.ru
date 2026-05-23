import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import {Link} from 'react-router-dom';
import { VKShareButton, VKIcon } from 'react-share';
import { TelegramShareButton, TelegramIcon } from 'react-share';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: '#projects', label: 'Наши проекты' },
    { href: '#technology', label: 'Технология' },
    { href: '#steps', label: 'Этапы работ' },
    { href: '#team', label: 'Команда' },
    { href: '#contacts', label: 'Контакты' },
  ];

  const services = [
    'Каркасные дома',
    'Бани',
    'Пристройки',
    'Проектирование',
  ];

  return (
    
    <footer id="contacts" className="bg-[#191919] text-white">
      {/* Main Footer */}
      <div className="container-custom px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1 - Logo & About */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="inline-block mb-6">
              <span className="text-2xl font-bold font-['Montserrat']">
                СИБ<span className="text-[#D4A853]">КАРКАС</span>
              </span>
            </a>
            <p className="text-white/70 leading-relaxed mb-6">
              Строим современные каркасные дома в Сибири с 2019 года. 
              Гарантия качества — 5 лет.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              <VKShareButton url="https://sibkarkas.ru" title="СИБКАРКАС">
               <VKIcon size={32} round={false} />
                </VKShareButton>
              <TelegramShareButton url="https://t.me/sibkarkas">
               <TelegramIcon size={32} round={false} />
                </TelegramShareButton>
                <a href="https://max.ru/join/jX-0DQw9Ac3EmjI_eVPVJFP9_N2z9-r0lQNKKRaDg5w" target="_blank" rel="noopener noreferrer">
                 <img src="https://maxicons.ru/icons/MAX.svg" alt="MAX" width={32} height={32} />
                </a>
            </div>
          </div>

          {/* Column 2 - Navigation */}
          <div>
            <h4 className="text-lg font-bold mb-6">Навигация</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-[#D4A853] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div>
            <h4 className="text-lg font-bold mb-6">Услуги</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <span className="text-white/70">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contacts */}
          <div>
            <h4 className="text-lg font-bold mb-6">Контакты</h4>
            <div className="space-y-4">
              <a
                href="tel:+79087737878"
                className="flex items-start gap-3 text-white/70 hover:text-[#D4A853] transition-colors"
              >
                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-medium text-white">+7 908 773 78 78</div>
                  <div className="text-sm">Ежедневно с 9:00 до 20:00</div>
                </div>
              </a>

              <a
                href="mailto:sib.karkas@yandex.ru"
                className="flex items-start gap-3 text-white/70 hover:text-[#D4A853] transition-colors"
              >
                <Mail className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>sib.karkas@yandex.ru</span>
              </a>

              <div className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>
                  <div>г. Иркутск</div>
                  <div>ул. Мобильная</div>
                </div>
              </div>

              <div className="flex items-start gap-3 text-white/70">
                <Clock className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>
                  <div>Пн-Пт: 9:00 — 20:00</div>
                  <div>Сб: 10:00 — 17:00</div>
                  <div>Вс: выходной</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
<div className="border-t border-white/10">
  <div className="container-custom px-4 sm:px-6 lg:px-8 py-6">
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
      <div className="text-white/50 text-sm text-center sm:text-left">
        © {currentYear} СИБКАРКАС. Все права защищены.
      </div>
      
      <div className="flex gap-6 text-sm">
        <Link to="/privacy-policy" className="text-white/50 hover:text-[#D4A853] transition-colors">
          Политика конфиденциальности
        </Link>
        <Link to="/offer" className="text-white/50 hover:text-[#D4A853] transition-colors">
          Договор оферты
        </Link>            
      </div>
      
      <div className="text-white/40 text-xs flex items-center gap-1">
        <span>Сделано с любовью и кофе</span>
        <span>by</span>
        <a 
          href="https://github.com/zima-01" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:text-[#D4A853] transition-colors flex items-center gap-1"
        >
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
          </svg>
          <span>Dmitri Zimarev</span>
        </a>
      </div>
    </div>
  </div>
</div>
    </footer>
  );
};

export default Footer;
