import { useState } from 'react';
import { ProductCard } from './ProductCard';
import { ProductForm } from './ProductForm';
import type { Product } from './types';
import { Text } from '../../components/atoms';

export const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Laptop', price: 999.99, category: 'Electrónica', stock: 15 },
    { id: '2', name: 'Mouse', price: 29.99, category: 'Accesorios', stock: 50 },
  ]);

  const handleCreateProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: Date.now().toString(),
    };
    setProducts([...products, newProduct]);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(products.filter((product) => product.id !== productId));
  };

  return (
    <div className="module">
      <Text variant="title">Módulo de Productos</Text>

      <div className="module-section">
        <Text variant="subtitle">Crear Producto</Text>
        <ProductForm onSubmit={handleCreateProduct} />
      </div>

      <div className="module-section">
        <Text variant="subtitle">Lista de Productos</Text>
        <div className="list">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={handleDeleteProduct}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
