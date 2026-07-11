import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import RevealSection from '../components/RevealSection';

const defaultImages = [
  {
    id: 'default-1',
    image_url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=80',
    caption: 'Elegant dinner service under warm lighting.',
  },
  {
    id: 'default-2',
    image_url: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80',
    caption: 'A crafted plate styled for the evening.',
  },
  {
    id: 'default-3',
    image_url: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80',
    caption: 'The energy of the kitchen and the art of service.',
  },
];

export default function Gallery() {
  const [images, setImages] = useState(defaultImages);

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('gallery_images').select('*').order('created_at', { ascending: false });
      setImages((data && data.length > 0 ? data : defaultImages) || defaultImages);
    }
    load();
  }, []);

  return (
    <div className="space-y-10 md:space-y-16">
      <RevealSection>
        <section className="section-shell">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">Moments captured</p>
          <h1 className="mt-3 text-3xl text-maroon sm:text-4xl">Gallery</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-stone-700">
            A glimpse into the warmth of the dining room, the energy of the kitchen, and the beauty of the plates.
          </p>
        </section>
      </RevealSection>

      <RevealSection className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {images.map((image) => (
          <div key={image.id} className="card-surface overflow-hidden">
            <img src={image.image_url} alt={image.caption || 'Restaurant image'} className="h-64 w-full object-cover" />
            <p className="p-5 text-sm leading-7 text-stone-700">{image.caption}</p>
          </div>
        ))}
      </RevealSection>
    </div>
  );
}
