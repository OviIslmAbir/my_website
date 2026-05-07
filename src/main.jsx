import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import "./index.css";
import Home from './Home.jsx';
import WorkPage from './WorkPage.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children:[{
      path: "/",
      Component: Home
    }]
  },
  ,{
      path: "/work",
      Component: WorkPage
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router} />
  </StrictMode>,
)
