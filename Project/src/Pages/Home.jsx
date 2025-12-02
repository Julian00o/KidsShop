import { useState, useEffect } from 'react'
import ProductList from '../Components/ProductList/ProductList.jsx'
import { apiClient } from '../Axios/ApiClient'
import './Home.css'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const res = await apiClient.get('/Products')
        console.log('Товары получены:', res.data)
        
        if (res.data && res.data.length > 0) {
          setProducts(res.data)
        } else {
          setError('Товары не найдены в базе данных')
        }
      } catch (err) {
        console.error('Ошибка API:', err)
        setError('Не удалось загрузить товары. Проверьте подключение.')
      } finally {
        setLoading(false)
      }
    }
    
    fetchProducts()
  }, [])

  if (loading) {
    return (
      <div className="loading-container">
        <h2>Загружаем товары...</h2>
        <div className="loader"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">{error}</div>
        <button 
          onClick={() => window.location.reload()}
          className="retry-button"
        >
          Попробовать снова
        </button>
      </div>
    )
  }

  return (
    <div className="home-container">
      <h1 className="home-title">Детская одежда</h1>
      <p className="home-subtitle">Лучшее для ваших детей</p>
      
      <div className="products-header">
        <div className="products-count">
          Найдено товаров: <strong>{products.length}</strong>
        </div>
      </div>
      
      <ProductList list={products} />
    </div>
  )
}