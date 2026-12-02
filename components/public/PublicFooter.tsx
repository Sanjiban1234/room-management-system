import Link from 'next/link';

export default function PublicFooter() {
  return (
    <footer id="contact" className="public-footer">
      <div className="site-shell footer-grid">
        <div>
          <div className="club-brand footer-brand"><span className="brand-mark" aria-hidden="true">♫</span><strong>Music Club</strong></div>
          <p>ACEM Music Club — club details and contact channels will be published here when confirmed.</p>
        </div>
        <div>
          <h2>Explore</h2>
          <Link href="/about">About</Link><Link href="/activities">Activities</Link><Link href="/events">Events</Link><Link href="/blog">Blog</Link>
        </div>
        <div>
          <h2>Participate</h2>
          <Link href="/register">Register / Join</Link>
          <Link href="/performance-registration">Performance registration</Link>
          <Link href="/#booking-status">Booking status</Link>
        </div>
        <div>
          <h2>Stay connected</h2>
          <p>Official email and social links need confirmation from the club.</p><Link href="/contact">Contact details</Link>
        </div>
      </div>
      <div className="site-shell footer-bottom">© {new Date().getFullYear()} ACEM Music Club. All rights reserved.</div>
    </footer>
  );
}
