const SITE_URL = "https://nova-properties-rho.vercel.app";
const API_URL = process.env.VITE_API_BASE_URL;

const PAGES = ["/", "/properties/listings", "/agents", "/about-us", "/contact"];

const fetchIds = async (path: string): Promise<string[]> => {
  try {
    const res = await fetch(`${API_URL}${path}`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return [];
    const body = await res.json();
    return (body.data ?? body).map((item: { _id: string }) => item._id);
  } catch {
    // The API may be asleep. The fixed pages are still worth listing.
    return [];
  }
};

export async function GET() {
  const [listings, agents] = await Promise.all([fetchIds("/properties?limit=50"), fetchIds("/agents")]);
  const paths = [
    ...PAGES,
    ...listings.map((id) => `/properties/listings/${id}`),
    ...agents.map((id) => `/agents/${id}`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join("\n")}
</urlset>`;

  // Keep a full sitemap for a day, but retry soon when the listings are missing.
  const maxAge = listings.length ? 86400 : 300;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml", "Cache-Control": `s-maxage=${maxAge}` },
  });
}
