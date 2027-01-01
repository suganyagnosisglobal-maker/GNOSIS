export type Destination = {
  country: string;
  code: string;
  flag: string;
  focus: string;
  highlights: string[];
};

export const DESTINATIONS: Destination[] = [
  {
    country: "South Korea",
    code: "KR",
    flag: "/images/flags/kr.svg",
    focus:
      "University workshops, industry visits, cultural exchange and study-abroad admissions.",
    highlights: [
      "Tech & engineering workshops",
      "Industry immersion",
      "Study-abroad pathways",
    ],
  },
  {
    country: "Taiwan",
    code: "TW",
    flag: "/images/flags/tw.svg",
    focus: "University partnerships and short-term student programmes.",
    highlights: [
      "Academic MoUs",
      "Short-term student cohorts",
      "Semiconductor & tech exposure",
    ],
  },
  {
    country: "Germany",
    code: "DE",
    flag: "/images/flags/de.svg",
    focus:
      "MBA immersion, German language training, faculty exchange and university partnerships.",
    highlights: [
      "MBA global immersion",
      "German language pathways",
      "Faculty & research exchange",
    ],
  },
  {
    country: "Thailand",
    code: "TH",
    flag: "/images/flags/th.svg",
    focus: "Overseas internships and department-wise student programmes.",
    highlights: [
      "Industry internships",
      "Departmental study tours",
      "Cultural exchange",
    ],
  },
  {
    country: "Vietnam",
    code: "VN",
    flag: "/images/flags/vn.svg",
    focus: "Overseas internships and industry-linked student programmes.",
    highlights: ["Global internships", "Student mobility", "Industry visits"],
  },
  {
    country: "Singapore",
    code: "SG",
    flag: "/images/flags/sg.svg",
    focus: "Custom academic and innovation programmes, scoped on request.",
    highlights: [
      "Custom executive & student programmes",
      "Innovation ecosystem visits",
    ],
  },
  {
    country: "Malaysia",
    code: "MY",
    flag: "/images/flags/my.svg",
    focus:
      "Custom university collaborations, conferences and workshops, scoped on request.",
    highlights: [
      "Custom academic collaborations",
      "Joint conferences & workshops",
    ],
  },
];
