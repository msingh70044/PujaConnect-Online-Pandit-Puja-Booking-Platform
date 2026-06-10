import { rituals, pandits } from '../data/seed';
import { IconLocation, IconStar, IconCheck, IconClock, IconArrow, IconShield, IconMessage, IconPhone, IconCalendar, IconCheckBadge } from '../components/Icons';
import type { Page, NavParams } from '../types';

interface PanditPageProps {
  panditId: string;
  onNavigate: (page: Page, params?: NavParams) => void;
}

export function PanditPage({ panditId, onNavigate }: PanditPageProps) {
  const pandit = pandits.find((p) => p.id === panditId);
  if (!pandit) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="text-center">
          <div className="text-5xl mb-3">🪷</div>
          <h2 className="font-serif text-3xl text-ink-900">Pandit not found</h2>
          <button onClick={() => onNavigate('browse')} className="mt-4 btn-primary">Browse Pandits</button>
        </div>
      </div>
    );
  }

  const supportedRituals = rituals.filter((r) => pandit.rituals.includes(r.id));

  return (
    <div className="min-h-screen bg-ink-50">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-saffron-100 via-saffron-50 to-vermillion-50" />
        <div className="absolute inset-0 opacity-30">
          <svg className="absolute top-0 right-0 w-[500px] h-[500px] text-saffron-300" viewBox="0 0 200 200" fill="currentColor">
            <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="0.5" />
            {Array.from({ length: 12 }).map((_, i) => (
              <line key={i} x1="100" y1="20" x2="100" y2="180" stroke="currentColor" strokeWidth="0.3" transform={`rotate(${i * 30} 100 100)`} />
            ))}
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <button onClick={() => onNavigate('browse')} className="text-sm text-ink-600 hover:text-ink-900 mb-4">← Back to Pandits</button>

          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 flex flex-col sm:flex-row gap-6">
              <div className="relative shrink-0 h-28 w-28 sm:h-32 sm:w-32 rounded-3xl bg-gradient-to-br from-saffron-200 to-vermillion-200 flex items-center justify-center text-6xl sm:text-7xl border-2 border-white shadow-xl">
                {pandit.image}
                {pandit.verified && (
                  <div className="absolute -bottom-2 -right-2 h-9 w-9 rounded-full bg-emerald-500 text-white flex items-center justify-center ring-4 ring-white shadow-md">
                    <IconCheckBadge className="h-5 w-5" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {pandit.verified && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <IconCheck className="h-3 w-3" strokeWidth={3} /> Verified Pandit
                    </span>
                  )}
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-saffron-100 text-saffron-800">
                    {pandit.specialization}
                  </span>
                </div>
                <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-ink-900 leading-tight">{pandit.name}</h1>
                {pandit.hindiName && <p className="mt-1 font-hindi text-lg text-ink-500">{pandit.hindiName}</p>}
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-600">
                  <span className="inline-flex items-center gap-1.5">
                    <IconLocation className="h-4 w-4 text-ink-400" />
                    {pandit.city}, {pandit.state}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-gold-700">
                    <IconStar className="h-4 w-4 fill-gold-500 text-gold-500" /> {pandit.rating} <span className="text-ink-500 font-normal">({pandit.reviewCount} reviews)</span>
                  </span>
                  <span>{pandit.experience} years experience</span>
                </div>
              </div>
            </div>

            <div className="divine-card rounded-2xl p-6 space-y-4">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-ink-500">Starting from</p>
                  <p className="font-serif text-4xl font-semibold text-ink-900">₹{pandit.basePrice.toLocaleString('en-IN')}</p>
                </div>
                <div className="text-right text-xs text-ink-500">
                  <p className="font-semibold text-ink-700">{pandit.completedPujas.toLocaleString('en-IN')}</p>
                  <p>pujas completed</p>
                </div>
              </div>
              <button
                onClick={() => onNavigate('booking', { panditId: pandit.id })}
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                <IconCalendar className="h-4 w-4" /> Book a puja
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button className="btn-ghost text-sm flex items-center justify-center gap-1.5">
                  <IconMessage className="h-4 w-4" /> Message
                </button>
                <button className="btn-ghost text-sm flex items-center justify-center gap-1.5">
                  <IconPhone className="h-4 w-4" /> Call
                </button>
              </div>
              <p className="text-xs text-ink-500 text-center pt-2 border-t border-ink-100 inline-flex items-center gap-1 justify-center w-full">
                <IconClock className="h-3.5 w-3.5" /> {pandit.responseTime}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* About */}
          <div className="divine-card rounded-2xl p-7">
            <h2 className="font-serif text-3xl font-semibold text-ink-900">About {pandit.name.split(' ').slice(-1)[0]} Ji</h2>
            <p className="mt-4 text-ink-700 leading-relaxed">{pandit.bio}</p>

            <div className="mt-6 grid sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-saffron-50">
                <div className="text-xs uppercase tracking-wider text-saffron-700 font-semibold">Experience</div>
                <div className="mt-1 font-serif text-2xl font-semibold text-ink-900">{pandit.experience} yrs</div>
              </div>
              <div className="p-4 rounded-xl bg-saffron-50">
                <div className="text-xs uppercase tracking-wider text-saffron-700 font-semibold">Languages</div>
                <div className="mt-1 font-serif text-lg font-semibold text-ink-900">{pandit.languages.length}</div>
                <div className="text-xs text-ink-600 mt-1">{pandit.languages.join(', ')}</div>
              </div>
              <div className="p-4 rounded-xl bg-saffron-50">
                <div className="text-xs uppercase tracking-wider text-saffron-700 font-semibold">Rituals</div>
                <div className="mt-1 font-serif text-2xl font-semibold text-ink-900">{pandit.rituals.length}</div>
              </div>
            </div>
          </div>

          {/* Specialization */}
          <div className="divine-card rounded-2xl p-7">
            <h2 className="font-serif text-3xl font-semibold text-ink-900">Specialization</h2>
            <p className="mt-2 text-ink-600">{pandit.specialization} with authentic Vedic chanting and traditional rituals.</p>
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {supportedRituals.map((r) => (
                <button
                  key={r.id}
                  onClick={() => onNavigate('ritual', { ritualId: r.id })}
                  className="text-left p-4 rounded-xl border border-ink-200 hover:border-saffron-400 hover:bg-saffron-50/40 transition flex items-center gap-3"
                >
                  <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${r.accent} flex items-center justify-center text-2xl shrink-0`}>
                    {r.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-serif text-lg font-semibold text-ink-900">{r.name}</h4>
                    <p className="text-xs text-ink-500">{r.duration} · From ₹{r.priceRange[0].toLocaleString('en-IN')}</p>
                  </div>
                  <IconArrow className="h-4 w-4 text-ink-400" />
                </button>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="divine-card rounded-2xl p-7">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-3xl font-semibold text-ink-900">Reviews from devotees</h2>
              <div className="flex items-center gap-1">
                <IconStar className="h-5 w-5 text-gold-500 fill-gold-500" />
                <span className="font-serif text-2xl font-semibold text-ink-900">{pandit.rating}</span>
                <span className="text-sm text-ink-500 ml-1">({pandit.reviewCount})</span>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { n: 'Anita Sharma', d: '15 May 2025', t: 'Pandit Ji was extremely knowledgeable and patient. He explained each step of the Satyanarayan Katha beautifully. Our entire family felt blessed.', r: 5 },
                { n: 'Rajesh Kumar', d: '28 Apr 2025', t: 'On time, well-prepared with samagri, and the chanting was divine. Highly recommend for any griha pravesh ceremony.', r: 5 },
                { n: 'Priya Mehta', d: '12 Mar 2025', t: 'Wonderful experience. The Pandit answered all our questions patiently and customized the puja for our needs. Will book again.', r: 4 },
              ].map((rev, i) => (
                <div key={i} className="p-5 rounded-xl border border-ink-100">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-saffron-300 to-vermillion-300 text-white font-semibold flex items-center justify-center">
                      {rev.n[0]}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-ink-900">{rev.n}</div>
                      <div className="text-xs text-ink-500">{rev.d}</div>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <IconStar key={j} className={`h-4 w-4 ${j < rev.r ? 'text-gold-500 fill-gold-500' : 'text-ink-200'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-ink-700 leading-relaxed">{rev.t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-5">
          <div className="divine-card rounded-2xl p-6">
            <h3 className="font-serif text-xl font-semibold text-ink-900">Availability</h3>
            <p className="mt-1 text-sm text-ink-500">Next available slots</p>
            <div className="mt-4 space-y-2">
              {pandit.availability.map((slot) => (
                <div key={slot} className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-emerald-50 text-emerald-800 text-sm font-medium">
                  <span className="flex items-center gap-2">
                    <IconCheck className="h-4 w-4" /> {slot}
                  </span>
                  <span className="text-xs">Available</span>
                </div>
              ))}
            </div>
          </div>

          <div className="divine-card rounded-2xl p-6">
            <h3 className="font-serif text-xl font-semibold text-ink-900">Languages spoken</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {pandit.languages.map((l) => (
                <span key={l} className="px-3 py-1.5 rounded-full bg-ink-100 text-ink-800 text-sm font-medium">{l}</span>
              ))}
            </div>
          </div>

          <div className="divine-card rounded-2xl p-6">
            <h3 className="font-serif text-xl font-semibold text-ink-900">Trust & safety</h3>
            <div className="mt-3 space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <IconShield className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                <div>
                  <div className="font-medium text-ink-900">Identity verified</div>
                  <p className="text-xs text-ink-500">Government ID and lineage documentation</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <IconShield className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                <div>
                  <div className="font-medium text-ink-900">Background checked</div>
                  <p className="text-xs text-ink-500">Trained at recognized Vedic institutions</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <IconShield className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                <div>
                  <div className="font-medium text-ink-900">24/7 support</div>
                  <p className="text-xs text-ink-500">Reach out anytime for help</p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
