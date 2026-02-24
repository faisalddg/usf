import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import ProductGrid from '../components/ProductGrid';
import './CategoryPage.css';

interface CategoryPageProps {
  categoryId: string;
}

function CategoryPage({ categoryId }: CategoryPageProps) {
  const category = CATEGORIES.find(cat => cat.id === categoryId);
  const categoryProducts = PRODUCTS.filter(product => product.category === categoryId);

  if (!category) {
    return (
      <div className="category-page">
        <div className="container">
          <h1>Kategori ikke fundet</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="category-page">
      <div className="container">
        <header className="category-header">
          <h1>{category.name}</h1>
          {category.description && <p>{category.description}</p>}
        </header>
        <ProductGrid products={categoryProducts} />
      </div>
    </div>
  );
}

export default CategoryPage;
