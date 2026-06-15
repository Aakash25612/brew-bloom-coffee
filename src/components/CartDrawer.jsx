import { formatPrice } from '../data/menu'
import { useCart } from '../context/CartContext'
import { describeCartItem } from './CustomizeModal'

export default function CartDrawer({ open, onClose, onCheckout }) {
  const { items, itemCount, subtotal, tax, total, updateQuantity, removeItem } =
    useCart()

  return (
    <>
      <div
        className={`cart-overlay ${open ? 'cart-overlay--open' : ''}`}
        onClick={onClose}
        role="presentation"
      />
      <aside
        className={`cart-drawer ${open ? 'cart-drawer--open' : ''}`}
        aria-hidden={!open}
        aria-label="Shopping cart"
      >
        <div className="cart-drawer__header">
          <h2>Your Order</h2>
          <button type="button" className="modal__close" onClick={onClose} aria-label="Close cart">
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-drawer__empty">
            <span aria-hidden="true">🛒</span>
            <p>Your cart is empty</p>
            <button type="button" className="btn btn--primary" onClick={onClose}>
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            <ul className="cart-drawer__items">
              {items.map((cartItem) => (
                <li key={cartItem.cartId} className="cart-item">
                  <img src={cartItem.item.image} alt="" />
                  <div className="cart-item__details">
                    <strong>{cartItem.item.name}</strong>
                    <span className="cart-item__options">
                      {describeCartItem(cartItem)}
                    </span>
                    <span className="cart-item__price">
                      {formatPrice(cartItem.unitPrice * cartItem.quantity)}
                    </span>
                  </div>
                  <div className="cart-item__actions">
                    <div className="quantity-controls quantity-controls--compact">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          updateQuantity(cartItem.cartId, cartItem.quantity - 1)
                        }
                      >
                        −
                      </button>
                      <span>{cartItem.quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          updateQuantity(cartItem.cartId, cartItem.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="cart-item__remove"
                      onClick={() => removeItem(cartItem.cartId)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart-drawer__summary">
              <div className="summary-row">
                <span>Subtotal ({itemCount} items)</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>Tax (8.75%)</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="summary-row summary-row--total">
                <span>Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <button
                type="button"
                className="btn btn--primary btn--full"
                onClick={onCheckout}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
