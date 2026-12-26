import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiHome, FiClock, FiTrendingUp, FiMenu, FiX } from 'react-icons/fi';

// Top navigation bar matching the Figma design
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { to: '/', label: 'Home', icon: <FiHome className="w-5 h-5" /> },
    { to: '/timeline', label: 'Timeline', icon: <FiClock className="w-5 h-5" /> },
    { to: '/stats', label: 'Stats', icon: <FiTrendingUp className="w-5 h-5" /> },
  ];

  const linkClass = ({ isActive }) =>
    `flex items-center gap-1.5 px-4 py-2.5 rounded text-base transition-colors ${
      isActive
        ? 'bg-[#244d3f] text-white font-semibold'
        : 'bg-white text-[#64748b] hover:text-[#1f2937] font-medium'
    }`;

  return (
    <header className="bg-white border-b border-[#e9e9e9] sticky top-0 z-40">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-20 h-[78px] flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-1 text-2xl tracking-tight">
          <span className="font-extrabold text-[#1f2937]">Keen</span>
          <span className="font-semibold text-[#244d3f]">Keeper</span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden sm:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="sm:hidden p-2 rounded text-[#1f2937] hover:bg-gray-100"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Links */}
      {menuOpen && (
        <nav className="sm:hidden bg-white border-t border-[#e9e9e9] px-4 py-3 flex flex-col gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={linkClass}
              onClick={() => setMenuOpen(false)}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
