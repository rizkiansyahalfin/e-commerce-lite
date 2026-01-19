import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useAuth } from '../hooks/useAuth';
import { useCallback, useState } from 'react';
import ProductForm from '../components/ProductForm';
import ErrorBoundary from '../components/ErrorBoundary';

const ProductDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { getProductById, updateProduct } = useProducts();
    const { user } = useAuth();

    const [isEditing, setIsEditing] = useState(false);
    const [cartMessage, setCartMessage] = useState('');

    const product = getProductById(Number(id));

    const handleEdit = useCallback(() => {
        setIsEditing(true);
    }, []);

    const handleCancelEdit = useCallback(() => {
        setIsEditing(false);
    }, []);

    const handleUpdate = useCallback((updatedData: any) => {
        if (product) {
            updateProduct(product.id, updatedData);
            setIsEditing(false);
        }
    }, [product, updateProduct]);

    const handleAddToCart = useCallback(() => {
        setCartMessage('Product added to cart! (simulated)');
        setTimeout(() => setCartMessage(''), 3000);
    }, []);

    if (!product) {
        return (
            <div className="container">
                <h2>Product not found</h2>
                <button onClick={() => navigate('/products')} className="btn-primary">
                    Back to Products
                </button>
            </div>
        );
    }

    if (isEditing) {
        return (
            <ErrorBoundary>
                <div className="container">
                    <h2>Edit Product</h2>
                    <ProductForm
                        initialData={product}
                        onSubmit={handleUpdate}
                        onCancel={handleCancelEdit}
                    />
                </div>
            </ErrorBoundary>
        );
    }

    return (
        <ErrorBoundary>
            <div className="container">
                <div className="product-detail">
                    <div className="product-detail-image">
                        <img src={product.image} alt={product.title} />
                    </div>
                    <div className="product-detail-info">
                        <h1>{product.title}</h1>
                        <p className="category">Category: {product.category}</p>
                        <p className="price">${product.price.toFixed(2)}</p>
                        <p className="description">{product.description}</p>
                        <p className="rating">
                            Rating: {product.rating.rate} ({product.rating.count} reviews)
                        </p>

                        <div className="product-actions">
                            {user?.role === 'admin' ? (
                                <button onClick={handleEdit} className="btn-primary">
                                    Edit Product
                                </button>
                            ) : (
                                <button onClick={handleAddToCart} className="btn-primary">
                                    Add to Cart
                                </button>
                            )}
                            <button onClick={() => navigate('/products')} className="btn-secondary">
                                Back to Products
                            </button>
                        </div>

                        {cartMessage && <p className="cart-message">{cartMessage}</p>}
                    </div>
                </div>
            </div>
        </ErrorBoundary>
    );
};

export default ProductDetail;
