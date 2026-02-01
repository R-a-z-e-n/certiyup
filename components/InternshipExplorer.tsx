
import React, { useState, useMemo } from 'react';
import { MOCK_INTERNSHIPS, CATEGORIES } from '../constants';
import { Internship, Application } from '../types';

interface InternshipExplorerProps {
  onApply: (internship: Internship) => void;
  currentApps: Application[];
}

export const InternshipExplorer: React.FC<InternshipExplorerProps> = ({ onApply, currentApps }) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [experienceLevel, setExperienceLevel] = useState('All');
  const [interviewType, setInterviewType] = useState('All');
  const [minStipend, setMinStipend] = useState<string>('');
  const [maxStipend, setMaxStipend] = useState<string>('');
  const [dateFilter, setDateFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'newest' | 'stipend-high' | 'stipend-low'>('newest');
  const [isFiltersExpanded, setIsFiltersExpanded] = useState(false);
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);

  // Using a fixed "today" for mock data consistency
  const MOCK_TODAY = new Date('2023-11-06');

  const filteredAndSorted = useMemo(() => {
    let result = MOCK_INTERNSHIPS.filter(i => {
      const matchesSearch = i.title.toLowerCase().includes(search.toLowerCase()) || 
                            i.company.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'All' || i.category === category;
      const matchesExp = experienceLevel === 'All' || i.experienceLevel === experienceLevel;
      const matchesInterview = interviewType === 'All' || i.interviewType === interviewType;
      const matchesVerified = !showVerifiedOnly || i.verified;
      
      const val = i.stipendValue || 0;
      const minVal = minStipend === '' ? -Infinity : Number(minStipend);
      const maxVal = maxStipend === '' ? Infinity : Number(maxStipend);
      const matchesStipend = val >= minVal && val <= maxVal;

      let matchesDate = true;
      const postedDate = new Date(i.postedDate);
      const diffTime = Math.abs(MOCK_TODAY.getTime() - postedDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (dateFilter === '24h') matchesDate = diffDays <= 1;
      else if (dateFilter === '7d') matchesDate = diffDays <= 7;
      else if (dateFilter === '30d') matchesDate = diffDays <= 30;

      return matchesSearch && matchesCategory && matchesExp && matchesInterview && matchesStipend && matchesDate && matchesVerified;
    });

    return result.sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
      if (sortBy === 'stipend-high') return (b.stipendValue || 0) - (a.stipendValue || 0);
      if (sortBy === 'stipend-low') return (a.stipendValue || 0) - (b.stipendValue || 0);
      return 0;
    });
  }, [search, category, experienceLevel, interviewType, minStipend, maxStipend, dateFilter, sortBy, showVerifiedOnly]);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (category !== 'All') count++;
    if (experienceLevel !== 'All') count++;
    if (interviewType !== 'All') count++;
    if (minStipend !== '' || maxStipend !== '') count++;
    if (dateFilter !== 'All') count++;
    if (showVerifiedOnly) count++;
    return count;
  }, [category, experienceLevel, interviewType, minStipend, maxStipend, dateFilter, showVerifiedOnly]);

  const clearFilters = () => {
    setSearch('');
    setCategory('All');
    setExperienceLevel('All');
    setInterviewType('All');
    setMinStipend('');
    setMaxStipend('');
    setDateFilter('All');
    setSortBy('newest');
    setShowVerifiedOnly(false);
  };

  return (
    <div className="py-6 md:py-12 px-4 md:px-6 max-w-7xl mx-auto min-h-screen transition-colors duration-300">
      <div className="mb-8 md:mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">Verified Internships</h1>
            <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 font-medium">Connect with real companies and build your professional history.</p>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-grow md:flex-grow-0">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full md:w-auto pl-4 pr-10 py-3 appearance-none rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-[10px] font-black uppercase tracking-widest focus:ring-2 focus:ring-[#00a859] outline-none shadow-sm cursor-pointer"
              >
                <option value="newest">Newest</option>
                <option value="stipend-high">Pay: High</option>
                <option value="stipend-low">Pay: Low</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[10px]">▼</div>
            </div>
            {activeFiltersCount > 0 && (
              <button 
                onClick={clearFilters}
                className="p-3 bg-red-50 dark:bg-red-950/20 text-red-500 rounded-2xl hover:bg-red-100 transition-all text-sm"
                title="Clear all filters"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Compact Search & Toggle Row */}
        <div className="bg-white dark:bg-slate-900 p-4 md:p-6 rounded-[2rem] md:rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-slate-950/50 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-grow">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-lg">🔍</span>
              <input 
                type="text" 
                placeholder="Search role or company..."
                className="w-full pl-12 md:pl-16 pr-6 py-4 md:py-5 rounded-2xl md:rounded-3xl bg-slate-50 dark:bg-slate-800/50 border-none text-slate-900 dark:text-white text-base md:text-lg focus:ring-2 focus:ring-[#00a859] outline-none transition-all font-medium placeholder:text-slate-400"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button 
              onClick={() => setIsFiltersExpanded(!isFiltersExpanded)}
              className={`px-6 md:px-8 py-4 md:py-5 rounded-2xl md:rounded-3xl font-black text-[10px] md:text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-3 relative ${
                isFiltersExpanded 
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900' 
                  : 'bg-[#00a859] text-white hover:bg-emerald-700'
              }`}
            >
              <span>{isFiltersExpanded ? 'Close' : 'Filters'}</span>
              <span className="text-lg">{isFiltersExpanded ? '▴' : '▾'}</span>
              {activeFiltersCount > 0 && !isFiltersExpanded && (
                <span className="absolute -top-1 -right-1 md:-top-2 md:-right-2 w-5 h-5 md:w-6 md:h-6 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white dark:border-slate-900 animate-bounce">
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>

          {/* Collapsible Panel */}
          <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isFiltersExpanded ? 'max-h-[1200px] opacity-100 pt-4 md:pt-6' : 'max-h-0 opacity-0'}`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-8 pb-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Field</label>
                <div className="relative">
                  <select 
                    className="w-full pl-5 pr-10 py-3.5 md:py-4 appearance-none rounded-xl md:rounded-2xl bg-slate-50 dark:bg-slate-800 border-none text-slate-900 dark:text-white text-sm font-bold focus:ring-2 focus:ring-[#00a859] outline-none transition-all cursor-pointer"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="All">All Categories</option>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">▼</div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Experience</label>
                <div className="relative">
                  <select 
                    className="w-full pl-5 pr-10 py-3.5 md:py-4 appearance-none rounded-xl md:rounded-2xl bg-slate-50 dark:bg-slate-800 border-none text-slate-900 dark:text-white text-sm font-bold focus:ring-2 focus:ring-[#00a859] outline-none transition-all cursor-pointer"
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                  >
                    <option value="All">Any Experience</option>
                    <option value="Entry Level">Entry Level</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">▼</div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Interview</label>
                <div className="relative">
                  <select 
                    className="w-full pl-5 pr-10 py-3.5 md:py-4 appearance-none rounded-xl md:rounded-2xl bg-slate-50 dark:bg-slate-800 border-none text-slate-900 dark:text-white text-sm font-bold focus:ring-2 focus:ring-[#00a859] outline-none transition-all cursor-pointer"
                    value={interviewType}
                    onChange={(e) => setInterviewType(e.target.value)}
                  >
                    <option value="All">Any Format</option>
                    <option value="Online">Online</option>
                    <option value="In-person">In-person</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">▼</div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Date Posted</label>
                <div className="relative">
                  <select 
                    className="w-full pl-5 pr-10 py-3.5 md:py-4 appearance-none rounded-xl md:rounded-2xl bg-slate-50 dark:bg-slate-800 border-none text-slate-900 dark:text-white text-sm font-bold focus:ring-2 focus:ring-[#00a859] outline-none transition-all cursor-pointer"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                  >
                    <option value="All">Any Time</option>
                    <option value="24h">Past 24 Hours</option>
                    <option value="7d">Past 7 Days</option>
                    <option value="30d">Past 30 Days</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">▼</div>
                </div>
              </div>

              <div className="space-y-2 sm:col-span-2 lg:col-span-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Stipend Range ($)</label>
                <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-4 py-3.5 md:py-4 rounded-xl md:rounded-2xl">
                  <input 
                    type="number"
                    placeholder="Min"
                    className="w-full bg-transparent border-none text-slate-900 dark:text-white text-sm font-bold outline-none placeholder:text-slate-400"
                    value={minStipend}
                    onChange={(e) => setMinStipend(e.target.value)}
                  />
                  <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 mx-1"></div>
                  <input 
                    type="number"
                    placeholder="Max"
                    className="w-full bg-transparent border-none text-slate-900 dark:text-white text-sm font-bold outline-none placeholder:text-slate-400"
                    value={maxStipend}
                    onChange={(e) => setMaxStipend(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 lg:items-center pt-6 border-t border-slate-100 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2 md:gap-3">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest w-full md:w-auto mb-1 md:mb-0">Quick Pay:</span>
                {[
                  { label: 'Unpaid', min: '0', max: '0' },
                  { label: 'Paid', min: '1', max: '' },
                  { label: '$1k+', min: '1000', max: '' },
                ].map((range) => (
                  <button
                    key={range.label}
                    onClick={() => { setMinStipend(range.min); setMaxStipend(range.max); }}
                    className={`px-3 md:px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      minStipend === range.min && maxStipend === range.max
                        ? "bg-[#00a859] text-white shadow-lg shadow-emerald-900/20"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4 lg:ml-auto">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Verified Only</span>
                <button
                  onClick={() => setShowVerifiedOnly(!showVerifiedOnly)}
                  className={`w-14 h-8 rounded-full transition-all relative p-1 ${
                    showVerifiedOnly ? 'bg-[#00a859]' : 'bg-slate-200 dark:bg-slate-700'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full bg-white shadow-md transition-all transform ${
                    showVerifiedOnly ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 animate-in fade-in duration-500">
        {filteredAndSorted.map(internship => {
          const postedDate = new Date(internship.postedDate);
          const isNew = Math.ceil(Math.abs(MOCK_TODAY.getTime() - postedDate.getTime()) / (1000 * 60 * 60 * 24)) <= 1;
          const isApplied = currentApps.some(a => a.internshipId === internship.id);

          return (
            <div key={internship.id} className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-[2rem] md:rounded-[3.5rem] border border-slate-200 dark:border-slate-800 hover:shadow-2xl hover:border-emerald-200 dark:hover:border-sky-500 transition-all flex flex-col group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 dark:bg-sky-900/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500"></div>

              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-xl md:text-2xl font-black text-slate-400 dark:text-slate-500 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                  {internship.company.charAt(0)}
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex flex-wrap justify-end gap-2">
                    {isNew && (
                      <span className="px-2 md:px-3 py-1 bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400 rounded-lg text-[9px] md:text-[10px] font-black uppercase tracking-widest border border-sky-100 dark:border-sky-900 transition-colors">
                        New
                      </span>
                    )}
                    {internship.verified && (
                      <span className="px-2 md:px-3 py-1 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-lg text-[9px] md:text-[10px] font-black uppercase tracking-widest flex items-center gap-1 border border-emerald-100 dark:border-emerald-900 transition-colors">
                        Verified
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="px-2 py-0.5 bg-slate-50 dark:bg-slate-800 text-slate-400 rounded-lg text-[9px] md:text-[10px] font-black uppercase tracking-tighter">
                      {internship.experienceLevel || 'Entry Level'}
                    </span>
                    {internship.interviewType && (
                      <span className="px-2 py-0.5 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg text-[8px] font-black uppercase tracking-widest">
                        {internship.interviewType === 'Online' ? '🌐 Online' : '📍 In-person'}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="relative z-10 flex-grow">
                <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white mb-1 group-hover:text-emerald-600 dark:hover:text-sky-400 transition-colors line-clamp-1">{internship.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 font-bold mb-6 text-xs md:text-sm flex flex-wrap items-center gap-x-2">
                  <span className="text-[#00a859]">{internship.company}</span>
                  <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">•</span>
                  <span className="w-full sm:w-auto">{internship.location}</span>
                </p>

                <div className="grid grid-cols-2 gap-y-4 mb-8">
                  <div className="flex flex-col">
                    <span className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Duration</span>
                    <span className="text-xs md:text-sm font-bold text-slate-700 dark:text-slate-300 whitespace-nowrap overflow-hidden text-ellipsis">⏱️ {internship.duration}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Stipend</span>
                    <span className={`text-xs md:text-sm font-bold whitespace-nowrap overflow-hidden text-ellipsis ${internship.stipendValue && internship.stipendValue > 0 ? 'text-emerald-600 dark:text-sky-400' : 'text-slate-400'}`}>
                      💰 {internship.stipend}
                    </span>
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-400 text-xs md:text-sm mb-8 line-clamp-2 font-medium leading-relaxed">
                  {internship.description}
                </p>
              </div>
              
              <div className="flex items-center justify-between pt-6 border-t border-slate-50 dark:border-slate-800 relative z-10 mt-auto">
                <span className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  {new Date(internship.postedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
                <button 
                  onClick={() => onApply(internship)}
                  className={`px-5 md:px-6 py-2.5 md:py-3 rounded-xl font-black text-xs md:text-sm transition-all shadow-lg active:scale-95 ${
                    isApplied 
                      ? "bg-slate-100 text-slate-400 cursor-default" 
                      : "bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-[#00a859] dark:hover:bg-emerald-500 dark:hover:text-white"
                  }`}
                >
                  {isApplied ? 'Applied ✓' : 'Apply Now'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredAndSorted.length === 0 && (
        <div className="text-center py-20 md:py-32 bg-white dark:bg-slate-900/50 rounded-[2rem] md:rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800 animate-in fade-in duration-500">
          <div className="text-5xl md:text-7xl mb-6">🏝️</div>
          <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white mb-2">No internships found</h3>
          <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-xs mx-auto text-sm md:text-base px-6">Try broadening your search or resetting the filters to see more opportunities.</p>
          <button 
            onClick={clearFilters}
            className="px-8 md:px-10 py-4 md:py-5 bg-[#00a859] text-white rounded-2xl font-black text-base md:text-lg hover:bg-emerald-700 transition-all shadow-2xl shadow-emerald-900/30"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
};
