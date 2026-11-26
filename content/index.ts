import {
  Bot,
  ChartNoAxesCombined,
  Compass,
  FileSearch,
  Megaphone,
  Repeat2,
  Sparkles,
  Target,
} from "lucide-react";

export const services = [
  {
    slug: "ai-marketing-strategy",
    title: "AI Marketing Strategy",
    description: "A focused marketing roadmap shaped around your audience, positioning, goals, and capacity.",
    problem: "You are trying tactics without knowing which ones deserve your time or budget.",
    benefit: "A clearer direction for what to do, why it matters, and where AI can help.",
    includes: ["Business and presence review", "Audience and competitor research", "Opportunity mapping", "90-day action plan"],
    icon: Compass,
  },
  {
    slug: "content-strategy",
    title: "AI-Powered Content Strategy",
    description: "A sustainable content system that attracts the right people without consuming your week.",
    problem: "Content feels random, repetitive, or disconnected from the goals of the business.",
    benefit: "More purposeful content, a more consistent presence, and fewer blank-page moments.",
    includes: ["Content pillars", "Audience-led topics", "Channel plan", "AI-assisted workflow"],
    icon: Sparkles,
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    description: "A practical social strategy designed to build visibility, trust, and customer interest.",
    problem: "You post regularly, but engagement rarely turns into meaningful business conversations.",
    benefit: "A social presence that supports awareness, consideration, and lead generation.",
    includes: ["Platform priorities", "Campaign concepts", "Engagement plan", "Performance review"],
    icon: Megaphone,
  },
  {
    slug: "marketing-automation",
    title: "Marketing Automation",
    description: "Simple workflows that reduce repetitive work while keeping the customer experience human.",
    problem: "Important marketing tasks depend on manual follow-up and are easy to miss.",
    benefit: "A more reliable workflow and more time for work that needs your judgment.",
    includes: ["Workflow audit", "Tool recommendations", "Automation blueprint", "Implementation guidance"],
    icon: Repeat2,
  },
  {
    slug: "lead-generation",
    title: "Lead Generation",
    description: "A connected plan for attracting better-fit prospects and making the next step obvious.",
    problem: "Your business gets attention, but not enough qualified inquiries.",
    benefit: "A clearer path from first impression to conversation, inquiry, or purchase.",
    includes: ["Lead offer strategy", "Customer journey mapping", "Landing page direction", "CTA optimization"],
    icon: Target,
  },
  {
    slug: "digital-marketing-audit",
    title: "Digital Marketing Audit",
    description: "An expert review of your current presence, funnel, content, and growth opportunities.",
    problem: "You know something is underperforming, but you cannot see the full picture.",
    benefit: "Prioritized recommendations based on the gaps that matter most right now.",
    includes: ["Website review", "Channel assessment", "Conversion friction", "Priority recommendations"],
    icon: FileSearch,
  },
  {
    slug: "conversion-optimization",
    title: "Conversion Optimization",
    description: "Improve the moments that help visitors understand, trust, and act on your offer.",
    problem: "Traffic reaches your website or profiles but too few people take the next step.",
    benefit: "A clearer journey designed to turn more attention into meaningful action.",
    includes: ["Offer clarity review", "Page messaging", "CTA strategy", "Conversion recommendations"],
    icon: ChartNoAxesCombined,
  },
  {
    slug: "ai-content-creation",
    title: "AI Content Creation",
    description: "A quality-first workflow for producing content faster without flattening your voice.",
    problem: "Content creation takes too long, but generic AI output does not sound like your brand.",
    benefit: "Faster production with stronger guardrails for clarity, personality, and accuracy.",
    includes: ["Voice guidelines", "Prompt systems", "Editorial workflow", "Quality checks"],
    icon: Bot,
  },
];

