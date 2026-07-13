import { useEffect, useState } from 'react';
import { Mail, MessageSquare, X } from 'lucide-react';
import { supabase, type Inquiry } from '../../lib/supabase';

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [filter, setFilter] = useState('All');

  const load = async () => {
    const { data } = await supabase.from('inquiries').select('*').order('created_at', { ascending: false });
    setInquiries(data || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('inquiries').update({ status }).eq('id', id);
    if (selected?.id === id) setSelected({ ...selected, status });
    load();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this inquiry?')) return;
    await supabase.from('inquiries').delete().eq('id', id);
    setSelected(null);
    load();
  };

  const filtered = filter === 'All' ? inquiries : inquiries.filter((i) => i.status === filter);

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-[#F5E6C8] font-light">Inquiries</h1>
        <p className="text-[#D4C9A8]/40 text-sm mt-1">Customer messages and queries</p>
      </div>

      <div className="flex gap-2 mb-6">
        {['All', 'New', 'Replied', 'Closed'].map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2 text-sm tracking-wide transition-all ${filter === f ? 'bg-gold text-black' : 'border border-gold/20 text-[#D4C9A8]/60 hover:border-gold hover:text-gold'}`}>
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-20 bg-white/5 animate-pulse rounded" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 border border-gold/10">
          <MessageSquare className="w-12 h-12 text-[#D4C9A8]/20 mx-auto mb-4" />
          <p className="text-[#D4C9A8]/40">No inquiries found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((inq) => (
            <div key={inq.id} className="border border-gold/10 p-5 hover:border-gold/30 transition-colors cursor-pointer" onClick={() => setSelected(inq)}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[#F5E6C8] font-medium text-sm">{inq.name}</span>
                    {inq.type && <span className="text-gold text-xs px-2 py-0.5 bg-gold/10">{inq.type}</span>}
                  </div>
                  <p className="text-[#D4C9A8]/50 text-sm truncate">{inq.message}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-[#D4C9A8]/30">
                    {inq.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{inq.email}</span>}
                  </div>
                </div>
                <span className={`text-xs px-2 py-1 shrink-0 ${
                  inq.status === 'New' ? 'bg-blue-900/40 text-blue-300' :
                  inq.status === 'Replied' ? 'bg-green-900/40 text-green-300' :
                  'bg-white/10 text-[#D4C9A8]/40'
                }`}>{inq.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-[#1a1610] w-full max-w-lg p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl text-[#F5E6C8]">Inquiry Details</h2>
              <button onClick={() => setSelected(null)} className="text-[#D4C9A8]/40 hover:text-[#F5E6C8]"><X className="w-6 h-6" /></button>
            </div>
            <div className="space-y-4">
              <div><p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-1">NAME</p><p className="text-[#F5E6C8]">{selected.name}</p></div>
              {selected.email && <div><p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-1">EMAIL</p><p className="text-[#F5E6C8]">{selected.email}</p></div>}
              {selected.type && <div><p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-1">TYPE</p><p className="text-gold">{selected.type}</p></div>}
              <div><p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-1">MESSAGE</p><p className="text-[#D4C9A8]/70 leading-relaxed">{selected.message}</p></div>
              <div>
                <p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-2">STATUS</p>
                <select value={selected.status} onChange={(e) => updateStatus(selected.id, e.target.value)}
                  className="w-full bg-[#1a1610] border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none">
                  <option value="New">New</option><option value="Replied">Replied</option><option value="Closed">Closed</option>
                </select>
              </div>
            </div>
            <button onClick={() => remove(selected.id)} className="w-full mt-6 py-3 border border-red-500/30 text-red-400 text-sm tracking-wide hover:bg-red-500/10 transition-all">
              Delete Inquiry
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
