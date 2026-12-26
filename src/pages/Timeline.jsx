import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiClock } from 'react-icons/fi';
import { useApp } from '../context/AppContext';

// Map interaction type to its corresponding icon asset
function getInteractionIcon(type) {
  if (type === 'Call') return '/assets/call.png';
  if (type === 'Text') return '/assets/text.png';
  return '/assets/video.png';
}

export default function Timeline() {
  const { timeline } = useApp();
  const [filterType, setFilterType] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter by interaction type and search query, then sort by date
  const filteredEntries = timeline
    .filter((entry) => {
      if (filterType !== 'All' && entry.type !== filterType) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = entry.friendName.toLowerCase().includes(q);
        const matchesType = entry.type.toLowerCase().includes(q);
        return matchesName || matchesType;
      }
      return true;
    })
    .sort((a, b) => {
      const timeA = new Date(a.timestamp).getTime();
      const timeB = new Date(b.timestamp).getTime();
      return sortOrder === 'newest' ? timeB - timeA : timeA - timeB;
    });

  return (
    <section className="max-w-[1110px] mx-auto px-4 sm:px-6 lg:px-0 py-12 sm:py-20">
      {/* Heading */}
      <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#1f2937]">
        Timeline
      </h1>

      {/* Filter, Sort & Search Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 mb-6">
        {/* Filter by Type */}
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          aria-label="Filter timeline"
          className="bg-white border border-[#e9e9e9] rounded-lg px-4 py-3.5 text-base text-[#64748b] focus:outline-none focus:border-[#244d3f]"
        >
          <option value="All">Filter timeline (All)</option>
          <option value="Call">Call</option>
          <option value="Text">Text</option>
          <option value="Video">Video</option>
        </select>

        {/* Sort by Date */}
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          aria-label="Sort timeline"
          className="bg-white border border-[#e9e9e9] rounded-lg px-4 py-3.5 text-base text-[#64748b] focus:outline-none focus:border-[#244d3f]"
        >
          <option value="newest">Sort: Newest First</option>
          <option value="oldest">Sort: Oldest First</option>
        </select>

        {/* Search by Friend Name or Type */}
        <div className="relative">
          <FiSearch className="w-5 h-5 text-[#64748b] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search friend or type..."
            className="w-full bg-white border border-[#e9e9e9] rounded-lg pl-11 pr-4 py-3.5 text-base text-[#1f2937] placeholder:text-[#64748b] focus:outline-none focus:border-[#244d3f]"
          />
        </div>
      </div>

      {/* Timeline Entries or Empty State */}
      {filteredEntries.length === 0 ? (
        <div className="bg-white border border-[#e9e9e9] rounded-lg p-12 text-center">
          <FiClock className="w-10 h-10 text-[#244d3f] mx-auto mb-3" />
          <h2 className="text-xl font-semibold text-[#1f2937]">
            {timeline.length === 0
              ? 'No check-ins recorded yet'
              : 'No matching interactions found'}
          </h2>
          <p className="text-[#64748b] mt-2 max-w-md mx-auto">
            {timeline.length === 0
              ? 'Open any friend card on the Home page and use Quick Check-In (Call, Text, or Video) to log your first interaction.'
              : 'Try clearing your search or switching the filter to see more entries.'}
          </p>
          {timeline.length === 0 && (
            <Link
              to="/"
              className="inline-block mt-6 px-5 py-2.5 rounded bg-[#244d3f] text-white font-semibold hover:bg-[#1b3b30] transition-colors"
            >
              Browse Friends
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredEntries.map((entry) => (
            <div
              key={entry.id}
              className="bg-white border border-[#e9e9e9] rounded-lg p-4 flex items-center gap-4"
            >
              <img
                src={getInteractionIcon(entry.type)}
                alt={entry.type}
                className="w-11 h-11 object-contain shrink-0"
              />
              <div>
                <p className="flex flex-wrap items-baseline gap-2">
                  <span className="text-xl font-medium text-[#244d3f]">
                    {entry.type}
                  </span>
                  <span className="text-lg text-[#64748b]">
                    with {entry.friendName}
                  </span>
                </p>
                <p className="text-base font-medium text-[#64748b] mt-1">
                  {entry.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
