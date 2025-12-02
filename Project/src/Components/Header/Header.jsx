import React from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-top">
        <Link to="/" className="logo">
          <div className="logo-icon">
            <img src="https://puzziki.ru/assets/images/index-in-text.png" alt="" style={{width: '150px'}} />
          </div>
          <h1>Детская одежда</h1>
        </Link>

        <div className="header-icons">
          <Link to="/favorite" className="icon-link" title="Избранное">
            <span className="icon">❤️</span>
          </Link>
          
          <Link to="/cart" className="icon-link cart-link" title="Корзина">
            <span className="icon">🛒</span>
            <span className="cart-count"></span>
          </Link>
          
          <Link to="/signin" className="icon-link" title="Войти">
            <span className="icon-text">Вход</span>
          </Link>
          
          <Link to="/signup" className="icon-link signup-link" title="Регистрация">
            <span className="icon-text">Регистрация</span>
          </Link>
        </div>
      </div>

      <nav className="navigation">
        <div className="nav-links">
          <Link to="/" className="nav-link">
            Главная
          </Link>
          
          <Link to="/shop" className="nav-link">
            Магазин
          </Link>
          
          <Link to="/about" className="nav-link">
            О нас
          </Link>
          
          <Link to="/pages" className="nav-link">
            Страницы
          </Link>
          
          <Link to="/blog" className="nav-link">
            Блог
          </Link>
          
          <Link to="/contact" className="nav-link">
            Контакты
          </Link>
        </div>
      </nav>
    </header>
  )
}

export default Header