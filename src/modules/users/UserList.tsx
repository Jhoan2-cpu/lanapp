import { useState } from 'react';
import { UserCard } from './UserCard';
import { UserForm } from './UserForm';
import type { User } from './types';
import { Text } from '../../components/atoms';

export const UserList = () => {
  const [users, setUsers] = useState<User[]>([
    { id: '1', name: 'Ana García', email: 'ana@example.com', role: 'Admin' },
    { id: '2', name: 'Carlos López', email: 'carlos@example.com', role: 'Developer' },
  ]);

  const handleCreateUser = (userData: Omit<User, 'id'>) => {
    const newUser: User = {
      ...userData,
      id: Date.now().toString(),
    };
    setUsers([...users, newUser]);
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter((user) => user.id !== userId));
  };

  return (
    <div className="module">
      <Text variant="title">Módulo de Usuarios</Text>

      <div className="module-section">
        <Text variant="subtitle">Crear Usuario</Text>
        <UserForm onSubmit={handleCreateUser} />
      </div>

      <div className="module-section">
        <Text variant="subtitle">Lista de Usuarios</Text>
        <div className="list">
          {users.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onDelete={handleDeleteUser}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
