import { Card, Text, Button } from '../../components/atoms';
import type { User } from './types';

interface UserCardProps {
  user: User;
  onEdit?: (user: User) => void;
  onDelete?: (userId: string) => void;
}

export const UserCard = ({ user, onEdit, onDelete }: UserCardProps) => {
  return (
    <Card>
      <Text variant="title">{user.name}</Text>
      <Text variant="body">{user.email}</Text>
      <Text variant="caption">Rol: {user.role}</Text>
      <div className="card-actions">
        {onEdit && (
          <Button variant="secondary" onClick={() => onEdit(user)}>
            Editar
          </Button>
        )}
        {onDelete && (
          <Button variant="danger" onClick={() => onDelete(user.id)}>
            Eliminar
          </Button>
        )}
      </div>
    </Card>
  );
};
