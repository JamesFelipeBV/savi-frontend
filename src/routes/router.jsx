
import { createBrowserRouter } from 'react-router-dom';
import App from '../App.jsx';
import Home from '../pages/Home.jsx';
import CatalogPage from '../pages/CatalogPage.jsx';
import DetailPage from '../pages/DetailPage.jsx';
import CartPage from '../pages/CartPage.jsx';
import NotFound from '../pages/NotFound.jsx';


// Router central con layout App y rutas anidadas
export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'catalog', element: <CatalogPage /> },
      { path: 'catalog/:id', element: <DetailPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
