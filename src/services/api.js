
// Simulación de datos; reemplazar con fetch a API real de SAVI si existe
const MOCK = [
  { id: 'p001', title: 'Producto/Programa 1', price: 39900, tags: ['salud','nuevo'], image: '/assets/p1.jpg', stock: 12 },
  { id: 'p002', title: 'Producto/Programa 2', price: 54900, tags: ['destacado'], image: '/assets/p2.jpg', stock: 0 },
];

export async function fetchCatalog() {
  // Comentario: en producción, usar fetch('https://savi...') y controlar errores.
  return Promise.resolve(MOCK);
}

export async function fetchById(id) {
  const item = MOCK.find(i => i.id === id);
  if (!item) throw new Error('No encontrado');
  return Promise.resolve(item);
}
