import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { apiClient } from '../../Axios/ApiClient' // Ваш API клиент
import './ProductPage.css'

function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState('')

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true)
        const response = await apiClient.get(`/Products/${id}`)
        setProduct(response.data)
        setError(null)
      } catch (err) {
        console.error('Ошибка загрузки товара:', err)
        setError('Не удалось загрузить товар')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchProduct()
    }
  }, [id])

  const getImageUrl = (imageUrl) => {
    if (!imageUrl || imageUrl === 'string') {
      const fallbackImages = [
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop',
      ]
      return fallbackImages[Math.floor(Math.random() * fallbackImages.length)]
    }
    return imageUrl
  }

  const addToFavorite = () => {
    if (!product) return
    
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
    
    if (favorites.some(item => item.id === product.id)) {
      alert('Товар уже в избранном')
      return
    }
    
    favorites.push({
      id: product.id,
      title: product.title || product.name || 'Без названия',
      price: product.price || 0,
      oldPrice: product.oldPrice || null,
      image: getImageUrl(product.image),
      category: product.category || '',
      inStock: product.inStock !== false
    })
    
    localStorage.setItem('favorites', JSON.stringify(favorites))
    alert('Добавлено в избранное!')
  }

  const addToCart = () => {
    if (!product) return
    
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      alert('Выберите размер')
      return
    }
    
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    
    const existingItemIndex = cart.findIndex(item => item.id === product.id)
    
    if (existingItemIndex > -1) {
      cart[existingItemIndex].quantity += quantity
      alert(`Количество увеличено до ${cart[existingItemIndex].quantity}`)
    } else {
      cart.push({
        id: product.id,
        title: product.title || product.name || 'Без названия',
        price: product.price || 0,
        oldPrice: product.oldPrice || null,
        image: getImageUrl(product.image),
        quantity: quantity,
        size: selectedSize || product.size || 'Не указан'
      })
      alert('Добавлено в корзину!')
    }
    
    localStorage.setItem('cart', JSON.stringify(cart))
  }

  const buyNow = () => {
    addToCart()
    navigate('/cart')
  }

  if (loading) {
    return (
      <div className="loading">
        <h2>Загрузка товара...</h2>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="error">
        <h2>{error || 'Товар не найден'}</h2>
        <button onClick={() => navigate(-1)}>Назад</button>
      </div>
    )
  }

  const productTitle = product.title || product.name || 'Без названия'
  const productDescription = product.description || product.desc || 'Описание отсутствует'
  const productImage = getImageUrl(product.image)
  const productPrice = product.price || 0
  const productOldPrice = product.oldPrice || null
  const productCategory = product.category || product.type || 'Не указано'
  const productAge = product.ageGroup || product.age || 'Не указано'
  const productColor = product.color || 'Не указано'
  const productMaterial = product.material || product.composition || 'Не указано'
  const productSizes = product.sizes || product.size || []
  const isInStock = product.inStock !== false

  return (
    <div className="product-page">
      <div className="breadcrumbs">
        <Link to="/">Главная</Link> / 
        <Link to="/shop"> Магазин</Link> / 
        <span> {productTitle}</span>
      </div>

      <div className="product-content">
        <div className="product-image">
          <img src={productImage} alt={productTitle} />
          <button className="favorite-btn-img" onClick={addToFavorite}>
            ❤️
          </button>
        </div>

        <div className="product-info">
          <h1>{productTitle}</h1>
          
          <div className="price">
            <span className="current-price">{productPrice.toLocaleString()} ₽</span>
            {productOldPrice && productOldPrice > productPrice && (
              <span className="old-price">{productOldPrice.toLocaleString()} ₽</span>
            )}
          </div>

          <div className={`status ${isInStock ? 'in-stock' : 'out-stock'}`}>
            {isInStock ? 'В наличии' : 'Нет в наличии'}
          </div>

          <div className="description">
            <h3>Описание</h3>
            <p>{productDescription}</p>
          </div>

          <div className="details">
            <h3>Характеристики</h3>
            <div className="details-list">
              <div><strong>Категория:</strong> {productCategory}</div>
              <div><strong>Возраст:</strong> {productAge}</div>
              <div><strong>Цвет:</strong> {productColor}</div>
              <div><strong>Состав:</strong> {productMaterial}</div>
            </div>
          </div>

          {productSizes.length > 0 && (
            <div className="sizes">
              <h3>Размеры:</h3>
              <div className="size-buttons">
                {Array.isArray(productSizes) ? (
                  productSizes.map(size => (
                    <button 
                      key={size} 
                      className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))
                ) : (
                  <button 
                    className={`size-btn ${selectedSize === productSizes ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(productSizes)}
                  >
                    {productSizes}
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="quantity">
            <h3>Количество:</h3>
            <div className="quantity-controls">
              <button onClick={() => setQuantity(q => q > 1 ? q - 1 : 1)}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)}>+</button>
            </div>
          </div>

          <div className="buttons">
            <button 
              className="cart-btn" 
              onClick={addToCart}
              disabled={!isInStock}
            >
              {isInStock ? 'В корзину' : 'Нет в наличии'}
            </button>
            <button 
              className="buy-btn" 
              onClick={buyNow}
              disabled={!isInStock}
            >
              Купить сейчас
            </button>
            <button className="favorite-btn" onClick={addToFavorite}>
              ❤️ В избранное
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductPage