export type Img = { src: string; alt: string; width: number; height: number };

export type Project = {
  slug: string;
  name: string;
  cardLine: string;
  tags: string[];
  featuredLine?: string;
  linkLabel: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  facts: { label: string; value: string; href?: string }[];
  problem: string;
  builtIntro?: string;
  built: string[];
  result: string[];
  tech?: string[];
  relatedService: string;
  cover?: Img;
  slides?: Img[];
};

const cover = (slug: string, alt: string): Img => ({ src: `/work/${slug}/cover.webp`, alt, width: 1600, height: 1000 });
const slide = (slug: string, n: number, alt: string): Img => ({ src: `/work/${slug}/slide-${n}.webp`, alt, width: 1600, height: 1109 });

export const projects: Project[] = [
  {
    slug: "convitor",
    name: "Convitor",
    cardLine: "One inbox for WhatsApp, Instagram and website chat, with an AI assistant.",
    tags: ["SaaS product", "AI assistant", "Built alone"],
    featuredLine:
      "One inbox for WhatsApp, Instagram and website chat, with an AI assistant that answers customers by chat and by voice, and takes Shopify orders inside the chat. I built it alone, from the first plan to launch.",
    linkLabel: "Read the Convitor case study",
    metaTitle: "Convitor: WhatsApp & Instagram Inbox with AI | Hassan Raza",
    metaDescription:
      "How I built Convitor alone: one inbox for WhatsApp, Instagram and website chat, with an AI assistant that answers by chat and voice and takes orders.",
    h1: "Convitor: one inbox for WhatsApp, Instagram and website chat, with an AI assistant",
    facts: [
      { label: "Type", value: "SaaS product, built at Digitli" },
      { label: "My role", value: "Sole engineer, from planning to launch" },
      { label: "Link", value: "convitor.com", href: "https://convitor.com/" },
    ],
    problem:
      "Businesses get customer messages on WhatsApp, Instagram and their website. Each channel lives in a different app, so messages get missed and the team cannot work from one place. Answering the same questions all day also takes up staff time that could go to customers who need a person.",
    builtIntro: "I built Convitor alone, from scratch: the plan, the system behind it, the database, the screens and the launch.",
    built: [
      "One shared inbox for WhatsApp, Instagram and website chat. Team members can be assigned to conversations.",
      "Each business gets its own workspace, with its own team, roles and permissions. Owners control settings and billing.",
      "An AI assistant that answers customers by chat, using the business's own products and information.",
      "Live AI voice calls from the website chat, with hand-over to a team member when a person is needed.",
      "A Shopify connection, so customers can browse products and place orders inside the chat. Chat orders become real Shopify orders.",
      "Background jobs for scheduled and long-running tasks.",
    ],
    result: [
      "Convitor is live at convitor.com. Businesses can handle WhatsApp, Instagram and website conversations in one place, with AI answering routine questions and staff stepping in when needed. A mobile app is in development, so owners can reply to customers on the go.",
    ],
    tech: ["Next.js", "NestJS", "Redis", "BullMQ", "OpenRouter", "Gemini API", "WhatsApp Cloud API", "Instagram API", "Shopify", "Docker on a VPS"],
    relatedService: "ai-chatbots",
    cover: cover("convitor", "Convitor website on desktop and mobile: turn customer conversations into business growth"),
    slides: [
      slide("convitor", 1, "Convitor home page with a WhatsApp-style chat where the AI confirms a customer's order"),
      slide("convitor", 2, "Convitor page on the problems it solves: scattered conversations, missed opportunities and repetitive work"),
      slide("convitor", 3, "Convitor's AI assistant section, showing an AI reply that confirms delivery details"),
      slide("convitor", 4, "Convitor team features: shared inbox with assignments, role-based access and hand-offs"),
      slide("convitor", 5, "Convitor integrations: WhatsApp, Instagram, website chat, Shopify and a knowledge base"),
    ],
  },
  {
    slug: "ticketbox",
    name: "TicketBox.mu",
    cardLine: "A booking platform in Mauritius that stays up through big ticket releases.",
    tags: ["Booking platform", "Speed", "Payments"],
    featuredLine:
      "A booking platform in Mauritius for events, hotel stays and travel. I kept it running through big ticket releases, with client-reported peaks of around 50,000 users, and cut admin report load times from 1 to 2 minutes to under 10 seconds.",
    linkLabel: "Read the TicketBox case study",
    metaTitle: "TicketBox.mu: Booking Platform Case Study | Hassan Raza",
    metaDescription:
      "Keeping a Mauritius booking platform running through big ticket releases, adding local payments, and cutting report load times to under 10 seconds.",
    h1: "TicketBox.mu: keeping a busy booking platform fast and online",
    facts: [
      { label: "Client", value: "TicketBox.mu, Mauritius" },
      { label: "Built at", value: "Digitli" },
      { label: "My role", value: "Backend developer" },
      { label: "Link", value: "ticketbox.mu", href: "https://ticketbox.mu/" },
    ],
    problem:
      "TicketBox.mu sells tickets for events, hotel stays and travel in Mauritius. When popular tickets go on sale, a very large number of people arrive at the same moment, and the platform has to stay up. Behind the scenes, the admin reports the team relied on took 1 to 2 minutes to load. The platform also needed to accept payments through MCB Juice and Blink, two payment options used in Mauritius.",
    built: [
      "Maintained and improved the system behind the platform through high-demand ticket releases.",
      "Added MCB Juice and Blink as payment options.",
      "Rewrote the database queries behind the admin booking reports.",
    ],
    result: [
      "The platform handled ticket releases with client-reported peaks of around 50,000 users.",
      "Admin reports that took 1 to 2 minutes now load in under 10 seconds.",
    ],
    tech: ["Node.js", "MongoDB (aggregation pipelines)", "MCB Juice", "Blink"],
    relatedService: "fix-slow-software",
    cover: cover("ticketbox", "TicketBox.mu website on desktop and mobile, with search for hotels, flights, travel packages and events"),
    slides: [
      slide("ticketbox", 1, "TicketBox.mu home page with search for hotels, flights, travel packages and events in Mauritius"),
      slide("ticketbox", 2, "TicketBox.mu hotel deals and local events happening in Mauritius"),
      slide("ticketbox", 3, "TicketBox.mu day packages at Mauritius resorts"),
      slide("ticketbox", 4, "TicketBox.mu international travel packages and events"),
      slide("ticketbox", 5, "TicketBox.mu travel experiences with flights and stays"),
    ],
  },
  {
    slug: "orbit",
    name: "Orbit",
    cardLine: "An AI marketing platform that creates ad campaigns and posts automatically.",
    tags: ["AI automation", "Marketing"],
    featuredLine:
      "An AI marketing platform. I built the system that does market research and creates ad campaigns and posts on Meta and LinkedIn automatically.",
    linkLabel: "Read the Orbit case study",
    metaTitle: "Orbit: AI Marketing Automation Case Study | Hassan Raza",
    metaDescription:
      "The system behind Orbit, an AI marketing platform that does market research and creates ad campaigns and posts on Meta and LinkedIn.",
    h1: "Orbit: an AI marketing platform that does the manual work",
    facts: [
      { label: "Built at", value: "TapTap Technologies" },
      { label: "My role", value: "Backend developer" },
    ],
    problem:
      "Marketing takes a lot of manual work: researching the market, planning campaigns, and creating ads and posts for each platform one by one. Orbit set out to automate that work.",
    builtIntro: "I built the system behind the platform:",
    built: [
      "An AI chat for planning marketing.",
      "Automated market research.",
      "A prompt structure that gives each client brand its own tone and format.",
      "Automatic ad campaign creation and posting on Meta and LinkedIn, plus campaign results.",
    ],
    result: ["The core version of the platform was delivered, with AI research, campaign creation and posting running automatically."],
    tech: ["Node.js", "PostgreSQL", "OpenRouter", "Claude API", "Meta API", "LinkedIn API"],
    relatedService: "ai-automation",
  },
  {
    slug: "order-booker",
    name: "Order Booker",
    cardLine: "A field sales app made reliable and turned into a SaaS product.",
    tags: ["Field sales", "SaaS", "Reliability"],
    featuredLine:
      "A field sales app for distribution companies. I made the app and the manager dashboard reliable, and built the website and sign-up that let new companies start on their own.",
    linkLabel: "Read the Order Booker case study",
    metaTitle: "Order Booker: Field Sales App Case Study | Hassan Raza",
    metaDescription:
      "How I made a field sales app and manager dashboard reliable, then built the website and self-service sign-up that turned it into a SaaS product.",
    h1: "Order Booker: a field sales app made reliable and ready for new customers",
    facts: [
      { label: "Built at", value: "Digitli" },
      { label: "My role", value: "Full-stack developer" },
      { label: "Link", value: "getorderbooker.com", href: "https://getorderbooker.com/" },
    ],
    problem:
      "Order Booker helps distribution companies manage their sales teams in the field. Sales reps use a mobile app and managers use a web dashboard. Problems in both made them unreliable. There was also no way for a new company to sign up and start using it on its own.",
    built: [
      "Found and fixed the problems that made the mobile app and the manager dashboard unreliable, on both the app side and the server side.",
      "Built the marketing website.",
      "Built self-service sign-up, so a new company can start without help.",
    ],
    result: ["The app and dashboard work reliably, and Order Booker is now a SaaS product that new companies can sign up for themselves."],
    tech: ["Node.js"],
    relatedService: "fix-slow-software",
    cover: cover("order-booker", "Order Booker website on desktop and mobile: order booking app for distribution teams"),
    slides: [
      slide("order-booker", 1, "Order Booker home page: take the order at the shop, with the sales rep app on a phone"),
      slide("order-booker", 2, "Order Booker page on the challenges of managing a field sales team"),
      slide("order-booker", 3, "Order Booker mobile app screens for sales reps"),
      slide("order-booker", 4, "Order Booker web dashboard for managers with sales and visit figures"),
      slide("order-booker", 5, "Order Booker steps from the shop visit to the manager's dashboard"),
    ],
  },
  {
    slug: "app-foundation",
    name: "Reusable app foundation",
    cardLine: "Cut app delivery from about 2.5 months to 1.5 months.",
    tags: ["Mobile apps", "Faster delivery"],
    linkLabel: "Read the Reusable app foundation case study",
    metaTitle: "Faster App Delivery with a Shared Foundation | Hassan Raza",
    metaDescription:
      "A reusable backend for login, sessions and notifications that cut app delivery from about 2.5 months to 1.5 months across 5+ mobile apps.",
    h1: "A shared app foundation that cut delivery time from 2.5 to 1.5 months",
    facts: [
      { label: "Built at", value: "SybexLab" },
      { label: "My role", value: "Node.js developer" },
    ],
    problem:
      "Every new mobile app at SybexLab needed the same basic parts: user login, sessions and notifications. Building them again for each app took time, and each new version had to be tested again.",
    built: ["A reusable backend foundation that handles login, sessions and notifications. New apps start with these parts already built and tested."],
    result: ["App delivery time went from about 2.5 months to about 1.5 months across 5+ mobile apps, with less repeated testing work."],
    tech: ["Node.js", "NestJS", "MongoDB", "AWS"],
    relatedService: "saas-development",
  },
  {
    slug: "e-ble",
    name: "E-ble",
    cardLine: "A community management platform for properties in the GCC.",
    tags: ["Property", "Platform"],
    linkLabel: "Read the E-ble case study",
    metaTitle: "E-ble: Community Management Platform | Hassan Raza",
    metaDescription:
      "Backend services and features for E-ble, a community management platform for property owners, staff and tenants in the GCC.",
    h1: "E-ble: a community management platform for GCC properties",
    facts: [
      { label: "Client", value: "Asasa Tech" },
      { label: "Built at", value: "SybexLab" },
      { label: "My role", value: "Backend developer, plus frontend features" },
      { label: "Link", value: "e-ble.com", href: "https://e-ble.com/" },
    ],
    problem:
      "A residential community has three groups who need to work together: property owners, staff and tenants. E-ble gives all three one platform.",
    built: ["Backend services for the platform, plus features in the web app."],
    result: ["I delivered backend services and web app features for E-ble (e-ble.com), a platform for property owners, staff and tenants across the GCC."],
    tech: ["NestJS", "MongoDB", "AWS", "React"],
    relatedService: "custom-software",
    cover: cover("e-ble", "E-ble website on desktop and mobile: unified community management platform for the GCC"),
    slides: [
      slide("e-ble", 1, "E-ble home page with the property management dashboard"),
      slide("e-ble", 2, "E-ble page showing the types of communities it supports"),
      slide("e-ble", 3, "E-ble features including local payment gateways and in-region data hosting"),
    ],
  },
  {
    slug: "turnbnb",
    name: "TurnBnB",
    cardLine: "A database redesign for a US client's app.",
    tags: ["Database", "Team of three countries"],
    linkLabel: "Read the TurnBnB case study",
    metaTitle: "TurnBnB: Database Redesign Case Study | Hassan Raza",
    metaDescription:
      "Redesigning the database layer of a US client's app across 22+ collections, with shared rules for a team in the US, Italy and India.",
    h1: "TurnBnB: a database redesign for a team across three countries",
    facts: [
      { label: "Client", value: "TurnBnB (US)" },
      { label: "My role", value: "Backend developer, freelance" },
      { label: "Dates", value: "Dec 2025 to Apr 2026" },
    ],
    problem:
      "The app's data was spread across more than 22 collections (groups of related records), and developers in the US, Italy and India were all working with it. The team needed one clear, shared way to read, store and change that data.",
    built: [
      "A redesigned database layer: one shared place in the code that handles all reading and writing of data.",
      "A plan for changing the data structure safely as the app grows.",
      "Shared rules for the whole team on how to use the data layer.",
    ],
    result: ["The team across the US, Italy and India works from one data layer and one set of rules across 22+ collections."],
    tech: ["Node.js", "MongoDB"],
    relatedService: "fix-slow-software",
  },
  {
    slug: "lulwah-fashion",
    name: "Lulwah Fashion",
    cardLine: "An online store for a UAE fashion retailer.",
    tags: ["E-commerce"],
    linkLabel: "Read the Lulwah Fashion case study",
    metaTitle: "Lulwah Fashion: E-commerce Store Case Study | Hassan Raza",
    metaDescription:
      "An online store for a UAE retailer of Pakistani designer womenswear, built and launched as a first version and self-hosted.",
    h1: "Lulwah Fashion: an online store for a UAE fashion retailer",
    facts: [
      { label: "Client", value: "Lulwah Fashion, UAE" },
      { label: "My role", value: "Full-stack developer, freelance" },
      { label: "Year", value: "2026" },
    ],
    problem: "Lulwah Fashion sells Pakistani designer womenswear in the UAE and needed its own online store.",
    built: ["A first version of the online store, covering the customer-facing shop and the system behind it, hosted on the client's own server."],
    result: ["The store is live."],
    tech: ["Next.js", "Express", "MongoDB", "Self-hosted on a VPS"],
    relatedService: "custom-software",
  },
  {
    slug: "junaidi-group",
    name: "Junaidi Group",
    cardLine: "An internal quotation tool for a travel agency.",
    tags: ["Internal tool"],
    linkLabel: "Read the Junaidi Group case study",
    metaTitle: "Junaidi Group: Travel Quotation Tool | Hassan Raza",
    metaDescription: "An internal quotation tool for a Karachi Hajj, Umrah and travel agency, built for its staff and now live.",
    h1: "Junaidi Group: a quotation tool for a Hajj, Umrah and travel agency",
    facts: [
      { label: "Client", value: "Junaidi Group, Karachi" },
      { label: "My role", value: "Developer, freelance" },
      { label: "Year", value: "2026" },
      { label: "Link", value: "No public link (the tool is behind a login)" },
    ],
    problem: "Junaidi Group's staff prepare quotations for Hajj, Umrah and travel packages. They needed a tool built for that job.",
    built: ["An internal quotation tool for the agency's staff."],
    result: ["The tool is live and used inside the agency."],
    relatedService: "custom-software",
  },
];

export const featuredProjects = projects.filter((p) => p.featuredLine);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
