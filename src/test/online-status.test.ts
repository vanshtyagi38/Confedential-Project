import { describe, expect, it } from "vitest";
import { isVisibleOnline, toOnlineStatusMap } from "@/lib/online-status";

describe("online-only discovery", () => {
  it("keeps online indicators and discards last-seen and update times", () => {
    const rows = [{ user_id: "other", is_online: true, last_seen: "private", updated_at: "private" }];
    expect(toOnlineStatusMap(rows)).toEqual({ other: { is_online: true } });
  });

  it("does not show a recently offline person as Active Now", () => {
    const person = { isRealUser: true, ownerUserId: "other" };
    expect(isVisibleOnline(person, { other: { is_online: false } })).toBe(false);
    expect(isVisibleOnline(person, {})).toBe(false);
    expect(isVisibleOnline(person, { other: { is_online: true } })).toBe(true);
  });
});