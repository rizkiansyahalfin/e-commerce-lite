import { useState, useCallback } from 'react';
import type { FormEvent } from 'react';
import type { Product } from '../types';

interface ProductFormProps {
    onSubmit: (product: Omit<Product, 'id'> | Partial<Product>) => void;
    initialData?: Product;
    onCancel: () => void;
}

const ProductForm = ({ onSubmit, initialData, onCancel }: ProductFormProps) => {
    const [formData, setFormData] = useState({
        title: initialData?.title || '',
        price: initialData?.price || 0,
        description: initialData?.description || '',
        category: initialData?.category || '',
        image: initialData?.image || '',
    });

    const handleChange = useCallback((
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'price' ? parseFloat(value) || 0 : value,
        }));
    }, []);

    const handleSubmit = useCallback((e: FormEvent) => {
        e.preventDefault();

        if (initialData) {
            // Update existing product
            onSubmit(formData);
        } else {
            // Add new product
            onSubmit({
                ...formData,
                rating: { rate: 0, count: 0 },
            });
        }
    }, [formData, initialData, onSubmit]);

    return (
        <form onSubmit={handleSubmit} className="product-form">
            <div className="form-group">
                <label htmlFor="title">Title:</label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="price">Price:</label>
                <input
                    type="number"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    step="0.01"
                    min="0"
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="category">Category:</label>
                <input
                    type="text"
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="image">Image URL:</label>
                <input
                    type="url"
                    id="image"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="description">Description:</label>
                <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                    required
                />
            </div>

            <div className="form-actions">
                <button type="submit" className="btn-primary">
                    {initialData ? 'Update Product' : 'Add Product'}
                </button>
                <button type="button" onClick={onCancel} className="btn-secondary">
                    Cancel
                </button>
            </div>
        </form>
    );
};

export default ProductForm;
