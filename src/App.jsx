import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ReconstructionPage from './pages/ReconstructionPage';
import NotFoundPage from './pages/NotFoundPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/punarnirmanam" element={<ReconstructionPage />} />
        <Route path="/reconstruction" element={<ReconstructionPage />} />
        <Route
          path="/thalappoli-2027"
          element={<HomePage initialSection="festival" />}
        />
        <Route path="/legend" element={<HomePage initialSection="legend" />} />
        <Route
          path="/programmes"
          element={<HomePage initialSection="programmes" />}
        />
        <Route
          path="/invitation"
          element={<HomePage initialSection="invitation" />}
        />
        <Route
          path="/pooja-vazhipadu"
          element={<HomePage initialSection="offerings" />}
        />
        <Route path="/gallery" element={<HomePage initialSection="gallery" />} />
        <Route path="/contact" element={<HomePage initialSection="contact" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <BrowserRouter>
          <Layout>
            <AnimatedRoutes />
          </Layout>
        </BrowserRouter>
      </LanguageProvider>
    </MotionConfig>
  );
}
