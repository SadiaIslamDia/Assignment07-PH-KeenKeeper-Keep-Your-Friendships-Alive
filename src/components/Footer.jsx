// Footer matching the dark green Figma design
export default function Footer() {
  return (
    <footer className="bg-[#244d3f] text-white pt-16 pb-8 px-4 sm:px-8 lg:px-20">
      <div className="max-w-[1110px] mx-auto flex flex-col items-center">
        {/* Large white logo */}
        <img
          src="/assets/logo-xl.png"
          alt="KeenKeeper"
          className="h-10 sm:h-12 object-contain"
        />

        {/* Tagline */}
        <p className="text-center text-white/95 text-base mt-4 max-w-2xl">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
        </p>

        {/* Social Links */}
        <h3 className="text-xl font-medium mt-6 mb-4">Social Links</h3>
        <div className="flex items-center gap-3">
          <a
            href="#instagram"
            onClick={(e) => e.preventDefault()}
            aria-label="Instagram"
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:opacity-90 transition-opacity"
          >
            <img src="/assets/instagram.png" alt="Instagram" className="w-5 h-5 object-contain" />
          </a>
          <a
            href="#facebook"
            onClick={(e) => e.preventDefault()}
            aria-label="Facebook"
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:opacity-90 transition-opacity"
          >
            <img src="/assets/facebook.png" alt="Facebook" className="w-5 h-5 object-contain" />
          </a>
          <a
            href="#twitter"
            onClick={(e) => e.preventDefault()}
            aria-label="Twitter"
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:opacity-90 transition-opacity"
          >
            <img src="/assets/twitter.png" alt="Twitter" className="w-5 h-5 object-contain" />
          </a>
        </div>

        {/* Bottom bar */}
        <div className="w-full border-t border-[#1a8862] mt-10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm sm:text-base text-[#fafafa]">
          <p>© 2026 KeenKeeper. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:underline">
              Privacy Policy
            </a>
            <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:underline">
              Terms of Service
            </a>
            <a href="#cookies" onClick={(e) => e.preventDefault()} className="hover:underline">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
