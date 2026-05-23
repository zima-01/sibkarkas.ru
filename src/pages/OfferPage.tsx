import Navigation from '../sections/Navigation';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const OfferPage = () => {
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
              Договор публичной оферты
            </h1>
            
            <div className="prose prose-lg max-w-none text-[#6B6560] space-y-6">
              <p className="text-sm text-[#6B6560] mb-8">
                Последнее обновление: {new Date().toLocaleDateString('ru-RU')}
              </p>

              <section>
                <h2 className="text-2xl font-bold text-[#191919] mb-4">1. Общие положения</h2>
                <p>
                  Настоящий документ является официальной публичной офертой ООО "СибКаркас" (далее – "Исполнитель") 
                  и содержит все существенные условия оказания услуг по строительству домов и коттеджей.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#191919] mb-4">2. Предмет договора</h2>
                <p>
                  Исполнитель обязуется оказать услуги по строительству, а Заказчик обязуется принять и оплатить 
                  эти услуги в соответствии с условиями настоящего договора.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#191919] mb-4">3. Порядок заключения договора</h2>
                <p>
                  3.1. Договор считается заключенным с момента акцепта Заказчиком условий настоящей оферты.<br/>
                  3.2. Акцептом оферты является оплата Заказчиком услуг Исполнителя в порядке, установленном 
                  настоящим договором.<br/>
                  3.3. Совершая акцепт, Заказчик подтверждает, что ознакомлен и согласен со всеми условиями оферты.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#191919] mb-4">4. Стоимость услуг и порядок оплаты</h2>
                <p>
                  4.1. Стоимость услуг указывается в проектной документации и коммерческом предложении.<br/>
                  4.2. Оплата производится в порядке предоплаты, если иное не предусмотрено договором.<br/>
                  4.3. Датой оплаты считается дата поступления денежных средств на расчетный счет Исполнителя.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#191919] mb-4">5. Ответственность сторон</h2>
                <p>
                  За неисполнение или ненадлежащее исполнение обязательств по договору Стороны несут 
                  ответственность в соответствии с законодательством РФ.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#191919] mb-4">6. Реквизиты Исполнителя</h2>
                <ul className="list-none">
                  <li><strong>ООО "СибКаркас"</strong></li>
                  <li>ИНН:</li>
                  <li>КПП: </li>
                  <li>ОГРН: </li>
                  <li>Расчетный счет: </li>
                  <li>Банк: </li>
                  <li>Корр. счет: </li>
                  <li>БИК:</li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OfferPage;