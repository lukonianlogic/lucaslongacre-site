export const person = {
  name: "Lucas Longacre",
  pronouns: "he/him",
  title: "Head of Product",
  company: "Inlightened",
  tagline: "AI & LLM Innovator — Builder of Simple, Elegant, High-Impact Products",
  blurb:
    "15+ years building products, from technical direction and video production to leading AI-powered product teams. Right now I design product architecture and build with Claude Code, pairing AI-assisted development with hands-on system design.",
  openToWork: true,
  openToWorkNote: "Open to Head of Product / senior AI product leadership roles.",
  email: "me@lucaslongacre.com",
  resumeUrl: "/resume.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/lucaslongacre/",
    github: "https://github.com/lukonianlogic",
    medium: "https://medium.com/@lucas-longacre",
    substack: "https://lucaslongacre.substack.com",
    podcast: "https://www.signalandnoise.ai/executive-voices",
  },
};

export const consulting = {
  headline: "Also available for consulting",
  entity: "Operating through LL Labs, LLC",
  pitch:
    "Outside of Inlightened, I help companies streamline internal workflows, automate manual processes, and turn scattered data into dashboards their teams can actually use — saving money, freeing up your team's time, and reducing dependence on expensive third-party tools.",
  services: [
    "Automate repetitive, manual processes",
    "Build custom dashboards for real-time insights",
    "Organize and structure your data so you can actually use it",
    "Cut costs by reducing dependence on expensive third-party apps",
    "Keep control of where your data lives",
    "Design fraud prevention and identity verification for your platform",
  ],
  fraud: {
    title: "AI Fraud Protection",
    layersNote:
      "The layers work together: behavioral signals flag risk early, ID verification confirms a real person is behind the account, and credential checks confirm that person is who they claim to be professionally.",
    audience: [
      "Marketplaces and networks that onboard credentialed professionals",
      "Platforms where fake or duplicate accounts cost money or erode trust",
      "Teams that still verify identity or credentials by hand",
    ],
    intro:
      "I designed and launched the fraud-prevention layer for a credentialed-professional marketplace: three layers of defense that stop bad actors before they reach your platform, without slowing down legitimate users.",
    pillars: [
      {
        title: "Behavioral detection",
        description:
          "Automated alerts on suspicious signup activity, plus pattern recognition that flags profiles that look manufactured rather than real, so reviewers focus on the highest-risk accounts first.",
      },
      {
        title: "Identity verification",
        description:
          "Government-issued ID verification through Stripe Identity, with a monitoring dashboard to send verification links and track completion end to end.",
      },
      {
        title: "Credential verification",
        description:
          "Checks against authoritative public sources: NPPES for NPI validation and Axuall for licenses, credentials, and any disciplinary history.",
      },
    ],
  },
  ctaNote: "Tell me a bit about what you're working on and I'll follow up.",
};

export const about = {
  paragraphs: [
    "I'm a Head of Product who specializes in turning complex AI systems into clear, practical products people love.",
    "With 15+ years spanning software, media tech, healthcare, and immersive experiences, I've built a career around simplifying complexity. My work sits at the intersection of AI, UX, and engineering, where clarity and execution matter most.",
    "I combine deep technical fluency (Claude, OpenAI, Vertex, Pinecone, GCP, MySQL/MongoDB, Python/JS) with systems thinking and calm, intentional product leadership. I partner closely with engineers and designers to ship features that are grounded in real user behavior, not hype.",
  ],
  focusAreas: [
    "Practical, responsible AI that solves real user problems",
    "Solutions that are safe and respect user privacy and data",
    "Clear product strategy and crisp communication",
    "Useful, ethical systems thinking",
    "High-velocity experimentation",
    "Building products teams trust and users value",
  ],
};

export const linkedinArticles = [
  {
    title: "How Inlightened Leverages AI (Responsibly)",
    url: "https://www.linkedin.com/pulse/how-inlightened-leverages-ai-responsibly-lucas-longacre-hxnbc/",
    date: "February 2026",
    excerpt:
      "How Inlightened uses AI with clear boundaries and minimal data exposure — natural-language search, profile enhancement, and quality audits that keep a human in the loop.",
    image:
      "https://media.licdn.com/dms/image/v2/D5612AQHHss3GomRBBQ/article-cover_image-shrink_720_1280/B56Zx2o5HvGoAI-/0/1771516958326?e=2147483647&v=beta&t=IYfobAdD37QTWiCAd3oSn98EEQOz-HN4O4uBfq_ngDE",
  },
];

