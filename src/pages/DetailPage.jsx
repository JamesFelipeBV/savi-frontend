// src/pages/DetailPage.jsx
import { useParams } from "react-router-dom";

export default function DetailPage() {
  const { id } = useParams(); // obtiene el parámetro de la URL (ej: /catalog/123)

  return (
    <section>
      <h2>Detalle del producto/programa</h2>
      <p>Mostrando detalle para el ID: {id}</p>
      {/* Aquí luego puedes cargar datos reales desde tu API o mock */}
    </section>
  );
}
