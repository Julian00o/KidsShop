import React, { useState } from 'react'
import './Contact.css'

function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Отправлено:', { name, email, message })
    setSubmitted(true)
    setName('')
    setEmail('')
    setMessage('')
    
    setTimeout(() => {
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="contact">
      <h1 className="contact-title">Контакты</h1>
      
      <div className="contact-info">
        <div className="contact-item">
          <h3>Адрес</h3>
          <p>г. Москва, ул. Детская, д. 15</p>
        </div>
        
        <div className="contact-item">
          <h3>Телефон</h3>
          <p>+7 (495) 123-45-67</p>
        </div>
        
        <div className="contact-item">
          <h3>Email</h3>
          <p>info@kidsfashion.ru</p>
        </div>
        
        <div className="contact-item">
          <h3>Часы работы</h3>
          <p>Пн-Вс: 10:00 - 20:00</p>
        </div>
      </div>

      <div className="contact-form-container">
        <h2>Напишите нам</h2>
        
        {submitted && (
          <div className="success-message">
            Сообщение отправлено! Мы скоро ответим.
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <input
              type="text"
              placeholder="Ваше имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <textarea
              placeholder="Ваше сообщение"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows="4"
              required
            />
          </div>
          
          <button type="submit" className="submit-btn">
            Отправить
          </button>
        </form>
      </div>
      
      <div className="contact-map">
        <h2>Мы на карте</h2>
        <div className="map-placeholder">
          <p>г. Москва, ул. Детская, д. 15</p>
          <p>ТЦ "Детский мир", 3 этаж</p>
        </div>
      </div>
    </div>
  )
}

export default Contact