export const skillGroups = [
  {
    label: "AI / LLM",
    skills: ["Claude Code", "OpenAI", "Vertex AI", "Llama 2", "Prompt & architecture design"],
  },
  {
    label: "Backend & Data",
    skills: ["Pinecone", "MySQL", "MongoDB", "Segment", "Customer.io", "Mixpanel", "GA"],
  },
  {
    label: "Cloud",
    skills: ["GCP", "AWS", "OCI"],
  },
  {
    label: "Product & PM",
    skills: ["Linear", "Figma", "Trello", "Aha!"],
  },
  {
    label: "Languages",
    skills: ["JavaScript", "Python", "HTML", "CSS", "ReactJS"],
  },
];

export const experience = [
  {
    role: "Head of Product",
    org: "Inlightened",
    period: "Jun 2024 – Present",
    bullets: [
      "Lead AI/LLM-driven product development for a healthcare expert-network platform.",
      "Design product architecture and pair with the engineering team using AI-assisted development (Claude Code).",
    ],
  },
  {
    role: "Founder",
    org: "Mebot AI Corp",
    period: "Feb 2022 – Present (part-time since Jun 2024)",
    bullets: [
      "Built and continue to operate an AI product studio — the experience that led directly to the Inlightened role.",
      "Crafted go-to-market and product strategy; led global dev/design teams from concept to delivery.",
    ],
  },
  {
    role: "Technical Director",
    org: "Zero Point Reality",
    period: "Jun 2021 – Feb 2022",
    bullets: [
      "Produced and directed a VR flagship experience for AT&T in downtown San Francisco.",
      "Built the production workflow used to deliver optimized VR video across headsets and streaming.",
    ],
  },
  {
    role: "Video Producer & Technical Lead",
    org: "The Original Fare LLC",
    period: "Jun 2015 – May 2021",
    bullets: [
      "Directed a 30-minute episodic show for overseas cable distribution end to end.",
      "Repurposed content across cable, social, and streaming; managed all media processing and archiving.",
    ],
  },
];

export const education = [
  { degree: "B.A. Media Studies", school: "SUNY at Buffalo" },
  { degree: "Certificate, Full Stack Development", school: "UT Austin" },
];

export type Screenshot = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type CaseStudyData = {
  slug: string;
  org: string;
  role: string;
  url?: string;
  urlLabel?: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  stats: { value: string; label: string }[];
  milestones: { period: string; title: string; description: string }[];
  closingNote: string;
  screenshots?: Screenshot[];
};

