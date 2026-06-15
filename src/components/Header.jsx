export default function Header({ cartCount, onCartClick }) {
  return (
    <header className="header">
      <div className="header__inner">
        <a href="#" className="header__brand" onClick={(e) => e.preventDefault()}>
          <span className="header__logo">☕</span>
          <div>
            <strong>Brew & Bloom</strong>
            <span>Artisan Coffee Co.</span>
          </div>
        </a>

        <nav className="header__nav" aria-label="Main">
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#location">Location</a>
        </nav>

        <button
          type="button"
          className="header__cart"
          onClick={onCartClick}
          aria-label={`Open cart, ${cartCount} items`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 6h15l-1.5 9h-12L6 6zM6 6L5 3H2"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="9" cy="20" r="1.5" fill="currentColor" />
            <circle cx="18" cy="20" r="1.5" fill="currentColor" />
          </svg>
          {cartCount > 0 && <span className="header__badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  )
}
