import { useState } from 'react';
import { rituals as initialRituals, pandits as initialPandits } from '../data/seed';
import { IconCheck, IconClose, IconShield, IconUser, IconCalendar, IconLocation, IconStar, IconDashboard, IconBell, IconSparkle, IconTrash, IconEdit, IconPlus, IconLogout } from '../components/Icons';
import type { Page } from '../types';

interface AdminPageProps {
  onNavigate: (page: Page) => void;
}

type Tab = 'overview' | 'pandits' | 'bookings' | 'rituals' | 'users';

export function AdminPage({ onNavigate }: AdminPageProps) {
  const [tab, setTab] = useState<Tab>('overview');
  const [pandits, setPandits] = useState(initialPandits.map((p) => ({ ...p, status: p.verified ? ('approved' as const) : ('pending' as const) })));
  const [rituals] = useState(initialRituals);

  const approvePandit = (id: string) =>
    setPandits((p) => p.map((x) => (x.id === id ? { ...x, status: 'approved' as const, verified: true } : x)));
  const rejectPandit = (id: string) =>
    setPandits((p) => p.map((x) => (x.id === id ? { ...x, status: 'pending' as const } : x)));

  const pendingCount = pandits.filter((p) => p.status === 'pending').length;

  const sidebarItems: { id: Tab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: <IconDashboard className="h-5 w-5" /> },
    { id: 'pandits', label: 'Pandits', icon: <IconUser className="h-5 w-5" />, badge: pendingCount },
    { id: 'bookings', label: 'Bookings', icon: <IconCalendar className="h-5 w-5" /> },
    { id: 'rituals', label: 'Rituals', icon: <IconSparkle className="h-5 w-5" /> },
    { id: 'users', label: 'Users', icon: <IconUser className="h-5 w-5" /> },
  ];

  return (
    <div className="min-h-screen bg-ink-50 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-ink-100 sticky top-0 h-screen">
        <div className="p-6 border-b border-ink-100">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-ink-900 to-ink-700 flex items-center justify-center text-white shadow-md">
              <IconShield className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="font-serif text-lg font-semibold text-ink-900">PujaConnect</div>
              <div className="text-[10px] uppercase tracking-wider text-saffron-700 font-semibold">Admin Portal</div>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                tab === item.id ? 'bg-ink-900 text-white' : 'text-ink-700 hover:bg-ink-100'
              }`}
            >
              {item.icon}
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge ? (
                <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${tab === item.id ? 'bg-saffron-500 text-white' : 'bg-amber-100 text-amber-700'}`}>
                  {item.badge}
                </span>
              ) : null}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-ink-100">
          <button onClick={() => onNavigate('home')} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-ink-700 hover:bg-ink-100">
            <IconLogout className="h-5 w-5" /> Exit admin
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-ink-100 sticky top-0 z-10">
          <div className="px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
            <div>
              <h1 className="font-serif text-2xl font-semibold text-ink-900 capitalize">{tab}</h1>
              <p className="text-xs text-ink-500">Administering PujaConnect platform</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative h-9 w-9 rounded-lg border border-ink-200 flex items-center justify-center hover:bg-ink-50">
                <IconBell className="h-4 w-4" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-vermillion-500" />
              </button>
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-saffron-400 to-vermillion-500 text-white font-semibold flex items-center justify-center text-sm">
                A
              </div>
            </div>
          </div>
          {/* Mobile tabs */}
          <div className="lg:hidden flex gap-1 px-3 pb-3 overflow-x-auto no-scrollbar">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`shrink-0 text-xs font-medium px-3 py-1.5 rounded-full ${
                  tab === item.id ? 'bg-ink-900 text-white' : 'bg-ink-100 text-ink-700'
                }`}
              >
                {item.label}
                {item.badge ? ` (${item.badge})` : ''}
              </button>
            ))}
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
          {tab === 'overview' && <Overview pendingCount={pendingCount} />}
          {tab === 'pandits' && <PanditManagement pandits={pandits} onApprove={approvePandit} onReject={rejectPandit} />}
          {tab === 'bookings' && <BookingsTab />}
          {tab === 'rituals' && <RitualsTab rituals={rituals} />}
          {tab === 'users' && <UsersTab />}
        </div>
      </main>
    </div>
  );
}

