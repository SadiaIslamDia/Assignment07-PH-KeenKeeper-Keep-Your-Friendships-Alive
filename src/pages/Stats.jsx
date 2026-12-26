import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../context/AppContext';

const INTERACTION_TYPES = [
  { name: 'Text', color: '#7e35e1' },
  { name: 'Call', color: '#244d3f' },
  { name: 'Video', color: '#37a163' },
];

export default function Stats() {
  const { timeline } = useApp();

  // Count how many Call, Text, and Video interactions exist in the timeline
  const chartData = INTERACTION_TYPES.map((item) => ({
    name: item.name,
    color: item.color,
    value: timeline.filter((entry) => entry.type === item.name).length,
  }));

  const totalInteractions = timeline.length;

  return (
    <section className="max-w-[1110px] mx-auto px-4 sm:px-6 lg:px-0 py-12 sm:py-20">
      <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#1f2937]">
        Friendship Analytics
      </h1>

      <div className="bg-white rounded-lg p-8 mt-6 border border-[#e9e9e9]/60">
        <h2 className="text-xl font-medium text-[#244d3f]">
          By Interaction Type
        </h2>

        {totalInteractions === 0 ? (
          <div className="py-16 text-center">
            <p className="text-[#64748b] text-base max-w-md mx-auto">
              No interactions recorded yet. Check in with a friend using Call, Text, or Video to see your analytics here.
            </p>
            <Link
              to="/"
              className="inline-block mt-6 px-5 py-2.5 rounded bg-[#244d3f] text-white font-semibold hover:bg-[#1b3b30] transition-colors"
            >
              Go to Friends
            </Link>
          </div>
        ) : (
          <div className="mt-6">
            <div className="w-full h-[270px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={105}
                    paddingAngle={2}
                  >
                    {chartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Custom Legend matching the Figma design */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-4">
              {chartData.map((item) => (
                <div key={item.name} className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-[#64748b]">
                    {item.name} ({item.value})
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
