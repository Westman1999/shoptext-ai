import { GoogleGenerativeAI } from '@google/generative-ai';

export const runtime = 'nodejs';

function clean(value) {
  return typeof value === 'string' ? value.trim() : '';
}

export async function POST(request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: 'GEMINI_API_KEY saknas. Lägg in API-nyckeln i .env.local eller som environment variable.' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const productName = clean(body.productName);
    const brand = clean(body.brand);
    const category = clean(body.category);
    const targetCustomer = clean(body.targetCustomer);
    const specs = clean(body.specs);
    const tone = clean(body.tone) || 'säljande men trovärdig';
    const language = clean(body.language) || 'svenska';

    if (!productName) {
      return Response.json({ error: 'Produktnamn krävs.' }, { status: 400 });
    }

    const prompt = `Du är en senior e-commerce copywriter och SEO-specialist.
Skapa kommersiella, tydliga och trovärdiga produkttexter för en liten e-handlare.

Svara på ${language}.
Ton: ${tone}.

Produktnamn: ${productName}
Varumärke: ${brand || 'Ej angivet'}
Kategori: ${category || 'Ej angivet'}
Målgrupp: ${targetCustomer || 'Ej angivet'}
Specifikationer och egenskaper: ${specs || 'Ej angivet'}

Skapa exakt detta format:

1. SEO-titel
Max 60 tecken.

2. Meta description
Max 155 tecken.

3. Kort produktbeskrivning
2-3 meningar.

4. Lång produktbeskrivning
4-6 korta stycken.

5. Bullet points
5 tydliga punkter.

6. FAQ
3 vanliga frågor med svar.

7. Meta Ads-text
En kort säljande annonstext.

Regler:
- Hitta inte på exakta tekniska specifikationer som inte finns i input.
- Var tydlig med kundnytta.
- Undvik överdrivna claims.
- Texten ska kunna klistras direkt in i en produkt i Shopify.`;

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    return Response.json({ text });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: 'Kunde inte generera text just nu. Kontrollera API-nyckeln och försök igen.' },
      { status: 500 }
    );
  }
}
