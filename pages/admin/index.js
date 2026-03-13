// pages/admin/index.js
import Head from 'next/head';
import { useState, useEffect } from 'react';
import { DEFAULT_PRODUCTS, saveProducts, formatPrice } from '../../lib/products';
import { Plus, Pencil, Trash2, X, Check, LogOut, Package, AlertTriangle } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const ADMIN_PASSWORD = 'jalkai2024'; // Change this to a secure password

const EMPTY_FORM = {
  name: '',
  slug: '',
  price: '',
  category: 'Dresses',
  collection: '',
  shortDesc: '',
  description: '',
  fabric: '',
  sustainability: '',
  image: '',
  gallery: [],
};

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState('');
  const [pwError, setPwError] = useState(false);
  const [products, setProducts] = useState([]);
  const [mode, setMode] = useState('list'); // list | add | edit
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('jalkai_admin');
      if (stored === 'true') setAuthed(true);
    }
  }, []);

  useEffect(() => {
    if (authed) {
      const { getProducts } = require('../../lib/products');
      setProducts(getProducts());
    }
  }, [authed]);

  function login() {
    if (pw === ADMIN_PASSWORD) {
      setAuthed(true);
      sessionStorage.setItem('jalkai_admin', 'true');
      setPwError(false);
    } else {
      setPwError(true);
    }
  }

  function logout() {
    setAuthed(false);
    sessionStorage.removeItem('jalkai_admin');
  }

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  }

  function openAdd() {
    setForm(EMPTY_FORM);
    setEditId(null);
    setMode('add');
  }

  function openEdit(p) {
    setForm({ ...p, price: String(p.price), gallery: p.gallery || [p.image] });
    setEditId(p.id);
    setMode('edit');
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => {
      const updated = { ...f, [name]: value };
      if (name === 'name' && !editId) {
        updated.slug = slugify(value);
      }
      return updated;
    });
  }

  function saveForm() {
    if (!form.name || !form.price || !form.image) {
      alert('Please fill in Name, Price, and Image URL.');
      return;
    }
    let updated;
    if (mode === 'add') {
      const newP = {
        ...form,
        id: uuidv4(),
        price: Number(form.price),
        gallery: form.gallery?.length ? form.gallery : [form.image],
      };
      updated = [...products, newP];
      showToast('Product added successfully!');
    } else {
      updated = products.map((p) =>
        p.id === editId
          ? { ...form, id: editId, price: Number(form.price), gallery: form.gallery?.length ? form.gallery : [form.image] }
          : p
      );
      showToast('Product updated!');
    }
    setProducts(updated);
    saveProducts(updated);
    setMode('list');
  }

  function confirmDelete(id) {
    setDeleteId(id);
  }

  function doDelete() {
    const updated = products.filter((p) => p.id !== deleteId);
    setProducts(updated);
    saveProducts(updated);
    setDeleteId(null);
    showToast('Product deleted.');
  }

  function resetToDefault() {
    if (!confirm('Reset all products to default? This cannot be undone.')) return;
    setProducts(DEFAULT_PRODUCTS);
    saveProducts(DEFAULT_PRODUCTS);
    showToast('Products reset to defaults.');
  }

  /* ── Login screen ─────────────────────────────── */
  if (!authed) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-4">
        <Head><title>Admin — Jalkai</title></Head>
        <div className="w-full max-w-sm">
          <h1 className="font-serif text-3xl text-charcoal text-center mb-2 font-light tracking-widest uppercase">
            Jalkai
          </h1>
          <p className="text-xs text-earth/50 text-center tracking-widest uppercase mb-10 font-sans">Admin Panel</p>
          <div className="bg-white border border-sand p-8 shadow-sm">
            <label className="block text-[11px] tracking-widest uppercase text-earth/60 mb-2 font-sans">
              Password
            </label>
            <input
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && login()}
              className={`w-full border ${pwError ? 'border-red-400' : 'border-sand'} bg-cream px-4 py-3 text-sm text-charcoal outline-none focus:border-warm-tan transition-colors`}
              placeholder="Enter password"
            />
            {pwError && (
              <p className="text-red-500 text-xs mt-2 font-light">Incorrect password.</p>
            )}
            <button
              onClick={login}
              className="w-full mt-5 bg-charcoal text-cream text-xs tracking-widest uppercase py-3 hover:bg-soft-brown transition-colors font-sans"
            >
              Sign In
            </button>
          </div>
          <p className="text-center text-xs text-earth/40 mt-4 font-light">
            Default password: <span className="font-mono">jalkai2024</span>
          </p>
        </div>
      </div>
    );
  }

  /* ── Product form ─────────────────────────────── */
  const Form = () => (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => setMode('list')} className="text-earth/60 hover:text-charcoal">
          <X size={20} strokeWidth={1.5} />
        </button>
        <h2 className="font-serif text-2xl font-light text-charcoal">
          {mode === 'add' ? 'Add New Product' : 'Edit Product'}
        </h2>
      </div>

      <div className="space-y-5">
        {[
          { label: 'Product Name *', name: 'name', type: 'text', placeholder: 'Indigo Kantha Dress' },
          { label: 'URL Slug (auto-generated)', name: 'slug', type: 'text', placeholder: 'indigo-kantha-dress' },
          { label: 'Price (₹) *', name: 'price', type: 'number', placeholder: '4500' },
          { label: 'Image URL *', name: 'image', type: 'url', placeholder: 'https://...' },
          { label: 'Short Description (shown on cards)', name: 'shortDesc', type: 'text', placeholder: 'One-line teaser' },
          { label: 'Fabric Details', name: 'fabric', type: 'text', placeholder: '100% Handspun Cotton' },
          { label: 'Sustainability Note', name: 'sustainability', type: 'text', placeholder: 'Zero chemical dyes...' },
          { label: 'Collection Name', name: 'collection', type: 'text', placeholder: 'Roots Collection' },
        ].map(({ label, name, type, placeholder }) => (
          <div key={name}>
            <label className="block text-[11px] tracking-widest uppercase text-earth/60 mb-1.5 font-sans">
              {label}
            </label>
            <input
              type={type}
              name={name}
              value={form[name] || ''}
              onChange={handleChange}
              placeholder={placeholder}
              className="w-full border border-sand bg-cream px-4 py-3 text-sm text-charcoal outline-none focus:border-warm-tan transition-colors"
            />
          </div>
        ))}

        {/* Category */}
        <div>
          <label className="block text-[11px] tracking-widest uppercase text-earth/60 mb-1.5 font-sans">
            Category
          </label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full border border-sand bg-cream px-4 py-3 text-sm text-charcoal outline-none focus:border-warm-tan transition-colors"
          >
            {['Dresses', 'Sets', 'Tops', 'Bottoms', 'Accessories'].map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Description textarea */}
        <div>
          <label className="block text-[11px] tracking-widest uppercase text-earth/60 mb-1.5 font-sans">
            Full Description
          </label>
          <textarea
            name="description"
            value={form.description || ''}
            onChange={handleChange}
            rows={5}
            className="w-full border border-sand bg-cream px-4 py-3 text-sm text-charcoal outline-none focus:border-warm-tan transition-colors resize-y"
            placeholder="Tell the story of this garment..."
          />
        </div>

        {/* Preview */}
        {form.image && (
          <div>
            <label className="block text-[11px] tracking-widest uppercase text-earth/60 mb-1.5 font-sans">
              Image Preview
            </label>
            <img
              src={form.image}
              alt="Preview"
              className="w-32 h-40 object-cover border border-sand"
              onError={(e) => (e.target.style.display = 'none')}
            />
          </div>
        )}
      </div>

      <div className="flex gap-4 mt-8">
        <button
          onClick={saveForm}
          className="flex items-center gap-2 bg-charcoal text-cream text-xs tracking-widest uppercase px-8 py-4 hover:bg-soft-brown transition-colors font-sans"
        >
          <Check size={14} strokeWidth={2} />
          {mode === 'add' ? 'Add Product' : 'Save Changes'}
        </button>
        <button
          onClick={() => setMode('list')}
          className="text-xs tracking-widest uppercase text-earth/60 hover:text-charcoal px-6 py-4 border border-sand transition-colors font-sans"
        >
          Cancel
        </button>
      </div>
    </div>
  );

  /* ── Dashboard ────────────────────────────────── */
  return (
    <div className="min-h-screen bg-cream">
      <Head><title>Admin — Jalkai</title></Head>

      {/* Toast */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 bg-charcoal text-cream px-6 py-3 text-sm font-light shadow-lg flex items-center gap-3">
          <Check size={14} className="text-warm-tan" />
          {toast}
        </div>
      )}

      {/* Delete confirm */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-charcoal/50 flex items-center justify-center px-4">
          <div className="bg-cream border border-sand p-8 max-w-sm w-full">
            <AlertTriangle size={24} className="text-red-500 mb-4" />
            <h3 className="font-serif text-xl font-light text-charcoal mb-3">Delete Product?</h3>
            <p className="text-sm text-earth/70 font-light mb-6">
              This action cannot be undone. The product will be removed from your store.
            </p>
            <div className="flex gap-3">
              <button
                onClick={doDelete}
                className="flex-1 bg-red-600 text-cream text-xs tracking-widest uppercase py-3 hover:bg-red-700 transition-colors font-sans"
              >
                Delete
              </button>
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 border border-sand text-charcoal text-xs tracking-widest uppercase py-3 hover:bg-sand/50 transition-colors font-sans"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="border-b border-sand bg-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Package size={18} strokeWidth={1.5} className="text-soft-brown" />
          <span className="font-serif text-xl tracking-widest uppercase font-light text-charcoal">
            Jalkai Admin
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="/"
            target="_blank"
            className="text-xs tracking-widest uppercase text-earth/50 hover:text-charcoal transition-colors font-sans"
          >
            View Site
          </a>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-xs tracking-widest uppercase text-earth/60 hover:text-charcoal transition-colors font-sans"
          >
            <LogOut size={14} strokeWidth={1.5} />
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {mode !== 'list' ? (
          <Form />
        ) : (
          <>
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {[
                { label: 'Total Products', value: products.length },
                { label: 'Dresses', value: products.filter((p) => p.category === 'Dresses').length },
                { label: 'Sets', value: products.filter((p) => p.category === 'Sets').length },
                { label: 'Collections', value: new Set(products.map((p) => p.collection)).size },
              ].map(({ label, value }) => (
                <div key={label} className="bg-white border border-sand p-5">
                  <p className="text-2xl font-serif font-light text-charcoal">{value}</p>
                  <p className="text-[11px] tracking-widest uppercase text-earth/50 mt-1 font-sans">{label}</p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-xl font-light text-charcoal">
                Products ({products.length})
              </h2>
              <div className="flex gap-3">
                <button
                  onClick={resetToDefault}
                  className="text-xs tracking-widest uppercase text-earth/50 hover:text-red-500 transition-colors border border-sand px-4 py-2 font-sans"
                >
                  Reset to Default
                </button>
                <button
                  onClick={openAdd}
                  className="flex items-center gap-2 bg-charcoal text-cream text-xs tracking-widest uppercase px-5 py-2 hover:bg-soft-brown transition-colors font-sans"
                >
                  <Plus size={14} strokeWidth={2} />
                  Add Product
                </button>
              </div>
            </div>

            {/* Product list */}
            <div className="space-y-3">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="bg-white border border-sand p-4 flex items-center gap-4 hover:border-warm-tan/50 transition-colors"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-16 h-20 object-cover bg-sand shrink-0"
                    onError={(e) => (e.target.src = 'https://via.placeholder.com/64x80')}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-base font-light text-charcoal truncate">
                      {p.name}
                    </h3>
                    <p className="text-xs text-earth/60 font-light mt-0.5 truncate">{p.shortDesc}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-sm text-soft-brown font-serif">{formatPrice(p.price)}</span>
                      <span className="text-[10px] tracking-widest uppercase text-earth/40 font-sans border border-sand px-2 py-0.5">
                        {p.category}
                      </span>
                      {p.collection && (
                        <span className="text-[10px] tracking-widest uppercase text-earth/40 font-sans">
                          {p.collection}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => openEdit(p)}
                      className="p-2 text-earth/50 hover:text-soft-brown transition-colors border border-sand hover:border-warm-tan"
                      title="Edit"
                    >
                      <Pencil size={14} strokeWidth={1.5} />
                    </button>
                    <button
                      onClick={() => confirmDelete(p.id)}
                      className="p-2 text-earth/50 hover:text-red-500 transition-colors border border-sand hover:border-red-200"
                      title="Delete"
                    >
                      <Trash2 size={14} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Help */}
            <div className="mt-10 p-6 bg-sand/40 border border-sand">
              <h3 className="font-serif text-lg font-light text-charcoal mb-3">
                How to add a product
              </h3>
              <ol className="space-y-2 text-sm text-earth/70 font-light list-decimal list-inside">
                <li>Click "Add Product" above</li>
                <li>Fill in the product name, price, and paste an image URL</li>
                <li>Add a short description (shown on product cards)</li>
                <li>Add full description, fabric details, and sustainability note</li>
                <li>Click "Add Product" to save</li>
              </ol>
              <p className="mt-4 text-xs text-earth/50 font-light">
                💡 Products are stored in your browser. To make changes permanent, export and host them via a CMS like Sanity or a JSON file.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
