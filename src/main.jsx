import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from './Layout/Layout.jsx';
import Home from './components/Home/Home.jsx';
import AllProducts from './components/AllProducts/AllProducts.jsx';
import AuthProvider from './contexts/AuthProvider.jsx';
import Register from './components/Register/Register.jsx';
import MyProducts from './components/MyProducts/MyProducts.jsx';
import MyBids from './components/MyBids/MyBids.jsx';
import Login from './components/Login/Login.jsx';
import PrivateRoute from './components/PrivateRout/PrivateRoute.jsx';
import CreateProducts from './components/CreateProduct/CreateProducts.jsx';
import ProductDetails from './components/ProductDetails/ProductDetails.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        Component: Home

      },
      {
        path: "allProducts",
        Component: AllProducts
      },
      {
        path: '/createProducts',
        element: <PrivateRoute><CreateProducts></CreateProducts></PrivateRoute>
      },
      {
        path: "register",
        Component: Register
      },
      {
        path: 'login',
        Component: Login
      },
      {
        path: "productDetails/:id",
        loader: ({ params }) => fetch(`http://localhost:3000/products/${params.id}`),
        Component: ProductDetails
      },
      // private route
      {
        path: 'myProducts',
        element: <PrivateRoute><MyProducts></MyProducts></PrivateRoute>
      },
      {
        path: "myBids",
        element: <PrivateRoute><MyBids></MyBids></PrivateRoute>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />,
    </AuthProvider>
  </StrictMode>,
)
