import type { IconName } from "@/components/Icons";

/* Skill groups. Technology names stay in English in every language (as on
   Brazilian tech CVs); group titles come from the dictionary (t.skills.groups). */

export type SkillGroupId = "web" | "frontend" | "backend" | "design" | "video" | "data" | "ai" | "chat" | "tools" | "mobile";

export type SkillGroup = {
  id: SkillGroupId;
  icon: IconName;
  /** Either a flat list, or labelled rows (mobile: iOS / Android / cross-platform). */
  items?: string[];
  rows?: { label: "ios" | "android" | "cross"; items: string[] }[];
};

export const SKILLS: SkillGroup[] = [
  {
    id: "web",
    icon: "code",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "Responsive Design", "Web Security", "Performance Optimization"],
  },
  {
    id: "frontend",
    icon: "web",
    items: ["React.js", "Next.js", "Vue.js", "Nuxt.js", "Tailwind CSS", "UX/UI Integration", "Jest (Testing)"],
  },
  {
    id: "backend",
    icon: "server",
    items: ["Node.js", "Express.js", "NestJS", "PHP", "Laravel", "Python", "Django", "FastAPI", "REST", "GraphQL", "SOAP", "Authentication (JWT/OAuth)"],
  },
  {
    id: "design",
    icon: "pen",
    items: [
      "Brand Identity",
      "Logo Design",
      "Typography",
      "Layout & Editorial",
      "Posters & Social Media",
      "Illustration",
      "Apparel & Uniform Design",
      "Print Production",
      "UI/UX Design",
      "Figma",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe InDesign",
    ],
  },
  {
    id: "video",
    icon: "film",
    items: [
      "Video Editing",
      "Motion Graphics",
      "Storyboarding",
      "Color Grading",
      "Sound Design",
      "Subtitles & Captions",
      "Short-Form Video",
      "AI Video Generation",
      "Art Direction",
      "Adobe Premiere Pro",
      "After Effects",
      "DaVinci Resolve",
    ],
  },
  {
    id: "data",
    icon: "cloud",
    items: ["MySQL", "MongoDB", "PostgreSQL", "Redis", "Firebase", "Supabase", "AWS", "Vercel", "Netlify", "Docker", "CI/CD", "Serverless", "Caching"],
  },
  {
    id: "ai",
    icon: "brain",
    items: [
      "TensorFlow",
      "PyTorch",
      "OpenAI API",
      "ChatGPT",
      "LangChain",
      "LlamaIndex",
      "Hugging Face",
      "RAG",
      "Vector Databases",
      "Multi-Agent Systems",
      "Prompt Engineering",
      "Context Memory",
      "n8n",
      "Zapier",
      "Make",
      "Automation",
    ],
  },
  {
    id: "mobile",
    icon: "phone",
    rows: [
      { label: "ios", items: ["Swift", "SwiftUI", "UIKit", "Xcode"] },
      { label: "android", items: ["Kotlin", "Java", "Android SDK", "Android Studio"] },
      { label: "cross", items: ["React Native", "Flutter (Dart)", "Expo"] },
    ],
  },
  {
    id: "chat",
    icon: "chat",
    items: ["Dialogflow", "Rasa", "Botpress", "Stripe", "Webhooks", "API Integration", "ERP", "CRM"],
  },
  {
    id: "tools",
    icon: "git",
    items: ["Git", "GitHub", "DevOps", "Agile", "Cloud Hosting", "Performance Monitoring"],
  },
];

export const groupItems = (g: SkillGroup) => g.items ?? g.rows!.flatMap((r) => r.items);
export const SKILL_COUNT = SKILLS.reduce((n, g) => n + groupItems(g).length, 0);
