import { useState, useMemo } from 'react';
import { rituals, pandits } from '../data/seed';
import { IconSearch, IconLocation, IconFilter, IconStar, IconCheck, IconClock } from '../components/Icons';
import type { Page, NavParams } from '../types';

interface BrowsePageProps {
  onNavigate: (page: Page, params?: NavParams) => void;
}

const cities = ['All Cities', 'Varanasi', 'Mathura', 'Chennai', 'Pune', 'Delhi', 'Madurai', 'Ujjain', 'Prayagraj'];
const allRituals = ['All Rituals', ...rituals.map((r) => r.name)];
const experienceRanges = ['Any experience', '5-10 years', '10-20 years', '20+ years'];

export function BrowsePage({ onNavigate }: BrowsePageProps) {
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('All Cities');
  const [ritual, setRitual] = useState('All Rituals');
  const [experience, setExperience] = useState('Any experience');
  const [maxPrice, setMaxPrice] = useState(15000);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return pandits.filter((p) => {
      const matchQuery = !query || p.name.toLowerCase().includes(query.toLowerCase()) || p.specialization.toLowerCase().includes(query.toLowerCase());
      const matchCity = city === 'All Cities' || p.city === city;
      const matchRitual = ritual === 'All Rituals' || p.rituals.includes(rituals.find((r) => r.name === ritual)?.id || '');
      const matchExp =
        experience === 'Any experience' ||
        (experience === '5-10 years' && p.experience >= 5 && p.experience < 10) ||
        (experience === '10-20 years' && p.experience >= 10 && p.experience < 20) ||
        (experience === '20+ years' && p.experience >= 20);
      const matchPrice = p.basePrice <= maxPrice;
      return matchQuery && matchCity && matchRitual && matchExp && matchPrice;
    });
  }, [query, city, ritual, experience, maxPrice]);

  return (
    <div className="min-h-screen bg-ink-50">
      {/* Header */}
      <section className="bg-white border-b border-ink-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron-700">Find your Pandit</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-ink-900">Browse verified Pandits</h1>
            <p className="text-ink-600">Compare by experience, language, ritual specialization, and transparent pricing.</p>
          </div>

          <div className="mt-6 divine-card rounded-2xl p-2.5 flex flex-col lg:flex-row gap-2">
            <div className="flex-1 flex items-center gap-2.5 px-3 py-2.5">
              <IconSearch className="h-5 w-5 text-ink-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or specialization…"
                className="w-full bg-transparent outline-none text-ink-900 placeholder-ink-400"
              />
            </div>
            <div className="lg:border-l border-ink-100 flex items-center gap-2 px-3 py-2.5">
              <IconLocation className="h-5 w-5 text-ink-400" />
              <select value={city} onChange={(e) => setCity(e.target.value)} className="bg-transparent outline-none text-ink-900">
                {cities.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden btn-ghost flex items-center justify-center gap-2"
            >
              <IconFilter className="h-4 w-4" /> Filters
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <aside className={`${showFilters ? 'block' : 'hidden'} lg:block lg:col-span-1`}>
          <div className="divine-card rounded-2xl p-6 space-y-6 sticky top-24">
            <div>
              <h3 className="font-serif text-lg font-semibold text-ink-900 mb-3">Ritual</h3>
              <select value={ritual} onChange={(e) => setRitual(e.target.value)} className="w-full rounded-lg border border-ink-200 bg-white px-3 py-2.5 text-sm">
                {allRituals.map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>

            <div>
              <h3 className="font-serif text-lg font-semibold text-ink-900 mb-3">Experience</h3>
              <div className="space-y-2">
                {experienceRanges.map((e) => (
                  <label key={e} className="flex items-center gap-2.5 cursor-pointer text-sm text-ink-700 hover:text-ink-900">
                    <input
                      type="radio"
                      name="exp"
                      checked={experience === e}
                      onChange={() => setExperience(e)}
                      className="accent-saffron-600"
                    />
                    {e}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-serif text-lg font-semibold text-ink-900 mb-3">
                Max Price: <span className="text-saffron-700">₹{maxPrice.toLocaleString('en-IN')}</span>
              </h3>
              <input
                type="range"
                min="2000"
                max="15000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-saffron-600"
              />
              <div className="flex justify-between text-xs text-ink-500 mt-1">
                <span>₹2,000</span>
                <span>₹15,000</span>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-lg font-semibold text-ink-900 mb-3">Verified only</h3>
              <label className="flex items-center gap-2.5 cursor-pointer text-sm text-ink-700">
                <input type="checkbox" defaultChecked className="accent-saffron-600" />
                Show only verified Pandits
              </label>
            </div>

            <button
              onClick={() => { setCity('All Cities'); setRitual('All Rituals'); setExperience('Any experience'); setMaxPrice(15000); setQuery(''); }}
              className="w-full text-sm text-saffron-700 hover:text-saffron-800 font-medium"
            >
              Reset filters
            </button>
          </div>
        </aside>

        {/* Results */}
        <div className="lg:col-span-3 space-y-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-ink-600">
              <span className="font-semibold text-ink-900">{filtered.length}</span> Pandit{filtered.length !== 1 ? 's' : ''} found
            </p>
            <select className="rounded-lg border border-ink-200 bg-white px-3 py-1.5 text-sm">
              <option>Sort: Recommended</option>
              <option>Highest rated</option>
              <option>Most experienced</option>
              <option>Price: Low to high</option>
              <option>Price: High to low</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="divine-card rounded-2xl p-12 text-center">
              <div className="text-5xl mb-3">🪷</div>
              <h3 className="font-serif text-2xl font-semibold text-ink-900">No Pandits match your filters</h3>
              <p className="mt-2 text-ink-600">Try widening your search criteria.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((p) => (
                <div key={p.id} className="divine-card rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row gap-5">
                  <div className="shrink-0 flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2">
                    <div className="relative h-20 w-20 rounded-2xl bg-gradient-to-br from-saffron-200 to-saffron-100 flex items-center justify-center text-4xl border border-saffron-200">
                      {p.image}
                      {p.verified && (
                        <div className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-emerald-500 text-white flex items-center justify-center ring-2 ring-white">
                          <IconCheck className="h-3.5 w-3.5" strokeWidth={3} />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ink-900">{p.name}</h3>
                        <p className="text-xs uppercase tracking-wider text-saffron-700 font-medium mt-0.5">{p.specialization}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-serif text-2xl font-semibold text-ink-900">₹{p.basePrice.toLocaleString('en-IN')}</div>
                        <div className="text-xs text-ink-500">starting price</div>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-ink-600">
                      <span className="inline-flex items-center gap-1">
                        <IconLocation className="h-4 w-4 text-ink-400" />
                        {p.city}, {p.state}
                      </span>
                      <span className="inline-flex items-center gap-1 text-gold-600 font-medium">
                        <IconStar className="h-4 w-4 fill-gold-500 text-gold-500" /> {p.rating} ({p.reviewCount})
                      </span>
                      <span>{p.experience} years experience</span>
                    </div>

                    <p className="mt-3 text-sm text-ink-600 leading-relaxed line-clamp-2">{p.bio}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.languages.map((l) => (
                        <span key={l} className="text-[11px] px-2 py-0.5 rounded-full bg-ink-100 text-ink-700">{l}</span>
                      ))}
                      {p.rituals.slice(0, 3).map((rid) => {
                        const r = rituals.find((x) => x.id === rid);
                        return r ? (
                          <span key={rid} className="text-[11px] px-2 py-0.5 rounded-full bg-saffron-50 text-saffron-800 border border-saffron-200">
                            {r.emoji} {r.name}
                          </span>
                        ) : null;
                      })}
                      {p.rituals.length > 3 && (
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-ink-100 text-ink-600">+{p.rituals.length - 3} more</span>
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 pt-4 border-t border-ink-100">
                      <span className="text-xs text-ink-500 inline-flex items-center gap-1">
                        <IconClock className="h-3.5 w-3.5" /> {p.responseTime}
                      </span>
                      <span className="text-xs text-ink-500">· {p.completedPujas.toLocaleString('en-IN')} pujas completed</span>
                      <div className="ml-auto flex gap-2">
                        <button
                          onClick={() => onNavigate('pandit', { panditId: p.id })}
                          className="btn-ghost text-sm px-3 py-1.5"
                        >
                          View profile
                        </button>
                        <button
                          onClick={() => onNavigate('booking', { panditId: p.id })}
                          className="btn-primary text-sm px-4 py-1.5"
                        >
                          Book now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
