import type {
  TypeSkill,
  TypeBanner,
  TypeContact,
  TypeProject,
  TypeLanguage,
} from "../types/app";
import banner from "../assets/banner/banner.webp";
import banner2 from "../assets/banner/banner2.jpeg";
import banner3 from "../assets/banner/banner3.webp";
import brImage from "../assets/language/flag-br.svg";
import usImage from "../assets/language/flag-us.svg";
import gmailImage from "../assets/contacts/gmail.png";
import gitHubImage from "../assets/contacts/gitHub.png";
import whatsappImage from "../assets/contacts/whatsapp.png";
import linkedInImage from "../assets/contacts/linkedin.png";
import miniKanbanImage from "../assets/projects/miniKanban.png";
import gitHubWhiteImage from "../assets/contacts/gitHubWhite.png";
import taskManagerImage from "../assets/projects/taskManager.png";
import taskManagerDemo from "../assets/projects/demos/task-manager-demo.mp4";
import myGuidelinesImage from "../assets/projects/myGuidelines.png";
import financeManagerImage from "../assets/projects/financeManager.png";

export const BANNERS: TypeBanner[] = [banner, banner2, banner3] as const;

export const SKILLS: TypeSkill[] = [
  {
    name: "React",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "TypeScript",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    name: "JavaScript",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "HTML",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "Node.js",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "Docker",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  {
    name: "Git",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  {
    name: "Vite",
    image: "https://vite.dev/logo-without-border.svg",
  },
  {
    name: "VitePress",
    image: "https://vitepress.dev/vitepress-logo-large.svg",
  },
  {
    name: "Next.js",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  {
    name: "PostgreSQL",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "NestJS",
    image: "https://nestjs.com/img/logo-small.svg",
  },
  {
    name: "Prisma",
    image: "https://www.prisma.io/favicon.ico",
  },
  {
    name: "Django",
    image: "https://static.djangoproject.com/img/logo-dj.462bae7a9243.svg",
  },
  {
    name: "Python",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
] as const;

export const CONTACTS: TypeContact[] = [
  {
    name: "Whatsapp",
    link: "https://wa.me/5531975994719",
    image: whatsappImage,
    tooltip: "contacts.whatsapp",
  },
  {
    name: "Email",
    link: "mailto:pablo.f.moura17@gmail.com",
    image: gmailImage,
    tooltip: "contacts.email",
  },
  {
    name: "GitHub",
    link: "https://github.com/Pablo-Francisco-Moura",
    image: {
      light: gitHubImage,
      dark: gitHubWhiteImage,
    },
    tooltip: "contacts.gitHub",
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/pablo-francisco-moura/",
    image: linkedInImage,
    tooltip: "contacts.linkedIn",
  },
] as const;

export const PROJECTS: TypeProject[] = [
  {
    link: "https://task-manager-pablo-moura.vercel.app/",
    title: "task_manager.title",
    image: taskManagerImage,
    video: taskManagerDemo,
    description: "task_manager.description",
  },
  {
    link: "https://finance-manager-eight-beta.vercel.app",
    title: "finance_manager.title",
    image: financeManagerImage,
    description: "finance_manager.description",
  },
  {
    link: "https://mini-kanban-portal.vercel.app/",
    title: "miniKanban.title",
    image: miniKanbanImage,
    description: "miniKanban.description",
  },
  {
    link: "https://my-guidelines.vercel.app",
    title: "my_guidelines.title",
    image: myGuidelinesImage,
    description: "my_guidelines.description",
  },
] as const;

export const LANGUAGES: TypeLanguage[] = [
  {
    code: "pt",
    label: "Português",
    image: brImage,
    color: "#3E9A00",
    countryCode: "br",
  },
  {
    code: "en",
    label: "English",
    image: usImage,
    color: "#3C3B6E",
    countryCode: "us",
  },
] as const;
