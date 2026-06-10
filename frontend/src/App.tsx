import { useState } from 'react';
import { HomePage } from './pages/HomePage';
import { BrowsePage } from './pages/BrowsePage';
import { RitualPage } from './pages/RitualPage';
import { PanditPage } from './pages/PanditPage';
import { BookingPage } from './pages/BookingPage';
import { MyBookingsPage } from './pages/MyBookingsPage';
import { AdminPage } from './pages/AdminPage';
import { PanditOnboardPage } from './pages/PanditOnboardPage';
import { Logo } from './components/Logo';
import { initialBookings } from './data/seed';
import type { Page, NavParams } from './types';
import type { Booking } from './data/types';
import { IconHome, IconCompass, IconCalendar, IconUser, IconMenu, IconClose, IconShield, IconOm } from './components/Icons';

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [params, setParams] = useState<NavParams>({});
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = (p: Page, newParams: NavParams = {}) => {
    setPage(p);
    setParams(newParams);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const createBooking = (b: Booking) => setBookings((prev) => [b, ...prev]);

  const navItems: { id: Page; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <IconHome className="h-4 w-4" /> },
    { id: 'browse', label: 'Find Pandits', icon: <IconCompass className="h-4 w-4" /> },
    { id: 'my-bookings', label: 'My Bookings', icon: <IconCalendar className="h-4 w-4" /> },
    { id: 'pandit-onboard', label: 'For Pandits', icon: <IconUser className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-ink-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button onClick={() => navigate('home')} className="flex items-center">
              <Logo size="sm" />
            </button>

            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                    page === item.id ? 'bg-saffron-100 text-saffron-800' : 'text-ink-700 hover:bg-ink-100'
                  }`}
                >
                  {item.icon} {item.label}
                </button>
              ))}
              <button
                onClick={() => navigate('admin')}
                className="ml-1 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium text-ink-600 hover:bg-ink-100"
              >
                <IconShield className="h-4 w-4" /> Admin
              </button>
            </nav>

            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={() => navigate('my-bookings')}
                className="text-sm text-ink-700 hover:text-ink-900 font-medium px-3 py-1.5"
              >
                Sign in
              </button>
              <button
                onClick={() => navigate('browse')}
                className="btn-primary text-sm px-4 py-2"
              >
                Book a puja
              </button>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden h-10 w-10 rounded-lg border border-ink-200 flex items-center justify-center"
            >
              {mobileOpen ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-ink-100 bg-white">
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`w-full text-left flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium ${
                    page === item.id ? 'bg-saffron-100 text-saffron-800' : 'text-ink-700 hover:bg-ink-100'
                  }`}
                >
                  {item.icon} {item.label}
                </button>
              ))}
              <button
                onClick={() => navigate('admin')}
                className="w-full text-left flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-ink-700 hover:bg-ink-100"
              >
                <IconShield className="h-4 w-4" /> Admin Portal
              </button>
              <button
                onClick={() => navigate('browse')}
                className="w-full btn-primary mt-2"
              >
                Book a puja
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {page === 'home' && <HomePage onNavigate={navigate} />}
        {page === 'browse' && <BrowsePage onNavigate={navigate} />}
        {page === 'ritual' && <RitualPage ritualId={params.ritualId || ''} onNavigate={navigate} />}
        {page === 'pandit' && <PanditPage panditId={params.panditId || ''} onNavigate={navigate} />}
        {page === 'booking' && <BookingPage panditId={params.panditId} onNavigate={navigate} onCreateBooking={createBooking} />}
        {page === 'my-bookings' && <MyBookingsPage bookings={bookings} onNavigate={navigate} />}
        {page === 'admin' && <AdminPage onNavigate={navigate} />}
        {page === 'pandit-onboard' && <PanditOnboardPage onNavigate={navigate} />}
      </main>

      <footer className="bg-ink-900 text-white mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-saffron-500 to-vermillion-500 flex items-center justify-center text-white">
                <IconOm className="h-5 w-5" />
              </div>
              <div className="font-serif text-2xl font-semibold">
                Puja<span className="text-saffron-400">Connect</span>
              </div>
            </div>
            <p className="text-ink-300 max-w-md leading-relaxed">
              India's most trusted platform for booking verified Pandits and authentic Vedic rituals. Bringing sacred traditions to modern households with respect, transparency, and care.
            </p>
            <div className="flex gap-3 pt-2">
              {['🕉️', '🪔', '🔱', '🪷'].map((e, i) => (
                <div key={i} className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center text-xl border border-white/10">
                  {e}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-serif text-lg font-semibold mb-3">For Devotees</h4>
            <ul className="space-y-2 text-sm text-ink-300">
              <li><button onClick={() => navigate('browse')} className="hover:text-white">Find Pandits</button></li>
              <li><button onClick={() => navigate('browse')} className="hover:text-white">Browse Rituals</button></li>
              <li><button onClick={() => navigate('my-bookings')} className="hover:text-white">My Bookings</button></li>
              <li><button onClick={() => navigate('home')} className="hover:text-white">How it works</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg font-semibold mb-3">For Pandits</h4>
            <ul className="space-y-2 text-sm text-ink-300">
              <li><button onClick={() => navigate('pandit-onboard')} className="hover:text-white">Join as Pandit</button></li>
              <li><button onClick={() => navigate('admin')} className="hover:text-white">Admin Portal</button></li>
              <li><a href="#" className="hover:text-white">Verification</a></li>
              <li><a href="#" className="hover:text-white">Support</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-400">
            <p>© 2026 PujaConnect. All rights reserved. Made with devotion in India.</p>
            <p>सर्वे भवन्तु सुखिनः — May all beings be happy</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
