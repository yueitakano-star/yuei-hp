/** Kind of link: picks the icon on /links. */
export type LinkKind = "site" | "instagram" | "x" | "tiktok" | "youtube" | "shop";

export type LinkItem = {
  label: string;
  /** A site path ("/business") or an outside https URL. */
  href: string;
  kind: LinkKind;
  /** Short note after the label (an account handle, etc.). */
  note?: string;
};

export type LinkEntry = {
  /** Anchor id on /links. */
  id: string;
  name: string;
  category: string;
  groups: { title: string; links: LinkItem[] }[];
  note?: string;
};

export type LinkSection = { id: string; title: string; lead: string; entries: LinkEntry[] };

/** Day the links were last checked by hand ("YYYY-MM-DD"). */
export const LINKS_CHECKED_ON = "2026-12-16";

const yueiChannel: LinkItem[] = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCn0rf1RO9qUxnvnK532tZmQ",
    kind: "youtube",
    note: "ゆうえいちゃんねる",
  },
  { label: "TikTok", href: "https://www.tiktok.com/@yueichannel", kind: "tiktok", note: "@yueichannel" },
];

const dankeYoutube = "https://www.youtube.com/channel/UCR26WjdYIfuNIOIi2rFNOPg";

/** Every public link of the company and its stores, shown on /links. */
export const LINK_SECTIONS: LinkSection[] = [
  {
    id: "company",
    title: "会社・事業",
    lead: "遊栄Japan株式会社と、その事業・発信チャンネル",
    entries: [
      {
        id: "yuei-japan",
        name: "遊栄Japan株式会社",
        category: "会社",
        groups: [
          {
            title: "公式サイト",
            links: [
              { label: "トップページ", href: "/", kind: "site" },
              { label: "事業紹介", href: "/business", kind: "site" },
              { label: "採用情報", href: "/recruit", kind: "site" },
            ],
          },
        ],
      },
      {
        id: "yuei-vision",
        name: "遊栄ビジョン",
        category: "サイネージ事業",
        groups: [
          {
            title: "事業ページ",
            links: [{ label: "サイネージ事業ページ", href: "/business/signage", kind: "site" }],
          },
        ],
      },
      {
        id: "yuei-channel",
        name: "ゆうえいちゃんねる",
        category: "発信チャンネル",
        groups: [{ title: "SNS", links: yueiChannel }],
        note: "KINGYO・B-clubの発信チャンネルです。会社名義の総合SNSとは別です。",
      },
    ],
  },
  {
    id: "stores",
    title: "店舗",
    lead: "ナイトライフ3店舗・飲食3店舗",
    entries: [
      {
        id: "kingyo",
        name: "KINGYO",
        category: "ナイトライフ",
        groups: [
          {
            title: "公式サイト・店舗ページ",
            links: [
              { label: "店舗公式サイト", href: "https://newclub-kingyo.com/", kind: "site" },
              { label: "店舗紹介ページ", href: "/business/nightlife/kingyo", kind: "site" },
            ],
          },
          {
            title: "SNS",
            links: [
              {
                label: "Instagram",
                href: "https://www.instagram.com/newclubkingyo/",
                kind: "instagram",
                note: "@newclubkingyo",
              },
              ...yueiChannel,
            ],
          },
        ],
      },
      {
        id: "b-club",
        name: "B-club",
        category: "ナイトライフ",
        groups: [
          {
            title: "公式サイト・店舗ページ",
            links: [
              { label: "店舗公式サイト", href: "https://newclub-kingyo.com/bclub/", kind: "site" },
              { label: "店舗紹介ページ", href: "/business/nightlife/b-club", kind: "site" },
            ],
          },
          {
            title: "SNS",
            links: [
              { label: "Instagram", href: "https://www.instagram.com/bclub_yuei/", kind: "instagram", note: "@bclub_yuei" },
              { label: "TikTok", href: "https://vt.tiktok.com/ZSFw2SRQ1/", kind: "tiktok" },
              ...yueiChannel,
            ],
          },
        ],
      },
      {
        id: "c-girl",
        name: "C-girl",
        category: "ナイトライフ",
        groups: [
          {
            title: "公式サイト・店舗ページ",
            links: [
              { label: "店舗公式サイト", href: "https://c-girl.yuei-japan.com/", kind: "site" },
              { label: "求人ページ", href: "https://c-girl.yuei-japan.com/recruit", kind: "site" },
            ],
          },
          {
            title: "SNS",
            links: [
              { label: "Instagram", href: "https://www.instagram.com/cgirl1226/", kind: "instagram", note: "@cgirl1226" },
            ],
          },
        ],
        note: "Instagramでは求人のDMも受け付けています。",
      },
      {
        id: "en",
        name: "焼肉En 国分町店",
        category: "飲食",
        groups: [
          {
            title: "公式サイト・店舗ページ",
            links: [
              { label: "店舗公式サイト・予約", href: "https://yakiniku-en-kokubuncho.owst.jp/", kind: "site" },
              { label: "店舗紹介ページ", href: "/business/dining/en", kind: "site" },
            ],
          },
          {
            title: "SNS",
            links: [
              {
                label: "Instagram",
                href: "https://www.instagram.com/yakiniku_en0918/",
                kind: "instagram",
                note: "@yakiniku_en0918",
              },
            ],
          },
        ],
      },
      {
        id: "danke",
        name: "オ酒ト定食ノ店 暖家",
        category: "飲食",
        groups: [
          {
            title: "公式サイト・店舗ページ",
            links: [
              { label: "店舗公式サイト・予約", href: "https://osaketoteisyokunomise-danke.owst.jp/", kind: "site" },
              { label: "店舗紹介ページ", href: "/business/dining/danke", kind: "site" },
              { label: "オンラインショップ", href: "https://onlinedanke.buyshop.jp/", kind: "shop" },
            ],
          },
          {
            title: "SNS",
            links: [
              { label: "Instagram", href: "https://www.instagram.com/osaketoteisyokunomise.danke/", kind: "instagram" },
              { label: "X", href: "https://x.com/bar_danke", kind: "x", note: "@bar_danke" },
              { label: "YouTube", href: dankeYoutube, kind: "youtube" },
            ],
          },
        ],
      },
      {
        id: "tachinomi-danke",
        name: "立ち飲み屋DANKE",
        category: "飲食",
        groups: [
          {
            title: "店舗ページ",
            links: [
              { label: "店舗紹介ページ", href: "/business/dining/tachinomi-danke", kind: "site" },
            ],
          },
          {
            title: "SNS",
            links: [{ label: "暖家のYouTube", href: dankeYoutube, kind: "youtube", note: "立ち飲みも発信" }],
          },
        ],
      },
    ],
  },
];
