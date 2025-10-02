import { Card, Text, Button } from '../../components/atoms';
import type { Product } from './types';

interface ProductCardProps {
  product: Product;
  onEdit?: (product: Product) => void;
  onDelete?: (productId: string) => void;
}

export const ProductCard = ({ product, onEdit, onDelete }: ProductCardProps) => {
  return (
    <Card>
      <Text variant="title">{product.name}</Text>
      <Text variant="body">Precio: ${product.price}</Text>
      <Text variant="caption">Categoría: {product.category}</Text>
      <Text variant="caption">Stock: {product.stock} unidades</Text>
      <div className="card-actions">
        {onEdit && (
          <Button variant="secondary" onClick={() => onEdit(product)}>
            Editar
          </Button>
        )}
        {onDelete && (
          <Button variant="danger" onClick={() => onDelete(product.id)}>
            Eliminar
          </Button>
        )}
      </div>
    </Card>
  );
};
