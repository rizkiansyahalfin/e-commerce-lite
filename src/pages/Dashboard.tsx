import { useState, useCallback, useMemo } from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductForm from '../components/ProductForm';
import ErrorBoundary from '../components/ErrorBoundary';
import type { Product } from '../types';

const Dashboard = () => {
    const { products, addProduct, updateProduct, deleteProduct } = useProducts();
    const [isAdding, setIsAdding] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    // useMemo for filtered products (performance optimization)
    const filteredProducts = useMemo(() => {
        if (!searchTerm) return products;
        return products.filter(product =>
            product.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [products, searchTerm]);

    const handleAddProduct = useCallback(() => {
        setIsAdding(true);
        setEditingProduct(null);
    }, []);

    const handleEditProduct = useCallback((product: Product) => {
        setEditingProduct(product);
        setIsAdding(false);
    }, []);

    const handleDeleteProduct = useCallback((id: number) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            deleteProduct(id);
        }
    }, [deleteProduct]);

    const handleSubmitNew = useCallback((productData: any) => {
        addProduct(productData);
        setIsAdding(false);
    }, [addProduct]);

    const handleSubmitEdit = useCallback((productData: any) => {
        if (editingProduct) {
            updateProduct(editingProduct.id, productData);
            setEditingProduct(null);
        }
    }, [editingProduct, updateProduct]);

    const handleCancel = useCallback(() => {
        setIsAdding(false);
        setEditingProduct(null);
    }, []);

    if (isAdding) {
        return (
            <ErrorBoundary>
                <div className="container">
                    <h1>Add New Product</h1>
                    <ProductForm onSubmit={handleSubmitNew} onCancel={handleCancel} />
                </div>
            </ErrorBoundary>
        );
    }

    if (editingProduct) {
        return (
            <ErrorBoundary>
                <div className="container">
                    <h1>Edit Product</h1>
                    <ProductForm
                        initialData={editingProduct}
                        onSubmit={handleSubmitEdit}
                        onCancel={handleCancel}
                    />
                </div>
            </ErrorBoundary>
        );
    }

    return (
        <ErrorBoundary>
            <div className="container">
                <h1>Admin Dashboard</h1>

                <div className="dashboard-header">
                    <button onClick={handleAddProduct} className="btn-primary">
                        Add New Product
                    </button>

                    <div className="search-box">
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="dashboard-table">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Image</th>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredProducts.map(product => (
                                <tr key={product.id}>
                                    <td>{product.id}</td>
                                    <td>
                                        <img
                                            src={product.image}
                                            alt={product.title}
                                            className="table-image"
                                        />
                                    </td>
                                    <td>{product.title}</td>
                                    <td>{product.category}</td>
                                    <td>${product.price.toFixed(2)}</td>
                                    <td>
                                        <button
                                            onClick={() => handleEditProduct(product)}
                                            className="btn-edit"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDeleteProduct(product.id)}
                                            className="btn-delete"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </ErrorBoundary>
    );
};

export default Dashboard;
