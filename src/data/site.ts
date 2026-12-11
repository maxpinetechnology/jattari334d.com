export interface NavItem {
  label: string;
  to: string;
}

export const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Jattari 334d', to: '/jattari-334d' },
  { label: 'Explore', to: '/explore' },
  { label: 'Retails', to: '/markets-malls' },
  { label: "What's happening next", to: '/projects' },
  { label: 'FAQ', to: '/contact' },
];

export const siteRoutes = [
  { path: '/', name: 'Home' },
  { path: '/jattari-334d', name: 'About — Jattari 334d' },
  { path: '/explore', name: 'Explore Jattari' },
  { path: '/markets-malls', name: 'Nearby Markets & Malls' },
  { path: '/projects', name: 'Featured Projects' },
  { path: '/contact', name: 'FAQ' },
  { path: '/sitemap', name: 'Sitemap' },
];

export const siteConfig = {
  name: 'Jattari',
  tagline: 'Discover the Heart of Jattari',
  district: 'Aligarh',
  state: 'Uttar Pradesh',
  pin: '202137',
  email: 'info@jattari334d.in',
  address: 'Jattari, Aligarh, Uttar Pradesh',
  social: {
    facebook: 'https://facebook.com',
    twitter: 'https://twitter.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
  mapsEmbed:
    'https://www.google.com/maps?q=Jattari,Aligarh,Uttar%20Pradesh&output=embed',
  mapsLink: 'https://www.google.com/maps?q=Jattari,Aligarh,Uttar Pradesh',
};
