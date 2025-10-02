import { useState } from 'react';
import type { FormEvent } from 'react';
import { Input, Button } from '../../components/atoms';
import type { User } from './types';

interface UserFormProps {
  onSubmit: (user: Omit<User, 'id'>) => void;
  initialData?: User;
}

export const UserForm = ({ onSubmit, initialData }: UserFormProps) => {
  const [name, setName] = useState(initialData?.name || '');
  const [email, setEmail] = useState(initialData?.email || '');
  const [role, setRole] = useState(initialData?.role || '');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit({ name, email, role });
    if (!initialData) {
      setName('');
      setEmail('');
      setRole('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <Input
        label="Nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Input
        label="Rol"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        required
      />
      <Button type="submit">
        {initialData ? 'Actualizar' : 'Crear'} Usuario
      </Button>
    </form>
  );
};
