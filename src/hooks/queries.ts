import { useQuery, useQueryClient, type QueryClient } from "@tanstack/react-query";
import { isSample } from "@/lib/listings";
import type { Property } from "@/types/models";
import {
  fetchAgentById,
  fetchAgents,
  fetchAllProperties,
  fetchIndividualProperty,
  fetchTestimonials,
} from "@/utils/api";

const ALL = ["properties", "all"];

const loadSamples = async () => (await import("@/lib/samples")).samples;

const cached = (client: QueryClient) => client.getQueryData<Property[]>(ALL);

const fetchListings = async (client: QueryClient) => {
  try {
    return (await fetchAllProperties()).data;
  } catch (err) {
    const current = cached(client);
    // Never swap real listings that are already on screen for samples.
    if (current && !current.some(isSample)) throw err;
    console.error("[listings] showing samples:", err);
    return loadSamples();
  }
};

/** Every listing. Falls back to samples, then keeps trying until the server answers. */
export const useAllProperties = () => {
  const client = useQueryClient();
  return useQuery({
    queryKey: ALL,
    queryFn: () => fetchListings(client),
    retry: false,
    refetchInterval: ({ state }) => (state.data?.some(isSample) ? 30_000 : false),
  });
};

export const usePropertyById = (id = "") => {
  const client = useQueryClient();
  return useQuery({
    queryKey: ["property", id],
    queryFn: async () => {
      if (!isSample({ _id: id })) return fetchIndividualProperty(id);
      const sample = (await loadSamples()).find((p) => p._id === id);
      if (!sample) throw new Error("This sample listing does not exist.");
      return sample;
    },
    // A listing opened from a card shows at once, while the full copy loads.
    placeholderData: () => cached(client)?.find((p) => p._id === id),
    enabled: !!id,
  });
};

export const useAgents = () => useQuery({ queryKey: ["agents"], queryFn: fetchAgents });

export const useAgentById = (id = "") =>
  useQuery({ queryKey: ["agent", id], queryFn: () => fetchAgentById(id), enabled: !!id });

export const useTestimonials = () =>
  useQuery({ queryKey: ["testimonials"], queryFn: fetchTestimonials });
