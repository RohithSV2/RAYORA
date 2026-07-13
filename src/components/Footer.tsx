import { Diamond, Instagram, Facebook, Mail } from 'lucide-react';

export default function Footer() {
  const go = (href: string) => { window.location.hash = href; };

  return (
    <footer className="bg-[#0A0806] text-[#D4C9A8]/60 pt-16 pb-8 mt-20 border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Diamond className="w-5 h-5 text-gold" />
              <span className="text-xl font-serif tracking-[0.3em] text-[#F5E6C8] font-light">RAYORA</span>
            </div>
            <p className="text-sm leading-relaxed text-[#D4C9A8]/40">
              Crafting timeless jewellery. Where tradition meets contemporary artistry.
            </p>
          </div>

          <div>
            <h4 className="text-[#F5E6C8] font-medium mb-4 tracking-wide text-sm">EXPLORE</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => go('#/collections')} className="hover:text-gold transition-colors">Collections</button></li>
              <li><button onClick={() => go('#/custom-design')} className="hover:text-gold transition-colors">Custom Design</button></li>
              <li><button onClick={() => go('#/gallery')} className="hover:text-gold transition-colors">Gallery</button></li>
              <li><button onClick={() => go('#/careers')} className="hover:text-gold transition-colors">Careers</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#F5E6C8] font-medium mb-4 tracking-wide text-sm">CONTACT</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>hello@rayora.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#F5E6C8] font-medium mb-4 tracking-wide text-sm">FOLLOW US</h4>
            <div className="flex gap-3">
              {[Instagram, Facebook, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gold/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[#D4C9A8]/30">© 2026 RAYORA Jewellers. All rights reserved.</p>
          <p className="text-xs text-[#D4C9A8]/30">Crafted with passion in India</p>
        </div>
      </div>
    </footer>
  );
}
