import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Technology from './sections/Technology';
import Catalog from './sections/Catalog';
import WhyChooseUs from './sections/WhyChooseUs';
import Steps from './sections/Steps';
import Founder from './sections/Founder';
import Team from './sections/Team';
import Reviews from './sections/Reviews';
import CTA from './sections/CTA';
import Footer from './sections/Footer';
import CatalogPage from './pages/CatalogPage';
import ReviewsPage from './pages/ReviewsPage';
import Blog from './pages/Blog';           
import BlogPost from './pages/BlogPost';  
import BlogPreview from './components/BlogPreview'; 
import ProjectDetailPage from './pages/ProjectDetailPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import OfferPage from './pages/OfferPage';
import FloatingMAXButton from './components/FloatingMAXButton'; // Укажи правильный путь к файлу

// Home page component
const HomePage = () => (
  <>
    <Navigation />
    <main>
      <Hero />
      <Technology />
      <Catalog />
      <WhyChooseUs />
      <Steps />
      <Founder />
      <Team />
      <Reviews />
      <BlogPreview />
      <CTA />
      <FloatingMAXButton />
    </main>
    <Footer />
  </>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/catalog/:id" element={<ProjectDetailPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/offer" element={<OfferPage />} />
      </Routes>
    </Router>
  );
}

export default App;