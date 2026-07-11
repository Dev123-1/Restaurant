import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function AdminDashboard({ session }) {
  const [tab, setTab] = useState('home');
  const [siteContent, setSiteContent] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [form, setForm] = useState({
    page: 'home',
    section_key: '',
    content: '',
    image_url: '',
  });
  const [menuForm, setMenuForm] = useState({ name: '', description: '', price: '', category: 'Starters', image_url: '', is_available: true });
  const [galleryForm, setGalleryForm] = useState({ image_url: '', caption: '' });

  async function loadData() {
    const [{ data: contentData }, { data: menuData }, { data: galleryData }, { data: inquiriesData }] = await Promise.all([
      supabase.from('site_content').select('*').order('page'),
      supabase.from('menu_items').select('*').order('created_at', { ascending: false }),
      supabase.from('gallery_images').select('*').order('created_at', { ascending: false }),
      supabase.from('inquiries').select('*').order('created_at', { ascending: false }),
    ]);
    setSiteContent(contentData || []);
    setMenuItems(menuData || []);
    setGalleryImages(galleryData || []);
    setInquiries(inquiriesData || []);
  }

  useEffect(() => {
    if (session) loadData();
  }, [session]);

  async function handleCreateContent(e) {
    e.preventDefault();
    const { error } = await supabase.from('site_content').upsert({
      page: form.page,
      section_key: form.section_key,
      content: form.content,
      image_url: form.image_url,
      updated_at: new Date().toISOString(),
    });
    if (!error) {
      setForm({ page: 'home', section_key: '', content: '', image_url: '' });
      loadData();
    }
  }

  async function handleCreateMenu(e) {
    e.preventDefault();
    const { error } = await supabase.from('menu_items').insert({
      name: menuForm.name,
      description: menuForm.description,
      price: Number(menuForm.price),
      category: menuForm.category,
      image_url: menuForm.image_url,
      is_available: menuForm.is_available,
    });
    if (!error) {
      setMenuForm({ name: '', description: '', price: '', category: 'Starters', image_url: '', is_available: true });
      loadData();
    }
  }

  async function handleCreateGallery(e) {
    e.preventDefault();
    const { error } = await supabase.from('gallery_images').insert({
      image_url: galleryForm.image_url,
      caption: galleryForm.caption,
    });
    if (!error) {
      setGalleryForm({ image_url: '', caption: '' });
      loadData();
    }
  }

  async function handleDeleteMenu(id) {
    await supabase.from('menu_items').delete().eq('id', id);
    loadData();
  }

  async function handleDeleteGallery(id) {
    await supabase.from('gallery_images').delete().eq('id', id);
    loadData();
  }

  async function handleDeleteContent(id) {
    await supabase.from('site_content').delete().eq('id', id);
    loadData();
  }

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-stone-200/70 bg-white/90 p-8 shadow-[0_18px_50px_rgba(28,26,23,0.06)]">
        <h1 className="text-3xl text-maroon">Admin dashboard</h1>
        <p className="mt-3 text-stone-700">Manage pages, menu items, gallery images, and contact inquiries.</p>
      </div>

      <div className="flex flex-wrap gap-3">
        {['home', 'about', 'menu', 'gallery', 'inquiries'].map((name) => (
          <button key={name} onClick={() => setTab(name)} className={`rounded-full px-4 py-2 transition-all duration-200 ${tab === name ? 'bg-maroon text-cream' : 'bg-white text-maroon shadow-sm'}`}>
            {name.charAt(0).toUpperCase() + name.slice(1)}
          </button>
        ))}
      </div>

      {tab === 'home' || tab === 'about' || tab === 'menu' || tab === 'gallery' ? (
        <section className="rounded-[2rem] border border-stone-200/70 bg-white/90 p-6 shadow-[0_18px_50px_rgba(28,26,23,0.06)]">
          <h2 className="text-xl text-maroon">Manage content</h2>
          <form onSubmit={handleCreateContent} className="mt-4 grid gap-4 md:grid-cols-2">
            <input className="rounded-2xl border border-stone-300 bg-cream/60 p-3 outline-none" placeholder="Page (home/about/contact)" value={form.page} onChange={(e) => setForm({ ...form, page: e.target.value })} />
            <input className="rounded-2xl border border-stone-300 bg-cream/60 p-3 outline-none" placeholder="Section key" value={form.section_key} onChange={(e) => setForm({ ...form, section_key: e.target.value })} />
            <input className="rounded-2xl border border-stone-300 bg-cream/60 p-3 outline-none md:col-span-2" placeholder="Content" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
            <input className="rounded-2xl border border-stone-300 bg-cream/60 p-3 outline-none md:col-span-2" placeholder="Image URL" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} />
            <button className="btn-primary md:col-span-2">Save content</button>
          </form>

          <div className="mt-6 space-y-3">
            {siteContent.map((row) => (
              <div key={row.id} className="rounded-2xl border border-stone-200/80 bg-cream/50 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{row.page} / {row.section_key}</p>
                    <p className="text-sm text-stone-700">{row.content}</p>
                  </div>
                  <button onClick={() => handleDeleteContent(row.id)} className="text-sm text-red-600">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {tab === 'menu' ? (
        <section className="rounded-[2rem] border border-stone-200/70 bg-white/90 p-6 shadow-[0_18px_50px_rgba(28,26,23,0.06)]">
          <h2 className="text-xl text-maroon">Manage menu</h2>
          <form onSubmit={handleCreateMenu} className="mt-4 grid gap-4 md:grid-cols-2">
            <input className="rounded-2xl border border-stone-300 bg-cream/60 p-3 outline-none" placeholder="Name" value={menuForm.name} onChange={(e) => setMenuForm({ ...menuForm, name: e.target.value })} />
            <input className="rounded-2xl border border-stone-300 bg-cream/60 p-3 outline-none" placeholder="Price" type="number" step="0.01" value={menuForm.price} onChange={(e) => setMenuForm({ ...menuForm, price: e.target.value })} />
            <input className="rounded-2xl border border-stone-300 bg-cream/60 p-3 outline-none" placeholder="Category" value={menuForm.category} onChange={(e) => setMenuForm({ ...menuForm, category: e.target.value })} />
            <input className="rounded-2xl border border-stone-300 bg-cream/60 p-3 outline-none" placeholder="Image URL" value={menuForm.image_url} onChange={(e) => setMenuForm({ ...menuForm, image_url: e.target.value })} />
            <textarea className="rounded-2xl border border-stone-300 bg-cream/60 p-3 outline-none md:col-span-2" placeholder="Description" value={menuForm.description} onChange={(e) => setMenuForm({ ...menuForm, description: e.target.value })} />
            <label className="md:col-span-2 text-sm text-stone-700">
              <input type="checkbox" checked={menuForm.is_available} onChange={(e) => setMenuForm({ ...menuForm, is_available: e.target.checked })} />
              {' '}Visible on public menu
            </label>
            <button className="btn-primary md:col-span-2">Add menu item</button>
          </form>

          <div className="mt-6 space-y-3">
            {menuItems.map((item) => (
              <div key={item.id} className="rounded-2xl border border-stone-200/80 bg-cream/50 p-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">{item.name} • ${Number(item.price).toFixed(2)}</p>
                    <p className="text-sm text-stone-700">{item.category}</p>
                  </div>
                  <button onClick={() => handleDeleteMenu(item.id)} className="text-sm text-red-600">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {tab === 'gallery' ? (
        <section className="rounded-[2rem] border border-stone-200/70 bg-white/90 p-6 shadow-[0_18px_50px_rgba(28,26,23,0.06)]">
          <h2 className="text-xl text-maroon">Manage gallery</h2>
          <form onSubmit={handleCreateGallery} className="mt-4 grid gap-4 md:grid-cols-2">
            <input className="rounded-2xl border border-stone-300 bg-cream/60 p-3 outline-none md:col-span-2" placeholder="Image URL" value={galleryForm.image_url} onChange={(e) => setGalleryForm({ ...galleryForm, image_url: e.target.value })} />
            <input className="rounded-2xl border border-stone-300 bg-cream/60 p-3 outline-none md:col-span-2" placeholder="Caption" value={galleryForm.caption} onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })} />
            <button className="btn-primary md:col-span-2">Add image</button>
          </form>

          <div className="mt-6 space-y-3">
            {galleryImages.map((image) => (
              <div key={image.id} className="rounded-2xl border border-stone-200/80 bg-cream/50 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{image.caption || 'Gallery image'}</p>
                    <p className="break-all text-sm text-stone-700">{image.image_url}</p>
                  </div>
                  <button onClick={() => handleDeleteGallery(image.id)} className="text-sm text-red-600">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {tab === 'inquiries' ? (
        <section className="rounded-[2rem] border border-stone-200/70 bg-white/90 p-6 shadow-[0_18px_50px_rgba(28,26,23,0.06)]">
          <h2 className="text-xl text-maroon">Contact inquiries</h2>
          <div className="mt-4 space-y-3">
            {inquiries.map((row) => (
              <div key={row.id} className="rounded-2xl border border-stone-200/80 bg-cream/50 p-4">
                <p className="font-semibold">{row.name} • {row.email}</p>
                <p className="mt-1 text-sm text-stone-700">{row.message}</p>
                <p className="mt-2 text-xs text-stone-600">{row.phone || 'No phone'} • {new Date(row.created_at).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
