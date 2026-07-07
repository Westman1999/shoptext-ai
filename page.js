'use client';

import { useState } from 'react';

const initialForm = {
  productName: '',
  brand: '',
  category: '',
  targetCustomer: '',
  specs: '',
  tone: 'säljande men trovärdig',
  language: 'svenska',
};

export default function Home() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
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
    <main className="container">
      <section className="hero">
        <span className="badge">AI-texter för små e-handlare</span>
        <h1>Skapa färdiga produkttexter på 30 sekunder.</h1>
        <p className="lead">
          ShopText AI hjälper e-handlare att skapa produktbeskrivningar, SEO, FAQ och annonstexter utan att börja från ett tomt dokument.
        </p>
      </section>

      <section className="grid">
        <div className="card">
          <h2>Produktinformation</h2>
          <form className="form" onSubmit={handleSubmit}>
            <label>
              Produktnamn
              <input value={form.productName} onChange={(e) => updateField('productName', e.target.value)} placeholder="Ex. Bauer Vapor FlyLite skridskor" required />
            </label>

            <div className="row">
              <label>
                Varumärke
                <input value={form.brand} onChange={(e) => updateField('brand', e.target.value)} placeholder="Ex. Bauer" />
              </label>
              <label>
                Kategori
                <input value={form.category} onChange={(e) => updateField('category', e.target.value)} placeholder="Ex. Hockeyskridskor" />
              </label>
            </div>

            <label>
              Målgrupp
              <input value={form.targetCustomer} onChange={(e) => updateField('targetCustomer', e.target.value)} placeholder="Ex. seriösa hockeyspelare som vill ha toppmodell" />
            </label>

            <label>
              Specifikationer / viktiga egenskaper
              <textarea value={form.specs} onChange={(e) => updateField('specs', e.target.value)} placeholder="Material, passform, storlekar, fördelar, tekniska detaljer..." />
            </label>

            <div className="row">
              <label>
                Ton
                <select value={form.tone} onChange={(e) => updateField('tone', e.target.value)}>
                  <option>säljande men trovärdig</option>
                  <option>premium och exklusiv</option>
                  <option>teknisk och detaljerad</option>
                  <option>enkel och kundvänlig</option>
                </select>
              </label>
              <label>
                Språk
                <select value={form.language} onChange={(e) => updateField('language', e.target.value)}>
                  <option>svenska</option>
                  <option>engelska</option>
                  <option>norska</option>
                  <option>danska</option>
                </select>
              </label>
            </div>

            <button className="btn" disabled={loading} type="submit">
              {loading ? 'Skapar text...' : 'Generera produkttext'}
            </button>

            {error && <div className="error">{error}</div>}
          </form>
        </div>

        <div className="card">
          <h2>Färdig text</h2>
          {result ? <div className="output">{result}</div> : <p className="placeholder">Fyll i produktinformationen och klicka på generera. Här visas färdig produktbeskrivning, SEO-titel, meta description, bullet points, FAQ och annonstext.</p>}
        </div>
      </section>

      <section className="features">
        <div className="feature"><strong>Produktbeskrivning</strong>Färdig text som kan klistras in i Shopify.</div>
        <div className="feature"><strong>SEO</strong>Titel och meta description för bättre sökresultat.</div>
        <div className="feature"><strong>Annonser</strong>Snabb text till Meta Ads och Google Ads.</div>
      </section>
    </main>
  );
}
