import { Link } from 'react-router-dom';
import { MapPin, Mail } from 'lucide-react';
import { navItems, siteConfig } from '@/data/site';

export function Footer() {
  return (
    <footer className="relative bg-royal-deep pb-4 text-cream">
      <div className="absolute inset-x-0 -top-px h-px bg-gold-gradient" />

      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <img
              src="/images/jattari-logo.png"
              alt="Jattari, Aligarh, Uttar Pradesh"
              className="h-20 w-[140px] object-contain drop-shadow-[0_1px_2px_rgba(245,197,66,0.35)]"
            />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-cream/70">
            A living town in the doab plains of Uttar Pradesh — where centuries-old heritage,
            bustling markets and a community-driven revival meet. Discover the heart of Jattari 334d.
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-gold">Quick Links</h3>
          <ul className="mt-4 space-y-2.5">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-cream/70 transition hover:text-gold hover:translate-x-1 inline-block"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-gold">Explore</h3>
          <ul className="mt-4 space-y-2.5">
            {[
              { label: 'Jattari Fort Ruins', to: '/explore/jattari-fort-ruins' },
              { label: 'Chaat Galli Food Street', to: '/explore/chaat-galli' },
              { label: 'Jattari Lake & Wetland', to: '/explore/jattari-lake' },
              { label: 'Smart Road Project', to: '/projects/smart-road-jattari' },
              { label: 'Jattari Central Mall', to: '/markets-malls/jattari-central-mall' },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-sm text-cream/70 transition hover:text-gold hover:translate-x-1 inline-block"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-gold">Get in Touch</h3>
          <ul className="mt-4 space-y-3 text-sm text-cream/70">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {siteConfig.address}
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-gold">
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold/15">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-sm text-cream/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Jattari Town & Community Portal. All rights reserved.</p>
        </div>
      </div>

    </footer>
  );
}
