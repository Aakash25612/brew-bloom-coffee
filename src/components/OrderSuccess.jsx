import { formatPrice } from '../data/menu'

export default function OrderSuccess({ order, onNewOrder }) {
  if (!order) return null

  return (
    <div className="modal-overlay order-success-overlay" role="presentation">
      <div className="order-success" role="dialog" aria-labelledby="success-title">
        <div className="order-success__icon" aria-hidden="true">✓</div>
        <h2 id="success-title">Order confirmed!</h2>
        <p className="order-success__number">Order #{order.orderNumber}</p>
        <p>
          Thanks, {order.customer.name.split(' ')[0]}! We&apos;re preparing your
          order for pickup at <strong>{order.customer.pickupTime}</strong>.
        </p>

        <div className="order-success__details">
          <div>
            <span>Pickup location</span>
            <strong>142 Maple Street, Downtown</strong>
          </div>
          <div>
            <span>Total paid</span>
            <strong>{formatPrice(order.total)}</strong>
          </div>
          <div>
            <span>Confirmation sent to</span>
            <strong>{order.customer.email}</strong>
          </div>
        </div>

        <ul className="order-success__items">
          {order.items.map((cartItem) => (
            <li key={cartItem.cartId}>
              {cartItem.quantity}× {cartItem.item.name}
            </li>
          ))}
        </ul>

        <button type="button" className="btn btn--primary btn--full" onClick={onNewOrder}>
          Order Again
        </button>
      </div>
    </div>
  )
}
