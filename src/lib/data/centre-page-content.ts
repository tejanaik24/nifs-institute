import { SITE } from "./site-constants";

export const centrePageContent = {
  mumbai: {
    title: "NIFS Mumbai: Fire and Safety Course at 3 Centres",
    description:
      "National Institute of Fire and Safety in Borivali, Thane and Vashi. Fire and industrial safety diplomas with an ANU certificate. Contact for fees.",
    intro:
      "Looking for NIFS Mumbai? This is the National Institute of Fire and Safety (NIFS India). We teach fire and industrial safety courses at three Mumbai centres: Borivali, Thane and Vashi (Navi Mumbai). Paid courses come with an Acharya Nagarjuna University certificate. Contact the centre for fees and batch dates.",
  },
  chennai: {
    title: "NIFS Chennai: Safety Course & Institute in Aminjikarai",
    description:
      "Fire and industrial safety courses at NIFS, P.H. Road, Aminjikarai: ADIS, DFS and ADFS with an Acharya Nagarjuna University certificate on paid courses. Contact for fees.",
    intro:
      "Where can I join a safety course in Chennai? NIFS Chennai runs fire and industrial safety courses at its centre on P.H. Road, Aminjikarai. Options include ADIS, DFS and the 18-month ADFS. Paid courses come with an Acharya Nagarjuna University certificate. You can also start with the free Ergonomic Safety course. Contact the centre for fees and the next batch.",
  },
  guntur: {
    title: "Fire and Safety Course in Guntur | NIFS Centre",
    description:
      "NIFS Guntur: fire and industrial safety courses with an Acharya Nagarjuna University certificate on paid courses, plus a free Ergonomic Safety course. Contact for fees.",
    intro:
      "NIFS Guntur offers fire and industrial safety training. Ask the centre about ADIS, DFS and the 18-month ADFS. Paid courses come with an Acharya Nagarjuna University certificate. NIFS has 25+ years in safety training, is NSDC approved and is ISO 9001:2015 certified. Contact the centre for fees, batch dates and the centre address.",
  },
  bhubaneswar: {
    title: "Fire and Safety Course in Bhubaneswar | NIFS Odisha",
    description:
      "Fire and industrial safety courses at NIFS Bhubaneswar, Unit 4, with an ANU certificate on paid courses. Odisha centres also in Rourkela and Berhampur. Contact for fees.",
    intro:
      `Which safety course can I join in Bhubaneswar? NIFS Bhubaneswar runs fire and industrial safety courses in Unit 4. Ask the centre about ADIS, DFS and the 18-month ADFS. Paid courses come with an Acharya Nagarjuna University certificate. NIFS is NSDC approved and ISO 9001:2015 certified, with ${SITE.tagline}. Contact the centre for fees.`,
  },
} as const;
