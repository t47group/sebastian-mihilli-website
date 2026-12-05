/* =====================================================================
   SITE CONFIG — edit this file to update the site. No coding needed.
   ===================================================================== */
window.SITE = {
  url: "https://sebastianmihilli.com",

  // Languages shown in the switcher. Delete "ar" to remove Arabic.
  languages: ["en", "es", "ar"],
  defaultLanguage: "en",

  student: {
    name: "Sebastian Mihilli",
    school: "Arizona Lutheran Academy",
    schoolYear: "2027–2028",
    gradYear: "2031",
  },

  // Where every "Donate / Support" button goes.
  // When ACSTO gives you Sebastian's personalized Family Page link,
  // paste it into familyPageUrl and all buttons will use it.
  donateUrl: "https://acsto.org/",
  familyPageUrl: "https://donor.acsto.org?school_alt=148&student=Sebastian%20Mihilli&schoolOverflow_alt=148&studentOverflow=Silvannah%20Mihilli",
  acstoPhone: "480.820.0403",

  // Anonymous, cookie-free click counts (optional). Create a free site at
  // goatcounter.com and put its code here, e.g. "sebastianmihilli".
  // Counts: donate clicks, shares, language picks. No names, no amounts.
  analytics: { goatcounter: "sebastianmihilli" },

  // Tax credit limits by year. Add next year's row when ACSTO publishes it,
  // then change currentTaxYear.
  currentTaxYear: 2026,
  taxLimits: {
    2026: { single: 1571, joint: 3131, origSingle: 787, origJoint: 1570, overSingle: 784, overJoint: 1561, deadline: "April 15, 2027" },
  },

  // Photos. Set any to "" to hide it. Optional slots stay hidden until filled.
  photos: {
    hero: "img/sebastian-portrait.jpg",
    sports: "img/sebastian-baseball.jpg",
    family: "img/grand-canyon.jpg",
    baptism: "",      // optional, e.g. "img/baptism.jpg"
    communion: "",    // optional, e.g. "img/first-communion.jpg"
  },
};
