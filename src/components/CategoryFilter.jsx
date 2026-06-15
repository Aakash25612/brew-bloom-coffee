import { CATEGORIES } from '../data/menu'

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="categories" role="tablist" aria-label="Menu categories">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          type="button"
          role="tab"
          aria-selected={active === cat.id}
          className={`categories__btn ${active === cat.id ? 'categories__btn--active' : ''}`}
          onClick={() => onChange(cat.id)}
        >
          <span aria-hidden="true">{cat.icon}</span>
          {cat.label}
        </button>
      ))}
    </div>
  )
}
