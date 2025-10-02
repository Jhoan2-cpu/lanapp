# Estructura Modular - Atomic Design

## 📁 Estructura del Proyecto

```
src/
├── components/
│   └── atoms/              # Componentes atómicos reutilizables
│       ├── Button.tsx      # Botón con variantes
│       ├── Input.tsx       # Input con label y validación
│       ├── Card.tsx        # Contenedor de tarjeta
│       ├── Text.tsx        # Texto con variantes tipográficas
│       └── index.ts        # Exportaciones centralizadas
│
├── modules/                # Módulos de funcionalidad
│   ├── users/              # Módulo de usuarios
│   │   ├── types.ts        # Tipos TypeScript del módulo
│   │   ├── UserCard.tsx    # Molécula: Tarjeta de usuario
│   │   ├── UserForm.tsx    # Molécula: Formulario de usuario
│   │   ├── UserList.tsx    # Organismo: Lista completa
│   │   └── index.ts        # Exportaciones del módulo
│   │
│   └── products/           # Módulo de productos
│       ├── types.ts        # Tipos TypeScript del módulo
│       ├── ProductCard.tsx # Molécula: Tarjeta de producto
│       ├── ProductForm.tsx # Molécula: Formulario de producto
│       ├── ProductList.tsx # Organismo: Lista completa
│       └── index.ts        # Exportaciones del módulo
│
├── styles/
│   └── main.css            # Estilos globales y de componentes
│
└── App.tsx                 # Aplicación principal
```

## 🎨 Metodología Atomic Design

### Átomos
Componentes básicos e indivisibles que no se pueden descomponer más:
- **Button**: Botón con variantes (primary, secondary, danger)
- **Input**: Campo de entrada con label y validación
- **Card**: Contenedor visual
- **Text**: Componente de texto con variantes tipográficas

### Moléculas
Combinación de átomos que forman componentes más complejos:
- **UserCard**: Combina Card, Text y Button
- **UserForm**: Combina múltiples Input y Button
- **ProductCard**: Combina Card, Text y Button
- **ProductForm**: Combina múltiples Input y Button

### Organismos
Secciones completas que combinan moléculas y átomos:
- **UserList**: Lista completa de usuarios con formulario
- **ProductList**: Lista completa de productos con formulario

## 🚀 Ventajas de esta estructura

### Para trabajo en equipo:
1. **Separación clara de responsabilidades**: Cada miembro puede trabajar en un módulo independiente
2. **Reutilización de componentes**: Los átomos se usan en múltiples módulos
3. **Escalabilidad**: Fácil agregar nuevos módulos sin afectar los existentes
4. **Mantenibilidad**: Cambios en átomos se propagan automáticamente

### Atomic Design:
- **Consistencia visual**: Todos los módulos usan los mismos átomos
- **DRY (Don't Repeat Yourself)**: No duplicar código de componentes
- **Testing más fácil**: Componentes pequeños y aislados
- **Documentación clara**: Jerarquía visual de componentes

## 🔧 Cómo agregar un nuevo módulo

1. Crear carpeta en `src/modules/nombre-modulo/`
2. Crear archivo `types.ts` con las interfaces
3. Crear moléculas (Card, Form) usando átomos existentes
4. Crear organismo (List) combinando las moléculas
5. Exportar todo en `index.ts`
6. Importar en `App.tsx`

## 💻 Comandos

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Build para producción
npm run build

# Lint
npm run lint
```

## 📦 Módulos Implementados

### Módulo de Usuarios
- Crear, listar y eliminar usuarios
- Campos: nombre, email, rol
- Componentes: UserCard, UserForm, UserList

### Módulo de Productos
- Crear, listar y eliminar productos
- Campos: nombre, precio, categoría, stock
- Componentes: ProductCard, ProductForm, ProductList

## 🎯 Próximos pasos sugeridos

- [ ] Agregar persistencia (LocalStorage o API)
- [ ] Implementar edición de items
- [ ] Agregar validaciones avanzadas
- [ ] Crear más átomos (Badge, Avatar, etc.)
- [ ] Agregar tests unitarios
- [ ] Implementar tema oscuro
- [ ] Agregar routing (React Router)
