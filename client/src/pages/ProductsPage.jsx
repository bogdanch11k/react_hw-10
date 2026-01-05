import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { productsService } from '../services/productsService';
import { ProductCard } from '../components/Shop/ProductCard';
import { Loader2, Search, ArrowUpDown } from 'lucide-react';
import './ProductsPage.scss';

export const ProductsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('Всі товари');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortType, setSortType] = useState('default');


  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: productsService.getCategories,
    initialData: ['Всі товари']
  });

 
  const { data: products, isLoading, isError } = useQuery({
    queryKey: ['products', selectedCategory],
    queryFn: () => productsService.getAll(selectedCategory)
  });
  
  const filteredProducts = useMemo(() => {
    if (!products) return [];

    let result = products.filter(product => 
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortType === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortType === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortType === 'stock') {
      result.sort((a, b) => a.stock - b.stock);
    }

    return result;
  }, [products, searchTerm, sortType]);

  if (isLoading) return <div className="loading-center"><Loader2 className="spinner"/> Завантаження...</div>;
  if (isError) return <div className="error-center">Помилка завантаження. Перевір, чи запущено сервер!</div>;

  return (
    <div className="products-page">
      <div className="page-header">
        <h1>Каталог товарів</h1>
        <p>Найкращі комплектуючі для твого ПК</p>
      </div>

      <div className="categories-tabs">
        {categories.map(cat => (
          <button
            key={cat}
            className={`tab-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => {
              setSelectedCategory(cat);
              setSearchTerm('');
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="filters-toolbar">
        <div className="search-wrapper">
          <Search size={20} className="search-icon" />
          <input 
            type="text" 
            placeholder="Пошук товарів..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="sort-wrapper">
          <ArrowUpDown size={18} className="sort-icon" />
          <select 
            value={sortType} 
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="default">За замовчуванням</option>
            <option value="price-asc">Спочатку дешеві</option>
            <option value="price-desc">Спочатку дорогі</option>
            <option value="stock">За кількістю (менше &rarr; більше)</option>
          </select>
        </div>
      </div>

      <div className="products-count">
        Знайдено товарів: <strong>{filteredProducts.length}</strong>
      </div>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product._id} product={product} />
          ))
        ) : (
          <div className="no-results">
            Товарів не знайдено
          </div>
        )}
      </div>
    </div>
  );
};