const inlightenedCaseStudy: CaseStudyData = {
  slug: "inlightened",
  org: "Inlightened",
  role: "Head of Product",
  url: "https://www.getinlightened.com",
  urlLabel: "getinlightened.com",
  summary:
    "From early-stage MVP to a stability rebuild, 10x expert-panel growth, the platform's first AI feature, and a 1M+ expert integration.",
  seoTitle: "Inlightened Case Study — Head of Product | Lucas Longacre",
  seoDescription:
    "How Lucas Longacre led Inlightened from early-stage MVP through a stability rebuild, 10x expert-panel growth, its first AI feature, and a 1M+ expert parent-company integration.",
  intro:
    "I joined Inlightened when the platform was still an early-stage MVP. Since then I've led it through a stability rebuild, a 10x growth phase, the platform's first AI feature, and now the product integration of our parent company's 1M+ expert panel.",
  stats: [
    { value: "10x", label: "Expert panel growth in year one" },
    { value: "1M+", label: "Experts being integrated via parent-company merger" },
    { value: "AI-Powered", label: "Shipped the platform's first native AI feature" },
  ],
  milestones: [
    {
      period: "2024",
      title: "Rebuilt the foundation",
      description:
        "Inherited an early-stage MVP and led the platform rebuild for stability at scale — fixing systemic backend performance issues, closing payment-integrity gaps, and shipping an end-to-end Sales → Concierge → Invoice project lifecycle that replaced a manual, multi-tool workflow.",
    },
    {
      period: "2025",
      title: "Built the growth engine",
      description:
        "Grew the expert panel 10x by building bulk-import tooling, a self-serve referral program, and a streamlined onboarding and signup flow.",
    },
    {
      period: "Early 2026",
      title: "Shipped AI and verified trust",
      description:
        "Launched Inlightened's first AI feature — a Natural Language Query interface letting non-technical staff query platform data in plain English — and began building verified-credential infrastructure (clinical credential data plus government ID and biometric identity verification) to replace self-reported profile data with real-time, source-of-truth verification.",
    },
    {
      period: "Mid 2026",
      title: "Leading the parent-company integration",
      description:
        "Leading product integration of Jackson Healthcare / LocumTenens.com's 1M+ expert panel following the parent-company acquisition — designing the account-migration flow that lets experts bring their existing profile, history, and credentials into Inlightened with zero duplicate accounts.",
    },
    {
      period: "Now / What's next",
      title: "Feasibility Calculator & Provider Search",
      description:
        "Built a Feasibility Calculator and Provider Search that run on live platform data instead of estimates, giving real-time visibility into whether a project is achievable before it's launched. In beta with internal teams this quarter, rolling out to customers next.",
    },
  ],
  closingNote:
    "Shipped through a recurring \"State of the Product\" release cadence — bi-weekly to monthly, scaling to quarterly for larger releases — that keeps Sales, Concierge, Admin, and Marketing aligned on what shipped, what's changing, and what's next.",
  screenshots: [
    {
      src: "/screenshots/inlightened-engagements.jpg",
      alt: "Inlightened engagements dashboard listing expert interviews with their status",
      caption: "Client view: tracking expert engagements and their status",
      width: 1600,
      height: 791,
    },
    {
      src: "/screenshots/inlightened-projects.jpg",
      alt: "Inlightened projects page showing project invitations and responses",
      caption: "Expert view: project invitations and responses",
      width: 1600,
      height: 1146,
    },
  ],
};

const houseWithAPoolCaseStudy: CaseStudyData = {
  slug: "house-with-a-pool",
  org: "House with a Pool",
  role: "Product architect & builder",
  url: "https://housewithapool.xyz",
  urlLabel: "housewithapool.xyz",
  summary:
    "Dozens of influencer lists unified into one classified database, with outreach, RSVPs, and insights on top, built with Claude Code in about nine weeks.",
  seoTitle: "House with a Pool Case Study — Internal Platform Built with Claude Code | Lucas Longacre",
  seoDescription:
    "How Lucas Longacre designed and built an internal platform for House with a Pool with Claude Code: a unified, classified influencer database, outreach and RSVP tracking, AI-assisted workflows, and an insights dashboard.",
  intro:
    "House with a Pool runs influencer campaigns and events, and its contacts and workflow were spread across dozens of lists, spreadsheets, Airtable, and email. I designed and built one internal platform that turned those lists into a single classified database of thousands of influencers, then put outreach, RSVP sign-up, event check-in, and an insights dashboard on top of it. A working outreach platform was live within the first two days, and the full platform came together in about nine weeks, built with Claude Code.",
  stats: [
    { value: "1 database", label: "Built from dozens of lists into thousands of classified influencers" },
    { value: "9 weeks", label: "From first commit to a full operations platform" },
    { value: "3", label: "AI-assisted workflows: outreach drafts, tags, and social lookup" },
  ],
  milestones: [
    {
      period: "Sep 2026",
      title: "Turned dozens of lists into one classified influencer database",
      description:
        "Combined dozens of separate lists into a single database of thousands of influencers, cleaned up and classified by region, tier, and affinity tags, with search, filters by follower range, profile cards, and bulk actions. The data itself is now an asset that outlasts any single campaign.",
    },
    {
      period: "Sep 2026",
      title: "Built the outreach and event engine",
      description:
        "Campaign and event rosters, branded email templates with a rich-text editor and live preview, merge fields, batch and drip sending with automatic reminders, RSVP and sign-up pages where guests confirm and add a plus-one, and QR check-in with capacity tracking.",
    },
    {
      period: "Sep 2026",
      title: "Added AI where it saves the most time",
      description:
        "AI-drafted outreach emails that staff edit before sending, AI-suggested affinity tags that a person approves, and an AI lookup that finds missing social handles as a background job.",
    },
    {
      period: "Oct 2026",
      title: "Added insights and opened it up to the whole team",
      description:
        "A dashboard with audience breakdowns and filterable, exportable reports; role-based access for executives, admins, staff, hourly team members, and clients; invite-based onboarding; employee time tracking with weekly review; and an in-app help center so new users can get started without training.",
    },
    {
      period: "Oct – Nov 2026",
      title: "Hardened it for daily operations",
      description:
        "Scheduled database backups, Google Sheets sync so campaigns stay in step with the sheets the team already uses, Quick Mail for one-off sends, and a round of fixes driven directly by team review sessions.",
    },
  ],
  closingNote:
    "I defined the product, data model, classification scheme, permissions, and workflows, then directed the build with Claude Code, shipping in small releases and refining from the team's feedback. It's a private internal tool, so there's no public demo, but I'm happy to walk through it in a conversation.",
  screenshots: [
    {
      src: "/screenshots/house-with-a-pool-admin.jpg",
      alt: "House with a Pool admin overview showing team accounts, live time tracking, hours logged, and campaigns tracked",
      caption: "Admin overview: team access, live time tracking, and campaign totals",
      width: 1600,
      height: 453,
    },
  ],
};

