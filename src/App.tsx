import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  School, 
  Users, 
  BookOpen, 
  Image as ImageIcon, 
  FileText, 
  LayoutDashboard,
  Menu,
  X,
  GraduationCap
} from 'lucide-react';
import { useState } from 'react';

// Import components
import Home from './components/Home';
import About from './components/About';
import Faculty from './components/Faculty';
import Students from './components/Students';
import Gallery from './components/Gallery';
import TC from './components/TC';
import Admin from './components/Admin';
import AIAssistant from './components/AIAssistant';
import { FirebaseProvider } from './components/FirebaseProvider';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/', icon: School },
    { name: 'About', path: '/about', icon: BookOpen },
    { name: 'Faculty', path: '/faculty', icon: Users },
    { name: 'Students', path: '/students', icon: GraduationCap },
    { name: 'Gallery', path: '/gallery', icon: ImageIcon },
    { name: 'TC Issued', path: '/tc', icon: FileText },
    { name: 'Admin', path: '/admin', icon: LayoutDashboard },
  ];

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <School className="h-8 w-8 text-blue-600" />
            <span className="ml-2 text-xl font-bold text-gray-900">EduPortal</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
              >
                <link.icon className="h-4 w-4 mr-1.5" />
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                >
                  <link.icon className="h-5 w-5 mr-3" />
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  return (
    <FirebaseProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
          <Navbar />
          <main className="max-w-7xl mx-auto">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/faculty" element={<Faculty />} />
              <Route path="/students" element={<Students />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/tc" element={<TC />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </main>
          <AIAssistant />
          
          <footer className="bg-white border-t border-gray-100 py-12 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                <div>
                  <div className="flex items-center justify-center md:justify-start mb-4">
                    <School className="h-6 w-6 text-blue-600" />
                    <span className="ml-2 text-lg font-bold">EduPortal</span>
                  </div>
                  <p className="text-gray-500 text-sm">
                    Empowering the next generation through quality education and transparent management.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Quick Links</h3>
                  <ul className="space-y-2">
                    <li><a href="/about" className="text-gray-500 hover:text-blue-600 text-sm">About Us</a></li>
                    <li><a href="/faculty" className="text-gray-500 hover:text-blue-600 text-sm">Our Faculty</a></li>
                    <li><a href="/students" className="text-gray-500 hover:text-blue-600 text-sm">Student Data</a></li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Contact</h3>
                  <p className="text-gray-500 text-sm">
                    123 Education Lane, Knowledge City<br />
                    Phone: +1 (555) 000-0000<br />
                    Email: info@eduportal.school
                  </p>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-gray-100 text-center">
                <p className="text-gray-400 text-xs">
                  &copy; {new Date().getFullYear()} EduPortal School Management System. All rights reserved.
                </p>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </FirebaseProvider>
  );
}
