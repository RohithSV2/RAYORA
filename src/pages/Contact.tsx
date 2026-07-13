import { useState } from 'react';
import { Mail, Check } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    const { error } = await supabase.from('inquiries').insert(form);
    setSubmitting(false);
    if (error) setError('Something went wrong. Please try again.');
    else { setSuccess(true); setForm({ name: '', email: '', type: '', message: '' }); }
  };

  return (
    <div className="pt-24 pb-20 bg-[#0E0C09] min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12 mt-8">
          <Mail className="w-10 h-10 text-gold mx-auto mb-4" />
          <p className="text-gold tracking-[0.3em] text-sm mb-3">GET IN TOUCH</p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#F5E6C8] font-light">Contact Us</h1>
          <div className="w-16 h-px bg-gold mx-auto mt-6" />
        </div>

        <div className="flex justify-center mb-12">
          <div className="border border-gold/10 p-8 text-center hover:border-gold/50 transition-colors max-w-sm w-full">
            <Mail className="w-8 h-8 text-gold mx-auto mb-4" />
            <h3 className="text-[#F5E6C8] font-medium mb-3">Email Us</h3>
            <p className="text-[#D4C9A8]/50 text-sm">hello@rayora.com</p>
            <p className="text-[#D4C9A8]/50 text-sm">support@rayora.com</p>
          </div>
        </div>

        {success ? (
          <div className="text-center py-16 border border-gold/30 bg-gold/5">
            <Check className="w-16 h-16 text-gold mx-auto mb-4" />
            <h2 className="font-serif text-2xl text-[#F5E6C8] mb-3">Message Sent!</h2>
            <p className="text-[#D4C9A8]/60 mb-6">We will get back to you within 24 hours.</p>
            <button onClick={() => setSuccess(false)} className="px-6 py-3 border border-gold/20 text-[#F5E6C8] text-sm tracking-wide hover:border-gold hover:text-gold transition-all">
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="border border-gold/10 p-8 md:p-10 max-w-2xl mx-auto">
            <h2 className="font-serif text-2xl text-[#F5E6C8] mb-6 text-center">Send a Message</h2>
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
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">INQUIRY TYPE</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full bg-[#0E0C09] border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none transition-colors">
                  <option value="">Select type</option>
                  <option>General Inquiry</option><option>Product Inquiry</option><option>Bridal Set</option>
                  <option>Custom Design</option><option>Repair / Service</option><option>Careers</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">MESSAGE *</label>
                <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we help you?"
                  className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none transition-colors resize-none" />
              </div>
            </div>
            <button type="submit" disabled={submitting}
              className="w-full mt-6 py-4 bg-gold text-black font-medium tracking-wide hover:bg-gold-light transition-all disabled:opacity-50">
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
