import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  FiBellOff,
  FiArchive,
  FiTrash2,
  FiPhoneCall,
  FiMessageSquare,
  FiVideo,
  FiArrowLeft,
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useApp } from '../context/AppContext';
import { getStatusBadge } from '../utils/statusStyles';

export default function FriendDetails() {
  const { id } = useParams();
  const { friends, loading, updateFriendGoal, addCheckIn } = useApp();

  const friend = friends.find((f) => f.id === Number(id));
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [goalInput, setGoalInput] = useState('');

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <span className="loading loading-spinner loading-lg text-[#244d3f]"></span>
      </div>
    );
  }

  if (!friend) {
    return (
      <section className="max-w-[1110px] mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#1f2937]">Friend Not Found</h1>
        <p className="text-[#64748b] mt-2">We could not find this friend profile.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 mt-6 px-4 py-2.5 rounded bg-[#244d3f] text-white font-semibold"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </section>
    );
  }

  const statusBadge = getStatusBadge(friend.status);

  const handleOpenEdit = () => {
    setGoalInput(String(friend.goal));
    setIsEditingGoal(true);
  };

  const handleSaveGoal = (e) => {
    e.preventDefault();
    const parsed = Number(goalInput);
    if (!parsed || parsed < 1) {
      toast.error('Please enter a valid number of days.');
      return;
    }
    updateFriendGoal(friend.id, parsed);
    setIsEditingGoal(false);
    toast.success(`Updated contact goal to ${parsed} days.`);
  };

  const handleCheckIn = (type) => {
    addCheckIn(friend.id, friend.name, type);
    toast.success(`Logged ${type} with ${friend.name}!`);
  };

  return (
    <section className="max-w-[1110px] mx-auto px-4 sm:px-6 lg:px-0 py-12 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Friend Info Card + Action Buttons */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-lg p-6 flex flex-col items-center text-center border border-[#e9e9e9]/60">
            <img
              src={friend.picture}
              alt={friend.name}
              className="w-20 h-20 rounded-full object-cover bg-[#d9d9d9]"
            />

            <h1 className="text-xl font-semibold text-[#1f2937] mt-3">
              {friend.name}
            </h1>

            <span
              className={`mt-2 px-3 py-1.5 rounded-full text-xs font-medium leading-none ${statusBadge.className}`}
            >
              {statusBadge.label}
            </span>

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

            <p className="font-inter text-base font-medium text-[#64748b] mt-3">
              &ldquo;{friend.bio}&rdquo;
            </p>

            <p className="text-sm text-[#64748b] mt-3">{friend.email}</p>
          </div>

          {/* 3 Static Action Buttons */}
          <div className="space-y-2">
            <button
              type="button"
              className="w-full bg-white border border-[#e9e9e9] rounded py-3.5 px-4 flex items-center justify-center gap-2 text-[#1f2937] font-medium text-base hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <FiBellOff className="w-5 h-5" />
              <span>Snooze 2 Weeks</span>
            </button>
            <button
              type="button"
              className="w-full bg-white border border-[#e9e9e9] rounded py-3.5 px-4 flex items-center justify-center gap-2 text-[#1f2937] font-medium text-base hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <FiArchive className="w-5 h-5" />
              <span>Archive</span>
            </button>
            <button
              type="button"
              className="w-full bg-white border border-[#e9e9e9] rounded py-3.5 px-4 flex items-center justify-center gap-2 text-[#ef4444] font-medium text-base hover:bg-red-50 transition-colors cursor-pointer"
            >
              <FiTrash2 className="w-5 h-5" />
              <span>Delete</span>
            </button>
          </div>
        </div>

        {/* Right Column: Stats Cards, Relationship Goal, Quick Check-In */}
        <div className="lg:col-span-8 space-y-6">
          {/* 3 Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg py-8 px-4 text-center border border-[#e9e9e9]/60">
              <p className="text-[30px] font-semibold text-[#244d3f] leading-tight">
                {friend.days_since_contact}
              </p>
              <p className="text-lg text-[#64748b] mt-2">Days Since Contact</p>
            </div>

            <div className="bg-white rounded-lg py-8 px-4 text-center border border-[#e9e9e9]/60">
              <p className="text-[30px] font-semibold text-[#244d3f] leading-tight">
                {friend.goal}
              </p>
              <p className="text-lg text-[#64748b] mt-2">Goal (Days)</p>
            </div>

            <div className="bg-white rounded-lg py-8 px-4 text-center border border-[#e9e9e9]/60">
              <p className="text-[30px] font-semibold text-[#244d3f] leading-tight">
                {friend.next_due_date}
              </p>
              <p className="text-lg text-[#64748b] mt-2">Next Due Date</p>
            </div>
          </div>

          {/* Relationship Goal Card */}
          <div className="bg-white rounded-lg p-6 border border-[#e9e9e9]/60">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-medium text-[#244d3f]">
                Relationship Goal
              </h2>
              {!isEditingGoal && (
                <button
                  type="button"
                  onClick={handleOpenEdit}
                  className="bg-[#f8fafc] border border-[#e9e9e9] rounded px-3 py-1.5 text-sm font-medium text-[#1f2937] hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  Edit
                </button>
              )}
            </div>

            {isEditingGoal ? (
              <form onSubmit={handleSaveGoal} className="mt-4 flex flex-wrap items-center gap-3">
                <input
                  type="number"
                  min="1"
                  value={goalInput}
                  onChange={(e) => setGoalInput(e.target.value)}
                  className="w-28 px-3 py-1.5 border border-[#e9e9e9] rounded focus:outline-none focus:border-[#244d3f]"
                />
                <span className="text-[#64748b]">days</span>
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded bg-[#244d3f] text-white text-sm font-semibold hover:bg-[#1b3b30]"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditingGoal(false)}
                  className="px-3 py-1.5 rounded border border-[#e9e9e9] text-sm text-[#64748b]"
                >
                  Cancel
                </button>
              </form>
            ) : (
              <p className="text-lg text-[#64748b] mt-4">
                Connect every{' '}
                <span className="font-bold text-[#1f2937]">{friend.goal} days</span>
              </p>
            )}
          </div>

          {/* Quick Check-In Card */}
          <div className="bg-white rounded-lg p-6 border border-[#e9e9e9]/60">
            <h2 className="text-xl font-medium text-[#244d3f] mb-4">
              Quick Check-In
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => handleCheckIn('Call')}
                className="bg-[#f8fafc] hover:bg-[#eef2f6] border border-[#e9e9e9] rounded-lg p-4 flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <FiPhoneCall className="w-8 h-8 text-[#1f2937]" />
                <span className="text-lg text-[#1f2937]">Call</span>
              </button>

              <button
                type="button"
                onClick={() => handleCheckIn('Text')}
                className="bg-[#f8fafc] hover:bg-[#eef2f6] border border-[#e9e9e9] rounded-lg p-4 flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <FiMessageSquare className="w-8 h-8 text-[#1f2937]" />
                <span className="text-lg text-[#1f2937]">Text</span>
              </button>

              <button
                type="button"
                onClick={() => handleCheckIn('Video')}
                className="bg-[#f8fafc] hover:bg-[#eef2f6] border border-[#e9e9e9] rounded-lg p-4 flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <FiVideo className="w-8 h-8 text-[#1f2937]" />
                <span className="text-lg text-[#1f2937]">Video</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
