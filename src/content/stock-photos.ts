/**
 * Free stock photos (Unsplash licence: free for commercial use, no attribution
 * required — credit kept here anyway). Keyed by the local image slot path the
 * site already uses (see `img` in components/home/design-sections.tsx).
 * A real file in /public at the same path always wins over the stock photo.
 *
 * Only add photos marked free on unsplash.com — never Unsplash+ (premium).
 */
export type StockPhoto = { url: string; alt: string; credit: string };

const u = (id: string) => `https://images.unsplash.com/${id}`;

export const stockPhotos: Record<string, StockPhoto> = {
  "/images/industries/dental-practices.jpg": { url: u("photo-1629909613654-28e377c37b09"), alt: "Modern dental office with treatment chair", credit: "Benyamin Bohlouli / Unsplash" },
  "/images/cases/demo-dental-call-assistant.jpg": { url: u("photo-1598256989800-fe5f95da9787"), alt: "Bright dental clinic treatment room", credit: "Atikah Akhtar / Unsplash" },
  "/images/industries/home-services.jpg": { url: u("photo-1749532125405-70950966b0e5"), alt: "Plumber repairing pipework in a bathroom", credit: "bhagya laxmi / Unsplash" },
  "/images/industries/insurance-agencies.jpg": { url: u("photo-1454165804606-c3d57bc86b40"), alt: "Advisor reviewing documents next to a laptop", credit: "Scott Graham / Unsplash" },
};

export const stockPhoto = (src: string): StockPhoto | undefined => stockPhotos[src];