export type BlogPost = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  accent: string;
  image: string;
  imageAlt: string;
  content: { heading: string; paragraphs: string[]; bullets?: string[] }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "7-ways-small-businesses-can-use-ai",
    category: "AI Marketing",
    title: "7 Ways Small Businesses Can Use AI to Save Time and Grow",
    excerpt: "Practical ways to use AI for research, content, customer insight, and repetitive marketing work.",
    date: "November 18, 2026",
    readTime: "7 min read",
    accent: "blue",
    image: "/images/blog/ai-for-small-business.webp",
    imageAlt: "A small business marketing workspace surrounded by seven tactile AI-assisted growth ideas",
    content: [
      { heading: "Start with the work, not the tool", paragraphs: ["AI is most useful when it removes a real constraint. Begin by listing the marketing tasks that are repetitive, slow, or difficult to start—then decide where assistance would create the most value."] },
      { heading: "Research your customers faster", paragraphs: ["AI can help organize interview notes, reviews, search queries, and sales conversations into recurring themes. Those patterns can improve your message, content topics, and offer positioning."], bullets: ["Summarize recurring questions", "Group feedback by problem", "Turn raw notes into messaging hypotheses"] },
      { heading: "Build a reusable content system", paragraphs: ["Use AI to expand one strong idea into several formats, create first drafts, and adapt content for different channels. Keep a human review step so the final work remains accurate and recognizably yours."] },
      { heading: "Improve follow-up without losing the human touch", paragraphs: ["Simple automations can send confirmations, organize leads, and remind you when a personal response is needed. The best workflow automates administration—not the relationship."] },
      { heading: "Measure what helps the business", paragraphs: ["More output is not automatically better marketing. Track the signals closest to business value: qualified conversations, inquiries, appointments, and sales—not just impressions."] },
    ],
  },
  {
    slug: "why-social-media-isnt-generating-customers",
    category: "Social Media",
    title: "Why Your Social Media Isn't Generating Customers",
    excerpt: "The difference between consistent posting and a social strategy that creates business opportunities.",
    date: "November 11, 2026",
    readTime: "6 min read",
    accent: "violet",
    image: "/images/blog/social-media-customers.jpg",
    imageAlt: "A paper pathway connecting social media content to a real customer conversation",
    content: [
      { heading: "Consistency is only one part of the system", paragraphs: ["Posting often can make your business visible, but visibility alone does not explain why someone should care, trust you, or take the next step."] },
      { heading: "Match content to customer questions", paragraphs: ["Strong content makes the customer feel understood. Use real sales questions, objections, and decision criteria as the raw material for your content plan."], bullets: ["Problem-aware content", "Decision-making content", "Proof and process content", "Clear next-step content"] },
      { heading: "Make the next step obvious", paragraphs: ["Every post does not need a hard sell, but your profile and content ecosystem should make it easy to understand what you offer and how to begin."] },
    ],
  },
  {
    slug: "best-ai-marketing-tools-for-small-business",
    category: "AI Tools",
    title: "How to Choose AI Marketing Tools for Your Small Business",
    excerpt: "A decision framework for choosing useful tools without creating a complicated technology stack.",
    date: "November 4, 2026",
    readTime: "8 min read",
    accent: "cyan",
    image: "/images/blog/choosing-ai-tools.jpg",
    imageAlt: "A carefully selected set of AI marketing tools arranged on an editorial desk",
    content: [
      { heading: "A tool should earn its place", paragraphs: ["Choose tools based on a defined workflow and outcome. If a product adds another dashboard but does not save time, improve quality, or reveal useful insight, it is probably not helping."] },
      { heading: "Evaluate the whole workflow", paragraphs: ["Look beyond a single impressive feature. Consider how information enters the tool, who reviews the output, and how the result reaches the customer."], bullets: ["Ease of use", "Data and privacy controls", "Output quality", "Integration with current tools", "Ongoing cost"] },
      { heading: "Keep human approval where judgment matters", paragraphs: ["Automate predictable steps. Keep a person responsible for claims, brand voice, sensitive messages, and strategic decisions."] },
    ],
  },
  {
    slug: "build-digital-marketing-strategy-with-ai",
    category: "Digital Marketing",
    title: "How to Build a Digital Marketing Strategy With AI",
    excerpt: "A straightforward framework for connecting business goals, audience insight, channels, and execution.",
    date: "October 28, 2026",
    readTime: "9 min read",
    accent: "indigo",
    image: "/images/blog/digital-strategy-with-ai.jpg",
    imageAlt: "A connected paper map linking audience, content, channels and business growth",
    content: [
      { heading: "Define the business outcome", paragraphs: ["Start with the result the business needs: more qualified consultations, repeat purchases, local discovery, or a stronger pipeline. This keeps the marketing plan grounded."] },
      { heading: "Choose a focused customer and message", paragraphs: ["AI can accelerate research, but the strategy still needs a clear decision about who matters most and what problem the business is best positioned to solve."] },
      { heading: "Build a small, connected channel system", paragraphs: ["Choose channels that work together rather than trying to appear everywhere."], bullets: ["One discovery channel", "One trust-building channel", "One conversion destination", "One follow-up system"] },
    ],
  },
  {
    slug: "automate-repetitive-marketing-tasks",
    category: "Automation",
    title: "How to Automate Repetitive Marketing Tasks Without Sounding Robotic",
    excerpt: "Where automation helps, where it hurts, and how to keep the customer experience personal.",
    date: "October 21, 2026",
    readTime: "6 min read",
    accent: "slate",
    image: "/images/blog/marketing-automation-human.jpg",
    imageAlt: "A warm handcrafted marketing workflow that ends with a personal human message",
    content: [
      { heading: "Automate coordination, not care", paragraphs: ["Scheduling, tagging, routing, reminders, and reporting are good automation candidates. Empathy, negotiation, and nuanced advice usually are not."] },
      { heading: "Map the trigger and the handoff", paragraphs: ["Every automation needs a clear start, expected output, error path, and owner. This prevents silent failures and confusing customer experiences."] },
      { heading: "Review the system regularly", paragraphs: ["Marketing changes. Check automations for outdated links, old offers, missed edge cases, and messages that no longer sound like the business."] },
    ],
  },
  {
    slug: "use-ai-for-social-media-marketing",
    category: "Content Marketing",
    title: "How to Use AI for Social Media Marketing Without Losing Your Voice",
    excerpt: "A quality-first workflow for ideation, drafting, repurposing, and brand review.",
    date: "October 14, 2026",
    readTime: "7 min read",
    accent: "rose",
    image: "/images/blog/ai-social-media-brand-voice.webp",
    imageAlt: "A creator selecting an expressive social media concept beside a microphone and notebook",
    content: [
      { heading: "Give AI something specific to work with", paragraphs: ["The strongest output begins with real source material: your point of view, customer questions, examples, offers, and brand guidelines."] },
      { heading: "Use a staged workflow", paragraphs: ["Separate ideation, drafting, editing, and approval. Trying to generate a perfect post in one prompt usually produces bland content."], bullets: ["Start from a real insight", "Draft for one audience and goal", "Edit for voice and accuracy", "Add a natural next step"] },
      { heading: "Protect the parts only you can provide", paragraphs: ["Your judgment, lived experience, taste, and willingness to take a position are what make content valuable. AI should help express those ingredients—not replace them."] },
    ],
  },
];

