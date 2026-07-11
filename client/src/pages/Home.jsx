import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import RevealSection from '../components/RevealSection';

export default function Home() {
  const [content, setContent] = useState({});
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    async function load() {
      const { data: contentData } = await supabase.from('site_content').select('*').eq('page', 'home');
      const { data: menuData } = await supabase.from('menu_items').select('*').eq('is_available', true).limit(3);
      const map = Object.fromEntries((contentData || []).map((item) => [item.section_key, item.content]));
      setContent(map);
      setMenu(menuData || []);
    }
    load();
  }, []);

  return (
    <div className="space-y-10 md:space-y-16">
      <RevealSection>
        <section
          className="relative overflow-hidden rounded-[2rem] bg-cover bg-center shadow-[0_22px_70px_rgba(28,26,23,0.16)]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(15,10,8,0.72) 0%, rgba(15,10,8,0.45) 60%, rgba(15,10,8,0.25) 100%), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80')",
          }}
        >
          <div className="flex min-h-[560px] items-end p-8 text-cream sm:p-10 md:p-14 lg:p-16">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-gold">Fine dining experience</p>
              <h1 className="mt-4 text-4xl font-semibold sm:text-5xl lg:text-6xl">
                {content.hero_title || 'Seasonal comfort, elevated.'}
              </h1>
              <p className="mt-5 max-w-xl text-lg text-cream/90 sm:text-xl">
                {content.hero_text || 'Crafted plates, candlelit evenings, and hospitality that feels effortless.'}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="/menu" className="btn-primary">Explore the menu</a>
                <a href="/contact" className="btn-secondary border-cream/70 text-cream hover:bg-white/10">
                  Reserve a table
                </a>
              </div>
            </div>
          </div>
        </section>
      </RevealSection>

      <RevealSection className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="section-shell">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl text-maroon sm:text-3xl">Featured dishes</h2>
            <a href="/menu" className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">View menu</a>
          </div>
          <div className="mt-6 space-y-3">
            {menu.map((item) => (
              <div key={item.id} className="rounded-2xl border border-stone-200/80 bg-cream/70 p-4 transition-all duration-200 hover:border-gold/60">
                <div className="flex items-center justify-between gap-3">
                  <strong className="text-lg text-charcoal">{item.name}</strong>
                  <span className="text-gold">${Number(item.price).toFixed(2)}</span>
                </div>
                <p className="mt-1 text-sm text-stone-700">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="section-shell overflow-hidden p-0">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80"
            alt="Elegant restaurant dining scene"
            className="h-72 w-full object-cover"
          />
          <div className="p-8">
            <h2 className="text-2xl text-maroon sm:text-3xl">Our promise</h2>
            <p className="mt-4 text-lg leading-8 text-stone-700">
              {content.home_story || 'We craft each plate with seasonal ingredients, polished service, and a sense of occasion.'}
            </p>
            <a href="/about" className="mt-6 inline-flex items-center text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Learn more about us →
            </a>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
