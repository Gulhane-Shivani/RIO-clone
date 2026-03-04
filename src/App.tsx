import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Mail } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Works from './components/Works';
import Footer from './components/Footer';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Layout component to wrap pages
const PageLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen">
    <Navbar />
    <main>{children}</main>
    <Footer />
  </div>
);

// Home Page
const Home = () => (
  <>
    <Hero />
    <About />
    <Services />
    <Works />
    <Testimonials />
  </>
);

// Other pages
const ServicesPage = () => (
  <div className="bg-white">
    <Services />
  </div>
);

const AboutPage = () => (
  <div className="bg-white">
    <About isDetailed={true} />
  </div>
);

const WorksPage = () => (
  <Works />
);

const ContactPage = () => (
  <div className="bg-white">
    <div className="pt-40 pb-24 container">
      <div className="text-center mb-24">
        <h1 className="text-6xl font-[950] text-rio-dark mb-6 tracking-tighter uppercase">Contact Us</h1>
        <p className="text-gray-400 font-semibold text-xl italic max-w-2xl mx-auto">
          Let's start a conversation about your project. Our global offices are here to help you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        {/* USA Office 1 */}
        <div className="flex flex-col items-center text-center p-10 rounded-[40px] bg-gray-50 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500">
          <div className="mb-6 w-16 h-10 shadow-lg overflow-hidden rounded-md border border-gray-200">
            <img src="https://flagcdn.com/w160/us.png" alt="USA Flag" className="w-full h-full object-cover" />
          </div>
          <h4 className="text-rio-orange-dark font-black mb-4 tracking-widest text-xs uppercase">USA Office</h4>
          <p className="text-sm font-bold text-gray-500 mb-6 max-w-[240px] leading-relaxed">
            4565 Misty Meades Drive Marietta, GA 30066, USA
          </p>
          <a href="mailto:micheal@rioids.com" className="flex items-center space-x-2 text-sm font-black text-rio-dark hover:text-rio-orange-dark transition-colors">
            <Mail size={18} className="text-rio-orange-dark" /> <span>micheal@rioids.com</span>
          </a>
        </div>

        {/* India Office */}
        <div className="flex flex-col items-center text-center p-10 rounded-[40px] bg-gray-50 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500">
          <div className="mb-6 w-16 h-10 shadow-lg overflow-hidden rounded-md border border-gray-200">
            <img src="https://flagcdn.com/w160/in.png" alt="India Flag" className="w-full h-full object-cover" />
          </div>
          <h4 className="text-rio-purple-dark font-black mb-4 tracking-widest text-xs uppercase">India Office</h4>
          <p className="text-sm font-bold text-gray-500 mb-6 max-w-[280px] leading-relaxed">
            Office No.703, The Cosmopolis Building, Magarpatta, Pune 411028
          </p>
          <a href="mailto:sales@rioids.com" className="flex items-center space-x-2 text-sm font-black text-rio-dark hover:text-rio-purple-dark transition-colors">
            <Mail size={18} className="text-rio-purple-dark" /> <span>sales@rioids.com</span>
          </a>
        </div>

        {/* USA Office 2 */}
        <div className="flex flex-col items-center text-center p-10 rounded-[40px] bg-gray-50 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500">
          <div className="mb-6 w-16 h-10 shadow-lg overflow-hidden rounded-md border border-gray-200">
            <img src="https://flagcdn.com/w160/us.png" alt="USA Flag" className="w-full h-full object-cover" />
          </div>
          <h4 className="text-rio-orange-dark font-black mb-4 tracking-widest text-xs uppercase">USA Office</h4>
          <p className="text-sm font-bold text-gray-500 mb-6 max-w-[240px] leading-relaxed">
            1301 Lofts Way #3407 Dalton, GA 30720, USA
          </p>
          <a href="mailto:micheal@rioids.com" className="flex items-center space-x-2 text-sm font-black text-rio-dark hover:text-rio-orange-dark transition-colors">
            <Mail size={18} className="text-rio-orange-dark" /> <span>micheal@rioids.com</span>
          </a>
        </div>
      </div>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <ScrollToTop />
      <PageLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/works" element={<WorksPage />} />
          <Route path="/blogs" element={<Home />} /> {/* Temporary redirect */}
          <Route path="/contact" element={<ContactPage />} />
          {/* Add more routes as needed */}
          <Route path="*" element={<Home />} />
        </Routes>
      </PageLayout>
    </Router>
  );
}

export default App;
