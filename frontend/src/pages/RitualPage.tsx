import { useState } from 'react';
import { rituals, pandits } from '../data/seed';
import { IconClock, IconLocation, IconCheck, IconArrow, IconShield, IconLeaf, IconStar, IconSparkle } from '../components/Icons';
import type { Page, NavParams } from '../types';

interface RitualPageProps {
  ritualId: string;
  onNavigate: (page: Page, params?: NavParams) => void;
}

export function RitualPage({ ritualId, onNavigate }: RitualPageProps) {
  const ritual = rituals.find((r) => r.id === ritualId);
  const [selectedLocation, setSelectedLocation] = useState(ritual?.locationType[0] || 'Home');

  if (!ritual) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="text-center">
          <div className="text-5xl mb-3">🪷</div>
          <h2 className="font-serif text-3xl text-ink-900">Ritual not found</h2>
          <button onClick={() => onNavigate('home')} className="mt-4 btn-primary">Back to home</button>
        </div>
      </div>
    );
  }

  const relatedPandits = pandits.filter((p) => p.rituals.includes(ritual.id));

  return (
    <div className="min-h-screen bg-ink-50">
      {/* Hero */}
      <section className={`relative bg-gradient-to-br ${ritual.accent} overflow-hidden text-white`}>
        <div className="absolute inset-0 opacity-20">
          <svg className="absolute -top-32 -right-32 w-[600px] h-[600px]" viewBox="0 0 200 200" fill="none" stroke="white" strokeWidth="0.4">
            <circle cx="100" cy="100" r="90" />
            <circle cx="100" cy="100" r="70" />
            <circle cx="100" cy="100" r="50" />
            {Array.from({ length: 12 }).map((_, i) => (
              <line key={i} x1="100" y1="10" x2="100" y2="190" transform={`rotate(${i * 30} 100 100)`} />
            ))}
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <button
            onClick={() => onNavigate('browse')}
            className="inline-flex items-center gap-1 text-sm text-white/80 hover:text-white mb-4"
          >
            ← Back to rituals
          </button>
          <div className="flex flex-col lg:flex-row items-start lg:items-end gap-8 justify-between">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-medium">
                {ritual.category} · {ritual.deity}
              </div>
              <h1 className="font-serif text-5xl sm:text-6xl font-semibold leading-tight">
                {ritual.name}
              </h1>
              <p className="text-2xl font-hindi opacity-90">{ritual.hindiName}</p>
              <p className="text-lg text-white/90 leading-relaxed">{ritual.description}</p>
            </div>
            <div className="text-8xl drop-shadow-2xl float-anim">{ritual.emoji}</div>
          </div>
        </div>
      </section>

      {/* Quick facts */}
      <section className="bg-white border-b border-ink-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-ink-500">Duration</div>
            <div className="mt-1 font-serif text-xl font-semibold text-ink-900 flex items-center gap-2">
              <IconClock className="h-5 w-5 text-saffron-600" /> {ritual.duration}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-ink-500">Price Range</div>
            <div className="mt-1 font-serif text-xl font-semibold text-ink-900">
              ₹{ritual.priceRange[0].toLocaleString('en-IN')} – ₹{ritual.priceRange[1].toLocaleString('en-IN')}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-ink-500">Location</div>
            <div className="mt-1 font-serif text-xl font-semibold text-ink-900 flex items-center gap-2">
              <IconLocation className="h-5 w-5 text-saffron-600" /> {ritual.locationType.join(' · ')}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-ink-500">Deity</div>
            <div className="mt-1 font-serif text-xl font-semibold text-ink-900">{ritual.deity}</div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Benefits */}
          <div className="divine-card rounded-2xl p-7">
            <h2 className="font-serif text-3xl font-semibold text-ink-900">Benefits of this ritual</h2>
            <p className="mt-2 text-ink-600">Performed with proper Vedic mantras and authentic samagri, this puja bestows:</p>
            <div className="mt-5 grid sm:grid-cols-2 gap-3">
              {ritual.benefits.map((b) => (
                <div key={b} className="flex items-start gap-2.5 p-3 rounded-xl bg-saffron-50/60">
                  <div className="shrink-0 h-6 w-6 rounded-full bg-saffron-500 text-white flex items-center justify-center mt-0.5">
                    <IconCheck className="h-3.5 w-3.5" strokeWidth={3} />
                  </div>
                  <span className="text-ink-800 font-medium">{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Materials */}
          <div className="divine-card rounded-2xl p-7">
            <div className="flex items-center gap-2">
              <IconLeaf className="h-5 w-5 text-emerald-700" />
              <h2 className="font-serif text-3xl font-semibold text-ink-900">Required Samagri (Materials)</h2>
            </div>
            <p className="mt-2 text-ink-600">Our Pandits arrive with all necessary materials. You can also arrange them yourself for an authentic touch.</p>
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {ritual.materials.map((m) => (
                <div key={m} className="px-3 py-2.5 rounded-lg border border-ink-200 bg-ink-50/40 text-sm text-ink-800">
                  {m}
                </div>
              ))}
            </div>
          </div>

          {/* Process */}
          <div className="divine-card rounded-2xl p-7">
            <h2 className="font-serif text-3xl font-semibold text-ink-900">The Ritual Process</h2>
            <div className="mt-5 space-y-4">
              {[
                { n: 1, t: 'Sankalpa & Avahana', d: 'The Pandit takes a sacred vow and invokes the deity to be present at the yajna.' },
                { n: 2, t: 'Prana Pratishtha', d: 'The sacred items are infused with divine energy through specific mantras.' },
                { n: 3, t: 'Main Worship', d: 'The central ritual with offerings, mantras, and symbolic actions as per tradition.' },
                { n: 4, t: 'Prasad & Blessings', d: 'The sacred offerings are distributed, and the Pandit bestows blessings on the family.' },
              ].map((s) => (
                <div key={s.n} className="flex gap-4 p-4 rounded-xl border border-ink-100">
                  <div className="shrink-0 h-10 w-10 rounded-full bg-gradient-to-br from-saffron-500 to-vermillion-500 text-white font-semibold flex items-center justify-center">
                    {s.n}
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-semibold text-ink-900">{s.t}</h4>
                    <p className="text-sm text-ink-600 mt-0.5">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-5">
          <div className="divine-card rounded-2xl p-6 sticky top-24 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">Starting from</p>
              <div className="mt-1 font-serif text-4xl font-semibold text-ink-900">
                ₹{ritual.priceRange[0].toLocaleString('en-IN')}
              </div>
              <p className="text-xs text-ink-500 mt-1">Final price depends on Pandit & duration</p>
            </div>

            <div>
              <p className="text-sm font-medium text-ink-700 mb-2">Choose location</p>
              <div className="grid grid-cols-2 gap-2">
                {ritual.locationType.map((loc) => (
                  <button
                    key={loc}
                    onClick={() => setSelectedLocation(loc)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium border transition ${
                      selectedLocation === loc
                        ? 'bg-ink-900 text-white border-ink-900'
                        : 'bg-white text-ink-700 border-ink-200 hover:border-saffron-400'
                    }`}
                  >
                    {loc === 'Home' ? '🏠' : loc === 'Temple' ? '🛕' : '📱'} {loc}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => relatedPandits[0] && onNavigate('booking', { panditId: relatedPandits[0].id })}
              disabled={!relatedPandits.length}
              className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
            >
              Book this puja <IconArrow className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate('browse')}
              className="w-full btn-ghost text-sm"
            >
              Compare Pandits
            </button>

            <div className="pt-4 border-t border-ink-100 space-y-2.5 text-sm text-ink-600">
              <div className="flex items-center gap-2"><IconShield className="h-4 w-4 text-emerald-600" /> 100% verified Pandits</div>
              <div className="flex items-center gap-2"><IconSparkle className="h-4 w-4 text-saffron-600" /> Authentic samagri included</div>
              <div className="flex items-center gap-2"><IconCheck className="h-4 w-4 text-emerald-600" /> Free cancellation up to 24h</div>
            </div>
          </div>
        </aside>
      </div>

      {/* Pandits for this ritual */}
      {relatedPandits.length > 0 && (
        <section className="bg-white border-t border-ink-100 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink-900">Pandits for {ritual.name}</h2>
            <p className="mt-2 text-ink-600">{relatedPandits.length} verified Pandit{relatedPandits.length > 1 ? 's' : ''} specialize in this ritual</p>
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedPandits.map((p) => (
                <div key={p.id} className="divine-card rounded-2xl p-5">
                  <div className="flex items-start gap-3">
                    <div className="relative h-14 w-14 shrink-0 rounded-2xl bg-gradient-to-br from-saffron-200 to-saffron-100 flex items-center justify-center text-3xl border border-saffron-200">
                      {p.image}
                      {p.verified && (
                        <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-emerald-500 text-white flex items-center justify-center ring-2 ring-white">
                          <IconCheck className="h-3 w-3" strokeWidth={3} />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif text-lg font-semibold text-ink-900 truncate">{p.name}</h3>
                      <p className="text-xs text-ink-500">{p.city} · {p.experience} yrs</p>
                      <div className="mt-1 flex items-center gap-1 text-xs">
                        <IconStar className="h-3.5 w-3.5 text-gold-500 fill-gold-500" />
                        <span className="font-medium text-ink-700">{p.rating}</span>
                        <span className="text-ink-400">({p.reviewCount})</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between pt-4 border-t border-ink-100">
                    <span className="font-serif text-lg font-semibold text-ink-900">₹{p.basePrice.toLocaleString('en-IN')}</span>
                    <button
                      onClick={() => onNavigate('booking', { panditId: p.id })}
                      className="btn-primary text-sm px-3.5 py-1.5"
                    >
                      Book
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
