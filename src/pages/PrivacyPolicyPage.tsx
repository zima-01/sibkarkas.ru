import Navigation from '../sections/Navigation';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const PrivacyPolicyPage = () => {
  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-[#FAF7F2]">
        <div className="container mx-auto px-6 py-10">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-[#6a5429] hover:text-[#BE974A] mb-6 mt-16 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Назад на главную
          </Link>
          
          <div className="max-w-4xl mx-auto bg-white rounded-2xl p-8 md:p-12 shadow-sm">
            <h1 className="text-3xl md:text-4xl font-bold text-[#191919] mb-6">
              Политика конфиденциальности
            </h1>
            
            <div className="prose prose-lg max-w-none text-[#6B6560] space-y-6">
              <p className="text-sm text-[#6B6560] mb-8">
                Последнее обновление: {new Date().toLocaleDateString('ru-RU')}
              </p>

              <section>
                <h2 className="text-2xl font-bold text-[#191919] mb-4">1. Общие положения</h2>
                <p>
                  Настоящая политика обработки персональных данных составлена в соответствии с требованиями 
                  Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных» и определяет порядок 
                  обработки персональных данных и меры по обеспечению безопасности персональных данных, 
                  предпринимаемые ООО "СибКаркас" (далее – Оператор).
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#191919] mb-4">2. Какие данные мы собираем</h2>
                <p>
                  Оператор может собирать следующие персональные данные:
                </p>
                <ul className="list-disc pl-6 mt-2">
                  <li>Фамилия, имя, отчество;</li>
                  <li>Номер телефона;</li>
                  <li>Адрес электронной почты;</li>
                  <li>Данные, которые вы указываете в сообщениях.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#191919] mb-4">3. Цели обработки данных</h2>
                <p>
                  Оператор обрабатывает персональные данные для:
                </p>
                <ul className="list-disc pl-6 mt-2">
                  <li>Предоставления консультаций по услугам компании;</li>
                  <li>Обработки заявок и обращений;</li>
                  <li>Улучшения качества обслуживания;</li>
                  <li>Информирования о акциях и специальных предложениях.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#191919] mb-4">4. Как мы защищаем ваши данные</h2>
                <p>
                  Оператор применяет необходимые организационные и технические средства для защиты персональных 
                  данных от неправомерного или случайного доступа, уничтожения, изменения, блокирования, 
                  копирования, распространения, а также от иных неправомерных действий третьих лиц.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#191919] mb-4">5. Сроки обработки данных</h2>
                <p>
                  Персональные данные обрабатываются до достижения целей обработки, если иной срок не 
                  установлен договором или законодательством.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#191919] mb-4">6. Контактная информация</h2>
                <p>
                  По вопросам, связанным с обработкой персональных данных, вы можете обратиться:
                </p>
                <ul className="list-none mt-2">
                  <li>📧 Email: sib.karkas@yandex.ru</li>
                  <li>📞 Телефон: +7 (908) 773-78-78</li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicyPage;