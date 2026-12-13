import { FaReact, FaVuejs, FaNodeJs, FaJs, FaJava, FaDocker } from "react-icons/fa";
import { DiPostgresql, DiRedis } from "react-icons/di";
import { SiSvelte, SiNextdotjs, SiTailwindcss, SiTypescript } from "react-icons/si";
import type { TechType } from "../Types/Techtypes";

export const technologies: TechType[] = [
  {
    id: 1,
    name: "React",
    description:
      "A declarative, component-based JavaScript library for building modern user interfaces.",
    category: "Frontend",
    level: "Beginner-friendly",
    rating: 4.9,
    icon: FaReact,
    popular: true,
  },
  {
    id: 2,
    name: "Vue.js",
    description:
      "A progressive JavaScript framework that is approachable, versatile, and performant.",
    category: "Frontend",
    level: "Beginner-friendly",
    rating: 4.7,
    icon: FaVuejs,
    popular: true,
  },
  {
    id: 3,
    name: "Svelte",
    description:
      "A compiler-based framework that turns components into highly efficient vanilla JavaScript.",
    category: "Frontend",
    level: "Intermediate",
    rating: 4.6,
    icon: SiSvelte,
  },
  {
    id: 4,
    name: "Next.js",
    description:
      "A React framework with server-side rendering, routing, and API routes built in.",
    category: "Frontend",
    level: "Intermediate",
    rating: 4.8,
    icon: SiNextdotjs,
    popular: true,
  },
  {
    id: 5,
    name: "Node.js",
    description:
      "A JavaScript runtime built on Chrome's V8 engine for fast, scalable server-side apps.",
    category: "Backend",
    level: "Intermediate",
    rating: 4.7,
    icon: FaNodeJs,
    popular: true,
  },
  {
    id: 6,
    name: "PostgreSQL",
    description:
      "A powerful open-source relational database known for reliability and advanced features.",
    category: "Database",
    level: "Advanced",
    rating: 4.8,
    icon: DiPostgresql,
    popular: true,
  },
  {
    id: 7,
    name: "Redis",
    description:
      "An in-memory data store used for caching, sessions, queues, and real-time features.",
    category: "Database",
    level: "Intermediate",
    rating: 4.5,
    icon: DiRedis,
    popular: true,
  },
  {
    id: 8,
    name: "JavaScript",
    description:
      "The core language of the web, used for both frontend interactivity and backend servers.",
    category: "Language",
    level: "Beginner-friendly",
    rating: 4.8,
    icon: FaJs,
    popular: true,
  },
  {
    id: 9,
    name: "TypeScript",
    description:
      "A typed superset of JavaScript that catches errors early and scales to large codebases.",
    category: "Language",
    level: "Intermediate",
    rating: 4.9,
    icon: SiTypescript,
    popular: true,
  },
  {
    id: 10,
    name: "Java",
    description:
      "A mature, object-oriented language widely used for enterprise and Android applications.",
    category: "Language",
    level: "Intermediate",
    rating: 4.4,
    icon: FaJava,
  },
  {
    id: 11,
    name: "Tailwind CSS",
    description:
      "A utility-first CSS framework for building custom designs without leaving your HTML.",
    category: "Frontend",
    level: "Beginner-friendly",
    rating: 4.8,
    icon: SiTailwindcss,
  },
  {
    id: 12,
    name: "Docker",
    description:
      "A platform for packaging apps into containers that run the same everywhere.",
    category: "Tooling",
    level: "Advanced",
    rating: 4.7,
    icon: FaDocker,
  },
];