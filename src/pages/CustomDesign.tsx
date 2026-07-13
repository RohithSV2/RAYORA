import { useState } from 'react';
import { Sparkles, Check } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function CustomDesign() {
  const [form, setForm] = useState({ name: '', email: '', jewellery_type: '', description: '', budget: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    const { error } = await supabase.from('custom_requests').insert(form);
    setSubmitting(false);
    if (error) setError('Something went wrong. Please try again.');
    else { setSuccess(true); setForm({ name: '', email: '', jewellery_type: '', description: '', budget: '' }); }
  };

  return (
    <div className="pt-24 pb-20 bg-[#0E0C09] min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12 mt-8">
          <Sparkles className="w-10 h-10 text-gold mx-auto mb-4" />
          <p className="text-gold tracking-[0.3em] text-sm mb-3">BESPOKE CREATIONS</p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#F5E6C8] font-light">Custom Design</h1>
          <div className="w-16 h-px bg-gold mx-auto mt-6" />
          <p className="text-[#D4C9A8]/60 mt-6 max-w-2xl mx-auto leading-relaxed">
            Every piece of jewellery tells a story. Share your vision with us and our master
            craftsmen will bring it to life. From concept to creation, we work with you every step
            of the way.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {[
            { step: '01', title: 'Share Your Vision', desc: 'Tell us about the piece you dream of' },
            { step: '02', title: 'Design Consultation', desc: 'Our designers create a sketch for you' },
            { step: '03', title: 'Crafting', desc: 'Master artisans bring it to life' },
            { step: '04', title: 'Delivery', desc: 'Your bespoke piece is delivered' },
          ].map((s) => (
            <div key={s.step} className="text-center border border-gold/10 p-6 hover:border-gold/50 transition-colors">
              <p className="text-gold font-serif text-3xl mb-3">{s.step}</p>
              <h3 className="text-[#F5E6C8] font-medium text-sm tracking-wide mb-2">{s.title}</h3>
              <p className="text-[#D4C9A8]/40 text-xs leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {success ? (
          <div className="text-center py-16 border border-gold/30 bg-gold/5">
            <Check className="w-16 h-16 text-gold mx-auto mb-4" />
            <h2 className="font-serif text-2xl text-[#F5E6C8] mb-3">Request Received!</h2>
            <p className="text-[#D4C9A8]/60 mb-6">Thank you for your interest. Our design team will contact you within 48 hours.</p>
            <button onClick={() => setSuccess(false)} className="px-6 py-3 border border-gold/20 text-[#F5E6C8] text-sm tracking-wide hover:border-gold hover:text-gold transition-all">
              Submit Another Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="border border-gold/10 p-8 md:p-10 max-w-2xl mx-auto">
            <h2 className="font-serif text-2xl text-[#F5E6C8] mb-6 text-center">Tell Us Your Vision</h2>
            {error && <p className="text-red-400 text-sm mb-4 text-center">{error}</p>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">FULL NAME *</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">EMAIL</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">JEWELLERY TYPE</label>
                <select value={form.jewellery_type} onChange={(e) => setForm({ ...form, jewellery_type: e.target.value })}
                  className="w-full bg-[#0E0C09] border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none transition-colors">
                  <option value="">Select type</option>
                  <option>Ring</option><option>Necklace</option><option>Earrings</option>
                  <option>Bangle/Bracelet</option><option>Bridal Set</option><option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">BUDGET RANGE</label>
                <select value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="w-full bg-[#0E0C09] border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none transition-colors">
                  <option value="">Select budget</option>
                  <option>Under ₹50,000</option><option>₹50,000 - ₹1,00,000</option>
                  <option>₹1,00,000 - ₹3,00,000</option><option>₹3,00,000 - ₹5,00,000</option>
                  <option>Above ₹5,00,000</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">DESCRIBE YOUR DESIGN *</label>
                <textarea required rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Tell us about the design you envision, materials, occasion, etc."
                  className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none transition-colors resize-none" />
              </div>
            </div>
            <button type="submit" disabled={submitting}
              className="w-full mt-6 py-4 bg-gold text-black font-medium tracking-wide hover:bg-gold-light transition-all disabled:opacity-50">
              {submitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
