import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import AddFriendModal from '../components/AddFriendModal';

export default function Home() {
  const { friends, timeline } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Summary counts for the 4 cards below the banner
  const totalFriends = friends.length;
  const onTrackCount = friends.filter((f) => f.status === 'on-track').length;
  const needAttentionCount = friends.filter((f) => f.status !== 'on-track').length;
  const interactionsCount = timeline.length;

  const summaryCards = [
    { label: 'Total Friends', value: totalFriends },
    { label: 'On Track', value: onTrackCount },
    { label: 'Need Attention', value: needAttentionCount },
    { label: 'Interactions This Month', value: interactionsCount },
  ];

  return (
    <section className="max-w-[1110px] mx-auto px-4 sm:px-6 lg:px-0 py-12 sm:py-20">
      {/* Banner */}
      <div className="text-center flex flex-col items-center">
        <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#1f2937] leading-tight">
          Friends to keep close in your life
        </h1>
        <p className="text-base text-[#64748b] mt-4 max-w-[600px]">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
        </p>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="mt-8 inline-flex items-center gap-1.5 bg-[#244d3f] hover:bg-[#1b3b30] text-white font-semibold text-base px-4 py-3 rounded transition-colors cursor-pointer"
        >
          <FiPlus className="w-4 h-4" />
          <span>Add a Friend</span>
        </button>
      </div>

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
        {summaryCards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-lg p-8 text-center border border-[#e9e9e9]/60"
          >
            <p className="text-[32px] font-semibold text-[#244d3f] leading-tight">
              {card.value}
            </p>
            <p className="text-lg text-[#64748b] mt-2">{card.label}</p>
          </div>
        ))}
      </div>

      <hr className="border-[#e9e9e9] my-10" />

      {/* Your Friends section will be added in the next step */}
      <AddFriendModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
