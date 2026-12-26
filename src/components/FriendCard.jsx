import { Link } from 'react-router-dom';
import { getStatusBadge } from '../utils/statusStyles';

// Individual friend card shown in the Home page grid
export default function FriendCard({ friend }) {
  const statusBadge = getStatusBadge(friend.status);

  return (
    <Link
      to={`/friend/${friend.id}`}
      className="bg-white rounded-lg p-6 flex flex-col items-center text-center border border-[#e9e9e9]/60 hover:shadow-md transition-shadow"
    >
      {/* Friend Avatar */}
      <img
        src={friend.picture}
        alt={friend.name}
        className="w-20 h-20 rounded-full object-cover bg-[#d9d9d9]"
      />

      {/* Name & Days Since Contact */}
      <h3 className="text-xl font-semibold text-[#1f2937] capitalize mt-3">
        {friend.name}
      </h3>
      <p className="text-xs text-[#64748b] mt-1">
        {friend.days_since_contact}d ago
      </p>

      {/* Tags */}
      <div className="flex flex-wrap justify-center gap-2 mt-2">
        {friend.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1.5 rounded-full bg-[#cbfadb] text-[#244d3f] text-xs font-medium uppercase leading-none"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Status Badge */}
      <span
        className={`mt-2 px-3 py-1.5 rounded-full text-xs font-medium leading-none ${statusBadge.className}`}
      >
        {statusBadge.label}
      </span>
    </Link>
  );
}
