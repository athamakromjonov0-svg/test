import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import ProtectedRoute from './components/ProtectedRoute'
import Header from './components/Header'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Cart from './pages/Cart'
import CategoryPage from './pages/CategoryPage'

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/product/:id" element={<ProtectedRoute><Product /></ProtectedRoute>} />
        <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
        <Route path="/" element={
          <ProtectedRoute>
            <Shop />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
        <Route path="/category/:category" element={<ProtectedRoute><CategoryPage /></ProtectedRoute>} />
      </Routes>
    </>
  )
}

export default App