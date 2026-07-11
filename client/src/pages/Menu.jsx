import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import RevealSection from '../components/RevealSection';

export default function Menu() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('menu_items').select('*').eq('is_available', true).order('category');
      setItems(data || []);
    }
    load();
  }, []);

  const grouped = items.reduce((acc, item) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="space-y-10 md:space-y-16">
      <RevealSection>
        <section className="section-shell">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">The tasting menu</p>
          <h1 className="mt-3 text-3xl text-maroon sm:text-4xl">Menu</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-stone-700">
            Explore signature dishes crafted with seasonal ingredients and served with a sense of occasion.
          </p>
        </section>
      </RevealSection>

      {Object.entries(grouped).map(([category, list]) => (
        <RevealSection key={category}>
          <section className="card-surface p-8">
            <h2 className="text-2xl text-maroon">{category}</h2>
            <div className="mt-6 space-y-4">
              {list.map((item) => (
                <div key={item.id} className="flex flex-col gap-2 rounded-2xl border border-stone-200/80 bg-cream/60 p-4 transition-all duration-200 hover:border-gold/60 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold text-charcoal">{item.name}</h3>
                      {item.image_url ? <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Image available</span> : null}
                    </div>
                    <p className="mt-2 text-sm leading-7 text-stone-700">{item.description}</p>
                  </div>
                  <span className="text-base font-semibold text-maroon">${Number(item.price).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </section>
        </RevealSection>
      ))}
    </div>
  );
}
