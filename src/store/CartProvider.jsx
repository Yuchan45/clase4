import React, { createContext, useState, useContext } from 'react';

// Creamos el contexto
const CartContext = createContext();

// Hook personalizado para usar el contexto
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe ser usado dentro de un CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  
  // Efecto para debuggear cambios en cartItems
  React.useEffect(() => {
    console.log('Cart items updated:', cartItems);
  }, [cartItems]);

  // Agregar un producto al carrito
  const addToCart = (product) => {
    if (!product.id) {
      console.error('Producto sin ID:', product);
      return;
    }

    setCartItems(prevItems => {
      // Buscar si el producto ya existe en el carrito
      const existingItem = prevItems.find(item => item.id === product.id);
      
      console.log('Producto a agregar:', product);
      console.log('Producto existente:', existingItem);
      
      if (existingItem) {
        // Si existe, incrementar la cantidad
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      
      // Si no existe, agregarlo con cantidad 1
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  // Remover un producto del carrito
  const removeFromCart = (productId) => {
    setCartItems(prevItems => {
      const item = prevItems.find(item => item.id === productId);
      
      if (item?.quantity > 1) {
        // Si hay más de uno, decrementar la cantidad
        return prevItems.map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
      
      // Si solo hay uno, remover el item completamente
      return prevItems.filter(item => item.id !== productId);
    });
  };

  // Limpiar el carrito
  const clearCart = () => {
    setCartItems([]);
  };

  // Calcular el total del carrito
  const getTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    getTotal
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};