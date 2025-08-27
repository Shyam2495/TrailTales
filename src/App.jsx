import {
  BrowserRouter as Router,
  Routes,
  Route,
  BrowserRouter,
} from 'react-router-dom';
import Header from './component/Header.jsx';
import Destinations from './component/Destinations.jsx';
import Packages from './component/Packages.jsx';
import About from './component/About/About.jsx';
import Contact from './component/Contact.jsx';
import HomePage from './component/HomePage.jsx';
import Footer from './component/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';

function App() {
  return (
    <Router>
      <div className="App">
        {/* This component ensures scroll to top on route changes */}
        <ScrollToTop />
        <Header />
        <main>
          <Routes>
            <Route index element={<HomePage />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
