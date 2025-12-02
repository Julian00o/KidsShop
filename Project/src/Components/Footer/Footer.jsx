import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        <div className="footer-section">
          <div className="footer-logo">
            <span className="logo-icon">
              <img src="https://cdn-icons-png.flaticon.com/512/3089/3089623.png" alt="" style={{width: '50px'}}/>
            </span>
            <div>
              <h3>Детская одежда</h3>
              <p className="footer-tagline">Для самых маленьких</p>
            </div>
          </div>
          <p className="footer-description">
            Интернет-магазин качественной детской одежды. 
            Безопасные материалы, удобные фасоны.
          </p>
        </div>

        {/* Быстрые ссылки */}
        <div className="footer-section">
          <h4>Категории</h4>
          <ul className="footer-links">
            <li><Link to="/shop/new">Новинки</Link></li>
            <li><Link to="/shop/sale">Распродажа</Link></li>
            <li><Link to="/shop/boys">Для мальчиков</Link></li>
            <li><Link to="/shop/girls">Для девочек</Link></li>
            <li><Link to="/shop/babies">Для малышей</Link></li>
          </ul>
        </div>

        {/* Полезные ссылки */}
        <div className="footer-section">
          <h4>Помощь</h4>
          <ul className="footer-links">
            <li><Link to="/about">О магазине</Link></li>
            <li><Link to="/delivery">Доставка</Link></li>
            <li><Link to="/payment">Оплата</Link></li>
            <li><Link to="/returns">Возврат</Link></li>
            <li><Link to="/contacts">Контакты</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Контакты</h4>
          <div className="footer-contacts">
            <p> +996 (500) 500-00-05</p>
            <p> nepridul@gmail.com</p>
            <p> ул. Детская, 13</p>
            <p> Пн-Пт: 9:00-20:00</p>
          </div>
        </div>
      </div>

    </footer>
  )
}

export default Footer
