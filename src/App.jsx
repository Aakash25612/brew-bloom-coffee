import { useMemo, useState } from 'react'
import { CartProvider, useCart } from './context/CartContext'
import { MENU_ITEMS } from './data/menu'
import Header from './components/Header'
import Hero from './components/Hero'
import CategoryFilter from './components/CategoryFilter'
import ProductCard from './components/ProductCard'
import CustomizeModal from './components/CustomizeModal'
import CartDrawer from './components/CartDrawer'
import CheckoutModal from './components/CheckoutModal'
import OrderSuccess from './components/OrderSuccess'
import Footer from './components/Footer'
import './App.css'

function AppContent() {
  const { itemCount } = useCart()
  const [category, setCategory] = useState('all')
  const [customizeItem, setCustomizeItem] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [completedOrder, setCompletedOrder] = useState(null)

  const filteredMenu = useMemo(() => {
    if (category === 'all') return MENU_ITEMS
    return MENU_ITEMS.filter((item) => item.category === category)
  }, [category])

  const popularItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.popular).slice(0, 4),
    []
  )

  return (
    <div className="app">
      <Header
        cartCount={itemCount}
        onCartClick={() => setCartOpen(true)}
      />

      <main>
        <Hero />

        <section className="section section--popular">
          <div className="section__header">
            <h2>Customer favorites</h2>
            <p>Most ordered this week</p>
          </div>
          <div className="product-grid product-grid--compact">
            {popularItems.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onCustomize={setCustomizeItem}
              />
            ))}
          </div>
        </section>

        <section className="section" id="menu">
          <div className="section__header">
            <h2>Full menu</h2>
            <p>Tap customize to pick size, milk, and extras</p>
          </div>
          <CategoryFilter active={category} onChange={setCategory} />
          <div className="product-grid">
            {filteredMenu.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onCustomize={setCustomizeItem}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />

      <CustomizeModal
        item={customizeItem}
        onClose={() => setCustomizeItem(null)}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          setCartOpen(false)
          setCheckoutOpen(true)
        }}
      />

      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onSuccess={setCompletedOrder}
      />

      <OrderSuccess
        order={completedOrder}
        onNewOrder={() => setCompletedOrder(null)}
      />
    </div>
  )
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  )
}
