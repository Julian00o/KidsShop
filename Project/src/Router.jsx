import { createBrowserRouter } from 'react-router-dom'
import Layout from './Components/Layout/Layout.jsx'
import Home from './Pages/Home.jsx'
import About from './Pages/About.jsx'
import Pages from './Pages/Pages.jsx'
import Shop from './Pages/Shop.jsx'
import Contact from './Pages/Contact.jsx'
import Blog from './Pages/Blog.jsx'
import Cart from './Components/Cart/Cart.jsx'
import Favorite from './Components/Favorite/Favorite.jsx'
import SignIn from './Components/SingIn/SingIn.jsx' 
import SignUp from './Components/SingUp/SingUp.jsx'  
import ProductPage from './Components/ProductPage/ProductPage.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'shop', element: <Shop /> },
      { path: 'about', element: <About /> },
      { path: 'pages', element: <Pages /> },
      { path: 'blog', element: <Blog /> },
      { path: 'contact', element: <Contact /> },
      { path: 'cart', element: <Cart /> },
      { path: 'favorite', element: <Favorite /> },
      { path: 'signin', element: <SignIn /> }, 
      { path: 'signup', element: <SignUp /> },  
      { path: 'product/:id', element: <ProductPage /> },  
    ]
  }
])

export default router