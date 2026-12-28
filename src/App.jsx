import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppLink from './components/WhatsAppLink';
import ContactNotice from './components/ContactNotice';
import { ContactConfigProvider } from './context/ContactConfigContext';

// Direct imports
import Hero from './components/Hero';
import Services from './components/Services';
import Industries from './pages/Industries';
import CaseStudies from './pages/CaseStudies';
import Technologies from './pages/Technologies';
import Product from './components/Product';
import About from './components/About';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';
import AISolutions from './pages/AISolutions';
import Security from './pages/Security';
import HowWeWork from './pages/HowWeWork';

export default function App() {
  return (
    <ContactConfigProvider>
      <Router>
        <ContactNotice>
          <div className="flex min-h-screen flex-col bg-paper text-ink">
            <Navbar />
            <main className="site-main flex-1">
              <Routes>
                <Route path="/" element={<Hero />} />
                <Route path="/services" element={<Services />} />
                <Route path="/industries" element={<Industries />} />
                <Route path="/case-studies" element={<CaseStudies />} />
                <Route path="/technologies" element={<Technologies />} />
                <Route path="/product" element={<Product />} />
                <Route path="/about" element={<About />} />
                <Route path="/ai" element={<AISolutions />} />
                <Route path="/security" element={<Security />} />
                <Route path="/how-we-work" element={<HowWeWork />} />
                <Route path="/process" element={<Process />} />
                <Route path="/testimonials" element={<Testimonials />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
            <WhatsAppLink floating />
          </div>
        </ContactNotice>
      </Router>
    </ContactConfigProvider>
  );
}
