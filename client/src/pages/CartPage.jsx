import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/UI/Button';
import './CartPage.scss';

export const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <div className="icon-bg"><ShoppingBag size={48} /></div>
        <h2>Ваш кошик порожній</h2>
        <p>Схоже, ви ще нічого не додали.</p>
        <Link to="/products">
          <Button size="lg">Перейти до покупок</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Кошик</h1>
      
      <div className="cart-container">
        <div className="cart-items">
          {cartItems.map((item) => {
            const finalPrice = item.discount 
              ? Math.round(item.price * (1 - item.discount / 100)) 
              : item.price;

            return (
              <div key={item._id} className="cart-item">
                <img src={item.image} alt={item.title} className="item-img" />
                
                <div className="item-info">
                  <h3>{item.title}</h3>
                  <div className="item-price">
                    {finalPrice.toLocaleString()} грн
                    {item.discount > 0 && <span className="old">{item.price}</span>}
                  </div>
                </div>

                <div className="item-controls">
                  <button 
                    className="qty-btn" 
                    onClick={() => updateQuantity(item._id, -1)}
                    disabled={item.quantity <= 1}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="qty-val">{item.quantity}</span>
                  <button 
                    className="qty-btn" 
                    onClick={() => updateQuantity(item._id, 1)}
                    disabled={item.quantity >= item.stock}
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <div className="item-total">
                  {(finalPrice * item.quantity).toLocaleString()} грн
                </div>

                <button className="delete-btn" onClick={() => removeFromCart(item._id)}>
                  <Trash2 size={20} />
                </button>
              </div>
            );
          })}
        </div>


        <div className="cart-summary">
          <h2>Разом</h2>
          
          <div className="summary-row">
            <span>Сума товарів:</span>
            <span>{totalPrice.toLocaleString()} грн</span>
          </div>
          
          <div className="divider"></div>
          
          <div className="summary-row total">
            <span>До сплати:</span>
            <span>{totalPrice.toLocaleString()} грн</span>
          </div>

          <Button size="lg" className="w-100" onClick={() => alert('Замовлення оформлено (демо)!')}>
            Оформити замовлення
          </Button>
          
          <Button variant="outline" className="w-100 mt-2" onClick={clearCart}>
            Очистити кошик
          </Button>
        </div>
      </div>
    </div>
  );
};