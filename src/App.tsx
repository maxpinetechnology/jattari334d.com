import { Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Splash } from '@/components/Splash';
import { ToastProvider } from '@/hooks/useToast';
import Home from '@/pages/Home';
import Jattari334d from '@/pages/Jattari334d';
import Explore from '@/pages/Explore';
import PlaceDetail from '@/pages/PlaceDetail';
import MarketsMalls from '@/pages/MarketsMalls';
import MarketDetail from '@/pages/MarketDetail';
import Projects from '@/pages/Projects';
import ProjectDetail from '@/pages/ProjectDetail';
import Contact from '@/pages/Contact';
import Sitemap from '@/pages/Sitemap';
import ButtonControl from '@/pages/ButtonControl';
import NotFound from '@/pages/NotFound';

export default function App() {
  return (
    <ToastProvider>
      <Splash />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jattari-334d" element={<Jattari334d />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/explore/:slug" element={<PlaceDetail />} />
          <Route path="/markets-malls" element={<MarketsMalls />} />
          <Route path="/markets-malls/:slug" element={<MarketDetail />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/sitemap" element={<Sitemap />} />
          <Route path="/button" element={<ButtonControl />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </ToastProvider>
  );
}
