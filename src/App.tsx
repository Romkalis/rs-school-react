import { RouterProvider } from 'react-router';
import { router } from './routing/router';

export function App() {
  return <RouterProvider router={router} />;
}
