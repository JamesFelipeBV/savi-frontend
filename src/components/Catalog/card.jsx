
import { formatPrice } from '../../utils/format.js';

// Tarjeta accesible: imagen con alt, botones con aria-label
export default function Card({ item, onAdd }) {
  const { title, price, image, stock, tags = [] } = item;
  return (
    <article className="card" role="article">
      <img src={image} alt={`Imagen de ${title}`} loading="lazy" />
      <div className="card__body">
        <h3 className="card__title">{title}</h3>
        <p className="card__price">{formatPrice(price)}</p>
        <p className="card__stock" aria-live="polite">
          {stock > 0 ? `Disponible: ${stock}` : 'Agotado'}
        </p>
        <ul className="card__tags" aria-label="Etiquetas">
          {tags.map(t => <li key={t}>{t}</li>)}
        </ul>
        <button
          className="btn btn-primary"
          onClick={() => onAdd(item)}
          disabled={stock <= 0}
          aria-label={`Agregar ${title} al carrito`}
        >
          Agregar al carrito
        </button>
      </div>
    </article>
  );
}
