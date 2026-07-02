import {Toaster } from 'react-hot-toast'
import { Routes, Route } from 'react-router-dom'
import AppLayout from './pages/AppLayout'
import ProductPage from './pages/ProductPage'
import SearchResults from './pages/SearchResults'
import FlashDeals from './pages/FlashDeals'
import Home from './pages/home'
import Login from './pages/Login'
import Products from './pages/Products'
import CheckOut from './pages/CheckOut'
import MyOrder from './pages/MyOrder'
import OrderTracking from './pages/OrderTracking'
import Addresses from './pages/Addresses'
import ProtectedRoute from './components/ProtectedRoute'

const App = () => {
  return (
   <>
    <Toaster position="top-right" toastOptions={{duration: 3000, style: {
      background: "#183022", color: "#fff", borderRadius: "12px", fontSize: "14px"
    }}}/>
   
  <Routes>
  <Route path="/login" element={<Login />} />

  <Route path="/" element={<AppLayout />}>
    <Route index element={<Home />} />
    <Route path="products" element={<Products />} />
    <Route path="products/:id" element={<ProductPage />} />
    <Route path="search" element={<SearchResults />} />
    <Route path="deals" element={<FlashDeals />} />

    <Route element={<ProtectedRoute />}>
      <Route path="checkout" element={<CheckOut />} />
      <Route path="orders" element={<MyOrder />} />
      <Route path="orders/:id" element={<OrderTracking />} />
      <Route path="addresses" element={<Addresses />} />
    </Route>
  </Route>
</Routes>
     </>
  )
}

export default App