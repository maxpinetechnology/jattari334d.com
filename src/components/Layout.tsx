import { type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';
import { CursorGlow } from './CursorGlow';
import { getHeroProjectVisibility } from '@/pages/ButtonControl';

export function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const visibility = getHeroProjectVisibility();

  const handleExploreClick = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.dispatchEvent(new CustomEvent('open-hero-projects'));
    } else {
      navigate('/?showProjects=1');
    }
  };

  return (
    <>
      <ScrollToTop />
      <CursorGlow />
      <Navbar />
      {visibility !== 'none' && (
        <button
          type="button"
          onClick={handleExploreClick}
          aria-label="Explore Jattari Projects"
          className="fixed right-0 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-2 rounded-l-xl border border-r-0 border-gold/50 bg-royal-deep/95 px-2.5 py-4 text-gold shadow-gold-glow backdrop-blur-md transition hover:bg-gold hover:text-royal-deep hover:pr-3.5"
        >
          <ShieldAlert className="h-5 w-5 shrink-0" />
          <span
            className="text-xs font-bold uppercase tracking-[0.18em]"
            style={{ writingMode: 'vertical-rl' }}
          >
            EXPLORE PROJECTS
          </span>
        </button>
      )}
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
