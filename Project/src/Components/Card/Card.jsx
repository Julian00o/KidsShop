import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Card.css'

function Card({ data }) {
  const [imageUrl, setImageUrl] = useState('')
  const [loading, setLoading] = useState(true)
  const [isFavorite, setIsFavorite] = useState(false)
  const [isInCart, setIsInCart] = useState(false)

  useEffect(() => {
    if (!data || !data.id) return

    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
    const isInFavorites = favorites.some(item => item.id === data.id)
    setIsFavorite(isInFavorites)

    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const isInCartItems = cart.some(item => item.id === data.id)
    setIsInCart(isInCartItems)
  }, [data])

  const fallbackImages = [
    'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=400&h=500&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1544441893-675973e31985?w=400&h=500&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=400&h=500&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1558769132-cb1a40ed0ada?w=400&h=500&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=500&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1590487988256-9ed241338f05?w=400&h=500&fit=crop&auto=format',
  ]

  const getRandomFallbackImage = () => {
    const randomIndex = Math.floor(Math.random() * fallbackImages.length)
    return fallbackImages[randomIndex]
  }

  useEffect(() => {
    const checkImage = async () => {
      if (!data || !data.image) {
        setImageUrl(getRandomFallbackImage())
        setLoading(false)
        return
      }

      try {
        const img = new Image()
        img.onload = () => {
          setImageUrl(data.image)
          setLoading(false)
        }
        img.onerror = () => {
          setImageUrl(getRandomFallbackImage())
          setLoading(false)
        }
        img.src = data.image
      } catch (error) {
        setImageUrl(getRandomFallbackImage())
        setLoading(false)
      }
    }

    checkImage()
  }, [data])

  const handleAddToFavorite = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!data || !data.id) return

    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
    
    if (isFavorite) {
      const updatedFavorites = favorites.filter(item => item.id !== data.id)
      localStorage.setItem('favorites', JSON.stringify(updatedFavorites))
      setIsFavorite(false)
      alert('Товар удален из избранного')
    } else {
      const productData = {
        id: data.id,
        title: data.title || 'Без названия',
        price: data.price || 0,
        oldPrice: data.oldPrice || null,
        image: imageUrl,
        category: data.category || '',
        ageGroup: data.ageGroup || '',
        inStock: data.inStock !== false
      }
      
      favorites.push(productData)
      localStorage.setItem('favorites', JSON.stringify(favorites))
      setIsFavorite(true)
      alert('Товар добавлен в избранное!')
    }
  }

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!data || !data.id) return

    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    
    if (isInCart) {
      const updatedCart = cart.filter(item => item.id !== data.id)
      localStorage.setItem('cart', JSON.stringify(updatedCart))
      setIsInCart(false)
      alert('Товар удален из корзины')
    } else {
      const productData = {
        id: data.id,
        title: data.title || 'Без названия',
        price: data.price || 0,
        oldPrice: data.oldPrice || null,
        image: imageUrl,
        quantity: 1,
        size: data.size || 'Не указан',
        color: data.color || 'Не указан'
      }
      
      cart.push(productData)
      localStorage.setItem('cart', JSON.stringify(cart))
      setIsInCart(true)
      alert('Товар добавлен в корзину!')
    }
  }

  if (!data) return null

  const formatPrice = (price) => {
    if (!price && price !== 0) return 'Цена не указана'
    return `${price.toLocaleString('ru-RU')} ₽`
  }

  const getBadgeType = () => {
    if (data.inStock === false) return 'out-of-stock'
    if (data.rating >= 4.5) return 'popular'
    if (data.oldPrice) return 'sale'
    return null
  }

  const badgeType = getBadgeType()
  const badgeText = 
    badgeType === 'out-of-stock' ? 'Нет в наличии' :
    badgeType === 'popular' ? 'Популярный' :
    badgeType === 'sale' ? 'Скидка' : null

  return (
    <Link to={`/product/${data.id}`} className="card-link">
      <div className="product-card">
        
        <div className="card-image-container">
          {loading ? (
            <div className="image-loading">Загрузка...</div>
          ) : (
            <>
              <img 
                src={imageUrl}
                alt={data.title || 'Детская одежда'}
                className="product-image"
                loading="lazy"
              />
              
              <div className="card-image-actions">
                <button 
                  className={`favorite-btn ${isFavorite ? 'active' : ''}`}
                  onClick={handleAddToFavorite}
                  title={isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
                >
                  {isFavorite ? '❤️' : '🤍'}
                </button>
                
                <button 
                  className={`cart-btn ${isInCart ? 'active' : ''}`}
                  onClick={handleAddToCart}
                  title={isInCart ? 'Удалить из корзины' : 'Добавить в корзину'}
                >
                  {isInCart ? '🛒✓' : '🛒'}
                </button>
              </div>
              
              {badgeText && (
                <div className={`card-badge ${badgeType}`}>
                  {badgeText}
                </div>
              )}
            </>
          )}
        </div>
        
        <div className="card-content">
          <div className="card-header">
            <h3 className="product-title">{data.title || 'Без названия'}</h3>
            <div className="product-price">{formatPrice(data.price)}</div>
          </div>
          
          {data.oldPrice && data.oldPrice > data.price && (
            <div className="old-price-line">
              <span className="old-price">{formatPrice(data.oldPrice)}</span>
              <span className="discount-percent">
                -{Math.round(((data.oldPrice - data.price) / data.oldPrice) * 100)}%
              </span>
            </div>
          )}
          
          {data.description && (
            <p className="product-description">
              {data.description.length > 60 
                ? `${data.description.substring(0, 60)}...` 
                : data.description}
            </p>
          )}
          
          <div className="card-meta">
            {data.category && (
              <span className="meta-item category">
                <span className="meta-icon">🏷️</span>
                <span>{data.category}</span>
              </span>
            )}
            
            {data.ageGroup && (
              <span className="meta-item age">
                <span className="meta-icon">👶</span>
                <span>{data.ageGroup}</span>
              </span>
            )}
          </div>
          
          <div className="card-actions">
            <button className="view-button">
              👀 Смотреть товар
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default Card



