// Helvetia in Figures — shared data: the 26 cantons.
// Populations are the FSO official estimates at 31 December 2024; areas from
// the FSO. Hex positions (col, row) place each canton on the hex choropleth
// roughly where it sits on the map: north at the top, Ticino and Valais at
// the bottom, Geneva at the south-west edge.

export const CANTONS = [
  { code: 'ZH', name: 'Zurich', capital: 'Zurich', area: 1729, pop2024: 1620020, pop2020: 1553423, lang: 'German', joined: 1351, hex: [7, 1] },
  { code: 'BE', name: 'Bern', capital: 'Bern', area: 5940, pop2024: 1071216, pop2020: 1043081, lang: 'German, French', joined: 1353, hex: [4, 3] },
  { code: 'VD', name: 'Vaud', capital: 'Lausanne', area: 3212, pop2024: 855106, pop2020: 814762, lang: 'French', joined: 1803, hex: [2, 4] },
  { code: 'AG', name: 'Aargau', capital: 'Aarau', area: 1404, pop2024: 735808, pop2020: 694072, lang: 'German', joined: 1803, hex: [6, 1] },
  { code: 'SG', name: 'St. Gallen', capital: 'St. Gallen', area: 2026, pop2024: 540036, pop2020: 514504, lang: 'German', joined: 1803, hex: [9, 2] },
  { code: 'GE', name: 'Geneva', capital: 'Geneva', area: 282, pop2024: 531102, pop2020: 506343, lang: 'French', joined: 1815, hex: [1, 5] },
  { code: 'LU', name: 'Lucerne', capital: 'Lucerne', area: 1493, pop2024: 437944, pop2020: 416347, lang: 'German', joined: 1332, hex: [6, 3] },
  { code: 'VS', name: 'Valais', capital: 'Sion', area: 5225, pop2024: 371288, pop2020: 348503, lang: 'French, German', joined: 1815, hex: [4, 6] },
  { code: 'TI', name: 'Ticino', capital: 'Bellinzona', area: 2812, pop2024: 358903, pop2020: 350986, lang: 'Italian', joined: 1803, hex: [8, 5] },
  { code: 'FR', name: 'Fribourg', capital: 'Fribourg', area: 1672, pop2024: 346674, pop2020: 325547, lang: 'French, German', joined: 1481, hex: [3, 4] },
  { code: 'BL', name: 'Basel-Landschaft', capital: 'Liestal', area: 518, pop2024: 301323, pop2020: 290969, lang: 'German', joined: 1833, hex: [5, 1] },
  { code: 'SO', name: 'Solothurn', capital: 'Solothurn', area: 791, pop2024: 289792, pop2020: 277462, lang: 'German', joined: 1481, hex: [4, 2] },
  { code: 'TG', name: 'Thurgau', capital: 'Frauenfeld', area: 991, pop2024: 299509, pop2020: 282909, lang: 'German', joined: 1803, hex: [8, 1] },
  { code: 'GR', name: 'Graubünden', capital: 'Chur', area: 7105, pop2024: 206138, pop2020: 200096, lang: 'German, Romansh, Italian', joined: 1803, hex: [10, 4] },
  { code: 'BS', name: 'Basel-Stadt', capital: 'Basel', area: 37, pop2024: 201384, pop2020: 196735, lang: 'German', joined: 1501, hex: [4, 1] },
  { code: 'NE', name: 'Neuchâtel', capital: 'Neuchâtel', area: 803, pop2024: 179518, pop2020: 175894, lang: 'French', joined: 1815, hex: [3, 3] },
  { code: 'SZ', name: 'Schwyz', capital: 'Schwyz', area: 908, pop2024: 168931, pop2020: 162157, lang: 'German', joined: 1291, hex: [8, 3] },
  { code: 'ZG', name: 'Zug', capital: 'Zug', area: 239, pop2024: 133739, pop2020: 128794, lang: 'German', joined: 1352, hex: [7, 2] },
  { code: 'SH', name: 'Schaffhausen', capital: 'Schaffhausen', area: 298, pop2024: 88667, pop2020: 83107, lang: 'German', joined: 1501, hex: [7, 0] },
  { code: 'JU', name: 'Jura', capital: 'Delémont', area: 836, pop2024: 74840, pop2020: 73709, lang: 'French', joined: 1979, hex: [3, 1] },
  { code: 'AR', name: 'Appenzell Ausserrhoden', capital: 'Herisau', area: 243, pop2024: 56705, pop2020: 55309, lang: 'German', joined: 1513, hex: [9, 1] },
  { code: 'NW', name: 'Nidwalden', capital: 'Stans', area: 276, pop2024: 45345, pop2020: 43520, lang: 'German', joined: 1291, hex: [7, 3] },
  { code: 'GL', name: 'Glarus', capital: 'Glarus', area: 685, pop2024: 42371, pop2020: 40851, lang: 'German', joined: 1352, hex: [9, 3] },
  { code: 'OW', name: 'Obwalden', capital: 'Sarnen', area: 490, pop2024: 39662, pop2020: 38108, lang: 'German', joined: 1291, hex: [6, 4] },
  { code: 'UR', name: 'Uri', capital: 'Altdorf', area: 1077, pop2024: 38275, pop2020: 36819, lang: 'German', joined: 1291, hex: [7, 4] },
  { code: 'AI', name: 'Appenzell Innerrhoden', capital: 'Appenzell', area: 173, pop2024: 16733, pop2020: 16293, lang: 'German', joined: 1513, hex: [10, 2] },
];

export function density(c) {
  return Math.round(c.pop2024 / c.area);
}

export function growth5(c) {
  return +(((c.pop2024 / c.pop2020 - 1) * 100).toFixed(1));
}

export function share(c, total) {
  return +(c.pop2024 / total * 100).toFixed(1);
}
