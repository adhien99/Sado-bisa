window.SADO_CONFIG = Object.freeze({
  brand: "SADO BISA",
  tagline: "EVERYTHING WEST SUMATRA",
  owner: "Adin Anugrah",
  email: "adhien.anoegrah1@gmail.com",
  whatsapp: "62895365302257",
  // Indicative display conversion only; update this centrally when needed.
  idrPerUsd: 16000,
  groupSizeOptions: Object.freeze([1, 2, 4, 6, "8+"]),
  pricing: Object.freeze([
    Object.freeze({ startingUsd: 40, startingIdr: null, unit: "person" }),
    Object.freeze({ startingUsd: null, startingIdr: 1850000, unit: "person" }),
    Object.freeze({ startingUsd: null, startingIdr: 2950000, unit: "person" }),
    Object.freeze({ startingUsd: null, startingIdr: 3850000, unit: "person" }),
    Object.freeze({ startingUsd: null, startingIdr: null, unit: "quotation" })
  ]),
  routes: Object.freeze({ en: "/en/", id: "/id/" })
});
