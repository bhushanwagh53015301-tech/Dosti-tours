import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, SlidersHorizontal, X, Search } from 'lucide-react';
import { MORE_TOUR_OPTIONS, PACKAGES } from '@/data/packages';
import { PackageCard } from '@/components/common/PackageCard';
import { pageTransitionVariants, fadeUpVariants, containerVariants } from '@/lib/animations';
import { cn } from '@/lib/cn';
import { PHONE, WHATSAPP } from '@/lib/constants';

const DURATIONS = ['1-3 Nights', '4-6 Nights', '7-10 Nights', '10+ Nights'];
const CATEGORIES = ['domestic', 'international'] as const;
const THEMES = [
  { value: 'spiritual', label: 'Spiritual Group tours' },
  { value: 'group', label: 'Group Tour' },
] as const;
const SORT_OPTIONS = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Highest Rated', 'Duration'];

export function PackagesPage() {
  const [params] = useSearchParams();
  const [category, setCategory] = useState<string>(params.get('category') || '');
  const [search, setSearch] = useState(params.get('search') || '');
  const [tag, setTag] = useState(params.get('tag') || '');
  const [travelMonth, setTravelMonth] = useState(params.get('when') || '');
  const [travellers, setTravellers] = useState(params.get('travellers') || '');
  const [duration, setDuration] = useState('');
  const [maxPrice, setMaxPrice] = useState(100000);
  const [sortBy, setSortBy] = useState('Featured');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const requestedCategory = params.get('category');
  const lockedCategory = requestedCategory === 'domestic' || requestedCategory === 'international' ? requestedCategory : '';
  const visibleCategories = lockedCategory ? CATEGORIES.filter(item => item === lockedCategory) : CATEGORIES;

  useEffect(() => {
    setCategory(lockedCategory);
  }, [lockedCategory]);

  const filtered = useMemo(() => {
    let result = [...PACKAGES];
    if (category) result = result.filter(pkg => pkg.category === category);
    if (tag) result = result.filter(pkg => pkg.tags.some(item => item.toLowerCase().includes(tag.toLowerCase())));
    if (search) {
      result = result.filter(pkg =>
        pkg.title.toLowerCase().includes(search.toLowerCase()) ||
        pkg.destination.toLowerCase().includes(search.toLowerCase()) ||
        pkg.tags.some(item => item.toLowerCase().includes(search.toLowerCase()))
      );
    }
    if (duration === '1-3 Nights') result = result.filter(pkg => pkg.duration.nights <= 3);
    if (duration === '4-6 Nights') result = result.filter(pkg => pkg.duration.nights >= 4 && pkg.duration.nights <= 6);
    if (duration === '7-10 Nights') result = result.filter(pkg => pkg.duration.nights >= 7 && pkg.duration.nights <= 10);
    if (duration === '10+ Nights') result = result.filter(pkg => pkg.duration.nights > 10);
    result = result.filter(pkg => pkg.price.discounted <= maxPrice);
    if (sortBy === 'Price: Low to High') result.sort((a, b) => a.price.discounted - b.price.discounted);
    if (sortBy === 'Price: High to Low') result.sort((a, b) => b.price.discounted - a.price.discounted);
    if (sortBy === 'Highest Rated') result.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'Duration') result.sort((a, b) => b.duration.nights - a.duration.nights);
    return result;
  }, [category, duration, maxPrice, search, sortBy, tag]);

  const resetFilters = () => {
    setCategory(lockedCategory);
    setSearch('');
    setTag('');
    setTravelMonth('');
    setTravellers('');
    setDuration('');
    setMaxPrice(100000);
  };

  const searchSummary = useMemo(() => {
    const parts: string[] = [];
    if (search) parts.push(`Destination: ${search}`);
    if (travelMonth) {
      const formattedMonth = new Date(`${travelMonth}-01`).toLocaleDateString('en-IN', {
        month: 'long',
        year: 'numeric',
      });
      parts.push(`Travel month: ${formattedMonth}`);
    }
    if (travellers) parts.push(`Travellers: ${travellers}`);
    return parts;
  }, [search, travelMonth, travellers]);

  const enquiryText = encodeURIComponent(
    `Hi, I want to enquire about tour packages.${search ? ` Destination: ${search}.` : ''}${travelMonth ? ` Travel month: ${travelMonth}.` : ''}${travellers ? ` Travellers: ${travellers}.` : ''}`
  );

  return (
    <motion.div variants={pageTransitionVariants} initial="initial" animate="animate" exit="exit" className="min-h-screen">
      <div className="bg-primary-900 pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3">
            {lockedCategory === 'domestic' ? 'Domestic Tour Packages' : lockedCategory === 'international' ? 'International Tour Packages' : 'Dosti Tour Packages'}
          </h1>
          <p className="text-white/60 text-base">{filtered.length} active packages with more brochure departures available on request.</p>
          {searchSummary.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {searchSummary.map(item => (
                <span key={item} className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex gap-8">
          <aside className={cn('flex-shrink-0 w-64', 'hidden lg:block')}>
            <div className="sticky top-28 bg-white rounded-2xl shadow-card p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-900">Filters</h3>
                <button onClick={resetFilters} className="text-accent text-xs font-semibold hover:underline">Reset All</button>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-2">Search</label>
                <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2">
                  <Search size={14} className="text-gray-400" />
                  <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Destination, route, theme..." className="text-sm flex-1 focus:outline-none bg-transparent" />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-2">Category</label>
                <div className="space-y-2">
                  {visibleCategories.map(item => (
                    <label key={item} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="category" checked={category === item} onChange={() => !lockedCategory && setCategory(category === item ? '' : item)} disabled={Boolean(lockedCategory)} className="accent-primary" />
                      <span className="text-sm text-gray-700 capitalize">{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-2">Theme</label>
                <div className="flex flex-wrap gap-2">
                  {THEMES.map(item => (
                    <button
                      key={item.value}
                      onClick={() => setTag(tag === item.value ? '' : item.value)}
                      className={cn(
                        'text-xs px-3 py-1.5 rounded-full border transition-colors',
                        tag === item.value ? 'bg-primary text-white border-primary' : 'border-gray-200 text-gray-600 hover:border-primary hover:text-primary'
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-2">Duration</label>
                <div className="space-y-2">
                  {DURATIONS.map(item => (
                    <label key={item} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="duration" checked={duration === item} onChange={() => setDuration(duration === item ? '' : item)} className="accent-primary" />
                      <span className="text-sm text-gray-700">{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Max Price</label>
                  <span className="text-xs font-semibold text-primary">₹{maxPrice.toLocaleString('en-IN')}</span>
                </div>
                <input type="range" min={10000} max={100000} step={2500} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} className="w-full accent-primary" />
              </div>
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
              <p className="text-gray-500 text-sm"><span className="font-semibold text-gray-900">{filtered.length}</span> packages found</p>
              <div className="flex items-center gap-3">
                <button onClick={() => setSidebarOpen(true)} className="lg:hidden flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 text-sm font-medium">
                  <SlidersHorizontal size={15} /> Filters
                </button>
                <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-primary">
                  {SORT_OPTIONS.map(option => <option key={option}>{option}</option>)}
                </select>
                <div className="flex items-center rounded-xl border border-gray-200 bg-white p-1" aria-label="Package view">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    aria-pressed={viewMode === 'grid'}
                    className={cn('rounded-lg p-2 transition-colors', viewMode === 'grid' ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-100')}
                  >
                    <LayoutGrid size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    aria-pressed={viewMode === 'list'}
                    className={cn('rounded-lg p-2 transition-colors', viewMode === 'list' ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-100')}
                  >
                    <List size={17} />
                  </button>
                </div>
              </div>
            </div>

            {searchSummary.length > 0 && (
              <div className="mb-6 rounded-2xl border border-primary-100 bg-primary-50 p-4 sm:p-5">
                <p className="text-sm font-semibold text-primary">Search request saved from home page.</p>
                <p className="mt-1 text-sm text-gray-600">
                  Browse matching packages below, or contact us for a custom departure based on your selected month and group size.
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/${WHATSAPP}?text=${enquiryText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-green-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-600"
                  >
                    Enquire on WhatsApp
                  </a>
                  <Link
                    to={`/contact?destination=${encodeURIComponent(search)}&date=${encodeURIComponent(travelMonth)}&travellers=${encodeURIComponent(travellers)}`}
                    className="rounded-xl border border-primary px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
                  >
                    Send Enquiry
                  </Link>
                  <a href={`tel:${PHONE}`} className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-primary hover:text-primary">
                    Call {PHONE}
                  </a>
                </div>
              </div>
            )}

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className={cn('grid grid-cols-1 gap-5', viewMode === 'grid' && 'sm:grid-cols-2 xl:grid-cols-3')}
            >
              {filtered.length === 0 ? (
                <div className="col-span-full text-center py-20 text-gray-400">
                  <p className="text-lg font-semibold mb-2">No packages found</p>
                  <p className="text-sm">Try adjusting your filters</p>
                  <button onClick={resetFilters} className="mt-4 text-primary text-sm font-semibold hover:underline">Clear filters</button>
                </div>
              ) : (
                filtered.map((pkg, index) => (
                  <motion.div key={pkg.id} variants={fadeUpVariants} custom={index}>
                    <PackageCard pkg={pkg} layout={viewMode} />
                  </motion.div>
                ))
              )}
            </motion.div>

            <div className="mt-14 bg-primary-50 rounded-3xl p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-gray-900 mb-3">More Tours Available On Request</h2>
              <p className="text-gray-600 text-sm mb-5">
                These brochure routes are also part of the Dosti Tours catalogue. Contact us to receive dates, pricing and full itineraries.
              </p>
              <div className="flex flex-wrap gap-2">
                {MORE_TOUR_OPTIONS.map(option => (
                  <button
                    key={option}
                    onClick={() => setSearch(option)}
                    className="rounded-full bg-white border border-primary-100 px-3 py-1.5 text-xs font-semibold text-primary hover:border-primary hover:bg-primary hover:text-white transition-colors"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-white overflow-y-auto p-6">
            <div className="flex justify-between mb-4">
              <h3 className="font-bold">Filters</h3>
              <button onClick={() => setSidebarOpen(false)}><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2">
                <Search size={14} className="text-gray-400" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." className="text-sm flex-1 focus:outline-none" />
              </div>
              <div className="flex flex-wrap gap-2">
                {THEMES.map(item => (
                  <button
                    key={item.value}
                    onClick={() => setTag(tag === item.value ? '' : item.value)}
                    className={cn(
                      'text-xs px-3 py-1.5 rounded-full border transition-colors',
                      tag === item.value ? 'bg-primary text-white border-primary' : 'border-gray-200 text-gray-600'
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              {visibleCategories.map(item => (
                <label key={item} className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="m-cat" checked={category === item} onChange={() => !lockedCategory && setCategory(category === item ? '' : item)} disabled={Boolean(lockedCategory)} className="accent-primary" />
                  <span className="text-sm capitalize">{item}</span>
                </label>
              ))}
              {DURATIONS.map(item => (
                <label key={item} className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="m-dur" checked={duration === item} onChange={() => setDuration(duration === item ? '' : item)} className="accent-primary" />
                  <span className="text-sm">{item}</span>
                </label>
              ))}
              <button onClick={() => setSidebarOpen(false)} className="w-full py-2 rounded-xl bg-primary text-white text-sm font-semibold">Apply & Close</button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
