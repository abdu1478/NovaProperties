import { AxiosError } from "axios";
import axios from "axios";
import { afterEach, describe, expect, it, vi } from "vitest";

const getSession = vi.fn();
vi.mock("@/Services/supabase", () => ({
  supabase: { auth: { getSession: () => getSession() } },
}));

import { fetchAllProperties, fetchFavouriteProperties } from "../api";

afterEach(() => vi.restoreAllMocks());

describe("fetchAllProperties", () => {
  it("returns the list from the API", async () => {
    const payload = { data: [], total: 0 };
    vi.spyOn(axios, "get").mockResolvedValue({ data: payload });

    await expect(fetchAllProperties()).resolves.toEqual(payload);
  });

  it("explains a network failure in plain words", async () => {
    const error = new AxiosError("Network Error", "ERR_NETWORK", undefined, {});
    vi.spyOn(axios, "get").mockRejectedValue(error);

    await expect(fetchAllProperties()).rejects.toThrow(
      "Network error. Please check your connection.",
    );
  });
});

describe("fetchFavouriteProperties", () => {
  it("does not call the API when signed out", async () => {
    getSession.mockResolvedValue({ data: { session: null } });
    const get = vi.spyOn(axios, "get");

    await expect(fetchFavouriteProperties()).rejects.toThrow("Not authenticated");
    expect(get).not.toHaveBeenCalled();
  });

  it("sends the access token when signed in", async () => {
    getSession.mockResolvedValue({ data: { session: { access_token: "t0k" } } });
    const get = vi.spyOn(axios, "get").mockResolvedValue({ data: [] });

    await fetchFavouriteProperties();

    expect(get).toHaveBeenCalledWith(expect.stringContaining("/users/favourites"), {
      headers: { Authorization: "Bearer t0k" },
    });
  });
});
