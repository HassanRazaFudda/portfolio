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
  faq: { q: string; a: string }[];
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
    faq: [
      {
        q: "What kind of tasks can be automated?",
        a: "Tasks that follow the same steps every time: replying to common customer messages, following up on leads, and copying orders or enquiries into Google Sheets or your CRM. If someone on your team does the same thing by hand every day, it is usually a good place to start.",
      },
      {
        q: "Do I have to change the tools my team uses?",
        a: "No. The automation works with the tools you already use, such as WhatsApp, Shopify, Google Sheets and your database. Your team keeps working the way they do now, with less typing.",
      },
      {
        q: "How do I know what to automate first?",
        a: "In our first conversation, you tell me how a normal day runs. I point out the tasks that repeat most and take the most time. The written plan I send says which ones I would start with and why, with the price and timeline.",
      },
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
    faq: [
      {
        q: "Which channels can the assistant reply on?",
        a: "WhatsApp, Instagram and your website chat. It can also answer live voice calls from your website. Every message arrives in one shared inbox, so your team sees all conversations in one place.",
      },
      {
        q: "What happens when the assistant cannot answer a question?",
        a: "It passes the chat to someone on your team. They see the whole conversation and continue from where the assistant stopped, so the customer does not have to repeat themselves.",
      },
      {
        q: "Where does the assistant get its answers?",
        a: "From your own information: your product list, your prices and your business details. It is set up to answer from what you give it, so its answers match what you actually sell.",
      },
      {
        q: "Can customers place orders inside the chat?",
        a: "Yes. The assistant can show products and take orders in the chat, and send them straight to your Shopify store.",
      },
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
    faq: [
      {
        q: "What is MCP?",
        a: "MCP stands for Model Context Protocol. Think of it as a standard plug that lets an AI assistant like Claude use one of your tools, such as your store or a spreadsheet, with only the access you choose to give it.",
      },
      {
        q: "Is it safe to give AI access to my business data?",
        a: "You decide what the AI can see and what it is allowed to change. I set clear limits for each tool, for example letting it read orders without being able to edit them.",
      },
      {
        q: "Which tools can AI be connected to?",
        a: "Shopify, Google Sheets, CRMs and databases are common examples. If a tool lets other software connect to it, I can usually connect AI to it too.",
      },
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
    faq: [
      {
        q: "Why not just use ready-made software?",
        a: "If a ready-made tool fits your business well, use it. Custom software makes sense when your team fills the gaps with spreadsheets and WhatsApp groups because the ready-made tool only fits halfway.",
      },
      {
        q: "Who owns the software when it is finished?",
        a: "You do. Once the project is paid for, the code, the accounts and the data belong to your business. Everything runs in accounts you control, so you are never locked in to me.",
      },
      {
        q: "How does a project start?",
        a: "We talk about how your business works today and what slows you down. Then I send you a written plan with the price and timeline before any work starts.",
      },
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
    faq: [
      {
        q: "Can you build the whole product on your own?",
        a: "Yes. I plan and build every part: the system behind it, the database, the screens your customers use, and the server it runs on. I built Convitor this way, on my own, from the first plan to a live product.",
      },
      {
        q: "What goes into the first version?",
        a: "Only what your first customers need to sign up, use the main feature and pay. We agree on the list in writing before I start, so the first version launches sooner and you can learn from real users.",
      },
      {
        q: "Do you help after launch?",
        a: "Yes. I handle the launch and hosting, and I fix any problems that come from my work. If you want ongoing help, such as new features or updates, we agree on a simple monthly arrangement.",
      },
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
    faq: [
      {
        q: "How do you find out why my software is slow?",
        a: "I measure which pages and reports are slow and trace each one to its cause. In many systems the cause is the database queries behind a page, which can be rewritten to do the same job much faster.",
      },
      {
        q: "Do you need to rebuild the whole system?",
        a: "Not necessarily. I start by finding the cause and fixing that. If part of the system does need to be rebuilt, the written plan says so and explains why before any work starts.",
      },
      {
        q: "Can you work on software that someone else built?",
        a: "Yes. I start by reading the code and learning how it works before I change anything, so fixes do not break the parts that already work.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
