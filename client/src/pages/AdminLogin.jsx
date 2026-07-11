import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
    } else {
      navigate('/admin');
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-[2rem] border border-stone-200/70 bg-white/90 p-8 shadow-[0_18px_50px_rgba(28,26,23,0.06)]">
      <h1 className="text-3xl text-maroon">Admin login</h1>
      <p className="mt-3 text-stone-700">Use your Supabase admin credentials to manage the site.</p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input className="w-full rounded-2xl border border-stone-300 bg-cream/60 p-3 outline-none transition-all duration-200 focus:border-gold focus:ring-2 focus:ring-gold/20" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="w-full rounded-2xl border border-stone-300 bg-cream/60 p-3 outline-none transition-all duration-200 focus:border-gold focus:ring-2 focus:ring-gold/20" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button className="btn-primary w-full">Sign in</button>
      </form>
      {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
