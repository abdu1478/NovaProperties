import type { Property } from "@/types/models";
import data from "./samples.json";

/** Shown, and labelled as samples, only while the listings server cannot be reached. */
export const samples = data as Property[];
