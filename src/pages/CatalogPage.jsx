// src/pages/CatalogPage.jsx
import { useCatalog } from '../features/catalog/useCatalog.js';
import Card from '../components/Catalog/card.jsx';
import { useCart } from "../features/cart/useCart.jsx";

export default function CatalogPage() {
  const { loading, items, q, setQ } = useCatalog();
  const { addItem } = useCart();

  if (loading) return <p>Cargando catálogo...</p>;

  return (
    <section>
      <header className="catalog__header">
        <h2>Catálogo SAVI</h2>
        <input
          type="search"
          placeholder="Buscar..."
          value={q}
          onChange={e => setQ(e.target.value)}
          aria-label="Buscar en catálogo"
        />
      </header>
      <div className="catalog__grid" role="list">
        {items.map(item => (
          <div role="listitem" key={item.id}>
            <Card item={item} onAdd={addItem} />
          </div>
        ))}
      </div>
    </section>
  );
}
