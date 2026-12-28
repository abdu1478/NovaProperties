import { useQuery, useQueryClient, type QueryClient } from "@tanstack/react-query";
import type { Catalog } from "@/lib/catalog";
import { isSample } from "@/lib/listings";
import { fetchCatalog, fetchIndividualProperty } from "@/utils/api";

const KEY = ["catalog"];
const STORE = "nova-catalog";
/** A stored copy normally answers well within this. After it, visitors see samples instead of nothing. */
const PATIENCE = 700;

const loadSamples = async () => (await import("@/lib/samples.json")).default as Catalog;

const isSampleCatalog = (c?: Catalog) => !!c?.properties.some(isSample);

/** The copy from the last visit, so returning visitors see homes straight away. */
const remembered = (): Catalog | undefined => {
  try {
    return JSON.parse(localStorage.getItem(STORE) ?? "null") ?? undefined;
  } catch {
    return undefined;
  }
};

const fetchLive = async () => {
  const catalog = await fetchCatalog();
  try {
    localStorage.setItem(STORE, JSON.stringify(catalog));
  } catch {
    // Storage is full or switched off. The next visit starts from the network.
  }
  return catalog;
};

export const fetchOrSample = async (client: QueryClient) => {
  const current = client.getQueryData<Catalog>(KEY);
  const live = fetchLive();
  if (current && !isSampleCatalog(current)) return live;

  const liveOrSamples = live.catch((err) => {
    console.warn("[listings] showing samples:", err);
    return loadSamples();
  });
  if (current) return liveOrSamples;

  const samples = new Promise<Catalog>((resolve, reject) => setTimeout(() => loadSamples().then(resolve, reject), PATIENCE));
  live.then((catalog) => client.setQueryData(KEY, catalog)).catch(() => {});
  return Promise.race([liveOrSamples, samples]);
};

const EMPTY: Catalog = { properties: [], agents: [], testimonials: [] };

/** Every listing, agent and review. Falls back to samples, then keeps trying until the real ones arrive. */
export const useCatalog = () => {
  const client = useQueryClient();
  const { data } = useQuery({
    queryKey: KEY,
    queryFn: () => fetchOrSample(client),
    initialData: remembered,
    initialDataUpdatedAt: 0,
    retry: false,
    refetchInterval: ({ state }) => (isSampleCatalog(state.data) ? 30_000 : false),
  });
  return { ...(data ?? EMPTY), ready: !!data, sample: isSampleCatalog(data) };
};

/** One listing. The API is only asked for homes that are not in the catalog. */
export const useProperty = (id = "") => {
  const { properties, ready } = useCatalog();
  const known = properties.find((p) => p._id === id);
  const query = useQuery({
    queryKey: ["property", id],
    queryFn: () => fetchIndividualProperty(id),
    enabled: ready && !known && !isSample({ _id: id }),
    retry: false,
  });
  return {
    property: known ?? query.data,
    missing: ready && !known && (isSample({ _id: id }) || query.isError),
  };
};
