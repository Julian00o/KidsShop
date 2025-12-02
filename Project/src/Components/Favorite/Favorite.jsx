import React, { useState, useEffect } from 'react'
import './Favorite.css'

function Favorite() {
  const [favorites, setFavorites] = useState([
    {
      id: 1,
      name: 'Детская футболка с мишкой',
      price: 1299,
      oldPrice: 1599,
      size: '3-4 года',
      color: 'Голубой',
      inStock: true
    },
    {
      id: 2,
      name: 'Теплые штаны для девочки',
      price: 2499,
      oldPrice: null,
      size: '5-6 лет',
      color: 'Розовый',
      inStock: true
    },
    {
      id: 3,
      name: 'Джинсовый комбинезон',
      price: 3499,
      oldPrice: 3999,
      size: '2-3 года',
      color: 'Джинс',
      inStock: false
    }
  ])

  useEffect(() => {
    const saved = localStorage.getItem('favorites')
    if (saved) {
      try {
        setFavorites(JSON.parse(saved))
      } catch (e) {
        console.error('Ошибка загрузки:', e)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  const removeItem = (id) => {
    setFavorites(favorites.filter(item => item.id !== id))
  }

  const clearAll = () => {
    if (window.confirm('Удалить все из избранного?')) {
      setFavorites([])
    }
  }

  const addToCart = (item) => {
    alert(`Товар "${item.name}" добавлен в корзину!`)
  }

  return (
    <div className="favorites">
      
      {favorites.length === 0 ? (
        <div className="empty-favorites">
          <h2>Список избранного пуст</h2>
          <p>Добавляйте товары в избранное, нажимая на ❤️</p>
          <button 
            className="shop-btn"
            onClick={() => window.location.href = '/'}
          >
            Перейти к товарам
          </button>
        </div>
      ) : (
        <>
          <div className="favorites-header">
            <div className="favorites-count">
              В избранном: <span className="count">{favorites.length}</span> товаров
            </div>
            <button className="clear-btn" onClick={clearAll}>
              Очистить все
            </button>
          </div>

          <div className="favorites-list">
            {favorites.map(item => (
              <div key={item.id} className="favorite-item">
                <div className="item-header">
                  <h3 className="item-name">{item.name}</h3>
                  <button 
                    className="remove-btn"
                    onClick={() => removeItem(item.id)}
                    title="Удалить"
                  >
                    ❌
                  </button>
                </div>
                
                <div className="item-details">
                  <div className="item-price">
                    <span className="price">{item.price} ₽</span>
                    {item.oldPrice && (
                      <span className="old-price">{item.oldPrice} ₽</span>
                    )}
                  </div>
                  
                  <div className="item-specs">
                    <div className="spec">
                      <span>Размер:</span>
                      <strong>{item.size}</strong>
                    </div>
                    <div className="spec">
                      <span>Цвет:</span>
                      <strong>{item.color}</strong>
                    </div>
                    <div className="spec">
                      <span>Наличие:</span>
                      <strong className={item.inStock ? 'in-stock' : 'out-stock'}>
                        {item.inStock ? 'В наличии' : 'Нет в наличии'}
                      </strong>
                    </div>
                  </div>
                  
                  <div className="item-actions">
                    <button 
                      className="cart-btn"
                      onClick={() => addToCart(item)}
                      disabled={!item.inStock}
                    >
                      🛒 Добавить в корзину
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="favorites-summary">
            <h3>Итого:</h3>
            <div className="summary-row">
              <span>Общая стоимость:</span>
              <strong>
                {favorites.reduce((sum, item) => sum + item.price, 0)} ₽
              </strong>
            </div>
            <button 
              className="buy-all-btn"
              disabled={!favorites.some(item => item.inStock)}
            >
              Купить все в наличии
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default Favorite