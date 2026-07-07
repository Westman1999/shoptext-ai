'use client';

import { useState } from 'react';

const initialForm = {
  productName: '',
  brand: '',
  category: '',
  features: '',
  tone: 'Säljande men trovärdig',
  language: 'Svenska',
};

export default function Home() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Något gick fel.');
      }

      setResult(data.text);
    } catch (err) {
      setError(err.message || 'Något gick fel.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="mb-10 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">ShopText AI</p>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
            Skapa bättre produkttexter för e-handel på sekunder.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300">
            Fyll i enkel produktinformation och få produktbeskrivning, SEO-titel, meta description, bullet points, FAQ och annonseringstext.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="space-y-5">
              <Input label="Produktnamn" value={form.productName} onChange={(v) => updateField('productName', v)} placeholder="Ex. Bauer Vapor Hyperlite 2" required />
              <Input label="Varumärke" value={form.brand} onChange={(v) => updateField('brand', v)} placeholder="Ex. Bauer" />
              <Input label="Kategori" value={form.category} onChange={(v) => updateField('category', v)} placeholder="Ex. Hockeyskridskor" />
              <TextArea label="Egenskaper / specifikationer" value={form.features} onChange={(v) => updateField('features', v)} placeholder="Skriv material, passform, målgrupp, tekniker, prisnivå, USP:ar..." />

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-200">Ton</span>
                <select className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white" value={form.tone} onChange={(e) => updateField('tone', e.target.value)}>
                  <option>Säljande men trovärdig</option>
                  <option>Premium och exklusiv</option>
                  <option>Teknisk och detaljerad</option>
                  <option>Enkel och tydlig</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-200">Språk</span>
                <select className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white" value={form.language} onChange={(e) => updateField('language', e.target.value)}>
                  <option>Svenska</option>
                  <option>Engelska</option>
                  <option>Norska</option>
                  <option>Danska</option>
                </select>
              </label>

              <button disabled={loading} className="w-full rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60">
                {loading ? 'Genererar...' : 'Generera text'}
              </button>
            </div>
          </form>

          <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-2xl font-bold">Resultat</h2>
              {result && (
                <button onClick={() => navigator.clipboard.writeText(result)} className="rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-200 hover:bg-white/10">
                  Kopiera
                </button>
              )}
            </div>

            {error && <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-200">{error}</div>}

            {!result && !error && (
              <div className="rounded-2xl border border-dashed border-white/10 p-8 text-slate-400">
                Din AI-genererade text visas här.
              </div>
            )}

            {result && (
              <pre className="whitespace-pre-wrap rounded-2xl bg-slate-900 p-5 text-sm leading-7 text-slate-100">{result}</pre>
            )}
          </section>
        </div>
      </section>
    </main>
  );
}

function Input({ label, value, onChange, placeholder, required }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-200">{label}</span>
      <input required={required} className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-500" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </label>
  );
}

function TextArea({ label, value, onChange, placeholder }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-200">{label}</span>
      <textarea rows={6} className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-500" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </label>
  );
}
