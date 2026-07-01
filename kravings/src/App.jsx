import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import Navbar from './components/Navbar'
import MenuItemCard from './components/MenuItemCard'
import Checkout from './components/Checkout'
import Tracking from './components/Tracking'
import Rate from './components/Rate'
import { MENU_ITEMS } from './data/menuData'

export default function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('kravings_cart')
    return savedCart ? JSON.parse(savedCart) : []
  })

  useEffect(() => {
    localStorage.setItem('kravings_cart', JSON.stringify(cart))
  }, [cart])

  const handleAddToCart = (item) => {
    setCart([...cart, item])
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-base-200">
        <Navbar cartCount={cart.length} />
        <main className="container mx-auto p-4 md:p-8">
          <Routes>
            <Route path="/" element={
              <>
                <h1 className="text-3xl font-bold mb-8">Our Menu</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {MENU_ITEMS.map((item) => (
                    <MenuItemCard key={item.id} item={item} onAddToCart={handleAddToCart} />
                  ))}
                </div>
              </>
            } />

            <Route path="/checkout" element={
              <Checkout cart={cart} setCart={setCart} />
            } />

            <Route path="/tracking" element={<Tracking />} />

            <Route path="/rate" element={<Rate />} />

          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}