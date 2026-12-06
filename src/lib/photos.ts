// Photography (Unsplash, free licence). Each photo sits on a pastel backing
// colour, so the layout stays intact while it loads. Swap any `src` for your
// own image in /public/images to use real brand photography.
export type Photo = { src: string; alt: string };

const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const photos = {
  rose: { src: u("photo-1572495754162-78a92305ea6a"), alt: "The soft heart of a pale rose" },
  blossoms: { src: u("photo-1560768999-5023bcd29569"), alt: "White blossoms backlit by the setting sun" },
  jasmine: { src: u("photo-1624396593468-0230b5c9c29e"), alt: "A cluster of white jasmine blossoms" },
  starJasmine: { src: u("photo-1649674635709-a08fae8d64fb"), alt: "Star jasmine flowers against a warm background" },
  silk: { src: u("photo-1620763050148-af058ab2fff0"), alt: "Folds of champagne silk" },
  linen: { src: u("photo-1718963892270-04300c864522"), alt: "A quiet moment wrapped in soft linen" },
  peach: { src: u("photo-1565769583321-29e69b493031"), alt: "Ripe peaches on the branch in warm summer light" },
  peachHalf: { src: u("photo-1629828874514-c1e5103f2150"), alt: "Halved peach in bright sunlight" },
  gate: { src: u("photo-1787058129917-1c002e2c1014"), alt: "An iron gate in a stone wall framed by pink oleander" },
  terrace: { src: u("photo-1662495051087-3266e9608efd"), alt: "A terrace table set above the town at sunset" },
  sunset: { src: u("photo-1736607633200-7fa36bd1f413"), alt: "Golden light on the sea at sunset" },
  wood: { src: u("photo-1785545637368-83ee60a10e7e"), alt: "Sun-bleached driftwood at golden hour" },
} satisfies Record<string, Photo>;
