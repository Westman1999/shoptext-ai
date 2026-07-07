import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: 'GEMINI_API_KEY saknas. Lägg in den som Environment Variable i Vercel.' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { productName, brand, category, features, tone, language } = body;

    if (!productName) {
      return Response.json({ error: 'Produktnamn saknas.' }, { status: 400 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `
Du är en senior e-commerce copywriter och SEO-specialist.
Skapa kommersiella produkttexter för en webbshop.

Språk: ${language || 'Svenska'}
Ton: ${tone || 'Säljande men trovärdig'}
Produktnamn: ${productName}
Varumärke: ${brand || 'Ej angivet'}
Kategori: ${category || 'Ej angiven'}
Egenskaper/specifikationer: ${features || 'Ej angivet'}

Returnera svaret i exakt denna struktur:

1. Produktbeskrivning kort
2. Produktbeskrivning lång
3. SEO-titel, max 60 tecken
4. Meta description, max 155 tecken
5. 5 bullet points
6. FAQ med 3 frågor och svar
7. Google Ads-rubrik, max 30 tecken
8. Meta/Facebook annonstext

Skriv tydligt, trovärdigt och utan överdrivna påståenden.
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    return Response.json({ text });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: 'Kunde inte generera text. Kontrollera API-nyckeln och försök igen.' },
      { status: 500 }
    );
  }
}
