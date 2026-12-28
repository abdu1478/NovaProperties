import axios from "axios";
import { afterEach, describe, expect, it, vi } from "vitest";

const getSession = vi.fn();
vi.mock("@/Services/supabase", () => ({
  supabase: { auth: { getSession: () => getSession() } },
}));

import { fetchFavouriteProperties } from "../api";

afterEach(() => vi.restoreAllMocks());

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
