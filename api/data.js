export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=7200');

  try {
    const response = await fetch('https://www.trailtour.run/2026/sk/results', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'text/html,application/xhtml+xml',
        'Accept-Language': 'sk,cs;q=0.9',
      }
    });

    if (!response.ok) {
      return res.status(502).json({ error: 'Trailtour nedostupný', status: response.status });
    }

    const html = await response.text();
    const match = html.match(/<script[^>]+data-interactive-results-payload[^>]*>([\s\S]*?)<\/script>/);

    if (!match) {
      return res.status(502).json({ error: 'JSON payload nenájdený — štruktúra stránky sa zmenila' });
    }

    const data = JSON.parse(match[1].trim());
    return res.status(200).json({ ok: true, fetchedAt: new Date().toISOString(), data });

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
