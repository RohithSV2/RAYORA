import { useEffect, useState } from 'react';
import { Diamond, Sparkles, Award, Truck, ArrowRight } from 'lucide-react';
import { supabase, type Product, formatINR } from '../lib/supabase';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(6);
      setProducts(data || []);
      setLoading(false);
    })();
  }, []);

  const go = (href: string) => { window.location.hash = href; };

  return (
    <div>
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/32096882/pexels-photo-32096882.jpeg?auto=compress&cs=tinysrgb&w=1920')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0E0C09]" />
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <p className="text-gold tracking-[0.4em] text-sm mb-6 animate-fade-in-up">LUXURY JEWELLERY</p>
          <h1 className="font-serif text-5xl md:text-7xl text-[#F5E6C8] font-light leading-tight mb-6 animate-fade-in-up animation-delay-200">
            Adorn Your Story<br /><span className="text-gold">In Gold</span>
          </h1>
          <p className="text-[#D4C9A8]/70 text-lg leading-relaxed mb-10 animate-fade-in-up animation-delay-400">
            Handcrafted jewellery that celebrates life's most precious moments.
            Where heritage craftsmanship meets contemporary elegance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-600">
            <button
              onClick={() => go('#/collections')}
              className="px-8 py-4 bg-gold text-black font-medium tracking-wide hover:bg-gold-light transition-all duration-300 group flex items-center justify-center gap-2"
            >
              Explore Collections
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => go('#/custom-design')}
              className="px-8 py-4 border border-gold/40 text-[#F5E6C8] font-medium tracking-wide hover:border-gold hover:text-gold transition-all duration-300"
            >
              Custom Design
            </button>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-[#0A0806] py-12 border-y border-gold/10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: Award, title: 'BIS Hallmark', desc: 'Certified purity' },
            { icon: Diamond, title: 'Master Craftsmen', desc: 'Handcrafted' },
            { icon: Truck, title: 'Free Shipping', desc: 'Pan India' },
            { icon: Sparkles, title: 'Lifetime Polish', desc: 'Free service' },
          ].map((item) => (
            <div key={item.title} className="text-center">
              <item.icon className="w-8 h-8 text-gold mx-auto mb-3" />
              <h3 className="text-[#F5E6C8] text-sm font-medium tracking-wide">{item.title}</h3>
              <p className="text-[#D4C9A8]/40 text-xs mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured collection */}
      <section className="py-20 bg-[#0E0C09]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-gold tracking-[0.3em] text-sm mb-3">SIGNATURE PIECES</p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#F5E6C8] font-light">Featured Collection</h2>
            <div className="w-16 h-px bg-gold mx-auto mt-6" />
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="aspect-[3/4] bg-white/5 animate-pulse rounded" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {products.map((p) => (
                <div key={p.id} className="group cursor-pointer" onClick={() => go('#/collections')}>
                  <div className="aspect-[3/4] overflow-hidden bg-white/5 relative">
                    {p.image_url && (
                      <img src={p.image_url} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-6 left-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                      <button className="text-xs tracking-widest text-gold border border-gold px-4 py-2 hover:bg-gold hover:text-black transition-all">
                        VIEW DETAILS
                      </button>
                    </div>
                  </div>
                  <div className="pt-4 text-center">
                    <p className="text-[#D4C9A8]/40 text-xs tracking-widest uppercase mb-1">{p.category}</p>
                    <h3 className="text-[#F5E6C8] font-medium text-lg group-hover:text-gold transition-colors">{p.name}</h3>
                    <p className="text-gold mt-2">{formatINR(p.price)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <button onClick={() => go('#/collections')} className="inline-flex items-center gap-2 text-gold tracking-wide hover:gap-4 transition-all duration-300">
              View All Collections <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-[#0A0806]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-gold tracking-[0.3em] text-sm mb-3">SHOP BY CATEGORY</p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#F5E6C8] font-light">Our Collections</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { name: 'Rings', img: 'https://images.pexels.com/photos/998521/pexels-photo-998521.jpeg?auto=compress&cs=tinysrgb&w=800' },
              { name: 'Necklaces', img: 'https://images.pexels.com/photos/12217206/pexels-photo-12217206.jpeg?auto=compress&cs=tinysrgb&w=800' },
              { name: 'Earrings', img: 'https://images.pexels.com/photos/29415954/pexels-photo-29415954.jpeg?auto=compress&cs=tinysrgb&w=800' },
              { name: 'Bangles', img: 'https://images.pexels.com/photos/12194323/pexels-photo-12194323.jpeg?auto=compress&cs=tinysrgb&w=800' },
              { name: 'Bridal', img: 'https://images.pexels.com/photos/32077584/pexels-photo-32077584.jpeg?auto=compress&cs=tinysrgb&w=800' },
              { name: 'Custom', img: 'https://images.pexels.com/photos/8891950/pexels-photo-8891950.jpeg?auto=compress&cs=tinysrgb&w=800' },
            ].map((cat) => (
              <div key={cat.name} className="relative aspect-[4/3] overflow-hidden group cursor-pointer" onClick={() => go('#/collections')}>
                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-[#F5E6C8] font-serif text-2xl tracking-widest group-hover:text-gold transition-colors">{cat.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#1a1610] to-[#0E0C09]">
        <div className="max-w-4xl mx-auto text-center px-6">
          <Sparkles className="w-12 h-12 text-gold mx-auto mb-6" />
          <h2 className="font-serif text-3xl md:text-4xl text-[#F5E6C8] font-light mb-6">Dream It. We Craft It.</h2>
          <p className="text-[#D4C9A8]/60 text-lg mb-8 leading-relaxed">
            Bring us your vision and our master artisans will bring it to life.
            From engagement rings to heirloom necklaces, every piece tells a story.
          </p>
          <button onClick={() => go('#/custom-design')} className="px-8 py-4 bg-gold text-black font-medium tracking-wide hover:bg-gold-light transition-all duration-300">
            Start Your Custom Design
          </button>
        </div>
      </section>
    </div>
  );
}
