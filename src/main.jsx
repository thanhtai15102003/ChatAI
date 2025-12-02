import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter,RouterProvider, Navigate} from "react-router";
import { Provider } from 'react-redux';
import store from './store/app.js';
import React from 'react';
import Chatdetail from './pages/Chatdetail.jsx';
let router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Navigate to='/chat/info' />
      },
      {
        path: '/chat/info',
        element: <Chatdetail/>
      },
      {
        path: '/chat/:id',
        element: <Chatdetail/>
      },
      
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
