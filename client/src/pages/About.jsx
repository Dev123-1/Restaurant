import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import RevealSection from '../components/RevealSection';

export default function About() {
  const [content, setContent] = useState({});

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('site_content').select('*').eq('page', 'about');
      const map = Object.fromEntries((data || []).map((item) => [item.section_key, item.content]));
      setContent(map);
    }
    load();
  }, []);

  return (
    <div className="space-y-10 md:space-y-16">
      <RevealSection>
        <section className="section-shell">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">Our story</p>
          <h1 className="mt-3 text-3xl text-maroon sm:text-4xl">About us</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-700">
            {content.about_story || 'Our restaurant is built around comfort, creativity, and community, with polished service and dishes that feel both familiar and distinctive.'}
          </p>
        </section>
      </RevealSection>

      <RevealSection className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <div className="card-surface overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
            alt="Restaurant interior and ambience"
            className="h-72 w-full object-cover"
          />
        </div>
        <div className="space-y-6">
          <div className="card-surface p-8">
            <h2 className="text-2xl text-maroon">Chef's note</h2>
            <p className="mt-4 text-lg leading-8 text-stone-700">
              {content.chef_note || 'Every plate is designed to balance rich flavor with thoughtful restraint, and every detail is made to feel considered.'}
            </p>
          </div>
          <div className="card-surface p-8">
            <h2 className="text-2xl text-maroon">Visit us</h2>
            <p className="mt-4 text-lg leading-8 text-stone-700">
              {content.visit_note || 'Join us for lunch, dinner, and private celebrations in a warm and refined setting.'}
            </p>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
