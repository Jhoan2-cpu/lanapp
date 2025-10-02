import { useState } from 'react';
import { UserList } from './modules/users';
import { ProductList } from './modules/products';
import { Button } from './components/atoms';
import './styles/main.css';

function App() {
  const [activeModule, setActiveModule] = useState<'users' | 'products'>('users');

  return (
    <div className="app">
      <header className="header">
        <h1>Sistema Modular - Atomic Design</h1>
        <nav className="nav">
          <Button
            variant={activeModule === 'users' ? 'primary' : 'secondary'}
            onClick={() => setActiveModule('users')}
          >
            Usuarios
          </Button>
          <Button
            variant={activeModule === 'products' ? 'primary' : 'secondary'}
            onClick={() => setActiveModule('products')}
          >
            Productos
          </Button>
        </nav>
      </header>

      <main className="main">
        {activeModule === 'users' && <UserList />}
        {activeModule === 'products' && <ProductList />}
      </main>

      <footer className="footer">
        <p>Estructura modular con Atomic Design</p>
      </footer>
    </div>
  );
}

export default App;
