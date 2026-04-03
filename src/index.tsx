import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Shop from './Shop';
import Checkout from './Checkout';
import Contact from './Contact';
import About from './About';
import Wishlist from './Wishlist';
import { StoreProvider } from './ShopComponent/context/StoreContext';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />
  },
  {
    path: "/about",
    element: <About />
  },
  {
    path: "/shop",
    element: <Shop />
  },
  {
    path: "/contact",
    element: <Contact />
  },
  {
    path: "/checkout",
    element: <Checkout />
  },
  {
    path: "/wishlist",
    element: <Wishlist />
  },
]);

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
      <StoreProvider>
        <RouterProvider router={router} />
      </StoreProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
