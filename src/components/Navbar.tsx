import { useEffect, useState } from 'react';
import { Menu, X, Diamond } from 'lucide-react';

const links = [
  { label: 'Home', href: '#/' },
  { label: 'Collections', href: '#/collections' },
  { label: 'Custom Design', href: '#/custom-design' },
  { label: 'Gallery', href: '#/gallery' },
  { label: 'Careers', href: '#/careers' },
  { label: 'Our Story', href: '#/story' },
  { label: 'Contact', href: '#/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href: string) => {
    window.location.hash = href;
    setOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0E0C09]/95 backdrop-blur-md py-3 shadow-lg shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button onClick={() => go('#/')} className="flex items-center gap-2.5 group">
          <Diamond className="w-6 h-6 text-gold group-hover:rotate-180 transition-transform duration-700" />
          <span className="text-2xl font-serif tracking-[0.3em] text-[#F5E6C8] font-light">
            RAYORA
          </span>
        </button>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <button
              key={link.href}
              onClick={() => go(link.href)}
              className="text-sm tracking-wide text-[#D4C9A8]/80 hover:text-gold transition-colors duration-300 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </div>

        <button className="lg:hidden text-[#F5E6C8]" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-[#0E0C09] border-t border-gold/10 mt-3">
          <div className="px-6 py-4 flex flex-col gap-4">
            {links.map((link) => (
              <button
                key={link.href}
                onClick={() => go(link.href)}
                className="text-left text-sm tracking-wide text-[#D4C9A8]/80 hover:text-gold transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
