import { useState } from 'react';
import type { FormEvent } from 'react';
import { Input, Button } from '../../components/atoms';
import type { Product } from './types';

interface ProductFormProps {
  onSubmit: (product: Omit<Product, 'id'>) => void;
  initialData?: Product;
}

export const ProductForm = ({ onSubmit, initialData }: ProductFormProps) => {
  const [name, setName] = useState(initialData?.name || '');
  const [price, setPrice] = useState(initialData?.price.toString() || '');
  const [category, setCategory] = useState(initialData?.category || '');
  const [stock, setStock] = useState(initialData?.stock.toString() || '');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit({
      name,
      price: parseFloat(price),
      category,
      stock: parseInt(stock, 10),
    });
    if (!initialData) {
      setName('');
      setPrice('');
      setCategory('');
      setStock('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <Input
        label="Nombre del producto"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <Input
        label="Precio"
        type="number"
        step="0.01"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />
      <Input
        label="Categoría"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      />
      <Input
        label="Stock"
        type="number"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
        required
      />
      <Button type="submit">
        {initialData ? 'Actualizar' : 'Crear'} Producto
      </Button>
    </form>
  );
};
