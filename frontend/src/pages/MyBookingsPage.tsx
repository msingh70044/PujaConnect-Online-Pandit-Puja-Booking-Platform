import type { Booking } from '../data/types';
import { IconCalendar, IconClock, IconLocation, IconCheck, IconPhone, IconMessage, IconStar } from '../components/Icons';
import type { Page, NavParams } from '../types';

interface MyBookingsPageProps {
  bookings: Booking[];
  onNavigate: (page: Page, params?: NavParams) => void;
}

const statusStyles: Record<Booking['status'], string> = {
  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
  Confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Completed: 'bg-blue-50 text-blue-700 border-blue-200',
  Cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
};

export function MyBookingsPage({ bookings, onNavigate }: MyBookingsPageProps) {
  const upcoming = bookings.filter((b) => b.status === 'Pending' || b.status === 'Confirmed');
  const past = bookings.filter((b) => b.status === 'Completed' || b.status === 'Cancelled');

  return (
    <div className="min-h-screen bg-ink-50 py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron-700">Your Bookings</p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-ink-900">My Pujas</h1>
            <p className="mt-2 text-ink-600">Track your upcoming ceremonies and past bookings.</p>
          </div>
          <button onClick={() => onNavigate('browse')} className="btn-primary inline-flex items-center gap-2">
            Book new puja
          </button>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-3 gap-3 sm:gap-5 mb-10">
          <div className="divine-card rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-ink-500">Total</p>
            <p className="mt-1 font-serif text-3xl font-semibold text-ink-900">{bookings.length}</p>
          </div>
          <div className="divine-card rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-ink-500">Upcoming</p>
            <p className="mt-1 font-serif text-3xl font-semibold text-emerald-600">{upcoming.length}</p>
          </div>
          <div className="divine-card rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-ink-500">Completed</p>
            <p className="mt-1 font-serif text-3xl font-semibold text-blue-600">{past.filter((b) => b.status === 'Completed').length}</p>
          </div>
        </div>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-ink-900">Upcoming pujas</h2>
          {upcoming.length === 0 ? (
            <div className="divine-card rounded-2xl p-10 text-center">
              <div className="text-5xl mb-3">🪷</div>
              <h3 className="font-serif text-2xl font-semibold text-ink-900">No upcoming pujas</h3>
              <p className="mt-2 text-ink-600">Ready to book your next ceremony?</p>
              <button onClick={() => onNavigate('browse')} className="mt-4 btn-primary">Browse rituals</button>
            </div>
          ) : (
            upcoming.map((b) => <BookingCard key={b.id} booking={b} />)
          )}
        </section>

        {past.length > 0 && (
          <section className="space-y-4 mt-12">
            <h2 className="font-serif text-2xl font-semibold text-ink-900">Past pujas</h2>
            {past.map((b) => <BookingCard key={b.id} booking={b} />)}
          </section>
        )}
      </div>
    </div>
  );
}

function BookingCard({ booking }: { booking: Booking }) {
  return (
    <div className="divine-card rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-[11px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full border ${statusStyles[booking.status]}`}>
              {booking.status}
            </span>
            <span className="text-xs text-ink-500">ID: {booking.id}</span>
          </div>
          <h3 className="font-serif text-2xl font-semibold text-ink-900">{booking.ritualName}</h3>
          <p className="text-sm text-ink-600">with {booking.panditName}</p>
        </div>
        <div className="text-right">
          <div className="font-serif text-2xl font-semibold text-ink-900">₹{booking.price.toLocaleString('en-IN')}</div>
          <div className="text-xs text-ink-500">{booking.location}</div>
        </div>
      </div>

      <div className="mt-4 grid sm:grid-cols-3 gap-3 text-sm">
        <div className="flex items-center gap-2 text-ink-700">
          <IconCalendar className="h-4 w-4 text-saffron-600" />
          {booking.date}
        </div>
        <div className="flex items-center gap-2 text-ink-700">
          <IconClock className="h-4 w-4 text-saffron-600" />
          {booking.time}
        </div>
        <div className="flex items-center gap-2 text-ink-700">
          <IconLocation className="h-4 w-4 text-saffron-600" />
          <span className="truncate">{booking.address}</span>
        </div>
      </div>

      {booking.notes && (
        <div className="mt-3 p-3 rounded-lg bg-saffron-50 text-sm text-ink-700 border border-saffron-100">
          <span className="font-medium text-saffron-800">Note: </span>{booking.notes}
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-ink-100 flex flex-wrap items-center gap-2">
        {booking.status === 'Completed' ? (
          <button className="btn-ghost text-sm inline-flex items-center gap-1.5">
            <IconStar className="h-4 w-4 text-gold-500" /> Rate & review
          </button>
        ) : booking.status === 'Pending' ? (
          <span className="text-xs text-amber-700 inline-flex items-center gap-1.5">
            <IconClock className="h-4 w-4" /> Awaiting Pandit confirmation
          </span>
        ) : (
          <span className="text-xs text-emerald-700 inline-flex items-center gap-1.5">
            <IconCheck className="h-4 w-4" /> Confirmed by Pandit
          </span>
        )}
        <div className="ml-auto flex gap-2">
          <button className="btn-ghost text-sm inline-flex items-center gap-1.5">
            <IconMessage className="h-4 w-4" /> Message
          </button>
          <button className="btn-ghost text-sm inline-flex items-center gap-1.5">
            <IconPhone className="h-4 w-4" /> Call
          </button>
        </div>
      </div>
    </div>
  );
}
