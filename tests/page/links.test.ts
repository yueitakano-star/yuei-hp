import { describe, it, expect } from "vitest";
import { LINK_SECTIONS, LINKS_CHECKED_ON } from "@/lib/page/links";

const entries = LINK_SECTIONS.flatMap((s) => s.entries);
const links = entries.flatMap((e) => e.groups.flatMap((g) => g.links));

describe("LINK_SECTIONS", () => {
  it("リンクはサイト内パスか https の外部URLで、計測用パラメータを含まない", () => {
    for (const { href } of links) {
      if (href.startsWith("/")) continue;
      const u = new URL(href);
      expect(u.protocol, href).toBe("https:");
      expect(u.search, href).not.toMatch(/utm_/);
    }
  });

  it("アンカー id は重複しない", () => {
    const ids = [...LINK_SECTIONS.map((s) => s.id), ...entries.map((e) => e.id)];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("6店舗をすべて載せる", () => {
    expect(LINK_SECTIONS.find((s) => s.id === "stores")?.entries.map((e) => e.id)).toEqual([
      "kingyo",
      "b-club",
      "c-girl",
      "en",
      "danke",
      "tachinomi-danke",
    ]);
  });

  it("確認日は YYYY-MM-DD", () => {
    expect(LINKS_CHECKED_ON).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
