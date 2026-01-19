import { useMemo } from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import ErrorBoundary from '../components/ErrorBoundary';

const Products = () => {
    const { products, loading, error } = useProducts();

    // useMemo for derived data (even though we're not filtering here, demonstrates usage)
    const productCount = useMemo(() => products.length, [products]);

    if (loading) {
        return (
            <div className="container">
                <div className="loading">Loading products...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container">
                <div className="error">Error: {error}</div>
            </div>
        );
    }

    return (
        <ErrorBoundary>
            <div className="container">
                <h1>Product Catalog</h1>
                <p className="product-count">Total Products: {productCount}</p>
                <div className="product-grid">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </ErrorBoundary>
    );
};

export default Products;
