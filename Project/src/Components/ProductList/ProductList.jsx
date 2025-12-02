import React from 'react'
import Card from '../Card/Card.jsx'
import './List.css' 

export default function ProductList({ list = [] }) {
  if (!list || list.length === 0) {
    return (
      <div className="empty-state">
        <h3>Товары не найдены</h3>
        <p>Попробуйте изменить параметры поиска</p>
      </div>
    )
  }

  return (
    <div className="product-list-container">
      <div className="products-header">
        <div className="products-found">
          Найдено товаров: <span className="count">{list.length}</span>
        </div>
      </div>
      
      <div className="product-grid">
        {list.map(item => <Card key={item.id} data={item} />)}
      </div>
    </div>
  )
}