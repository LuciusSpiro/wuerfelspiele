import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/Home';
import MaexchenSetup from './pages/MaexchenSetup';
import MaexchenPlay from './pages/MaexchenPlay';
import Game421Setup from './pages/Game421Setup';
import Game421Play from './pages/Game421Play';
import FortyTwoSetup from './pages/FortyTwoSetup';
import FortyTwoPlay from './pages/FortyTwoPlay';

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/maexchen/setup', element: <MaexchenSetup /> },
  { path: '/maexchen/play', element: <MaexchenPlay /> },
  { path: '/421/setup', element: <Game421Setup /> },
  { path: '/421/play', element: <Game421Play /> },
  { path: '/42/setup', element: <FortyTwoSetup /> },
  { path: '/42/play', element: <FortyTwoPlay /> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
