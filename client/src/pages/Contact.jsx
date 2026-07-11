import { useState } from 'react';
import RevealSection from '../components/RevealSection';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('Sending...');

    const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (res.ok) {
      setStatus('Thanks! Your message was sent.');
      setForm({ name: '', email: '', phone: '', message: '' });
    } else {
      setStatus(data.error || 'Something went wrong.');
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <RevealSection>
        <section className="section-shell">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">Get in touch</p>
          <h1 className="mt-3 text-3xl text-maroon sm:text-4xl">Contact us</h1>
          <p className="mt-4 text-lg leading-8 text-stone-700">We'd love to hear from you. Share your plans and we'll make sure your evening feels effortless.</p>
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-2xl border border-stone-300 bg-cream/60 p-3 text-charcoal outline-none transition-all duration-200 focus:border-gold focus:ring-2 focus:ring-gold/20" placeholder="Name" />
            <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-2xl border border-stone-300 bg-cream/60 p-3 text-charcoal outline-none transition-all duration-200 focus:border-gold focus:ring-2 focus:ring-gold/20" placeholder="Email" />
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-2xl border border-stone-300 bg-cream/60 p-3 text-charcoal outline-none transition-all duration-200 focus:border-gold focus:ring-2 focus:ring-gold/20" placeholder="Phone" />
            <textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="min-h-32 w-full rounded-2xl border border-stone-300 bg-cream/60 p-3 text-charcoal outline-none transition-all duration-200 focus:border-gold focus:ring-2 focus:ring-gold/20" placeholder="Message" />
            <button className="btn-primary">Send inquiry</button>
          </form>
          {status ? <p className="mt-4 text-sm text-stone-700">{status}</p> : null}
        </section>
      </RevealSection>

      <RevealSection className="space-y-6">
        <div className="rounded-[2rem] bg-maroon p-8 text-cream shadow-[0_18px_50px_rgba(28,26,23,0.12)]">
          <h2 className="text-2xl">Visit us</h2>
          <p className="mt-4 text-lg leading-8 text-cream/90">123 Market Street<br />Chicago, IL 60601</p>
          <p className="mt-3 text-lg">(312) 555-0148</p>
          <p className="mt-3 text-lg">Open daily 11:00 AM – 10:00 PM</p>
        </div>
        <div className="section-shell">
          <h2 className="text-2xl text-maroon">Our location</h2>
          <p className="mt-4 text-lg leading-8 text-stone-700">We are located in the heart of downtown, just steps from the riverwalk and the city’s best evening strolls.</p>
        </div>
      </RevealSection>
    </div>
  );
}
