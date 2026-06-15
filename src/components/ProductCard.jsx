import { formatPrice } from '../data/menu'

export default function ProductCard({ item, onCustomize }) {
  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <img src={item.image} alt={item.name} loading="lazy" />
        {item.popular && <span className="product-card__badge">Popular</span>}
      </div>
      <div className="product-card__body">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="product-card__footer">
          <span className="product-card__price">
            from {formatPrice(item.basePrice)}
          </span>
          <button
            type="button"
            className="btn btn--small btn--primary"
            onClick={() => onCustomize(item)}
          >
            Customize
          </button>
        </div>
      </div>
    </article>
  )
}
