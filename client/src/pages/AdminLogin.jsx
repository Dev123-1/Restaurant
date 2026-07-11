import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { clearAdminSession, saveAdminSession } from '../lib/adminAuth';

const fallbackEmail = import.meta.env.VITE_ADMIN_EMAIL || 'yourgmail@gmail.com';
const fallbackPassword = import.meta.env.VITE_ADMIN_PASSWORD || 'yourpassword!';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (email.trim().toLowerCase() === fallbackEmail.trim().toLowerCase() && password === fallbackPassword) {
      saveAdminSession({ access_token: 'demo-admin-token', user: { email: fallbackEmail } });
      navigate('/admin');
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      clearAdminSession();
      setError(error.message);
    } else {
      if (data.session) {
        saveAdminSession(data.session);
      }
      navigate('/admin');
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-[2rem] border border-stone-200/70 bg-white/90 p-8 shadow-[0_18px_50px_rgba(28,26,23,0.06)]">
      <h1 className="text-3xl text-maroon">Admin login</h1>
      <p className="mt-3 text-stone-700">Use your Supabase admin credentials or the demo credentials below to manage the site.</p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input className="w-full rounded-2xl border border-stone-300 bg-cream/60 p-3 outline-none transition-all duration-200 focus:border-gold focus:ring-2 focus:ring-gold/20" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="w-full rounded-2xl border border-stone-300 bg-cream/60 p-3 outline-none transition-all duration-200 focus:border-gold focus:ring-2 focus:ring-gold/20" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button className="btn-primary w-full">Sign in</button>
      </form>
      <p className="mt-4 rounded-2xl border border-gold/20 bg-gold/10 p-3 text-sm text-stone-700">
        Demo login: <span className="font-semibold text-maroon">{fallbackEmail}</span> / <span className="font-semibold text-maroon">{fallbackPassword}</span>
      </p>
      {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
