import { useState } from 'react'
import { PICKUP_TIMES, formatPrice } from '../data/menu'
import { useCart } from '../context/CartContext'
import { describeCartItem } from './CustomizeModal'

export default function CheckoutModal({ open, onClose, onSuccess }) {
  const { items, subtotal, tax, total, clearCart } = useCart()
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    pickupTime: PICKUP_TIMES[0],
    payment: 'card',
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  if (!open) return null

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required'
    if (!form.phone.trim()) next.phone = 'Phone is required'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Enter a valid email'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    setTimeout(() => {
      const orderNumber = Math.floor(1000 + Math.random() * 9000)
      onSuccess({
        orderNumber,
        customer: form,
        items: [...items],
        total,
      })
      clearCart()
      setSubmitting(false)
      onClose()
    }, 1200)
  }

  return (
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div
        className="modal checkout-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <h2 id="checkout-title">Checkout</h2>
        <p className="checkout-modal__subtitle">
          Pickup at Brew & Bloom · 142 Maple Street
        </p>

        <form onSubmit={handleSubmit} className="checkout-form">
          <div className="form-grid">
            <label>
              Full name
              <input
                type="text"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                placeholder="Jane Doe"
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </label>
            <label>
              Phone
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                placeholder="(555) 123-4567"
              />
              {errors.phone && <span className="form-error">{errors.phone}</span>}
            </label>
            <label className="form-grid__full">
              Email
              <input
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                placeholder="jane@email.com"
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </label>
            <label>
              Pickup time
              <select
                value={form.pickupTime}
                onChange={(e) => update('pickupTime', e.target.value)}
              >
                {PICKUP_TIMES.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Payment method
              <select
                value={form.payment}
                onChange={(e) => update('payment', e.target.value)}
              >
                <option value="card">Credit / Debit Card</option>
                <option value="apple">Apple Pay</option>
                <option value="cash">Pay at Pickup</option>
              </select>
            </label>
            <label className="form-grid__full">
              Order notes (optional)
              <textarea
                value={form.notes}
                onChange={(e) => update('notes', e.target.value)}
                placeholder="Extra napkins, allergy info, etc."
                rows={2}
              />
            </label>
          </div>

          <div className="checkout-summary">
            <h3>Order summary</h3>
            <ul>
              {items.map((cartItem) => (
                <li key={cartItem.cartId}>
                  <span>
                    {cartItem.quantity}× {cartItem.item.name}
                    <small>{describeCartItem(cartItem)}</small>
                  </span>
                  <span>{formatPrice(cartItem.unitPrice * cartItem.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Tax</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="summary-row summary-row--total">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn--primary btn--full"
            disabled={submitting || items.length === 0}
          >
            {submitting ? 'Placing order…' : `Place Order · ${formatPrice(total)}`}
          </button>
        </form>
      </div>
    </div>
  )
}
