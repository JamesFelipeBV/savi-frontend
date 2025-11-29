
import { useCart } from '../features/cart/CartContext.jsx';
import { formatPrice } from '../utils/format.js';

export default function CartPage() {
  const { items, removeItem, decrement, clear } = useCart();
  const total = items.reduce((acc, i) => acc + i.price * i.qty, 0);

  if (items.length === 0) {
    return (
      <section>
        <h2>Carrito</h2>
        <p>Tu carrito está vacío.</p>
      </section>
    );
  }

  return (
    <section>
      <h2>Carrito</h2>
      <ul>
        {items.map(i => (
          <li key={i.id}>
            <strong>{i.title}</strong> x {i.qty} — {formatPrice(i.price * i.qty)}
            <button onClick={() => decrement(i.id)} aria-label={`Disminuir ${i.title}`}>-</button>
            <button onClick={() => removeItem(i.id)} aria-label={`Eliminar ${i.title}`}>Eliminar</button>
          </li>
        ))}
      </ul>
      <p>Total: {formatPrice(total)}</p>
      <button onClick={clear}>Vaciar carrito</button>
    </section>
  );
}
