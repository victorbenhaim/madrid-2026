// Routes de l'app (adresses en « #/… » : GitHub Pages ne sait pas servir les autres chemins).
import { createHashRouter, Navigate, RouterProvider } from 'react-router';
import { Coque } from './components/Coque';

const routeur = createHashRouter([
  // L'ancienne adresse du shopping (avant le 15/12) mène au guide de l'onglet Shopping. Redirigée avant la coque :
  // sinon la coque la gardait comme dernière page de Conseils, et l'onglet Conseils renvoyait sans fin au guide.
  { path: '/conseils/shopping/*', element: <Navigate to="/shopping/guide" replace /> },
  { path: '*', element: <Coque /> },
]);

export function App() {
  return <RouterProvider router={routeur} />;
}
