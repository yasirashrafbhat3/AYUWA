import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import Home from './pages/Home';
import Kitchen from './pages/Kitchen';
import Menu from './pages/Menu';
import Foods from './pages/Foods';
import Pashmina from './pages/Pashmina';
import Attire from './pages/Attire';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-ayuwa-ivory text-ayuwa-black">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/kitchen" element={<Kitchen />} />
            <Route path="/kitchen/menu" element={<Menu />} />
            <Route path="/foods" element={<Foods />} />
            <Route path="/pashmina" element={<Pashmina />} />
            <Route path="/attire" element={<Attire />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
