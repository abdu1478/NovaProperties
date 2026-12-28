import { loadCatalog } from "../src/lib/catalog.js";

// The API server sleeps when nobody uses it, and takes up to a minute to wake.
export const config = { maxDuration: 60 };

/**
 * The listings, kept on Vercel's network. Visitors get the stored copy at once, and
 * Vercel refreshes it in the background, so nobody waits for the API server.
 */
export async function GET() {
  try {
    const catalog = await loadCatalog(process.env.VITE_API_BASE_URL!, 55_000);
    return Response.json(catalog, {
      headers: { "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=604800" },
    });
  } catch (err) {
    console.error("[listings]", err);
    return Response.json({ message: "The listings cannot be reached." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
