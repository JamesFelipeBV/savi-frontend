
import { createContext, useContext, useEffect, useReducer } from 'react';
import { loadCart, saveCart } from '../../utils/storage.js';

const CartContext = createContext();

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      // Comentario: si ya existe, incrementar qty
      const exists = state.find(i => i.id === action.item.id);
      if (exists) {
        return state.map(i => i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...state, { ...action.item, qty: 1 }];
    }
    case 'REMOVE':
      return state.filter(i => i.id !== action.id);
    case 'DECR':
      return state.map(i => i.id === action.id ? { ...i, qty: Math.max(0, i.qty - 1) } : i).filter(i => i.qty > 0);
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, [], loadCart);

  useEffect(() => { saveCart(state); }, [state]);

  const addItem = (item) => dispatch({ type: 'ADD', item });
  const removeItem = (id) => dispatch({ type: 'REMOVE', id });
  const decrement = (id) => dispatch({ type: 'DECR', id });
  const clear = () => dispatch({ type: 'CLEAR' });

  return (
    <CartContext.Provider value={{ items: state, addItem, removeItem, decrement, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider');
  return ctx;
}
