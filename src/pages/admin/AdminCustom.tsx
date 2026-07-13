import { useEffect, useState } from 'react';
import { Sparkles, X, Mail } from 'lucide-react';
import { supabase, type CustomRequest } from '../../lib/supabase';

export default function AdminCustom() {
  const [requests, setRequests] = useState<CustomRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<CustomRequest | null>(null);
  const [filter, setFilter] = useState('All');

  const load = async () => {
    const { data } = await supabase.from('custom_requests').select('*').order('created_at', { ascending: false });
    setRequests(data || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('custom_requests').update({ status }).eq('id', id);
    if (selected?.id === id) setSelected({ ...selected, status });
    load();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this request?')) return;
    await supabase.from('custom_requests').delete().eq('id', id);
    setSelected(null);
    load();
  };

  const filtered = filter === 'All' ? requests : requests.filter((r) => r.status === filter);

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-[#F5E6C8] font-light">Custom Requests</h1>
        <p className="text-[#D4C9A8]/40 text-sm mt-1">Bespoke jewellery design requests</p>
      </div>

      <div className="flex gap-2 mb-6">
        {['All', 'New', 'In Progress', 'Completed', 'Closed'].map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2 text-sm tracking-wide transition-all ${filter === f ? 'bg-gold text-black' : 'border border-gold/20 text-[#D4C9A8]/60 hover:border-gold hover:text-gold'}`}>
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="h-20 bg-white/5 animate-pulse rounded" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 border border-gold/10">
          <Sparkles className="w-12 h-12 text-[#D4C9A8]/20 mx-auto mb-4" />
          <p className="text-[#D4C9A8]/40">No custom requests found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((r) => (
            <div key={r.id} className="border border-gold/10 p-5 hover:border-gold/30 transition-colors cursor-pointer" onClick={() => setSelected(r)}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[#F5E6C8] font-medium text-sm">{r.name}</span>
                    {r.jewellery_type && <span className="text-gold text-xs px-2 py-0.5 bg-gold/10">{r.jewellery_type}</span>}
                    {r.budget && <span className="text-[#D4C9A8]/30 text-xs">{r.budget}</span>}
                  </div>
                  <p className="text-[#D4C9A8]/50 text-sm truncate">{r.description}</p>
                </div>
                <span className={`text-xs px-2 py-1 shrink-0 ${
                  r.status === 'New' ? 'bg-blue-900/40 text-blue-300' :
                  r.status === 'In Progress' ? 'bg-yellow-900/40 text-yellow-300' :
                  r.status === 'Completed' ? 'bg-green-900/40 text-green-300' :
                  'bg-white/10 text-[#D4C9A8]/40'
                }`}>{r.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-[#1a1610] w-full max-w-lg p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl text-[#F5E6C8]">Request Details</h2>
              <button onClick={() => setSelected(null)} className="text-[#D4C9A8]/40 hover:text-[#F5E6C8]"><X className="w-6 h-6" /></button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-1">NAME</p><p className="text-[#F5E6C8]">{selected.name}</p></div>
                <div><p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-1">JEWELLERY TYPE</p><p className="text-gold">{selected.jewellery_type}</p></div>
                <div><p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-1">EMAIL</p><p className="text-[#F5E6C8] flex items-center gap-1"><Mail className="w-3 h-3" />{selected.email}</p></div>
                <div><p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-1">BUDGET</p><p className="text-[#F5E6C8]">{selected.budget}</p></div>
              </div>
              <div><p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-1">DESCRIPTION</p><p className="text-[#D4C9A8]/70 leading-relaxed">{selected.description}</p></div>
              <div>
                <p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-2">STATUS</p>
                <div className="flex gap-2 flex-wrap">
                  {['New', 'In Progress', 'Completed', 'Closed'].map((s) => (
                    <button key={s} onClick={() => updateStatus(selected.id, s)}
                      className={`px-4 py-2 text-xs tracking-wide transition-all ${selected.status === s ? 'bg-gold text-black' : 'border border-gold/20 text-[#D4C9A8]/60 hover:border-gold hover:text-gold'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button onClick={() => remove(selected.id)} className="w-full mt-6 py-3 border border-red-500/30 text-red-400 text-sm tracking-wide hover:bg-red-500/10 transition-all">
              Delete Request
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
