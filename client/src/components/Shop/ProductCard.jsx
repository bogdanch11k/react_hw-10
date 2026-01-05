import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { Button } from '../UI/Button';
import { useCart } from '../../context/CartContext';
import './ProductCard.scss';

export const ProductCard = ({ product }) => {
  const { title, price, discount, image, stock, category } = product;
  const { addToCart } = useCart();

  const hasDiscount = discount > 0;
  const finalPrice = hasDiscount ? Math.round(price * (1 - discount / 100)) : price;
  const isOutOfStock = stock === 0;

  return (
    <article className="product-card">
      <div className="product-card__image-wrapper">
        <img src={image} alt={title} loading="lazy" />
        {hasDiscount && !isOutOfStock && (
          <span className="badge badge--discount">-{discount}%</span>
        )}
        {isOutOfStock && (
          <span className="badge badge--out">Немає в наявності</span>
        )}
      </div>

      <div className="product-card__content">
        <div className="product-meta">
          <span className="category">{category}</span>
        </div>
        
        <h3 className="title" title={title}>{title}</h3>
        
        <div className="price-block">
          <div className="current-price">{finalPrice.toLocaleString()} грн</div>
          {hasDiscount && (
            <div className="old-price">{price.toLocaleString()} грн</div>
          )}
        </div>

        <div className="stock-info">
          {isOutOfStock ? (
            <span style={{color: '#ef4444'}}>Закінчився</span>
          ) : (
            <span style={{color: stock < 5 ? '#f59e0b' : '#10b981'}}>
              {stock < 5 ? `Закінчується: ${stock} шт` : `На складі: ${stock} шт`}
            </span>
          )}
        </div>

        <Button 
          className="w-100" 
          disabled={isOutOfStock}
          onClick={() => addToCart(product)}
        >
          <ShoppingCart size={18} /> Додати
        </Button>
      </div>
    </article>
  );
};