import { useState } from 'react';
import { rituals, pandits } from '../data/seed';
import { IconCalendar, IconClock, IconLocation, IconCheck, IconArrow, IconShield, IconSparkle, IconUser } from '../components/Icons';
import type { Page, NavParams } from '../types';
import type { Booking } from '../data/types';

interface BookingPageProps {
  panditId?: string;
  onNavigate: (page: Page, params?: NavParams) => void;
  onCreateBooking: (booking: Booking) => void;
}

const timeSlots = ['07:00 AM', '09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM', '06:00 PM'];

export function BookingPage({ panditId, onNavigate, onCreateBooking }: BookingPageProps) {
  const [step, setStep] = useState(1);
  const [selectedPanditId, setSelectedPanditId] = useState(panditId || pandits[0].id);
  const [selectedRitual, setSelectedRitual] = useState(rituals[0].id);
  const [date, setDate] = useState('');
  const [time, setTime] = useState(timeSlots[1]);
  const [locationType, setLocationType] = useState<'Home' | 'Temple'>('Home');
  const [address, setAddress] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState<Booking | null>(null);

  const pandit = pandits.find((p) => p.id === selectedPanditId)!;
  const ritual = rituals.find((r) => r.id === selectedRitual)!;

  const handleConfirm = () => {
    const booking: Booking = {
      id: 'BK' + Math.floor(1000 + Math.random() * 9000).toString(),
      panditId: pandit.id,
      panditName: pandit.name,
      ritualId: ritual.id,
      ritualName: ritual.name,
      date: date || '2026-03-20',
      time,
      location: locationType,
      status: 'Pending',
      price: pandit.basePrice,
      address: address || 'To be confirmed via call',
      notes,
    };
    onCreateBooking(booking);
    setConfirmed(booking);
    setStep(4);
  };

  if (confirmed) {
    return (
      <div className="min-h-screen mandala-bg py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="divine-card rounded-3xl p-10 text-center space-y-6">
            <div className="mx-auto h-20 w-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center glow-anim">
              <IconCheck className="h-10 w-10" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-ink-900">Booking confirmed!</h1>
              <p className="mt-2 text-ink-600">Your booking request has been sent to {confirmed.panditName}.</p>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-saffron-50 to-vermillion-50 p-6 text-left space-y-3 border border-saffron-200">
              <div className="flex items-center justify-between pb-3 border-b border-saffron-200">
                <span className="text-xs uppercase tracking-wider text-saffron-700 font-semibold">Booking ID</span>
                <span className="font-serif text-xl font-semibold text-ink-900">{confirmed.id}</span>
              </div>
              <Detail label="Ritual" value={confirmed.ritualName} emoji={ritual.emoji} />
              <Detail label="Pandit" value={confirmed.panditName} />
              <Detail label="Date & Time" value={`${confirmed.date} · ${confirmed.time}`} />
              <Detail label="Location" value={confirmed.location} />
              <Detail label="Total" value={`₹${confirmed.price.toLocaleString('en-IN')}`} />
            </div>

            <div className="space-y-2 text-sm text-ink-600">
              <p className="flex items-center justify-center gap-2">
                <IconSparkle className="h-4 w-4 text-saffron-600" />
                Confirmation SMS sent to your number
              </p>
              <p className="text-xs text-ink-500">
                The Pandit will confirm within 30 minutes. You'll receive a call from our team.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <button onClick={() => onNavigate('my-bookings')} className="btn-primary flex-1">View all bookings</button>
              <button onClick={() => onNavigate('home')} className="btn-ghost flex-1">Back to home</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink-50 py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <button onClick={() => onNavigate('browse')} className="text-sm text-ink-600 hover:text-ink-900 mb-4">← Back</button>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-ink-900">Book your puja</h1>
        <p className="mt-2 text-ink-600">Complete these steps to confirm your sacred ceremony.</p>

        {/* Stepper */}
        <div className="mt-8 flex items-center justify-between">
          {['Ritual & Pandit', 'Date & Time', 'Your details', 'Confirm'].map((label, i) => {
            const n = i + 1;
            const active = step === n;
            const done = step > n;
            return (
              <div key={label} className="flex-1 flex items-center">
                <div className="flex flex-col items-center text-center">
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center font-semibold text-sm transition ${
                    done ? 'bg-emerald-500 text-white' : active ? 'bg-gradient-to-br from-saffron-500 to-vermillion-500 text-white shadow-lg' : 'bg-ink-200 text-ink-500'
                  }`}>
                    {done ? <IconCheck className="h-5 w-5" strokeWidth={3} /> : n}
                  </div>
                  <span className={`mt-2 text-xs font-medium hidden sm:block ${active || done ? 'text-ink-900' : 'text-ink-500'}`}>
                    {label}
                  </span>
                </div>
                {i < 3 && <div className={`flex-1 h-0.5 mx-2 ${done ? 'bg-emerald-500' : 'bg-ink-200'}`} />}
              </div>
            );
          })}
        </div>

        <div className="mt-8 grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="divine-card rounded-2xl p-6 sm:p-8 space-y-6">
              {step === 1 && (
                <>
                  <h2 className="font-serif text-2xl font-semibold text-ink-900">Choose ritual & Pandit</h2>

                  <div>
                    <label className="block text-sm font-semibold text-ink-800 mb-2">Ritual</label>
                    <select
                      value={selectedRitual}
                      onChange={(e) => setSelectedRitual(e.target.value)}
                      className="w-full rounded-lg border border-ink-200 bg-white px-4 py-3 text-ink-900"
                    >
                      {rituals.map((r) => <option key={r.id} value={r.id}>{r.emoji} {r.name} — from ₹{r.priceRange[0]}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-ink-800 mb-2">Pandit</label>
                    <div className="space-y-2">
                      {pandits.slice(0, 5).map((p) => (
                        <button
                          key={p.id}
                          onClick={() => setSelectedPanditId(p.id)}
                          className={`w-full text-left p-3 rounded-xl border-2 transition flex items-center gap-3 ${
                            selectedPanditId === p.id ? 'border-saffron-500 bg-saffron-50/50' : 'border-ink-200 hover:border-saffron-300'
                          }`}
                        >
                          <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-saffron-200 to-saffron-100 flex items-center justify-center text-2xl">
                            {p.image}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-ink-900">{p.name}</div>
                            <div className="text-xs text-ink-500">{p.specialization} · {p.city}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-serif text-lg font-semibold text-ink-900">₹{p.basePrice.toLocaleString('en-IN')}</div>
                            {selectedPanditId === p.id && <div className="text-xs text-saffron-700 font-medium">Selected</div>}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <h2 className="font-serif text-2xl font-semibold text-ink-900">Date, time & location</h2>

                  <div>
                    <label className="block text-sm font-semibold text-ink-800 mb-2">Preferred date</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      min="2026-03-01"
                      className="w-full rounded-lg border border-ink-200 bg-white px-4 py-3"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-ink-800 mb-2">Time slot</label>
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map((t) => (
                        <button
                          key={t}
                          onClick={() => setTime(t)}
                          className={`px-3 py-2.5 rounded-lg text-sm font-medium border transition ${
                            time === t ? 'bg-ink-900 text-white border-ink-900' : 'bg-white text-ink-700 border-ink-200 hover:border-saffron-400'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-ink-800 mb-2">Location type</label>
                    <div className="grid grid-cols-2 gap-2">
                      {(['Home', 'Temple'] as const).map((l) => (
                        <button
                          key={l}
                          onClick={() => setLocationType(l)}
                          className={`p-4 rounded-xl text-center border-2 transition ${
                            locationType === l ? 'border-saffron-500 bg-saffron-50/50' : 'border-ink-200 hover:border-saffron-300'
                          }`}
                        >
                          <div className="text-3xl mb-1">{l === 'Home' ? '🏠' : '🛕'}</div>
                          <div className="font-medium text-ink-900">{l}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-ink-800 mb-2">Address {locationType === 'Home' && <span className="text-ink-400 font-normal">(required for home visits)</span>}</label>
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      rows={3}
                      placeholder={locationType === 'Home' ? 'House no, street, locality…' : 'Temple name (or leave blank to be arranged)'}
                      className="w-full rounded-lg border border-ink-200 bg-white px-4 py-3 resize-none"
                    />
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h2 className="font-serif text-2xl font-semibold text-ink-900">Your details</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-ink-800 mb-2">Full name</label>
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-lg border border-ink-200 bg-white px-4 py-3"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-ink-800 mb-2">Phone</label>
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-lg border border-ink-200 bg-white px-4 py-3"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-ink-800 mb-2">Email</label>
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      type="email"
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-ink-200 bg-white px-4 py-3"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-ink-800 mb-2">Special instructions (optional)</label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                      placeholder="Any family traditions, dietary preferences, or specific requests…"
                      className="w-full rounded-lg border border-ink-200 bg-white px-4 py-3 resize-none"
                    />
                  </div>
                </>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-ink-100">
                {step > 1 ? (
                  <button onClick={() => setStep(step - 1)} className="btn-ghost">← Back</button>
                ) : <span />}
                {step < 3 ? (
                  <button onClick={() => setStep(step + 1)} className="btn-primary inline-flex items-center gap-2">
                    Next <IconArrow className="h-4 w-4" />
                  </button>
                ) : (
                  <button onClick={handleConfirm} className="btn-primary inline-flex items-center gap-2">
                    Confirm booking <IconCheck className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Summary */}
          <aside>
            <div className="divine-card rounded-2xl p-6 sticky top-24 space-y-4">
              <h3 className="font-serif text-xl font-semibold text-ink-900">Booking summary</h3>
              <div className="rounded-xl bg-gradient-to-br from-saffron-100 to-vermillion-100 p-4 text-center">
                <div className="text-5xl">{ritual.emoji}</div>
                <div className="mt-2 font-serif text-lg font-semibold text-ink-900">{ritual.name}</div>
                <div className="text-xs text-ink-600">{ritual.deity} · {ritual.duration}</div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2.5">
                  <IconUser className="h-4 w-4 text-ink-400" />
                  <div>
                    <div className="font-medium text-ink-900">{pandit.name}</div>
                    <div className="text-xs text-ink-500">{pandit.city}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <IconCalendar className="h-4 w-4 text-ink-400" />
                  <div className="text-ink-700">{date || 'Select date'}</div>
                </div>
                <div className="flex items-center gap-2.5">
                  <IconClock className="h-4 w-4 text-ink-400" />
                  <div className="text-ink-700">{time}</div>
                </div>
                <div className="flex items-center gap-2.5">
                  <IconLocation className="h-4 w-4 text-ink-400" />
                  <div className="text-ink-700">{locationType}</div>
                </div>
              </div>
              <div className="pt-4 border-t border-ink-100 space-y-1">
                <div className="flex justify-between text-sm text-ink-600">
                  <span>Pandit fee</span>
                  <span>₹{pandit.basePrice.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm text-ink-600">
                  <span>Samagri</span>
                  <span>Included</span>
                </div>
                <div className="flex justify-between text-sm text-ink-600">
                  <span>Service fee</span>
                  <span>₹0</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-ink-100">
                  <span className="font-semibold text-ink-900">Total</span>
                  <span className="font-serif text-2xl font-semibold text-ink-900">₹{pandit.basePrice.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <div className="space-y-2 text-xs text-ink-500 pt-2 border-t border-ink-100">
                <div className="flex items-center gap-1.5"><IconShield className="h-3.5 w-3.5 text-emerald-600" /> Free cancellation up to 24h before</div>
                <div className="flex items-center gap-1.5"><IconSparkle className="h-3.5 w-3.5 text-saffron-600" /> Pay after the puja is completed</div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value, emoji }: { label: string; value: string; emoji?: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-ink-600">{label}</span>
      <span className="font-semibold text-ink-900 inline-flex items-center gap-1.5">
        {emoji && <span>{emoji}</span>}
        {value}
      </span>
    </div>
  );
}
