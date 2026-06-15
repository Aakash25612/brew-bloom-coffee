export default function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer__grid">
        <div>
          <strong className="footer__brand">Brew & Bloom</strong>
          <p>
            Small-batch roasted beans, handcrafted drinks, and a cozy space to
            slow down. Open daily 6 AM – 8 PM.
          </p>
        </div>
        <div id="location">
          <h3>Visit us</h3>
          <address>
            142 Maple Street<br />
            Downtown, CA 94102<br />
            (415) 555-0198
          </address>
        </div>
        <div>
          <h3>Hours</h3>
          <ul className="footer__hours">
            <li><span>Mon – Fri</span><span>6:00 AM – 8:00 PM</span></li>
            <li><span>Saturday</span><span>7:00 AM – 9:00 PM</span></li>
            <li><span>Sunday</span><span>7:00 AM – 6:00 PM</span></li>
          </ul>
        </div>
      </div>
      <p className="footer__demo">
        Demo frontend only — no real payments or backend. Built for client preview.
      </p>
    </footer>
  )
}
