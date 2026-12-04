export const story = [
  "I'm a software engineer from Karachi, Pakistan. I started my career at Digitli in 2022, working on the system behind TicketBox.mu, a booking platform in Mauritius. Keeping it running through big ticket releases showed me how much a slow or broken system costs a business.",
  "Since then I have built backends for mobile apps at SybexLab, worked on an AI marketing platform at TapTap Technologies, and taken on freelance projects for clients in the US, the UAE and Karachi. In September 2026 I rejoined Digitli, where I built Convitor on my own, from the first plan to a live product.",
  "Today I build software, AI assistants and automations for businesses. Before I write any code, I take time to understand how a business actually runs. I explain things in plain language, and I build systems that are easy to maintain, not just quick to launch.",
];

export type Job = {
  company: string;
  title: string;
  where?: string;
  periods: { dates: string; note?: string; items: string[] }[];
};

export const experience: Job[] = [
  {
    company: "Digitli",
    title: "Software Engineer",
    where: "Karachi",
    periods: [
      {
        dates: "Sep 2026 – Present",
        note: "rejoined",
        items: [
          "Built Convitor (convitor.com), a multi-tenant SaaS platform, as the only engineer.",
          "Made the Order Booker (getorderbooker.com) mobile app and manager dashboard reliable, and built its marketing site and self-service sign-up.",
        ],
      },
      {
        dates: "Jul 2022 – Aug 2024",
        items: [
          "Developed and maintained the backend of TicketBox.mu through ticket releases with client-reported peaks of around 50,000 users. Integrated the MCB Juice and Blink payment gateways.",
          "Rewrote the database queries behind the admin booking reports, cutting load times from 1 to 2 minutes to under 10 seconds.",
          "Worked on the backend of Order Booker.",
        ],
      },
    ],
  },
  {
    company: "TapTap Technologies Ltd",
    title: "NodeJS Developer (Backend)",
    periods: [
      {
        dates: "Jan 2026 – Jul 2026",
        items: [
          "Built the backend of Orbit (orbit-marketing.io), an AI marketing platform: AI chat, automated market research, and automatic ad campaigns and posts on Meta and LinkedIn.",
          "Also worked on Vanaways (vanaways.co.uk), a UK van sales platform with Stripe payments, and HIW-Portal, a health tracking portal.",
        ],
      },
    ],
  },
  {
    company: "IBA Karachi",
    title: "Teaching Assistant, Big Data Analytics (part-time)",
    periods: [{ dates: "Sep 2025 – Dec 2025", items: ["Guided lab work and reviewed student code in Python, SQL, MongoDB, Neo4j and Flask."] }],
  },
  {
    company: "SybexLab Pvt. Ltd",
    title: "Senior Executive, Node.js Developer",
    periods: [
      {
        dates: "Aug 2024 – Sep 2025",
        items: [
          "Built a reusable backend foundation for login, sessions and notifications that cut app delivery from about 2.5 months to 1.5 months across 5+ mobile apps.",
          "Built backend services and frontend features for E-ble (e-ble.com), a GCC community management platform, and the backend of Retrego (retrego.com), a retreat booking platform. Both were for the client Asasa Tech.",
          "Built backends for 5+ mobile apps, including AI Advisor, a fintech app on Google Play with Gemini AI and real-time stock updates.",
        ],
      },
    ],
  },
];

export const freelance = [
  { name: "TurnBnB", client: "US client", role: "Backend Developer", dates: "Dec 2025 – Apr 2026", text: "Redesigned the database layer across 22+ collections for a team in the US, Italy and India." },
  { name: "Lulwah Fashion", client: "UAE client", role: "Full-Stack Developer", dates: "2026", text: "Delivered a live e-commerce store." },
  { name: "Junaidi Group", client: "Karachi", role: "Developer", dates: "2026", text: "Built a live internal quotation tool for a Hajj, Umrah and travel agency." },
  { name: "Investor Lounge", client: "part-time, remote", role: "Frontend Developer", dates: "Aug 2023 – Jan 2024", text: "Built financial dashboards with real-time stock data in React." },
];

export const education = {
  degree: "BS Software Engineering",
  school: "Sindh Madressatul Islam University (SMIU), Karachi",
  year: "Graduated 2025",
};

export const certifications = [
  "Big Data Analytics, IBA Karachi (2025)",
  "Cloud Data Engineering, Saylani Mass IT Training (SMIT) (2025)",
  "Web and App Development, Saylani Mass IT Training (SMIT) (2021)",
];
