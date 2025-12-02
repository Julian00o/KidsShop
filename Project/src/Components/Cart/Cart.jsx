import React, { useState, useEffect } from 'react'
import './Cart.css'

function Cart() {
  const [cartItems, setCartItems] = useState([])

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    setCartItems(cart)
  }, [])

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return
    
    const updatedCart = cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    )
    setCartItems(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
  }

  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id)
    setCartItems(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
  }

  const clearCart = () => {
    if (window.confirm('Очистить всю корзину?')) {
      setCartItems([])
      localStorage.setItem('cart', '[]')
    }
  }

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  return (
    <div className="cart">
      <h1>Корзина</h1>
      
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Корзина пуста</h2>
          <p>Добавляйте товары в корзину, нажимая на кнопку 🛒</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} />
                <div className="item-info">
                  <h3>{item.title}</h3>
                  <p>Цена: {item.price} ₽</p>
                  <div className="quantity-control">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="remove-btn">Удалить</button>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <h3>Итого: {totalPrice} ₽</h3>
            <button className="checkout-btn">Оформить заказ</button>
            <button onClick={clearCart} className="clear-btn">Очистить корзину</button>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart
