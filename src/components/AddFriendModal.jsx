import { useState } from 'react';
import { FiX } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useApp } from '../context/AppContext';

// Modal form to add a new friend to the list
export default function AddFriendModal({ isOpen, onClose }) {
  const { addFriend } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    tags: '',
    goal: '30',
    bio: '',
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      toast.error('Please enter both a name and email.');
      return;
    }
    addFriend(formData);
    toast.success(`${formData.name} added to your friends!`);
    setFormData({ name: '', email: '', tags: '', goal: '30', bio: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg w-full max-w-md p-6 shadow-lg border border-[#e9e9e9]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-[#1f2937]">Add a Friend</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded hover:bg-gray-100 text-[#64748b]"
            aria-label="Close modal"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#1f2937] mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Alex Johnson"
              className="w-full px-3 py-2 border border-[#e9e9e9] rounded focus:outline-none focus:border-[#244d3f]"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1f2937] mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. alex@example.com"
              className="w-full px-3 py-2 border border-[#e9e9e9] rounded focus:outline-none focus:border-[#244d3f]"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#1f2937] mb-1">
                Tags (comma separated)
              </label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="college, close friend"
                className="w-full px-3 py-2 border border-[#e9e9e9] rounded focus:outline-none focus:border-[#244d3f]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1f2937] mb-1">
                Goal (days)
              </label>
              <input
                type="number"
                name="goal"
                min="1"
                value={formData.goal}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-[#e9e9e9] rounded focus:outline-none focus:border-[#244d3f]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1f2937] mb-1">
              Short Note / Bio
            </label>
            <textarea
              name="bio"
              rows="3"
              value={formData.bio}
              onChange={handleChange}
              placeholder="How do you know each other?"
              className="w-full px-3 py-2 border border-[#e9e9e9] rounded focus:outline-none focus:border-[#244d3f]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded border border-[#e9e9e9] text-[#64748b] hover:bg-gray-50 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-[#244d3f] text-white font-semibold hover:bg-[#1b3b30]"
            >
              Save Friend
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
