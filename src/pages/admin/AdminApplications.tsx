import { useEffect, useState } from 'react';
import { Briefcase, X, Mail, ExternalLink, Check } from 'lucide-react';
import { supabase, type Application } from '../../lib/supabase';

export default function AdminApplications() {
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Application | null>(null);
  const [filter, setFilter] = useState('All');

  const load = async () => {
    const { data } = await supabase.from('applications').select('*').order('created_at', { ascending: false });
    setApps(data || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('applications').update({ status }).eq('id', id);
    if (selected?.id === id) setSelected({ ...selected, status });
    load();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this application?')) return;
    await supabase.from('applications').delete().eq('id', id);
    setSelected(null);
    load();
  };

  const filtered = filter === 'All' ? apps : apps.filter((a) => a.status === filter);

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-[#F5E6C8] font-light">Designer Applications</h1>
        <p className="text-[#D4C9A8]/40 text-sm mt-1">Review and hire jewellery designers</p>
      </div>

      <div className="flex gap-2 mb-6">
        {['All', 'Pending', 'Reviewed', 'Hired', 'Rejected'].map((f) => (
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
          <Briefcase className="w-12 h-12 text-[#D4C9A8]/20 mx-auto mb-4" />
          <p className="text-[#D4C9A8]/40">No applications found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((a) => (
            <div key={a.id} className="border border-gold/10 p-5 hover:border-gold/30 transition-colors cursor-pointer" onClick={() => setSelected(a)}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[#F5E6C8] font-medium text-sm">{a.first_name} {a.last_name}</span>
                    {a.role && <span className="text-gold text-xs px-2 py-0.5 bg-gold/10">{a.role}</span>}
                  </div>
                  <p className="text-[#D4C9A8]/50 text-sm truncate">{a.cover_letter}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-[#D4C9A8]/30">
                    {a.experience && <span>{a.experience}</span>}
                    {a.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{a.email}</span>}
                  </div>
                </div>
                <span className={`text-xs px-2 py-1 shrink-0 ${
                  a.status === 'Pending' ? 'bg-blue-900/40 text-blue-300' :
                  a.status === 'Reviewed' ? 'bg-yellow-900/40 text-yellow-300' :
                  a.status === 'Hired' ? 'bg-green-900/40 text-green-300' :
                  'bg-red-900/40 text-red-300'
                }`}>{a.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-[#1a1610] w-full max-w-lg p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl text-[#F5E6C8]">Application Details</h2>
              <button onClick={() => setSelected(null)} className="text-[#D4C9A8]/40 hover:text-[#F5E6C8]"><X className="w-6 h-6" /></button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-1">NAME</p><p className="text-[#F5E6C8]">{selected.first_name} {selected.last_name}</p></div>
                <div><p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-1">ROLE</p><p className="text-gold">{selected.role}</p></div>
                <div><p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-1">EMAIL</p><p className="text-[#F5E6C8] flex items-center gap-1"><Mail className="w-3 h-3" />{selected.email}</p></div>
                <div><p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-1">EXPERIENCE</p><p className="text-[#F5E6C8]">{selected.experience}</p></div>
              </div>
              {selected.portfolio && (
                <div>
                  <p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-1">PORTFOLIO</p>
                  <a href={selected.portfolio.startsWith('http') ? selected.portfolio : `https://${selected.portfolio}`} target="_blank" rel="noopener noreferrer"
                    className="text-gold flex items-center gap-1 hover:underline">
                    {selected.portfolio} <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
              <div><p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-1">COVER LETTER</p><p className="text-[#D4C9A8]/70 leading-relaxed">{selected.cover_letter}</p></div>
              <div>
                <p className="text-[#D4C9A8]/40 text-xs tracking-wide mb-2">STATUS</p>
                <div className="flex gap-2 flex-wrap">
                  {['Pending', 'Reviewed', 'Hired', 'Rejected'].map((s) => (
                    <button key={s} onClick={() => updateStatus(selected.id, s)}
                      className={`px-4 py-2 text-xs tracking-wide transition-all ${selected.status === s ? 'bg-gold text-black' : 'border border-gold/20 text-[#D4C9A8]/60 hover:border-gold hover:text-gold'}`}>
                      {s === 'Hired' && <Check className="w-3 h-3 inline mr-1" />}{s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button onClick={() => remove(selected.id)} className="w-full mt-6 py-3 border border-red-500/30 text-red-400 text-sm tracking-wide hover:bg-red-500/10 transition-all">
              Delete Application
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
