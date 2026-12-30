import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Footer, Header, ScrollToTop } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ProductsSupplyPage } from './pages/ProductsSupplyPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { MiningSolutionsPage } from './pages/MiningSolutionsPage';
import { ProjectsReferencesPage } from './pages/ProjectsReferencesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { RequestQuotePage } from './pages/RequestQuotePage';
import { InsightsPage } from './pages/InsightsPage';
import { ArticlePage } from './pages/ArticlePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PageHead } from './lib/seo';

export function AppContent() {
  return (
    <>
      <ScrollToTop />
      <PageHead />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products-supply" element={<ProductsSupplyPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/capabilities" element={<CapabilitiesPage />} />
            <Route path="/mining-solutions" element={<MiningSolutionsPage />} />
            <Route path="/projects-references" element={<ProjectsReferencesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/request-a-quote" element={<RequestQuotePage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/insights/:slug" element={<ArticlePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
