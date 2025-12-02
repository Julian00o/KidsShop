import React, { useState } from 'react'
import './Pages.css'

function Pages() {
  const [activeTab, setActiveTab] = useState('delivery')

  return (
    <div className="pages-container">
      <h1 className="pages-title">Полезная информация</h1>
      <p className="pages-subtitle">Ответы на часто задаваемые вопросы</p>

      <div className="pages-tabs">
        <button 
          className={`tab-btn ${activeTab === 'delivery' ? 'active' : ''}`}
          onClick={() => setActiveTab('delivery')}
        >
          Доставка
        </button>
        
        <button 
          className={`tab-btn ${activeTab === 'payment' ? 'active' : ''}`}
          onClick={() => setActiveTab('payment')}
        >
          Оплата
        </button>
        
        <button 
          className={`tab-btn ${activeTab === 'return' ? 'active' : ''}`}
          onClick={() => setActiveTab('return')}
        >
          Возврат
        </button>
        
        <button 
          className={`tab-btn ${activeTab === 'faq' ? 'active' : ''}`}
          onClick={() => setActiveTab('faq')}
        >
          Частые вопросы
        </button>
      </div>

      <div className="tab-content">
        
        {activeTab === 'delivery' && (
          <div className="delivery-info">
            <h2>Условия доставки</h2>
            
            <div className="delivery-methods">
              <div className="method-card">
                <h3>Курьерская доставка</h3>
                <ul>
                  <li>Стоимость: от 300 ₽</li>
                  <li>Срок: 1-3 дня</li>
                  <li>Бесплатно при заказе от 3000 ₽</li>
                  <li>Доставка до двери</li>
                </ul>
              </div>
              
              <div className="method-card">
                <h3>Почта России</h3>
                <ul>
                  <li>Стоимость: от 250 ₽</li>
                  <li>Срок: 3-7 дней</li>
                  <li>Доставка в отделение</li>
                  <li>Отслеживание заказа</li>
                </ul>
              </div>
              
              <div className="method-card">
                <h3>Пункты выдачи</h3>
                <ul>
                  <li>Стоимость: от 200 ₽</li>
                  <li>Срок: 2-4 дня</li>
                  <li>Более 1000 пунктов по РФ</li>
                  <li>Самовывоз 24/7</li>
                </ul>
              </div>
            </div>
            
            <div className="delivery-terms">
              <h3>Важная информация:</h3>
              <ul>
                <li>Доставляем по всей России</li>
                <li>Отправка заказов в день оформления</li>
                <li>SMS-уведомления о статусе заказа</li>
                <li>Возможность примерки при получении</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'payment' && (
          <div className="payment-info">
            <h2>Способы оплаты</h2>
            
            <div className="payment-methods">
              <div className="payment-card">
                <h3>Банковской картой</h3>
                <p>Оплата онлайн Visa/Mastercard/Мир</p>
                <p className="note">Безопасно через защищенное соединение</p>
              </div>
              
              <div className="payment-card">
                <h3>Электронные деньги</h3>
                <p>ЮMoney, Сбербанк Онлайн, Тинькофф</p>
                <p className="note">Мгновенное зачисление</p>
              </div>
              
              <div className="payment-card">
                <h3>Наличными</h3>
                <p>Оплата курьеру при получении</p>
                <p className="note">Предоставляем чек</p>
              </div>
              
              <div className="payment-card">
                <h3>Рассрочка</h3>
                <p>0% рассрочка на 6 месяцев</p>
                <p className="note">Одобрение за 5 минут</p>
              </div>
            </div>
            
            <div className="security-info">
              <h3>Безопасность платежей:</h3>
              <p>Все платежи защищены SSL-шифрованием. Мы не храним данные ваших карт.</p>
            </div>
          </div>
        )}

        {activeTab === 'return' && (
          <div className="return-info">
            <h2>Условия возврата</h2>
            
            <div className="return-steps">
              <div className="step">
                <div className="step-number">1</div>
                <h3>Срок возврата</h3>
                <p>14 дней с момента получения заказа</p>
              </div>
              
              <div className="step">
                <div className="step-number">2</div>
                <h3>Условия</h3>
                <p>Товарный вид, бирки, упаковка</p>
              </div>
              
              <div className="step">
                <div className="step-number">3</div>
                <h3>Как вернуть</h3>
                <p>Заполнить заявку на сайте</p>
              </div>
              
              <div className="step">
                <div className="step-number">4</div>
                <h3>Возврат денег</h3>
                <p>В течение 3-10 рабочих дней</p>
              </div>
            </div>
            
            <div className="return-conditions">
              <h3>Важно знать:</h3>
              <ul>
                <li>Возвращаем полную стоимость товара</li>
                <li>Доставка при возврате оплачивается покупателем</li>
                <li>Не подлежат возврату: нижнее белье, носки</li>
                <li>Для бракованного товара - бесплатный возврат</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="faq-info">
            <h2>Частые вопросы</h2>
            
            <div className="faq-list">
              <div className="faq-item">
                <h3>Как выбрать размер?</h3>
                <p>Используйте нашу таблицу размеров. Если сомневаетесь - закажите два размера и верните тот, что не подошел.</p>
              </div>
              
              <div className="faq-item">
                <h3>Можно ли изменить заказ?</h3>
                <p>Да, вы можете изменить заказ в течение 1 часа после оформления через личный кабинет.</p>
              </div>
              
              <div className="faq-item">
                <h3>Есть ли скидки?</h3>
                <p>Да, подпишитесь на рассылку и получите скидку 10% на первый заказ. Также проводим сезонные распродажи.</p>
              </div>
              
              <div className="faq-item">
                <h3>Как отследить заказ?</h3>
                <p>После отправки вы получите SMS с номером для отслеживания. Также можно следить в личном кабинете.</p>
              </div>
              
              <div className="faq-item">
                <h3>Работаете ли вы с юр. лицами?</h3>
                <p>Да, работаем по безналичному расчету с предоставлением всех документов.</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="support-contact">
        <h3>Нужна помощь?</h3>
        <p>Наши операторы помогут с 9:00 до 21:00 ежедневно</p>
        <div className="contact-methods">
          <p>Телефон: +7 (999) 123-45-67</p>
          <p>Email: support@детская-одежда.ру</p>
          <p>Онлайн-чат на сайте</p>
        </div>
      </div>
    </div>
  )
}

export default Pages