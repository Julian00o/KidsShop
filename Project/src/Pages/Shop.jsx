import React, { useState, useEffect } from 'react'
import { apiClient } from '../Axios/ApiClient'
import ProductList from '../Components/ProductList/ProductList'
import './Shop.css'

function Shop() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  // Простые фильтры
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedAge, setSelectedAge] = useState('all')

  // Загрузка товаров
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await apiClient.get('/Products')
        setProducts(response.data)
      } catch (err) {
        console.error('Ошибка загрузки товаров:', err)
        setError('Не удалось загрузить товары')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // Фильтрация товаров
  const filteredProducts = products.filter(product => {
    // Фильтр по категории
    if (selectedCategory !== 'all' && product.category !== selectedCategory) {
      return false
    }
    
    // Фильтр по возрасту
    if (selectedAge !== 'all' && product.ageGroup !== selectedAge) {
      return false
    }
    
    return true
  })

  // Получение уникальных категорий и возрастов
  const categories = ['all', ...new Set(products.map(p => p.category).filter(Boolean))]
  const ageGroups = ['all', ...new Set(products.map(p => p.ageGroup).filter(Boolean))]

  if (loading) {
    return (
      <div className="shop-loading">
        <h2>Загружаем товары...</h2>
      </div>
    )
  }

  if (error) {
    return (
      <div className="shop-error">
        <h2>{error}</h2>
        <button onClick={() => window.location.reload()}>Обновить</button>
      </div>
    )
  }

  return (
    <div className="shop-page">
      {/* Заголовок */}
      <div className="shop-header">
        <h1>Магазин детской одежды</h1>
        <p>Всего товаров: <span className="count">{filteredProducts.length}</span></p>
      </div>

      {/* Простые фильтры */}
      <div className="shop-filters">
        <div className="filter-group">
          <h3>Категория:</h3>
          <div className="filter-buttons">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category === 'all' ? 'Все' : category}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <h3>Возраст:</h3>
          <div className="filter-buttons">
            {ageGroups.map(age => (
              <button
                key={age}
                className={`filter-btn ${selectedAge === age ? 'active' : ''}`}
                onClick={() => setSelectedAge(age)}
              >
                {age === 'all' ? 'Все' : age}
              </button>
            ))}
          </div>
        </div>

        {/* Кнопка сброса */}
        {(selectedCategory !== 'all' || selectedAge !== 'all') && (
          <button 
            className="reset-btn"
            onClick={() => {
              setSelectedCategory('all')
              setSelectedAge('all')
            }}
          >
            Сбросить фильтры
          </button>
        )}
      </div>

      {/* Список товаров */}
      {filteredProducts.length > 0 ? (
        <ProductList list={filteredProducts} />
      ) : (
        <div className="no-products">
          <h3>Товары не найдены</h3>
          <p>Попробуйте другие фильтры</p>
          <button 
            onClick={() => {
              setSelectedCategory('all')
              setSelectedAge('all')
            }}
          >
            Показать все товары
          </button>
        </div>
      )}

      <div className="shop-info">
        <div className="info-item">
          <div>
            <h4>Бесплатная доставка</h4>
            <p>От 3000 ₽</p>
          </div>
        </div>
        
        <div className="info-item">
          <div>
            <h4>Возврат</h4>
            <p>14 дней</p>
          </div>
        </div>
        
        <div className="info-item">
          <div>
            <h4>Поддержка</h4>
            <p>Ежедневно 9:00-21:00</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Shop