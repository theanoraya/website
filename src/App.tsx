import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import SecurityCloud from './pages/SecurityCloud';
import SoftwareSaaS from './pages/SoftwareSaaS';
import CloudDevOps from './pages/CloudDevOps';
import GrowthDivision from './pages/GrowthDivision';
import CaseStudies from './pages/CaseStudies';
import DeliveryModel from './pages/DeliveryModel';
import Products from './pages/Products';
import Services from './pages/Services';
import AIStudio from './pages/AIStudio';
import About from './pages/About';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';
import './styles/variables.css';
import './styles/global.css';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="ai-studio" element={<AIStudio />} />
            <Route path="engineering-ai" element={<AIStudio />} />
            <Route path="security-cloud" element={<SecurityCloud />} />
            <Route path="software-saas" element={<SoftwareSaaS />} />
            <Route path="cloud-devops" element={<CloudDevOps />} />
            <Route path="growth" element={<GrowthDivision />} />
            <Route path="case-studies" element={<CaseStudies />} />
            <Route path="delivery-model" element={<DeliveryModel />} />
            <Route path="products" element={<Products />} />
            <Route path="services" element={<Services />} />
            <Route path="work" element={<Navigate to="/products" replace />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy-policy" element={<PrivacyPolicy />} />
            <Route path="terms-and-conditions" element={<TermsConditions />} />
            <Route path="privacy" element={<Navigate to="/privacy-policy" replace />} />
            <Route path="terms" element={<Navigate to="/terms-and-conditions" replace />} />
            <Route path="build" element={<Navigate to="/contact" replace />} />
            <Route path="collaborate" element={<Navigate to="/contact" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