export const caseStudies: CaseStudyData[] = [inlightenedCaseStudy, houseWithAPoolCaseStudy];

export function getCaseStudy(slug: string): CaseStudyData | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export const sideProjects = {
  headline: "Built for fun",
  intro:
    "I build outside of work, too. These are two personal projects I designed and built with Claude Code to scratch my own itches. They're hobby projects, and they show how I work: a clear idea, a real architecture, and shipping it.",
  projects: [
    {
      name: "Dungeon Maester",
      tag: "Tabletop RPG",
      tagline: "An AI-assisted toolkit for running D&D campaigns, from prep to the table.",
      highlights: [
        "Battle maps with fog of war, monster and player tokens, and a separate player-facing screen",
        "A Claude-powered assistant, session-recording transcription, and summaries that skip the table chatter",
        "Character-sheet import: upload a PDF, Word, or Excel sheet and AI turns it into a structured character",
        "Player invite links, hidden stats, session scheduling with calendar invites, and a soundscape player",
      ],
      stack: ["Next.js", "TypeScript", "Firebase", "Claude API", "Whisper"],
      screenshots: [
        {
          src: "/screenshots/dungeon-maester-battle-map.jpg",
          alt: "Dungeon Maester battle map with monster and player tokens and a token sidebar",
          width: 1600,
          height: 844,
        },
        {
          src: "/screenshots/dungeon-maester-campaigns.jpg",
          alt: "Dungeon Maester campaigns dashboard with two active campaigns",
          width: 1600,
          height: 609,
        },
      ] as Screenshot[] | undefined,
    },
    {
      name: "Family Media Archive",
      tag: "Family",
      tagline: "A private, sign-in-only home for the family's photos and videos.",
      highlights: [
        "Private by default: only signed-in family members can see or add anything",
        "Video thumbnails generated automatically by a cloud function the moment a file is uploaded",
        "Folders, albums, tags, search, and an in-app video player",
        "A bulk-import pipeline with progress tracking that moved a Vimeo video archive from an external drive into the cloud",
      ],
      stack: ["Next.js", "TypeScript", "Firebase", "Cloud Functions", "ffmpeg"],
      screenshots: [
        {
          src: "/screenshots/family-media-archive.jpg",
          alt: "Family Media Archive library with search, upload, and filters for videos and photos",
          width: 1600,
          height: 353,
        },
      ] as Screenshot[] | undefined,
    },
  ],
};

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  company?: string;
  photo?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Lucas brings both vision and execution to product development. He has an exceptional ability to identify opportunities for innovation while working closely with the team to turn those ideas into tangible progress. His collaborative approach ensures that technology, product strategy, and business goals remain aligned. Lucas's leadership has been central to advancing our platform and continuously improving the experience we deliver to our users.",
    name: "Shelli Pavone",
    title: "President",
    company: "Inlightened",
    photo: "/testimonials/shelli-pavone.jpg",
  },
  {
    quote:
      "Lucas has a solid grasp of both the user side and the technical side, which makes him effective at keeping projects moving without losing sight of what actually matters. We shipped multiple projects together, and his discipline and sharp judgment consistently helped us get to the finish line.",
    name: "Nic Rosental",
    title: "Tech Founder & Fractional CTO",
    photo: "/testimonials/nic-rosental.jpg",
  },
  {
    quote:
      "Lucas Longacre blends deep experience and passion in AI, storytelling, production, and education to customize approaches that get compelling results efficiently. I've been lucky to work with Lucas across formats and seek his insights regularly to help navigate how emerging technologies can support my goals.",
    name: "Wil Kristin",
    title: "Strategic Communications Director",
    company: "Beneficial State Foundation",
    photo: "/testimonials/wil-kristin.jpg",
  },
  {
    quote:
      "Collaborating with Lucas on AI projects has been an exciting journey. He has a unique ability to tackle intricate technical challenges that deliver elegant solutions. Lucas seamlessly navigates emerging technologies, mastering them to enhance project outcomes. A steadfast collaborator, he consistently strives for excellence, ensuring the optimal success of our AI products.",
    name: "Lauren Carroll",
    title: "CMO",
    company: "Mebot AI Corp",
    photo: "/testimonials/lauren-carroll.jpg",
  },
  {
    quote:
      "I have known and worked with Lucas for many years now and I have come to depend on, and admire, his dependability, creativity and problem solving. This has always proven true for jobs I have recommended him for as well as projects we have done together.",
    name: "Tim Williams",
    title: "Executive Director",
    company: "Oregon Film",
    photo: "/testimonials/tim-williams.jpg",
  },
  {
    quote:
      "Lucas is always on the cutting edge of technology. For years he's been a reliable resource for new technology; how to apply it to my business and how it will be used in the future. Knowledge is a passion for him.",
    name: "Jamilla R Tai",
    title: "Executive Director",
    company: "Responsible Media Group",
    photo: "/testimonials/jamilla-tai.jpg",
  },
];