function Overview({ pendingCount }: { pendingCount: number }) {
  const stats = [
    { l: 'Total Pandits', v: '12,847', ch: '+124 this week', color: 'text-emerald-600' },
    { l: 'Active Users', v: '50,234', ch: '+8.2% MoM', color: 'text-emerald-600' },
    { l: 'Bookings Today', v: '342', ch: '+12% vs yesterday', color: 'text-emerald-600' },
    { l: 'Revenue (MTD)', v: '₹18.4L', ch: '+24% vs last month', color: 'text-emerald-600' },
  ];
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.l} className="divine-card rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-ink-500">{s.l}</p>
            <p className="mt-1 font-serif text-3xl font-semibold text-ink-900">{s.v}</p>
            <p className={`text-xs mt-1 ${s.color}`}>{s.ch}</p>
          </div>
        ))}
      </div>

      {pendingCount > 0 && (
        <div className="rounded-2xl bg-gradient-to-r from-amber-50 to-saffron-50 border border-amber-200 p-5 flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <IconBell className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h3 className="font-serif text-lg font-semibold text-ink-900">{pendingCount} Pandit{pendingCount > 1 ? 's' : ''} awaiting verification</h3>
            <p className="text-sm text-ink-600">Review their documents and approve to make them visible on the platform.</p>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="divine-card rounded-2xl p-6">
          <h3 className="font-serif text-xl font-semibold text-ink-900">Booking trends</h3>
          <div className="mt-5 h-48 flex items-end gap-2">
            {[42, 58, 71, 55, 82, 95, 73, 88, 102, 91, 78, 95].map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-saffron-500 to-saffron-300"
                  style={{ height: `${v * 1.4}px` }}
                />
                <span className="text-[10px] text-ink-500">{['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][i]}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-ink-500 text-center mt-3">Monthly bookings — last 12 months</p>
        </div>

        <div className="divine-card rounded-2xl p-6">
          <h3 className="font-serif text-xl font-semibold text-ink-900">Top rituals this month</h3>
          <div className="mt-4 space-y-3">
            {[
              { n: 'Satyanarayan Katha', c: 412, p: 32 },
              { n: 'Griha Pravesh', c: 287, p: 22 },
              { n: 'Naamkaran', c: 198, p: 15 },
              { n: 'Havan', c: 165, p: 13 },
              { n: 'Navagraha Shanti', c: 142, p: 11 },
            ].map((r) => (
              <div key={r.n}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-ink-800">{r.n}</span>
                  <span className="text-ink-500">{r.c} bookings</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-ink-100 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-saffron-500 to-vermillion-500" style={{ width: `${r.p * 3}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PanditManagement({ pandits, onApprove, onReject }: { pandits: any[]; onApprove: (id: string) => void; onReject: (id: string) => void }) {
  return (
    <div className="divine-card rounded-2xl overflow-hidden">
      <div className="p-5 border-b border-ink-100 flex items-center justify-between">
        <div>
          <h2 className="font-serif text-xl font-semibold text-ink-900">All Pandits</h2>
          <p className="text-xs text-ink-500">{pandits.length} registered · {pandits.filter((p) => p.status === 'pending').length} pending</p>
        </div>
        <button className="btn-ghost text-sm inline-flex items-center gap-1.5">
          <IconPlus className="h-4 w-4" /> Add Pandit
        </button>
      </div>
      <div className="divide-y divide-ink-100">
        {pandits.map((p) => (
          <div key={p.id} className="p-5 flex flex-wrap items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-saffron-200 to-saffron-100 flex items-center justify-center text-2xl shrink-0">
              {p.image}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-ink-900">{p.name}</h4>
              <p className="text-xs text-ink-500 flex items-center gap-3 flex-wrap">
                <span className="inline-flex items-center gap-1"><IconLocation className="h-3 w-3" /> {p.city}</span>
                <span>{p.experience} yrs exp</span>
                <span className="inline-flex items-center gap-1"><IconStar className="h-3 w-3 text-gold-500 fill-gold-500" /> {p.rating}</span>
              </p>
            </div>
            <div>
              {p.status === 'approved' ? (
                <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1">
                  <IconCheck className="h-3 w-3" strokeWidth={3} /> Approved
                </span>
              ) : (
                <div className="flex gap-2">
                  <button onClick={() => onApprove(p.id)} className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 inline-flex items-center gap-1">
                    <IconCheck className="h-3.5 w-3.5" strokeWidth={3} /> Approve
                  </button>
                  <button onClick={() => onReject(p.id)} className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-ink-200 hover:bg-ink-50 inline-flex items-center gap-1">
                    <IconClose className="h-3.5 w-3.5" /> Reject
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BookingsTab() {
  const bookings = [
    { id: 'BK001', user: 'Anita Sharma', pandit: 'Pt. Raghunath Sharma', ritual: 'Satyanarayan Katha', date: '18 Mar 2026', status: 'Confirmed', amt: '₹5,100' },
    { id: 'BK002', user: 'Rajesh Kumar', pandit: 'Pt. Govind Mishra', ritual: 'Griha Pravesh', date: '02 Apr 2026', status: 'Pending', amt: '₹7,500' },
    { id: 'BK003', user: 'Priya Mehta', pandit: 'Pt. Hari Om Dubey', ritual: 'Naamkaran', date: '10 Feb 2026', status: 'Completed', amt: '₹4,100' },
    { id: 'BK004', user: 'Vikram Singh', pandit: 'Pt. Srinivasa Iyengar', ritual: 'Rudra Havan', date: '15 Mar 2026', status: 'Confirmed', amt: '₹12,500' },
    { id: 'BK005', user: 'Kavita Reddy', pandit: 'Acharya Balamurugan', ritual: 'Durga Puja', date: '22 Mar 2026', status: 'Pending', amt: '₹6,800' },
  ];
  return (
    <div className="divine-card rounded-2xl overflow-hidden">
      <div className="p-5 border-b border-ink-100">
        <h2 className="font-serif text-xl font-semibold text-ink-900">All Bookings</h2>
        <p className="text-xs text-ink-500">Monitor and manage all platform bookings</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-ink-50 text-ink-500 uppercase text-[10px] tracking-wider">
            <tr>
              <th className="text-left px-5 py-3">ID</th>
              <th className="text-left px-5 py-3">User</th>
              <th className="text-left px-5 py-3">Pandit</th>
              <th className="text-left px-5 py-3">Ritual</th>
              <th className="text-left px-5 py-3">Date</th>
              <th className="text-left px-5 py-3">Amount</th>
              <th className="text-left px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {bookings.map((b) => (
              <tr key={b.id} className="hover:bg-ink-50/50">
                <td className="px-5 py-3 font-mono text-xs text-ink-500">{b.id}</td>
                <td className="px-5 py-3 font-medium text-ink-900">{b.user}</td>
                <td className="px-5 py-3 text-ink-600">{b.pandit}</td>
                <td className="px-5 py-3 text-ink-600">{b.ritual}</td>
                <td className="px-5 py-3 text-ink-600">{b.date}</td>
                <td className="px-5 py-3 font-semibold text-ink-900">{b.amt}</td>
                <td className="px-5 py-3">
                  <span className={`text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    b.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-700' :
                    b.status === 'Pending' ? 'bg-amber-50 text-amber-700' :
                    'bg-blue-50 text-blue-700'
                  }`}>
                    {b.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RitualsTab({ rituals }: { rituals: any[] }) {
  return (
    <div className="divine-card rounded-2xl overflow-hidden">
      <div className="p-5 border-b border-ink-100 flex items-center justify-between">
        <div>
          <h2 className="font-serif text-xl font-semibold text-ink-900">Ritual Catalog</h2>
          <p className="text-xs text-ink-500">{rituals.length} rituals configured</p>
        </div>
        <button className="btn-ghost text-sm inline-flex items-center gap-1.5">
          <IconPlus className="h-4 w-4" /> Add ritual
        </button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ink-100">
        {rituals.map((r) => (
          <div key={r.id} className="bg-white p-4 flex items-center gap-3">
            <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${r.accent} flex items-center justify-center text-2xl shrink-0`}>
              {r.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-ink-900 text-sm truncate">{r.name}</h4>
              <p className="text-xs text-ink-500">{r.category} · ₹{r.priceRange[0]}+</p>
            </div>
            <div className="flex gap-1">
              <button className="h-7 w-7 rounded-md hover:bg-ink-100 flex items-center justify-center">
                <IconEdit className="h-3.5 w-3.5 text-ink-500" />
              </button>
              <button className="h-7 w-7 rounded-md hover:bg-ink-100 flex items-center justify-center">
                <IconTrash className="h-3.5 w-3.5 text-ink-500" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function UsersTab() {
  const users = [
    { n: 'Anita Sharma', e: 'anita.sharma@gmail.com', c: 'New Delhi', b: 4, j: 'Mar 2024' },
    { n: 'Rajesh Kumar', e: 'rajesh.k@yahoo.com', c: 'Noida', b: 2, j: 'Jul 2024' },
    { n: 'Priya Mehta', e: 'priya.m@gmail.com', c: 'Gurgaon', b: 6, j: 'Jan 2024' },
    { n: 'Vikram Singh', e: 'vikram.s@gmail.com', c: 'Mumbai', b: 1, j: 'Dec 2024' },
    { n: 'Kavita Reddy', e: 'kavita.r@gmail.com', c: 'Hyderabad', b: 3, j: 'Sep 2024' },
  ];
  return (
    <div className="divine-card rounded-2xl overflow-hidden">
      <div className="p-5 border-b border-ink-100">
        <h2 className="font-serif text-xl font-semibold text-ink-900">Registered Users</h2>
        <p className="text-xs text-ink-500">{users.length} active devotees</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-ink-50 text-ink-500 uppercase text-[10px] tracking-wider">
            <tr>
              <th className="text-left px-5 py-3">User</th>
              <th className="text-left px-5 py-3">Email</th>
              <th className="text-left px-5 py-3">City</th>
              <th className="text-left px-5 py-3">Bookings</th>
              <th className="text-left px-5 py-3">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {users.map((u) => (
              <tr key={u.e} className="hover:bg-ink-50/50">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-saffron-300 to-vermillion-300 text-white text-xs font-semibold flex items-center justify-center">
                      {u.n[0]}
                    </div>
                    <span className="font-medium text-ink-900">{u.n}</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-ink-600">{u.e}</td>
                <td className="px-5 py-3 text-ink-600">{u.c}</td>
                <td className="px-5 py-3 text-ink-900 font-semibold">{u.b}</td>
                <td className="px-5 py-3 text-ink-500 text-xs">{u.j}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
