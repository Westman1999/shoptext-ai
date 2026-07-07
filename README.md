# ShopText AI

AI-verktyg för små e-handlare. Skapar produktbeskrivningar, SEO-titel, meta description, bullet points, FAQ och annonstext.

## Lokal körning

1. Installera Node.js.
2. Kör `npm install`.
3. Skapa `.env.local` i roten.
4. Lägg in:

```env
GEMINI_API_KEY=din_nyckel_här
```

5. Kör `npm run dev`.
6. Öppna `http://localhost:3000`.

## Deploy

På hostingtjänsten lägger du in environment variable:

```env
GEMINI_API_KEY=din_nyckel_här
```
