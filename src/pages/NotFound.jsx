import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';

// Friendly 404 page for unknown or invalid routes
export default function NotFound() {
  return (
    <section className="max-w-[1110px] mx-auto px-4 sm:px-6 py-24 text-center">
      <p className="text-6xl font-extrabold text-[#244d3f]">404</p>
      <h1 className="text-3xl font-bold text-[#1f2937] mt-4">Page Not Found</h1>
      <p className="text-[#64748b] mt-2 max-w-md mx-auto">
        The page you are looking for does not exist or may have been moved. Let&apos;s get you back to your friends.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 mt-8 px-5 py-3 rounded bg-[#244d3f] text-white font-semibold hover:bg-[#1b3b30] transition-colors"
      >
        <FiArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>
    </section>
  );
}
