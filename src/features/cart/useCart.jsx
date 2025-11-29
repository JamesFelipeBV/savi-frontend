
import { useContext, createContext, useReducer } from "react";

// Crear contexto
const CartContext = createContext();

// Reducer para manejar acciones del carrito
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, action.item];
    case "REMOVE":
      return state.filter(i => i.id !== action.id);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

// Proveedor del contexto
export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, []);

  const addItem = (item) => dispatch({ type: "ADD", item });
  const removeItem = (id) => dispatch({ type: "REMOVE", id });
  const clear = () => dispatch({ type: "CLEAR" });

  return (
    <CartContext.Provider value={{ items: state, addItem, removeItem, clear }}>
      {children}
    </CartContext.Provider>
  );
}

// Hook para usar el carrito
export function useCart() {
  return useContext(CartContext);
}
