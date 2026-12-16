import { describe, expect, it } from "vitest";
import { FREE_REEL_LIMIT, getVisibleReels } from "@/pages/ReelsPage";

const reels = ["one", "two", "three", "four", "five", "six"];

describe("reel recharge access", () => {
  it("shows only the first four reels before recharge", () => {
    expect(FREE_REEL_LIMIT).toBe(4);
    expect(getVisibleReels(reels, false)).toEqual(["one", "two", "three", "four"]);
  });

  it("keeps the same four-reel limit when fewer reels exist", () => {
    expect(getVisibleReels(reels.slice(0, 3), false)).toEqual(["one", "two", "three"]);
  });

  it("unlocks every reel after a credited recharge", () => {
    expect(getVisibleReels(reels, true)).toEqual(reels);
  });
});
