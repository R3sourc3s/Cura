// Photos already used on the existing marketing site (Unsplash).
const u = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&crop=center&auto=format&q=80`;

export const photos = {
  holdingHands: { src: (w = 600, h = 800) => u("photo-1773227055624-07b515ba87c5", w, h), alt: "Carer holding hands with a smiling elderly resident" },
  nurse:        { src: (w = 600, h = 800) => u("photo-1765896387387-0538bc9f997e", w, h), alt: "Care home nurse with an elderly resident" },
  crafts:       { src: (w = 600, h = 800) => u("photo-1762955913084-96ea3f986468", w, h), alt: "Young carer doing crafts with elderly residents" },
  laughing:     { src: (w = 800, h = 600) => u("photo-1773227059780-5e865ce7fb13", w, h), alt: "Residents and a carer laughing together in a group activity" },
  activity:     { src: (w = 800, h = 600) => u("photo-1773227060703-b31bd307e218", w, h), alt: "Elderly women enjoying an activity session together" },
};
