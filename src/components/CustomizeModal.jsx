import { useState } from 'react'
import {
  SIZES,
  MILK_OPTIONS,
  EXTRAS,
  calculateItemPrice,
  formatPrice,
} from '../data/menu'
import { useCart } from '../context/CartContext'

export default function CustomizeModal({ item, onClose }) {
  const { addItem } = useCart()
  const [size, setSize] = useState('medium')
  const [milk, setMilk] = useState('whole')
  const [extras, setExtras] = useState([])
  const [quantity, setQuantity] = useState(1)

  if (!item) return null

  const options = {
    size: item.hasSize ? size : null,
    milk: item.hasMilk ? milk : null,
    extras: item.hasExtras ? extras : [],
  }

  const unitPrice = calculateItemPrice(item, options)
  const lineTotal = unitPrice * quantity

  const toggleExtra = (extraId) => {
    setExtras((prev) =>
      prev.includes(extraId)
        ? prev.filter((id) => id !== extraId)
        : [...prev, extraId]
    )
  }

  const handleAdd = () => {
    addItem(item, options, quantity)
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div
        className="modal customize-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="customize-title"
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className="customize-modal__hero">
          <img src={item.image} alt="" />
          <div>
            <h2 id="customize-title">{item.name}</h2>
            <p>{item.description}</p>
          </div>
        </div>

        <div className="customize-modal__options">
          {item.hasSize && (
            <fieldset>
              <legend>Size</legend>
              <div className="option-grid">
                {SIZES.map((s) => (
                  <label key={s.id} className={`option-chip ${size === s.id ? 'option-chip--active' : ''}`}>
                    <input
                      type="radio"
                      name="size"
                      value={s.id}
                      checked={size === s.id}
                      onChange={() => setSize(s.id)}
                    />
                    <span>{s.label}</span>
                    {s.priceDelta > 0 && (
                      <small>+{formatPrice(s.priceDelta)}</small>
                    )}
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {item.hasMilk && (
            <fieldset>
              <legend>Milk</legend>
              <div className="option-grid">
                {MILK_OPTIONS.map((m) => (
                  <label key={m.id} className={`option-chip ${milk === m.id ? 'option-chip--active' : ''}`}>
                    <input
                      type="radio"
                      name="milk"
                      value={m.id}
                      checked={milk === m.id}
                      onChange={() => setMilk(m.id)}
                    />
                    <span>{m.label}</span>
                    {m.priceDelta > 0 && (
                      <small>+{formatPrice(m.priceDelta)}</small>
                    )}
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {item.hasExtras && (
            <fieldset>
              <legend>Extras</legend>
              <div className="option-grid option-grid--multi">
                {EXTRAS.map((e) => (
                  <label
                    key={e.id}
                    className={`option-chip ${extras.includes(e.id) ? 'option-chip--active' : ''}`}
                  >
                    <input
                      type="checkbox"
                      checked={extras.includes(e.id)}
                      onChange={() => toggleExtra(e.id)}
                    />
                    <span>{e.label}</span>
                    {e.priceDelta > 0 && (
                      <small>+{formatPrice(e.priceDelta)}</small>
                    )}
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <div className="quantity-row">
            <span>Quantity</span>
            <div className="quantity-controls">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="customize-modal__footer">
          <div>
            <span className="customize-modal__total-label">Total</span>
            <strong>{formatPrice(lineTotal)}</strong>
          </div>
          <button type="button" className="btn btn--primary" onClick={handleAdd}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

function getOptionLabel(list, id) {
  return list.find((x) => x.id === id)?.label ?? id
}

export function describeCartItem(cartItem) {
  const { item, options } = cartItem
  const parts = []

  if (options.size) parts.push(getOptionLabel(SIZES, options.size))
  if (options.milk) parts.push(getOptionLabel(MILK_OPTIONS, options.milk))
  if (options.extras?.length) {
    parts.push(
      options.extras.map((id) => getOptionLabel(EXTRAS, id)).join(', ')
    )
  }

  return parts.length ? parts.join(' · ') : item.description
}