export const podcastEpisodes = [
  {
    title: "AI Governance & the Next Generation of Enterprise IT",
    guest: "with Barry Angell, Juriba",
    date: "December 2026",
    description:
      "What's real in enterprise AI, why trust has to come before autonomy, and what happens when you automate a broken process.",
    url: "https://www.signalandnoise.ai/post/ai-governance-the-next-generation-of-enterprise-it-barry-angell-on-what-s-real-in-ai-the-new-ga",
    videoId: undefined as string | undefined,
    image:
      "https://static.wixstatic.com/media/868b7c_5025fc38d10e449a8a882c2c1273a468~mv2.png/v1/fill/w_1000,h_1000,al_c,q_90,usm_0.66_1.00_0.01/868b7c_5025fc38d10e449a8a882c2c1273a468~mv2.png" as
        | string
        | undefined,
  },
  {
    title: "Decision-Ready or Not? Validating Synthetic Data",
    guest: "with Tracy Adams (ARF) and Keith Smith (MSI)",
    date: "November 2026",
    description:
      "Live from TMRE 2026: why validation should scale with decision risk, and why critical thinking is the researcher's secret weapon.",
    url: "https://www.signalandnoise.ai/post/decision-ready-or-not-tracy-adams-on-how-to-validate-synthetic-data-live-at-tmre-2026",
    videoId: undefined as string | undefined,
    image:
      "https://static.wixstatic.com/media/868b7c_0f27f545cedc478392f1816d5172d804~mv2.png/v1/fill/w_1000,h_1000,al_c,q_90,usm_0.66_1.00_0.01/868b7c_0f27f545cedc478392f1816d5172d804~mv2.png" as
        | string
        | undefined,
  },
  {
    title: "Safeguarding Truth in Insights: Outsmarting AI Fraud",
    guest: "with Christopher Barnes, Escalent",
    date: "November 2026",
    description:
      "Live from TMRE 2026: AI-powered fraud, deepfake respondents, and why human validation matters more than ever.",
    url: "https://www.signalandnoise.ai/post/safeguarding-truth-in-insights-christopher-barnes-on-outsmarting-al-fraud-in-market-research-live",
    videoId: undefined as string | undefined,
    image:
      "https://static.wixstatic.com/media/868b7c_622faf6a94934516b7478e10e2c89130~mv2.png/v1/fill/w_1000,h_1000,al_c,q_90,usm_0.66_1.00_0.01/868b7c_622faf6a94934516b7478e10e2c89130~mv2.png" as
        | string
        | undefined,
  },
  {
    title: "Fast, Wrong, or Both? Using AI in Advertising",
    guest: "with Dr. Thomas Ramsøy, Neurons",
    date: "November 2026",
    description:
      "Live from TMRE 2026: why brand memory has collapsed, and how neuroscience and predictive AI can help make ads that work.",
    url: "https://www.signalandnoise.ai/post/fast-wrong-or-both-dr-thomas-ramsøy-on-using-ai-in-advertising-tmre-2026",
    videoId: undefined as string | undefined,
    image:
      "https://static.wixstatic.com/media/868b7c_10aac8bc700d4a5593438f6005403ac3~mv2.png/v1/fill/w_1000,h_1000,al_c,q_90,usm_0.66_1.00_0.01/868b7c_10aac8bc700d4a5593438f6005403ac3~mv2.png" as
        | string
        | undefined,
  },
  {
    title: "Five Takeaways from TMRE 2026",
    guest: "",
    date: "October 2026",
    description:
      "AI is accelerating market research, but its future depends just as much on human judgment, empathy and data quality.",
    url: "https://www.signalandnoise.ai/post/five-takeaways-from-tmre-2026-the-state-of-market-research-and-where-the-industry-is-headed",
    isArticle: true,
    videoId: undefined as string | undefined,
    image:
      "https://static.wixstatic.com/media/868b7c_f9fe9c6da8474482920f66ded59da8a1~mv2.png/v1/fill/w_1536,h_1024,al_c,q_90/868b7c_f9fe9c6da8474482920f66ded59da8a1~mv2.png" as
        | string
        | undefined,
  },
  {
    title: "Internal Tools Are the Next Frontier of AI",
    guest: "",
    date: "August 2026",
    description:
      "AI is making it possible to replace clunky dashboards, spreadsheets, and repetitive workflows with purpose-built internal applications, and why the next frontier of enterprise AI may be teams building software around how they actually work.",
    url: "https://www.signalandnoise.ai/post/internal-tools-are-the-next-frontier-of-ai",
    isArticle: true,
    videoId: undefined as string | undefined,
    image:
      "https://static.wixstatic.com/media/868b7c_f240b53541ce421488535f959d7b2922~mv2.png/v1/fill/w_1000,h_669,al_c,q_90,usm_0.66_1.00_0.01/868b7c_f240b53541ce421488535f959d7b2922~mv2.png" as
        | string
        | undefined,
  },
  {
    title: "Signal & Noise Live at AI Con",
    guest: "with Ken Johnston, AiGovOps Foundation",
    date: "August 2026",
    description:
      "What it really takes to scale AI safely: the risks of \"demo theater,\" why companies need stronger testing, security and observability, and why human judgment still matters.",
    url: "https://www.signalandnoise.ai/post/signal-noise-live-at-ai-con-lucas-longacre-talks-with-ken-johnston-founder-of-aigovops-foundation",
    videoId: undefined as string | undefined,
    image:
      "https://static.wixstatic.com/media/fc82ae_dc46f2a553014d36be0dc1f717efdf0d~mv2.png/v1/fill/w_1000,h_1000,al_c,q_90,usm_0.66_1.00_0.01/fc82ae_dc46f2a553014d36be0dc1f717efdf0d~mv2.png" as
        | string
        | undefined,
  },
  {
    title: "Structure the Ambiguity: Product, AI, and the Real Work of Building",
    guest: "with Zach Grumet",
    date: "March 2026",
    description:
      "How product leaders \"own the mess\" — turning vague signals into structured problems, and how AI-assisted prototyping is compressing product timelines.",
    url: "https://www.signalandnoise.ai/post/structure-the-ambiguity-lucas-longacre-zach-grumet-on-product-ai-and-the-real-work-of-building",
    videoId: "nGY1k1JgYL4" as string | undefined,
  },
  {
    title: "Beyond the Stack",
    guest: "with Viktor Williamson",
    date: "May 2026",
    description: "A conversation on what actually matters beyond your tech stack when building AI products.",
    url: "https://www.youtube.com/watch?v=iH6une2ANas",
    postUrl: "https://www.signalandnoise.ai/post/beyond-the-stack-with-lucas-longacre-viktor-williamson",
    videoId: "iH6une2ANas",
  },
  {
    title: "Dispatch from AICon USA",
    guest: "",
    date: "",
    description: "Field notes and takeaways from AICon USA 2026.",
    url: "https://www.youtube.com/watch?v=KGZSB-lxWnM",
    videoId: "KGZSB-lxWnM",
  },
];
