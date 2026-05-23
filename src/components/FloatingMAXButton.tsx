// components/FloatingMAXButton.tsx
import { useEffect, useState } from 'react';

const FloatingMAXButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Показываем кнопку только после прокрутки на 300px
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const handleClick = () => {
    window.open('https://max.ru/join/jX-0DQw9Ac3EmjI_eVPVJFP9_N2z9-r0lQNKKRaDg5w', '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* Добавляем стили в head */}
      <style>{`
        .floating-max-button {
          position: fixed;
          bottom: 20px;
          right: 20px;
          z-index: 9999;
          cursor: pointer;
          background: white;
          border-radius: 50%;
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          transition: all 0.3s ease;
          animation: fadeIn 0.3s ease-in-out;
        }

        .floating-max-button:hover {
          transform: scale(1.1);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
        }

        .floating-max-button img {
          width: 32px;
          height: 32px;
          transition: transform 0.3s ease;
        }

        .floating-max-button:hover img {
          transform: rotate(5deg);
        }

        /* Анимация появления */
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Адаптив для мобильных устройств */
        @media (max-width: 768px) {
          .floating-max-button {
            bottom: 15px;
            right: 15px;
            width: 48px;
            height: 48px;
          }
          
          .floating-max-button img {
            width: 28px;
            height: 28px;
          }
        }

        /* Пульсирующий эффект для привлечения внимания */
        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(212, 168, 83, 0.4);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(212, 168, 83, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(212, 168, 83, 0);
          }
        }

        .floating-max-button {
          animation: fadeIn 0.3s ease-in-out, pulse 2s infinite;
        }
      `}</style>

      {isVisible && (
        <div 
          className="floating-max-button"
          onClick={handleClick}
          role="button"
          aria-label="Связаться в MAX"
          title="Написать в MAX"
        >
          <img 
            src="https://maxicons.ru/icons/MAX.svg" 
            alt="MAX" 
            width={32} 
            height={32}
          />
        </div>
      )}
    </>
  );
};

export default FloatingMAXButton;