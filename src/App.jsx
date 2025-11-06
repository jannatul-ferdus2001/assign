import { createBrowserRouter , RouterProvider } from 'react-router'
import Product from './pages/Product'
import ProductDetails from './pages/ProductDetails'
import RootLayout from './pages/RootLayout'
import './App.css'

const router = createBrowserRouter([
  {
    path:'/',
    Component: RootLayout,
    children: [
      {index: true, Component: Product},
      {path: 'product', Component: Product},
      {path: 'product/:id', Component: ProductDetails}
    ]

  }
])

function App() {

  return (
    <>
       <RouterProvider router={router} />,
    </>
  )
}

export default App
