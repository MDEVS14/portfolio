export interface ProjectItem {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl: string;
}

export interface VideoItem {
  title: string;
  description: string;
  thumbnail: string;
  tags: string[];
  href: string;
  ctaLabel: string;
  external?: boolean;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  bullets: string[];
  tags: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  credential: string;
  status: string;
  meta: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  status: string;
  meta: string;
  credentialUrl?: string;
}

export interface BadgeChip {
  label: string;
  url: string;
}

export interface BadgeGroup {
  name: string;
  issuer: string;
  period: string;
  summary: string;
  profileUrl?: string;
  collapsible?: boolean;
  badges: BadgeChip[];
}

export interface SpeakingEvent {
  featured?: boolean;
  imageClassName?: string;
  title: string;
  date: string;
  description: string;
  image: string;
  tags: string[];
}

export const portfolioData = {
  brand: "Manvendra Singh",
  name: "Manvendra Singh",
  subtitle: "Cloud | Community | Content",
  availability: "Open to Cloud & DevRel roles",
  location: "Jaipur, India",
  email: "manvendrasingh14.dev@gmail.com",
  youtubeChannelUrl: "https://www.youtube.com/@Manvendra.Singh-Dev",
  blogUrl: "https://linktr.ee/manvendrasingh14.dev",
  resumeUrl: "/Manvendra_Singh_Resume.pdf",
  avatar: "/highresme.jpeg",
  impact: [
    { value: "2,500+", label: "Community members" },
    { value: "20+", label: "Events organized" },
    { value: "25+", label: "Articles published" },
    { value: "10+", label: "Technical talks" },
  ],
  // Add a banner path and article URL to activate each writing card.
  writing: [
    { title: "Why Developers Are The Most Miserable People On Earth.", banner: "/covers/blog1.png", href: "https://rel-in-dev.hashnode.dev/why-developers-are-the-most-miserable-people-on-earth" },
    { title: "The Speaker Playbook", banner: "/covers/2.png", href: "https://rel-in-dev.hashnode.dev/the-speaker-s-playbook-proven-techniques-to-engage-any-audience" },
    { title: "The Blackout Season of the Internet: 2025", banner: "/covers/3.png", href: "https://cloud-club.hashnode.dev/the-blackout-season-of-the-internet-2025" },
  ],
  aboutBullets: [
    " Community at heart. I love building developer communities and making cloud accessible and hands-on — especially for students and early learners.",
  ],




  socials: [
    {
      label: "GitHub",
      href: "https://github.com/MDEVS14",
      icon: "github" as const,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/manvendra-singh%F0%9F%A5%91-509836222/",
      icon: "linkedin" as const,
    },

    {
      label: "YouTube",
      href: "https://www.youtube.com/@Manvendra.Singh-Dev",
      icon: "youtube" as const,
    },
    {
      label: "X",
      href: "https://x.com/Manvendra_1406",
      icon: "x" as const,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/manvendra.singh.dev/",
      icon: "instagram" as const,
    },
    {
      label: "Email",
      href: "mailto:manvendrasingh14.dev@gmail.com",
      icon: "mail" as const,
    },



  ],
  projects: [
    {
      title: "Conversational RAG Knowledge Assistant",
      description:
        "Conversational RAG chatbot with document ingestion, chunking, and semantic vector retrieval via ChromaDB and Hugging Face embeddings. Demonstrated live at Build Club Pune.",
      image: "/covers/rag-assistant.svg",
      tags: ["Python", "LangChain", "ChromaDB", "Hugging Face", "Groq", "Gradio"],
      githubUrl:
        "https://github.com/manvendra1406/conversational-rag-knowledge-assistant",
    },
    {
      title: "AI Blog Writing Crew",
      description:
        "Multi-agent editorial pipeline with four specialized agents for research, blog drafting, editorial refinement, and social content generation—streamed via a FastAPI SSE backend and Next.js web studio.",
      image: "/covers/blogwritingcrew.png",
      tags: ["CrewAI", "FastAPI", "Next.js", "Groq", "SSE"],
      liveUrl: "https://frontend-next-work4.vercel.app",
      githubUrl: "https://github.com/MDEVS14/AI-Blog-Writing-Crew",
    },
  ] as ProjectItem[],




  videos: [
    {
      title: "A CANDID TAKE ON COMMUNITY WITH HIMANSHU SANGSHETTI",
      description:
        "A candid conversation with Himanshu on developer communities, overcoming introversion, building in public, finding opportunities, and navigating an early career in tech.",
      thumbnail: "/covers/Himanshu.jpg",
      tags: ["Tech Meetups", "Building in Public", "Continuous Learning", "Agents"],
      href: "https://www.youtube.com/@Manvendra.Singh-Dev",
      ctaLabel: "Watch on YouTube",
      external: true,
    },
    {
      title: "THE GOLDEN JACKET STORY",
      description:
        "From teaching Physics to earning 15 AWS certifications, Pritesh Anand shares his cloud journey, career setbacks, learning strategies, and lessons from the AWS community.",
      thumbnail: "/covers/pritish.jpg",
      tags: ["AWS", "Certificates", "Golden Jacket", "AWS Re:Invent"],
      href: "https://www.youtube.com/watch?v=oO4mWtkvFeY&t=1s",
      ctaLabel: "Watch on YouTube",
      external: true,
    },
    {
      title: "INSIDE A 2 MILLION STUDENT DEVELOPER COMMUNITY",
      description:
        "A conversation with Praful Bagai (Head of DevRel for India & South-East Asia) on building successful developer communities, empathy in DevRel, and why India's developer ecosystem is thriving.",
      thumbnail: "/covers/praful.jpg",
      tags: ["Developer Community", "AWS", "Empathy", "SBGL"],
      href: "https://youtu.be/QaRPdTuiNLw?si=RAZie6C1_wzPdUZE",
      ctaLabel: "Watch on YouTube",
      external: true,
    },
    {
      title: "EVERYTHING ABOUT PLATFORM ADVOCACY WITH PRATEEK MAHALLE",
      description:
        "We dive into what it's actually like working at the intersection of Developer Relations, Platform Engineering, and SRE, and discuss how AI is changing the way modern infrastructure teams operate.",
      thumbnail: "/covers/Pratik.jpg",
      tags: ["Platform Advocacy", "DevRel", "AIOps", "Open Source"],
      href: "https://youtu.be/aglmDdEtYj8",
      ctaLabel: "Watch on YouTube",
      external: true,
    },




  ] satisfies VideoItem[],
  experiences: [
    {
      company: "Better",
      role: "Associate Technical Content Writer",
      period: "Remote | 21.2026 — Present",
      bullets: [
        "Create content across LinkedIn, X, newsletters, and blogs, translating complex technology and startup topics into clear, engaging narratives.",
        "Research, write, and refine audience-focused content with an emphasis on storytelling, editorial quality, and brand voice.",
      ],
      tags: ["Content Strategy", "Technical Writing", "Storytelling", "Editorial and Research"],
    },
    
    {
      company: "Rel-In-Dev",
      role: "Founder & Host",
      period: "Remote | 09.2025 — Present",
      bullets: [
        "Founded a community-driven platform building genuine connections within the developer ecosystem through conversations with developers and DevRel professionals.",
        "Write blogs and create resources addressing overlooked topics in tech, including developer mental health, sustainable productivity, and real-world journeys beyond code.",
      ],
      tags: ["DevRel", "Public Speaking", "Community", "Content Creation"],
    },

    {
      company: "Amazon Web Services (AWS)",
      role: "AWS Student Builder Campus Leader (SBCL)",
      period: "Jaipur, India (Hybrid) | 04.2026 — 05.2026",
      bullets: [
        "Drove community-driven marketing campaighn on cloud adoption and developer engagement across campus.",
        "Designed and executed workshops, mini-pitches, and content campaigns helping students explore AWS, AWS Builder Center, and real-world cloud skills.",
      ],
      tags: ["AWS Builder Center", "Cloud Adoption", "Developer Engagement", "Developer Marketing"],
    },

    {
      company: "AWS Student Builder Group - JECRC",
      role: "Student Builder Group Leader",
      period: "Jaipur, India | 03.2025 — 05.2026",
      bullets: [
        "Scaled AWS Student Builder Group from 0 members to 2,500+ developers while managing a 15-member core team and 20 volunteers.",
        "Organized 15+ technical events, hosted 9 technical talks, and moderated 2 panel discussions, reaching over 500+ attendees",
        "Led the Road to AWS Community Day Rajasthan campaign across 4 campuses, engaging 500+ students through technical outreach.",
      ],
      tags: ["AWS", "Community Growth", "Leadership"],
    },

    {
      company: "Independent",
      role: "Technical Content Writer",
      period: "Remote | 04.2024 — Present",
      bullets: [
        "Authored 20+ technical articles across cloud computing, Kubernetes, DevOps, and Developer Relations, published on Rel-in-Dev, AWS Cloud Club Blog, and Hashnode.",
        "Wrote hands-on implementation guides (CI/CD pipelines, Kubernetes fundamentals, AWS infrastructure, NGINX deployment) alongside DevRel pieces on CFP strategy and technical speaking.",
        "Built a consistent writing practice simplifying complex infrastructure concepts into beginner-friendly tutorials for students navigating cloud careers.",
      ],
      tags: ["Technical Writing", "Community", "Cloud", "DevOps"],
    },

    {
      company: "AWS User Group Jaipur",
      role: "Community Co-Organizer — AWS Community Day Rajasthan 2026",
      period: "Jaipur, India | 11.2025 — 02.2026",
      bullets: [
        "Co-organized AWS Community Day Rajasthan 2026—a joint initiative between AWS student builder group and AWS User Groups—bringing together 500+ registered developers and students.",
        "Coordinated with fellow AWS Student builder Group Leader (Drishan Gupta) and AWS User Group leadership on event planning, vendor coordination, budget tracking, and sponsorship execution.",
      ],
      tags: ["Community Growth", "Conference Management", "AWS", "Large Scale Event "],
    },

    {
      company: "Isolatox Marketing",
      role: "Advertising Manager",
      period: "Remote | 05.2023 — 08.2024",
      bullets: [
        "Managed B2B digital advertising campaigns for global clients, driving 40k+ monthly figures.",
      ],
      tags: ["B2B Marketing", "Brand Advertising", "Campaign Management"],
    },


  ] satisfies ExperienceItem[],
  skillGroups: [
    {
      category: "LANGUAGES",
      items: ["Python", "Java", "Go"],
    },
    {
      category: "CLOUD & DEVOPS",
      items: ["AWS", "GCP", "Docker", "Kubernetes", "Linux", "GitHub", "Vercel"],
    },
    {
      category: "BACKEND & AI",
      items: [
        "FastAPI",
        "REST APIs",
        "Server-Sent Events (SSE)",
        "RAG",
        "Vector Databases",
        "LLM Applications",
        "LangChain",
        "ChromaDB",
        "Hugging Face",
        "CrewAI",
        "Groq",
      ],
    },
    {
      category: "FRONTEND",
      items: ["Next.js", "HTML", "CSS", "Gradio"],
    },
  ] satisfies SkillGroup[],
  education: [
    {
      institution: "JECRC University",
      credential: "B.Tech in Computer Science & Engineering",
      status: "Expected 2027",
      meta: "Jaipur, India",
    },
  ] satisfies EducationItem[],


  certifications: [
    {
      name: "AWS Certified Cloud Practitioner (CLF-C02)",
      issuer: "Amazon Web Services (AWS)",
      status: "Issued Jul 2025",
      meta: "Cloud Infrastructure & AWS Fundamentals",
      credentialUrl:
        "https://www.credly.com/badges/e7f9f474-99a2-4c23-8945-a86c9809e839",
    },
    {
      name: "Google Cloud Computing Foundations Certificate",
      issuer: "Google Cloud Skills Boost",
      status: "Issued May 2025",
      meta: "Cloud Computing, Infrastructure, Networking & Data/ML",
      credentialUrl:
        "https://www.credly.com/badges/175fc0d6-00c4-4e96-abff-9dcd6dfa84f0",
    },
  ] as CertificationItem[],
  badgeGroups: [
    {
      name: "Google Cloud Skill Badges",
      issuer: "Google Cloud Skills Boost",
      period: "Oct 2023 · 9 Badges",
      summary:
        "Hands-on labs covering Cloud Foundations, Infrastructure, Networking, Data/ML/AI, and GenAI Prompt Engineering.",
      profileUrl:
        "https://www.cloudskillsboost.google/public_profiles/2814d463-41d2-4a5a-a091-bd814479fc92",
      collapsible: true,
      badges: [
        {
          label: "Data, ML & AI Tasks",
          url: "https://www.cloudskillsboost.google/public_profiles/2814d463-41d2-4a5a-a091-bd814479fc92/badges/5863985",
        },
        {
          label: "Build & Secure Networks",
          url: "https://www.cloudskillsboost.google/public_profiles/2814d463-41d2-4a5a-a091-bd814479fc92/badges/5863915",
        },
        {
          label: "Infrastructure Tasks",
          url: "https://www.cloudskillsboost.google/public_profiles/2814d463-41d2-4a5a-a091-bd814479fc92/badges/5863781",
        },
        {
          label: "Manage Cloud Resources",
          url: "https://www.cloudskillsboost.google/public_profiles/2814d463-41d2-4a5a-a091-bd814479fc92/badges/5863581",
        },
        {
          label: "Foundations: Data, ML & AI",
          url: "https://www.cloudskillsboost.google/public_profiles/2814d463-41d2-4a5a-a091-bd814479fc92/badges/5863385",
        },
        {
          label: "Foundations: Networking",
          url: "https://www.cloudskillsboost.google/public_profiles/2814d463-41d2-4a5a-a091-bd814479fc92/badges/5862445",
        },
        {
          label: "GenAI: Prompt Engineering",
          url: "https://www.cloudskillsboost.google/public_profiles/2814d463-41d2-4a5a-a091-bd814479fc92/badges/5849164",
        },
        {
          label: "Foundations: Infrastructure",
          url: "https://www.cloudskillsboost.google/public_profiles/2814d463-41d2-4a5a-a091-bd814479fc92/badges/5862369",
        },
        {
          label: "Cloud Computing Fundamentals",
          url: "https://www.cloudskillsboost.google/public_profiles/2814d463-41d2-4a5a-a091-bd814479fc92/badges/5850931",
        },
      ],
    },

    {
      name: "AWS Cloud Club Captain Progression",
      issuer: "Amazon Web Services (AWS)",
      period: "Mar 2025 — May 2026",
      summary:
        "6 milestone badges earned across community leadership, workshops, and student engagement.",
      collapsible: false,
      badges: [
        {
          label: "Diamond Level",
          url: "https://www.credly.com/badges/62c70ec6-3c9f-4d26-a55d-20f3ce9d5bff",
        },
        {
          label: "Platinum Level",
          url: "https://www.credly.com/earner/earned/badge/2aad3a87-052f-485a-939f-352132a16df6",
        },
        {
          label: "Gold Level",
          url: "https://www.credly.com/badges/ca006a2f-aa2f-467a-b7c5-7a210e9a8aad",
        },
        {
          label: "Silver Level",
          url: "https://www.credly.com/badges/04dddab5-8f52-484b-994a-7563dbddf18f",
        },
        {
          label: "Bronze Level",
          url: "https://www.credly.com/badges/564ddbc5-f526-4b7b-9a76-4b22f7a22782",
        },
        {
          label: "Captain",
          url: "https://www.credly.com/badges/f4a577e2-5b8c-478a-ab7d-fdeed1bb1c68",
        },
      ],
    },

  ] as BadgeGroup[],

  quote: {
    text: "The best way to predict the future is to build it",
    author: "ALAN KAY",
  },
  speakingIntro:
    "Talks, live technical demos, and regional AWS community events I've led and co-organized — helping builders ship cloud and AI applications.",
  speakingEvents: [
    {
      title: "Brew and Build: Jaipur's First",
      featured: true,
      date: "13-Dec-2026",
      description:
        "Delivered a talk at Jaipur's first Build & Brew meetup on agent harnesses, demonstrating through a live demo how they enable reliable and production-ready AI agents.",
      image: "/covers/B&B1.png",
      tags: ["CrewAI", "Multi-Agent Systems", "Prototype to Product",],
    },
    {
      title: "OpenAI Talk: From Prototype to Product",
      date: "09-Dec-2026",
      description:
        "Delivered a talk at an OpenAI community workshop on turning AI-powered prototypes into scalable products, demonstrating a research-to-content assistant through a practical use case.",
      image: "/covers/openai.jpg",
      tags: ["CrewAI", "Multi-Agent Systems", "Prototype to Product",],
    },
    {
      title: "AWS re:Invent Watch & Build Party — Jaipur",
      date: "05-Dec-2026",
      description:
        "Delivered a technical session at the AWS re:Invent Watch & Build Party in Jaipur, engaging 200+ attendees and sharing practical insights into AWS and cloud technologies.",
      image: "/covers/reinvent.jpg",
      tags: ["Re:Invent 2026", "AWS", "Technical Session"],
    },
    {
      title: "AWS Student Community Day Dehradun",
      date: "31-Oct-2026",
      description:
        "Delivered a lightning talk with Pritish Anand sharing lessons on cloud learning paths and scaling student-led builder ecosystems.",
      image: "/covers/SCDGEU.jpeg",
      tags: ["AWS", "Lightning Talk", "Community"],
    },
    {
      title: "AWS Student Community Day PIET",
      date: "11-Sept-2026",
      description:
        "Presented with Hardik Bandhiya on GenAI model selection strategies—comparing Amazon Bedrock managed models, open-source models, and Qwen for production workloads.",
      image: "/covers/PIET.jpeg",
      imageClassName: "object-[50%_44%] group-hover/card:scale-[1.02]",
      tags: ["Amazon Bedrock", "GenAI", "Qwen"],
    },
    {
      title: "AWS Community Day Rajasthan 2026",
      featured: true,
      date: "Feb 2026",
      description:
        "Co-organized a regional AWS conference hosting 500+ attendees and 12 speakers with AWS User Group Jaipur, 3+ partner communities, 2 sponsors and 10–12 volunteers.",
      image: "/covers/acd26.avif",
      tags: ["500+ Attendees", "12 Speakers", "Conference", "AWS"],
    },
    {
      title: "Build Club Pune",
      date: "14-Sept-2025",
      description:
        "Delivered a technical session on RAG architectures and vector databases, featuring a live implementation demo of semantic retrieval with ChromaDB.",
      image: "/covers/buildclubpune.jpeg",
      imageClassName: "object-[50%_86%] origin-left scale-[1.24] brightness-125 group-hover/card:scale-[1.26]",
      tags: ["RAG", "Vector DBs", "Live Demo"],
    },
    {
      title: "Game On: Build a Game with Python X Amazon Q",
      date: "16-June-2025",
      description:
        "Conducted an online hands-on workshop on building playable games using Python and Amazon Q Developer, introducing beginners to AI-assisted coding and game development.",
      image: "/covers/game on.avif",
      tags: ["Workshop", "Amazon Q", "Python", "Game Building"],
    },
    {
      title: "Future Tech Leaders: Making an Impact Early",
      date: "26-Mar-2025",
      description:
        "Shared the stage with Aditi Sawhney from AWS, engaging 180+ attendees in discussions on personal branding, career growth, and the importance of non-technical skills in tech.",
      image: "/covers/aditi.jpeg",
      tags: ["Personal Branding", "Career Growth", "Leadership"],
    },
  ] satisfies SpeakingEvent[],
  footer: {
    copyright: "© 2026 Manvendra Singh",
    tagline: "Built with code, cloud, and curiosity",
  },
};