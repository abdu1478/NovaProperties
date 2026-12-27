import { useQuery } from "@tanstack/react-query";
import {
  fetchAgentById,
  fetchAgents,
  fetchAllProperties,
  fetchFeaturedProperties,
  fetchIndividualProperty,
  fetchTestimonials,
} from "@/utils/api";

export const useAllProperties = () =>
  useQuery({ queryKey: ["properties", "all"], queryFn: fetchAllProperties });

export const useFeaturedProperties = () =>
  useQuery({ queryKey: ["properties", "featured"], queryFn: fetchFeaturedProperties });

export const usePropertyById = (id = "") =>
  useQuery({
    queryKey: ["property", id],
    queryFn: () => fetchIndividualProperty(id),
    enabled: !!id,
  });

export const useAgents = () => useQuery({ queryKey: ["agents"], queryFn: fetchAgents });

export const useAgentById = (id = "") =>
  useQuery({ queryKey: ["agent", id], queryFn: () => fetchAgentById(id), enabled: !!id });

export const useTestimonials = () =>
  useQuery({ queryKey: ["testimonials"], queryFn: fetchTestimonials });
