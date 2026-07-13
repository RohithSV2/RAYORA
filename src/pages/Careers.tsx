import { useState } from 'react';
import { Briefcase, Check, Upload } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Careers() {
  const [form, setForm] = useState({
    first_name: '', last_name: '', email: '', role: '', experience: '', portfolio: '', cover_letter: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setSubmitting(true);
  setError('');

  const submissionData = {
    name: `${form.first_name} ${form.last_name}`,
    email: form.email,

    title: "Designer Application",

    category: "Career",

    description: form.cover_letter,

    jewellery_type: form.role,

    material: form.experience,

    file_url: form.portfolio,

    status: "pending"
  };


  const { error } = await supabase
    .from('submissions')
    .insert(submissionData);


  setSubmitting(false);


  if (error) {
    console.log(error);
    setError('Something went wrong. Please try again.');
  } 
  else {
    setSuccess(true);

    setForm({
      first_name: '',
      last_name: '',
      email: '',
      role: '',
      experience: '',
      portfolio: '',
      cover_letter: '',
    });
  }
};

  return (
    <div className="pt-24 pb-20 bg-[#0E0C09] min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12 mt-8">
          <Briefcase className="w-10 h-10 text-gold mx-auto mb-4" />
          <p className="text-gold tracking-[0.3em] text-sm mb-3">JOIN OUR TEAM</p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#F5E6C8] font-light">Careers</h1>
          <div className="w-16 h-px bg-gold mx-auto mt-6" />
          <p className="text-[#D4C9A8]/60 mt-6 max-w-2xl mx-auto leading-relaxed">
            Are you a jewellery designer with a passion for craft? Apply to join RAYORA and
            showcase your talent. We review every portfolio carefully and hire designers
            whose work resonates with our heritage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { title: 'Senior Jewellery Designer', exp: '5+ years', desc: 'Lead design projects from concept to production' },
            { title: 'CAD Jewellery Specialist', exp: '3-5 years', desc: 'Create 3D models for casting and prototyping' },
            { title: 'Junior Designer', exp: '0-1 year', desc: 'Assist senior designers and learn the craft' },
          ].map((pos) => (
            <div key={pos.title} className="border border-gold/10 p-6 hover:border-gold/50 transition-colors">
              <h3 className="text-[#F5E6C8] font-medium text-lg mb-2">{pos.title}</h3>
              <p className="text-gold text-xs tracking-wide mb-3">{pos.exp}</p>
              <p className="text-[#D4C9A8]/50 text-sm leading-relaxed">{pos.desc}</p>
            </div>
          ))}
        </div>

        {success ? (
          <div className="text-center py-16 border border-gold/30 bg-gold/5">
            <Check className="w-16 h-16 text-gold mx-auto mb-4" />
            <h2 className="font-serif text-2xl text-[#F5E6C8] mb-3">Application Submitted!</h2>
            <p className="text-[#D4C9A8]/60 mb-6">Thank you for your interest in joining RAYORA. We will review your portfolio and get back to you soon.</p>
            <button onClick={() => setSuccess(false)} className="px-6 py-3 border border-gold/20 text-[#F5E6C8] text-sm tracking-wide hover:border-gold hover:text-gold transition-all">
              Submit Another Application
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="border border-gold/10 p-8 md:p-10 max-w-2xl mx-auto">
            <h2 className="font-serif text-2xl text-[#F5E6C8] mb-2 text-center">Designer Application</h2>
            <p className="text-[#D4C9A8]/40 text-sm text-center mb-6">Submit your portfolio and our team will review your designs</p>
            {error && <p className="text-red-400 text-sm mb-4 text-center">{error}</p>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">FIRST NAME *</label>
                <input required value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })}
                  className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">LAST NAME</label>
                <input value={form.last_name} onChange={(e) => setForm({ ...form, last_name: e.target.value })}
                  className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none transition-colors" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">EMAIL *</label>
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">ROLE *</label>
                <select required value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full bg-[#0E0C09] border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none transition-colors">
                  <option value="">Select role</option>
                  <option>Senior Jewellery Designer</option><option>CAD Jewellery Specialist</option>
                  <option>Junior Designer</option><option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">EXPERIENCE</label>
                <select value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })}
                  className="w-full bg-[#0E0C09] border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none transition-colors">
                  <option value="">Select experience</option>
                  <option>Fresher (0-1 year)</option><option>1-3 years</option><option>3-5 years</option>
                  <option>5+ years</option><option>10+ years</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">PORTFOLIO LINK (Behance, Drive, etc.)</label>
                <input value={form.portfolio} onChange={(e) => setForm({ ...form, portfolio: e.target.value })} placeholder="https://..."
                  className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none transition-colors" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[#D4C9A8]/50 text-xs tracking-wide mb-2">COVER LETTER / DESIGN PHILOSOPHY *</label>
                <textarea required rows={5} value={form.cover_letter} onChange={(e) => setForm({ ...form, cover_letter: e.target.value })}
                  placeholder="Tell us about your design philosophy, inspirations, and notable work..."
                  className="w-full bg-transparent border border-gold/20 px-4 py-3 text-[#F5E6C8] text-sm focus:border-gold focus:outline-none transition-colors resize-none" />
              </div>
            </div>
            <div className="flex items-center gap-2 text-[#D4C9A8]/30 text-xs mt-4">
              <Upload className="w-4 h-4" /><span>Portfolio links preferred. File uploads coming soon.</span>
            </div>
            <button type="submit" disabled={submitting}
              className="w-full mt-6 py-4 bg-gold text-black font-medium tracking-wide hover:bg-gold-light transition-all disabled:opacity-50">
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
