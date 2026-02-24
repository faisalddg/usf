import { useState } from 'react';
import { Product } from '../types';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);

  const formatPrice = (price: number) => {
    return `${price.toLocaleString('da-DK')} kr.`;
  };

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        {imageError ? (
          <div className="product-image-placeholder">
            <span>📦</span>
          </div>
        ) : (
          <img 
            src={product.imageUrl} 
            alt={product.name}
            className="product-image"
            onError={handleImageError}
          />
        )}
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">{formatPrice(product.price)}</p>
        {product.description && (
          <p className="product-description">{product.description}</p>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
