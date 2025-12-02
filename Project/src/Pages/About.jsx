import React from 'react'
import './About.css'

function About() {
  return (
    <div className="about-page">
      <div className="about-header">
        <h1>О нашем магазине</h1>
        <p className="about-subtitle">Детская одежда, которая дарит радость</p>
      </div>

      <div className="about-content">
        

        <section className="about-section">
          <div className="about-text">
            <h2>Наша история</h2>
            <p style={{fontSize: '20px'}}>
              Мы начали свой путь в 2015 году с небольшого магазина детской одежды. 
              Наша миссия - обеспечить детей качественной, безопасной и стильной одеждой, 
              которая будет радовать как малышей, так и их родителей.
            </p>
            <p>
              Сегодня мы - один из крупнейших интернет-магазинов детской одежды, 
              предлагающий широкий ассортимент товаров для детей от 0 до 12 лет.
            </p>
          </div>
          <div className="about-image">
            <div className="image-placeholder">🛍️</div>
          </div>
        </section>

        <section className="values-section">
          <h2>Наши ценности</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">✅</div>
              <h3>Качество</h3>
              <p>Все товары проходят строгий контроль качества и имеют сертификаты безопасности.</p>
            </div>
            
            <div className="value-card">
              <div className="value-icon">👶</div>
              <h3>Безопасность</h3>
              <p>Используем только гипоаллергенные материалы, безопасные для детской кожи.</p>
            </div>
            
            <div className="value-card">
              <div className="value-icon">💰</div>
              <h3>Доступность</h3>
              <p>Предлагаем качественную одежду по разумным ценам для каждой семьи.</p>
            </div>
            
            <div className="value-card">
              <div className="value-icon">❤️</div>
              <h3>Забота</h3>
              <p>Мы заботимся о комфорте ваших детей и удобстве покупок для родителей.</p>
            </div>
          </div>
        </section>

        <section className="advantages-section">
          <h2>Почему выбирают нас</h2>
          <div className="advantages-list">
            <div className="advantage">
              <span className="advantage-number">1</span>
              <div>
                <h3>Широкий ассортимент</h3>
                <p>Более 1000 товаров для детей разных возрастов</p>
              </div>
            </div>
            
            <div className="advantage">
              <span className="advantage-number">2</span>
              <div>
                <h3>Быстрая доставка</h3>
                <p>Доставляем заказы по всей России за 2-7 дней</p>
              </div>
            </div>
            
            <div className="advantage">
              <span className="advantage-number">3</span>
              <div>
                <h3>Легкий возврат</h3>
                <p>Возврат товара в течение 14 дней без вопросов</p>
              </div>
            </div>
            
            <div className="advantage">
              <span className="advantage-number">4</span>
              <div>
                <h3>Поддержка 24/7</h3>
                <p>Наша служба поддержки всегда готова помочь</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section">
          <h2>Свяжитесь с нами</h2>
          <div className="contact-info">
            <div className="contact-item">
              <div>
                <h3>Телефон</h3>
                <p>+996 (500) 500-00-05</p>
                <p className="contact-note">Ежедневно с 9:00 до 21:00</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div>
                <h3>Email</h3>
                <p>nettakogosaita@gmail.com</p>
                <p className="contact-note">Ответим в течение 24 часов</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div>
                <h3>Адрес</h3>
                <p>ул. Детская, д. 13</p>
                <p className="contact-note">Пн-Пт: 10:00-19:00</p>
              </div>
            </div>
          </div>
        </section>

        <div className="cta-section">
          <h2>Готовы выбрать одежду для вашего ребенка?</h2>
          <p>Более 10 000 семей уже доверили нам выбор одежды для своих детей</p>
          <button className="cta-button">Перейти в магазин</button>
        </div>
      </div>
    </div>
  )
}

export default About
