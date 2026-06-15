export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <p className="hero__eyebrow">Order ahead · Skip the line</p>
        <h1>Your perfect cup,<br />ready when you arrive</h1>
        <p className="hero__subtitle">
          Browse our full menu, customize every drink, and pick up at our
          downtown café in minutes.
        </p>
        <div className="hero__actions">
          <a href="#menu" className="btn btn--primary">
            Order Now
          </a>
          <a href="#location" className="btn btn--ghost">
            Find Us
          </a>
        </div>
        <dl className="hero__stats">
          <div>
            <dt>4.9</dt>
            <dd>App rating</dd>
          </div>
          <div>
            <dt>~12 min</dt>
            <dd>Avg. pickup</dd>
          </div>
          <div>
            <dt>100%</dt>
            <dd>Fresh roasted</dd>
          </div>
        </dl>
      </div>
      <div className="hero__visual">
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&h=900&fit=crop"
          alt="Barista pouring latte art"
          loading="eager"
        />
        <div className="hero__card">
          <span>Today&apos;s special</span>
          <strong>Nitro Cold Brew</strong>
          <em>20% off before 10 AM</em>
        </div>
      </div>
    </section>
  )
}
