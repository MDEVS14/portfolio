export type BannerThemeId =
  | "sakura"
  | "moonlight"
  | "snow"
  | "autumn"
  | "lantern-embers";

export const BANNER_GLOWS: Record<BannerThemeId, [string, string]> = {
  sakura: ["244, 144, 186", "203, 140, 217"],
  moonlight: ["90, 195, 210", "107, 124, 212"],
  snow: ["149, 196, 245", "171, 152, 235"],
  autumn: ["244, 143, 59", "213, 76, 48"],
  "lantern-embers": ["247, 175, 76", "224, 91, 57"],
};

export interface BannerSlide {
  src: string;
  alt: string;
  theme: BannerThemeId;
}

export const BANNER_SLIDES: BannerSlide[] = [
  {
    src: "/banners/1.gif",
    alt: "Sakura city station pixel art",
    theme: "sakura",
  },
  {
    src: "/banners/2.gif",
    alt: "Moonlit library conservatory pixel art",
    theme: "moonlight",
  },
  {
    src: "/banners/3.gif",
    alt: "Snowy night streetlamp pixel art",
    theme: "snow",
  },
  {
    src: "/banners/4.gif",
    alt: "Autumn maple leaves and cranes pixel art",
    theme: "autumn",
  },
  {
    src: "/banners/WANEELLA pixel art (@waneella) on Tumblr.gif",
    alt: "Cozy lantern alley pixel art",
    theme: "lantern-embers",
  },
];

let currentBannerIndex = 0;
const listeners = new Set<(index: number) => void>();

export function getBannerIndex() {
  return currentBannerIndex;
}

export function setBannerIndex(index: number) {
  currentBannerIndex =
    ((index % BANNER_SLIDES.length) + BANNER_SLIDES.length) %
    BANNER_SLIDES.length;
  for (const fn of listeners) {
    fn(currentBannerIndex);
  }
}

export function subscribeBannerIndex(fn: (index: number) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
