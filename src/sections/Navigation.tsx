import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navigation = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Добавьте этот useEffect после существующего
useEffect(() => {
  if (isMobileMenuOpen) {
    // Блокируем скролл при открытом меню
    document.body.classList.add('menu-open');
  } else {
    // Возвращаем скролл
    document.body.classList.remove('menu-open');
  }
  
  return () => {
    document.body.classList.remove('menu-open');
  };
}, [isMobileMenuOpen]);

  const navLinks = [
    { href: '#projects', label: 'Наши проекты', isPage: false },
    { href: '#technology', label: 'Технология', isPage: false },
    { href: '#steps', label: 'Этапы работ', isPage: false },
    { href: '#team', label: 'Команда', isPage: false },
    { href: '#contacts', label: 'Контакты', isPage: false },
    { href: '/reviews', label: 'Отзывы', isPage: true },
    { href: '/blog', label: 'Блог', isPage: true }, //ссылка на страницу, а не якорь
  ];

  const scrollToSection = (href: string) => {
    console.log('Пытаемся скроллить к:', href); // ← ДОБАВЬТЕ
  console.log('На главной странице?', isHomePage); // ← ДОБАВЬТЕ
    if (!isHomePage) {
      // Если не на главной, сначала переходим на главную, потом скроллим
      navigate('/');
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return;
    }
    
    const element = document.querySelector(href);
    console.log('Нашли элемент?', element); // ← ДОБАВЬТЕ
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };


  // Обработчик для логотипа
  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
    
    if (isHomePage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    }
  };

  // Обработчик для навигационных ссылок (кроме блога)
  const handleNavClick = (link: typeof navLinks[0]) => {
    if (link.isPage) {
      // Для страниц (блог) используем navigate
      navigate(link.href);
    } else {
      // Для якорей используем scrollToSection
      scrollToSection(link.href);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || !isHomePage
          ? 'bg-[#191919] shadow-lg'
          : 'bg-[#191919] shadow-lg'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link 
            to="/" 
            onClick={handleLogoClick}
            className="flex items-center gap-2 cursor-pointer"
          >
            <span className={`text-2xl font-bold font-['Montserrat'] transition-colors text-white`}>
              СИБ<span className="text-[#D4A853]">КАРКАС</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              link.isPage ? (
                // Для страниц (блог) используем Link
                <Link
                  key={link.href}
                  to={link.href}
                  className={`relative text-sm font-medium transition-colors hover:text-[#D4A853] group text-white`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#D4A853] transition-all duration-300 group-hover:w-full" />
                </Link>
              ) : (
                // Для якорей используем button
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className={`relative text-sm font-medium transition-colors hover:text-[#D4A853 group text-white`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#D4A853] transition-all duration-300 group-hover:w-full" />
                </button>
              )
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+79999999999"
              className={`flex items-center gap-2 text-sm font-medium transition-colors text-white`}
            >
              <Phone className="w-4 h-4" />
              +7 908 773 78 78
            </a>
            {isHomePage ? (
              <button
                onClick={() => scrollToSection('#contact')}
                className="bg-[#D4A853] text-[#2C1810] px-6 py-2.5 rounded-full text-sm font-semibold transition-all hover:bg-[#E6B840] hover:-translate-y-0.5"
              >
                Оставить заявку
              </button>
            ) : (
              <Link
                to="/#contact"
                className="bg-[#D4A853] text-[#2C1810] px-6 py-2.5 rounded-full text-sm font-semibold transition-all hover:bg-[#E6B840] hover:-translate-y-0.5"
              >
                Оставить заявку
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 transition-colors text-white`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {/* Mobile Menu - выезжает справа */}
<div
  className={`lg:hidden fixed top-0 right-0 h-full w-[280px] bg-[#191919] shadow-xl z-50 transition-transform duration-300 ease-in-out ${
    isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
  }`}
>
  <div className="px-6 py-6 pt-20 space-y-4">
    <button
      onClick={() => setIsMobileMenuOpen(false)}
      className="absolute top-4 right-4 text-white p-2"
    >
      <X className="w-6 h-6" />
    </button>
    
    {navLinks.map((link) => (
      link.isPage ? (
        <Link
          key={link.href}
          to={link.href}
          onClick={() => setIsMobileMenuOpen(false)}
          className="block text-white font-medium py-3 hover:text-[#D4A853] transition-colors border-b border-white/10"
        >
          {link.label}
        </Link>
      ) : (
        <button
          key={link.href}
          onClick={() => handleNavClick(link)}
          className="block text-white font-medium py-3 hover:text-[#D4A853] transition-colors w-full text-left border-b border-white/10"
        >
          {link.label}
        </button>
      )
    ))}
    
    <div className="pt-4">
      <a
        href="tel:+79087737878"
        className="flex items-center gap-2 text-[#D4A853] font-medium mb-4"
      >
        <Phone className="w-4 h-4" />
        +7 908 773 78 78
      </a>
      {isHomePage ? (
        <button
          onClick={() => scrollToSection('#contact')}
          className="block w-full text-center bg-[#D4A853] text-[#2C1810] px-6 py-3 rounded-full font-semibold"
        >
          Оставить заявку
        </button>
      ) : (
        <Link
          to="/#contact"
          onClick={() => setIsMobileMenuOpen(false)}
          className="block w-full text-center bg-[#D4A853] text-[#2C1810] px-6 py-3 rounded-full font-semibold"
        >
          Оставить заявку
        </Link>
      )}
    </div>
  </div>
</div>

{/* Оверлей (затемнение фона) */}
{isMobileMenuOpen && (
  <div 
    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
    onClick={() => setIsMobileMenuOpen(false)}
  />
)}
    </nav>
  );
};

export default Navigation;