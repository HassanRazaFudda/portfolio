export type Service = {
  slug: string;
  name: string;
  short: string;
  linkLabel: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  howItWorks?: string[];
  looksLike: string[];
  related: { slug: string; name: string; text: string }[];
};

export const services: Service[] = [
  {
    slug: "ai-automation",
    name: "AI automation for your business",
    short: "Let software handle the replies, follow-ups and data entry your team does by hand.",
    linkLabel: "Read about AI automation",
    metaTitle: "AI Automation for Small Business | Hassan Raza",
    metaDescription:
      "Stop doing the same tasks by hand. I build AI automation that replies to customers, follows up on leads and keeps your spreadsheets up to date.",
    h1: "AI automation for your business",
    intro:
      "If someone on your team copies the same details from WhatsApp into a spreadsheet every day, a computer can do that job. I look at how your business runs, find the tasks that repeat, and build automation that does them for you. Your staff get their time back for work that needs a person.",
    looksLike: [
      "New customer messages answered straight away, at any hour",
      "Leads followed up automatically when they go quiet",
      "Orders and enquiries added to Google Sheets or your CRM without anyone typing them",
      "Details moved between the tools you already use, such as Shopify, Google Sheets and your database",
    ],
    related: [
      { slug: "convitor", name: "Convitor", text: "an AI assistant that answers customers and creates Shopify orders from the chat." },
      { slug: "orbit", name: "Orbit", text: "market research and ad campaign creation done automatically." },
    ],
  },
  {
    slug: "ai-chatbots",
    name: "AI assistants and chatbots",
    short: "WhatsApp, Instagram and website assistants that answer customers, take orders and pass chats to your staff.",
    linkLabel: "Read about AI chatbots",
    metaTitle: "WhatsApp and Instagram AI Chatbots | Hassan Raza",
    metaDescription:
      "AI chatbots for WhatsApp, Instagram and your website that answer customers, take orders and hand chats to your staff when needed.",
    h1: "WhatsApp, Instagram and website chatbots for your business",
    intro:
      "Customers message you at all hours and expect a quick answer. I build AI assistants that reply on WhatsApp, Instagram and your website, using your own products, prices and business information. When a question needs a person, the assistant hands the chat to someone on your team.",
    looksLike: [
      "Answers customer questions using your product list and your own business information",
      "Shows products and takes orders inside the chat, and sends them straight to your Shopify store",
      "Passes the conversation to a staff member when a person is needed",
      "One shared inbox, so your team sees every WhatsApp, Instagram and website message in one place",
      "Can also answer live voice calls from your website",
    ],
    related: [
      { slug: "convitor", name: "Convitor", text: "one inbox for WhatsApp, Instagram and website chat, with an AI assistant built in." },
    ],
  },
  {
    slug: "connect-ai-to-your-tools",
    name: "Connect AI to your existing tools",
    short: "Give ChatGPT or Claude safe access to your Shopify store, spreadsheets, CRM or database.",
    linkLabel: "Read about connecting AI",
    metaTitle: "Connect AI to Shopify, Sheets and Your CRM | Hassan Raza",
    metaDescription:
      "Connect ChatGPT or Claude to your Shopify store, Google Sheets, CRM or database so AI can answer questions and do tasks using your own data.",
    h1: "Connect ChatGPT or Claude to your business tools",
    intro:
      "AI tools like ChatGPT and Claude are useful, but on their own they know nothing about your business. I connect them to your real data, such as your Shopify store, Google Sheets, CRM or database, so they can look things up and do tasks for you. You ask a question in plain words and get an answer based on your own records.",
    howItWorks: [
      "Each of your tools has a way for other software to connect to it. I build that connection and decide exactly what the AI can see and change.",
      "One way I do this is with MCP (Model Context Protocol). Think of it as a standard plug that lets an AI assistant like Claude use one of your tools, with only the access you choose to give it.",
    ],
    looksLike: [
      "An AI assistant that checks products and orders in your Shopify store",
      "Ask questions about your sales or customers and get answers from your own spreadsheets or database",
      "AI that updates your CRM or Google Sheets after a customer conversation",
      "Clear limits on what the AI can see and what it is allowed to change",
    ],
    related: [
      { slug: "convitor", name: "Convitor", text: "an AI assistant connected to Shopify, so customers can browse and order inside the chat." },
      { slug: "orbit", name: "Orbit", text: "AI connected to Meta and LinkedIn to create ad campaigns and posts." },
    ],
  },
  {
    slug: "custom-software",
    name: "Custom software and internal tools",
    short: "Quotation systems, booking systems, dashboards and admin panels built around how you work.",
    linkLabel: "Read about custom software",
    metaTitle: "Custom Software Developer in Karachi | Hassan Raza",
    metaDescription:
      "Custom software and internal tools for your business: quotation systems, booking systems, dashboards and admin panels built around how you work.",
    h1: "Custom software and internal tools, built around how you work",
    intro:
      "Ready-made software often fits your business only halfway, so your team fills the gaps with spreadsheets and WhatsApp groups. I build tools that match the way you already work: a quotation system for your sales team, a booking system for your customers, or a dashboard that shows the numbers you check every day.",
    looksLike: [
      "Quotation and pricing tools for your staff",
      "Booking and reservation systems",
      "Dashboards and admin panels",
      "Field sales apps with a dashboard for managers",
      "Online stores",
    ],
    related: [
      { slug: "junaidi-group", name: "Junaidi Group", text: "an internal quotation tool for a travel agency." },
      { slug: "ticketbox", name: "TicketBox.mu", text: "a booking platform for events, hotel stays and travel." },
      { slug: "order-booker", name: "Order Booker", text: "a field sales app with a manager dashboard." },
      { slug: "lulwah-fashion", name: "Lulwah Fashion", text: "an online store for a UAE fashion retailer." },
    ],
  },
  {
    slug: "saas-development",
    name: "SaaS product development",
    short: "From idea to a launched product that customers can sign up for and pay for.",
    linkLabel: "Read about SaaS development",
    metaTitle: "SaaS Development, From Idea to Launch | Hassan Raza",
    metaDescription:
      "Have an idea for a software product? I plan, build and launch SaaS products end to end, from the first plan to a live product.",
    h1: "SaaS product development, from idea to launch",
    intro:
      "You have an idea for a software product and need someone who can build all of it. I plan, build and launch SaaS products from start to finish: the system behind it, the database, the screens your customers use, and the server it runs on. I built Convitor this way, on my own, from the first plan to a live product.",
    looksLike: [
      "Turning your idea into a clear first version",
      "Sign-up, accounts, teams, roles and permissions",
      "Online payments and billing",
      "A marketing website and self-service sign-up",
      "Launch, hosting and support after launch",
    ],
    related: [
      { slug: "convitor", name: "Convitor", text: "a SaaS product I built alone, from plan to launch." },
      { slug: "order-booker", name: "Order Booker", text: "turned into a SaaS product with its own website and sign-up." },
      { slug: "orbit", name: "Orbit", text: "the system behind an AI marketing platform." },
    ],
  },
  {
    slug: "fix-slow-software",
    name: "Fixing slow or unreliable systems",
    short: "Find out why your software is slow or keeps breaking, and fix the cause.",
    linkLabel: "Read about fixing slow software",
    metaTitle: "Fix Slow or Unreliable Software | Hassan Raza",
    metaDescription:
      "Slow reports, crashing apps and busy-day failures cost you customers. I find the cause and fix it, like cutting a 2-minute report to under 10 seconds.",
    h1: "Fix slow or unreliable software",
    intro:
      "Slow reports, apps that crash, and systems that struggle on busy days cost you time and customers. I find out why your software is slow or keeps breaking, then fix the cause. On one booking platform, admin reports that took 1 to 2 minutes to load came down to under 10 seconds.",
    looksLike: [
      "Finding out what makes your pages and reports slow",
      "Rewriting slow database queries",
      "Making apps and dashboards that keep failing reliable",
      "Preparing your system for busy days, such as ticket releases",
      "A shared foundation so new features stop breaking old ones",
    ],
    related: [
      { slug: "ticketbox", name: "TicketBox.mu", text: "admin reports from 1 to 2 minutes down to under 10 seconds." },
      { slug: "order-booker", name: "Order Booker", text: "an unreliable app and dashboard made dependable." },
      { slug: "turnbnb", name: "TurnBnB", text: "a database layer redesigned for a team in three countries." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
