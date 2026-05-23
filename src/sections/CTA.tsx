import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Phone, Mail, MapPin, CheckCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link } from 'react-router-dom';

const CTA = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzJtH0cGXa4NvPQ5jPUEG28qdG6D9qAJIYCT9oDRy-8vAjuQ3JQuU6StQA814nX99WI/exec';

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!formData.name.trim()) {
      setError('Пожалуйста, введите ваше имя');
      return;
    }
    
    if (!formData.phone.trim()) {
      setError('Пожалуйста, введите номер телефона');
      return;
    }
    
    setIsSending(true);
    
    try {
      // Отправка с mode: 'no-cors' для обхода CORS
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          message: formData.message || ''
        })
      });
      
      // Считаем отправку успешной
      setIsSubmitted(true);
      setIsDialogOpen(true);
      setFormData({ name: '', phone: '', message: '' });
      
      setTimeout(() => {
        setIsDialogOpen(false);
        setIsSubmitted(false);
        setIsSending(false);
      }, 3000);
      
    } catch (err) {
      console.error('Ошибка отправки:', err);
      setError('Не удалось отправить заявку. Пожалуйста, попробуйте позже или позвоните нам.');
      setIsSending(false);
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="relative py-24 md:py-32">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/cta-bg.jpg"
          alt="Строительная площадка"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#191919]/95 via-[#191919]/80 to-[#191919]/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Готовы начать
              <br />
              <span className="text-[#D4A853]">строительство?</span>
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-lg">
              Оставьте заявку прямо сейчас и получите бесплатную консультацию 
              архитектора с выездом на участок. Рассчитаем точную смету и ответим 
              на все ваши вопросы.
            </p>

            {/* Contact Info */}
            <div className="space-y-4">
              <a href="tel:+79087737878" className="flex items-center gap-4 text-white hover:text-[#D4A853] transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-[#D4A853]/20 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-white/60">Позвоните нам</div>
                  <div className="text-lg font-semibold">+7 (908) 773 78 78</div>
                </div>
              </a>

              <a href="mailto:sib.karkas@yandex.ru" className="flex items-center gap-4 text-white hover:text-[#D4A853] transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-[#D4A853]/20 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-white/60">Напишите нам</div>
                  <div className="text-lg font-semibold">sib.karkas@yandex.ru</div>
                </div>
              </a>

              <div className="flex items-center gap-4 text-white">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-white/60">Приезжайте на объект</div>
                  <div className="text-lg font-semibold">г. Иркутск, ул. Мобильная</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form Card */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-[#2C1810] mb-2">Получить консультацию</h3>
              <p className="text-[#6B6560] mb-6">Заполните форму и мы свяжемся с вами в течение 30 минут</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-[#2C1810] font-medium">Ваше имя *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Иван Иванов"
                    required
                    className="mt-1.5 h-12 rounded-xl border-[#E8E2DA] focus:border-[#D4A853] focus:ring-[#D4A853]"
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-[#2C1810] font-medium">Телефон *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+7 (999) 999-99-99"
                    required
                    className="mt-1.5 h-12 rounded-xl border-[#E8E2DA] focus:border-[#D4A853] focus:ring-[#D4A853]"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-[#2C1810] font-medium">Сообщение (необязательно)</Label>
                  <textarea
                    id="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Расскажите о вашем проекте..."
                    className="mt-1.5 w-full px-4 py-3 rounded-xl border border-[#E8E2DA] focus:border-[#D4A853] focus:ring-1 focus:ring-[#D4A853] outline-none resize-none"
                  />
                </div>

                {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                <Button
                  type="submit"
                  disabled={isSending}
                  className="w-full h-14 bg-[#D4A853] hover:bg-[#C49A48] text-[#2C1810] font-semibold rounded-xl transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0"
                >
                  {isSending ? 'Отправка...' : <>Отправить заявку <ArrowRight className="w-5 h-5 ml-2" /></>}
                </Button>

                <p className="text-xs text-[#6B6560] text-center">
                  Нажимая кнопку, вы соглашаетесь с{' '}
                  <Link to="/privacy-policy" className="text-[#D4A853] hover:underline">
                    политикой конфиденциальности
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Success Dialog */}
      <Dialog open={isDialogOpen && isSubmitted} onOpenChange={() => {
        setIsDialogOpen(false);
        setIsSubmitted(false);
      }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <CheckCircle className="w-16 h-16 text-green-500" />
            </div>
            <DialogTitle className="text-2xl font-bold text-[#2C1810] text-center">Заявка отправлена! ✅</DialogTitle>
            <DialogDescription className="text-[#6B6560] text-center pt-4">
              Спасибо за обращение! Мы свяжемся с вами в течение 30 минут.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center pt-4">
            <Button onClick={() => {
              setIsDialogOpen(false);
              setIsSubmitted(false);
            }} className="bg-[#D4A853] hover:bg-[#C49A48] text-[#2C1810]">
              Закрыть
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default CTA;