import { useState, useMemo } from 'react';
import { rituals, pandits } from '../data/seed';
import { IconSearch, IconLocation, IconCalendar, IconShield, IconArrow, IconStar, IconCheckCircle, IconFlame, IconSparkle, IconCheck, IconLeaf, IconOm, IconClock } from '../components/Icons';
import type { Page, NavParams } from '../types';

interface HomePageProps {
  onNavigate: (page: Page, params?: NavParams) => void;
}

const categories = [
  { id: 'all', name: 'All Rituals', emoji: '🪔' },
  { id: 'Puja', name: 'Puja', emoji: '🪔' },
  { id: 'Havan', name: 'Havan', emoji: '🔥' },
  { id: 'Samskara', name: 'Samskaras', emoji: '🌸' },
  { id: 'Vastu', name: 'Vastu', emoji: '🏠' },
  { id: 'Festival', name: 'Festivals', emoji: '🎆' },
];

const cities = ['All Cities', 'Varanasi', 'Mathura', 'Chennai', 'Pune', 'Delhi', 'Madurai', 'Ujjain', 'Prayagraj'];

export function HomePage({ onNavigate }: HomePageProps) {
  const [category, setCategory] = useState('all');
  const [city, setCity] = useState('All Cities');
  const [query, setQuery] = useState('');

  const filteredRituals = useMemo(() => {
    return rituals.filter((r) => {
      const matchCat = category === 'all' || r.category === category;
      const matchQuery = !query || r.name.toLowerCase().includes(query.toLowerCase()) || r.deity.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [category, query]);

  const featuredPandits = pandits.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden mandala-bg">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
          <svg className="absolute -top-20 -right-20 w-[500px] h-[500px] text-saffron-700" viewBox="0 0 200 200" fill="currentColor">
            <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            {Array.from({ length: 16 }).map((_, i) => (
              <line key={i} x1="100" y1="20" x2="100" y2="180" stroke="currentColor" strokeWidth="0.3" transform={`rotate(${i * 22.5} 100 100)`} />
            ))}
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-saffron-300 bg-saffron-50 px-3.5 py-1.5 text-xs font-medium text-saffron-800">
                <IconSparkle className="h-3.5 w-3.5" />
                Trusted by 50,000+ families across India
              </div>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight text-ink-900">
                Book verified <span className="italic font-normal text-saffron-700">Pandits</span><br />
                for sacred rituals.
              </h1>
              <p className="text-lg text-ink-600 max-w-xl leading-relaxed">
                From Satyanarayan Katha to Griha Pravesh, discover, compare, and book authentic
                Vedic priests — transparent pricing, verified profiles, at your doorstep or temple.
              </p>

              <div className="divine-card rounded-2xl p-2 sm:p-2.5 shadow-xl shadow-ink-900/5">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="flex-1 flex items-center gap-2.5 px-3 py-2.5">
                    <IconSearch className="h-5 w-5 text-ink-400 shrink-0" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search ritual, deity, or occasion…"
                      className="w-full bg-transparent outline-none text-ink-900 placeholder-ink-400"
                    />
                  </div>
                  <div className="hidden sm:flex items-center gap-2 px-3 py-2.5 border-l border-ink-100">
                    <IconLocation className="h-5 w-5 text-ink-400" />
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="bg-transparent outline-none text-ink-900 pr-2"
                    >
                      {cities.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <button
                    onClick={() => onNavigate('browse')}
                    className="btn-primary flex items-center justify-center gap-2 px-6"
                  >
                    Search
                    <IconArrow className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-600">
                <div className="flex items-center gap-1.5"><IconCheckCircle className="h-4 w-4 text-emerald-600" /> 100% Verified Pandits</div>
                <div className="flex items-center gap-1.5"><IconCheckCircle className="h-4 w-4 text-emerald-600" /> Transparent Pricing</div>
                <div className="flex items-center gap-1.5"><IconCheckCircle className="h-4 w-4 text-emerald-600" /> No Hidden Charges</div>
              </div>
            </div>

            {/* Right card - stats + visual */}
            <div className="relative">
              <div className="absolute -top-6 -left-6 h-24 w-24 rounded-full bg-saffron-200 blur-2xl opacity-60" />
              <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-vermillion-200 blur-2xl opacity-60" />

              <div className="relative grid grid-cols-2 gap-4">
                <div className="divine-card rounded-2xl p-6 space-y-2 col-span-2">
                  <div className="flex items-center gap-3">
                    <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-saffron-500 to-vermillion-500 flex items-center justify-center text-2xl shadow-lg">
                      <IconOm className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <div className="font-serif text-2xl font-semibold text-ink-900">12,800+</div>
                      <div className="text-sm text-ink-500">Verified Pandits</div>
                    </div>
                  </div>
                  <div className="pt-3 grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-xl bg-saffron-50/60 p-3">
                      <div className="font-serif text-xl font-semibold text-ink-900">2,400+</div>
                      <div className="text-[11px] text-ink-500 uppercase tracking-wider">Daily Pujas</div>
                    </div>
                    <div className="rounded-xl bg-saffron-50/60 p-3">
                      <div className="font-serif text-xl font-semibold text-ink-900">4.9★</div>
                      <div className="text-[11px] text-ink-500 uppercase tracking-wider">Avg Rating</div>
                    </div>
                    <div className="rounded-xl bg-saffron-50/60 p-3">
                      <div className="font-serif text-xl font-semibold text-ink-900">120+</div>
                      <div className="text-[11px] text-ink-500 uppercase tracking-wider">Cities</div>
                    </div>
                  </div>
                </div>

                <div className="divine-card rounded-2xl p-5 space-y-3">
                  <div className="h-10 w-10 rounded-xl bg-saffron-100 flex items-center justify-center">
                    <IconShield className="h-5 w-5 text-saffron-700" />
                  </div>
                  <div className="font-serif text-lg font-semibold text-ink-900">Verified Profiles</div>
                  <p className="text-xs text-ink-500 leading-relaxed">Every Pandit is identity-checked with lineage and training records.</p>
                </div>

                <div className="divine-card rounded-2xl p-5 space-y-3">
                  <div className="h-10 w-10 rounded-xl bg-vermillion-100 flex items-center justify-center">
                    <IconLeaf className="h-5 w-5 text-vermillion-700" />
                  </div>
                  <div className="font-serif text-lg font-semibold text-ink-900">Pure Samagri</div>
                  <p className="text-xs text-ink-500 leading-relaxed">Option to arrange authentic puja materials from trusted sources.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 lg:py-20 bg-white border-y border-ink-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron-700">Simple · Sacred · Seamless</p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-ink-900">How PujaConnect works</h2>
            <p className="mt-4 text-ink-600">A respectful, dignified way to book trusted Pandits in three simple steps.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: '01', icon: <IconSearch className="h-6 w-6" />, title: 'Discover rituals', desc: 'Browse our sacred catalog of pujas, havan, and samskaras with transparent pricing and material lists.' },
              { n: '02', icon: <IconShield className="h-6 w-6" />, title: 'Choose your Pandit', desc: 'Compare verified Pandits by experience, language, rating, and specialization. Read authentic reviews.' },
              { n: '03', icon: <IconCalendar className="h-6 w-6" />, title: 'Book & confirm', desc: 'Select your date, time, and location. Get instant confirmation with a clear agenda for the day.' },
            ].map((step) => (
              <div key={step.n} className="relative divine-card rounded-2xl p-7">
                <div className="absolute top-7 right-7 font-serif text-5xl font-semibold text-saffron-200/80">{step.n}</div>
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-saffron-500 to-vermillion-500 flex items-center justify-center text-white shadow-lg shadow-saffron-500/30">
                  {step.icon}
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-ink-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ritual Catalog */}
      <section className="py-16 lg:py-24 mandala-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron-700">Sacred Catalog</p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-ink-900">Choose your ritual</h2>
              <p className="mt-3 text-ink-600 max-w-2xl">Each ritual is performed with authentic Vedic mantras, traditional samagri, and complete devotion.</p>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition border ${
                  category === c.id
                    ? 'bg-ink-900 text-white border-ink-900 shadow-md'
                    : 'bg-white text-ink-700 border-ink-200 hover:border-saffron-400 hover:text-saffron-700'
                }`}
              >
                <span>{c.emoji}</span> {c.name}
              </button>
            ))}
          </div>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRituals.map((r) => (
              <button
                key={r.id}
                onClick={() => onNavigate('ritual', { ritualId: r.id })}
                className="group text-left divine-card rounded-2xl p-6 flex flex-col"
              >
                <div className={`h-32 rounded-xl bg-gradient-to-br ${r.accent} relative overflow-hidden flex items-center justify-center text-6xl shadow-inner`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.4),transparent_50%)]" />
                  <span className="relative drop-shadow-md">{r.emoji}</span>
                </div>
                <div className="mt-5 flex-1 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-xl font-semibold text-ink-900 leading-tight">{r.name}</h3>
                    <span className="shrink-0 text-[11px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full bg-saffron-100 text-saffron-800">{r.category}</span>
                  </div>
                  <p className="text-sm font-hindi text-ink-500">{r.hindiName}</p>
                  <p className="text-sm text-ink-600 line-clamp-2 leading-relaxed">{r.description}</p>
                </div>
                <div className="mt-5 pt-5 border-t border-ink-100 flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1.5 text-ink-500">
                    <IconClock className="h-4 w-4" />
                    {r.duration}
                  </div>
                  <div className="font-serif text-base font-semibold text-ink-900">
                    ₹{r.priceRange[0].toLocaleString('en-IN')} <span className="text-ink-400 text-xs">onwards</span>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-1 text-saffron-700 text-sm font-medium group-hover:gap-2 transition-all">
                  View details <IconArrow className="h-4 w-4" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Pandits */}
      <section className="py-16 lg:py-24 bg-white border-y border-ink-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron-700">Meet the Acharyas</p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-ink-900">Featured Pandits</h2>
              <p className="mt-3 text-ink-600 max-w-2xl">Hand-picked, identity-verified Vedic scholars with decades of ritual experience.</p>
            </div>
            <button
              onClick={() => onNavigate('browse')}
              className="btn-ghost inline-flex items-center gap-2 self-start"
            >
              View all Pandits <IconArrow className="h-4 w-4" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredPandits.map((p) => (
              <button
                key={p.id}
                onClick={() => onNavigate('pandit', { panditId: p.id })}
                className="text-left divine-card rounded-2xl p-5 flex flex-col"
              >
                <div className="flex items-start gap-3">
                  <div className="relative h-14 w-14 shrink-0 rounded-2xl bg-gradient-to-br from-saffron-200 to-saffron-100 flex items-center justify-center text-2xl border border-saffron-200">
                    {p.image}
                    {p.verified && (
                      <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-emerald-500 text-white flex items-center justify-center ring-2 ring-white">
                        <IconCheck className="h-3 w-3" strokeWidth={3} />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-lg font-semibold text-ink-900 truncate">{p.name}</h3>
                    <p className="text-xs text-ink-500 truncate flex items-center gap-1">
                      <IconLocation className="h-3 w-3" /> {p.city}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1 text-ink-700 font-medium">
                    <IconStar className="h-3.5 w-3.5 text-gold-500 fill-gold-500" /> {p.rating}
                  </span>
                  <span className="text-ink-300">·</span>
                  <span className="text-ink-500">{p.experience} yrs exp</span>
                </div>
                <p className="mt-3 text-xs font-medium uppercase tracking-wider text-saffron-700">{p.specialization}</p>
                <p className="mt-2 text-sm text-ink-600 line-clamp-2 leading-relaxed">{p.bio}</p>
                <div className="mt-4 pt-4 border-t border-ink-100 flex items-center justify-between text-sm">
                  <span className="text-ink-500">From</span>
                  <span className="font-serif text-base font-semibold text-ink-900">₹{p.basePrice.toLocaleString('en-IN')}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 mandala-bg relative overflow-hidden">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900 p-10 lg:p-16 text-center text-white shadow-2xl">
            <div className="absolute -top-32 -right-32 h-72 w-72 rounded-full bg-saffron-500/20 blur-3xl" />
            <div className="absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-vermillion-500/20 blur-3xl" />
            <div className="relative">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-500 to-vermillion-500 shadow-xl">
                <IconFlame className="h-7 w-7 text-white" />
              </div>
              <h2 className="mt-6 font-serif text-4xl sm:text-5xl font-semibold leading-tight">Are you a Pandit?</h2>
              <p className="mt-4 text-white/70 max-w-xl mx-auto">
                Join India's most trusted network of Vedic scholars. Manage bookings, set your schedule, and reach devotees who value authentic tradition.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => onNavigate('pandit-onboard')}
                  className="bg-white text-ink-900 font-semibold px-6 py-3 rounded-xl hover:bg-saffron-50 transition inline-flex items-center gap-2"
                >
                  Join as Pandit <IconArrow className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onNavigate('admin')}
                  className="bg-white/10 backdrop-blur text-white font-medium px-6 py-3 rounded-xl hover:bg-white/20 transition border border-white/20"
                >
                  Admin Portal
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / Stats Footer */}
      <section className="py-12 bg-white border-t border-ink-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { v: '12,800+', l: 'Verified Pandits' },
              { v: '120+', l: 'Cities Served' },
              { v: '50,000+', l: 'Happy Families' },
              { v: '4.9★', l: 'Average Rating' },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-serif text-3xl sm:text-4xl font-semibold text-ink-900">{s.v}</div>
                <div className="mt-1 text-sm text-ink-500 uppercase tracking-wider">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
