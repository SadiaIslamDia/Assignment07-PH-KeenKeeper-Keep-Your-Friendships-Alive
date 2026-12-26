import { createContext, useContext, useEffect, useState } from 'react';

const AppContext = createContext(null);

// Helper to format today's date nicely (e.g., "Dec 26, 2026")
function formatToday() {
  return new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

// Helper to calculate a future date string from today + days
function formatNextDueDate(days) {
  const date = new Date();
  date.setDate(date.getDate() + Number(days));
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function AppProvider({ children }) {
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeline, setTimeline] = useState(() => {
    // Load saved timeline entries from localStorage if available
    const saved = localStorage.getItem('keenkeeper_timeline');
    return saved ? JSON.parse(saved) : [];
  });

  // Fetch friends data from public/friends.json
  useEffect(() => {
    fetch('/friends.json')
      .then((res) => res.json())
      .then((data) => {
        setFriends(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  // Save timeline changes to localStorage
  useEffect(() => {
    localStorage.setItem('keenkeeper_timeline', JSON.stringify(timeline));
  }, [timeline]);

  // Add a new friend from the "Add a Friend" modal
  const addFriend = (friendData) => {
    const goalDays = Number(friendData.goal) || 30;
    const newFriend = {
      id: Date.now(),
      name: friendData.name,
      email: friendData.email,
      picture:
        friendData.picture ||
        `https://ui-avatars.com/api/?name=${encodeURIComponent(friendData.name)}&background=244d3f&color=ffffff`,
      days_since_contact: 0,
      status: 'on-track',
      tags: friendData.tags
        ? friendData.tags.split(',').map((t) => t.trim()).filter(Boolean)
        : ['friend'],
      bio: friendData.bio || 'Meaningful connection added to KeenKeeper.',
      goal: goalDays,
      next_due_date: formatNextDueDate(goalDays),
    };
    setFriends((prev) => [newFriend, ...prev]);
  };

  // Update a friend's contact goal in days
  const updateFriendGoal = (friendId, newGoal) => {
    const goalNumber = Number(newGoal);
    if (!goalNumber || goalNumber < 1) return;

    setFriends((prev) =>
      prev.map((friend) =>
        friend.id === Number(friendId)
          ? { ...friend, goal: goalNumber }
          : friend
      )
    );
  };

  // Log a Call, Text, or Video check-in and add it to the timeline
  const addCheckIn = (friendId, friendName, type) => {
    const entry = {
      id: Date.now(),
      friendId: Number(friendId),
      friendName,
      type, // "Call", "Text", or "Video"
      title: `${type} with ${friendName}`,
      date: formatToday(),
      timestamp: new Date().toISOString(),
    };

    setTimeline((prev) => [entry, ...prev]);

    // Reset days since contact and mark friend as on-track
    setFriends((prev) =>
      prev.map((friend) =>
        friend.id === Number(friendId)
          ? {
              ...friend,
              days_since_contact: 0,
              status: 'on-track',
              next_due_date: formatNextDueDate(friend.goal),
            }
          : friend
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        friends,
        loading,
        timeline,
        addFriend,
        updateFriendGoal,
        addCheckIn,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
