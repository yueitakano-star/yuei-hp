import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Globe, ShoppingBag } from "lucide-react";
import { pageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/page/page-header";
import { LINK_SECTIONS, LINKS_CHECKED_ON, type LinkItem, type LinkKind } from "@/lib/page/links";

export const metadata: Metadata = pageMetadata({
  title: "リンク集",
  description:
    "遊栄JAPANの会社・事業と、KINGYO・B-club・C-girl・焼肉En・暖家・立ち飲み屋DANKEの公式サイト、店舗紹介ページ、SNSのリンク一覧です。",
  path: "/links",
});

const CRUMBS = [{ href: "/", label: "ホーム" }, { label: "リンク集" }];

// Brand marks (lucide has no brand icons). 24px viewBox, drawn in currentColor.
const brand = (d: string) => (
  <svg viewBox="0 0 24 24" aria-hidden className="size-4.5 shrink-0" fill="currentColor">
    <path d={d} />
  </svg>
);

const ICONS: Record<LinkKind, ReactNode> = {
  site: <Globe aria-hidden className="size-4.5 shrink-0" />,
  shop: <ShoppingBag aria-hidden className="size-4.5 shrink-0" />,
  instagram: brand(
    "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z",
  ),
  x: brand(
    "M18.2 2.3h3.4l-7.4 8.4 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.9 2.3h7l4.8 6.4 5.5-6.4zm-1.2 17.9h1.9L6.9 4.2h-2L17 20.2z",
  ),
  tiktok: brand(
    "M16.6 2c.4 2.3 1.9 3.9 4.2 4.1v3.3c-1.6 0-3-.5-4.2-1.3v6.6c0 3.4-2.7 6.3-6.1 6.3S4.3 18.2 4.3 14.8c0-3.6 3.1-6.3 6.6-6v3.4c-1.7-.3-3.3.9-3.3 2.6 0 1.5 1.2 2.8 2.8 2.8s2.8-1.2 2.8-2.9V2h3.4z",
  ),
  youtube: brand(
    "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z",
  ),
};

const chipClass =
  "inline-flex min-h-11 items-center gap-2 rounded-full bg-surface-muted px-4 py-2 text-sm font-bold text-brand-blue transition-colors duration-hover hover:bg-brand-blue hover:text-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

function LinkChip({ link }: { link: LinkItem }) {
  const body = (
    <>
      {ICONS[link.kind]}
      <span>
        {link.label}
        {link.note && <span className="ml-1.5 font-normal opacity-80">{link.note}</span>}
      </span>
    </>
  );
  if (link.href.startsWith("/")) {
    return (
      <Link href={link.href} className={chipClass}>
        {body}
        <ArrowRight aria-hidden className="size-3.5 shrink-0 opacity-70" />
      </Link>
    );
  }
  return (
    <a href={link.href} target="_blank" rel="noopener" className={chipClass}>
      {body}
      <ArrowUpRight aria-hidden className="size-3.5 shrink-0 opacity-70" />
      <span className="sr-only">（新しいタブで開きます）</span>
    </a>
  );
}

const [y, m, d] = LINKS_CHECKED_ON.split("-").map(Number);
const CHECKED_LABEL = `${y}年${m}月${d}日`;

export default function LinksPage() {
  const stores = LINK_SECTIONS.flatMap((s) => s.entries);
  return (
    <>
      <PageHeader
        eyebrow="LINKS"
        title="リンク集"
        lead={`遊栄JAPANの会社・事業と、各店舗の公式サイト・SNSをまとめました（${CHECKED_LABEL}時点）。`}
        breadcrumbs={CRUMBS}
      />
      <BreadcrumbJsonLd items={CRUMBS} path="/links" />

      <nav aria-label="リンク集の目次" className="bg-surface pt-10 md:pt-14">
        <ul className="mx-auto flex max-w-7xl flex-wrap gap-2 px-5 md:px-8">
          {stores.map((e) => (
            <li key={e.id}>
              <a
                href={`#${e.id}`}
                className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-bold text-ink transition-colors duration-hover hover:border-brand-blue hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
              >
                {e.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="bg-surface pb-24 pt-12 md:pb-36 md:pt-16">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 md:gap-24 md:px-8">
          {LINK_SECTIONS.map((section) => (
            <section key={section.id} aria-labelledby={`links-${section.id}`} data-testid={`links-${section.id}`}>
              <h2 id={`links-${section.id}`} className="text-2xl font-bold text-ink md:text-3xl">
                {section.title}
              </h2>
              <p className="mt-2 text-sm text-ink-muted md:text-base">{section.lead}</p>
              <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {section.entries.map((entry) => (
                  <li
                    key={entry.id}
                    id={entry.id}
                    className="flex min-w-0 scroll-mt-28 flex-col gap-5 rounded-card border border-line bg-surface p-6 md:p-7"
                  >
                    <div>
                      <p className="text-xs font-bold tracking-[0.1em] text-brand-blue">{entry.category}</p>
                      <h3 className="mt-1.5 text-xl font-bold text-ink">{entry.name}</h3>
                    </div>
                    {entry.groups.map((g) => (
                      <div key={g.title}>
                        <p className="text-xs font-bold text-ink-muted">{g.title}</p>
                        <ul className="mt-2.5 flex flex-wrap gap-2">
                          {g.links.map((link) => (
                            <li key={link.href + link.label} className="min-w-0">
                              <LinkChip link={link} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    {entry.note && (
                      <p className="text-sm leading-[1.8] text-ink-muted [word-break:auto-phrase]">{entry.note}</p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
