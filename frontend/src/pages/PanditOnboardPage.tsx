import { useState } from 'react';
import { rituals } from '../data/seed';
import { IconCheck, IconArrow, IconShield, IconSparkle, IconUser } from '../components/Icons';
import type { Page } from '../types';

interface PanditOnboardPageProps {
  onNavigate: (page: Page) => void;
}

const steps = ['Personal info', 'Specializations', 'Pricing & availability', 'Verification'];

export function PanditOnboardPage({ onNavigate }: PanditOnboardPageProps) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', city: '', state: '', experience: '5', languages: [] as string[], rituals: [] as string[], bio: '', basePrice: '5000',
  });

  const toggleArr = (key: 'languages' | 'rituals', val: string) =>
    setForm((f) => ({ ...f, [key]: f[key].includes(val) ? f[key].filter((x) => x !== val) : [...f[key], val] }));

  if (submitted) {
    return (
      <div className="min-h-screen mandala-bg py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="divine-card rounded-3xl p-10 text-center space-y-6">
            <div className="mx-auto h-20 w-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center glow-anim">
              <IconCheck className="h-10 w-10" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-ink-900">Application received!</h1>
              <p className="mt-2 text-ink-600">Our team will verify your details within 48 hours.</p>
            </div>
            <div className="rounded-2xl bg-saffron-50 p-5 text-left space-y-2 border border-saffron-200 text-sm">
              <p className="text-ink-700"><span className="font-semibold">Next steps:</span></p>
              <ol className="space-y-1 text-ink-600 list-decimal pl-5">
                <li>Document verification (24-48 hrs)</li>
                <li>Background check with our trust team</li>
                <li>Welcome call to set up your profile</li>
                <li>Start receiving booking requests</li>
              </ol>
            </div>
            <button onClick={() => onNavigate('home')} className="btn-primary">Back to home</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink-50 py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <button onClick={() => onNavigate('home')} className="text-sm text-ink-600 hover:text-ink-900 mb-4">← Back to home</button>
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron-700">For Pandits</p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-ink-900">Join PujaConnect</h1>
          <p className="mt-2 text-ink-600">Share your sacred knowledge with families across India. Reach more devotees, manage bookings easily.</p>
        </div>

        {/* Stepper */}
        <div className="mb-8 flex items-center justify-between">
          {steps.map((label, i) => {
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
                  <span className={`mt-2 text-xs font-medium hidden sm:block ${active || done ? 'text-ink-900' : 'text-ink-500'}`}>{label}</span>
                </div>
                {i < 3 && <div className={`flex-1 h-0.5 mx-2 ${done ? 'bg-emerald-500' : 'bg-ink-200'}`} />}
              </div>
            );
          })}
        </div>

        <div className="divine-card rounded-2xl p-6 sm:p-8 space-y-6">
          {step === 1 && (
            <>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-10 w-10 rounded-xl bg-saffron-100 text-saffron-700 flex items-center justify-center">
                  <IconUser className="h-5 w-5" />
                </div>
                <h2 className="font-serif text-2xl font-semibold text-ink-900">Personal information</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-ink-800 mb-2">Full name</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Pandit / Acharya full name" className="w-full rounded-lg border border-ink-200 bg-white px-4 py-3" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-ink-800 mb-2">Years of experience</label>
                  <select value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} className="w-full rounded-lg border border-ink-200 bg-white px-4 py-3">
                    {['1', '5', '10', '15', '20', '25', '30+'].map((v) => <option key={v}>{v}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-ink-800 mb-2">City</label>
                  <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Your city" className="w-full rounded-lg border border-ink-200 bg-white px-4 py-3" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-ink-800 mb-2">State</label>
                  <input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} placeholder="Your state" className="w-full rounded-lg border border-ink-200 bg-white px-4 py-3" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-800 mb-2">Languages you speak</label>
                <div className="flex flex-wrap gap-2">
                  {['Hindi', 'English', 'Sanskrit', 'Tamil', 'Telugu', 'Marathi', 'Bengali', 'Punjabi', 'Braj', 'Gujarati'].map((l) => (
                    <button
                      key={l}
                      onClick={() => toggleArr('languages', l)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium border transition ${
                        form.languages.includes(l) ? 'bg-saffron-500 text-white border-saffron-500' : 'bg-white text-ink-700 border-ink-200 hover:border-saffron-400'
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-10 w-10 rounded-xl bg-saffron-100 text-saffron-700 flex items-center justify-center">
                  <IconSparkle className="h-5 w-5" />
                </div>
                <h2 className="font-serif text-2xl font-semibold text-ink-900">Your specializations</h2>
              </div>
              <p className="text-sm text-ink-600">Select all rituals you can perform with confidence and expertise.</p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {rituals.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => toggleArr('rituals', r.id)}
                    className={`text-left p-3 rounded-xl border-2 transition flex items-center gap-3 ${
                      form.rituals.includes(r.id) ? 'border-saffron-500 bg-saffron-50/50' : 'border-ink-200 hover:border-saffron-300'
                    }`}
                  >
                    <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${r.accent} flex items-center justify-center text-xl`}>
                      {r.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-ink-900 text-sm">{r.name}</div>
                      <div className="text-xs text-ink-500">{r.category} · {r.duration}</div>
                    </div>
                    {form.rituals.includes(r.id) && <IconCheck className="h-5 w-5 text-saffron-700" strokeWidth={3} />}
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-800 mb-2">Brief bio (visible on your profile)</label>
                <textarea
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  rows={4}
                  placeholder="Tell devotees about your lineage, training, and approach to rituals…"
                  className="w-full rounded-lg border border-ink-200 bg-white px-4 py-3 resize-none"
                />
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-10 w-10 rounded-xl bg-saffron-100 text-saffron-700 flex items-center justify-center">₹</div>
                <h2 className="font-serif text-2xl font-semibold text-ink-900">Pricing & availability</h2>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-800 mb-2">Base price (per puja)</label>
                <div className="flex items-center gap-3">
                  <input
                    type="range" min="2000" max="20000" step="500"
                    value={form.basePrice}
                    onChange={(e) => setForm({ ...form, basePrice: e.target.value })}
                    className="flex-1 accent-saffron-600"
                  />
                  <div className="font-serif text-2xl font-semibold text-ink-900 w-32 text-right">
                    ₹{Number(form.basePrice).toLocaleString('en-IN')}
                  </div>
                </div>
                <p className="text-xs text-ink-500 mt-1">You can set different prices for each ritual later.</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink-800 mb-2">Weekly availability</label>
                <div className="grid grid-cols-7 gap-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                    <button key={d} className="p-2 rounded-lg border border-ink-200 hover:border-saffron-400 hover:bg-saffron-50 text-sm font-medium">
                      {d}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-ink-500 mt-2">Click the days you're typically available for pujas.</p>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <div className="flex items-center gap-3 mb-2">
                <div className="h-10 w-10 rounded-xl bg-saffron-100 text-saffron-700 flex items-center justify-center">
                  <IconShield className="h-5 w-5" />
                </div>
                <h2 className="font-serif text-2xl font-semibold text-ink-900">Verification documents</h2>
              </div>
              <p className="text-sm text-ink-600">Upload these to complete your application. All documents are kept confidential.</p>
              <div className="space-y-3">
                {['Government ID (Aadhaar / PAN)', 'Vedic education certificates', 'Guru-parampara reference letter', 'Recent passport photo'].map((doc) => (
                  <div key={doc} className="p-4 rounded-xl border-2 border-dashed border-ink-200 hover:border-saffron-400 transition cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-ink-900 text-sm">{doc}</div>
                        <div className="text-xs text-ink-500">PDF, JPG or PNG · max 5MB</div>
                      </div>
                      <button className="btn-ghost text-sm">Upload</button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 rounded-xl bg-saffron-50 border border-saffron-200 flex gap-3">
                <IconShield className="h-5 w-5 text-saffron-700 shrink-0 mt-0.5" />
                <div className="text-sm text-ink-700">
                  <strong className="text-ink-900">Your data is safe.</strong> We use bank-grade encryption and never share your information with third parties.
                </div>
              </div>
            </>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-ink-100">
            {step > 1 ? (
              <button onClick={() => setStep(step - 1)} className="btn-ghost">← Back</button>
            ) : <span />}
            {step < 4 ? (
              <button onClick={() => setStep(step + 1)} className="btn-primary inline-flex items-center gap-2">
                Next <IconArrow className="h-4 w-4" />
              </button>
            ) : (
              <button onClick={() => setSubmitted(true)} className="btn-primary inline-flex items-center gap-2">
                Submit application <IconCheck className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
