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

export interface SpeakingEvent {
  title: string;
  date: string;
  description: string;
  image: string;
  tags: string[];
}

export const portfolioData = {
  brand: "Manvendra",
  name: "Manvendra Singh",
  subtitle: "Cloud | Community | Content ",
  availability: "Open to opportunities",
  location: "Jaipur, India",
  email: "manvendrasingh14.dev@gmail.com",
  youtubeChannelUrl: "https://www.youtube.com/@Manvendra.Singh-Dev",
  blogUrl: "https://linktr.ee/manvendrasingh14.dev",
  avatar: "/highresme.jpeg",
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



  ],
  projects: [
    {
      title: "project 1 ",
      description:
        "Multi-agent editorial pipeline with four specialized agents for research, blog drafting, editorial refinement, and social content generation—streamed via a FastAPI SSE backend and Next.js web studio.",
      image: "/covers/ai-blog-crew.svg",
      tags: ["CrewAI", "FastAPI", "Next.js", "Groq", "SSE"],
      githubUrl: "https://github.com/MDEVS14/AI-Blog-Writing-Crew",
    },
    {
      title: "Conversational RAG Knowledge Assistant",
      description:
        "Conversational RAG chatbot with document ingestion, chunking, and semantic vector retrieval via ChromaDB and Hugging Face embeddings. Demonstrated live at Builder Club Pune.",
      image: "/covers/rag-assistant.svg",
      tags: ["Python", "LangChain", "ChromaDB", "Hugging Face", "Groq", "Gradio"],
      githubUrl:
        "https://github.com/manvendra1406/conversational-rag-knowledge-assistant",
    },
    {
      title: "project 2 rew",
      description:
        "Multi-agent editorial pipeline with four specialized agents for research, blog drafting, editorial refinement, and social content generation—streamed via a FastAPI SSE backend and Next.js web studio.",
      image: "/covers/ai-blog-crew.svg",
      tags: ["CrewAI", "FastAPI", "Next.js", "Groq", "SSE"],
      githubUrl: "https://github.com/MDEVS14/AI-Blog-Writing-Crew",
    },
    {
      title: "AI Blog Writing Crew",
      description:
        "Multi-agent editorial pipeline with four specialized agents for research, blog drafting, editorial refinement, and social content generation—streamed via a FastAPI SSE backend and Next.js web studio.",
      image: "/covers/ai-blog-crew.svg",
      tags: ["CrewAI", "FastAPI", "Next.js", "Groq", "SSE"],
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
      href: "/speaking",
      ctaLabel: "Watch on YouTube",
      external: true,
    },
    {
      title: "THE GOLDEN JACKET STORY",
      description:
        "From teaching Physics to earning 15 AWS certifications, Pritesh Anand shares his cloud journey, career setbacks, learning strategies, and lessons from the AWS community.",
      thumbnail: "/covers/pritish.jpg",
      tags: ["AWS", "Certificates", "Golden Jacket", "AWS Re:Invent"],
      href: "/speaking",
      ctaLabel: "Watch on YouTube",
      external: true,
    },
    {
      title: "INSDIE A 2 MILLION STUDENT DEVELOPER COMMUNITY",
      description:
      "A conversation with Praful Bagai (Head of DevRel for India & South-East Asia) on building successful developer communities, empathy in DevRel, and why India's developer ecosystem is thriving.",
      thumbnail: "/covers/praful.jpg",
      tags: ["Developer Community", "AWS", "Empathy", "SBGL"],
      href: "https://youtu.be/QaRPdTuiNLw?si=RAZie6C1_wzPdUZE",
      ctaLabel: "Watch on YouTube",
      external: true,
    },
    {
      title: "EVERYTHING ABOUT PLATFROM ADVOCACY WITH PRATEEK MAHALLE",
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
      company: "AWS Student Builder Group",
      role: "Group Leader",
      period: "Jaipur, India | 03.2025 — 05.2026",
      bullets: [
        "Grew a student developer community to 2,300+ members across Cloud, DevOps, and AI.",
        "Led 15+ technical events, hosted 9 technical sessions, and moderated 2 panel discussions with a 15-member core team and 20 volunteers.",
        "Led an AWS Student Builder Group event recognized among the Top 10 events globally and recognized by AWS Global Product Marketing Leader Lindsey Erlick at global SBGL meetings.",
      ],
      tags: ["AWS", "DevOps", "AI", "Community Leadership"],
    },
    {
      company: "AWS Student Builder",
      role: "Campus Leader",
      period: "Jaipur, India | 04.2026",
      bullets: [
        "Published educational cloud and AI content across AWS Builder Center, LinkedIn, and Instagram.",
        "Drove 300+ AWS Builder Center registrations through campus outreach, tabling events, mini-pitches, and class announcements.",
      ],
      tags: ["AWS Builder Center", "Technical Content", "Campus Outreach"],
    },
    {
      company: "AWS Community Day Rajasthan 2026",
      role: "Conference Co-Organizer",
      period: "Jaipur, India | 11.2025 — 03.2026",
      bullets: [
        "Co-organized a regional AWS conference for 480+ attendees and 12 speakers alongside AWS User Group Jaipur and 3+ developer communities.",
        "Supported event communications, partner coordination, and on-ground execution with 10–12 volunteers.",
      ],
      tags: ["Conference Ops", "AWS User Group", "Partner Coordination"],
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
    {
      institution: "Amazon Web Services (AWS)",
      credential: "AWS Certified Cloud Practitioner (CLF-C02)",
      status: "Certified",
      meta: "Cloud Infrastructure & AWS Fundamentals",
    },
  ] satisfies EducationItem[],
  quote: {
    text: "The best way to predict the future is to build it.",
    author: "ALAN KAY",
  },
  speakingIntro:
    "Talks, live technical demos, and regional AWS community events I've led and co-organized — helping builders ship cloud and AI applications.",
  speakingEvents: [
    {
      title: "Builder Club Pune",
      date: "Technical Session",
      description:
        "Delivered a technical session on RAG architectures and vector databases, featuring a live implementation demo of semantic retrieval with ChromaDB.",
      image: "/covers/talk-rag-pune.svg",
      tags: ["RAG", "Vector DBs", "Live Demo"],
    },
    {
      title: "AWS Student Community Day PIET",
      date: "Panipat",
      description:
        "Presented on GenAI model selection strategies—comparing Amazon Bedrock managed models, open-source models, and Qwen for production workloads.",
      image: "/covers/talk-genai-piet.svg",
      tags: ["Amazon Bedrock", "GenAI", "Qwen"],
    },
    {
      title: "AWS Student Community Day Dehradun",
      date: "Lightning Talk",
      description:
        "Delivered a lightning talk with Pritish Anand sharing lessons on cloud learning paths and scaling student-led builder ecosystems.",
      image: "/covers/talk-dehradun.svg",
      tags: ["AWS", "Lightning Talk", "Community"],
    },
    {
      title: "AWS Community Day Rajasthan 2026",
      date: "Nov 2025 — Mar 2026",
      description:
        "Co-organized a regional AWS conference hosting 480+ attendees and 12 speakers with AWS User Group Jaipur, 3+ partner communities, and 10–12 volunteers.",
      image: "/covers/event-acd-rajasthan.svg",
      tags: ["480+ Attendees", "12 Speakers", "Conference"],
    },
    {
      title: "AWS Student Builder Group — Top 10 Global",
      date: "2025 — 2026",
      description:
        "Led an AWS Student Builder Group event recognized among the Top 10 events globally while scaling the community to 2,300+ members across 15+ events.",
      image: "/covers/event-sbg-global.svg",
      tags: ["Top 10 Global", "2,300+ Members", "AWS SBG"],
    },
    {
      title: "Global SBGL Showcase",
      date: "Recognition",
      description:
        "Recognized by AWS Global Product Marketing Leader Lindsey Erlick for community impact, session leadership, and presentations at global SBGL meetings.",
      image: "/covers/event-sbgl-recognition.svg",
      tags: ["Global SBGL", "AWS", "Leadership"],
    },
  ] satisfies SpeakingEvent[],
  footer: {
    copyright: "© 2026 Manvendra Singh",
    tagline: "Built with code, cloud, and curiosity",
  },
};
