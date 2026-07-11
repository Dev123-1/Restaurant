import { Routes, Route, Link, NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from './lib/supabaseClient';
import { clearAdminSession, loadAdminSession, saveAdminSession } from './lib/adminAuth';

import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';

function Navbar() {
  const links = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/menu', label: 'Menu' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/contact', label: 'Contact' },
    { to: '/admin', label: 'Admin' },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-stone-200/70 bg-cream/95 shadow-[0_8px_30px_rgba(28,26,23,0.08)] backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="font-display text-xl tracking-[0.2em] text-maroon">
          Golden Fork
        </Link>
        <div className="flex flex-wrap items-center justify-end gap-4 text-sm font-medium uppercase tracking-[0.2em] text-charcoal/80">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive ? 'text-gold' : 'transition-colors duration-200 hover:text-gold'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#f3ebdc] py-12 text-sm text-stone-700">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-display text-xl text-maroon">Golden Fork</p>
          <p className="mt-2">Contemporary dining with candlelit evenings and seasonal comfort.</p>
        </div>
        <div>
          <p className="font-semibold uppercase tracking-[0.2em] text-charcoal">Visit</p>
          <p className="mt-2">123 Market Street<br />Chicago, IL 60601</p>
        </div>
        <div>
          <p className="font-semibold uppercase tracking-[0.2em] text-charcoal">Hours</p>
          <p className="mt-2">Lunch • 11:00 AM – 3:00 PM<br />Dinner • 5:00 PM – 10:00 PM</p>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const [session, setSession] = useState(() => loadAdminSession());

  useEffect(() => {
    const storedSession = loadAdminSession();
    if (storedSession) {
      setSession(storedSession);
    }

    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        setSession(data.session);
        saveAdminSession(data.session);
      } else if (!storedSession) {
        clearAdminSession();
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession || loadAdminSession());
      if (nextSession) {
        saveAdminSession(nextSession);
      } else {
        clearAdminSession();
      }
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-cream text-charcoal">
      <Navbar />
      <main className="mx-auto min-h-[70vh] max-w-6xl px-4 py-10 sm:px-6 md:py-16 lg:px-8 lg:py-24">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute session={session}>
                <AdminDashboard session={session} />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
