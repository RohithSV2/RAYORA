import { Diamond, Heart, Award, Users } from 'lucide-react';

export default function Story() {
  return (
    <div className="pt-24 pb-20 bg-[#0E0C09] min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 mt-8">
          <Diamond className="w-10 h-10 text-gold mx-auto mb-4" />
          <p className="text-gold tracking-[0.3em] text-sm mb-3">OUR HERITAGE</p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#F5E6C8] font-light">The RAYORA Story</h1>
          <div className="w-16 h-px bg-gold mx-auto mt-6" />
        </div>

        <div
          className="aspect-[16/9] bg-cover bg-center mb-12"
          style={{ backgroundImage: "url('https://images.pexels.com/photos/19869441/pexels-photo-19869441.jpeg?auto=compress&cs=tinysrgb&w=1200')" }}
        />

        <div className="prose prose-invert max-w-none">
          <h2 className="font-serif text-2xl text-[#F5E6C8] font-light mb-6">A Legacy of Craft</h2>
          <p className="text-[#D4C9A8]/60 leading-relaxed mb-6">
            RAYORA began as a small workshop with a big dream — to create jewellery that would be
            treasured for generations. Our founder started with a simple philosophy: every piece
            of jewellery should tell a story, and every story deserves to be crafted with
            uncompromising dedication.
          </p>
          <p className="text-[#D4C9A8]/60 leading-relaxed mb-12">
            That philosophy still guides everything we do. From our signature temple jewellery
            collections to bespoke bridal sets, each RAYORA piece is handcrafted by master
            artisans who have inherited their skills through generations. We blend traditional
            Indian techniques with contemporary design sensibilities to create jewellery that
            is both timeless and modern.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { icon: Heart, title: 'Passion', desc: 'Every piece is crafted with love and attention to the finest detail' },
            { icon: Award, title: 'Quality', desc: 'BIS Hallmark certified gold and ethically sourced gemstones' },
            { icon: Users, title: 'Community', desc: 'Supporting local artisans and preserving traditional craft' },
          ].map((v) => (
            <div key={v.title} className="text-center border border-gold/10 p-8 hover:border-gold/50 transition-colors">
              <v.icon className="w-10 h-10 text-gold mx-auto mb-4" />
              <h3 className="text-[#F5E6C8] font-medium text-lg mb-3">{v.title}</h3>
              <p className="text-[#D4C9A8]/50 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>

        <div className="border-l border-gold/30 pl-8 space-y-8">
          {[
            { year: '01', title: 'The Beginning', desc: 'RAYORA opens its first workshop with a vision for timeless craft' },
            { year: '02', title: 'Expansion', desc: 'Second showroom opens, introducing our signature bridal collection' },
            { year: '03', title: 'Recognition', desc: 'Awarded Best Jewellery Brand by the Gold Council' },
            { year: '04', title: 'Digital Era', desc: 'Launching our online platform to serve customers across India' },
          ].map((item) => (
            <div key={item.year} className="relative">
              <div className="absolute -left-[37px] top-1.5 w-3 h-3 rounded-full bg-gold" />
              <p className="text-gold font-serif text-2xl mb-1">{item.year}</p>
              <h3 className="text-[#F5E6C8] font-medium mb-1">{item.title}</h3>
              <p className="text-[#D4C9A8]/50 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
