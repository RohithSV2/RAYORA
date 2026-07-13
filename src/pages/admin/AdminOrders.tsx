import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, ShoppingCart } from 'lucide-react';
import { supabase, type Order, formatINR } from '../../lib/supabase';

const statuses = ['Processing', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<Order | null>(null);
  const [form, setForm] = useState({ order_id: '', customer_name: '', product_name: '', amount: 0, status: 'Processing' });

  const load = async () => {
    const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
    setOrders(data || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      await supabase.from('orders').update(form).eq('id', editing.id);
      setEditing(null);
    } else {
      const orderId = form.order_id || `ORD-${String(Math.floor(Math.random() * 9000) + 1000)}`;
      await supabase.from('orders').insert({ ...form, order_id: orderId });
      setAdding(false);
    }
    setForm({ order_id: '', customer_name: '', product_name: '', amount: 0, status: 'Processing' });
    load();
  };

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('orders').update({ status }).eq('id', id);
    load();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this order?')) return;
    await supabase.from('orders').delete().eq('id', id);
    load();
  };

  const openAdd = () => { setForm({ order_id: '', customer_name: '', product_name: '', amount: 0, status: 'Processing' }); setAdding(true); };
  const openEdit = (o: Order) => {
    setForm({ order_id: o.order_id, customer_name: o.customer_name, product_name: o.product_name, amount: o.amount, status: o.status });
    setEditing(o);
  };

  const formPanel = editing || adding;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-[#F5E6C8] font-light">Orders</h1>
          <p className="text-[#D4C9A8]/40 text-sm mt-1">Manage customer orders</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-5 py-3 bg-gold text-black text-sm font-medium tracking-wide hover:bg-gold-light transition-all">
          <Plus className="w-4 h-4" /> Add Order
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-16 bg-white/5 animate-pulse rounded" />)}</div>
      ) : orders.length === 0 ? (
        <div className="text-center py-20 border border-gold/10">
          <ShoppingCart className="w-12 h-12 text-[#D4C9A8]/20 mx-auto mb-4" />
          <p className="text-[#D4C9A8]/40">No orders yet.</p>
        </div>
      ) : (
        <div className="border border-gold/10 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gold/10 text-left">
                <th className="p-4 text-[#D4C9A8]/40 text-xs tracking-widest uppercase">Order ID</th>
                <th className="p-4 text-[#D4C9A8]/40 text-xs tracking-widest uppercase">Customer</th>
                <th className="p-4 text-[#D4C9A8]/40 text-xs tracking-widest uppercase">Product</th>
                <th className="p-4 text-[#D4C9A8]/40 text-xs tracking-widest uppercase">Amount</th>
                <th className="p-4 text-[#D4C9A8]/40 text-xs tracking-widest uppercase">Status</th>
                <th className="p-4 text-[#D4C9A8]/40 text-xs tracking-widest uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-gold/5 hover:bg-white/5 transition-colors">
                  <td className="p-4 text-gold text-xs font-mono">{o.order_id}</td>
                  <td className="p-4 text-[#F5E6C8] text-sm">{o.customer_name}</td>
                  <td className="p-4 text-[#D4C9A8]/60 text-sm">{o.product_name}</td>
                  <td className="p-4 text-[#F5E6C8] text-sm">{formatINR(o.amount)}</td>
                  <td className="p-4">
                    <select value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)}
                      className={`bg-transparent border text-xs px-2 py-1 focus:outline-none ${
                        o.status === 'Delivered' ? 'border-green-500/50 text-green-300' :
                        o.status === 'Shipped' ? 'border-blue-500/50 text-blue-300' :
                        o.status === 'Confirmed' ? 'border-yellow-500/50 text-yellow-300' :
                        o.status === 'Cancelled' ? 'border-red-500/50 text-red-300' :
                        'border-orange-500/50 text-orange-300'
                      }`}>
                      {statuses.map((s) => <option key={s} value={s} className="bg-[#1a1610] text-[#F5E6C8]">{s}</option>)}
                    </select>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(o)} className="text-[#D4C9A8]/40 hover:text-gold transition-colors"><Pencil className="w-4 h-4" /></button>
                      <button onClick={() => remove(o.id)} className="text-[#D4C9A8]/40 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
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
          <form onClick={(e) => e.stopPropagation()} onSubmit={save} className="bg-[#1a1610] w-full max-w-md p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl text-[#F5E6C8]">{editing ? 'Edit Order' : 'Add Order'}</h2>
              <button type="button" onClick={() => { setEditing(null); setAdding(false); }} className="text-[#D4C9A8]/40 hover:text-[#F5E6C8]"><X className="w-6 h-6" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">CUSTOMER NAME *</label>
                <input required value={form.customer_name} onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
                  className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none" />
              </div>
              <div>
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">PRODUCT NAME *</label>
                <input required value={form.product_name} onChange={(e) => setForm({ ...form, product_name: e.target.value })}
                  className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none" />
              </div>
              <div>
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">AMOUNT (₹) *</label>
                <input required type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: parseInt(e.target.value) || 0 })}
                  className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none" />
              </div>
              <div>
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">STATUS</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full bg-[#1a1610] border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none">
                  {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <button type="submit" className="w-full mt-6 py-4 bg-gold text-black font-medium tracking-wide hover:bg-gold-light transition-all">
              {editing ? 'Save Changes' : 'Add Order'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
