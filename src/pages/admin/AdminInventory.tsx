import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Search } from 'lucide-react';
import { supabase, type Product, formatINR } from '../../lib/supabase';

export default function AdminInventory() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Product | null>(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({
    name: '', category: '', weight: 0, price: 0, stock: 0, status: 'In Stock', image_url: '', description: '',
  });

  const load = async () => {
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    setProducts(data || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setForm({ name: '', category: '', weight: 0, price: 0, stock: 0, status: 'In Stock', image_url: '', description: '' });
    setAdding(true);
  };

  const openEdit = (p: Product) => {
    setForm({
      name: p.name, category: p.category, weight: p.weight, price: p.price,
      stock: p.stock, status: p.status, image_url: p.image_url || '', description: p.description || '',
    });
    setEditing(p);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) { await supabase.from('products').update(form).eq('id', editing.id); setEditing(null); }
    else { await supabase.from('products').insert(form); setAdding(false); }
    load();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this product?')) return;
    await supabase.from('products').delete().eq('id', id);
    load();
  };

  const formPanel = editing || adding;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-[#F5E6C8] font-light">Inventory</h1>
          <p className="text-[#D4C9A8]/40 text-sm mt-1">Manage your product catalogue</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-5 py-3 bg-gold text-black text-sm font-medium tracking-wide hover:bg-gold-light transition-all">
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4C9A8]/30" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..."
          className="w-full bg-transparent border border-gold/20 pl-10 pr-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none transition-colors" />
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-16 bg-white/5 animate-pulse rounded" />)}</div>
      ) : (
        <div className="border border-gold/10 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gold/10 text-left">
                <th className="p-4 text-[#D4C9A8]/40 text-xs tracking-widest uppercase">Product</th>
                <th className="p-4 text-[#D4C9A8]/40 text-xs tracking-widest uppercase">Category</th>
                <th className="p-4 text-[#D4C9A8]/40 text-xs tracking-widest uppercase">Price</th>
                <th className="p-4 text-[#D4C9A8]/40 text-xs tracking-widest uppercase">Stock</th>
                <th className="p-4 text-[#D4C9A8]/40 text-xs tracking-widest uppercase">Status</th>
                <th className="p-4 text-[#D4C9A8]/40 text-xs tracking-widest uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-gold/5 hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {p.image_url && <img src={p.image_url} alt={p.name} className="w-10 h-10 object-cover rounded" />}
                      <span className="text-[#F5E6C8] text-sm">{p.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-[#D4C9A8]/60 text-sm">{p.category}</td>
                  <td className="p-4 text-gold text-sm">{formatINR(p.price)}</td>
                  <td className="p-4 text-[#D4C9A8]/60 text-sm">{p.stock}</td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-1 ${p.status === 'In Stock' ? 'bg-green-900/40 text-green-300' : 'bg-orange-900/40 text-orange-300'}`}>{p.status}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(p)} className="text-[#D4C9A8]/40 hover:text-gold transition-colors"><Pencil className="w-4 h-4" /></button>
                      <button onClick={() => remove(p.id)} className="text-[#D4C9A8]/40 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {formPanel && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => { setEditing(null); setAdding(false); }}>
          <form onClick={(e) => e.stopPropagation()} onSubmit={save} className="bg-[#1a1610] w-full max-w-lg p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl text-[#F5E6C8]">{editing ? 'Edit Product' : 'Add Product'}</h2>
              <button type="button" onClick={() => { setEditing(null); setAdding(false); }} className="text-[#D4C9A8]/40 hover:text-[#F5E6C8]"><X className="w-6 h-6" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">NAME</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">CATEGORY</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full bg-[#1a1610] border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none">
                    <option value="">Select</option>
                    <option>Rings</option><option>Necklaces</option><option>Earrings</option><option>Bangles</option><option>Bridal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">STATUS</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full bg-[#1a1610] border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none">
                    <option>In Stock</option><option>Low Stock</option><option>Out of Stock</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">WEIGHT (g)</label>
                  <input type="number" step="0.01" value={form.weight} onChange={(e) => setForm({ ...form, weight: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">PRICE (₹)</label>
                  <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: parseInt(e.target.value) || 0 })}
                    className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">STOCK</label>
                  <input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: parseInt(e.target.value) || 0 })}
                    className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">IMAGE URL</label>
                <input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://..."
                  className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none" />
              </div>
              <div>
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">DESCRIPTION</label>
                <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none resize-none" />
              </div>
            </div>
            <button type="submit" className="w-full mt-6 py-4 bg-gold text-black font-medium tracking-wide hover:bg-gold-light transition-all">
              {editing ? 'Save Changes' : 'Add Product'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
