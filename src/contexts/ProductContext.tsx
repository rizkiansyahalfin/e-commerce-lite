import { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Product, ProductContextType } from '../types';

export const ProductContext = createContext<ProductContextType | undefined>(undefined);

interface ProductProviderProps {
    children: ReactNode;
}

export const ProductProvider = ({ children }: ProductProviderProps) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch products from API on mount
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await fetch('https://fakestoreapi.com/products');

                if (!response.ok) {
                    throw new Error('Failed to fetch products');
                }

                const data: Product[] = await response.json();
                setProducts(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An error occurred');
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const addProduct = (product: Omit<Product, 'id'>) => {
        const newProduct: Product = {
            ...product,
            id: Math.max(...products.map(p => p.id), 0) + 1,
        };
        setProducts(prev => [...prev, newProduct]);
    };

    const updateProduct = (id: number, updatedData: Partial<Product>) => {
        setProducts(prev =>
            prev.map(product =>
                product.id === id ? { ...product, ...updatedData } : product
            )
        );
    };

    const deleteProduct = (id: number) => {
        setProducts(prev => prev.filter(product => product.id !== id));
    };

    const getProductById = (id: number): Product | undefined => {
        return products.find(product => product.id === id);
    };

    return (
        <ProductContext.Provider
            value={{
                products,
                loading,
                error,
                addProduct,
                updateProduct,
                deleteProduct,
                getProductById,
            }}
        >
            {children}
        </ProductContext.Provider>
    );
};
