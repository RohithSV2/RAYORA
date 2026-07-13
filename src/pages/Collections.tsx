import { useEffect, useState } from 'react';
import { Filter, X } from 'lucide-react';
import { supabase, type Product, formatINR } from '../lib/supabase';

const categories = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bangles', 'Bridal'];

export default function Collections() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCat, setActiveCat] = useState('All');
  const [selected, setSelected] = useState<Product | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
      setProducts(data || []);
      setLoading(false);
    })();
  }, []);

  const filtered = activeCat === 'All' ? products : products.filter((p) => p.category === activeCat);

  return (
    <div className="pt-24 pb-20 bg-[#0E0C09] min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 mt-8">
          <p className="text-gold tracking-[0.3em] text-sm mb-3">OUR JEWELLERY</p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#F5E6C8] font-light">Collections</h1>
          <div className="w-16 h-px bg-gold mx-auto mt-6" />
        </div>

        <div className="flex items-center justify-center gap-3 mb-12 flex-wrap">
          <Filter className="w-4 h-4 text-[#D4C9A8]/40" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-5 py-2 text-sm tracking-wide transition-all duration-300 ${
                activeCat === cat
                  ? 'bg-gold text-black'
                  : 'border border-gold/20 text-[#D4C9A8]/60 hover:border-gold hover:text-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => <div key={i} className="aspect-[3/4] bg-white/5 animate-pulse rounded" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p) => (
              <div key={p.id} className="group cursor-pointer" onClick={() => setSelected(p)}>
                <div className="aspect-[3/4] overflow-hidden bg-white/5 relative">
                  {p.image_url && (
                    <img src={p.image_url} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  )}
                  {p.status === 'Low Stock' && (
                    <span className="absolute top-4 left-4 bg-red-900/80 text-red-200 text-xs px-3 py-1 tracking-wide">Low Stock</span>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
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

        {!loading && filtered.length === 0 && (
          <p className="text-center text-[#D4C9A8]/40 py-20">No products in this category yet.</p>
        )}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-[#1a1610] max-w-4xl w-full grid md:grid-cols-2 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="aspect-square md:aspect-auto overflow-hidden">
              {selected.image_url && <img src={selected.image_url} alt={selected.name} className="w-full h-full object-cover" />}
            </div>
            <div className="p-8 relative">
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-[#D4C9A8]/40 hover:text-[#F5E6C8]">
                <X className="w-6 h-6" />
              </button>
              <p className="text-gold text-xs tracking-widest uppercase mb-2">{selected.category}</p>
              <h2 className="font-serif text-3xl text-[#F5E6C8] font-light mb-4">{selected.name}</h2>
              <p className="text-gold text-2xl mb-6">{formatINR(selected.price)}</p>
              <p className="text-[#D4C9A8]/60 leading-relaxed mb-6">{selected.description}</p>
              <div className="space-y-3 border-t border-gold/10 pt-6">
                <div className="flex justify-between text-sm">
                  <span className="text-[#D4C9A8]/40">Weight</span>
                  <span className="text-[#F5E6C8]">{selected.weight}g</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#D4C9A8]/40">Availability</span>
                  <span className={selected.status === 'In Stock' ? 'text-green-400' : 'text-orange-400'}>
                    {selected.status} ({selected.stock} left)
                  </span>
                </div>
              </div>
              <button
                onClick={() => { window.location.hash = '#/contact'; setSelected(null); }}
                className="w-full mt-8 py-4 bg-gold text-black font-medium tracking-wide hover:bg-gold-light transition-all"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
