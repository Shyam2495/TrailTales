import {
  BrowserRouter as Router,
  Routes,
  Route,
  BrowserRouter,
} from 'react-router-dom';
import './App.css';
import Header from './component/Header.jsx';
import BlogDetail from './component/BlogDetail.jsx';
import BlogPost from './component/BlogPost.jsx';
import About from './component/About/About.jsx';
import Career from './component/Career.jsx';
import HomePage from './component/HomePage.jsx';
import Footer from './component/Footer.jsx';
function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/career" element={<Career />} />
          <Route path="/blog" element={<BlogPost />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
