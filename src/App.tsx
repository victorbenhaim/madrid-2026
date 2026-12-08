// Routes de l'app (adresses en « #/… » : GitHub Pages ne sait pas servir les autres chemins).
import { createHashRouter, RouterProvider } from 'react-router';
import { Coque } from './components/Coque';

const routeur = createHashRouter([{ path: '*', element: <Coque /> }]);

export function App() {
  return <RouterProvider router={routeur} />;
}
